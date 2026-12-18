'use client';

import React, { useState, useCallback } from 'react';
import { Sparkles, RotateCcw, Award } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const PRESET_X = [-3.0, -2.0, -1.0, 0, 1.0, 2.0, 3.0];

export default function PerpendicularLinesLab() {
  const [offsetX, setOffsetX] = useState<number>(2.5);

  const h = 3.0;
  const absX = Math.abs(offsetX);
  const pqLength = Math.sqrt(h * h + offsetX * offsetX);
  const isShortest = absX < 0.06;

  const handleReset = useCallback(() => {
    setOffsetX(2.5);
  }, []);

  // SVG coordinate helpers
  const svgW = 720;
  const svgH = 430;
  const originX = 360;
  const riverY = 310;
  const scale = 58;
  const pX = originX;
  const pY = riverY - h * scale;
  const qX = originX + offsetX * scale;
  const qY = riverY;

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>垂线段最短实验室：小狗过河</span>
          <span className="badge badge-blue">四年级上册 · 垂直与距离</span>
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
            核心结论：从直线外一点到这条直线的所有线段中，垂线段最短！
          </span>
        </div>
      </div>

      {/* 核心 SVG 实验工作台 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '460px', padding: '16px' }}>
        <svg viewBox={`0 0 ${svgW} ${svgH}`} width="100%" height="430" style={{ maxWidth: `${svgW}px` }}>
          <defs>
            <linearGradient id="riverGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <linearGradient id="bankGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#86efac" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
            <radialGradient id="sunGrad" cx="40%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#f59e0b" />
            </radialGradient>
          </defs>

          {/* 背景天空 */}
          <rect x="0" y="0" width={svgW} height={riverY - 30} fill="#f0f9ff" rx="12" />

          {/* 太阳 */}
          <circle cx="640" cy="50" r="28" fill="url(#sunGrad)" opacity="0.7" />

          {/* 标题 */}
          <text x={svgW / 2} y="30" textAnchor="middle" fontSize="18" fontWeight="900" fill="#0f172a">
            {'小狗要从 P 点跑到河边喝水，怎么跑最近？'}
          </text>

          {/* 草地 */}
          <rect x="20" y={riverY - 35} width={svgW - 40} height="38" rx="4" fill="url(#bankGrad)" opacity="0.3" />

          {/* 小河 */}
          <rect x="20" y={riverY} width={svgW - 40} height="60" rx="6" fill="url(#riverGrad)" />
          {/* 水波纹 */}
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M ${60 + i * 220} ${riverY + 20 + i * 8} q 30 -8 60 0 q 30 8 60 0`}
              fill="none"
              stroke="#bae6fd"
              strokeWidth="2"
              opacity="0.6"
            />
          ))}
          {/* 河岸线 */}
          <line x1="20" y1={riverY} x2={svgW - 20} y2={riverY} stroke="#1e40af" strokeWidth="3" />
          <text x={svgW - 50} y={riverY + 40} textAnchor="middle" fontSize="16" fontWeight="800" fill="#ffffff">
            河 (直线 L)
          </text>

          {/* 垂直虚线 PH（灰色） */}
          <line
            x1={pX}
            y1={pY}
            x2={originX}
            y2={riverY}
            stroke="#94a3b8"
            strokeWidth="2.5"
            strokeDasharray="8 5"
          />
          {/* 直角符号 */}
          <polyline
            points={`${originX + 14},${riverY} ${originX + 14},${riverY - 14} ${originX},${riverY - 14}`}
            fill="none"
            stroke="#ef4444"
            strokeWidth="2.5"
          />
          <text x={originX + 28} y={riverY - 18} fontSize="13" fontWeight="700" fill="#ef4444">
            {'90\u00B0'}
          </text>

          {/* PH 长度标注 */}
          <text x={originX - 50} y={(pY + riverY) / 2 + 4} textAnchor="middle" fontSize="14" fontWeight="800" fill="#64748b">
            {'3.0 m'}
          </text>

          {/* 垂足 H 标记 */}
          <circle cx={originX} cy={riverY} r="5" fill="#ef4444" />
          <text x={originX - 16} y={riverY + 20} textAnchor="middle" fontSize="15" fontWeight="900" fill="#ef4444">
            H
          </text>

          {/* 连线 PQ */}
          {!isShortest && (
            <line
              x1={pX}
              y1={pY}
              x2={qX}
              y2={qY}
              stroke="#f97316"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          )}
          {isShortest && (
            <line
              x1={pX}
              y1={pY}
              x2={originX}
              y2={riverY}
              stroke="#10b981"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          )}

          {/* 水平偏移标注 */}
          {!isShortest && (
            <>
              <line
                x1={originX}
                y1={riverY + 28}
                x2={qX}
                y2={riverY + 28}
                stroke="#f97316"
                strokeWidth="2"
                markerEnd="url(#plArrow)"
              />
              <defs>
                <marker id="plArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M 0 0 L 8 4 L 0 8 Z" fill="#f97316" />
                </marker>
              </defs>
              <text x={(originX + qX) / 2} y={riverY + 48} textAnchor="middle" fontSize="13" fontWeight="700" fill="#ea580c">
                {`x = ${offsetX.toFixed(1)} m`}
              </text>
            </>
          )}

          {/* 落点 Q */}
          <circle cx={qX} cy={qY} r="6" fill={isShortest ? '#10b981' : '#f97316'} stroke="#ffffff" strokeWidth="2" />
          <text x={qX} y={qY - 14} textAnchor="middle" fontSize="15" fontWeight="900" fill={isShortest ? '#10b981' : '#ea580c'}>
            {isShortest ? 'H(Q)' : 'Q'}
          </text>

          {/* 点 P（小狗） */}
          <g transform={`translate(${pX}, ${pY})`}>
            {/* 房子 */}
            <polygon points="0,-32 -24,-12 24,-12" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
            <rect x="-18" y="-12" width="36" height="24" rx="3" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <rect x="-6" y="-2" width="12" height="14" rx="2" fill="#92400e" />
            {/* 小狗 emoji */}
            <text x="0" y="8" textAnchor="middle" fontSize="20">
              {'\uD83D\uDC36'}
            </text>
          </g>
          <text x={pX + 34} y={pY - 10} fontSize="15" fontWeight="900" fill="#1d4ed8">
            P
          </text>

          {/* PQ 长度标注 */}
          <g transform={`translate(${(pX + qX) / 2}, ${(pY + qY) / 2})`}>
            <rect x="-56" y="-14" width="112" height="28" rx="6" fill={isShortest ? '#ecfdf5' : '#fff7ed'} stroke={isShortest ? '#10b981' : '#f97316'} strokeWidth="1.5" />
            <text x="0" y="6" textAnchor="middle" fontSize="14" fontWeight="900" fill={isShortest ? '#15803d' : '#ea580c'} fontFamily="var(--font-mono)">
              {`${pqLength.toFixed(2)} m`}
            </text>
          </g>

          {/* 底部结论区 */}
          <g transform={`translate(60, ${svgH - 70})`}>
            {isShortest ? (
              <>
                <rect x="0" y="0" width={svgW - 120} height="56" rx="12" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
                <text x={(svgW - 120) / 2} y="24" textAnchor="middle" fontSize="17" fontWeight="900" fill="#15803d">
                  {'\uD83C\uDF89 最短！垂线段 PH = 3.0 m（点到直线的距离）'}
                </text>
                <text x={(svgW - 120) / 2} y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="#166534">
                  {'小狗沿垂直方向跑，路程最短！这就是"垂线段最短"原理。'}
                </text>
              </>
            ) : (
              <>
                <rect x="0" y="0" width={svgW - 120} height="56" rx="12" fill="#fff7ed" stroke="#f97316" strokeWidth="2" />
                <text x={(svgW - 120) / 2} y="24" textAnchor="middle" fontSize="16" fontWeight="900" fill="#ea580c">
                  {`斜线段 PQ = ${pqLength.toFixed(2)} m > 垂线段 PH = 3.0 m`}
                </text>
                <text x={(svgW - 120) / 2} y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="#9a3412">
                  {'拖动下方滑块让 Q 到达 H 点，看看什么时候最短！'}
                </text>
              </>
            )}
          </g>

          {/* 公式展示 */}
          <g transform={`translate(30, ${riverY - 80})`}>
            <rect x="0" y="-16" width="200" height="50" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="100" y="4" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">
              {'勾股定理计算 PQ：'}
            </text>
            <text x="100" y="24" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1e40af" fontFamily="var(--font-mono)">
              {`\u221A(3\u00B2 + ${offsetX.toFixed(1)}\u00B2) = ${pqLength.toFixed(2)}`}
            </text>
          </g>
        </svg>
      </div>

      {/* 底部控制台 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* 预设落点按钮 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              <Award size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              快速跳转落点：
            </span>
            {PRESET_X.map((val) => (
              <button
                key={val}
                className={`${styles.controlBtn} ${Math.abs(offsetX - val) < 0.06 ? styles.controlBtnActive : ''}`}
                onClick={() => setOffsetX(val)}
                style={{ fontSize: '0.78rem' }}
              >
                {val === 0 ? 'H (垂足)' : `x=${val > 0 ? '+' : ''}${val.toFixed(1)}`}
              </button>
            ))}
          </div>

          {/* 滑块控制 */}
          <div className={styles.sliderGroup}>
            <label className={styles.sliderLabel}>
              拖动落点 Q 的水平偏移量 x（米）：
            </label>
            <input
              type="range"
              className={styles.sliderInput}
              min="-4.0"
              max="4.0"
              step="0.1"
              value={offsetX}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setOffsetX(parseFloat(e.target.value))}
            />
            <span className={styles.sliderValue}>
              {`x = ${offsetX.toFixed(1)} m`}
            </span>
          </div>

          {/* 操作按钮 */}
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
                onClick={() => setOffsetX(0)}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                {'\uD83C\uDFAF 找到最短路径'}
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

            {/* 当前状态 */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '0.72rem',
                  padding: '3px 8px',
                  borderRadius: 'var(--radius-full)',
                  background: isShortest ? '#ecfdf5' : '#fff7ed',
                  color: isShortest ? '#15803d' : '#ea580c',
                  fontWeight: 600,
                }}
              >
                {isShortest ? '✓ 当前为最短路径（垂线段）' : `当前斜线段 ${pqLength.toFixed(2)} m`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}