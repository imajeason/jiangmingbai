'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw } from 'lucide-react';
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
const SECTOR_R = 34;
const LINE_Y = 328;

// 根据 SVG 顺时针角度（0°向右，-90°向上，180°向左）绘制从 startDeg 到 endDeg 的扇形路径
function sectorArcPath(startDeg: number, endDeg: number, radius: number): string {
  const sRad = startDeg * DEG;
  const eRad = endDeg * DEG;
  const sx = Math.cos(sRad) * radius;
  const sy = Math.sin(sRad) * radius;
  const ex = Math.cos(eRad) * radius;
  const ey = Math.sin(eRad) * radius;
  const sweep = endDeg - startDeg;
  const largeArc = Math.abs(sweep) > 180 ? 1 : 0;
  const sweepFlag = sweep >= 0 ? 1 : 0;
  return `M 0 0 L ${sx.toFixed(2)} ${sy.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} ${sweepFlag} ${ex.toFixed(2)} ${ey.toFixed(2)} Z`;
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
          return Math.min(prev + 1.5, 100);
        });
      }, 30);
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
      const a = Math.max(20, Math.min(130, val));
      const b = Math.max(20, Math.min(180 - a - 20, prev[1]));
      return [a, b, 180 - a - b];
    });
    setTearProgress(0);
    setIsPlaying(false);
  }, []);

  const handleAngleBChange = useCallback((val: number) => {
    setPresetIndex(-1);
    setCustomAngles((prev) => {
      const b = Math.max(20, Math.min(180 - prev[0] - 20, val));
      return [prev[0], b, 180 - prev[0] - b];
    });
    setTearProgress(0);
    setIsPlaying(false);
  }, []);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setTearProgress(0);
    setPresetIndex(0);
    setCustomAngles([...TRIANGLE_PRESETS[0].angles] as [number, number, number]);
  }, []);

  const [angleA, angleB] = customAngles;
  const angleC = 180 - angleA - angleB;

  // 用正弦定理严格计算三角形三个顶点坐标（底边 AB 水平，C 点在上方）
  const baseLen = 220;
  const aRad = angleA * DEG;
  const bRad = angleB * DEG;
  const cRad = angleC * DEG;
  const sideAC = baseLen * (Math.sin(bRad) / Math.sin(cRad));
  const rawCx = sideAC * Math.cos(aRad);
  const rawCy = -sideAC * Math.sin(aRad);

  // 若钝角三角形过高或向左伸出太多，按比例自适应缩放以保证稳稳居中在上方画布内
  const minX = Math.min(0, rawCx);
  const maxX = Math.max(baseLen, rawCx);
  const rawW = maxX - minX;
  const rawH = -rawCy;
  const fitScale = Math.min(1, 340 / rawW, 145 / rawH);

  const Bx = baseLen * fitScale;
  const Cx = rawCx * fitScale;
  const Cy = rawCy * fitScale;

  const sMinX = Math.min(0, Cx);
  const sMaxX = Math.max(Bx, Cx);
  const triOffsetX = 360 - (sMinX + sMaxX) / 2;
  const triOffsetY = 215; // 底边 y = 215

  const ax = triOffsetX;
  const ay = triOffsetY;
  const bx = triOffsetX + Bx;
  const by = triOffsetY;
  const cx = triOffsetX + Cx;
  const cy = triOffsetY + Cy;

  // 三个扇形在原三角形里的精确跨度（SVG 角度：0°向右，-90°向上）
  // A 在左下角：边 AB 向右 (0°)，边 AC 方向 (-angleA°) => 扇形 [-angleA, 0]
  // B 在右下角：边 BA 向左 (-180°)，边 BC 方向 (-180° + angleB°) => 扇形 [-180, -180 + angleB]
  // C 在上方：边 CA 方向 (180 - angleA)°，边 CB 方向 (angleB)° => 扇形 [angleB, 180 - angleA]
  const sectorConfigs = [
    {
      label: `${angleA}°`,
      sx: ax,
      sy: ay,
      span: angleA,
      srcStart: -angleA,
      dstStart: -180,
      fill: '#ef4444',
      stroke: '#b91c1c',
    },
    {
      label: `${angleB}°`,
      sx: bx,
      sy: by,
      span: angleB,
      srcStart: -180,
      dstStart: -180 + angleA,
      fill: '#3b82f6',
      stroke: '#1d4ed8',
    },
    {
      label: `${angleC}°`,
      sx: cx,
      sy: cy,
      span: angleC,
      srcStart: angleB,
      dstStart: -180 + angleA + angleB,
      fill: '#22c55e',
      stroke: '#15803d',
    },
  ];

  const t = tearProgress / 100;
  const easeT = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

  return (
    <div className={styles.labContainer}>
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

      <div className={styles.canvasWrapper} style={{ minHeight: '430px', padding: '16px' }}>
        <svg viewBox="0 0 720 400" width="100%" height="400" style={{ maxWidth: '720px' }}>
          {/* 标题与实时度数 */}
          <text x="360" y="26" textAnchor="middle" fontSize="18" fontWeight="900" fill="#0f172a">
            三角形内角和验证（撕角拼平角）
          </text>
          <text x="360" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">
            {`∠A = ${angleA}°   ∠B = ${angleB}°   ∠C = ${angleC}°   →   ∠A + ∠B + ∠C = 180°`}
          </text>

          {/* 基准平角直线 */}
          <line x1="120" y1={LINE_Y} x2="600" y2={LINE_Y} stroke="#cbd5e1" strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="360" cy={LINE_Y} r="4" fill="#64748b" />
          <text x="612" y={LINE_Y + 4} fontSize="11.5" fontWeight="700" fill="#64748b">平角线 (180°)</text>

          {/* 原始三角形轮廓 */}
          <polygon
            points={`${ax},${ay} ${bx},${by} ${cx},${cy}`}
            fill="rgba(59,130,246,0.06)"
            stroke="#334155"
            strokeWidth="2.5"
            strokeLinejoin="round"
            opacity={Math.max(0.18, 1 - easeT * 0.85)}
          />
          <text x={ax - 14} y={ay + 14} textAnchor="middle" fontSize="13" fontWeight="900" fill="#dc2626" opacity={Math.max(0, 1 - easeT * 2)}>A</text>
          <text x={bx + 14} y={by + 14} textAnchor="middle" fontSize="13" fontWeight="900" fill="#2563eb" opacity={Math.max(0, 1 - easeT * 2)}>B</text>
          <text x={cx} y={cy - 12} textAnchor="middle" fontSize="13" fontWeight="900" fill="#16a34a" opacity={Math.max(0, 1 - easeT * 2)}>C</text>

          {/* 三个严格共点无缝拼接的动态扇形内角 */}
          {sectorConfigs.map((cfg, idx) => {
            const curX = cfg.sx + (360 - cfg.sx) * easeT;
            const curY = cfg.sy + (LINE_Y - cfg.sy) * easeT;
            const curStart = cfg.srcStart + (cfg.dstStart - cfg.srcStart) * easeT;
            const curEnd = curStart + cfg.span;
            const path = sectorArcPath(curStart, curEnd, SECTOR_R);
            const midRad = ((curStart + curEnd) / 2) * DEG;
            const lx = Math.cos(midRad) * (SECTOR_R * 0.64);
            const ly = Math.sin(midRad) * (SECTOR_R * 0.64);

            return (
              <g key={idx} transform={`translate(${curX.toFixed(1)}, ${curY.toFixed(1)})`}>
                <path d={path} fill={cfg.fill} stroke={cfg.stroke} strokeWidth="2" opacity="0.88" />
                <text
                  x={lx.toFixed(1)}
                  y={(ly + 4).toFixed(1)}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="900"
                  fill="#ffffff"
                  style={{ pointerEvents: 'none' }}
                >
                  {cfg.label}
                </text>
              </g>
            );
          })}

          {/* 图例 */}
          <g transform="translate(24, 72)">
            <rect x="0" y="0" width="14" height="14" rx="3" fill="#ef4444" />
            <text x="20" y="12" fontSize="12" fontWeight="700" fill="#dc2626">{`∠A = ${angleA}°`}</text>
            <rect x="0" y="22" width="14" height="14" rx="3" fill="#3b82f6" />
            <text x="20" y="34" fontSize="12" fontWeight="700" fill="#2563eb">{`∠B = ${angleB}°`}</text>
            <rect x="0" y="44" width="14" height="14" rx="3" fill="#22c55e" />
            <text x="20" y="56" fontSize="12" fontWeight="700" fill="#16a34a">{`∠C = ${angleC}°`}</text>
          </g>

          {/* 拼成平角结果横幅 */}
          {tearProgress >= 95 && (
            <g transform="translate(160, 344)">
              <rect x="0" y="0" width="400" height="44" rx="10" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2" />
              <text x="200" y="20" textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#15803d">
                {`${angleA}° + ${angleB}° + ${angleC}° = 180°`}
              </text>
              <text x="200" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#166534">
                三个内角无缝拼成一个半圆平角，内角和恒等于 180°！
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* 底部控制面板 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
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

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
            <div className={styles.sliderGroup}>
              <label className={styles.sliderLabel}>∠A ({angleA}°)</label>
              <input
                type="range"
                min={20}
                max={130}
                value={angleA}
                onChange={(e) => handleAngleAChange(Number(e.target.value))}
                className={styles.sliderInput}
              />
            </div>
            <div className={styles.sliderGroup}>
              <label className={styles.sliderLabel}>∠B ({angleB}°)</label>
              <input
                type="range"
                min={20}
                max={130}
                value={angleB}
                onChange={(e) => handleAngleBChange(Number(e.target.value))}
                className={styles.sliderInput}
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                className="btn btn-primary"
                onClick={() => {
                  if (tearProgress >= 100) setTearProgress(0);
                  setIsPlaying((p) => !p);
                }}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                <span>{isPlaying ? '暂停' : tearProgress >= 100 ? '重新撕角拼合' : '一键撕角拼平角'}</span>
              </button>
              <button className="btn btn-secondary" onClick={handleReset} style={{ padding: '8px 12px', fontSize: '0.85rem' }}>
                <RotateCcw size={14} />
                <span>重置</span>
              </button>
            </div>

            <div className={styles.sliderGroup} style={{ flex: '1 1 200px', maxWidth: '300px' }}>
              <label className={styles.sliderLabel}>拼合进度 ({Math.round(tearProgress)}%)</label>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(tearProgress)}
                onChange={(e) => {
                  setIsPlaying(false);
                  setTearProgress(Number(e.target.value));
                }}
                className={styles.sliderInput}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
