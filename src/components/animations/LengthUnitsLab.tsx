'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, RotateCcw, HelpCircle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type ViewMode = 'ruler' | 'stairs';
type UnitKey = 'm' | 'dm' | 'cm' | 'mm';

interface UnitInfo {
  key: UnitKey;
  label: string;
  fullLabel: string;
  color: string;
  bgColor: string;
}

const UNITS: UnitInfo[] = [
  { key: 'm', label: 'm', fullLabel: '米', color: '#dc2626', bgColor: '#fef2f2' },
  { key: 'dm', label: 'dm', fullLabel: '分米', color: '#ea580c', bgColor: '#fff7ed' },
  { key: 'cm', label: 'cm', fullLabel: '厘米', color: '#2563eb', bgColor: '#eff6ff' },
  { key: 'mm', label: 'mm', fullLabel: '毫米', color: '#16a34a', bgColor: '#f0fdf4' },
];

const PRESETS: { value: number; unit: UnitKey; label: string }[] = [
  { value: 3, unit: 'm', label: '3 米' },
  { value: 50, unit: 'cm', label: '50 厘米' },
  { value: 2, unit: 'dm', label: '2 分米' },
  { value: 800, unit: 'mm', label: '800 毫米' },
];

function toMillimeters(value: number, unit: UnitKey): number {
  switch (unit) {
    case 'm': return value * 1000;
    case 'dm': return value * 100;
    case 'cm': return value * 10;
    case 'mm': return value;
  }
}

function fromMillimeters(mm: number, unit: UnitKey): number {
  switch (unit) {
    case 'm': return mm / 1000;
    case 'dm': return mm / 100;
    case 'cm': return mm / 10;
    case 'mm': return mm;
  }
}

function formatValue(v: number): string {
  if (Number.isInteger(v)) return String(v);
  const s = v.toFixed(3).replace(/\.?0+$/, '');
  return s === '' ? '0' : s;
}

export default function LengthUnitsLab() {
  const [viewMode, setViewMode] = useState<ViewMode>('ruler');
  const [baseValue, setBaseValue] = useState<number>(1);
  const [baseUnit, setBaseUnit] = useState<UnitKey>('m');
  const [highlightCm, setHighlightCm] = useState<boolean>(false);
  const [showHandSpan, setShowHandSpan] = useState<boolean>(false);

  const totalMm = toMillimeters(baseValue, baseUnit);

  const unitValues: Record<UnitKey, number> = {
    m: fromMillimeters(totalMm, 'm'),
    dm: fromMillimeters(totalMm, 'dm'),
    cm: fromMillimeters(totalMm, 'cm'),
    mm: fromMillimeters(totalMm, 'mm'),
  };

  const handlePreset = useCallback((p: { value: number; unit: UnitKey }) => {
    setBaseValue(p.value);
    setBaseUnit(p.unit);
  }, []);

  const handleReset = () => {
    setBaseValue(1);
    setBaseUnit('m');
    setHighlightCm(false);
    setShowHandSpan(false);
  };

  // Ruler view SVG rendering
  const renderRulerView = () => {
    const rulerX = 60;
    const rulerY = 120;
    const cmWidth = 56;
    const mmWidth = cmWidth / 10;
    const totalWidth = cmWidth * 10;

    return (
      <svg viewBox="0 0 720 420" width="100%" height="420" style={{ maxWidth: '720px' }}>
        {/* Title */}
        <text x="360" y="28" textAnchor="middle" fontSize="20" fontWeight="900" fill="#0f172a">
          放大镜看毫米与分米
        </text>
        <text x="360" y="52" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">
          1 分米 = 10 厘米 = 100 毫米（用直尺量一量！）
        </text>

        {/* Ruler body */}
        <rect x={rulerX - 10} y={rulerY - 20} width={totalWidth + 20} height="80" rx="4" fill="#fefce8" stroke="#ca8a04" strokeWidth="2" />

        {/* Ruler tick marks and labels */}
        {Array.from({ length: 10 }).map((_, cm) => (
          <g key={`cm-${cm}`}>
            {/* CM major ticks */}
            <line
              x1={rulerX + cm * cmWidth}
              y1={rulerY}
              x2={rulerX + cm * cmWidth}
              y2={rulerY + 30}
              stroke="#1e293b"
              strokeWidth="2"
            />
            <text
              x={rulerX + cm * cmWidth + cmWidth / 2}
              y={rulerY + 50}
              textAnchor="middle"
              fontSize="14"
              fontWeight="800"
              fill="#1e293b"
            >
              {cm}
            </text>
          </g>
        ))}
        {/* Last cm mark */}
        <line x1={rulerX + 10 * cmWidth} y1={rulerY} x2={rulerX + 10 * cmWidth} y2={rulerY + 30} stroke="#1e293b" strokeWidth="2" />

        {/* MM minor ticks */}
        {Array.from({ length: 100 }).map((_, mm) => {
          const x = rulerX + mm * mmWidth;
          const isCmMark = (mm + 1) % 10 === 0;
          if (isCmMark) return null;
          const isHalfCm = (mm + 1) % 5 === 0;
          return (
            <line
              key={`mm-${mm}`}
              x1={x}
              y1={rulerY}
              x2={x}
              y2={rulerY + (isHalfCm ? 18 : 12)}
              stroke="#64748b"
              strokeWidth="1"
            />
          );
        })}

        {/* Highlight 1 cm = 10 mm */}
        {highlightCm && (
          <g>
            <rect
              x={rulerX}
              y={rulerY - 15}
              width={cmWidth}
              height="95"
              rx="4"
              fill="rgba(37,99,235,0.1)"
              stroke="#2563eb"
              strokeWidth="2.5"
            />
            {/* Zoomed mm detail */}
            <g transform={`translate(${rulerX - 10}, ${rulerY + 80})`}>
              <rect x="0" y="0" width={cmWidth * 6 + 40} height="70" rx="6" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.5" />
              <text x={cmWidth * 3 + 20} y="16" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
                放大看：1 厘米 = 10 毫米
              </text>
              {Array.from({ length: 11 }).map((_, i) => (
                <g key={`zoom-${i}`}>
                  <line
                    x1={20 + i * cmWidth * 0.55}
                    y1="24"
                    x2={20 + i * cmWidth * 0.55}
                    y2="52"
                    stroke="#1e40af"
                    strokeWidth={i % 1 === 0 ? 1.5 : 1}
                  />
                  {i < 10 && (
                    <text
                      x={20 + i * cmWidth * 0.55 + cmWidth * 0.275}
                      y="64"
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="700"
                      fill="#1e40af"
                    >
                      {i + 1}
                    </text>
                  )}
                </g>
              ))}
            </g>
          </g>
        )}

        {/* Full ruler = 1 dm annotation */}
        <g>
          <line x1={rulerX} y1={rulerY - 30} x2={rulerX + totalWidth} y2={rulerY - 30} stroke="#ea580c" strokeWidth="2.5" markerStart="url(#arrowL)" markerEnd="url(#arrowR)" />
          <defs>
            <marker id="arrowL" markerWidth="8" markerHeight="8" refX="2" refY="4" orient="auto">
              <path d="M 8 0 L 0 4 L 8 8 Z" fill="#ea580c" />
            </marker>
            <marker id="arrowR" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M 0 0 L 8 4 L 0 8 Z" fill="#ea580c" />
            </marker>
          </defs>
          <text x={rulerX + totalWidth / 2} y={rulerY - 38} textAnchor="middle" fontSize="15" fontWeight="900" fill="#ea580c">
            整段 = 10 厘米 = 1 分米 (dm)
          </text>
        </g>

        {/* Hand span illustration */}
        {showHandSpan && (
          <g transform="translate(60, 320)">
            <rect x="0" y="0" width="600" height="80" rx="10" fill="#fff7ed" stroke="#ea580c" strokeWidth="2" />
            {/* Simple hand span drawing */}
            <g transform="translate(30, 15)">
              {/* Thumb */}
              <ellipse cx="10" cy="35" rx="8" ry="14" fill="#fcd9b6" stroke="#c2884a" strokeWidth="1.5" />
              {/* Palm */}
              <rect x="22" y="15" width="50" height="40" rx="12" fill="#fcd9b6" stroke="#c2884a" strokeWidth="1.5" />
              {/* Fingers */}
              {[0, 1, 2, 3].map((i) => (
                <rect key={i} x={28 + i * 12} y="0" width="9" height="22" rx="4" fill="#fcd9b6" stroke="#c2884a" strokeWidth="1.2" />
              ))}
            </g>
            <text x="130" y="35" fontSize="14" fontWeight="800" fill="#ea580c">
              一拃（zhǎ）的长度 ≈ 1 分米
            </text>
            <text x="130" y="58" fontSize="12" fontWeight="600" fill="#9a3412">
              张开大拇指到中指尖的距离，大约就是 1 分米（10 厘米）！
            </text>
          </g>
        )}

        {/* Interactive buttons */}
        <g transform="translate(60, 250)">
          <rect
            x="0" y="0" width="180" height="36" rx="8"
            fill={highlightCm ? '#dbeafe' : '#f1f5f9'}
            stroke="#2563eb"
            strokeWidth="1.5"
            style={{ cursor: 'pointer' }}
            onClick={() => setHighlightCm(!highlightCm)}
          />
          <text x="90" y="23" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1d4ed8">
            {highlightCm ? '✓ 已放大 1 厘米' : '🔍 点击放大 1 厘米'}
          </text>

          <rect
            x="200" y="0" width="180" height="36" rx="8"
            fill={showHandSpan ? '#ffedd5' : '#f1f5f9'}
            stroke="#ea580c"
            strokeWidth="1.5"
            style={{ cursor: 'pointer' }}
            onClick={() => setShowHandSpan(!showHandSpan)}
          />
          <text x="290" y="23" textAnchor="middle" fontSize="12" fontWeight="700" fill="#c2410c">
            {showHandSpan ? '✓ 已显示一拃' : '✋ 点击看一拃长度'}
          </text>
        </g>

        {/* Key facts */}
        <g transform="translate(60, 300)">
          {!showHandSpan && (
            <>
              <rect x="0" y="0" width="600" height="50" rx="8" fill="#f0fdf4" stroke="#16a34a" strokeWidth="1.5" />
              <text x="300" y="22" textAnchor="middle" fontSize="13" fontWeight="800" fill="#15803d">
                记住：1 分米 = 10 厘米，1 厘米 = 10 毫米
              </text>
              <text x="300" y="42" textAnchor="middle" fontSize="11" fontWeight="600" fill="#166534">
                相邻长度单位之间的进率都是 10！
              </text>
            </>
          )}
        </g>
      </svg>
    );
  };

  // Stairs view SVG rendering
  const renderStairsView = () => {
    const stairWidth = 140;
    const stairHeight = 60;
    const startX = 80;
    const startY = 80;
    const gapX = 20;

    return (
      <svg viewBox="0 0 720 440" width="100%" height="440" style={{ maxWidth: '720px' }}>
        {/* Title */}
        <text x="360" y="28" textAnchor="middle" fontSize="20" fontWeight="900" fill="#0f172a">
          单位换算十进制楼梯
        </text>
        <text x="360" y="52" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">
          {`当前：${formatValue(baseValue)} ${UNITS.find(u => u.key === baseUnit)?.fullLabel ?? ''} = 下面所有等值`}
        </text>

        {/* Stairs */}
        {UNITS.map((unit, idx) => {
          const x = startX + idx * (stairWidth + gapX);
          const y = startY + idx * stairHeight;
          const val = unitValues[unit.key];
          return (
            <g key={unit.key}>
              {/* Step platform */}
              <rect
                x={x}
                y={y}
                width={stairWidth}
                height={stairHeight - 8}
                rx="6"
                fill={unit.bgColor}
                stroke={unit.color}
                strokeWidth="2.5"
              />
              {/* Unit label */}
              <text x={x + stairWidth / 2} y={y + 20} textAnchor="middle" fontSize="13" fontWeight="900" fill={unit.color}>
                {unit.fullLabel} ({unit.label})
              </text>
              {/* Value */}
              <text x={x + stairWidth / 2} y={y + 42} textAnchor="middle" fontSize="18" fontWeight="900" fill="#0f172a" fontFamily="var(--font-mono)">
                {formatValue(val)}
              </text>

              {/* Arrow and conversion label between steps */}
              {idx < 3 && (
                <g>
                  <line
                    x1={x + stairWidth / 2}
                    y1={y + stairHeight - 4}
                    x2={x + stairWidth / 2 + gapX / 2}
                    y2={y + stairHeight + 4}
                    stroke="#64748b"
                    strokeWidth="2"
                    markerEnd="url(#stairArrow)"
                  />
                  <defs>
                    <marker id="stairArrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                      <path d="M 0 0 L 8 4 L 0 8 Z" fill="#64748b" />
                    </marker>
                  </defs>
                  {/* ×10 label */}
                  <rect x={x + stairWidth / 2 - 30} y={y + stairHeight - 2} width="60" height="16" rx="4" fill="#fef3c7" />
                  <text x={x + stairWidth / 2} y={y + stairHeight + 10} textAnchor="middle" fontSize="9" fontWeight="800" fill="#b45309">
                    ×10
                  </text>
                </g>
              )}

              {/* Up arrow (÷10) on left side */}
              {idx > 0 && (
                <g>
                  <line
                    x1={x - gapX / 2}
                    y1={y + stairHeight / 2}
                    x2={x - 4}
                    y2={y + stairHeight / 2 - 8}
                    stroke="#94a3b8"
                    strokeWidth="1.5"
                    markerEnd="url(#upArrow)"
                  />
                  <defs>
                    <marker id="upArrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                      <path d="M 0 6 L 3 0 L 6 6 Z" fill="#94a3b8" />
                    </marker>
                  </defs>
                  <text x={x - gapX / 2 - 2} y={y + stairHeight / 2 + 12} textAnchor="middle" fontSize="8" fontWeight="700" fill="#64748b">
                    ÷10
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Conversion explanation box */}
        <g transform="translate(60, 340)">
          <rect x="0" y="0" width="600" height="90" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="300" y="22" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0f172a">
            换算规则（十进制）
          </text>
          <text x="300" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">
            {`大单位 → 小单位：× 10（末尾添一个 0）  ${formatValue(unitValues.m)} m = ${formatValue(unitValues.dm)} dm = ${formatValue(unitValues.cm)} cm = ${formatValue(unitValues.mm)} mm`}
          </text>
          <text x="300" y="70" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2563eb">
            {`小单位 → 大单位：÷ 10（末尾去一个 0）  ${formatValue(unitValues.mm)} mm ÷ 10 = ${formatValue(unitValues.cm)} cm`}
          </text>
        </g>
      </svg>
    );
  };

  return (
    <div className={styles.labContainer}>
      {/* Toolbar */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>长度单位实验室：毫米、分米和米的换算</span>
          <span style={{ fontSize: '0.7rem', background: '#dbeafe', color: '#1d4ed8', padding: '2px 8px', borderRadius: '9999px', fontWeight: 700 }}>
            三年级上册 · 长度单位
          </span>
        </div>
        <div className={styles.labControls}>
          <button
            className={`${styles.controlBtn} ${viewMode === 'ruler' ? styles.controlBtnActive : ''}`}
            onClick={() => setViewMode('ruler')}
            style={{ fontSize: '0.78rem' }}
          >
            🔍 放大镜看毫米与分米
          </button>
          <button
            className={`${styles.controlBtn} ${viewMode === 'stairs' ? styles.controlBtnActive : ''}`}
            onClick={() => setViewMode('stairs')}
            style={{ fontSize: '0.78rem' }}
          >
            🪜 单位换算十进制楼梯
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className={styles.canvasWrapper} style={{ minHeight: '440px', padding: '16px' }}>
        {viewMode === 'ruler' ? renderRulerView() : renderStairsView()}
      </div>

      {/* Controls Panel */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* Presets */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              <HelpCircle size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              快速选择：
            </span>
            {PRESETS.map((p, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${baseValue === p.value && baseUnit === p.unit ? styles.controlBtnActive : ''}`}
                onClick={() => handlePreset(p)}
                style={{ fontSize: '0.78rem' }}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Slider for stairs view */}
          {viewMode === 'stairs' && (
            <div className={styles.sliderGroup}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <label className={styles.sliderLabel}>选择单位：</label>
                {UNITS.map((u) => (
                  <button
                    key={u.key}
                    className={`${styles.controlBtn} ${baseUnit === u.key ? styles.controlBtnActive : ''}`}
                    onClick={() => setBaseUnit(u.key)}
                    style={{ fontSize: '0.75rem' }}
                  >
                    {u.fullLabel}
                  </button>
                ))}
              </div>
              <div className={styles.sliderGroup} style={{ marginTop: '8px' }}>
                <label className={styles.sliderLabel}>
                  数值：
                  <span className={styles.sliderValue}>{baseValue} {UNITS.find(u => u.key === baseUnit)?.fullLabel}</span>
                </label>
                <input
                  type="range"
                  className={styles.sliderInput}
                  min={1}
                  max={baseUnit === 'm' ? 5 : baseUnit === 'dm' ? 50 : baseUnit === 'cm' ? 200 : 2000}
                  step={baseUnit === 'mm' ? 10 : 1}
                  value={baseValue}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBaseValue(Number(e.target.value))}
                />
              </div>
            </div>
          )}

          {/* Reset */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            <button
              className="btn btn-secondary"
              onClick={handleReset}
              style={{ padding: '8px 12px', fontSize: '0.85rem' }}
              title="重置"
            >
              <RotateCcw size={14} />
              <span>重置</span>
            </button>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>
              核心口诀：相邻长度单位进率是 10，大化小乘 10，小化大除 10！
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}