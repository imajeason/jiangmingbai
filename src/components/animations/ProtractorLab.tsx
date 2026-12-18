'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, HelpCircle, Award } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface ProtractorPreset {
  angle: number;
  openRight: boolean;
  label: string;
}

const PRESETS: ProtractorPreset[] = [
  { angle: 35, openRight: true, label: '35° 朝右锐角' },
  { angle: 125, openRight: true, label: '125° 朝右钝角' },
  { angle: 60, openRight: false, label: '60° 朝左锐角' },
  { angle: 140, openRight: false, label: '140° 朝左钝角' },
];

const CX = 360;
const CY = 280;
const R = 195;

export default function ProtractorLab() {
  const [angle, setAngle] = useState<number>(35);
  const [openRight, setOpenRight] = useState<boolean>(true);
  const [showProtractor, setShowProtractor] = useState<boolean>(true);
  const [aligned, setAligned] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isPlaying) {
      if (!showProtractor || !aligned) {
        timer = setTimeout(() => {
          setShowProtractor(true);
          setAligned(true);
          setIsPlaying(false);
        }, 600);
      } else {
        const nextAngle = angle >= 160 ? 20 : angle + 5;
        timer = setTimeout(() => setAngle(nextAngle), 900);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, showProtractor, aligned, angle]);

  const degToRad = (d: number): number => (d * Math.PI) / 180;

  const ray1AngleDeg = openRight ? 0 : 180;
  const ray2AngleDeg = openRight ? angle : 180 - angle;

  const ray1Rad = degToRad(ray1AngleDeg);
  const ray2Rad = degToRad(ray2AngleDeg);

  const ray1EndX = CX + 230 * Math.cos(ray1Rad);
  const ray1EndY = CY - 230 * Math.sin(ray1Rad);
  const ray2EndX = CX + 230 * Math.cos(ray2Rad);
  const ray2EndY = CY - 230 * Math.sin(ray2Rad);

  const arcR = 45;
  const arcStartX = CX + arcR * Math.cos(ray1Rad);
  const arcStartY = CY - arcR * Math.sin(ray1Rad);
  const arcEndX = CX + arcR * Math.cos(ray2Rad);
  const arcEndY = CY - arcR * Math.sin(ray2Rad);
  const largeArcFlag = angle > 180 ? 1 : 0;

  const protractorOpacity = aligned ? 0.75 : 0.45;
  const correctRingColor = openRight ? '#2563eb' : '#dc2626';
  const wrongRingColor = openRight ? '#9ca3af' : '#d1d5db';

  const isAcute = angle < 90;
  const readingTip = isAcute
    ? `锐角(${angle}° &lt; 90°)，绝不可能读成钝角！如果你读出超过 90°，一定看反了圈！`
    : `钝角(${angle}° &gt; 90°)，读数必须大于 90°。如果读出小于 90°，一定看反了圈！`;

  const renderTicks = () => {
    const ticks: React.ReactElement[] = [];
    for (let d = 0; d <= 180; d += 5) {
      const rad = degToRad(d);
      const cosA = Math.cos(rad);
      const sinA = Math.sin(rad);

      let innerR: number;
      let outerR: number;
      let strokeWidth: number;
      let color: string;

      if (d % 10 === 0) {
        innerR = R - 28;
        outerR = R - 4;
        strokeWidth = 2.2;
        color = '#374151';
      } else {
        innerR = R - 16;
        outerR = R - 4;
        strokeWidth = 1.2;
        color = '#9ca3af';
      }

      const x1 = CX + innerR * cosA;
      const y1 = CY - innerR * sinA;
      const x2 = CX + outerR * cosA;
      const y2 = CY - outerR * sinA;

      ticks.push(
        <line key={`t${d}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={strokeWidth} />
      );

      if (d % 10 === 0) {
        const labelR = R - 42;
        const lx = CX + labelR * cosA;
        const ly = CY - labelR * sinA;

        const outerLabelR = R - 58;
        const olx = CX + outerLabelR * cosA;
        const oly = CY - outerLabelR * sinA;

        const innerVal = d;
        const outerVal = 180 - d;

        const isCorrectRing = openRight ? true : false;

        ticks.push(
          <text
            key={`ol${d}`}
            x={olx}
            y={oly + 4}
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fill={openRight ? wrongRingColor : correctRingColor}
            fontFamily="var(--font-mono)"
          >
            {outerVal}
          </text>
        );

        ticks.push(
          <text
            key={`il${d}`}
            x={lx}
            y={ly + 4}
            textAnchor="middle"
            fontSize="10"
            fontWeight="800"
            fill={openRight ? correctRingColor : wrongRingColor}
            fontFamily="var(--font-mono)"
          >
            {innerVal}
          </text>
        );
      }
    }
    return ticks;
  };

  const renderReadingRay = () => {
    if (!showProtractor || !aligned) return null;
    const readRad = degToRad(ray2AngleDeg);
    const endX = CX + (R - 50) * Math.cos(readRad);
    const endY = CY - (R - 50) * Math.sin(readRad);
    return (
      <g>
        <line
          x1={CX}
          y1={CY}
          x2={endX}
          y2={endY}
          stroke="#ef4444"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx={endX} cy={endY} r="6" fill="#ef4444" />
        <text
          x={CX + (R - 70) * Math.cos(readRad)}
          y={CY - (R - 70) * Math.sin(readRad) - 12}
          textAnchor="middle"
          fontSize="18"
          fontWeight="900"
          fill="#dc2626"
          fontFamily="var(--font-mono)"
        >
          {`${angle}°`}
        </text>
      </g>
    );
  };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>量角器实验室：两重合与防看反</span>
          <span style={{ fontSize: '0.72rem', background: '#dbeafe', color: '#1e40af', padding: '2px 8px', borderRadius: '9999px', fontWeight: 600 }}>
            四年级上册 · 角的度量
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
            口诀：中心对顶点、零线对一边，再看另一边指哪圈！
          </span>
        </div>
      </div>

      <div className={styles.canvasWrapper} style={{ minHeight: '460px', padding: '16px' }}>
        <svg viewBox="0 0 720 400" width="100%" height="400" style={{ maxWidth: '720px' }}>
          {/* Background */}
          <rect x="0" y="0" width="720" height="400" fill="#fafbfc" rx="8" />

          {/* Title */}
          <text x="360" y="24" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">
            {`测量角：${angle}°（开口朝${openRight ? '右' : '左'}）`}
          </text>

          {/* Protractor */}
          {showProtractor && (
            <g opacity={protractorOpacity}>
              {/* Semicircle fill */}
              <path
                d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY} Z`}
                fill="#e0f2fe"
                stroke={aligned ? '#3b82f6' : '#f59e0b'}
                strokeWidth={aligned ? 2.5 : 3}
                strokeDasharray={aligned ? 'none' : '8 4'}
              />

              {/* Baseline */}
              <line x1={CX - R} y1={CY} x2={CX + R} y2={CY} stroke="#374151" strokeWidth="2" />

              {/* Center mark */}
              <circle cx={CX} cy={CY} r="4" fill={aligned ? '#ef4444' : '#f59e0b'} stroke="#fff" strokeWidth="1.5" />
              <line x1={CX - 8} y1={CY} x2={CX + 8} y2={CY} stroke={aligned ? '#ef4444' : '#f59e0b'} strokeWidth="1.5" />

              {/* Tick marks and labels */}
              {renderTicks()}

              {/* Ring labels */}
              <text x={CX - R + 10} y={CY - 8} fontSize="10" fontWeight="800" fill={openRight ? correctRingColor : wrongRingColor}>
                {openRight ? '内圈(看这圈)' : '外圈(看这圈)'}
              </text>
              <text x={CX + R - 70} y={CY - 8} fontSize="10" fontWeight="800" fill={openRight ? correctRingColor : wrongRingColor}>
                {openRight ? '内圈' : '外圈'}
              </text>
            </g>
          )}

          {/* Angle rays */}
          <line x1={CX} y1={CY} x2={ray1EndX} y2={ray1EndY} stroke="#1d4ed8" strokeWidth="3.5" strokeLinecap="round" />
          <line x1={CX} y1={CY} x2={ray2EndX} y2={ray2EndY} stroke="#1d4ed8" strokeWidth="3.5" strokeLinecap="round" />

          {/* Angle arc */}
          <path
            d={`M ${arcStartX} ${arcStartY} A ${arcR} ${arcR} 0 ${largeArcFlag} 0 ${arcEndX} ${arcEndY}`}
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2.5"
          />

          {/* Vertex dot */}
          <circle cx={CX} cy={CY} r="5" fill="#1d4ed8" stroke="#fff" strokeWidth="2" />

          {/* Reading ray */}
          {renderReadingRay()}

          {/* Alignment indicators */}
          {showProtractor && aligned && (
            <g>
              <rect x={CX - 100} y={CY + 15} width="200" height="24" rx="6" fill="#dcfce7" stroke="#22c55e" strokeWidth="1.5" />
              <text x={CX} y={CY + 32} textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803d">
                ✓ 中心对顶点、零线对一边
              </text>
            </g>
          )}

          {showProtractor && !aligned && (
            <g>
              <rect x={CX - 110} y={CY + 15} width="220" height="24" rx="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
              <text x={CX} y={CY + 32} textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
                ⚠ 量角器没对准！请点击对齐按钮
              </text>
            </g>
          )}

          {/* Reading result card */}
          {showProtractor && aligned && (
            <g transform="translate(20, 40)">
              <rect x="0" y="0" width="180" height="70" rx="8" fill="#fff" stroke="#e2e8f0" strokeWidth="1.5" />
              <text x="90" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
                当前读数
              </text>
              <text x="90" y="48" textAnchor="middle" fontSize="28" fontWeight="900" fill="#dc2626" fontFamily="var(--font-mono)">
                {`${angle}°`}
              </text>
              <text x="90" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill={openRight ? '#2563eb' : '#dc2626'}>
                {openRight ? '看内圈 0° 起步' : '看外圈 0° 起步'}
              </text>
            </g>
          )}

          {/* Anti-error tip card */}
          {showProtractor && aligned && (
            <g transform="translate(520, 40)">
              <rect x="0" y="0" width="185" height="90" rx="8" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1.5" />
              <text x="92" y="18" textAnchor="middle" fontSize="11" fontWeight="800" fill="#dc2626">
                防错提醒
              </text>
              {isAcute ? (
                <>
                  <text x="92" y="38" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991b1b">
                    锐角 ({angle}° {'<'} 90°)
                  </text>
                  <text x="92" y="54" textAnchor="middle" fontSize="10" fontWeight="600" fill="#991b1b">
                    读数不可能超过 90°！
                  </text>
                  <text x="92" y="72" textAnchor="middle" fontSize="10" fontWeight="600" fill="#991b1b">
                    如果读出 {'>'} 90° 说明看反了圈
                  </text>
                </>
              ) : (
                <>
                  <text x="92" y="38" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991b1b">
                    钝角 ({angle}° {'>'} 90°)
                  </text>
                  <text x="92" y="54" textAnchor="middle" fontSize="10" fontWeight="600" fill="#991b1b">
                    读数必须大于 90°！
                  </text>
                  <text x="92" y="72" textAnchor="middle" fontSize="10" fontWeight="600" fill="#991b1b">
                    如果读出 {'<'} 90° 说明看反了圈
                  </text>
                </>
              )}
            </g>
          )}

          {/* Direction indicator */}
          <g transform="translate(520, 150)">
            <rect x="0" y="0" width="185" height="40" rx="6" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="1.5" />
            <text x="92" y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369a1">
              开口朝{openRight ? '右' : '左'} → {openRight ? '看内圈' : '看外圈'}
            </text>
            <text x="92" y="32" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0369a1">
              零线在{openRight ? '右' : '左'}侧，从{openRight ? '内' : '外'}圈 0° 起读
            </text>
          </g>
        </svg>
      </div>

      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* Presets */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              <Award size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              快捷预设：
            </span>
            {PRESETS.map((p, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${angle === p.angle && openRight === p.openRight ? styles.controlBtnActive : ''}`}
                onClick={() => {
                  setAngle(p.angle);
                  setOpenRight(p.openRight);
                  setShowProtractor(true);
                  setAligned(true);
                  setIsPlaying(false);
                }}
                style={{ fontSize: '0.78rem' }}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Angle slider */}
          <div className={styles.sliderGroup}>
            <label className={styles.sliderLabel}>
              角度调节：
              <span className={styles.sliderValue}>{angle}°</span>
            </label>
            <input
              type="range"
              className={styles.sliderInput}
              min={20}
              max={160}
              step={1}
              value={angle}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setAngle(Number(e.target.value));
                setIsPlaying(false);
              }}
            />
          </div>

          {/* Controls row */}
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              {/* Toggle direction */}
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setOpenRight(!openRight);
                  setIsPlaying(false);
                }}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                <span>开口朝{openRight ? '左' : '右'}</span>
              </button>

              {/* Toggle protractor */}
              <button
                className={`${styles.controlBtn} ${showProtractor ? styles.controlBtnActive : ''}`}
                onClick={() => {
                  setShowProtractor(!showProtractor);
                  setIsPlaying(false);
                }}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                <span>{showProtractor ? '隐藏量角器' : '显示量角器'}</span>
              </button>

              {/* Align button */}
              <button
                className="btn btn-primary"
                onClick={() => {
                  setShowProtractor(true);
                  setAligned(true);
                  setIsPlaying(false);
                }}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                <span>一键对准顶点与零线</span>
              </button>

              {/* Misalign demo */}
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setShowProtractor(true);
                  setAligned(false);
                  setIsPlaying(false);
                }}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                <span>故意放歪</span>
              </button>

              {/* Auto play */}
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setShowProtractor(true);
                  setAligned(true);
                  setIsPlaying(!isPlaying);
                }}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                <span>{isPlaying ? '暂停' : '自动演示'}</span>
              </button>

              {/* Reset */}
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setAngle(35);
                  setOpenRight(true);
                  setShowProtractor(true);
                  setAligned(true);
                  setIsPlaying(false);
                }}
                style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                title="重置"
              >
                <RotateCcw size={14} />
                <span>重置</span>
              </button>
            </div>

            {/* Status badges */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '0.72rem',
                  padding: '3px 8px',
                  borderRadius: 'var(--radius-full)',
                  background: isAcute ? '#dcfce7' : '#fef3c7',
                  color: isAcute ? '#15803d' : '#b45309',
                  fontWeight: 600,
                }}
              >
                {isAcute ? '锐角 (<90°)' : '钝角 (>90°)'}
              </span>
              <span
                style={{
                  fontSize: '0.72rem',
                  padding: '3px 8px',
                  borderRadius: 'var(--radius-full)',
                  background: openRight ? '#dbeafe' : '#fee2e2',
                  color: openRight ? '#1e40af' : '#991b1b',
                  fontWeight: 600,
                }}
              >
                {openRight ? '看内圈' : '看外圈'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}