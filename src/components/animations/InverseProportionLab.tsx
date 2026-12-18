'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Sparkles, Play, Pause, RotateCcw, HelpCircle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const K_OPTIONS: number[] = [12, 24, 36];

export default function InverseProportionLab() {
  const [k, setK] = useState<number>(24);
  const [xVal, setXVal] = useState<number>(4);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showHyperbola, setShowHyperbola] = useState<boolean>(true);

  const yVal: number = k / xVal;

  // Auto-play animation: sweep x from 1 to 12 and back
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setXVal((prev) => {
          const next = prev + 0.5;
          if (next > 12) return 1;
          return Math.round(next * 2) / 2;
        });
      }, 200);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleReset = (): void => {
    setIsPlaying(false);
    setXVal(4);
    setK(24);
    setShowHyperbola(true);
  };

  // Geometry area calculations (left panel)
  const geoMaxW: number = 170;
  const geoMaxH: number = 180;
  const boxScale: number = k === 36 ? 5 : k === 24 ? 7.5 : 14;
  const rectW: number = Math.min(geoMaxW, xVal * boxScale);
  const rectH: number = Math.min(geoMaxH, yVal * boxScale);

  // Coordinate system calculations (right panel)
  const originX: number = 340;
  const originY: number = 295;
  const scaleX: number = 24;
  const scaleY: number = k === 36 ? 6.2 : k === 24 ? 9 : 16;

  const pointSvgX: number = originX + xVal * scaleX;
  const pointSvgY: number = originY - yVal * scaleY;

  // Generate hyperbola path points
  const hyperbolaPath: string = useMemo(() => {
    if (!showHyperbola) return '';
    const pts: string[] = [];
    for (let xv = 0.5; xv <= 13; xv += 0.2) {
      const yv = k / xv;
      if (yv > 14 || yv < 0) continue;
      const sx = originX + xv * scaleX;
      const sy = originY - yv * scaleY;
      pts.push(`${sx},${sy}`);
    }
    return 'M ' + pts.join(' L ');
  }, [k, showHyperbola]);

  // Generate direct proportion line (y = x) for comparison
  const directLinePath: string = useMemo(() => {
    const pts: string[] = [];
    for (let xv = 0; xv <= 13; xv += 1) {
      const yv = xv;
      if (yv > 14) continue;
      const sx = originX + xv * scaleX;
      const sy = originY - yv * scaleY;
      pts.push(`${sx},${sy}`);
    }
    return 'M ' + pts.join(' L ');
  }, []);

  return (
    <div className={styles.labContainer}>
      {/* Top toolbar */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#7c3aed" />
          <span>反比例实验室：乘积一定与双曲线图像</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: 'var(--radius-full)', background: '#ede9fe', color: '#6d28d9', fontWeight: 600 }}>
            六年级下册 · 反比例
          </span>
        </div>
        <div className={styles.labControls}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#6d28d9', background: '#ede9fe', padding: '4px 10px', borderRadius: 'var(--radius-full)' }}>
            核心规律：x {'\u00D7'} y = k（积一定），图像是双曲线！
          </span>
        </div>
      </div>

      {/* Main SVG canvas */}
      <div className={styles.canvasWrapper} style={{ minHeight: '430px', padding: '16px' }}>
        <svg viewBox="0 0 720 380" width="100%" height="380" style={{ maxWidth: '720px' }}>
          <defs>
            <linearGradient id="ipRectGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#6d28d9" />
            </linearGradient>
            <radialGradient id="ipPointGrad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#dc2626" />
            </radialGradient>
          </defs>

          {/* Title */}
          <text x="360" y="22" textAnchor="middle" fontSize="15" fontWeight="900" fill="#1e1b4b">
            面积 = x {'\u00D7'} y = {k}（积一定）— 拖动底边 x，观察高 y 如何反方向变化！
          </text>

          {/* LEFT: Dynamic rectangle area */}
          <g transform="translate(20, 40)">
            <rect x="0" y="0" width="260" height="310" rx="10" fill="#faf5ff" stroke="#a78bfa" strokeWidth="2" />
            <text x="130" y="20" textAnchor="middle" fontSize="12" fontWeight="800" fill="#6d28d9">
              动态长方形（面积恒为 {k}）
            </text>

            {/* Rectangle */}
            <rect
              x={68 + (geoMaxW - rectW) / 2}
              y={45 + (geoMaxH - rectH)}
              width={rectW}
              height={rectH}
              rx="4"
              fill="url(#ipRectGrad)"
              opacity="0.85"
              stroke="#4c1d95"
              strokeWidth="2"
            />

            {/* Dimension labels */}
            <text x={68 + geoMaxW / 2} y={45 + geoMaxH + 18} textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e1b4b">
              {`底 x = ${xVal.toFixed(1)}`}
            </text>
            <text
              x={60}
              y={45 + (geoMaxH - rectH) + rectH / 2 + 4}
              textAnchor="end"
              fontSize="12"
              fontWeight="800"
              fill="#1e1b4b"
            >
              {`高 y=${yVal.toFixed(1)}`}
            </text>

            {/* Area annotation inside rectangle */}
            <text
              x={68 + geoMaxW / 2}
              y={45 + (geoMaxH - rectH) + rectH / 2 - 6}
              textAnchor="middle"
              fontSize="13"
              fontWeight="900"
              fill="#ffffff"
            >
              {`面积 = ${k}`}
            </text>
            <text
              x={68 + geoMaxW / 2}
              y={45 + (geoMaxH - rectH) + rectH / 2 + 12}
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#fef3c7"
            >
              {`${xVal.toFixed(1)} \u00D7 ${yVal.toFixed(1)} = ${k}`}
            </text>

            {/* Bottom summary */}
            <rect x="20" y="265" width="220" height="36" rx="8" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.5" />
            <text x="130" y="288" textAnchor="middle" fontSize="12" fontWeight="800" fill="#4c1d95">
              {`x 变大 \u2192 y 变小，积不变！`}
            </text>
          </g>

          {/* RIGHT: Coordinate system with hyperbola */}
          <g transform="translate(300, 40)">
            <rect x="0" y="0" width="400" height="310" rx="10" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
            <text x="200" y="20" textAnchor="middle" fontSize="12" fontWeight="800" fill="#334155">
              坐标系：反比例双曲线 vs 正比例直线
            </text>

            {/* Grid lines */}
            {Array.from({ length: 13 }).map((_, i) => (
              <line key={`gx${i}`} x1={originX - 300 + (i + 1) * scaleX} y1="30" x2={originX - 300 + (i + 1) * scaleX} y2={originY - 40} stroke="#e2e8f0" strokeWidth="0.5" />
            ))}
            {Array.from({ length: 14 }).map((_, i) => (
              <line key={`gy${i}`} x1={originX - 300} y1={originY - 40 - i * scaleY} x2="390" y2={originY - 40 - i * scaleY} stroke="#e2e8f0" strokeWidth="0.5" />
            ))}

            {/* Axes */}
            <line x1={originX - 300} y1={originY - 40} x2="390" y2={originY - 40} stroke="#334155" strokeWidth="2" />
            <line x1={originX - 300} y1="30" x2={originX - 300} y2={originY - 40 + 5} stroke="#334155" strokeWidth="2" />

            {/* Axis labels */}
            <text x="385" y={originY - 28} textAnchor="end" fontSize="11" fontWeight="700" fill="#334155">x</text>
            <text x={originX - 300 + 6} y="38" textAnchor="start" fontSize="11" fontWeight="700" fill="#334155">y</text>

            {/* Axis tick marks */}
            {Array.from({ length: 12 }).map((_, i) => (
              <g key={`tick${i}`}>
                <line x1={originX - 300 + (i + 1) * scaleX} y1={originY - 40} x2={originX - 300 + (i + 1) * scaleX} y2={originY - 36} stroke="#334155" strokeWidth="1.5" />
                <text x={originX - 300 + (i + 1) * scaleX} y={originY - 28} textAnchor="middle" fontSize="9" fill="#64748b">{i + 1}</text>
              </g>
            ))}

            {/* Direct proportion line (y = x) for comparison */}
            <path d={directLinePath.replace(/(\d+\.?\d*)/g, (match: string, p1: string, offset: number) => {
              // We need to remap coordinates relative to the right panel group
              return match;
            })} fill="none" />
            {/* Redraw direct line in local coords */}
            <path
              d={(() => {
                const pts: string[] = [];
                for (let xv = 0; xv <= 13; xv += 1) {
                  const yv = xv;
                  if (yv > 14) continue;
                  const sx = (originX - 300) + xv * scaleX;
                  const sy = (originY - 40) - yv * scaleY;
                  pts.push(`${sx},${sy}`);
                }
                return 'M ' + pts.join(' L ');
              })()}
              fill="none"
              stroke="#94a3b8"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <text x={originX - 300 + 10 * scaleX} y={(originY - 40) - 10 * scaleY - 6} fontSize="10" fontWeight="700" fill="#94a3b8">
              正比例 (直线)
            </text>

            {/* Hyperbola curve */}
            {showHyperbola && (
              <path
                d={(() => {
                  const pts: string[] = [];
                  for (let xv = 0.5; xv <= 13; xv += 0.15) {
                    const yv = k / xv;
                    if (yv > (k === 36 ? 36 : k === 24 ? 24 : 14) || yv < 0) continue;
                    const sx = (originX - 300) + xv * scaleX;
                    const sy = (originY - 40) - yv * scaleY;
                    pts.push(`${sx},${sy}`);
                  }
                  return 'M ' + pts.join(' L ');
                })()}
                fill="none"
                stroke="#7c3aed"
                strokeWidth="2.5"
              />
            )}
            {showHyperbola && (
              <text x={(originX - 300) + 2 * scaleX + 10} y={(originY - 40) - (k / 2) * scaleY - 8} fontSize="10" fontWeight="700" fill="#7c3aed">
                反比例 (双曲线)
              </text>
            )}

            {/* Current point (x, y) */}
            <circle cx={(originX - 300) + xVal * scaleX} cy={(originY - 40) - yVal * scaleY} r="7" fill="url(#ipPointGrad)" stroke="#ffffff" strokeWidth="2" />
            {/* Dashed lines to axes */}
            <line x1={(originX - 300) + xVal * scaleX} y1={(originY - 40) - yVal * scaleY} x2={(originX - 300) + xVal * scaleX} y2={originY - 40} stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1={(originX - 300)} y1={(originY - 40) - yVal * scaleY} x2={(originX - 300) + xVal * scaleX} y2={(originY - 40) - yVal * scaleY} stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4 3" />
            {/* Point label */}
            <text x={(originX - 300) + xVal * scaleX + 10} y={(originY - 40) - yVal * scaleY - 4} fontSize="11" fontWeight="800" fill="#dc2626">
              {`(${xVal.toFixed(1)}, ${yVal.toFixed(1)})`}
            </text>

            {/* Bottom annotation */}
            <rect x="30" y="270" width="340" height="32" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="200" y="291" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400e">
              {`验证：${xVal.toFixed(1)} \u00D7 ${yVal.toFixed(1)} = ${(xVal * yVal).toFixed(1)} = k = ${k} ✓`}
            </text>
          </g>
        </svg>
      </div>

      {/* Bottom control panel */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* K value selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              <HelpCircle size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              选择面积常数 k：
            </span>
            {K_OPTIONS.map((kv) => (
              <button
                key={kv}
                className={`${styles.controlBtn} ${k === kv ? styles.controlBtnActive : ''}`}
                onClick={() => { setK(kv); setIsPlaying(false); }}
                style={{ fontSize: '0.78rem' }}
              >
                k = {kv}
              </button>
            ))}
          </div>

          {/* X slider */}
          <div className={styles.sliderGroup}>
            <label className={styles.sliderLabel}>
              底边长度 x（拖动观察高 y 的反方向变化）
            </label>
            <input
              className={styles.sliderInput}
              type="range"
              min="1"
              max="12"
              step="0.5"
              value={xVal}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setXVal(parseFloat(e.target.value));
                setIsPlaying(false);
              }}
            />
            <span className={styles.sliderValue}>
              x = {xVal.toFixed(1)}，y = {k / xVal} = {(k / xVal).toFixed(2)}
            </span>
          </div>

          {/* Playback controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                className="btn btn-primary"
                onClick={() => setIsPlaying(!isPlaying)}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                <span>{isPlaying ? '暂停动画' : '自动演示变化'}</span>
              </button>

              <button
                className="btn btn-secondary"
                onClick={() => setShowHyperbola(!showHyperbola)}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                <span>{showHyperbola ? '隐藏双曲线' : '显示双曲线'}</span>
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
            </div>

            {/* Insight badge */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: 'var(--radius-full)', background: '#ede9fe', color: '#6d28d9', fontWeight: 600 }}>
                正比例：图像是直线
              </span>
              <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: 'var(--radius-full)', background: '#fef3c7', color: '#92400e', fontWeight: 600 }}>
                反比例：图像是双曲线（弯曲的）
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}