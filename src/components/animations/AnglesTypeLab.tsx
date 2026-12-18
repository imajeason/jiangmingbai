'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw, HelpCircle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

export default function AnglesTypeLab() {
  const [angle, setAngle] = useState<number>(45);
  const [sideLength, setSideLength] = useState<number>(160);
  const [showRuler, setShowRuler] = useState<boolean>(false);

  const getAngleCategory = (): { label: string; color: string; bg: string } => {
    if (angle < 90) return { label: '锐角', color: '#16a34a', bg: '#dcfce7' };
    if (angle === 90) return { label: '直角', color: '#2563eb', bg: '#dbeafe' };
    return { label: '钝角', color: '#dc2626', bg: '#fee2e2' };
  };

  const getAngleColor = (): string => {
    if (angle < 90) return '#22c55e';
    if (angle === 90) return '#3b82f6';
    return '#ef4444';
  };

  const category = getAngleCategory();
  const angleColor = getAngleColor();

  // Vertex position in SVG
  const vx = 120;
  const vy = 300;

  // Ray endpoints
  const ray1EndX = vx + sideLength;
  const ray1EndY = vy;

  const rad = (angle * Math.PI) / 180;
  const ray2EndX = vx + sideLength * Math.cos(rad);
  const ray2EndY = vy - sideLength * Math.sin(rad);

  // Arc path for angle fill
  const arcRadius = Math.min(50, sideLength * 0.35);
  const arcStartX = vx + arcRadius;
  const arcStartY = vy;
  const arcEndX = vx + arcRadius * Math.cos(rad);
  const arcEndY = vy - arcRadius * Math.sin(rad);
  const largeArcFlag = angle > 180 ? 1 : 0;

  // Right angle symbol (square) at 90 degrees
  const sqSize = 16;

  // Triangle ruler vertices (right triangle with right angle at vertex)
  const rulerSize = Math.min(sideLength, 140);
  const r1x = vx;
  const r1y = vy;
  const r2x = vx + rulerSize;
  const r2y = vy;
  const r3x = vx;
  const r3y = vy - rulerSize;

  // Degree label position (along angle bisector)
  const bisectorAngle = rad / 2;
  const labelDist = arcRadius + 28;
  const labelX = vx + labelDist * Math.cos(bisectorAngle);
  const labelY = vy - labelDist * Math.sin(bisectorAngle);

  const handleReset = (): void => {
    setAngle(45);
    setSideLength(160);
    setShowRuler(false);
  };

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>角的分类实验室：锐角、直角与钝角</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: 'var(--radius-full)', background: '#dbeafe', color: '#1e40af', fontWeight: 600 }}>
            三年级上册 · 角的初步认识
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
            核心发现：角的大小与两边张开程度有关，与边的长短无关！
          </span>
        </div>
      </div>

      {/* 核心 SVG 实验工作台 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '430px', padding: '16px' }}>
        <svg viewBox="0 0 720 380" width="100%" height="380" style={{ maxWidth: '720px' }}>
          {/* Background */}
          <rect x="0" y="0" width="720" height="380" rx="12" fill="#f8fafc" />

          {/* Triangle ruler overlay */}
          {showRuler && (
            <g>
              <polygon
                points={`${r1x},${r1y} ${r2x},${r2y} ${r3x},${r3y}`}
                fill="rgba(250, 204, 21, 0.25)"
                stroke="#ca8a04"
                strokeWidth="2"
              />
              {/* Right angle mark on ruler */}
              <polyline
                points={`${r1x + sqSize},${r1y} ${r1x + sqSize},${r1y - sqSize} ${r1x},${r1y - sqSize}`}
                fill="none"
                stroke="#ca8a04"
                strokeWidth="2"
              />
              <text x={vx + rulerSize / 2} y={vy - rulerSize / 3} textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400e">
                三角尺直角
              </text>
            </g>
          )}

          {/* Angle sector fill */}
          <path
            d={`M ${vx} ${vy} L ${arcStartX} ${arcStartY} A ${arcRadius} ${arcRadius} 0 ${largeArcFlag} 0 ${arcEndX} ${arcEndY} Z`}
            fill={angleColor}
            opacity="0.25"
          />

          {/* Angle arc line */}
          <path
            d={`M ${arcStartX} ${arcStartY} A ${arcRadius} ${arcRadius} 0 ${largeArcFlag} 0 ${arcEndX} ${arcEndY}`}
            fill="none"
            stroke={angleColor}
            strokeWidth="2.5"
          />

          {/* Right angle square symbol */}
          {angle === 90 && (
            <polyline
              points={`${vx + sqSize},${vy} ${vx + sqSize},${vy - sqSize} ${vx},${vy - sqSize}`}
              fill="none"
              stroke="#2563eb"
              strokeWidth="2.5"
            />
          )}

          {/* Ray 1 (horizontal) */}
          <line x1={vx} y1={vy} x2={ray1EndX} y2={ray1EndY} stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
          {/* Ray 2 (angled) */}
          <line x1={vx} y1={vy} x2={ray2EndX} y2={ray2EndY} stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />

          {/* Vertex dot */}
          <circle cx={vx} cy={vy} r="5" fill="#f59e0b" stroke="#92400e" strokeWidth="1.5" />

          {/* Degree label */}
          <text x={labelX} y={labelY} textAnchor="middle" fontSize="18" fontWeight="900" fill={angleColor} fontFamily="var(--font-mono)">
            {`${angle}\u00B0`}
          </text>

          {/* Category badge */}
          <g transform={`translate(${vx + 20}, ${vy + 30})`}>
            <rect x="0" y="0" width="72" height="28" rx="14" fill={category.bg} stroke={category.color} strokeWidth="1.5" />
            <text x="36" y="19" textAnchor="middle" fontSize="14" fontWeight="800" fill={category.color}>
              {category.label}
            </text>
          </g>

          {/* Side length indicator */}
          <g transform={`translate(${vx + sideLength / 2 - 30}, ${vy + 10})`}>
            <rect x="0" y="0" width="60" height="20" rx="4" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1" />
            <text x="30" y="14" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">
              {`${sideLength}px`}
            </text>
          </g>

          {/* Info panel on right */}
          <g transform="translate(420, 30)">
            <rect x="0" y="0" width="270" height="160" rx="10" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
            <text x="135" y="24" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">
              角的分类规则
            </text>
            <line x1="10" y1="34" x2="260" y2="34" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="12" y="44" width="12" height="12" rx="2" fill="#22c55e" />
            <text x="30" y="55" fontSize="13" fontWeight="700" fill="#16a34a">
              {`锐角：大于 0\u00B0 且小于 90\u00B0`}
            </text>

            <rect x="12" y="70" width="12" height="12" rx="2" fill="#3b82f6" />
            <text x="30" y="81" fontSize="13" fontWeight="700" fill="#2563eb">
              {`直角：等于 90\u00B0`}
            </text>

            <rect x="12" y="96" width="12" height="12" rx="2" fill="#ef4444" />
            <text x="30" y="107" fontSize="13" fontWeight="700" fill="#dc2626">
              {`钝角：大于 90\u00B0 且小于 180\u00B0`}
            </text>

            <line x1="10" y1="120" x2="260" y2="120" stroke="#e2e8f0" strokeWidth="1" />
            <text x="135" y="140" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
              当前角度：{`${angle}\u00B0`} — {category.label}
            </text>
            <text x="135" y="155" textAnchor="middle" fontSize="11" fontWeight="600" fill="#94a3b8">
              边长改变不影响角度大小！
            </text>
          </g>

          {/* Comparison tip when ruler is shown */}
          {showRuler && (
            <g transform="translate(420, 210)">
              <rect x="0" y="0" width="270" height="80" rx="10" fill="#fefce8" stroke="#ca8a04" strokeWidth="1.5" />
              <text x="135" y="22" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400e">
                三角尺对比观察
              </text>
              {angle < 90 && (
                <text x="135" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill="#16a34a">
                  {`目标角的另一边在直角内侧 → 锐角！`}
                </text>
              )}
              {angle === 90 && (
                <text x="135" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2563eb">
                  {`目标角的另一边与直角重合 → 直角！`}
                </text>
              )}
              {angle > 90 && (
                <text x="135" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">
                  {`目标角的另一边在直角外侧 → 钝角！`}
                </text>
              )}
            </g>
          )}

          {/* Title */}
          <text x="360" y="370" textAnchor="middle" fontSize="12" fontWeight="700" fill="#64748b">
            拖动下方滑块改变角度和边长，观察角的大小变化规律
          </text>
        </svg>
      </div>

      {/* 底部控制台与滑块面板 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* 快捷按钮行 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              <HelpCircle size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              快捷设置：
            </span>
            <button
              className={`${styles.controlBtn} ${angle === 45 ? styles.controlBtnActive : ''}`}
              onClick={() => setAngle(45)}
              style={{ fontSize: '0.78rem', borderColor: '#22c55e', color: angle === 45 ? '#fff' : '#16a34a', background: angle === 45 ? '#22c55e' : '#dcfce7' }}
            >
              45° 锐角
            </button>
            <button
              className={`${styles.controlBtn} ${angle === 90 ? styles.controlBtnActive : ''}`}
              onClick={() => setAngle(90)}
              style={{ fontSize: '0.78rem', borderColor: '#3b82f6', color: angle === 90 ? '#fff' : '#2563eb', background: angle === 90 ? '#3b82f6' : '#dbeafe' }}
            >
              90° 直角
            </button>
            <button
              className={`${styles.controlBtn} ${angle === 130 ? styles.controlBtnActive : ''}`}
              onClick={() => setAngle(130)}
              style={{ fontSize: '0.78rem', borderColor: '#ef4444', color: angle === 130 ? '#fff' : '#dc2626', background: angle === 130 ? '#ef4444' : '#fee2e2' }}
            >
              130° 钝角
            </button>
          </div>

          {/* 角度滑块 */}
          <div className={styles.sliderGroup}>
            <label className={styles.sliderLabel}>
              角度张开（{`${angle}\u00B0`}）
              <span style={{ marginLeft: '8px', fontSize: '0.7rem', color: category.color, fontWeight: 700 }}>
                [{category.label}]
              </span>
            </label>
            <input
              className={styles.sliderInput}
              type="range"
              min={15}
              max={165}
              value={angle}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAngle(Number(e.target.value))}
              style={{ accentColor: angleColor }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8' }}>
              <span>15°</span>
              <span>90°（直角）</span>
              <span>165°</span>
            </div>
          </div>

          {/* 边长滑块 */}
          <div className={styles.sliderGroup}>
            <label className={styles.sliderLabel}>
              边长伸缩（{`${sideLength}px`}）
              <span style={{ marginLeft: '8px', fontSize: '0.7rem', color: '#64748b' }}>
                改变边长不影响角度！
              </span>
            </label>
            <input
              className={styles.sliderInput}
              type="range"
              min={80}
              max={220}
              value={sideLength}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSideLength(Number(e.target.value))}
              style={{ accentColor: '#6366f1' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8' }}>
              <span>80px（短）</span>
              <span>150px</span>
              <span>220px（长）</span>
            </div>
          </div>

          {/* 功能按钮行 */}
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
                className={styles.controlBtn}
                onClick={() => setShowRuler(!showRuler)}
                style={{
                  padding: '8px 16px',
                  fontSize: '0.85rem',
                  background: showRuler ? '#fef3c7' : '#f8fafc',
                  borderColor: showRuler ? '#ca8a04' : '#cbd5e1',
                  color: showRuler ? '#92400e' : '#475569',
                }}
              >
                {showRuler ? '🔶 三角尺已开启' : '📐 三角尺比一比'}
              </button>

              <button
                className={styles.controlBtn}
                onClick={handleReset}
                style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                title="重置"
              >
                <RotateCcw size={14} />
                <span>重置</span>
              </button>
            </div>

            {/* 状态提示 */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '0.72rem',
                  padding: '3px 8px',
                  borderRadius: 'var(--radius-full)',
                  background: category.bg,
                  color: category.color,
                  fontWeight: 600,
                }}
              >
                {`${angle}\u00B0 · ${category.label}`}
              </span>
              <span
                style={{
                  fontSize: '0.72rem',
                  padding: '3px 8px',
                  borderRadius: 'var(--radius-full)',
                  background: '#f1f5f9',
                  color: '#64748b',
                  fontWeight: 600,
                }}
              >
                {`边长 ${sideLength}px`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}