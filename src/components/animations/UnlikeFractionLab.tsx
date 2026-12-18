'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface FractionPreset {
  a: number;
  b: number;
  c: number;
  d: number;
  op: '+' | '-';
  label: string;
}

const PRESETS: FractionPreset[] = [
  { a: 1, b: 2, c: 1, d: 3, op: '+', label: '1/2 + 1/3' },
  { a: 1, b: 3, c: 1, d: 4, op: '+', label: '1/3 + 1/4' },
  { a: 3, b: 4, c: 1, d: 6, op: '-', label: '3/4 - 1/6' },
  { a: 2, b: 5, c: 1, d: 2, op: '+', label: '2/5 + 1/2' },
];

const STEP_TITLES = ['观察异分母', '通分统一格子', '同分母计算'];

function gcd(x: number, y: number): number {
  return y === 0 ? x : gcd(y, x % y);
}

function lcm(a: number, b: number): number {
  return (a * b) / gcd(a, b);
}

export default function UnlikeFractionLab() {
  const [presetIndex, setPresetIndex] = useState<number>(0);
  const [step, setStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const preset = PRESETS[presetIndex];
  const { a, b, c, d, op } = preset;
  const L = lcm(b, d);
  const na = a * (L / b);
  const nc = c * (L / d);
  const resultNum = op === '+' ? na + nc : na - nc;
  const g = gcd(Math.abs(resultNum), L);
  const finalN = resultNum / g;
  const finalD = L / g;

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isPlaying) {
      if (step < 2) {
        timer = setTimeout(() => setStep((prev) => prev + 1), 1800);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, step]);

  const handleNextStep = (): void => {
    setIsPlaying(false);
    setStep((prev) => (prev < 2 ? prev + 1 : 0));
  };

  const handleReset = (): void => {
    setIsPlaying(false);
    setStep(0);
  };

  // SVG layout constants
  const SQ = 150; // square side length
  const LX = 30; // left square x
  const RX = 210; // right square x
  const SY = 75; // squares y position
  const RESX = 420; // result square x

  const renderGrid = (
    ox: number,
    oy: number,
    cols: number,
    rows: number,
    filledCols: number[],
    fillColor: string,
    strokeColor: string,
    showLabels: boolean
  ): React.ReactElement[] => {
    const cw = SQ / cols;
    const rh = SQ / rows;
    const cells: React.ReactElement[] = [];
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const x = ox + col * cw;
        const y = oy + r * rh;
        const isFilled = filledCols.includes(col);
        cells.push(
          <rect
            key={`c${r}-${col}`}
            x={x}
            y={y}
            width={cw}
            height={rh}
            fill={isFilled ? fillColor : '#ffffff'}
            stroke={strokeColor}
            strokeWidth={1.2}
          />
        );
      }
    }
    if (showLabels) {
      for (let col = 0; col < cols; col++) {
        cells.push(
          <text
            key={`lbl${col}`}
            x={ox + col * cw + cw / 2}
            y={oy - 5}
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#475569"
          >
            {col + 1}
          </text>
        );
      }
    }
    return cells;
  };

  const leftFilledCols: number[] = Array.from({ length: a }, (_, i) => i);
  const rightFilledRows: number[] = Array.from({ length: c }, (_, i) => i);
  const resultFilledCols: number[] = Array.from({ length: Math.abs(resultNum) }, (_, i) => i);

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>异分母分数实验室：通分的可视化魔法</span>
          <span style={{ fontSize: '0.72rem', padding: '2px 8px', borderRadius: '9999px', background: '#dbeafe', color: '#1e40af', fontWeight: 600 }}>
            五年级下册 · 异分母分数加减法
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
            核心原理：只有把小块切得一样大，才能把块数加减起来！
          </span>
        </div>
      </div>

      {/* 核心 SVG 实验工作台 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '430px', padding: '16px' }}>
        <svg viewBox="0 0 720 380" width="100%" height="380" style={{ maxWidth: '720px' }}>
          {/* 题目标题 */}
          <text x="360" y="24" textAnchor="middle" fontSize="24" fontWeight="900" fill="#0f172a" fontFamily="var(--font-mono)">
            {`${a}/${b} ${op} ${c}/${d} = ?`}
          </text>
          <text x="360" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e40af">
            {step === 0
              ? '观察：两个分数的分母不同，小块大小不一样，不能直接加减！'
              : step === 1
              ? `通分：找 ${b} 和 ${d} 的最小公倍数 = ${L}，把两块蛋糕切成同样大的小格！`
              : `计算结果：${na}/${L} ${op} ${nc}/${L} = ${finalN}/${finalD}`}
          </text>

          {/* ====== 左侧正方形 a/b ====== */}
          <g>
            <rect x={LX - 2} y={SY - 2} width={SQ + 4} height={SQ + 4} rx="4" fill="#f8fafc" stroke="#3b82f6" strokeWidth="2.5" />
            {step === 0 && renderGrid(LX, SY, b, 1, leftFilledCols, '#3b82f6', '#93c5fd', true)}
            {step >= 1 && renderGrid(LX, SY, L, b, leftFilledCols, '#3b82f6', '#93c5fd', false)}
            <text x={LX + SQ / 2} y={SY + SQ + 20} textAnchor="middle" fontSize="16" fontWeight="900" fill="#1d4ed8" fontFamily="var(--font-mono)">
              {step === 0 ? `${a}/${b}` : `${na}/${L}`}
            </text>
            <text x={LX + SQ / 2} y={SY - 16} textAnchor="middle" fontSize="11" fontWeight="700" fill="#2563eb">
              {step === 0 ? `竖切 ${b} 份，涂 ${a} 份` : `切成 ${L} 格，涂 ${na} 格`}
            </text>
          </g>

          {/* ====== 右侧正方形 c/d ====== */}
          <g>
            <rect x={RX - 2} y={SY - 2} width={SQ + 4} height={SQ + 4} rx="4" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2.5" />
            {step === 0 && renderGrid(RX, SY, 1, d, rightFilledRows, '#f59e0b', '#fcd34d', true)}
            {step >= 1 && renderGrid(RX, SY, d, L, rightFilledRows, '#f59e0b', '#fcd34d', false)}
            <text x={RX + SQ / 2} y={SY + SQ + 20} textAnchor="middle" fontSize="16" fontWeight="900" fill="#b45309" fontFamily="var(--font-mono)">
              {step === 0 ? `${c}/${d}` : `${nc}/${L}`}
            </text>
            <text x={RX + SQ / 2} y={SY - 16} textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">
              {step === 0 ? `横切 ${d} 份，涂 ${c} 份` : `切成 ${L} 格，涂 ${nc} 格`}
            </text>
          </g>

          {/* ====== 运算符号 ====== */}
          <text x={(LX + SQ + RX) / 2} y={SY + SQ / 2 + 8} textAnchor="middle" fontSize="30" fontWeight="900" fill="#334155">
            {op}
          </text>

          {/* ====== 等号与结果正方形 (step 2) ====== */}
          {step === 2 && (
            <g>
              <text x={RESX - 20} y={SY + SQ / 2 + 8} textAnchor="middle" fontSize="30" fontWeight="900" fill="#334155">
                =
              </text>
              <rect x={RESX - 2} y={SY - 2} width={SQ + 4} height={SQ + 4} rx="4" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2.5" />
              {renderGrid(RESX, SY, L, 1, resultFilledCols, '#22c55e', '#86efac', false)}
              <text x={RESX + SQ / 2} y={SY + SQ + 20} textAnchor="middle" fontSize="16" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                {`${finalN}/${finalD}`}
              </text>
              <text x={RESX + SQ / 2} y={SY - 16} textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803d">
                {`结果：${Math.abs(resultNum)} 格 / ${L} 格`}
              </text>
            </g>
          )}

          {/* ====== 底部算式链 ====== */}
          <g transform="translate(60, 280)">
            {step === 0 && (
              <g>
                <rect x="0" y="0" width="600" height="44" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="300" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">
                  想一想：{a}/{b} 的小块和 {c}/{d} 的小块大小不同，能直接相加/减吗？
                </text>
              </g>
            )}
            {step === 1 && (
              <g>
                <rect x="0" y="0" width="600" height="44" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
                <text x="300" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill="#1e40af" fontFamily="var(--font-mono)">
                  {`${a}/${b} = ${na}/${L}，${c}/${d} = ${nc}/${L}（最小公倍数 lcm(${b},${d}) = ${L}）`}
                </text>
              </g>
            )}
            {step === 2 && (
              <g>
                <rect x="0" y="0" width="600" height="56" rx="10" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2.5" />
                <text x="300" y="24" textAnchor="middle" fontSize="16" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                  {`${a}/${b} ${op} ${c}/${d} = ${na}/${L} ${op} ${nc}/${L} = ${resultNum}/${L}`}
                </text>
                <text x="300" y="46" textAnchor="middle" fontSize="14" fontWeight="800" fill="#15803d" fontFamily="var(--font-mono)">
                  {g > 1 ? `约分：${resultNum}/${L} = ${finalN}/${finalD}` : `最终结果：${finalN}/${finalD}`}
                </text>
              </g>
            )}
          </g>

          {/* 完成星星 */}
          {step === 2 && (
            <g transform="translate(680, 340)">
              <path
                d="M 0 -14 L 4 -4 L 15 -4 L 6 3 L 9 13 L 0 7 L -9 13 L -6 3 L -15 -4 L -4 -4 Z"
                fill="#f59e0b"
                stroke="#b45309"
                strokeWidth="1.5"
              />
            </g>
          )}
        </svg>
      </div>

      {/* 底部控制台与快捷题型预设 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* 经典预设题切换 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              切换经典题型：
            </span>
            {PRESETS.map((p, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${presetIndex === idx ? styles.controlBtnActive : ''}`}
                onClick={() => {
                  setPresetIndex(idx);
                  setStep(0);
                  setIsPlaying(false);
                }}
                style={{ fontSize: '0.78rem' }}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* 步骤控制器 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              borderTop: '1px solid #f1f5f9',
              paddingTop: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                className="btn btn-primary"
                onClick={() => {
                  if (step >= 2) setStep(0);
                  setIsPlaying(!isPlaying);
                }}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                <span>{isPlaying ? '暂停' : step === 0 ? '一键自动演示' : '继续自动演示'}</span>
              </button>

              <button
                className="btn btn-secondary"
                onClick={handleNextStep}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                <span>下一步 (步骤 {step + 1} / 3)</span>
                <ChevronRight size={14} />
              </button>

              <button
                className="btn btn-secondary"
                onClick={handleReset}
                style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                title="重新开始"
              >
                <RotateCcw size={14} />
                <span>重置</span>
              </button>
            </div>

            {/* 步骤进度胶囊 */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {STEP_TITLES.map((title, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.72rem',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-full)',
                    background: step === idx ? 'var(--color-primary)' : '#f1f5f9',
                    color: step === idx ? '#ffffff' : '#64748b',
                    fontWeight: 600,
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