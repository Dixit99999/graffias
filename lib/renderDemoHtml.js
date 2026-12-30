import fs from 'node:fs';
import path from 'node:path';
import { getTradeConfig, resolveMetier } from './tradesConfig.js';

let cachedMasterTemplate = null;

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatPhoneServer(raw) {
  const str = String(raw || '').trim() || '06 12 34 56 78';
  const cleaned = str.replace(/[^\d+]/g, '');
  if (!cleaned) {
    return { display: '06 00 00 00 00', href: 'tel:+33600000000' };
  }
  let local = cleaned;
  if (local.startsWith('+33')) {
    local = '0' + local.slice(3);
  } else if (local.startsWith('33') && local.length === 11) {
    local = '0' + local.slice(2);
  }
  const display =
    local.length === 10
      ? local.replace(/(\d{2})(?=\d)/g, '$1 ').trim()
      : str;
  return { display, href: `tel:${cleaned}` };
}

/**
 * Remplace {nom} et {ville} par des balises <span|strong data-bind="..."> échappées XSS.
 */
function interpolateBoundHtml(template, { nom, ville }, wrapperTag = 'span') {
  const parts = String(template ?? '').split(/(\{nom\}|\{ville\})/g);
  return parts
    .map((part) => {
      if (part === '{nom}') {
        return `<${wrapperTag} data-bind="nom">${escapeHtml(nom)}</${wrapperTag}>`;
      }
      if (part === '{ville}') {
        return `<${wrapperTag} data-bind="ville">${escapeHtml(ville)}</${wrapperTag}>`;
      }
      return escapeHtml(part);
    })
    .join('');
}

function interpolatePlainText(template, { nom, ville, label }) {
  return String(template ?? '')
    .replace(/\{nom\}/g, nom)
    .replace(/\{ville\}/g, ville)
    .replace(/\{label\}/g, label);
}

function loadMasterTemplate() {
  if (cachedMasterTemplate && process.env.NODE_ENV === 'production') {
    return cachedMasterTemplate;
  }
  const templatePath = path.join(process.cwd(), 'demo', '_template', 'index.html');
  cachedMasterTemplate = fs.readFileSync(templatePath, 'utf8');
  return cachedMasterTemplate;
}

/**
 * Génère le HTML complet de la maquette à partir de demo/_template/index.html et lib/tradesConfig.js.
 */
export function renderDemoHtml({
  metier,
  nom,
  ville,
  tel,
  note,
  avis,
} = {}) {
  const resolvedSlug = resolveMetier(metier);
  const trade = getTradeConfig(resolvedSlug);

  const finalNom = String(nom ?? '').trim() || trade.defaultNom || 'Votre Entreprise';
  const finalVille = String(ville ?? '').trim() || 'Rodez';
  const finalTelRaw = String(tel ?? '').trim() || '06 12 34 56 78';
  const phone = formatPhoneServer(finalTelRaw);

  const pageTitle = finalVille
    ? interpolatePlainText(trade.seoTitle || '{nom} — {label} à {ville}', {
        nom: finalNom,
        ville: finalVille,
        label: trade.label,
      })
    : `${finalNom} — ${trade.label}`;

  const ogDescription = `Maquette ${trade.label} personnalisée préparée par Graffias${
    finalVille ? ` (${finalVille})` : ''
  }.`;

  // Pilule optionnelle Note Google (?note=4.8&avis=42)
  const rawNoteStr = note != null ? String(note).trim() : '';
  const noteNum = rawNoteStr ? Number(rawNoteStr.replace(',', '.')) : NaN;
  const avisStr = avis != null ? String(avis).trim() : '';
  const hasValidNote = !Number.isNaN(noteNum) && noteNum >= 4.2 && noteNum <= 5;

  const ratingPillStyle = hasValidNote ? ' style="display:inline-flex;"' : '';
  const ratingValText = hasValidNote
    ? `${noteNum.toFixed(1).replace('.', ',')}/5 sur Google`
    : '4,8/5 sur Google';
  const ratingAvisText =
    hasValidNote && avisStr ? `(${escapeHtml(avisStr)} avis clients)` : '';

  const trustCardsHtml = trade.trust
    .map(
      (item) => `<div>
        <div class="trust-title">${interpolateBoundHtml(item.title, { nom: finalNom, ville: finalVille })}</div>
        <div class="trust-text">${interpolateBoundHtml(item.text, { nom: finalNom, ville: finalVille })}</div>
      </div>`
    )
    .join('\n      ');

  const serviceCardsHtml = trade.services
    .map(
      (srv) => `<div class="card">
          <span class="card-tag">${escapeHtml(srv.tag)}</span>
          <h3>${escapeHtml(srv.title)}</h3>
          <p>${interpolateBoundHtml(srv.desc, { nom: finalNom, ville: finalVille })}</p>
        </div>`
    )
    .join('\n        ');

  const reviewCardsHtml = trade.reviews
    .map(
      (rev) => `<div class="review-card">
          <div>
            <div class="stars">★★★★★</div>
            <p class="review-text">« ${interpolateBoundHtml(rev.text, { nom: finalNom, ville: finalVille })} »</p>
          </div>
          <div class="review-author"><strong>${escapeHtml(rev.author)}</strong> • ${interpolateBoundHtml(
            rev.location,
            { nom: finalNom, ville: finalVille }
          )}</div>
        </div>`
    )
    .join('\n        ');

  const contactStepsHtml = trade.contactSteps
    .map(
      (step, idx) =>
        `<div class="step"><span class="step-num">${idx + 1}</span><span>${interpolateBoundHtml(
          step,
          { nom: finalNom, ville: finalVille }
        )}</span></div>`
    )
    .join('\n            ');

  const selectOptionsHtml = trade.selectOptions
    .map((opt) => `<option>${escapeHtml(opt)}</option>`)
    .join('\n                ');

  // Données injectées pour le script client
  const payload = {
    nom: finalNom,
    ville: finalVille,
    tel: finalTelRaw,
    metier: resolvedSlug,
    label: trade.label,
    defaultNom: trade.defaultNom,
    ...(hasValidNote ? { note: noteNum } : {}),
    ...(avisStr ? { avis: avisStr } : {}),
  };

  const syntheticParams = new URLSearchParams();
  syntheticParams.set('nom', finalNom);
  syntheticParams.set('ville', finalVille);
  syntheticParams.set('tel', finalTelRaw);
  if (hasValidNote) syntheticParams.set('note', String(noteNum));
  if (avisStr) syntheticParams.set('avis', avisStr);

  const safeJson = JSON.stringify(payload).replace(/</g, '\\u003c');
  const safeSearchJson = JSON.stringify(`?${syntheticParams.toString()}`).replace(
    /</g,
    '\\u003c'
  );
  const bootstrapScript = `<script>window.__GRAFFIAS_DEMO__=${safeJson};window.__GRAFFIAS_SEARCH__=${safeSearchJson};</script>`;

  const replacements = {
    '{{PAGE_TITLE}}': escapeHtml(pageTitle),
    '{{OG_TITLE}}': escapeHtml(pageTitle),
    '{{OG_DESCRIPTION}}': escapeHtml(ogDescription),
    '{{ACCENT}}': escapeHtml(trade.colors.accent),
    '{{ACCENT_HOVER}}': escapeHtml(trade.colors.accentHover),
    '{{ACCENT_SOFT}}': escapeHtml(trade.colors.accentSoft),
    '{{BADGE_TEXT}}': escapeHtml(trade.colors.badgeText || '#fdba74'),
    '{{BOOTSTRAP_SCRIPT}}': bootstrapScript,
    '{{NOM_TEXT}}': escapeHtml(finalNom),
    '{{VILLE_TEXT}}': escapeHtml(finalVille),
    '{{TRADE_LABEL}}': escapeHtml(trade.label),
    '{{TEL_HREF}}': escapeHtml(phone.href),
    '{{TEL_DISPLAY}}': escapeHtml(phone.display),
    '{{BADGE_HTML}}': interpolateBoundHtml(trade.badge, {
      nom: finalNom,
      ville: finalVille,
    }),
    '{{H1_HTML}}': interpolateBoundHtml(trade.h1, {
      nom: finalNom,
      ville: finalVille,
    }),
    '{{HERO_DESC_HTML}}': interpolateBoundHtml(trade.heroDesc, {
      nom: finalNom,
      ville: finalVille,
    }),
    '{{HERO_CTA_SECONDARY}}': escapeHtml(trade.heroCtaSecondary),
    '{{RATING_PILL_STYLE}}': ratingPillStyle,
    '{{RATING_VAL_TEXT}}': escapeHtml(ratingValText),
    '{{RATING_AVIS_TEXT}}': ratingAvisText,
    '{{TRUST_CARDS_HTML}}': trustCardsHtml,
    '{{SERVICES_HEADING_HTML}}': interpolateBoundHtml(trade.servicesHeading, {
      nom: finalNom,
      ville: finalVille,
    }),
    '{{SERVICES_SUB_HTML}}': interpolateBoundHtml(trade.servicesSub, {
      nom: finalNom,
      ville: finalVille,
    }),
    '{{SERVICE_CARDS_HTML}}': serviceCardsHtml,
    '{{REVIEW_CARDS_HTML}}': reviewCardsHtml,
    '{{CONTACT_HEADING_HTML}}': interpolateBoundHtml(trade.contactHeading, {
      nom: finalNom,
      ville: finalVille,
    }),
    '{{CONTACT_ZONE_HTML}}': interpolateBoundHtml(
      trade.contactZoneText,
      { nom: finalNom, ville: finalVille },
      'strong'
    ),
    '{{CONTACT_STEPS_HTML}}': contactStepsHtml,
    '{{SELECT_LABEL}}': escapeHtml(trade.selectLabel),
    '{{SELECT_OPTIONS_HTML}}': selectOptionsHtml,
    '{{SUBMIT_LABEL}}': escapeHtml(trade.submitLabel),
  };

  let html = loadMasterTemplate();
  for (const [placeholder, value] of Object.entries(replacements)) {
    html = html.split(placeholder).join(value);
  }

  return html;
}
