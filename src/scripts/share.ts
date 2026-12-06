import type { QuizResult } from '../lib/scoring.ts';
import { encodeAnswers, encodeScores } from '../lib/scoring.ts';

export function absolute(path: string): string {
  return new URL(path, window.location.origin).href;
}

export function resultPagePath(result: QuizResult): string {
  return `/result/${result.primary.id}/`;
}

export function fullResultPath(result: QuizResult, answers: number[]): string {
  const scores = encodeScores(result.scores);
  const encodedAnswers = encodeAnswers(answers);
  return `/result/?s=${encodeURIComponent(scores)}&a=${encodedAnswers}`;
}

export function shareText(result: QuizResult): string {
  return `I got ${result.primary.name} (wing: ${result.secondary.name}) on the dere test. Which dere are you?`;
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

export async function shareResult(
  result: QuizResult,
  url: string,
  text: string,
): Promise<'shared' | 'copied' | 'cancelled'> {
  if (navigator.share) {
    try {
      await navigator.share({
        title: `${result.primary.name} — Whichtype Dere Test`,
        text,
        url,
      });
      return 'shared';
    } catch {
      return 'cancelled';
    }
  }
  const ok = await copyText(`${text} ${url}`);
  return ok ? 'copied' : 'cancelled';
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const value =
    clean.length === 3
      ? clean
          .split('')
          .map((char) => char + char)
          .join('')
      : clean;
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function fitFontSize(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  startSize: number,
  minSize: number,
  weight: number,
): number {
  let size = startSize;
  while (size > minSize) {
    ctx.font = `${weight} ${size}px "Segoe UI", system-ui, -apple-system, Arial, sans-serif`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 4;
  }
  return size;
}

export async function downloadShareCard(result: QuizResult): Promise<boolean> {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 675;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  const primary = result.primary;
  const secondary = result.secondary;

  const bg = ctx.createLinearGradient(0, 0, 1200, 675);
  bg.addColorStop(0, '#150b26');
  bg.addColorStop(0.55, '#0d0819');
  bg.addColorStop(1, '#07040d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1200, 675);

  const glow = ctx.createRadialGradient(980, 60, 0, 980, 60, 640);
  glow.addColorStop(0, hexToRgba(primary.color, 0.34));
  glow.addColorStop(0.55, hexToRgba(primary.color, 0.08));
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1200, 675);

  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 34, 34, 1132, 607, 28);
  ctx.stroke();

  ctx.fillStyle = '#f6f0ff';
  ctx.font = '800 26px "Segoe UI", system-ui, -apple-system, Arial, sans-serif';
  ctx.fillText('whichtype', 74, 88);
  const brandWidth = ctx.measureText('whichtype').width;
  ctx.fillStyle = primary.color;
  ctx.fillText('.app', 74 + brandWidth, 88);

  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.font = '700 20px "Segoe UI", system-ui, -apple-system, Arial, sans-serif';
  ctx.fillText('DERE TEST RESULT', 74, 168);

  ctx.fillStyle = '#ffffff';
  const nameSize = fitFontSize(ctx, primary.name, 560, 108, 56, 800);
  ctx.font = `800 ${nameSize}px "Segoe UI", system-ui, -apple-system, Arial, sans-serif`;
  ctx.fillText(primary.name, 72, 300);

  ctx.fillStyle = primary.color;
  ctx.font = '500 26px "Segoe UI", system-ui, -apple-system, Arial, sans-serif';
  ctx.fillText(primary.kana, 76, 348);

  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.font = '400 24px "Segoe UI", system-ui, -apple-system, Arial, sans-serif';
  const tagline = primary.tagline;
  const words = tagline.split(' ');
  let line = '';
  let lineY = 400;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > 520 && line) {
      ctx.fillText(line, 74, lineY);
      line = word;
      lineY += 34;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, 74, lineY);

  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.font = '600 24px "Segoe UI", system-ui, -apple-system, Arial, sans-serif';
  ctx.fillText(`Wing: ${secondary.name}  ·  ${secondary.percent}%`, 74, 506);

  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.font = '400 20px "Segoe UI", system-ui, -apple-system, Arial, sans-serif';
  ctx.fillText('which dere are you? · whichtype.app', 74, 592);

  // Right panel with the top three bars.
  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  drawRoundedRect(ctx, 690, 180, 396, 330, 22);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.1)';
  ctx.stroke();

  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.font = '700 18px "Segoe UI", system-ui, -apple-system, Arial, sans-serif';
  ctx.fillText('TOP 3 TYPES', 720, 224);

  const top = result.rows.slice(0, 3);
  const maxPercent = Math.max(1, top[0]?.percent ?? 1);
  top.forEach((row, index) => {
    const y = 270 + index * 78;
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.font = '600 21px "Segoe UI", system-ui, -apple-system, Arial, sans-serif';
    ctx.fillText(row.name, 720, y);

    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.textAlign = 'right';
    ctx.fillText(`${row.percent}%`, 1050, y);
    ctx.textAlign = 'left';

    ctx.fillStyle = 'rgba(255,255,255,0.09)';
    drawRoundedRect(ctx, 720, y + 12, 330, 10, 5);
    ctx.fill();

    const width = Math.max(10, (row.percent / maxPercent) * 330);
    const barGradient = ctx.createLinearGradient(720, 0, 720 + width, 0);
    barGradient.addColorStop(0, row.color);
    barGradient.addColorStop(1, row.colorAlt);
    ctx.fillStyle = barGradient;
    drawRoundedRect(ctx, 720, y + 12, width, 10, 5);
    ctx.fill();
  });

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((value) => resolve(value), 'image/png'),
  );
  if (!blob) return false;

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `whichtype-${primary.id}.png`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return true;
}
