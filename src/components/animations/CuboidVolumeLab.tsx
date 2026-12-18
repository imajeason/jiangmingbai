'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, Award } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface CuboidPreset {
  a: number;
  b: number;
  h: number;
  label: string;
}

const CUBOID_PRESETS: CuboidPreset[] = [
  { a: 4, b: 3, h: 2, label: '4×3×2 长方体' },
  { a: 3, b: 3, h: 3, label: '3×3×3 正方体' },
  { a: 5, b: 2, h: 3, label: '5×2×3 积木盒' },
];

const CUBE_COLORS = [
  { top: '#93c5fd', left: '#1d4ed8', right: '#3b82f6' },
  { top: '#86efac', left: '#15803d', right: '#22c55e' },
  { top: '#fde68a', left: '#b45309', right: '#f59e0b' },
  { top: '#fca5a5', left: '#b91c1c', right: '#ef4444' },
];

export default function CuboidVolumeLab() {
  const [a, setA] = useState<number>(3);
  const [b, setB] = useState<number>(3);
  const [h, setH] = useState<number>(2);
  const [visibleLayers, setVisibleLayers] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const isCube: boolean = a === b && b === h;
  const perLayer: number = a * b;
  const totalVolume: number = a * b * h;

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isPlaying) {
      if (visibleLayers < h) {
        timer = setTimeout(() => {
          setVisibleLayers((prev: number) => prev + 1);
        }, 900);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, visibleLayers, h]);

  useEffect(() => {
    setVisibleLayers(0);
    setIsPlaying(false);
  }, [a, b, h]);

  const handlePlay = (): void => {
    if (visibleLayers >= h) {
      setVisibleLayers(0);
      setTimeout(() => setIsPlaying(true), 100);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleReset = (): void => {
    setIsPlaying(false);
    setVisibleLayers(0);
  };

  const handleNextLayer = (): void => {
    setIsPlaying(false);
    if (visibleLayers < h) {
      setVisibleLayers((prev: number) => prev + 1);
    } else {
      setVisibleLayers(0);
    }
  };

  const handlePreset = (preset: CuboidPreset): void => {
    setA(preset.a);
    setB(preset.b);
    setH(preset.h);
    setVisibleLayers(0);
    setIsPlaying(false);
  };

  // 2.5D isometric cube rendering
  const unitSize: number = 36;
  const isoX: number = unitSize * 0.866;
  const isoY: number = unitSize * 0.5;

  const svgWidth: number = 720;
  const svgHeight: number = 420;

  const cubes: Array<{ x: number; y: number; z: number; colorIdx: number }> = useMemo(() => {
    const result: Array<{ x: number; y: number; z: number; colorIdx: number }> = [];
    for (let z = 0; z < visibleLayers; z++) {
      for (let yi = 0; yi < b; yi++) {
        for (let xi = 0; xi < a; xi++) {
          result.push({ x: xi, y: yi, z, colorIdx: z % CUBE_COLORS.length });
        }
      }
    }
    return result;
  }, [a, b, visibleLayers]);

  const offsetX: number = svgWidth / 2 - ((a * isoX) - (b * isoX)) / 2;
  const offsetY: number = svgHeight - 60 - h * isoY;

  const projectPoint = (xi: number, yi: number, zi: number): { px: number; py: number } => {
    const px = offsetX + (xi - yi) * isoX;
    const py = offsetY + (xi + yi) * isoY - zi * unitSize;
    return { px, py };
  };

  const renderCube = (xi: number, yi: number, zi: number, colorIdx: number): React.ReactElement => {
    const colors = CUBE_COLORS[colorIdx];
    const base = projectPoint(xi, yi, zi);
    const bx = base.px;
    const by = base.py;

    // Top face vertices
    const t0 = { x: bx, y: by - unitSize };
    const t1 = { x: bx + isoX, y: by - unitSize + isoY };
    const t2 = { x: bx, y: by - unitSize + 2 * isoY };
    const t3 = { x: bx - isoX, y: by - unitSize + isoY };

    // Left face vertices
    const l0 = { x: bx - isoX, y: by + isoY };
    const l1 = { x: bx, y: by + 2 * isoY };
    const l2 = { x: bx, y: by - unitSize + 2 * isoY };
    const l3 = { x: bx - isoX, y: by - unitSize + isoY };

    // Right face vertices
    const r0 = { x: bx, y: by + 2 * isoY };
    const r1 = { x: bx + isoX, y: by + isoY };
    const r2 = { x: bx + isoX, y: by - unitSize + isoY };
    const r3 = { x: bx, y: by - unitSize + 2 * isoY };

    const topPath = `M ${t0.x} ${t0.y} L ${t1.x} ${t1.y} L ${t2.x} ${t2.y} L ${t3.x} ${t3.y} Z`;
    const leftPath = `M ${l0.x} ${l0.y} L ${l1.x} ${l1.y} L ${l2.x} ${l2.y} L ${l3.x} ${l3.y} Z`;
    const rightPath = `M ${r0.x} ${r0.y} L ${r1.x} ${r1.y} L ${r2.x} ${r2.y} L ${r3.x} ${r3.y} Z`;

    return (
      <g key={`cube-${xi}-${yi}-${zi}`}>
        <path d={leftPath} fill={colors.left} stroke="#1e293b" strokeWidth="0.5" />
        <path d={rightPath} fill={colors.right} stroke="#1e293b" strokeWidth="0.5" />
        <path d={topPath} fill={colors.top} stroke="#1e293b" strokeWidth="0.5" />
      </g>
    );
  };

  // Sort cubes using painter's algorithm: back-to-front, bottom-to-top
  const sortedCubes = useMemo(() => {
    return [...cubes].sort((c1, c2) => {
      if (c1.z !== c2.z) return c1.z - c2.z;
      const sum1 = c1.x + c1.y;
      const sum2 = c2.x + c2.y;
      if (sum1 !== sum2) return sum1 - sum2;
      return c1.x - c2.x;
    });
  }, [cubes]);

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>长方体体积实验室：逐层堆叠理解 V = a×b×h</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: 'var(--radius-full)', background: '#dbeafe', color: '#1d4ed8', fontWeight: 600 }}>
            五年级下册 · 长方体和正方体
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
            核心公式：体积 = 长 × 宽 × 高（每层个数 × 层数）
          </span>
        </div>
      </div>

      {/* 核心 SVG 实验工作台 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '460px', padding: '16px' }}>
        <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} width="100%" height="420" style={{ maxWidth: `${svgWidth}px` }}>
          {/* 标题 */}
          <text x={svgWidth / 2} y="26" textAnchor="middle" fontSize="20" fontWeight="900" fill="#0f172a">
            {isCube ? `正方体：棱长 ${a} cm` : `长方体：${a} × ${b} × ${h} cm`}
          </text>
          <text x={svgWidth / 2} y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">
            {visibleLayers === 0 ? '点击「逐层搭建」开始堆叠 1 cm³ 小正方体' : `已搭建 ${visibleLayers} / ${h} 层`}
          </text>

          {/* 尺寸标注 */}
          <g transform={`translate(30, ${svgHeight - 40})`}>
            <rect x="0" y="0" width="200" height="30" rx="6" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
            <text x="100" y="20" textAnchor="middle" fontSize="13" fontWeight="800" fill="#334155">
              {`长=${a}cm  宽=${b}cm  高=${h}cm`}
            </text>
          </g>

          {/* 2.5D 小正方体堆叠 */}
          <g>
            {sortedCubes.map((cube) => renderCube(cube.x, cube.y, cube.z, cube.colorIdx))}
          </g>

          {/* 当前层计数标注 */}
          {visibleLayers > 0 && (
            <g transform={`translate(${svgWidth - 180}, ${svgHeight - 50})`}>
              <rect x="0" y="0" width="160" height="40" rx="8" fill="#ecfdf5" stroke="#22c55e" strokeWidth="1.5" />
              <text x="80" y="17" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803d">
                {`每层 ${perLayer} 个 × ${visibleLayers} 层`}
              </text>
              <text x="80" y="33" textAnchor="middle" fontSize="13" fontWeight="900" fill="#166534">
                {`${perLayer * visibleLayers} cm³`}
              </text>
            </g>
          )}

          {/* 公式卡 */}
          <g transform={`translate(${svgWidth / 2 - 180}, ${svgHeight - 90})`}>
            {visibleLayers === h && h > 0 ? (
              <>
                <rect x="0" y="0" width="360" height="50" rx="10" fill={isCube ? '#fef3c7' : '#dbeafe'} stroke={isCube ? '#f59e0b' : '#2563eb'} strokeWidth="2.5" />
                <text x="180" y="22" textAnchor="middle" fontSize="14" fontWeight="900" fill={isCube ? '#92400e' : '#1d4ed8'}>
                  {isCube ? `正方体 V = ${a}³ = ${totalVolume} cm³` : `V = ${a} × ${b} × ${h} = ${totalVolume} cm³`}
                </text>
                <text x="180" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill={isCube ? '#b45309' : '#2563eb'}>
                  {`每层 ${perLayer} 个 × ${h} 层 = ${totalVolume} cm³`}
                </text>
              </>
            ) : (
              <>
                <rect x="0" y="0" width="360" height="50" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="180" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fill="#64748b">
                  {`每层个数 = ${a} × ${b} = ${perLayer}`}
                </text>
                <text x="180" y="40" textAnchor="middle" fontSize="13" fontWeight="700" fill="#64748b">
                  {`总体积 = ${perLayer} × ${h} = ? cm³`}
                </text>
              </>
            )}
          </g>

          {/* 正方体高亮标记 */}
          {isCube && visibleLayers === h && (
            <g transform={`translate(${svgWidth / 2 + 190}, ${svgHeight - 85})`}>
              <rect x="0" y="0" width="130" height="40" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
              <text x="65" y="16" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400e">
                ✨ 特殊长方体：正方体
              </text>
              <text x="65" y="32" textAnchor="middle" fontSize="12" fontWeight="900" fill="#b45309">
                {`V = ${a}³ = ${totalVolume}`}
              </text>
            </g>
          )}

          {/* 完成时的星星 */}
          {visibleLayers === h && h > 0 && (
            <g transform={`translate(${svgWidth - 40}, 30)`}>
              <path
                d="M 0 -12 L 3.5 -4 L 13 -4 L 5.5 2 L 8 11 L 0 6 L -8 11 L -5.5 2 L -13 -4 L -3.5 -4 Z"
                fill="#f59e0b"
                stroke="#b45309"
                strokeWidth="1.5"
              />
            </g>
          )}
        </svg>
      </div>

      {/* 底部控制台与滑块面板 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* 预设按钮 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              <Award size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              经典预设：
            </span>
            {CUBOID_PRESETS.map((preset, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${a === preset.a && b === preset.b && h === preset.h ? styles.controlBtnActive : ''}`}
                onClick={() => handlePreset(preset)}
                style={{ fontSize: '0.78rem' }}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* 尺寸滑块 */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            <div className={styles.sliderGroup}>
              <label className={styles.sliderLabel}>长 a</label>
              <input
                className={styles.sliderInput}
                type="range"
                min={2}
                max={5}
                step={1}
                value={a}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setA(Number(e.target.value))}
              />
              <span className={styles.sliderValue}>{a} cm</span>
            </div>
            <div className={styles.sliderGroup}>
              <label className={styles.sliderLabel}>宽 b</label>
              <input
                className={styles.sliderInput}
                type="range"
                min={2}
                max={4}
                step={1}
                value={b}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setB(Number(e.target.value))}
              />
              <span className={styles.sliderValue}>{b} cm</span>
            </div>
            <div className={styles.sliderGroup}>
              <label className={styles.sliderLabel}>高 h</label>
              <input
                className={styles.sliderInput}
                type="range"
                min={1}
                max={4}
                step={1}
                value={h}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setH(Number(e.target.value))}
              />
              <span className={styles.sliderValue}>{h} cm</span>
            </div>
          </div>

          {/* 播放控制 */}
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
                onClick={handlePlay}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                <span>{isPlaying ? '暂停搭建' : visibleLayers >= h ? '重新搭建' : '逐层搭建演示'}</span>
              </button>

              <button
                className="btn btn-secondary"
                onClick={handleNextLayer}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                <span>{visibleLayers >= h ? '重置层数' : `加第 ${visibleLayers + 1} 层`}</span>
                <ChevronRight size={14} />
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

            {/* 层数进度 */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {Array.from({ length: h }).map((_, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.72rem',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-full)',
                    background: idx < visibleLayers ? '#22c55e' : '#f1f5f9',
                    color: idx < visibleLayers ? '#ffffff' : '#64748b',
                    fontWeight: 600,
                  }}
                >
                  {idx + 1}层({perLayer}个)
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}