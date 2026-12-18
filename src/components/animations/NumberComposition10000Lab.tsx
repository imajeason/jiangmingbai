'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const PRESETS = [
  { value: 3405, label: '3405', hint: '十位为0' },
  { value: 2060, label: '2060', hint: '百位个位为0' },
  { value: 4008, label: '4008', hint: '中间双0' },
  { value: 1234, label: '1234', hint: '各位非0' },
];

const COL_CENTERS = [95, 265, 435, 605];
const COLORS = ['#8B5CF6', '#3B82F6', '#22C55E', '#F97316'];
const BG_COLORS = ['#F5F3FF', '#EFF6FF', '#F0FDF4', '#FFF7ED'];
const LABELS = ['千位', '百位', '十位', '个位'];

function getDigits(num: number): [number, number, number, number] {
  return [Math.floor(num / 1000), Math.floor((num % 1000) / 100), Math.floor((num % 100) / 10), num % 10];
}

function buildChinese(d: [number, number, number, number]): string {
  const names = ['个千', '个百', '个十', '个一'];
  const parts: string[] = [];
  for (let i = 0; i < 4; i++) {
    if (d[i] > 0) parts.push(d[i] + names[i]);
  }
  return parts.length === 0 ? '零' : parts.join('、');
}

function buildExpanded(d: [number, number, number, number]): string {
  const vals = [d[0] * 1000, d[1] * 100, d[2] * 10, d[3]];
  const nonZero = vals.filter((v) => v > 0);
  if (nonZero.length === 0) return '0';
  return nonZero.join(' + ');
}

function ThousandCube({ cx, cy }: { cx: number; cy: number }) {
  const s = 16;
  const dx = 8;
  const dy = 5;
  return (
    <g>
      <polygon points={`${cx - s},${cy + s} ${cx + s},${cy + s} ${cx + s},${cy - s} ${cx - s},${cy - s}`} fill="#A78BFA" stroke="#6D28D9" strokeWidth="1.5" />
      <polygon points={`${cx - s},${cy - s} ${cx + s},${cy - s} ${cx + s + dx},${cy - s - dy} ${cx - s + dx},${cy - s - dy}`} fill="#C4B5FD" stroke="#6D28D9" strokeWidth="1.5" />
      <polygon points={`${cx + s},${cy - s} ${cx + s + dx},${cy - s - dy} ${cx + s + dx},${cy + s - dy} ${cx + s},${cy + s}`} fill="#7C3AED" stroke="#6D28D9" strokeWidth="1.5" />
      <text x={cx} y={cy + 4} textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">1000</text>
    </g>
  );
}

function HundredBlock({ cx, cy }: { cx: number; cy: number }) {
  const w = 32;
  const h = 32;
  const cellSize = w / 5;
  return (
    <g>
      <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1.5" rx="2" />
      {[1, 2, 3, 4].map((i) => (
        <React.Fragment key={i}>
          <line x1={cx - w / 2 + i * cellSize} y1={cy - h / 2} x2={cx - w / 2 + i * cellSize} y2={cy + h / 2} stroke="#3B82F6" strokeWidth="0.5" />
          <line x1={cx - w / 2} y1={cy - h / 2 + i * cellSize} x2={cx + w / 2} y2={cy - h / 2 + i * cellSize} stroke="#3B82F6" strokeWidth="0.5" />
        </React.Fragment>
      ))}
      <text x={cx} y={cy + 4} textAnchor="middle" fill="#1E40AF" fontSize="9" fontWeight="bold">100</text>
    </g>
  );
}

function TenBar({ cx, cy }: { cx: number; cy: number }) {
  const w = 8;
  const h = 32;
  const cellSize = h / 5;
  return (
    <g>
      <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} fill="#86EFAC" stroke="#15803D" strokeWidth="1.5" rx="1" />
      {[1, 2, 3, 4].map((i) => (
        <line key={i} x1={cx - w / 2} y1={cy - h / 2 + i * cellSize} x2={cx + w / 2} y2={cy - h / 2 + i * cellSize} stroke="#22C55E" strokeWidth="0.5" />
      ))}
    </g>
  );
}

function UnitCube({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <rect x={cx - 6} y={cy - 6} width="12" height="12" fill="#FDBA74" stroke="#C2410C" strokeWidth="1.5" rx="1" />
    </g>
  );
}

function renderIcons(digit: number, colIdx: number, digitIndex: number): React.ReactNode[] {
  const icons: React.ReactNode[] = [];
  if (digit === 0) return icons;
  const cx = COL_CENTERS[colIdx];
  const perRow = digitIndex <= 1 ? 3 : 3;
  const stepX = digitIndex === 0 ? 44 : digitIndex === 1 ? 40 : 28;
  const stepY = digitIndex <= 1 ? 48 : 42;

  for (let i = 0; i < digit; i++) {
    const row = Math.floor(i / perRow);
    const col = i % perRow;
    const colsInThisRow = Math.min(perRow, digit - row * perRow);
    const totalWidth = (colsInThisRow - 1) * stepX;
    const x = cx - totalWidth / 2 + col * stepX;
    const y = 112 + row * stepY;

    if (digitIndex === 0) {
      icons.push(<ThousandCube key={i} cx={x} cy={y} />);
    } else if (digitIndex === 1) {
      icons.push(<HundredBlock key={i} cx={x} cy={y} />);
    } else if (digitIndex === 2) {
      icons.push(<TenBar key={i} cx={x} cy={y} />);
    } else {
      icons.push(<UnitCube key={i} cx={x} cy={y} />);
    }
  }
  return icons;
}

export default function NumberComposition10000Lab() {
  const [number, setNumber] = useState(3405);
  const digits = getDigits(number);

  const updateDigit = (index: number, delta: number) => {
    const newDigits = [...digits] as [number, number, number, number];
    const minVal = index === 0 ? 1 : 0;
    const maxVal = 9;
    newDigits[index] = Math.max(minVal, Math.min(maxVal, newDigits[index] + delta));
    setNumber(newDigits[0] * 1000 + newDigits[1] * 100 + newDigits[2] * 10 + newDigits[3]);
  };

  const reset = () => setNumber(3405);

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#8B5CF6" />
        <span style={{ fontWeight: 'bold', fontSize: 16 }}>万以内数的组成</span>
        <button onClick={reset} className={styles.controlBtn} title="重置">
          <RotateCcw size={16} />
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" height="100%" style={{ display: 'block' }}>
          {/* Title */}
          <text x="360" y="28" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#1F2937">
            {'数字 '}
            {number}
            {' 的组成分解'}
          </text>

          {/* Column backgrounds and headers */}
          {LABELS.map((label, i) => (
            <g key={i}>
              <rect x={COL_CENTERS[i] - 75} y={38} width="150" height="240" rx="8" fill={BG_COLORS[i]} stroke={COLORS[i]} strokeWidth="1.5" />
              <text x={COL_CENTERS[i]} y={56} textAnchor="middle" fontSize="14" fontWeight="bold" fill={COLORS[i]}>
                {label}
              </text>
              <text x={COL_CENTERS[i]} y={72} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#374151">
                {digits[i]}
              </text>
            </g>
          ))}

          {/* Icons for each digit */}
          {digits.map((digit, i) => {
            if (digit === 0) {
              return (
                <g key={`zero-${i}`}>
                  <rect x={COL_CENTERS[i] - 55} y={90} width="110" height="60" rx="6" fill="none" stroke={COLORS[i]} strokeWidth="2" strokeDasharray="6 4" />
                  <text x={COL_CENTERS[i]} y={118} textAnchor="middle" fontSize="13" fontWeight="bold" fill={COLORS[i]}>
                    0（用0占位！）
                  </text>
                </g>
              );
            }
            return <g key={`icons-${i}`}>{renderIcons(digit, i, i)}</g>;
          })}

          {/* Expanded form */}
          <rect x="30" y={295} width="660" height="45" rx="8" fill="#FEFCE8" stroke="#EAB308" strokeWidth="1.5" />
          <text x="360" y={323} textAnchor="middle" fontSize="16" fontWeight="bold" fill="#92400E">
            {number + ' = ' + buildExpanded(digits)}
          </text>

          {/* Chinese composition */}
          <rect x="30" y={350} width="660" height="45" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
          <text x="360" y={378} textAnchor="middle" fontSize="16" fontWeight="bold" fill="#065F46">
            {number + ' 由 ' + buildChinese(digits) + ' 组成'}
          </text>
        </svg>
      </div>

      {/* Controls below SVG */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '12px 0', justifyContent: 'center' }}>
        {PRESETS.map((p) => (
          <button
            key={p.value}
            className={number === p.value ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setNumber(p.value)}
            title={p.hint}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '4px 0', justifyContent: 'center' }}>
        {LABELS.map((label, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4, background: BG_COLORS[i], borderRadius: 6, padding: '4px 8px' }}>
            <span style={{ fontSize: 12, fontWeight: 'bold', color: COLORS[i] }}>{label}</span>
            <button className={styles.controlBtn} onClick={() => updateDigit(i, -1)} disabled={(i === 0 && digits[0] <= 1) || digits[i] <= 0}>
              −
            </button>
            <span style={{ fontWeight: 'bold', fontSize: 16, minWidth: 20, textAlign: 'center' }}>{digits[i]}</span>
            <button className={styles.controlBtn} onClick={() => updateDigit(i, 1)} disabled={digits[i] >= 9}>
              +
            </button>
          </div>
        ))}
      </div>

      {/* Tip */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 0', justifyContent: 'center' }}>
        <CheckCircle2 size={16} color="#10B981" />
        <span style={{ fontSize: 13, color: '#374151' }}>
          {'提示：某一位是0时，要用0占位哦！试试不同的数字吧~'}
        </span>
      </div>
    </div>
  );
}