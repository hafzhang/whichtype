import type { QuizResult } from '../lib/scoring.ts';
import { encodeScores } from '../lib/scoring.ts';
import { typeMap, type TypeId } from '../data/types.ts';
import {
  absolute,
  copyText,
  downloadShareCard,
  fullResultPath,
  resultPagePath,
  shareResult,
  shareText,
} from './share.ts';

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function track(name: string, data?: Record<string, unknown>) {
  window.whichtypeTrack?.(name, data);
}

export interface ResultRenderOptions {
  answers?: number[];
  showResultPageLink?: boolean;
}

export function renderMainResult(
  container: HTMLElement,
  result: QuizResult,
  options: ResultRenderOptions = {},
): void {
  const { answers, showResultPageLink = true } = options;
  const primary = result.primary;
  const secondary = result.secondary;
  const primaryType = typeMap[primary.id];

  const hero = el('div', 'result-hero');
  hero.style.setProperty('--type-color', primary.color);
  hero.append(
    el('span', 'result-kicker', 'Your primary type'),
    el('h2', 'result-name', primary.name),
    el('div', 'result-kana', primaryType.kana),
    el('p', 'result-tagline', primaryType.tagline),
  );

  const badges = el('div', 'result-badges');
  const primaryBadge = el('span', 'badge');
  const primaryDot = el('span', 'badge-dot');
  primaryDot.style.background = primary.color;
  primaryBadge.append(primaryDot, document.createTextNode('Primary: '), el('strong', '', primary.name));
  const wingBadge = el('span', 'badge');
  const wingDot = el('span', 'badge-dot');
  wingDot.style.background = secondary.color;
  wingBadge.append(wingDot, document.createTextNode('Wing: '), el('strong', '', secondary.name));
  badges.append(primaryBadge, wingBadge);
  hero.append(badges);

  const bars = el('div', 'bars');
  const maxPercent = Math.max(1, result.rows[0]?.percent ?? 1);
  for (const row of result.rows) {
    const barRow = el('div', `bar-row${row.id === primary.id ? ' is-primary' : ''}`);
    barRow.style.setProperty('--bar-color', row.color);
    barRow.style.setProperty('--bar-color-alt', row.colorAlt);
    const track_ = el('div', 'bar-track');
    const fill = el('div', 'bar-fill');
    track_.append(fill);
    barRow.append(el('span', 'bar-name', row.name), track_, el('span', 'bar-pct', `${row.percent}%`));
    bars.append(barRow);
    requestAnimationFrame(() => {
      fill.style.width = `${Math.max(2, (row.percent / maxPercent) * 100)}%`;
    });
  }

  const nodes: HTMLElement[] = [hero, bars];

  if (result.breakdown.length > 0) {
    const details = el('details', 'breakdown');
    const summary = el('summary', '', `Per-question scoring (${result.breakdown.length} answers)`);
    const body = el('div', 'breakdown-body');
    result.breakdown.forEach((item, index) => {
      const row = el('div', 'breakdown-row');
      row.append(
        el('p', 'breakdown-q', `${index + 1}. ${item.prompt}`),
        el('p', 'breakdown-a', item.optionText),
      );
      const gains = el('div', 'breakdown-gains');
      for (const gain of item.gains) {
        const type = typeMap[gain.id];
        gains.append(el('span', 'gain', `+${gain.points} ${type.name}`));
      }
      row.append(gains);
      body.append(row);
    });
    details.append(summary, body);
    nodes.push(details);
  }

  const actions = el('div', 'result-actions');
  const feedback = el('p', 'result-footnote');

  const shareBtn = el('button', 'btn btn-primary', 'Share result');
  shareBtn.type = 'button';
  shareBtn.addEventListener('click', async () => {
    track('share_click', { channel: 'native_or_copy', type: primary.id });
    const outcome = await shareResult(
      result,
      absolute(resultPagePath(result)),
      shareText(result),
    );
    feedback.textContent =
      outcome === 'shared'
        ? 'Shared.'
        : outcome === 'copied'
          ? 'Share link copied to your clipboard.'
          : '';
  });

  const copyBtn = el('button', 'btn', 'Copy full result link');
  copyBtn.type = 'button';
  copyBtn.addEventListener('click', async () => {
    const path = answers
      ? fullResultPath(result, answers)
      : `/result/?s=${encodeURIComponent(encodeScores(result.scores))}`;
    const ok = await copyText(absolute(path));
    feedback.textContent = ok
      ? 'Full result link copied. It keeps all ten scores.'
      : 'Copy failed. You can select the URL in your browser instead.';
    if (ok) track('share_click', { channel: 'copy_full_link', type: primary.id });
  });

  const cardBtn = el('button', 'btn', 'Download result card');
  cardBtn.type = 'button';
  cardBtn.addEventListener('click', async () => {
    const ok = await downloadShareCard(result);
    feedback.textContent = ok
      ? 'Result card downloaded as a PNG.'
      : 'Could not create the image in this browser.';
    if (ok) track('share_click', { channel: 'download_card', type: primary.id });
  });

  actions.append(shareBtn, copyBtn, cardBtn);

  if (showResultPageLink) {
    const resultLink = el('a', 'btn', `${primary.name} result page`);
    resultLink.href = resultPagePath(result);
    actions.append(resultLink);
  }

  const guideLink = el('a', 'btn', `Read the ${primary.name} guide`);
  guideLink.href = `/dere-types/${primary.id}/`;
  actions.append(guideLink);

  const retake = el('a', 'btn', 'Retake test');
  retake.href = '/#quiz';
  actions.append(retake);

  nodes.push(actions, feedback);
  container.replaceChildren(...nodes);
  container.hidden = false;
}

export function renderSingleResult(
  container: HTMLElement,
  options: {
    type: TypeId;
    points: number;
    maxPoints: number;
    testSlug: string;
  },
): void {
  const type = typeMap[options.type];
  const percent = Math.round((options.points / Math.max(1, options.maxPoints)) * 100);
  const name = type.name;

  let verdict: string;
  if (percent >= 80) {
    verdict = `That is about as ${name} as this quiz gets. ${type.tagline} Your answers lined up with the pattern almost every time.`;
  } else if (percent >= 60) {
    verdict = `Strong ${name} energy. You show the core pattern clearly, even when a few answers pulled in another direction.`;
  } else if (percent >= 35) {
    verdict = `Some ${name} tendencies, mixed with other patterns. ${type.tagline}`;
  } else if (percent >= 15) {
    verdict = `A trace of ${name}, but it is not your default setting.`;
  } else {
    verdict = `Not really ${name}. Your answers consistently pointed somewhere else — the full dere test will show where.`;
  }

  const hero = el('div', 'result-hero');
  hero.style.setProperty('--type-color', type.color);
  hero.append(
    el('span', 'result-kicker', `${name} match`),
    el('h2', 'result-name', `${percent}% ${name}`),
    el('div', 'result-kana', type.kana),
    el('p', 'result-tagline', type.tagline),
  );

  const meter = el('div', 'meter');
  const meterFill = el('div', 'meter-fill');
  meterFill.style.background = `linear-gradient(90deg, ${type.color}, ${type.colorAlt})`;
  meter.append(meterFill);
  requestAnimationFrame(() => {
    meterFill.style.width = `${percent}%`;
  });

  const verdictNode = el('p', 'verdict', verdict);

  const actions = el('div', 'result-actions');
  const fullTest = el('a', 'btn btn-primary', 'Take the full dere test');
  fullTest.href = '/';
  const guide = el('a', 'btn', `Read the ${name} guide`);
  guide.href = `/dere-types/${type.id}/`;
  const retake = el('button', 'btn', 'Retake this test');
  retake.type = 'button';
  retake.dataset.retake = 'true';
  actions.append(fullTest, guide, retake);

  const note = el(
    'p',
    'result-footnote',
    'This focused test only measures one type. The full 16-question test also finds your wing and shows all ten scores.',
  );

  container.replaceChildren(hero, meter, verdictNode, actions, note);
  container.hidden = false;
}
