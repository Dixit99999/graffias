import fs from 'node:fs';
import path from 'node:path';
import { getSupabaseAdmin } from '../lib/supabaseAdmin.js';

const PREVIEW_BOT_REGEX =
  /bot|crawler|spider|whatsapp|facebookexternalhit|preview|slack|telegram|discord/i;

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isLinkPreviewBot(userAgent) {
  if (!userAgent) return false;
  return PREVIEW_BOT_REGEX.test(String(userAgent));
}

function loadDemoTemplateHtml(metier) {
  const safeMetier =
    String(metier || 'plombier')
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '') || 'plombier';

  const demoRoot = path.join(process.cwd(), 'demo');
  const requestedPath = path.join(demoRoot, safeMetier, 'index.html');
  if (fs.existsSync(requestedPath)) {
    return fs.readFileSync(requestedPath, 'utf8');
  }

  const fallbackPath = path.join(demoRoot, 'plombier', 'index.html');
  return fs.readFileSync(fallbackPath, 'utf8');
}

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const querySlug = url.searchParams.get('slug');
    const pathMatch = url.pathname.match(/^\/d\/([^/?#]+)/);
    const rawSlug = (querySlug || (pathMatch ? decodeURIComponent(pathMatch[1]) : '')).trim().toLowerCase();

    if (!rawSlug) {
      return new Response(null, {
        status: 302,
        headers: { Location: '/' },
      });
    }

    const supabase = getSupabaseAdmin();
    const { data: demo, error } = await supabase
      .from('demos')
      .select(
        'id, slug, nom, ville, tel, metier, clicks, first_clicked_at, last_clicked_at'
      )
      .eq('slug', rawSlug)
      .maybeSingle();

    if (error) {
      console.error('[api/d] Error fetching demo:', error);
    }

    if (!demo) {
      return new Response(null, {
        status: 302,
        headers: { Location: '/' },
      });
    }

    // Tracking des clics humains uniquement (exclusion des robots d'aperçu SMS/WhatsApp/Réseaux)
    const userAgent = request.headers.get('user-agent') || '';
    if (!isLinkPreviewBot(userAgent)) {
      const nowIso = new Date().toISOString();
      const currentClicks =
        typeof demo.clicks === 'number' && !Number.isNaN(demo.clicks)
          ? demo.clicks
          : 0;

      const updateData = {
        clicks: currentClicks + 1,
        last_clicked_at: nowIso,
      };
      if (!demo.first_clicked_at) {
        updateData.first_clicked_at = nowIso;
      }

      const { error: updateError } = await supabase
        .from('demos')
        .update(updateData)
        .eq('id', demo.id);

      if (updateError) {
        console.error('[api/d] Failed to increment clicks:', updateError);
      }
    }

    // Lecture du template /demo/[metier]/index.html et injection des données Supabase
    const rawHtml = loadDemoTemplateHtml(demo.metier);

    const payload = {
      nom: demo.nom || '',
      ville: demo.ville || '',
      tel: demo.tel || '',
      metier: demo.metier || 'plombier',
    };

    const safeJson = JSON.stringify(payload).replace(/</g, '\\u003c');
    const syntheticParams = new URLSearchParams();
    if (payload.nom) syntheticParams.set('nom', payload.nom);
    if (payload.ville) syntheticParams.set('ville', payload.ville);
    if (payload.tel) syntheticParams.set('tel', payload.tel);
    const safeSearchJson = JSON.stringify(`?${syntheticParams.toString()}`).replace(
      /</g,
      '\\u003c'
    );

    const pageTitle = payload.ville
      ? `${payload.nom} — Aperçu à ${payload.ville}`
      : `${payload.nom} — Aperçu de votre site`;

    const injectionBlock = [
      `<meta property="og:title" content="${escapeHtml(pageTitle)}" />`,
      `<meta property="og:description" content="Maquette personnalisée préparée par Graffias${payload.ville ? ` (${escapeHtml(payload.ville)})` : ''}." />`,
      `<script>window.__GRAFFIAS_DEMO__=${safeJson};window.__GRAFFIAS_SEARCH__=${safeSearchJson};</script>`,
    ].join('\n  ');

    let finalHtml = rawHtml.replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtml(pageTitle)}</title>`
    );

    // Compatibilité automatique avec tout futur template /demo/[metier]/index.html utilisant URLSearchParams(window.location.search)
    finalHtml = finalHtml.replace(
      /new\s+URLSearchParams\(\s*window\.location\.search\s*\)/g,
      'new URLSearchParams(window.__GRAFFIAS_SEARCH__ || window.location.search)'
    );

    finalHtml = finalHtml.replace('</head>', `  ${injectionBlock}\n</head>`);

    return new Response(finalHtml, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'private, no-cache, no-store, must-revalidate',
      },
    });
  } catch (err) {
    console.error('[api/d] Unexpected error:', err);
    return new Response(null, {
      status: 302,
      headers: { Location: '/' },
    });
  }
}
