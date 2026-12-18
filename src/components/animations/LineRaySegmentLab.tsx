'use client';

import { useEffect, useState } from 'react';
import styles from '@/styles/animations.module.css';

const STEP_TITLES = ['线段：两个端点，能量长度', '射线：一个端点，向一方无限延伸', '直线：没有端点，向两方无限延伸', '比一比：端点个数与延伸性'];

export default function LineRaySegmentLab() {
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

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <span className={styles.labTitle}>线段、射线、直线：端点与延伸</span>
      </div>

      <div className={styles.canvasWrapper} style={{ minHeight: '430px', padding: '16px' }}>
        <svg viewBox="0 0 720 370" width="100%" height="370" style={{ maxWidth: '720px' }}>
          <defs>
            <marker id="lrArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#334155" />
            </marker>
          </defs>

          {/* 标题 */}
          <text x="360" y="34" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1e293b">
            {STEP_TITLES[step]}
          </text>
          <text x="360" y="58" textAnchor="middle" fontSize="13" fill="#64748b">
            区别的关键：端点个数（2 个 / 1 个 / 0 个）与能否延伸
          </text>

          {/* 线段：两个端点 */}
          <g transform="translate(60, 110)">
            <text x="0" y="-12" fontSize="14" fontWeight="800" fill="#2563eb">线段</text>
            <line x1="20" y1="20" x2="220" y2="20" stroke="#2563eb" strokeWidth="3.5" />
            <circle cx="20" cy="20" r="6" fill="#dc2626" />
            <circle cx="220" cy="20" r="6" fill="#dc2626" />
            <text x="20" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">端点A</text>
            <text x="220" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">端点B</text>
            {step >= 0 && (
              <text x="120" y="70" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2563eb">
                2 个端点，能量出长度
              </text>
            )}
          </g>

          {/* 射线：一个端点，向一方延伸 */}
          <g transform="translate(60, 200)">
            <text x="0" y="-12" fontSize="14" fontWeight="800" fill="#ea580c">射线</text>
            <line
              x1="20"
              y1="20"
              x2="240"
              y2="20"
              stroke="#ea580c"
              strokeWidth="3.5"
              markerEnd="url(#lrArrow)"
            />
            <circle cx="20" cy="20" r="6" fill="#dc2626" />
            <text x="20" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">端点</text>
            {step >= 1 && (
              <text x="130" y="70" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ea580c">
                1 个端点，向一方无限延伸，不能量长度
              </text>
            )}
          </g>

          {/* 直线：没有端点，向两方延伸 */}
          <g transform="translate(60, 290)">
            <text x="0" y="-12" fontSize="14" fontWeight="800" fill="#16a34a">直线</text>
            <line
              x1="10"
              y1="20"
              x2="250"
              y2="20"
              stroke="#16a34a"
              strokeWidth="3.5"
              markerStart="url(#lrArrow)"
              markerEnd="url(#lrArrow)"
            />
            {step >= 2 && (
              <text x="130" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#16a34a">
                0 个端点，向两方无限延伸，不能量长度
              </text>
            )}
          </g>

          {/* 右侧对比表 */}
          <g transform="translate(400, 100)">
            <rect x="0" y="0" width="290" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="145" y="28" textAnchor="middle" fontSize="14" fontWeight="800" fill="#334155">
              三者对比
            </text>

            {/* 表头 */}
            <text x="60" y="56" textAnchor="middle" fontSize="11" fontWeight="800" fill="#64748b">名称</text>
            <text x="150" y="56" textAnchor="middle" fontSize="11" fontWeight="800" fill="#64748b">端点</text>
            <text x="240" y="56" textAnchor="middle" fontSize="11" fontWeight="800" fill="#64748b">延伸</text>

            <line x1="14" y1="64" x2="276" y2="64" stroke="#cbd5e1" strokeWidth="1" />

            {/* 行1 线段 */}
            <text x="60" y="86" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2563eb">线段</text>
            <text x="150" y="86" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">2 个</text>
            <text x="240" y="86" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">不延伸</text>

            {/* 行2 射线 */}
            <text x="60" y="116" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ea580c">射线</text>
            <text x="150" y="116" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">1 个</text>
            <text x="240" y="116" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">一方</text>

            {/* 行3 直线 */}
            <text x="60" y="146" textAnchor="middle" fontSize="12" fontWeight="700" fill="#16a34a">直线</text>
            <text x="150" y="146" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">0 个</text>
            <text x="240" y="146" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">两方</text>

            <line x1="14" y1="160" x2="276" y2="160" stroke="#cbd5e1" strokeWidth="1" />

            {step >= 3 && (
              <text x="145" y="186" textAnchor="middle" fontSize="12" fontWeight="800" fill="#16a34a">
                只有线段能量出长度！
              </text>
            )}
            {step === 3 && (
              <g transform="translate(115, 190)">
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