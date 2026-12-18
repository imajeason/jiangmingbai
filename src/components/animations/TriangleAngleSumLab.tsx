'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw, HelpCircle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface TrianglePreset {
  label: string;
  angles: [number, number, number]; // A, B, C in degrees
}

const TRIANGLE_PRESETS: TrianglePreset[] = [
  { label: '锐角三角形', angles: [60, 50, 70] },
  { label: '直角三角形', angles: [90, 35, 55] },
  { label: '钝角三角形', angles: [120, 25, 35] },
  { label: '等腰三角形', angles: [40, 70, 70] },
];

const DEG = Math.PI / 180;
const SECTOR_R = 32;
const TARGET_Y = 310;
const LINE_Y = TARGET_Y + 50;

function buildTrianglePath(angles: [number, number, number]): string {
  const aRad = angles[0] * DEG;
  const bRad = angles[1] * DEG;
  const cRad = Math.PI - aRad - bRad;
  const sideA = Math.sin(cRad);
  const sideB = Math.sin(aRad);
  const scale = 260 / sideA;
  const Bx = sideB * scale;
  const Cx = Bx + Math.cos(bRad) * sideA * scale;
  const Cy = Math.sin(bRad) * sideA * scale;
  return `M 0 0 L ${Bx.toFixed(1)} 0 L ${Cx.toFixed(1)} ${Cy.toFixed(1)} Z`;
}

function sectorPath(angleDeg: number, radius: number): string {
  const endRad = angleDeg * DEG;
  const ex = Math.cos(endRad) * radius;
  const ey = -Math.sin(endRad) * radius;
  const largeArc = angleDeg > 180 ? 1 : 0;
  return `M 0 0 L ${radius} 0 A ${radius} ${radius} 0 ${largeArc} 0 ${ex.toFixed(2)} ${ey.toFixed(2)} Z`;
}

export default function TriangleAngleSumLab() {
  const [presetIndex, setPresetIndex] = useState<number>(0);
  const [customAngles, setCustomAngles] = useState<[number, number, number]>(TRIANGLE_PRESETS[0].angles);
  const [tearProgress, setTearProgress] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isPlaying) {
      timer = setInterval(() => {
        setTearProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return Math.min(prev + 1, 100);
        });
      }, 35);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handlePresetChange = useCallback((idx: number) => {
    setPresetIndex(idx);
    setCustomAngles([...TRIANGLE_PRESETS[idx].angles] as [number, number, number]);
    setTearProgress(0);
    setIsPlaying(false);
  }, []);

  const handleAngleAChange = useCallback((val: number) => {
    setPresetIndex(-1);
    setCustomAngles((prev) => {
      const a = Math.max(15, Math.min(150, val));
      const b = Math.max(15, Math.min(180 - a - 15, prev[1]));
      return [a, b, 180 - a - b];
    });
    setTearProgress(0);
  }, []);

  const handleAngleBChange = useCallback((val: number) => {
    setPresetIndex(-1);
    setCustomAngles((prev) => {
      const b = Math.max(15, Math.min(180 - prev[0] - 15, val));
      return [prev[0], b, 180 - prev[0] - b];
    });
    setTearProgress(0);
  }, []);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setTearProgress(0);
    setPresetIndex(0);
    setCustomAngles([...TRIANGLE_PRESETS[0].angles] as [number, number, number]);
  }, []);

  const [angleA, angleB] = customAngles;
  const angleC = 180 - angleA - angleB;
  const angles: [number, number, number] = [angleA, angleB, angleC];
  const triPath = buildTrianglePath(angles);

  // Triangle vertex positions (SVG coords)
  const aRad = angleA * DEG;
  const bRad = angleB * DEG;
  const cRad = Math.PI - aRad - bRad;
  const sideA = Math.sin(cRad);
  const scale = 260 / sideA;
  const Bx = Math.sin(aRad) * scale;
  const Cx = Bx + Math.cos(bRad) * sideA * scale;
  const Cy = Math.sin(bRad) * sideA * scale;

  // Triangle bounding box for centering
  const triMinX = -10;
  const triMaxX = Cx + 10;
  const triMinY = -SECTOR_R - 10;
  const triMaxY = Cy + SECTOR_R + 10;
  const triW = triMaxX - triMinX;
  const triH = triMaxY - triMinY;
  const triOffsetX = 360 - (triMinX + triMaxX) / 2;
  const triOffsetY = 155 - (triMinY + triMaxY) / 2;

  // Target positions for the three sectors on the line
  const targetPositions: [number, number][] = [
    [360 - angleA * 1.8, LINE_Y],
    [360 - angleA * 1.8 + angleB * 1.8, LINE_Y],
    [360 - angleA * 1.8 + angleB * 1.8 + angleC * 1.8, LINE_Y],
  ];

  // Source positions (triangle vertices)
  const sourcePositions: [number, number][] = [
    [triOffsetX, triOffsetY],
    [triOffsetX + Bx, triOffsetY],
    [triOffsetX + Cx, triOffsetY + Cy],
  ];

  // Target rotations (cumulative start angles for each sector on the line)
  const targetRotations = [180, 180 - angleB, 180 - angleC];

  const t = tearProgress / 100;
  const easeT = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

  const sectorColors = [
    { fill: '#ef4444', stroke: '#b91c1c', text: '#dc2626' },
    { fill: '#3b82f6', stroke: '#1d4ed8', text: '#2563eb' },
    { fill: '#22c55e', stroke: '#15803d', text: '#16a34a' },
  ];

  const renderSector = (idx: number) => {
    const [sx, sy] = sourcePositions[idx];
    const [tx, ty] = targetPositions[idx];
    const cx = sx + (tx - sx) * easeT;
    const cy = sy + (ty - sy) * easeT;
    const rot = 0 + (targetRotations[idx] - 0) * easeT;
    const col = sectorColors[idx];
    const path = sectorPath(angles[idx], SECTOR_R);

    // Label position: midpoint of the sector arc
    const midAngle = (angles[idx] / 2) * DEG;
    const labelR = SECTOR_R * 0.65;
    const lx = Math.cos(midAngle - rot * DEG) * labelR;
    const ly = -Math.sin(midAngle - rot * DEG) * labelR;

    return (
      <g key={idx} transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${rot.toFixed(1)})`}>
        <path d={path} fill={col.fill} stroke={col.stroke} strokeWidth="2" opacity="0.85" />
        <text
          x={lx.toFixed(1)}
          y={(ly + 4).toFixed(1)}
          textAnchor="middle"
          fontSize="11"
          fontWeight="900"
          fill="#ffffff"
          style={{ pointerEvents: 'none' }}
        >
          {angles[idx]}°
        </text>
      </g>
    );
  };

  return (
    <div className={styles.labContainer}>
      {/* Toolbar */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>三角形内角和实验室：撕角拼平角</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: '9999px', background: '#dbeafe', color: '#1e40af', fontWeight: 600 }}>
            四年级下册 · 三角形
          </span>
        </div>
        <div className={styles.labControls}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#b45309', background: '#fef3c7', padding: '4px 10px', borderRadius: '9999px' }}>
            核心结论：三角形三个内角之和 = 180°
          </span>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className={styles.canvasWrapper} style={{ minHeight: '430px', padding: '16px' }}>
        <svg viewBox="0 0 720 400" width="100%" height="400" style={{ maxWidth: '720px' }}>
          {/* Title */}
          <text x="360" y="28" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0f172a">
            {'三角形内角和验证'}
          </text>
          <text x="360" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">
            {`∠A = ${angleA}°  ∠B = ${angleB}°  ∠C = ${angleC}°  →  和 = ${angleA + angleB + angleC}°`}
          </text>

          {/* Triangle outline (fades as tear progresses) */}
          <g transform={`translate(${triOffsetX}, ${triOffsetY})`}>
            <path
              d={triPath}
              fill="none"
              stroke="#334155"
              strokeWidth="2.5"
              opacity={Math.max(0, 1 - easeT * 1.5)}
            />
            {/* Vertex labels */}
            <text x="-8" y="-12" textAnchor="middle" fontSize="13" fontWeight="900" fill="#dc2626" opacity={Math.max(0, 1 - easeT * 2)}>A</text>
            <text x={Bx} y="-12" textAnchor="middle" fontSize="13" fontWeight="900" fill="#2563eb" opacity={Math.max(0, 1 - easeT * 2)}>B</text>
            <text x={Cx + 8} y={Cy - 8} textAnchor="middle" fontSize="13" fontWeight="900" fill="#16a34a" opacity={Math.max(0, 1 - easeT * 2)}>C</text>
          </g>

          {/* Three animated sectors */}
          {renderSector(0)}
          {renderSector(1)}
          {renderSector(2)}

          {/* Target line (appears during tear) */}
          {tearProgress > 5 && (
            <g opacity={Math.min(1, (tearProgress - 5) / 30)}>
              <line x1="60" y1={LINE_Y} x2="660" y2={LINE_Y} stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="6 4" />
              <text x="670" y={LINE_Y + 4} fontSize="11" fontWeight="700" fill="#64748b">平角</text>
            </g>
          )}

          {/* Result banner */}
          {tearProgress >= 95 && (
            <g>
              <rect x="160" y={LINE_Y + 18} width="400" height="48" rx="10" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2.5" />
              <text x="360" y={LINE_Y + 38} textAnchor="middle" fontSize="16" fontWeight="900" fill="#15803d">
                {`${angleA}° + ${angleB}° + ${angleC}° = 180°`}
              </text>
              <text x="360" y={LINE_Y + 56} textAnchor="middle" fontSize="12" fontWeight="700" fill="#166534">
                三个内角拼成一个平角，三角形内角和恒为 180°！
              </text>
            </g>
          )}

          {/* Legend */}
          <g transform="translate(20, 70)">
            <rect x="0" y="0" width="14" height="14" rx="3" fill="#ef4444" />
            <text x="20" y="12" fontSize="12" fontWeight="700" fill="#dc2626">{`∠A = ${angleA}°`}</text>
            <rect x="0" y="22" width="14" height="14" rx="3" fill="#3b82f6" />
            <text x="20" y="34" fontSize="12" fontWeight="700" fill="#2563eb">{`∠B = ${angleB}°`}</text>
            <rect x="0" y="44" width="14" height="14" rx="3" fill="#22c55e" />
            <text x="20" y="56" fontSize="12" fontWeight="700" fill="#16a34a">{`∠C = ${angleC}°`}</text>
          </g>

          {/* Help hint */}
          {tearProgress === 0 && (
            <g transform="translate(540, 80)">
              <HelpCircle size={16} color="#94a3b8" />
              <text x="22" y="12" fontSize="11" fontWeight="600" fill="#94a3b8">拖动下方滑块撕角</text>
            </g>
          )}
        </svg>
      </div>

      {/* Controls Panel */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* Preset buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>切换三角形：</span>
            {TRIANGLE_PRESETS.map((p, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${presetIndex === idx ? styles.controlBtnActive : ''}`}
                onClick={() => handlePresetChange(idx)}
                style={{ fontSize: '0.78rem' }}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Angle sliders */}
          <div className={styles.sliderGroup}>
            <div className={styles.sliderLabel}>
              <span style={{ color: '#dc2626', fontWeight: 800 }}>∠A</span>
              <span className={styles.sliderValue}>{angleA}°</span>
            </div>
            <input
              type="range"
              min={15}
              max={150}
              value={angleA}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleAngleAChange(Number(e.target.value))}
              className={styles.sliderInput}
              style={{ accentColor: '#ef4444' }}
            />
          </div>

          <div className={styles.sliderGroup}>
            <div className={styles.sliderLabel}>
              <span style={{ color: '#2563eb', fontWeight: 800 }}>∠B</span>
              <span className={styles.sliderValue}>{angleB}°</span>
            </div>
            <input
              type="range"
              min={15}
              max={150}
              value={angleB}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleAngleBChange(Number(e.target.value))}
              className={styles.sliderInput}
              style={{ accentColor: '#3b82f6' }}
            />
          </div>

          <div className={styles.sliderGroup}>
            <div className={styles.sliderLabel}>
              <span style={{ color: '#16a34a', fontWeight: 800 }}>∠C（自动计算）</span>
              <span className={styles.sliderValue}>{angleC}°</span>
            </div>
            <div style={{ height: '6px', borderRadius: '3px', background: '#dcfce7', position: 'relative' }}>
              <div style={{ width: `${(angleC / 150) * 100}%`, height: '100%', borderRadius: '3px', background: '#22c55e' }} />
            </div>
          </div>

          {/* Tear progress slider + play button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            <button
              className="btn btn-primary"
              onClick={() => {
                if (tearProgress >= 100) setTearProgress(0);
                setIsPlaying(!isPlaying);
              }}
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              <span>{isPlaying ? '暂停' : tearProgress >= 100 ? '重新播放' : '撕角拼平角'}</span>
            </button>

            <div style={{ flex: 1 }}>
              <div className={styles.sliderLabel}>
                <span>撕角进度</span>
                <span className={styles.sliderValue}>{tearProgress}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={tearProgress}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setIsPlaying(false);
                  setTearProgress(Number(e.target.value));
                }}
                className={styles.sliderInput}
                style={{ accentColor: '#f59e0b' }}
              />
            </div>

            <button
              className="btn btn-secondary"
              onClick={handleReset}
              style={{ padding: '8px 12px', fontSize: '0.85rem' }}
              title="重置"
            >
              <RotateCcw size={14} />
              <span>重置</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}