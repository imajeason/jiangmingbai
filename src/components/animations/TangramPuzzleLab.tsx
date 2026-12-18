'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2, HelpCircle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

/* ──────────── 类型定义 ──────────── */

interface PieceDef {
  id: number;
  name: string;
  shapeName: string;
  desc: string;
  color: string;
  hoverColor: string;
  points: [number, number][];
}

interface PuzzleTarget {
  key: string;
  label: string;
  emoji: string;
  pieces: { points: [number, number][]; dx: number; dy: number }[];
}

/* ──────────── 常量 ──────────── */

const S = 200; // 七巧板正方形边长
const CX = 150;
const CY = 30;

const PIECES: PieceDef[] = [
  {
    id: 0, name: '大三角形 A', shapeName: '大三角形',
    desc: '两条直角边相等，面积是正方形的四分之一！',
    color: '#EF4444', hoverColor: '#FCA5A5',
    points: [[CX, CY], [CX + S / 2, CY + S / 2], [CX, CY + S]],
  },
  {
    id: 1, name: '大三角形 B', shapeName: '大三角形',
    desc: '和大三角形一模一样，两块可以拼出更大的图形！',
    color: '#F97316', hoverColor: '#FDBA74',
    points: [[CX, CY], [CX + S, CY], [CX + S / 2, CY + S / 2]],
  },
  {
    id: 2, name: '中三角形', shapeName: '中三角形',
    desc: '比大三角形小一半，直角边等于正方形边长的一半！',
    color: '#3B82F6', hoverColor: '#93C5FD',
    points: [[CX + S, CY], [CX + S, CY + S / 2], [CX + S / 2, CY]],
  },
  {
    id: 3, name: '小三角形 A', shapeName: '小三角形',
    desc: '最小的三角形之一，面积只有大三角形的四分之一！',
    color: '#22C55E', hoverColor: '#86EFAC',
    points: [[CX + S / 4, CY + S / 2], [CX + S / 2, CY + 3 * S / 4], [CX, CY + S]],
  },
  {
    id: 4, name: '小三角形 B', shapeName: '小三角形',
    desc: '和小三角形 A 完全一样，两块可以拼成正方形！',
    color: '#8B5CF6', hoverColor: '#C4B5FD',
    points: [[CX + S / 2, CY + S / 2], [CX + 3 * S / 4, CY + 3 * S / 4], [CX + S / 2, CY + S]],
  },
  {
    id: 5, name: '正方形', shapeName: '正方形',
    desc: '四条边一样长，四个角都是直角！旋转后也能拼出别的形状哦',
    color: '#EAB308', hoverColor: '#FDE047',
    points: [[CX + 3 * S / 4, CY + S / 2], [CX + S, CY + S / 2], [CX + 3 * S / 4, CY + S], [CX + S / 2, CY + S]],
  },
  {
    id: 6, name: '平行四边形', shapeName: '平行四边形',
    desc: '对边平行且相等，像被推歪的正方形！它还能翻转呢',
    color: '#EC4899', hoverColor: '#F9A8D4',
    points: [[CX + S / 2, CY + S], [CX + 3 * S / 4, CY + 3 * S / 4], [CX + S, CY + 3 * S / 4], [CX + S, CY + S]],
  },
];

/* ──────────── 拼图目标（坐标基于 200×200 正方形） ──────────── */

const PUZZLES: PuzzleTarget[] = [
  {
    key: 'square', label: '正方形原图', emoji: '⬜',
    pieces: PIECES.map((p) => ({ points: p.points, dx: 0, dy: 0 })),
  },
  {
    key: 'triangle', label: '大三角形', emoji: '🔺',
    pieces: [
      { points: [[100, 0], [200, 100], [0, 100]], dx: 0, dy: -30 },
      { points: [[0, 100], [100, 100], [50, 50]], dx: -40, dy: 20 },
      { points: [[100, 100], [200, 100], [150, 50]], dx: 40, dy: 20 },
      { points: [[50, 50], [100, 50], [75, 75]], dx: -30, dy: -10 },
      { points: [[100, 50], [150, 50], [125, 75]], dx: 30, dy: -10 },
      { points: [[75, 75], [125, 75], [100, 100]], dx: 0, dy: 40 },
      { points: [[25, 150], [75, 150], [50, 175]], dx: -60, dy: 30 },
    ],
  },
  {
    key: 'cat', label: '可爱小猫', emoji: '🐱',
    pieces: [
      { points: [[20, 40], [80, 100], [20, 160]], dx: -50, dy: -30 },
      { points: [[120, 40], [180, 100], [120, 160]], dx: 50, dy: -30 },
      { points: [[60, 10], [100, 50], [140, 10]], dx: 0, dy: -40 },
      { points: [[70, 120], [100, 150], [70, 180]], dx: -30, dy: 30 },
      { points: [[100, 120], [130, 150], [100, 180]], dx: 30, dy: 30 },
      { points: [[85, 70], [115, 70], [115, 100], [85, 100]], dx: 0, dy: -20 },
      { points: [[60, 160], [140, 160], [120, 190], [80, 190]], dx: 0, dy: 30 },
    ],
  },
  {
    key: 'rocket', label: '火箭冲天', emoji: '🚀',
    pieces: [
      { points: [[100, 0], [60, 80], [140, 80]], dx: 0, dy: -50 },
      { points: [[60, 80], [100, 80], [80, 120]], dx: -30, dy: -10 },
      { points: [[100, 80], [140, 80], [120, 120]], dx: 30, dy: -10 },
      { points: [[70, 120], [100, 120], [85, 160]], dx: -40, dy: 20 },
      { points: [[100, 120], [130, 120], [115, 160]], dx: 40, dy: 20 },
      { points: [[85, 40], [115, 40], [115, 70], [85, 70]], dx: 0, dy: -30 },
      { points: [[60, 160], [140, 160], [120, 200], [80, 200]], dx: 0, dy: 40 },
    ],
  },
];

const MODE_LABELS = ['7 块板大点名', '创意拼图演示'] as const;

/* ──────────── 工具函数 ──────────── */

function ptsStr(pts: [number, number][]): string {
  return pts.map((p) => p.join(',')).join(' ');
}

function centroid(pts: [number, number][]): [number, number] {
  const n = pts.length;
  let sx = 0, sy = 0;
  for (const p of pts) { sx += p[0]; sy += p[1]; }
  return [sx / n, sy / n];
}

/* ──────────── 主组件 ──────────── */

export default function TangramPuzzleLab() {
  const [mode, setMode] = useState<number>(0);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [puzzleIdx, setPuzzleIdx] = useState<number>(0);
  const [flyCount, setFlyCount] = useState<number>(7);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  /* 自动播放飞入 */
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isPlaying && mode === 1) {
      if (flyCount < 7) {
        timer = setTimeout(() => setFlyCount((p) => p + 1), 600);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, flyCount, mode]);

  const handleModeSwitch = useCallback((idx: number) => {
    setMode(idx);
    setHoveredId(null);
    setSelectedId(null);
    setIsPlaying(false);
    if (idx === 1) {
      setFlyCount(7);
    }
  }, []);

  const handlePuzzleSwitch = useCallback((idx: number) => {
    setPuzzleIdx(idx);
    setFlyCount(0);
    setIsPlaying(false);
  }, []);

  const handlePlay = useCallback(() => {
    if (flyCount >= 7) {
      setFlyCount(0);
    }
    setIsPlaying((p) => !p);
  }, [flyCount]);

  const handleResetPuzzle = useCallback(() => {
    setIsPlaying(false);
    setFlyCount(0);
  }, []);

  const currentPuzzle = PUZZLES[puzzleIdx];
  const activePiece = hoveredId !== null ? PIECES[hoveredId] : selectedId !== null ? PIECES[selectedId] : null;

  /* ──────────── 渲染：七巧板大点名模式 ──────────── */
  const renderExploreMode = () => (
    <svg viewBox="0 0 720 380" width="100%" height="380" style={{ maxWidth: '720px' }}>
      {/* 背景网格 */}
      <defs>
        <pattern id="tgGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="720" height="380" fill="url(#tgGrid)" rx="12" />

      {/* 标题 */}
      <text x="360" y="22" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">
        标准七巧板（边长 {S}px）— 点击任意板块查看介绍
      </text>

      {/* 七巧板正方形 */}
      <g transform={`translate(${CX - CX + 60}, ${CY})`}>
        {/* 外框 */}
        <rect x="0" y="0" width={S} height={S} fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" rx="2" />

        {PIECES.map((piece) => {
          const isActive = hoveredId === piece.id || selectedId === piece.id;
          return (
            <g key={piece.id}>
              <polygon
                points={ptsStr(piece.points)}
                fill={isActive ? piece.hoverColor : piece.color}
                stroke="#ffffff"
                strokeWidth={isActive ? 3 : 2}
                strokeLinejoin="round"
                style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
                onMouseEnter={() => setHoveredId(piece.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedId(selectedId === piece.id ? null : piece.id)}
              />
              {isActive && (
                <text
                  x={centroid(piece.points)[0]}
                  y={centroid(piece.points)[1] + 5}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="800"
                  fill="#ffffff"
                  style={{ pointerEvents: 'none', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}
                >
                  {piece.shapeName}
                </text>
              )}
            </g>
          );
        })}

        {/* 对角线参考虚线 */}
        <line x1="0" y1="0" x2={S} y2={S} stroke="#64748b" strokeWidth="0.5" strokeDasharray="4 3" opacity="0.4" />
        <line x1={S} y1="0" x2="0" y2={S} stroke="#64748b" strokeWidth="0.5" strokeDasharray="4 3" opacity="0.4" />
      </g>

      {/* 信息卡片 */}
      {activePiece && (
        <g transform="translate(340, 50)">
          <rect x="0" y="0" width="340" height="160" rx="12" fill="#ffffff" stroke={activePiece.color} strokeWidth="2.5" filter="url(#tgShadow)" />
          {/* 色块标识 */}
          <rect x="16" y="16" width="48" height="48" rx="8" fill={activePiece.color} />
          <text x="40" y="46" textAnchor="middle" fontSize="20" fontWeight="900" fill="#fff">
            {activePiece.id + 1}
          </text>
          {/* 名称 */}
          <text x="80" y="36" fontSize="18" fontWeight="900" fill="#0f172a">
            {activePiece.name}
          </text>
          <text x="80" y="56" fontSize="12" fontWeight="700" fill={activePiece.color}>
            形状：{activePiece.shapeName}
          </text>
          {/* 描述 */}
          <foreignObject x="16" y="76" width="308" height="70">
            <div style={{ fontSize: '13px', lineHeight: '1.6', color: '#334155', fontWeight: 500 }}>
              {activePiece.desc}
            </div>
          </foreignObject>
        </g>
      )}

      {/* 未选中提示 */}
      {!activePiece && (
        <g transform="translate(340, 60)">
          <rect x="0" y="0" width="340" height="120" rx="12" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="170" y="40" textAnchor="middle" fontSize="36">👆</text>
          <text x="170" y="70" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">
            把鼠标移到左边的板块上
          </text>
          <text x="170" y="92" textAnchor="middle" fontSize="13" fontWeight="500" fill="#94a3b8">
            或点击板块查看它的特征介绍卡片
          </text>
        </g>
      )}

      {/* 底部统计 */}
      <g transform="translate(60, 270)">
        <rect x="0" y="0" width="600" height="90" rx="10" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="300" y="24" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">
          七巧板家族成员一览
        </text>
        {PIECES.map((p, i) => (
          <g key={p.id} transform={`translate(${20 + i * 82}, 36)`}>
            <rect x="0" y="0" width="14" height="14" rx="3" fill={p.color} />
            <text x="7" y="30" textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">
              {p.shapeName}
            </text>
          </g>
        ))}
        <text x="300" y="82" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">
          共 7 块板：2 大三角形 + 1 中三角形 + 2 小三角形 + 1 正方形 + 1 平行四边形
        </text>
      </g>

      <defs>
        <filter id="tgShadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.1" />
        </filter>
      </defs>
    </svg>
  );

  /* ──────────── 渲染：创意拼图模式 ──────────── */
  const renderPuzzleMode = () => {
    const targetPieces = currentPuzzle.pieces;

    return (
      <svg viewBox="0 0 720 400" width="100%" height="400" style={{ maxWidth: '720px' }}>
        <defs>
          <pattern id="tgGrid2" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="720" height="400" fill="url(#tgGrid2)" rx="12" />

        {/* 标题 */}
        <text x="360" y="22" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">
          {currentPuzzle.emoji} {currentPuzzle.label} — 已拼入 {flyCount} / 7 块
        </text>

        {/* 目标轮廓（灰色虚影） */}
        <g transform="translate(80, 50)">
          <text x="100" y="-6" textAnchor="middle" fontSize="12" fontWeight="700" fill="#94a3b8">
            目标轮廓
          </text>
          {targetPieces.map((tp, i) => (
            <polygon
              key={`ghost-${i}`}
              points={ptsStr(tp.points)}
              fill="#f1f5f9"
              stroke="#cbd5e1"
              strokeWidth="1"
              strokeDasharray="4 3"
              opacity="0.6"
            />
          ))}
        </g>

        {/* 已拼入的板块 */}
        <g transform="translate(80, 50)">
          {targetPieces.map((tp, i) => {
            if (i >= flyCount) return null;
            const piece = PIECES[i];
            const progress = Math.min(1, (flyCount - i) / 2);
            // 飞入动画：从散落到目标位置
            const scatterX = (i % 3) * 260 + 40;
            const scatterY = Math.floor(i / 3) * 120 + 50;
            const curDx = tp.dx + (scatterX - tp.points[0][0]) * (1 - progress);
            const curDy = tp.dy + (scatterY - tp.points[0][1]) * (1 - progress);

            return (
              <g key={`placed-${i}`} style={{ transition: 'all 0.4s ease' }}>
                <polygon
                  points={ptsStr(tp.points)}
                  fill={piece.color}
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  opacity={progress < 1 ? 0.7 : 1}
                  transform={`translate(${curDx}, ${curDy})`}
                />
              </g>
            );
          })}
        </g>

        {/* 右侧：待拼板块展示 */}
        <g transform="translate(420, 50)">
          <text x="130" y="-6" textAnchor="middle" fontSize="12" fontWeight="700" fill="#94a3b8">
            七块板（全部相同）
          </text>
          {PIECES.map((piece, i) => {
            const isUsed = i < flyCount;
            const col = i % 2;
            const row = Math.floor(i / 2);
            const bx = col * 140 + 10;
            const by = row * 85 + 10;

            return (
              <g key={`side-${i}`} transform={`translate(${bx}, ${by})`} opacity={isUsed ? 0.3 : 1}>
                <polygon
                  points={ptsStr(
                    piece.points.map((p) => [p[0] - CX, p[1] - CY] as [number, number])
                  )}
                  fill={piece.color}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <text x="40" y="55" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748b">
                  {isUsed ? '✓ 已用' : piece.shapeName}
                </text>
              </g>
            );
          })}
        </g>

        {/* 完成提示 */}
        {flyCount >= 7 && (
          <g transform="translate(180, 340)">
            <rect x="0" y="0" width="360" height="44" rx="10" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2" />
            <text x="180" y="28" textAnchor="middle" fontSize="16" fontWeight="900" fill="#15803d">
              🎉 太棒了！7 块板全部拼好了！
            </text>
          </g>
        )}

        {/* 进度条 */}
        <g transform="translate(80, 320)">
          <rect x="0" y="0" width="260" height="10" rx="5" fill="#e2e8f0" />
          <rect x="0" y="0" width={Math.round((flyCount / 7) * 260)} height="10" rx="5" fill="#3b82f6" style={{ transition: 'width 0.3s ease' }} />
        </g>
      </svg>
    );
  };

  /* ──────────── 主渲染 ──────────── */
  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>七巧板实验室：7 块板的千变万化</span>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7c3aed', background: '#ede9fe', padding: '3px 8px', borderRadius: 'var(--radius-full)', marginLeft: '8px' }}>
            一年级下册 · 七巧板
          </span>
        </div>
        <div className={styles.labControls}>
          {MODE_LABELS.map((label, idx) => (
            <button
              key={idx}
              className={`${styles.controlBtn} ${mode === idx ? styles.controlBtnActive : ''}`}
              onClick={() => handleModeSwitch(idx)}
              style={{ fontSize: '0.8rem' }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 核心 SVG 画布 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '420px', padding: '16px' }}>
        {mode === 0 ? renderExploreMode() : renderPuzzleMode()}
      </div>

      {/* 底部控制面板 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {mode === 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
                💡 知识点：七巧板由一个正方形分割成 7 块板组成，包含三角形、正方形和平行四边形。
              </span>
            </div>
          )}

          {mode === 1 && (
            <>
              {/* 拼图造型切换 */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
                  🧩 切换拼图造型：
                </span>
                {PUZZLES.map((p, idx) => (
                  <button
                    key={p.key}
                    className={`${styles.controlBtn} ${puzzleIdx === idx ? styles.controlBtnActive : ''}`}
                    onClick={() => handlePuzzleSwitch(idx)}
                    style={{ fontSize: '0.78rem' }}
                  >
                    {p.emoji} {p.label}
                  </button>
                ))}
              </div>

              {/* 飞入滑块 + 播放控制 */}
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
                    <span>{isPlaying ? '暂停' : flyCount >= 7 ? '重新播放' : '一键飞入拼合'}</span>
                  </button>

                  <button
                    className="btn btn-secondary"
                    onClick={() => { setIsPlaying(false); setFlyCount(0); }}
                    style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                    title="重置"
                  >
                    <RotateCcw size={14} />
                    <span>重置</span>
                  </button>
                </div>

                {/* 滑块 */}
                <div className={styles.sliderGroup} style={{ flex: '1 1 200px', maxWidth: '300px' }}>
                  <label className={styles.sliderLabel}>
                    逐步拼入（{flyCount} / 7 块）
                  </label>
                  <input
                    className={styles.sliderInput}
                    type="range"
                    min={0}
                    max={7}
                    step={1}
                    value={flyCount}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      setIsPlaying(false);
                      setFlyCount(Number(e.target.value));
                    }}
                  />
                  <span className={styles.sliderValue}>{flyCount}</span>
                </div>
              </div>
            </>
          )}

          {/* 模式提示 */}
          {mode === 0 && (
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {PIECES.map((p, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.72rem',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-full)',
                    background: selectedId === idx ? p.color : '#f1f5f9',
                    color: selectedId === idx ? '#ffffff' : '#64748b',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                  onClick={() => setSelectedId(selectedId === idx ? null : idx)}
                >
                  {idx + 1}. {p.shapeName}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}