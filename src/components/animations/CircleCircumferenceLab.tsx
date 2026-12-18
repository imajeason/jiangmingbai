'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw, HelpCircle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface DiameterPreset {
  d: number;
  label: string;
}

const DIAMETER_PRESETS: DiameterPreset[] = [
  { d: 1, label: 'd = 1 cm' },
  { d: 2, label: 'd = 2 cm' },
  { d: 3, label: 'd = 3 cm' },
];

const RULER_SCALE = 60; // pixels per cm on ruler
const RULER_X0 = 50;
const RULER_Y = 148;
const CIRCLE_START_CX = RULER_X0 + 20;

export default function CircleCircumferenceLab() {
  const [diameter, setDiameter] = useState<number>(2);
  const [progress, setProgress] = useState<number>(0); // 0~1
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const radius = diameter / 2;
  const circumference = Math.PI * diameter;
  const circleR = (diameter / 2) * RULER_SCALE;
  const startX = CIRCLE_START_CX;
  const currentCx = startX + circumference * progress;
  const rotationDeg = 360 * progress;
  const redDotAngleRad = (-90 + rotationDeg) * (Math.PI / 180);
  const redDotX = currentCx + circleR * Math.cos(redDotAngleRad);
  const redDotY = RULER_Y + circleR * Math.sin(redDotAngleRad);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      if (progress < 1) {
        timer = setTimeout(() => {
          setProgress((prev) => Math.min(prev + 0.005, 1));
        }, 30);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, progress]);

  const handlePlay = useCallback(() => {
    if (progress >= 1) setProgress(0);
    setIsPlaying((prev) => !prev);
  }, [progress]);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setProgress(0);
  }, []);

  const handleDiameterChange = useCallback((d: number) => {
    setDiameter(d);
    setProgress(0);
    setIsPlaying(false);
  }, []);

  const rulerEndX = RULER_X0 + 12 * RULER_SCALE;
  const svgHeight = Math.max(380, RULER_Y + diameter * RULER_SCALE + 140);

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#7c3aed" />
          <span>圆的周长实验室：滚轮测周长，发现圆周率 π</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 10px', borderRadius: '9999px', background: '#ede9fe', color: '#6d28d9', fontWeight: 700 }}>
            六年级上册 · 圆的周长
          </span>
        </div>
        <div className={styles.labControls}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#6d28d9', background: '#ede9fe', padding: '4px 10px', borderRadius: '9999px' }}>
            核心发现：C ÷ d = π ≈ 3.14159…（永远除不尽！）
          </span>
        </div>
      </div>

      <div className={styles.canvasWrapper} style={{ minHeight: `${svgHeight + 20}px`, padding: '16px' }}>
        <svg viewBox={`0 0 780 ${svgHeight}`} width="100%" height={svgHeight} style={{ maxWidth: '780px' }}>
          <defs>
            <radialGradient id="ccWheelGrad" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#c4b5fd" />
              <stop offset="50%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#4c1d95" />
            </radialGradient>
            <radialGradient id="ccRedDot" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fca5a5" />
              <stop offset="50%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#991b1b" />
            </radialGradient>
            <marker id="ccArrowR" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M 0 0 L 8 4 L 0 8 Z" fill="#ef4444" />
            </marker>
          </defs>

          {/* Title */}
          <text x="390" y="26" textAnchor="middle" fontSize="20" fontWeight="900" fill="#1e1b4b">
            {'圆轮滚动一周 = 周长 C = π × d'}
          </text>
          <text x="390" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#6d28d9">
            {`当前直径 d = ${diameter} cm，周长 C = π × ${diameter} ≈ ${(circumference).toFixed(5)} cm`}
          </text>

          {/* Ruler body */}
          <rect x={RULER_X0 - 12} y={RULER_Y - 4} width={rulerEndX - RULER_X0 + 24} height="36" rx="4" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2" />
          <text x={RULER_X0 - 16} y={RULER_Y + 18} textAnchor="end" fontSize="11" fontWeight="800" fill="#92400e">cm</text>

          {/* Ruler ticks */}
          {Array.from({ length: 121 }).map((_, i) => {
            const x = RULER_X0 + i * (RULER_SCALE / 10);
            const isMajor = i % 10 === 0;
            const isHalf = i % 5 === 0 && !isMajor;
            const tickH = isMajor ? 20 : isHalf ? 14 : 8;
            return (
              <g key={`tick-${i}`}>
                <line x1={x} y1={RULER_Y} x2={x} y2={RULER_Y + tickH} stroke={isMajor ? '#78350f' : isHalf ? '#92400e' : '#a16207'} strokeWidth={isMajor ? 2 : 1} />
                {isMajor && (
                  <text x={x} y={RULER_Y + 32} textAnchor="middle" fontSize="12" fontWeight="800" fill="#78350f">
                    {i / 10}
                  </text>
                )}
              </g>
            );
          })}

          {/* Circumference trace line */}
          {progress > 0.005 && (
            <g>
              <line x1={startX} y1={RULER_Y - 8} x2={currentCx} y2={RULER_Y - 8} stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
              <circle cx={startX} cy={RULER_Y - 8} r="4" fill="#ef4444" />
              <circle cx={currentCx} cy={RULER_Y - 8} r="4" fill="#ef4444" />
            </g>
          )}

          {/* Diameter milestone markers on trace */}
          {progress > 0.01 && diameter >= 1 && (
            <g>
              {[1, 2, 3].map((mult) => {
                const mx = startX + mult * diameter * RULER_SCALE;
                if (mx <= currentCx + 1) {
                  return (
                    <g key={`mile-${mult}`}>
                      <line x1={mx} y1={RULER_Y - 20} x2={mx} y2={RULER_Y - 2} stroke="#f97316" strokeWidth="2.5" />
                      <text x={mx} y={RULER_Y - 24} textAnchor="middle" fontSize="10" fontWeight="800" fill="#ea580c">
                        {`${mult}d`}
                      </text>
                    </g>
                  );
                }
                return null;
              })}
            </g>
          )}

          {/* Circle wheel group */}
          <g transform={`translate(${currentCx}, ${RULER_Y + circleR})`}>
            {/* Wheel body */}
            <circle cx="0" cy="0" r={circleR} fill="url(#ccWheelGrad)" stroke="#4c1d95" strokeWidth="2.5" />
            {/* Spokes (rotate with wheel) */}
            <g transform={`rotate(${rotationDeg})`}>
              {[0, 60, 120, 180, 240, 300].map((angle) => {
                const rad = (angle * Math.PI) / 180;
                return (
                  <line key={`spoke-${angle}`} x1="0" y1="0" x2={circleR * 0.85 * Math.cos(rad)} y2={circleR * 0.85 * Math.sin(rad)} stroke="#e0e7ff" strokeWidth="1.5" opacity="0.6" />
                );
              })}
            </g>
            {/* Center hub */}
            <circle cx="0" cy="0" r={Math.max(4, circleR * 0.12)} fill="#e0e7ff" stroke="#4c1d95" strokeWidth="1.5" />
            {/* Diameter line through center (rotates) */}
            <g transform={`rotate(${rotationDeg})`}>
              <line x1={-circleR * 0.85} y1="0" x2={circleR * 0.85} y2="0" stroke="#fbbf24" strokeWidth="2" opacity="0.8" />
            </g>
          </g>

          {/* Red starting dot on circumference */}
          <circle cx={redDotX} cy={redDotY} r="7" fill="url(#ccRedDot)" stroke="#fff" strokeWidth="2" />
          {progress < 0.01 && (
            <text x={redDotX} y={redDotY - 14} textAnchor="middle" fontSize="11" fontWeight="800" fill="#dc2626">
              起点标记
            </text>
          )}

          {/* Contact point indicator */}
          <circle cx={currentCx} cy={RULER_Y} r="3.5" fill="#fbbf24" stroke="#92400e" strokeWidth="1.5" />

          {/* Distance label during rolling */}
          {progress > 0.02 && progress < 0.98 && (
            <g>
              <rect x={currentCx - 60} y={RULER_Y + diameter * RULER_SCALE + circleR + 14} width="120" height="26" rx="6" fill="#fef2f2" stroke="#ef4444" strokeWidth="1.5" />
              <text x={currentCx} y={RULER_Y + diameter * RULER_SCALE + circleR + 32} textAnchor="middle" fontSize="12" fontWeight="800" fill="#dc2626">
                {`已滚 ${(circumference * progress).toFixed(2)} cm`}
              </text>
            </g>
          )}

          {/* Completion reveal card */}
          {progress >= 0.99 && (
            <g transform={`translate(140, ${RULER_Y + diameter * RULER_SCALE + circleR + 20})`}>
              <rect x="0" y="0" width="500" height="100" rx="14" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3" />
              <text x="250" y="30" textAnchor="middle" fontSize="16" fontWeight="900" fill="#92400e">
                {'🎉 滚完一整圈！周长展开线段长度：'}
              </text>
              <text x="250" y="58" textAnchor="middle" fontSize="22" fontWeight="900" fill="#dc2626" fontFamily="monospace">
                {`C = π × ${diameter} ≈ ${circumference.toFixed(5)} cm`}
              </text>
              <text x="250" y="84" textAnchor="middle" fontSize="15" fontWeight="900" fill="#7c3aed">
                {`C ÷ d = ${circumference.toFixed(5)} ÷ ${diameter} ≈ 3.14159… = π（圆周率）`}
              </text>
            </g>
          )}

          {/* Incomplete hint */}
          {progress < 0.99 && progress > 0.01 && (
            <g transform={`translate(200, ${svgHeight - 50})`}>
              <rect x="0" y="0" width="380" height="36" rx="8" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="190" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#64748b">
                {'继续滚动，看看圆轮滚一整圈走了多远…'}
              </text>
            </g>
          )}

          {/* Initial hint */}
          {progress <= 0.01 && (
            <g transform={`translate(160, ${svgHeight - 50})`}>
              <rect x="0" y="0" width="460" height="36" rx="8" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.5" />
              <text x="230" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#6d28d9">
                {'💡 点击下方「播放」按钮，让圆轮从 0 刻度滚一整圈！'}
              </text>
            </g>
          )}

          {/* Help icon */}
          <g transform={`translate(740, 20)`}>
            <HelpCircle size={20} color="#94a3b8" />
          </g>
        </svg>
      </div>

      {/* Controls panel */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* Diameter presets */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              选择圆的直径：
            </span>
            {DIAMETER_PRESETS.map((p) => (
              <button
                key={p.d}
                className={`${styles.controlBtn} ${diameter === p.d ? styles.controlBtnActive : ''}`}
                onClick={() => handleDiameterChange(p.d)}
                style={{ fontSize: '0.78rem' }}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Progress slider */}
          <div className={styles.sliderGroup}>
            <label className={styles.sliderLabel}>
              滚动进度：{Math.round(progress * 100)}%
              <span className={styles.sliderValue}>
                {`已展开 ${(circumference * progress).toFixed(3)} cm`}
              </span>
            </label>
            <input
              type="range"
              className={styles.sliderInput}
              min={0}
              max={100}
              value={Math.round(progress * 100)}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setIsPlaying(false);
                setProgress(Number(e.target.value) / 100);
              }}
            />
          </div>

          {/* Play / Reset controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            <button
              className="btn btn-primary"
              onClick={handlePlay}
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              <span>{isPlaying ? '暂停滚动' : progress >= 1 ? '重新播放' : '播放滚动'}</span>
            </button>

            <button
              className="btn btn-secondary"
              onClick={handleReset}
              style={{ padding: '8px 12px', fontSize: '0.85rem' }}
              title="重置"
            >
              <RotateCcw size={14} />
              <span>重置</span>
            </button>

            {progress >= 0.99 && (
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#15803d', background: '#dcfce7', padding: '4px 12px', borderRadius: '9999px' }}>
                {'✅ 实验完成！C ÷ d = π ≈ 3.14159'}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}