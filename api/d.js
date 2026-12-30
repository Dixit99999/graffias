import { getSupabaseAdmin } from '../lib/supabaseAdmin.js';
import { renderDemoHtml } from '../lib/renderDemoHtml.js';
import { resolveMetier } from '../lib/tradesConfig.js';

const PREVIEW_BOT_REGEX =
  /bot|crawler|spider|whatsapp|facebookexternalhit|preview|slack|telegram|discord/i;

export function isLinkPreviewBot(userAgent) {
  if (!userAgent) return false;
  return PREVIEW_BOT_REGEX.test(String(userAgent));
}

function htmlResponse(html) {
  return new Response(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'private, no-cache, no-store, must-revalidate',
    },
  });
}

export async function GET(request) {
  try {
    const url = new URL(request.url);

    // 1. Détection de la route courte traquée : /d/[slug] (ou ?slug=...)
    const querySlug = url.searchParams.get('slug');
    const slugPathMatch = url.pathname.match(/^\/d\/([^/?#]+)/);
    const rawSlug = (
      querySlug || (slugPathMatch ? decodeURIComponent(slugPathMatch[1]) : '')
    )
      .trim()
      .toLowerCase();

    // 2. Détection de la route d'aperçu direct : /demo/[metier] (ou ?metier=...)
    const queryMetier = url.searchParams.get('metier');
    const demoPathMatch = url.pathname.match(/^\/demo\/([^/?#]+)/);
    const rawDirectMetier = (
      queryMetier || (demoPathMatch ? decodeURIComponent(demoPathMatch[1]) : '')
    ).trim();

    // Mode aperçu direct (/demo/:metier?nom=...&ville=...&tel=...&note=...&avis=...)
    if (!rawSlug && rawDirectMetier) {
      const resolvedMetier = resolveMetier(rawDirectMetier);
      const html = renderDemoHtml({
        metier: resolvedMetier,
        nom: url.searchParams.get('nom'),
        ville: url.searchParams.get('ville'),
        tel: url.searchParams.get('tel'),
        note: url.searchParams.get('note'),
        avis: url.searchParams.get('avis'),
      });
      return htmlResponse(html);
    }

    if (!rawSlug) {
      return new Response(null, {
        status: 302,
        headers: { Location: '/' },
      });
    }

    // Mode lien court traqué Supabase (/d/:slug)
    const supabase = getSupabaseAdmin();
    const { data: demo, error } = await supabase
      .from('demos')
      .select('*')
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

    const resolvedMetier = resolveMetier(demo.metier);
    const html = renderDemoHtml({
      metier: resolvedMetier,
      nom: url.searchParams.get('nom') || demo.nom || '',
      ville: url.searchParams.get('ville') || demo.ville || '',
      tel: url.searchParams.get('tel') || demo.tel || '',
      note: url.searchParams.get('note') ?? demo.note ?? null,
      avis: url.searchParams.get('avis') ?? demo.avis ?? null,
    });

    return htmlResponse(html);
  } catch (err) {
    console.error('[api/d] Unexpected error:', err);
    return new Response(null, {
      status: 302,
      headers: { Location: '/' },
    });
  }
}
