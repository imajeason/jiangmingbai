'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw, HelpCircle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface FractionPreset {
  num: number;
  den: number;
  label: string;
}

const FRACTION_PRESETS: FractionPreset[] = [
  { num: 1, den: 2, label: '1/2' },
  { num: 1, den: 3, label: '1/3' },
  { num: 2, den: 3, label: '2/3' },
  { num: 3, den: 4, label: '3/4' },
];

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export default function EquivalentFractionsLab() {
  const [presetIndex, setPresetIndex] = useState<number>(0);
  const [k, setK] = useState<number>(1);

  const base = FRACTION_PRESETS[presetIndex];
  const a = base.num;
  const b = base.den;
  const newNum = a * k;
  const newDen = b * k;
  const g = gcd(newNum, newDen);
  const reducedNum = newNum / g;
  const reducedDen = newDen / g;

  // Bar dimensions
  const barX = 160;
  const barW = 400;
  const barH = 38;
  const topBarY = 72;
  const botBarY = 172;

  // Circle dimensions
  const topCx = 360;
  const topCy = 250;
  const botCx = 360;
  const botCy = 340;
  const circleR = 32;

  const arcPath = (cx: number, cy: number, r: number, startDeg: number, endDeg: number): string => {
    const s = ((startDeg - 90) * Math.PI) / 180;
    const e = ((endDeg - 90) * Math.PI) / 180;
    const x1 = cx + r * Math.cos(s);
    const y1 = cy + r * Math.sin(s);
    const x2 = cx + r * Math.cos(e);
    const y2 = cy + r * Math.sin(e);
    const laf = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${laf} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
  };

  const filledW = (a / b) * barW;
  const redLineX = barX + filledW;

  return (
    <div className={styles.labContainer}>
      {/* Toolbar */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>等值分数实验室：分子分母同乘，大小不变！</span>
          <span style={{ fontSize: '0.72rem', fontWeight: 600, color: '#64748b', marginLeft: 8 }}>
            五年级下册 · 分数的基本性质
          </span>
        </div>
        <div className={styles.labControls}>
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#b45309',
              background: '#fef3c7',
              padding: '4px 10px',
              borderRadius: 'var(--radius-full)',
            }}
          >
            核心性质：分子分母同乘（或除以）相同的非零数，分数值不变！
          </span>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className={styles.canvasWrapper} style={{ minHeight: '480px', padding: '12px' }}>
        <svg viewBox="0 0 720 500" width="100%" height="500" style={{ maxWidth: '720px' }}>
          {/* Title */}
          <text x="360" y="24" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0f172a" fontFamily="var(--font-mono)">
            {`${a}/${b}`}
            {k > 1 ? ` = ${newNum}/${newDen}` : ''}
          </text>
          <text x="360" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e40af">
            {k > 1
              ? `分子分母同时乘以 ${k}，涂色面积完全一样！`
              : '拖动下方滑块，观察分数等值变化'}
          </text>

          {/* === TOP BAR: Original Fraction === */}
          <text x="80" y={topBarY + barH / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="900" fill="#1d4ed8" fontFamily="var(--font-mono)">
            {`${a}/${b}`}
          </text>
          <rect x={barX} y={topBarY} width={barW} height={barH} rx="5" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          {/* Filled portion */}
          {filledW > 0 && (
            <rect x={barX} y={topBarY} width={filledW} height={barH} rx="5" fill="#3b82f6" opacity="0.85" />
          )}
          {/* Division lines */}
          {Array.from({ length: b - 1 }).map((_, i) => (
            <line
              key={`tb-${i}`}
              x1={barX + ((i + 1) / b) * barW}
              y1={topBarY}
              x2={barX + ((i + 1) / b) * barW}
              y2={topBarY + barH}
              stroke="#64748b"
              strokeWidth="1.5"
            />
          ))}

          {/* === BOTTOM BAR: Equivalent Fraction === */}
          <text x="80" y={botBarY + barH / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="900" fill="#b45309" fontFamily="var(--font-mono)">
            {`${newNum}/${newDen}`}
          </text>
          <rect x={barX} y={botBarY} width={barW} height={barH} rx="5" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          {/* Filled portion */}
          {k > 1 && (newNum / newDen) * barW > 0 && (
            <rect x={barX} y={botBarY} width={(newNum / newDen) * barW} height={barH} rx="5" fill="#f59e0b" opacity="0.85" />
          )}
          {/* Division lines - dashed for subdivisions */}
          {Array.from({ length: newDen - 1 }).map((_, i) => (
            <line
              key={`bb-${i}`}
              x1={barX + ((i + 1) / newDen) * barW}
              y1={botBarY}
              x2={barX + ((i + 1) / newDen) * barW}
              y2={botBarY + barH}
              stroke="#94a3b8"
              strokeWidth="1"
              strokeDasharray="3 2"
            />
          ))}

          {/* === RED REFERENCE LINE === */}
          <line x1={redLineX} y1={topBarY - 6} x2={redLineX} y2={botBarY + barH + 6} stroke="#ef4444" strokeWidth="2.5" strokeDasharray="6 3" />
          <text x={redLineX} y={topBarY - 10} textAnchor="middle" fontSize="10" fontWeight="800" fill="#ef4444">
            涂色边界
          </text>

          {/* === TOP CIRCLE === */}
          <circle cx={topCx} cy={topCy} r={circleR} fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          {Array.from({ length: a }).map((_, i) => (
            <path key={`tc-${i}`} d={arcPath(topCx, topCy, circleR, (i / b) * 360, ((i + 1) / b) * 360)} fill="#3b82f6" opacity="0.85" />
          ))}
          {Array.from({ length: b }).map((_, i) => {
            const angle = ((i / b) * 360 - 90) * (Math.PI / 180);
            return (
              <line
                key={`tl-${i}`}
                x1={topCx}
                y1={topCy}
                x2={topCx + circleR * Math.cos(angle)}
                y2={topCy + circleR * Math.sin(angle)}
                stroke="#64748b"
                strokeWidth="1.5"
              />
            );
          })}
          <text x={topCx + 50} y={topCy + 5} fontSize="13" fontWeight="800" fill="#1d4ed8">
            {`${a}/${b}`}
          </text>

          {/* === BOTTOM CIRCLE === */}
          <circle cx={botCx} cy={botCy} r={circleR} fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          {k > 1 &&
            Array.from({ length: newNum }).map((_, i) => (
              <path key={`bc-${i}`} d={arcPath(botCx, botCy, circleR, (i / newDen) * 360, ((i + 1) / newDen) * 360)} fill="#f59e0b" opacity="0.85" />
            ))}
          {Array.from({ length: newDen }).map((_, i) => {
            const angle = ((i / newDen) * 360 - 90) * (Math.PI / 180);
            return (
              <line
                key={`bl-${i}`}
                x1={botCx}
                y1={botCy}
                x2={botCx + circleR * Math.cos(angle)}
                y2={botCy + circleR * Math.sin(angle)}
                stroke="#94a3b8"
                strokeWidth="1"
                strokeDasharray="3 2"
              />
            );
          })}
          <text x={botCx + 50} y={botCy + 5} fontSize="13" fontWeight="800" fill="#b45309">
            {`${newNum}/${newDen}`}
          </text>

          {/* === EQUALITY BADGE === */}
          <rect x="460" y="270" width="220" height="50" rx="10" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2" />
          <text x="570" y="292" textAnchor="middle" fontSize="14" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
            {`${a}/${b} = ${newNum}/${newDen}`}
          </text>
          <text x="570" y="310" textAnchor="middle" fontSize="11" fontWeight="700" fill="#166534">
            涂色面积完全相等！
          </text>

          {/* === FORMULA CARDS === */}
          <rect x="80" y="400" width="260" height="48" rx="8" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
          <text x="210" y="420" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1d4ed8" fontFamily="var(--font-mono)">
            {`${a}/${b} = (${a}×${k})/(${b}×${k})`}
          </text>
          <text x="210" y="438" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2563eb">
            分子分母同乘 {k}（扩分）
          </text>

          <rect x="380" y="400" width="260" height="48" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="510" y="420" textAnchor="middle" fontSize="13" fontWeight="900" fill="#b45309" fontFamily="var(--font-mono)">
            {`(${newNum}÷${g})/(${newDen}÷${g}) = ${reducedNum}/${reducedDen}`}
          </text>
          <text x="510" y="438" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">
            分子分母同除以最大公因数（约分）
          </text>

          {/* Note */}
          <text x="360" y="475" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ef4444">
            注意：乘或除的数必须不为 0！
          </text>
        </svg>
      </div>

      {/* Controls Panel */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* Fraction preset buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              <HelpCircle size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              选择基准分数：
            </span>
            {FRACTION_PRESETS.map((p, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${presetIndex === idx ? styles.controlBtnActive : ''}`}
                onClick={() => setPresetIndex(idx)}
                style={{ fontSize: '0.78rem' }}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Multiplier slider */}
          <div className={styles.sliderGroup}>
            <label className={styles.sliderLabel}>
              倍数 k（分子分母同时乘以 k）：
            </label>
            <input
              className={styles.sliderInput}
              type="range"
              min={1}
              max={5}
              step={1}
              value={k}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setK(Number(e.target.value))}
            />
            <span className={styles.sliderValue}>k = {k}</span>
          </div>

          {/* Reset button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            <button
              className="btn btn-secondary"
              onClick={() => { setPresetIndex(0); setK(1); }}
              style={{ padding: '8px 12px', fontSize: '0.85rem' }}
            >
              <RotateCcw size={14} />
              <span>重置</span>
            </button>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>
              当前等式：{`${a}/${b} = ${newNum}/${newDen}`}
              {k > 1 ? `（同乘 ${k}）` : ''}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}