'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

/* ── helpers ─────────────────────────────────────── */
function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}
function simplify(n: number, d: number): [number, number] {
  const g = gcd(n, d);
  return [n / g, d / g];
}

/* ── types & presets ─────────────────────────────── */
interface FractionPreset {
  a: number; b: number; c: number; d: number; label: string;
}

const PRESETS: FractionPreset[] = [
  { a: 1, b: 2, c: 1, d: 3, label: '½ × ⅓' },
  { a: 2, b: 3, c: 3, d: 4, label: '⅔ × ¾' },
  { a: 3, b: 5, c: 1, d: 2, label: '⅗ × ½' },
];

const STEP_TITLES = ['准备涂色', '竖分涂蓝', '横分叠橙', '得出结论'];

/* ── component ───────────────────────────────────── */
export default function FractionMultiplyLab() {
  const [a, setA] = useState<number>(1);
  const [b, setB] = useState<number>(2);
  const [c, setC] = useState<number>(1);
  const [d, setD] = useState<number>(2);
  const [step, setStep] = useState<number>(0); // 0-3
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  /* clamp helpers */
  const safeB = Math.max(2, Math.min(5, b));
  const safeA = Math.max(1, Math.min(safeB - 1, a));
  const safeD = Math.max(2, Math.min(5, d));
  const safeC = Math.max(1, Math.min(safeD - 1, c));

  /* derived values */
  const numResult = safeA * safeC;
  const denResult = safeB * safeD;
  const [sn, sd] = simplify(numResult, denResult);
  const isSimplified = sn === numResult && sd === denResult;

  /* auto-play */
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isPlaying) {
      if (step < 3) {
        timer = setTimeout(() => setStep((p) => p + 1), 1600);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, step]);

  const handleNext = useCallback(() => {
    setIsPlaying(false);
    setStep((p) => (p < 3 ? p + 1 : 0));
  }, []);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setStep(0);
  }, []);

  const applyPreset = (p: FractionPreset) => {
    setA(p.a); setB(p.b); setC(p.c); setD(p.d);
    setStep(0); setIsPlaying(false);
  };

  /* SVG geometry */
  const GRID_X = 180;
  const GRID_Y = 72;
  const GRID_W = 340;
  const GRID_H = 260;
  const colW = GRID_W / safeB;
  const rowH = GRID_H / safeD;

  /* render grid cells */
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < safeD; r++) {
    for (let cl = 0; cl < safeB; cl++) {
      const x = GRID_X + cl * colW;
      const y = GRID_Y + r * rowH;
      const inBlue = cl < safeA;
      const inOrange = r < safeC;
      const overlap = inBlue && inOrange;

      let fill = '#ffffff';
      if (step >= 2 && overlap) fill = '#f97316';
      else if (step >= 1 && inBlue) fill = '#93c5fd';
      else if (step >= 2 && inOrange) fill = '#fed7aa';

      cells.push(
        <rect
          key={`cell-${r}-${cl}`}
          x={x} y={y} width={colW} height={rowH}
          fill={fill}
          stroke="#94a3b8"
          strokeWidth={1}
          rx={2}
        />
      );

      /* overlap count label on step 3 */
      if (step >= 3 && overlap) {
        cells.push(
          <text
            key={`cnt-${r}-${cl}`}
            x={x + colW / 2} y={y + rowH / 2 + 5}
            textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff"
          >
            ✓
          </text>
        );
      }
    }
  }

  /* grid lines */
  const vLines: React.ReactNode[] = [];
  for (let i = 1; i < safeB; i++) {
    vLines.push(
      <line key={`v${i}`} x1={GRID_X + i * colW} y1={GRID_Y} x2={GRID_X + i * colW} y2={GRID_Y + GRID_H} stroke="#64748b" strokeWidth={1.5} />
    );
  }
  const hLines: React.ReactNode[] = [];
  for (let i = 1; i < safeD; i++) {
    hLines.push(
      <line key={`h${i}`} x1={GRID_X} y1={GRID_Y + i * rowH} x2={GRID_X + GRID_W} y2={GRID_Y + i * rowH} stroke="#64748b" strokeWidth={1.5} />
    );
  }

  return (
    <div className={styles.labContainer}>
      {/* ── toolbar ──────────────────────────────── */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#7c3aed" />
          <span>分数乘法实验室：折纸染色面积模型</span>
          <span style={{ fontSize: '0.72rem', background: '#ede9fe', color: '#6d28d9', padding: '2px 8px', borderRadius: '9999px', fontWeight: 700, marginLeft: 8 }}>
            六年级上册 · 分数乘法
          </span>
        </div>
        <div className={styles.labControls}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#6d28d9', background: '#ede9fe', padding: '4px 10px', borderRadius: '9999px' }}>
            核心公式：a/b × c/d = (a×c) / (b×d)
          </span>
        </div>
      </div>

      {/* ── canvas ───────────────────────────────── */}
      <div className={styles.canvasWrapper} style={{ minHeight: '480px', padding: '12px' }}>
        <svg viewBox="0 0 720 460" width="100%" height="460" style={{ maxWidth: '720px' }}>
          {/* title */}
          <text x="350" y="28" textAnchor="middle" fontSize="24" fontWeight="900" fill="#0f172a">
            {`${safeA}/${safeB}`} × {`${safeC}/${safeD}`} = ?
          </text>
          <text x="350" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6d28d9">
            大正方形面积代表 &quot;1&quot;，通过两次涂色直观理解分数乘法
          </text>

          {/* outer border */}
          <rect x={GRID_X} y={GRID_Y} width={GRID_W} height={GRID_H} fill="none" stroke="#334155" strokeWidth={2.5} rx={3} />

          {/* cells */}
          {cells}

          {/* vertical lines (step >= 1) */}
          {step >= 1 && vLines}

          {/* horizontal lines (step >= 2) */}
          {step >= 2 && hLines}

          {/* column bracket labels */}
          {step >= 1 && (
            <g>
              <text x={GRID_X + (safeA * colW) / 2} y={GRID_Y - 6} textAnchor="middle" fontSize="13" fontWeight="800" fill="#2563eb">
                {`${safeA}/${safeB}`}（{safeA} 列）
              </text>
              {/* bracket */}
              <line x1={GRID_X} y1={GRID_Y - 14} x2={GRID_X + safeA * colW} y2={GRID_Y - 14} stroke="#3b82f6" strokeWidth={2} />
              <line x1={GRID_X} y1={GRID_Y - 10} x2={GRID_X} y2={GRID_Y - 18} stroke="#3b82f6" strokeWidth={2} />
              <line x1={GRID_X + safeA * colW} y1={GRID_Y - 10} x2={GRID_X + safeA * colW} y2={GRID_Y - 18} stroke="#3b82f6" strokeWidth={2} />
            </g>
          )}

          {/* row bracket labels */}
          {step >= 2 && (
            <g>
              <text x={GRID_X + GRID_W + 10} y={GRID_Y + (safeC * rowH) / 2 + 5} textAnchor="start" fontSize="13" fontWeight="800" fill="#ea580c">
                {`${safeC}/${safeD}`}（{safeC} 行）
              </text>
              <line x1={GRID_X + GRID_W + 6} y1={GRID_Y} x2={GRID_X + GRID_W + 6} y2={GRID_Y + safeC * rowH} stroke="#f97316" strokeWidth={2} />
              <line x1={GRID_X + GRID_W + 2} y1={GRID_Y} x2={GRID_X + GRID_W + 10} y2={GRID_Y} stroke="#f97316" strokeWidth={2} />
              <line x1={GRID_X + GRID_W + 2} y1={GRID_Y + safeC * rowH} x2={GRID_X + GRID_W + 10} y2={GRID_Y + safeC * rowH} stroke="#f97316" strokeWidth={2} />
            </g>
          )}

          {/* step description */}
          <text x="350" y={GRID_Y + GRID_H + 24} textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">
            {step === 0 && '点击「下一步」或「一键演示」开始涂色'}
            {step === 1 && `第 1 步：竖向分成 ${safeB} 列，前 ${safeA} 列涂蓝色 → 表示 ${safeA}/${safeB}`}
            {step === 2 && `第 2 步：横向分成 ${safeD} 行，蓝色区域中前 ${safeC} 行叠涂橙色 → 重叠区即答案`}
            {step === 3 && `重叠区 = ${safeA}×${safeC} = ${numResult} 格，总格数 = ${safeB}×${safeD} = ${denResult} 格`}
          </text>

          {/* ── formula area ──────────────────────── */}
          {step >= 3 && (
            <g transform="translate(60, 370)">
              <rect x="0" y="0" width="600" height="80" rx="12" fill="#f0fdf4" stroke="#22c55e" strokeWidth={2.5} />

              {/* formula line */}
              <text x="300" y="28" textAnchor="middle" fontSize="20" fontWeight="900" fontFamily="monospace">
                <tspan fill="#2563eb">{`${safeA}`}</tspan>
                <tspan fill="#334155">/{`${safeB}`} × </tspan>
                <tspan fill="#ea580c">{`${safeC}`}</tspan>
                <tspan fill="#334155">/{`${safeD}`} = </tspan>
                <tspan fill="#2563eb">{`${safeA}×${safeC}`}</tspan>
                <tspan fill="#334155"> / </tspan>
                <tspan fill="#ea580c">{`${safeB}×${safeD}`}</tspan>
              </text>

              {/* result */}
              <text x="300" y="56" textAnchor="middle" fontSize="22" fontWeight="900" fill="#15803d" fontFamily="monospace">
                {`${numResult}/${denResult}`}
                {!isSimplified && (
                  <tspan> = {`${sn}/${sd}`}</tspan>
                )}
                {isSimplified && (
                  <tspan fill="#16a34a">（已是最简）</tspan>
                )}
              </text>

              {/* check icon */}
              <g transform="translate(570, 38)">
                <circle cx="0" cy="0" r="14" fill="#22c55e" />
                <path d="M -6 0 L -2 4 L 6 -4" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>
          )}

          {/* placeholder when step < 3 */}
          {step < 3 && (
            <g transform="translate(60, 380)">
              <rect x="0" y="0" width="600" height="52" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth={1.5} />
              <text x="300" y="32" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">
                {step === 0 && '准备好后开始演示，观察分数乘法的面积模型含义'}
                {step === 1 && '蓝色区域已涂好，继续下一步看第二次涂色'}
                {step === 2 && '重叠区已出现！再点一步查看计算结果'}
              </text>
            </g>
          )}

          {/* legend */}
          <g transform="translate(560, 80)">
            <rect x="0" y="0" width="140" height={step >= 2 ? 72 : 36} rx="8" fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.5} />
            <rect x="10" y="10" width="16" height="16" rx="3" fill="#93c5fd" stroke="#3b82f6" strokeWidth={1} />
            <text x="32" y="23" fontSize="12" fontWeight="700" fill="#334155">
              {`${safeA}/${safeB}`} 区域
            </text>
            {step >= 2 && (
              <>
                <rect x="10" y="36" width="16" height="16" rx="3" fill="#f97316" stroke="#ea580c" strokeWidth={1} />
                <text x="32" y="49" fontSize="12" fontWeight="700" fill="#334155">
                  重叠区（答案）
                </text>
              </>
            )}
          </g>

          {/* star reward */}
          {step === 3 && (
            <g transform="translate(680, 420)">
              <path d="M 0 -14 L 4 -4 L 15 -4 L 6 3 L 9 13 L 0 7 L -9 13 L -6 3 L -15 -4 L -4 -4 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
            </g>
          )}
        </svg>
      </div>

      {/* ── controls panel ───────────────────────── */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* presets */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              经典预设：
            </span>
            {PRESETS.map((p, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${a === p.a && b === p.b && c === p.c && d === p.d ? styles.controlBtnActive : ''}`}
                onClick={() => applyPreset(p)}
                style={{ fontSize: '0.78rem' }}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* fraction sliders */}
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            {/* first fraction a/b */}
            <div className={styles.sliderGroup} style={{ flex: 1, minWidth: 200 }}>
              <span className={styles.sliderLabel} style={{ color: '#2563eb' }}>
                第一个分数：{`${safeA}/${safeB}`}
              </span>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: '0.7rem', color: '#64748b' }}>分子 a（1~{safeB - 1}）</span>
                  <input
                    className={styles.sliderInput}
                    type="range" min={1} max={safeB - 1} value={safeA}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setA(Number(e.target.value))}
                  />
                </div>
                <span className={styles.sliderValue}>{safeA}</span>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: '0.7rem', color: '#64748b' }}>分母 b（2~5）</span>
                  <input
                    className={styles.sliderInput}
                    type="range" min={2} max={5} value={safeB}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      const nb = Number(e.target.value);
                      setB(nb);
                      if (a > nb - 1) setA(nb - 1);
                    }}
                  />
                </div>
                <span className={styles.sliderValue}>{safeB}</span>
              </div>
            </div>

            {/* second fraction c/d */}
            <div className={styles.sliderGroup} style={{ flex: 1, minWidth: 200 }}>
              <span className={styles.sliderLabel} style={{ color: '#ea580c' }}>
                第二个分数：{`${safeC}/${safeD}`}
              </span>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: '0.7rem', color: '#64748b' }}>分子 c（1~{safeD - 1}）</span>
                  <input
                    className={styles.sliderInput}
                    type="range" min={1} max={safeD - 1} value={safeC}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setC(Number(e.target.value))}
                  />
                </div>
                <span className={styles.sliderValue}>{safeC}</span>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: '0.7rem', color: '#64748b' }}>分母 d（2~5）</span>
                  <input
                    className={styles.sliderInput}
                    type="range" min={2} max={5} value={safeD}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      const nd = Number(e.target.value);
                      setD(nd);
                      if (c > nd - 1) setC(nd - 1);
                    }}
                  />
                </div>
                <span className={styles.sliderValue}>{safeD}</span>
              </div>
            </div>
          </div>

          {/* step controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                className="btn btn-primary"
                onClick={() => {
                  if (step >= 3) setStep(0);
                  setIsPlaying(!isPlaying);
                }}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                <span>{isPlaying ? '暂停' : step === 0 ? '一键自动演示' : '继续演示'}</span>
              </button>

              <button className="btn btn-secondary" onClick={handleNext} style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                <span>下一步（{step + 1} / 4）</span>
                <ChevronRight size={14} />
              </button>

              <button className="btn btn-secondary" onClick={handleReset} style={{ padding: '8px 12px', fontSize: '0.85rem' }} title="重置">
                <RotateCcw size={14} />
                <span>重置</span>
              </button>
            </div>

            {/* step pills */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {STEP_TITLES.map((title, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.72rem', padding: '3px 8px', borderRadius: '9999px',
                    background: step === idx ? '#7c3aed' : '#f1f5f9',
                    color: step === idx ? '#ffffff' : '#64748b', fontWeight: 600,
                  }}
                >
                  {idx + 1}. {title}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}