'use client';

import { useEffect, useState } from 'react';
import styles from '@/styles/animations.module.css';

interface MultiplePreset {
  unit: number; // 1 份量
  count: number; // 有几份
}

const MULTIPLES_PRESETS: MultiplePreset[] = [
  { unit: 2, count: 3 },
  { unit: 3, count: 2 },
  { unit: 4, count: 3 },
  { unit: 2, count: 4 },
];

const STEP_TITLES = ['观察两组圆片', '圈一圈：每几个一份', '数一数：有几份', '说倍数：几个几就是几倍'];

export default function MultiplesOfLab() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const preset = MULTIPLES_PRESETS[presetIdx];
  const unit = preset.unit;
  const count = preset.count;
  const total = unit * count;

  useEffect(() => {
    if (!playing) return;
    if (step >= 3) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStep((s) => Math.min(3, s + 1));
    }, 1700);
    return () => window.clearTimeout(timer);
  }, [playing, step]);

  const handleNextStep = () => {
    setPlaying(false);
    setStep((s) => Math.min(3, s + 1));
  };

  const handleReset = () => {
    setPlaying(false);
    setStep(0);
  };

  const handlePlay = () => {
    if (step >= 3) {
      setStep(0);
      setPlaying(true);
      return;
    }
    setPlaying(true);
  };

  // 圆片位置：第一行是"1 份量"（unit 个），下面排 count 行，每行 unit 个
  const circlePos = (row: number, col: number) => ({
    x: 60 + col * 46,
    y: 90 + row * 52,
  });

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <span className={styles.labTitle}>倍的认识：几个几就是几倍</span>
      </div>

      <div className={styles.canvasWrapper} style={{ minHeight: '430px', padding: '16px' }}>
        <svg viewBox="0 0 720 370" width="100%" height="370" style={{ maxWidth: '720px' }}>
          <defs>
            <radialGradient id="mlBlueBall" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#93c5fd" />
              <stop offset="100%" stopColor="#2563eb" />
            </radialGradient>
            <radialGradient id="mlOrangeBall" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fdba74" />
              <stop offset="100%" stopColor="#ea580c" />
            </radialGradient>
          </defs>

          {/* 标题 */}
          <text x="360" y="34" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1e293b">
            {STEP_TITLES[step]}
          </text>
          <text x="360" y="58" textAnchor="middle" fontSize="13" fill="#64748b">
            蓝色是 1 份量（{unit} 个），橙色是同样多的一份一份
          </text>

          {/* 第一行：1 份量（蓝色） */}
          <text x="20" y="118" fontSize="13" fontWeight="700" fill="#2563eb">
            1份量
          </text>
          {Array.from({ length: unit }).map((_, col) => {
            const pos = circlePos(0, col);
            return (
              <circle key={`u-${col}`} cx={pos.x} cy={pos.y} r="17" fill="url(#mlBlueBall)" stroke="#1d4ed8" strokeWidth="1.5" />
            );
          })}

          {/* 下面 count 行：每行 unit 个（橙色），step>=1 时圈起来 */}
          {Array.from({ length: count }).map((_, row) =>
            Array.from({ length: unit }).map((_, col) => {
              const pos = circlePos(row + 1, col);
              return (
                <circle
                  key={`g-${row}-${col}`}
                  cx={pos.x}
                  cy={pos.y}
                  r="17"
                  fill="url(#mlOrangeBall)"
                  stroke="#c2410c"
                  strokeWidth="1.5"
                />
              );
            }),
          )}

          {/* step>=1：圈一圈，每 unit 个圈成一份 */}
          {step >= 1 &&
            Array.from({ length: count }).map((_, row) => {
              const y = 90 + (row + 1) * 52;
              const cx = 60 + ((unit - 1) * 46) / 2;
              const rx = ((unit - 1) * 46) / 2 + 26;
              return (
                <ellipse
                  key={`ring-${row}`}
                  cx={cx}
                  cy={y}
                  rx={rx}
                  ry="24"
                  fill="none"
                  stroke="#16a34a"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />
              );
            })}

          {/* step>=2：数一数，每份标号 */}
          {step >= 2 &&
            Array.from({ length: count }).map((_, row) => {
              const y = 90 + (row + 1) * 52;
              return (
                <text key={`num-${row}`} x={60 + unit * 46 + 14} y={y + 5} fontSize="14" fontWeight="800" fill="#16a34a">
                  第{row + 1}份
                </text>
              );
            })}

          {/* 右侧结论区 */}
          <g transform="translate(430, 100)">
            <rect x="0" y="0" width="260" height="180" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="130" y="30" textAnchor="middle" fontSize="14" fontWeight="800" fill="#334155">
              倍数的说法
            </text>

            {step >= 2 && (
              <text x="130" y="62" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1d4ed8">
                每 {unit} 个一份，有 {count} 份
              </text>
            )}
            {step >= 3 && (
              <text x="130" y="92" textAnchor="middle" fontSize="15" fontWeight="900" fill="#ea580c">
                {unit * count} 是 {unit} 的 {count} 倍
              </text>
            )}
            {step >= 3 && (
              <text x="130" y="120" textAnchor="middle" fontSize="13" fontWeight="700" fill="#16a34a">
                {count} 个 {unit} = {unit} × {count} = {total}
              </text>
            )}
            {step < 2 && (
              <text x="130" y="70" textAnchor="middle" fontSize="13" fill="#94a3b8">
                先圈一圈，再数一数有几份
              </text>
            )}
            {step === 3 && (
              <g transform="translate(100, 132)">
                <path
                  d="M 30 0 L 37 20 L 58 20 L 41 32 L 48 52 L 30 40 L 12 52 L 19 32 L 2 20 L 23 20 Z"
                  fill="#fbbf24"
                  stroke="#d97706"
                  strokeWidth="1.5"
                />
              </g>
            )}
          </g>
        </svg>
      </div>

      <div className={styles.sliderPanel}>
        <div className={styles.labControls}>
          {MULTIPLES_PRESETS.map((p, idx) => (
            <button
              key={idx}
              className={`${styles.controlBtn} ${idx === presetIdx ? styles.controlBtnActive : ''}`}
              onClick={() => {
                setPresetIdx(idx);
                setStep(0);
                setPlaying(false);
              }}
            >
              {p.unit} 的 {p.count} 倍
            </button>
          ))}
        </div>
        <div className={styles.labControls}>
          <button className={styles.controlBtn} onClick={handlePlay}>
            {playing ? '播放中…' : '▶ 自动演示'}
          </button>
          <button className={styles.controlBtn} onClick={handleNextStep} disabled={step >= 3}>
            下一步
          </button>
          <button className={styles.controlBtn} onClick={handleReset}>
            重置
          </button>
        </div>
        <div className={styles.labControls}>
          {STEP_TITLES.map((title, idx) => (
            <span
              key={idx}
              className={`${styles.controlBtn} ${idx <= step ? styles.controlBtnActive : ''}`}
              style={{ cursor: 'default', fontSize: '12px' }}
            >
              {idx + 1}. {title}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}