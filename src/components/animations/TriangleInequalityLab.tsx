'use client';

import React, { useState, useMemo } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Preset {
  a: number;
  b: number;
  c: number;
  label: string;
}

const PRESETS: Preset[] = [
  { a: 3, b: 4, c: 5, label: '3-4-5 成功' },
  { a: 3, b: 3, c: 6, label: '3-3-6 压扁' },
  { a: 2, b: 3, c: 7, label: '2-3-7 太短' },
];

export default function TriangleInequalityLab() {
  const [a, setA] = useState<number>(3);
  const [b, setB] = useState<number>(4);
  const [c, setC] = useState<number>(5);

  const analysis = useMemo(() => {
    const sides = [a, b, c];
    const maxSide = Math.max(a, b, c);
    const sumOther = a + b + c - maxSide;
    const canForm = sumOther > maxSide;
    const isFlat = sumOther === maxSide;
    const gap = maxSide - sumOther;
    return { maxSide, sumOther, canForm, isFlat, gap };
  }, [a, b, c]);

  const geometry = useMemo(() => {
    const scale = 36;
    const baseX1 = (720 - c * scale) / 2;
    const baseX2 = baseX1 + c * scale;
    const baseY = 290;

    if (analysis.canForm) {
      const cosA = (a * a + c * c - b * b) / (2 * a * c);
      const clampedCos = Math.max(-1, Math.min(1, cosA));
      const angleA = Math.acos(clampedCos);
      const apexX = baseX1 + a * scale * Math.cos(angleA);
      const apexY = baseY - a * scale * Math.sin(angleA);
      return { baseX1, baseX2, baseY, apexX, apexY, scale };
    }

    if (analysis.isFlat) {
      const meetX = baseX1 + a * scale;
      return { baseX1, baseX2, baseY, apexX: meetX, apexY: baseY, scale };
    }

    // Can't reach - show sticks tilted inward with gap
    const maxReach = Math.min(a, b);
    const tiltAngle = Math.PI / 6;
    const leftEndX = baseX1 + a * scale * Math.cos(tiltAngle);
    const leftEndY = baseY - a * scale * Math.sin(tiltAngle);
    const rightEndX = baseX2 - b * scale * Math.cos(tiltAngle);
    const rightEndY = baseY - b * scale * Math.sin(tiltAngle);
    return { baseX1, baseX2, baseY, leftEndX, leftEndY, rightEndX, rightEndY, scale };
  }, [a, b, c, analysis]);

  const handleReset = () => {
    setA(3);
    setB(4);
    setC(5);
  };

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>三角形三边关系实验室</span>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b', marginLeft: '8px' }}>
            四年级下册 · 三角形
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
            核心定理：任意两边之和 &gt; 第三边
          </span>
        </div>
      </div>

      {/* 核心 SVG 实验工作台 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '430px', padding: '16px' }}>
        <svg viewBox="0 0 720 380" width="100%" height="380" style={{ maxWidth: '720px' }}>
          {/* 背景网格 */}
          <defs>
            <pattern id="gridPattern" width="36" height="36" patternUnits="userSpaceOnUse">
              <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="720" height="380" fill="url(#gridPattern)" opacity="0.5" />

          {/* 标题 */}
          <text x="360" y="24" textAnchor="middle" fontSize="16" fontWeight="900" fill="#0f172a">
            {`三根木棒：a=${a}cm, b=${b}cm, c=${c}cm`}
          </text>

          {/* 底边 c（蓝色） */}
          <line
            x1={geometry.baseX1}
            y1={geometry.baseY}
            x2={geometry.baseX2}
            y2={geometry.baseY}
            stroke="#3b82f6"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <text
            x={(geometry.baseX1 + geometry.baseX2) / 2}
            y={geometry.baseY + 24}
            textAnchor="middle"
            fontSize="14"
            fontWeight="800"
            fill="#1d4ed8"
          >
            {`c = ${c} cm`}
          </text>

          {/* 左边 a（橙色） */}
          <line
            x1={geometry.baseX1}
            y1={geometry.baseY}
            x2={analysis.canForm ? geometry.apexX : 'leftEndX' in geometry ? geometry.leftEndX : geometry.apexX}
            y2={analysis.canForm || analysis.isFlat ? (analysis.isFlat ? geometry.baseY : geometry.apexY) : 'leftEndY' in geometry ? geometry.leftEndY : geometry.baseY}
            stroke="#f59e0b"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <text
            x={geometry.baseX1 - 20}
            y={(geometry.baseY + (analysis.canForm ? (geometry.apexY ?? geometry.baseY) : (geometry.leftEndY ?? geometry.baseY))) / 2}
            textAnchor="middle"
            fontSize="14"
            fontWeight="800"
            fill="#b45309"
          >
            {`a=${a}`}
          </text>

          {/* 右边 b（绿色） */}
          <line
            x1={geometry.baseX2}
            y1={geometry.baseY}
            x2={analysis.canForm ? geometry.apexX : 'rightEndX' in geometry ? geometry.rightEndX : geometry.apexX}
            y2={analysis.canForm || analysis.isFlat ? (analysis.isFlat ? geometry.baseY : geometry.apexY) : 'rightEndY' in geometry ? geometry.rightEndY : geometry.baseY}
            stroke="#22c55e"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <text
            x={geometry.baseX2 + 20}
            y={(geometry.baseY + (analysis.canForm ? (geometry.apexY ?? geometry.baseY) : (geometry.rightEndY ?? geometry.baseY))) / 2}
            textAnchor="middle"
            fontSize="14"
            fontWeight="800"
            fill="#15803d"
          >
            {`b=${b}`}
          </text>

          {/* 成功时填充三角形 */}
          {analysis.canForm && (
            <polygon
              points={`${geometry.baseX1},${geometry.baseY} ${geometry.apexX},${geometry.apexY} ${geometry.baseX2},${geometry.baseY}`}
              fill="rgba(59,130,246,0.08)"
              stroke="none"
            />
          )}

          {/* 压扁状态标注 */}
          {analysis.isFlat && (
            <g>
              <line
                x1={geometry.baseX1}
                y1={geometry.baseY - 12}
                x2={geometry.baseX2}
                y2={geometry.baseY - 12}
                stroke="#94a3b8"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text x={geometry.apexX} y={geometry.baseY - 20} textAnchor="middle" fontSize="12" fontWeight="700" fill="#64748b">
                {`a+b = ${a + b} = c`}
              </text>
            </g>
          )}

          {/* 缺口标注 */}
          {!analysis.canForm && !analysis.isFlat && geometry.leftEndX !== undefined && geometry.leftEndY !== undefined && geometry.rightEndX !== undefined && geometry.rightEndY !== undefined && (
            <g>
              <line
                x1={geometry.leftEndX}
                y1={geometry.leftEndY - 10}
                x2={geometry.rightEndX}
                y2={geometry.rightEndY - 10}
                stroke="#ef4444"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              <text
                x={(geometry.leftEndX + geometry.rightEndX) / 2}
                y={Math.min(geometry.leftEndY, geometry.rightEndY) - 18}
                textAnchor="middle"
                fontSize="13"
                fontWeight="900"
                fill="#ef4444"
              >
                {`缺口 ${analysis.gap} cm`}
              </text>
            </g>
          )}

          {/* 结论区域 */}
          <g transform="translate(120, 330)">
            {analysis.canForm && (
              <>
                <rect x="0" y="0" width="480" height="42" rx="10" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2" />
                <text x="240" y="27" textAnchor="middle" fontSize="16" fontWeight="900" fill="#15803d">
                  ✅ 可以围成三角形！{a}+{b}={a + b} &gt; {c}（最长边）
                </text>
              </>
            )}
            {analysis.isFlat && (
              <>
                <rect x="0" y="0" width="480" height="42" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
                <text x="240" y="27" textAnchor="middle" fontSize="16" fontWeight="900" fill="#b45309">
                  ⚠️ 刚好压扁成一条直线，围不成三角形！{a}+{b}={a + b} = {c}
                </text>
              </>
            )}
            {!analysis.canForm && !analysis.isFlat && (
              <>
                <rect x="0" y="0" width="480" height="42" rx="10" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
                <text x="240" y="27" textAnchor="middle" fontSize="16" fontWeight="900" fill="#dc2626">
                  ❌ 差了 {analysis.gap} cm，两端够不着！{a}+{b}={a + b} &lt; {c}
                </text>
              </>
            )}
          </g>
        </svg>
      </div>

      {/* 底部控制面板 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* 快捷预设按钮 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              快捷预设：
            </span>
            {PRESETS.map((p, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${a === p.a && b === p.b && c === p.c ? styles.controlBtnActive : ''}`}
                onClick={() => {
                  setA(p.a);
                  setB(p.b);
                  setC(p.c);
                }}
                style={{ fontSize: '0.78rem' }}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* 三根木棒滑块 */}
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            <div className={styles.sliderGroup}>
              <label className={styles.sliderLabel} style={{ color: '#b45309' }}>
                左边 a（橙色）
              </label>
              <input
                type="range"
                min={1}
                max={10}
                step={1}
                value={a}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setA(Number(e.target.value))}
                className={styles.sliderInput}
                style={{ accentColor: '#f59e0b' }}
              />
              <span className={styles.sliderValue}>{a} cm</span>
            </div>

            <div className={styles.sliderGroup}>
              <label className={styles.sliderLabel} style={{ color: '#15803d' }}>
                右边 b（绿色）
              </label>
              <input
                type="range"
                min={1}
                max={10}
                step={1}
                value={b}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setB(Number(e.target.value))}
                className={styles.sliderInput}
                style={{ accentColor: '#22c55e' }}
              />
              <span className={styles.sliderValue}>{b} cm</span>
            </div>

            <div className={styles.sliderGroup}>
              <label className={styles.sliderLabel} style={{ color: '#1d4ed8' }}>
                底边 c（蓝色）
              </label>
              <input
                type="range"
                min={4}
                max={10}
                step={1}
                value={c}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setC(Number(e.target.value))}
                className={styles.sliderInput}
                style={{ accentColor: '#3b82f6' }}
              />
              <span className={styles.sliderValue}>{c} cm</span>
            </div>
          </div>

          {/* 底部信息面板 */}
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
                className="btn btn-secondary"
                onClick={handleReset}
                style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                title="重置为默认值"
              >
                <RotateCcw size={14} />
                <span>重置</span>
              </button>
            </div>

            {/* 速判不等式 */}
            <div
              style={{
                display: 'flex',
                gap: '8px',
                flexWrap: 'wrap',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  fontSize: '0.75rem',
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-full)',
                  background: analysis.canForm ? '#ecfdf5' : analysis.isFlat ? '#fef3c7' : '#fef2f2',
                  color: analysis.canForm ? '#15803d' : analysis.isFlat ? '#b45309' : '#dc2626',
                  fontWeight: 700,
                }}
              >
                {`两短边之和 ${analysis.sumOther} vs 最长边 ${analysis.maxSide}`}
              </span>
              <span
                style={{
                  fontSize: '0.75rem',
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-full)',
                  background: '#f1f5f9',
                  color: '#475569',
                  fontWeight: 600,
                }}
              >
                {`第三边范围：${Math.abs(a - b) + 1} ~ ${a + b - 1}`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}