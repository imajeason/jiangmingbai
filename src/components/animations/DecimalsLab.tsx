'use client';

import { useEffect, useState } from 'react';
import styles from '@/styles/animations.module.css';

interface DecimalPreset {
  whole: number; // 整数部分
  tenths: number; // 十分位
}

const DECIMAL_PRESETS: DecimalPreset[] = [
  { whole: 1, tenths: 5 },
  { whole: 0, tenths: 8 },
  { whole: 2, tenths: 3 },
  { whole: 1, tenths: 9 },
];

const STEP_TITLES = ['平均分：把 1 平均分成 10 份', '认识小数点：小数点左边是整数', '读一读：零点几、几点几', '比一比：小数的大小'];

export default function DecimalsLab() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const preset = DECIMAL_PRESETS[presetIdx];
  const whole = preset.whole;
  const tenths = preset.tenths;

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

  const readDecimal = () => {
    const tenthsCn = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'][tenths];
    if (whole === 0) return `零点${tenthsCn}`;
    const wholeCn = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'][whole];
    return `${wholeCn}点${tenthsCn}`;
  };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <span className={styles.labTitle}>认识小数：小数点与十分之几</span>
      </div>

      <div className={styles.canvasWrapper} style={{ minHeight: '430px', padding: '16px' }}>
        <svg viewBox="0 0 720 370" width="100%" height="370" style={{ maxWidth: '720px' }}>
          <defs>
            <radialGradient id="dcBlueBall" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#93c5fd" />
              <stop offset="100%" stopColor="#2563eb" />
            </radialGradient>
            <radialGradient id="dcOrangeBall" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fdba74" />
              <stop offset="100%" stopColor="#ea580c" />
            </radialGradient>
          </defs>

          {/* 标题 */}
          <text x="360" y="34" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1e293b">
            {STEP_TITLES[step]}
          </text>
          <text x="360" y="58" textAnchor="middle" fontSize="13" fill="#64748b">
            把 1 平均分成 10 份，每份是 0.1；几份就是零点几
          </text>

          {/* 左侧：长条平均分 10 份 */}
          <g transform="translate(50, 100)">
            <text x="110" y="-14" textAnchor="middle" fontSize="13" fontWeight="700" fill="#334155">
              把 1 平均分成 10 份
            </text>
            {Array.from({ length: 10 }).map((_, i) => {
              const filled = step >= 1 && i < tenths;
              return (
                <rect
                  key={i}
                  x={i * 22}
                  y="0"
                  width="22"
                  height="44"
                  fill={filled ? 'url(#dcOrangeBall)' : '#f1f5f9'}
                  stroke={filled ? '#c2410c' : '#94a3b8'}
                  strokeWidth="1.2"
                />
              );
            })}
            {step >= 1 && (
              <text x="110" y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ea580c">
                涂了 {tenths} 份 = {tenths} 个 0.1
              </text>
            )}
            {step < 1 && (
              <text x="110" y="70" textAnchor="middle" fontSize="13" fill="#94a3b8">
                每份是 1 的十分之一，写作 0.1
              </text>
            )}
          </g>

          {/* 右侧：小数结构卡片 */}
          <g transform="translate(420, 96)">
            <rect x="0" y="0" width="270" height="190" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="135" y="28" textAnchor="middle" fontSize="14" fontWeight="800" fill="#334155">
              小数的结构
            </text>

            {/* 大数字显示 */}
            <text x="135" y="86" textAnchor="middle" fontSize="40" fontWeight="900" fill="#1d4ed8" fontFamily="var(--font-mono)">
              {whole}.{tenths}
            </text>

            {/* 标注 */}
            {step >= 2 && (
              <g>
                <text x="86" y="112" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2563eb">
                  整数部分
                </text>
                <text x="135" y="112" textAnchor="middle" fontSize="16" fontWeight="900" fill="#dc2626">
                  .
                </text>
                <text x="184" y="112" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ea580c">
                  小数部分
                </text>
                <line x1="86" y1="96" x2="86" y2="102" stroke="#2563eb" strokeWidth="1.5" />
                <line x1="184" y1="96" x2="184" y2="102" stroke="#ea580c" strokeWidth="1.5" />
              </g>
            )}

            {/* 读作 */}
            {step >= 2 && (
              <text x="135" y="146" textAnchor="middle" fontSize="15" fontWeight="800" fill="#16a34a">
                读作：{readDecimal()}
              </text>
            )}
            {step < 2 && (
              <text x="135" y="146" textAnchor="middle" fontSize="13" fill="#94a3b8">
                小数点左边是整数部分，右边是小数部分
              </text>
            )}

            {/* 星星奖励 */}
            {step === 3 && (
              <g transform="translate(105, 150)">
                <path
                  d="M 30 0 L 37 20 L 58 20 L 41 32 L 48 52 L 30 40 L 12 52 L 19 32 L 2 20 L 23 20 Z"
                  fill="#fbbf24"
                  stroke="#d97706"
                  strokeWidth="1.5"
                />
              </g>
            )}
          </g>

          {/* step 3：比一比 */}
          {step === 3 && (
            <g transform="translate(50, 250)">
              <rect x="0" y="0" width="620" height="60" rx="10" fill="#f0fdf4" stroke="#16a34a" strokeWidth="1.5" />
              <text x="310" y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#15803d">
                比大小：先比整数部分，整数部分相同再比小数部分
              </text>
              <text x="310" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#16a34a">
                例如：1.5 元 {'>'} 0.8 元；0.9 元 {'<'} 1.2 元
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className={styles.sliderPanel}>
        <div className={styles.labControls}>
          {DECIMAL_PRESETS.map((p, idx) => (
            <button
              key={idx}
              className={`${styles.controlBtn} ${idx === presetIdx ? styles.controlBtnActive : ''}`}
              onClick={() => {
                setPresetIdx(idx);
                setStep(0);
                setPlaying(false);
              }}
            >
              {p.whole}.{p.tenths}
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