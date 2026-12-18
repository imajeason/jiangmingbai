'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Preset {
  c: number;
  d: number;
  label: string;
}

const PRESETS: Preset[] = [
  { c: 8, d: 6, label: '等比放大 8:6' },
  { c: 12, d: 9, label: '3倍放大 12:9' },
  { c: 8, d: 3, label: '故意压扁 8:3' },
  { c: 4, d: 6, label: '故意拉瘦 4:6' },
];

export default function ProportionScaleLab() {
  const [c, setC] = useState<number>(8);
  const [d, setD] = useState<number>(6);

  const a = 4;
  const b = 3;
  const outerProduct = a * d; // 4 × d
  const innerProduct = b * c; // 3 × c
  const isProportion = outerProduct === innerProduct;

  const handleReset = (): void => {
    setC(8);
    setD(6);
  };

  // Scale factor for display (max dimension fits in ~140px)
  const maxDim = Math.max(c, d);
  const scale = 140 / maxDim;
  const dispW = c * scale;
  const dispH = d * scale;

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>比例实验室：照片等比缩放与内项积=外项积</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: 'var(--radius-full)', background: '#dbeafe', color: '#1e40af', fontWeight: 600 }}>
            六年级下册 · 比例的意义和基本性质
          </span>
        </div>
        <div className={styles.labControls}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#b45309', background: '#fef3c7', padding: '4px 10px', borderRadius: 'var(--radius-full)' }}>
            核心性质：外项积 = 内项积 → 比例成立，照片不变形！
          </span>
        </div>
      </div>

      {/* 核心 SVG 实验工作台 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '460px', padding: '16px' }}>
        <svg viewBox="0 0 720 420" width="100%" height="420" style={{ maxWidth: '720px' }}>
          {/* 标题 */}
          <text x="360" y="28" textAnchor="middle" fontSize="20" fontWeight="900" fill="#0f172a">
            {`基准照片 ${a}×${b} 与缩放照片 ${c}×${d}`}
          </text>

          {/* ====== 左侧：基准照片 ====== */}
          <g transform="translate(40, 50)">
            <text x="100" y="-6" textAnchor="middle" fontSize="13" fontWeight="800" fill="#2563eb">
              基准照片（{a} × {b}）
            </text>
            {/* 相框 */}
            <rect x="0" y="0" width="200" height="150" rx="8" fill="#ffffff" stroke="#3b82f6" strokeWidth="3" />
            <rect x="8" y="8" width="184" height="134" rx="4" fill="#e0f2fe" />
            {/* 太阳 */}
            <circle cx="160" cy="35" r="18" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2" />
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i * Math.PI) / 4;
              return (
                <line
                  key={i}
                  x1={160 + Math.cos(angle) * 22}
                  y1={35 + Math.sin(angle) * 22}
                  x2={160 + Math.cos(angle) * 30}
                  y2={35 + Math.sin(angle) * 30}
                  stroke="#f59e0b"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              );
            })}
            {/* 小房子 */}
            <polygon points="70,60 120,60 120,110 70,110" fill="#fde68a" stroke="#92400e" strokeWidth="2" />
            <polygon points="60,65 95,35 130,65" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
            <rect x="87" y="80" width="16" height="30" rx="2" fill="#92400e" />
            {/* 草地 */}
            <rect x="8" y="115" width="184" height="27" rx="2" fill="#86efac" />
            {/* 小花 */}
            <circle cx="30" cy="125" r="4" fill="#f472b6" />
            <line x1="30" y1="129" x2="30" y2="138" stroke="#16a34a" strokeWidth="1.5" />
            <circle cx="50" cy="128" r="3" fill="#fb923c" />
            <line x1="50" y1="131" x2="50" y2="138" stroke="#16a34a" strokeWidth="1.5" />
            {/* 尺寸标注 */}
            <text x="100" y="170" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1d4ed8">
              {`宽 ${a}，高 ${b}`}
            </text>
          </g>

          {/* ====== 右侧：缩放后照片 ====== */}
          <g transform={`translate(${460 - dispW / 2}, ${50 + (150 - dispH) / 2})`}>
            <text x={dispW / 2} y="-8" textAnchor="middle" fontSize="13" fontWeight="800" fill={isProportion ? '#15803d' : '#dc2626'}>
              {`缩放照片（${c} × ${d}）`}
            </text>
            {/* 相框 */}
            <rect x="0" y="0" width={dispW} height={dispH} rx="6" fill="#ffffff" stroke={isProportion ? '#22c55e' : '#ef4444'} strokeWidth="3" />
            <rect x="4" y="4" width={dispW - 8} height={dispH - 8} rx="3" fill="#e0f2fe" />
            {/* 太阳（按比例缩放） */}
            <circle cx={dispW * 0.8} cy={dispH * 0.25} r={Math.min(dispW, dispH) * 0.12} fill="#fbbf24" stroke="#f59e0b" strokeWidth="1.5" />
            {/* 小房子 */}
            <polygon
              points={`${dispW * 0.3},${dispH * 0.4} ${dispW * 0.6},${dispH * 0.4} ${dispW * 0.6},${dispH * 0.75} ${dispW * 0.3},${dispH * 0.75}`}
              fill="#fde68a"
              stroke="#92400e"
              strokeWidth="1.5"
            />
            <polygon
              points={`${dispW * 0.25},${dispH * 0.43} ${dispW * 0.45},${dispH * 0.2} ${dispW * 0.65},${dispH * 0.43}`}
              fill="#ef4444"
              stroke="#991b1b"
              strokeWidth="1.5"
            />
            <rect x={dispW * 0.4} y={dispH * 0.55} width={dispW * 0.1} height={dispH * 0.2} rx="1" fill="#92400e" />
            {/* 草地 */}
            <rect x="4" y={dispH * 0.78} width={dispW - 8} height={dispH * 0.18} rx="2" fill="#86efac" />
          </g>

          {/* ====== 比例天平区域 ====== */}
          <g transform="translate(60, 240)">
            <text x="300" y="0" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">
              比例判定天平：{`${a} : ${b}`} vs {`${c} : ${d}`}
            </text>

            {/* 天平三角支架 */}
            <polygon points="300,45 290,65 310,65" fill="#64748b" />
            <rect x="296" y="30" width="8" height="18" fill="#64748b" />

            {/* 天平横梁 */}
            {isProportion ? (
              <line x1="120" y1="35" x2="480" y2="35" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
            ) : (
              <>
                {/* 倾斜横梁 */}
                <line x1="120" y1={outerProduct > innerProduct ? '25' : '45'} x2="480" y2={outerProduct > innerProduct ? '45' : '25'} stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
              </>
            )}

            {/* 左盘：外项积 a×d */}
            <g transform={`translate(100, ${isProportion ? 35 : (outerProduct > innerProduct ? 25 : 45)})`}>
              <line x1="0" y1="0" x2="0" y2="20" stroke="#64748b" strokeWidth="2" />
              <rect x="-50" y="20" width="100" height="40" rx="8" fill={isProportion ? '#dcfce7' : '#fee2e2'} stroke={isProportion ? '#22c55e' : '#ef4444'} strokeWidth="2" />
              <text x="0" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="#374151">外项积</text>
              <text x="0" y="52" textAnchor="middle" fontSize="14" fontWeight="900" fill={isProportion ? '#15803d' : '#dc2626'} fontFamily="var(--font-mono)">
                {`${a}×${d}=${outerProduct}`}
              </text>
            </g>

            {/* 右盘：内项积 b×c */}
            <g transform={`translate(480, ${isProportion ? 35 : (outerProduct > innerProduct ? 45 : 25)})`}>
              <line x1="0" y1="0" x2="0" y2="20" stroke="#64748b" strokeWidth="2" />
              <rect x="-50" y="20" width="100" height="40" rx="8" fill={isProportion ? '#dcfce7' : '#fee2e2'} stroke={isProportion ? '#22c55e' : '#ef4444'} strokeWidth="2" />
              <text x="0" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="#374151">内项积</text>
              <text x="0" y="52" textAnchor="middle" fontSize="14" fontWeight="900" fill={isProportion ? '#15803d' : '#dc2626'} fontFamily="var(--font-mono)">
                {`${b}×${c}=${innerProduct}`}
              </text>
            </g>

            {/* 弧线连接标注 */}
            <path d={`M 170 95 Q 300 120 430 95`} fill="none" stroke={isProportion ? '#22c55e' : '#ef4444'} strokeWidth="2" strokeDasharray="5 3" />
            <text x="300" y="130" textAnchor="middle" fontSize="12" fontWeight="700" fill={isProportion ? '#15803d' : '#dc2626'}>
              {isProportion ? `${outerProduct} = ${innerProduct} ✓ 平衡！` : `${outerProduct} ≠ ${innerProduct} ✗ 不平衡`}
            </text>
          </g>

          {/* ====== 底部结论 ====== */}
          <g transform="translate(100, 385)">
            {isProportion ? (
              <>
                <rect x="0" y="0" width="520" height="30" rx="8" fill="#dcfce7" stroke="#22c55e" strokeWidth="2" />
                <text x="260" y="20" textAnchor="middle" fontSize="14" fontWeight="900" fill="#15803d">
                  ✅ 比例成立！照片完全不变形！{`${a}:${b} = ${c}:${d}`}
                </text>
              </>
            ) : (
              <>
                <rect x="0" y="0" width="520" height="30" rx="8" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" />
                <text x="260" y="20" textAnchor="middle" fontSize="14" fontWeight="900" fill="#dc2626">
                  ❌ 比例不成立，外项积 ≠ 内项积，照片变形啦！
                </text>
              </>
            )}
          </g>
        </svg>
      </div>

      {/* 底部控制面板 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* 预设按钮 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              快速预设：
            </span>
            {PRESETS.map((p, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${c === p.c && d === p.d ? styles.controlBtnActive : ''}`}
                onClick={() => { setC(p.c); setD(p.d); }}
                style={{ fontSize: '0.78rem' }}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* 滑块控制 */}
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            <div className={styles.sliderGroup}>
              <label className={styles.sliderLabel}>
                新照片宽 c：
                <span className={styles.sliderValue}>{c}</span>
              </label>
              <input
                className={styles.sliderInput}
                type="range"
                min={2}
                max={12}
                step={1}
                value={c}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setC(Number(e.target.value))}
              />
            </div>
            <div className={styles.sliderGroup}>
              <label className={styles.sliderLabel}>
                新照片高 d：
                <span className={styles.sliderValue}>{d}</span>
              </label>
              <input
                className={styles.sliderInput}
                type="range"
                min={2}
                max={9}
                step={1}
                value={d}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setD(Number(e.target.value))}
              />
            </div>
          </div>

          {/* 重置按钮 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              className="btn btn-secondary"
              onClick={handleReset}
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              <RotateCcw size={14} />
              <span>重置为 8×6</span>
            </button>
            {isProportion && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#15803d', fontWeight: 700, fontSize: '0.82rem' }}>
                <CheckCircle2 size={16} />
                当前比例成立！
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}