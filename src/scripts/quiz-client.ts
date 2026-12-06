import type { TypeId } from '../data/types.ts';
import type { QuizQuestion } from '../data/questions.ts';
import { encodeAnswers, encodeScores, scoreAnswers } from '../lib/scoring.ts';
import { renderMainResult, renderSingleResult } from './result-ui.ts';

function track(name: string, data?: Record<string, unknown>) {
  window.whichtypeTrack?.(name, data);
}

function readMainQuestions(blocks: HTMLFieldSetElement[]): QuizQuestion[] {
  return blocks.map((block) => {
    const prompt = block.querySelector('.q-text')?.textContent?.trim() ?? '';
    const options = Array.from(block.querySelectorAll<HTMLInputElement>('input[type="radio"]')).map(
      (input) => ({
        text: input.closest('.option')?.querySelector('.option-text')?.textContent?.trim() ?? '',
        primary: (input.dataset.primary ?? 'tsundere') as TypeId,
        secondary: (input.dataset.secondary ?? 'tsundere') as TypeId,
      }),
    );
    return {
      slug: block.dataset.slug ?? '',
      prompt,
      options,
    };
  });
}

function readSingleQuestions(blocks: HTMLFieldSetElement[]) {
  return blocks.map((block) => ({
    prompt: block.querySelector('.q-text')?.textContent?.trim() ?? '',
    options: Array.from(block.querySelectorAll<HTMLInputElement>('input[type="radio"]')).map(
      (input) => ({
        text: input.closest('.option')?.querySelector('.option-text')?.textContent?.trim() ?? '',
        points: Number(input.dataset.points ?? '0'),
      }),
    ),
  }));
}

function setupMain(root: HTMLElement): void {
  const blocks = Array.from(root.querySelectorAll<HTMLFieldSetElement>('.q-block'));
  if (blocks.length === 0) return;
  const questions = readMainQuestions(blocks);

  const form = root.querySelector<HTMLFormElement>('.quiz-form');
  const meta = root.querySelector<HTMLElement>('.quiz-meta');
  const controls = root.querySelector<HTMLElement>('.quiz-controls');
  const countEl = root.querySelector<HTMLElement>('[data-count]');
  const progressEl = root.querySelector<HTMLElement>('[data-progress]');
  const progressWrap = root.querySelector<HTMLElement>('.progress');
  const backBtn = root.querySelector<HTMLButtonElement>('[data-back]');
  const resultEl = root.querySelector<HTMLElement>('[data-result]');
  if (!form || !meta || !controls || !countEl || !progressEl || !backBtn || !resultEl) return;

  let current = 0;
  let timer = 0;
  let started = false;
  const answers: number[] = [];

  root.classList.add('quiz--ready');

  const show = (index: number) => {
    current = index;
    blocks.forEach((block, position) => {
      block.classList.toggle('is-active', position === index);
    });
    countEl.textContent = `Question ${index + 1} of ${blocks.length}`;
    progressWrap?.setAttribute('aria-valuenow', String(index + 1));
    progressEl.style.width = `${(index / blocks.length) * 100}%`;
    backBtn.disabled = index === 0;
  };

  show(0);

  form.addEventListener('submit', (event) => event.preventDefault());

  form.addEventListener('change', (event) => {
    const input = event.target as HTMLInputElement;
    if (!(input instanceof HTMLInputElement) || input.type !== 'radio') return;
    const block = input.closest<HTMLFieldSetElement>('.q-block');
    if (!block) return;
    const index = Number(block.dataset.index ?? '0');
    answers[index] = Number(input.value);
    if (!started) {
      started = true;
      track('quiz_start', { quiz: 'dere', question_count: blocks.length });
    }
    progressEl.style.width = `${((index + 1) / blocks.length) * 100}%`;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (index < blocks.length - 1) {
        show(index + 1);
      } else {
        finish();
      }
    }, 260);
  });

  backBtn.addEventListener('click', () => {
    window.clearTimeout(timer);
    if (current > 0) show(current - 1);
  });

  root.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (!/^[1-4]$/.test(event.key)) return;
    if (root.classList.contains('quiz--done')) return;
    const block = blocks[current];
    const input = block?.querySelectorAll<HTMLInputElement>('input[type="radio"]')[
      Number(event.key) - 1
    ];
    if (!input) return;
    event.preventDefault();
    input.checked = true;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });

  const finish = () => {
    if (answers.slice(0, blocks.length).some((value) => value === undefined)) return;
    const complete = answers.slice(0, blocks.length);
    const result = scoreAnswers(questions, complete);
    root.classList.add('quiz--done');
    form.hidden = true;
    meta.hidden = true;
    controls.hidden = true;
    renderMainResult(resultEl, result, { answers: complete });
    history.replaceState(
      null,
      '',
      `/result/?s=${encodeURIComponent(encodeScores(result.scores))}&a=${encodeAnswers(complete)}`,
    );
    track('quiz_complete', {
      quiz: 'dere',
      primary: result.primary.id,
      wing: result.secondary.id,
    });
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
}

function setupSingle(root: HTMLElement): void {
  const blocks = Array.from(root.querySelectorAll<HTMLFieldSetElement>('.q-block'));
  if (blocks.length === 0) return;
  const questions = readSingleQuestions(blocks);
  const target = (root.dataset.target ?? 'tsundere') as TypeId;
  const testSlug = root.dataset.testSlug ?? '';

  const form = root.querySelector<HTMLFormElement>('.quiz-form');
  const meta = root.querySelector<HTMLElement>('.quiz-meta');
  const controls = root.querySelector<HTMLElement>('.quiz-controls');
  const countEl = root.querySelector<HTMLElement>('[data-count]');
  const progressEl = root.querySelector<HTMLElement>('[data-progress]');
  const progressWrap = root.querySelector<HTMLElement>('.progress');
  const backBtn = root.querySelector<HTMLButtonElement>('[data-back]');
  const resultEl = root.querySelector<HTMLElement>('[data-result]');
  if (!form || !meta || !controls || !countEl || !progressEl || !backBtn || !resultEl) return;

  let current = 0;
  let timer = 0;
  let started = false;
  const answers: number[] = [];

  root.classList.add('quiz--ready');

  const show = (index: number) => {
    current = index;
    blocks.forEach((block, position) => {
      block.classList.toggle('is-active', position === index);
    });
    countEl.textContent = `Question ${index + 1} of ${blocks.length}`;
    progressWrap?.setAttribute('aria-valuenow', String(index + 1));
    progressEl.style.width = `${(index / blocks.length) * 100}%`;
    backBtn.disabled = index === 0;
  };

  const reset = () => {
    window.clearTimeout(timer);
    answers.length = 0;
    form.reset();
    root.classList.remove('quiz--done');
    form.hidden = false;
    meta.hidden = false;
    controls.hidden = false;
    resultEl.hidden = true;
    resultEl.replaceChildren();
    started = false;
    show(0);
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const finish = () => {
    if (answers.slice(0, blocks.length).some((value) => value === undefined)) return;
    const points = answers
      .slice(0, blocks.length)
      .reduce((sum, index, questionIndex) => {
        const option = questions[questionIndex]?.options[index];
        return sum + (option?.points ?? 0);
      }, 0);
    const maxPoints = blocks.length * 2;
    root.classList.add('quiz--done');
    form.hidden = true;
    meta.hidden = true;
    controls.hidden = true;
    renderSingleResult(resultEl, { type: target, points, maxPoints, testSlug });
    const percent = Math.round((points / maxPoints) * 100);
    track('quiz_complete', { quiz: testSlug || target, type: target, match_percent: percent });
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  show(0);

  form.addEventListener('submit', (event) => event.preventDefault());

  form.addEventListener('change', (event) => {
    const input = event.target as HTMLInputElement;
    if (!(input instanceof HTMLInputElement) || input.type !== 'radio') return;
    const block = input.closest<HTMLFieldSetElement>('.q-block');
    if (!block) return;
    const index = Number(block.dataset.index ?? '0');
    answers[index] = Number(input.value);
    if (!started) {
      started = true;
      track('quiz_start', { quiz: testSlug || target });
    }
    progressEl.style.width = `${((index + 1) / blocks.length) * 100}%`;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (index < blocks.length - 1) {
        show(index + 1);
      } else {
        finish();
      }
    }, 260);
  });

  backBtn.addEventListener('click', () => {
    window.clearTimeout(timer);
    if (current > 0) show(current - 1);
  });

  root.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (!/^[1-4]$/.test(event.key)) return;
    if (root.classList.contains('quiz--done')) return;
    const block = blocks[current];
    const input = block?.querySelectorAll<HTMLInputElement>('input[type="radio"]')[
      Number(event.key) - 1
    ];
    if (!input) return;
    event.preventDefault();
    input.checked = true;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });

  resultEl.addEventListener('click', (event) => {
    const target_ = event.target as HTMLElement | null;
    if (target_?.closest('[data-retake]')) reset();
  });
}

document.querySelectorAll<HTMLElement>('.quiz[data-quiz]').forEach((root) => {
  if (root.dataset.quiz === 'main') setupMain(root);
  else if (root.dataset.quiz === 'single') setupSingle(root);
});
