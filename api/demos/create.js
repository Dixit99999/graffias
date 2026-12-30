import crypto from 'node:crypto';
import { getSupabaseAdmin } from '../../lib/supabaseAdmin.js';
import { resolveMetier } from '../../lib/tradesConfig.js';

function isValidApiKey(provided, expected) {
  if (!provided || !expected) return false;
  const a = Buffer.from(String(provided));
  const b = Buffer.from(String(expected));
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function slugifyName(rawName, maxLen = 40) {
  const base = String(rawName || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, maxLen)
    .replace(/-+$/g, '');

  return base || 'artisan';
}

function buildSuffixedSlug(baseSlug, index, maxLen = 40) {
  if (index <= 1) return baseSlug;
  const suffix = `-${index}`;
  const trimmedBase = baseSlug
    .slice(0, Math.max(1, maxLen - suffix.length))
    .replace(/-+$/g, '');
  return `${trimmedBase}${suffix}`;
}

export function parseOptionalNote(raw) {
  if (raw == null || raw === '') return null;
  const match = String(raw)
    .trim()
    .replace(',', '.')
    .match(/-?\d+(?:\.\d+)?/);
  if (!match) return null;
  const num = Math.round(Number(match[0]) * 10) / 10;
  if (Number.isNaN(num) || num < 0 || num > 5) return null;
  return num;
}

export function parseOptionalAvis(raw) {
  if (raw == null || raw === '') return null;
  const match = String(raw).trim().match(/-?\d+/);
  if (!match) return null;
  const num = parseInt(match[0], 10);
  if (Number.isNaN(num) || num < 0) return null;
  return num;
}

export async function POST(request) {
  try {
    const apiKey = request.headers.get('x-api-key');
    const expectedSecret = process.env.MAKE_API_SECRET;

    if (!isValidApiKey(apiKey, expectedSecret)) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
    }

    const nom = String(body?.nom ?? '').trim();
    if (!nom) {
      return Response.json(
        { error: 'Field "nom" is required' },
        { status: 400 }
      );
    }

    const ville = body?.ville != null ? String(body.ville).trim() : null;
    const tel = body?.tel != null ? String(body.tel).trim() : null;
    const metier = resolveMetier(body?.metier);
    const note = parseOptionalNote(body?.note);
    const avis = parseOptionalAvis(body?.avis);

    const supabase = getSupabaseAdmin();
    const baseSlug = slugifyName(nom, 40);

    // Recherche des slugs existants commençant par la même racine pour calculer le suffixe libre (-2, -3, ...)
    const searchPrefix = baseSlug.slice(0, 34);
    const { data: existingRows, error: selectError } = await supabase
      .from('demos')
      .select('slug')
      .ilike('slug', `${searchPrefix}%`);

    if (selectError) {
      console.error('[api/demos/create] Failed to query existing slugs:', selectError);
      return Response.json(
        { error: 'Database query failed' },
        { status: 500 }
      );
    }

    const takenSlugs = new Set((existingRows || []).map((r) => r.slug));
    let attempt = 1;
    let candidateSlug = baseSlug;
    while (takenSlugs.has(candidateSlug)) {
      attempt += 1;
      candidateSlug = buildSuffixedSlug(baseSlug, attempt, 40);
    }

    // Insertion avec filet de sécurité en cas de création concurrente simultanée (code 23505)
    for (let retry = 0; retry < 5; retry += 1) {
      const slugToInsert =
        retry === 0
          ? candidateSlug
          : buildSuffixedSlug(baseSlug, attempt + retry, 40);

      const { data: inserted, error: insertError } = await supabase
        .from('demos')
        .insert({
          slug: slugToInsert,
          nom,
          ville,
          tel,
          metier,
          ...(note !== null ? { note } : {}),
          ...(avis !== null ? { avis } : {}),
        })
        .select('slug')
        .single();

      if (!insertError && inserted) {
        return Response.json({
          slug: inserted.slug,
          shortUrl: `https://graffias.fr/d/${inserted.slug}`,
        });
      }

      if (insertError?.code !== '23505') {
        console.error('[api/demos/create] Insert error:', insertError);
        return Response.json(
          { error: 'Failed to create demo record' },
          { status: 500 }
        );
      }
    }

    return Response.json(
      { error: 'Could not allocate a unique slug' },
      { status: 409 }
    );
  } catch (err) {
    console.error('[api/demos/create] Unexpected error:', err);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
