'use client';

import { useEffect, useState } from 'react';
import styles from '@/styles/animations.module.css';

const STEP_TITLES = ['摸一摸：什么是面积', '比一比：面积有大小', '铺一铺：统一单位', '数一数：面积是多少'];

export default function AreaUnitsLab() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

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

  // 两个长方形：小 3×2，大 5×3（单位格）
  const smallRect = { x: 60, y: 110, w: 3 * 44, h: 2 * 44 };
  const bigRect = { x: 380, y: 90, w: 5 * 44, h: 3 * 44 };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <span className={styles.labTitle}>面积和面积单位：铺方格、数格子</span>
      </div>

      <div className={styles.canvasWrapper} style={{ minHeight: '430px', padding: '16px' }}>
        <svg viewBox="0 0 720 370" width="100%" height="370" style={{ maxWidth: '720px' }}>
          <defs>
            <linearGradient id="auSmallFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#bfdbfe" />
              <stop offset="100%" stopColor="#93c5fd" />
            </linearGradient>
            <linearGradient id="auBigFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="100%" stopColor="#fcd34d" />
            </linearGradient>
          </defs>

          {/* 标题 */}
          <text x="360" y="34" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1e293b">
            {STEP_TITLES[step]}
          </text>
          <text x="360" y="58" textAnchor="middle" fontSize="13" fill="#64748b">
            面积 = 物体表面的大小；比较面积要用统一的面积单位
          </text>

          {/* step 0：两个图形轮廓 + 手摸提示 */}
          <rect
            x={smallRect.x}
            y={smallRect.y}
            width={smallRect.w}
            height={smallRect.h}
            rx="6"
            fill={step >= 1 ? 'url(#auSmallFill)' : '#f1f5f9'}
            stroke="#2563eb"
            strokeWidth="2.5"
          />
          <rect
            x={bigRect.x}
            y={bigRect.y}
            width={bigRect.w}
            height={bigRect.h}
            rx="6"
            fill={step >= 1 ? 'url(#auBigFill)' : '#f1f5f9'}
            stroke="#d97706"
            strokeWidth="2.5"
          />

          {step === 0 && (
            <g>
              <text x={smallRect.x + smallRect.w / 2} y={smallRect.y + smallRect.h / 2 + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#64748b">
                摸一摸表面
              </text>
              <text x={bigRect.x + bigRect.w / 2} y={bigRect.y + bigRect.h / 2 + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#64748b">
                摸一摸表面
              </text>
            </g>
          )}

          {/* step>=1：铺方格（小格 44px） */}
          {step >= 2 && (
            <g>
              {Array.from({ length: 3 }).map((_, r) =>
                Array.from({ length: 2 }).map((_, c) => (
                  <rect
                    key={`s-${r}-${c}`}
                    x={smallRect.x + c * 44}
                    y={smallRect.y + r * 44}
                    width="44"
                    height="44"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="1.2"
                  />
                )),
              )}
              {Array.from({ length: 5 }).map((_, r) =>
                Array.from({ length: 3 }).map((_, c) => (
                  <rect
                    key={`b-${r}-${c}`}
                    x={bigRect.x + c * 44}
                    y={bigRect.y + r * 44}
                    width="44"
                    height="44"
                    fill="none"
                    stroke="#d97706"
                    strokeWidth="1.2"
                  />
                )),
              )}
            </g>
          )}

          {/* step>=3：数格子结果 */}
          {step >= 3 && (
            <g>
              <text x={smallRect.x + smallRect.w / 2} y={smallRect.y + smallRect.h + 26} textAnchor="middle" fontSize="14" fontWeight="800" fill="#2563eb">
                6 个方格 = 6 平方厘米
              </text>
              <text x={bigRect.x + bigRect.w / 2} y={bigRect.y + bigRect.h + 26} textAnchor="middle" fontSize="14" fontWeight="800" fill="#b45309">
                15 个方格 = 15 平方厘米
              </text>
              {/* 星星奖励 */}
              <g transform="translate(640, 300)">
                <path
                  d="M 30 0 L 37 20 L 58 20 L 41 32 L 48 52 L 30 40 L 12 52 L 19 32 L 2 20 L 23 20 Z"
                  fill="#fbbf24"
                  stroke="#d97706"
                  strokeWidth="1.5"
                />
              </g>
            </g>
          )}

          {/* 底部说明条 */}
          <g transform="translate(60, 300)">
            {step < 2 && (
              <text x="0" y="20" fontSize="13" fontWeight="700" fill="#64748b">
                提示：面积是"表面的大小"，不是"边的长度"（周长）
              </text>
            )}
            {step >= 2 && step < 3 && (
              <text x="0" y="20" fontSize="13" fontWeight="700" fill="#16a34a">
                用同样大的方格铺满，数一数各有几个方格
              </text>
            )}
            {step >= 3 && (
              <text x="0" y="20" fontSize="13" fontWeight="700" fill="#16a34a">
                15 平方厘米 {'>'} 6 平方厘米，大方格面积更大
              </text>
            )}
          </g>
        </svg>
      </div>

      <div className={styles.sliderPanel}>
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