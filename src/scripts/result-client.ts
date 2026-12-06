import { questions } from '../data/questions.ts';
import {
  buildResult,
  decodeScores,
  parseAnswersParam,
  scoreAnswers,
} from '../lib/scoring.ts';
import { renderMainResult } from './result-ui.ts';

const root = document.querySelector<HTMLElement>('[data-result-viewer]');

if (root) {
  const params = new URLSearchParams(window.location.search);
  const answers = parseAnswersParam(params.get('a'), questions);
  const scores = decodeScores(params.get('s'));

  let result = null;
  if (answers) {
    result = scoreAnswers(questions, answers);
  } else if (scores) {
    result = buildResult(scores, []);
  }

  if (result) {
    root.removeAttribute('data-fallback-visible');
    renderMainResult(root, result, {
      answers: answers ?? undefined,
      showResultPageLink: true,
    });
  }
}
