'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw } from 'lucide-react';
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
  scale: number;
  offsetX: number;
  offsetY: number;
  pieces: [number, number][][];
}

/* ──────────── 标准七巧板（边长 S = 200，原点 (0, 0)） ──────────── */

const S = 200;

const PIECES: PieceDef[] = [
  {
    id: 0, name: '大三角形 A', shapeName: '大三角形',
    desc: '两条直角边相等，面积占整个大正方形的 1/4！',
    color: '#EF4444', hoverColor: '#FCA5A5',
    points: [[0, 0], [100, 100], [0, 200]],
  },
  {
    id: 1, name: '大三角形 B', shapeName: '大三角形',
    desc: '和大三角形 A 完全一样，两块直角边贴在一起就能拼出更大的三角形或正方形！',
    color: '#F97316', hoverColor: '#FDBA74',
    points: [[0, 0], [200, 0], [100, 100]],
  },
  {
    id: 2, name: '中三角形', shapeName: '中三角形',
    desc: '直角边长 100（大正方形边长的一半），面积是整个正方形的 1/8！',
    color: '#3B82F6', hoverColor: '#93C5FD',
    points: [[200, 100], [200, 200], [100, 200]],
  },
  {
    id: 3, name: '小三角形 A', shapeName: '小三角形',
    desc: '最小的三角形之一，面积是大三角形的 1/4、整个正方形的 1/16！',
    color: '#22C55E', hoverColor: '#86EFAC',
    points: [[100, 100], [150, 150], [50, 150]],
  },
  {
    id: 4, name: '小三角形 B', shapeName: '小三角形',
    desc: '和小三角形 A 完全一样，两块小三角形就能拼成中间那个黄色正方形！',
    color: '#8B5CF6', hoverColor: '#C4B5FD',
    points: [[200, 0], [200, 100], [150, 50]],
  },
  {
    id: 5, name: '正方形', shapeName: '正方形',
    desc: '四条边一样长，四个角都是直角！斜着放也能严丝合缝卡进对角线里。',
    color: '#EAB308', hoverColor: '#FDE047',
    points: [[100, 100], [150, 50], [200, 100], [150, 150]],
  },
  {
    id: 6, name: '平行四边形', shapeName: '平行四边形',
    desc: '对边平行且相等，像被推歪的正方形！七巧板里唯一可以通过翻面变换方向的板块。',
    color: '#EC4899', hoverColor: '#F9A8D4',
    points: [[0, 200], [50, 150], [150, 150], [100, 200]],
  },
];

// 辅助变换函数：确保所有拼图造型由标准 7 块刚体变换得出，100% 严丝合缝
const rotCCW90AndShift = (pts: [number, number][]): [number, number][] =>
  pts.map(([x, y]) => [400 - y, x]);

// 4 个数学严格验证零缝隙、零重叠的拼图目标
const PUZZLES: PuzzleTarget[] = [
  {
    key: 'square',
    label: '正方形原图',
    emoji: '⬜',
    scale: 1,
    offsetX: 90,
    offsetY: 55,
    pieces: PIECES.map((p) => p.points),
  },
  {
    key: 'triangle',
    label: '大三角形',
    emoji: '🔺',
    scale: 0.72,
    offsetX: 46,
    offsetY: 85,
    // 左半边两块大三角拼接为 (200,0)-(0,200)-(200,200)，右半边 5 块刚体逆时针旋转 90° 到 (200,0)-(400,200)-(200,200)
    pieces: [
      [[200, 0], [100, 100], [200, 200]],
      [[100, 100], [0, 200], [200, 200]],
      rotCCW90AndShift(PIECES[2].points),
      rotCCW90AndShift(PIECES[3].points),
      rotCCW90AndShift(PIECES[4].points),
      rotCCW90AndShift(PIECES[5].points),
      rotCCW90AndShift(PIECES[6].points),
    ],
  },
  {
    key: 'parallelogram',
    label: '大平行四边形',
    emoji: '▱',
    scale: 0.72,
    offsetX: 46,
    offsetY: 85,
    // 左半边两块大三角拼成 (200,0)-(200,200)-(0,200)，右半边 5 块整体右移 200 与逆时针旋转180°？
    // 直接把原正方形右半边 (200,0)-(200,200)-(0,200) 右移 200 得到 (400,0)-(400,200)-(200,200)，不行；
    // 正确：把原左半边两块大三角拼成 (200,0)-(200,200)-(0,200)，右半边 5 块绕 (200,100) 旋转 180° 变成 (200,0)-(400,0)-(200,200)！
    pieces: [
      [[200, 0], [100, 100], [200, 200]],
      [[100, 100], [0, 200], [200, 200]],
      PIECES[2].points.map(([x, y]) => [400 - x, 200 - y] as [number, number]),
      PIECES[3].points.map(([x, y]) => [400 - x, 200 - y] as [number, number]),
      PIECES[4].points.map(([x, y]) => [400 - x, 200 - y] as [number, number]),
      PIECES[5].points.map(([x, y]) => [400 - x, 200 - y] as [number, number]),
      PIECES[6].points.map(([x, y]) => [400 - x, 200 - y] as [number, number]),
    ],
  },
  {
    key: 'boat',
    label: '风帆小船',
    emoji: '⛵',
    scale: 0.85,
    offsetX: 60,
    offsetY: 25,
    // 5 块无缝拼成对称平底船身 (x=20..320, y=180..280)；上方左主帆(大三角A) + 右副帆(中三角)
    pieces: [
      [[168, 34], [168, 175.42], [26.58, 175.42]], // 0: 大三角 A (左主帆)
      [[70, 180], [270, 180], [170, 280]], // 1: 大三角 B (船身核心)
      [[174, 75.42], [274, 175.42], [174, 175.42]], // 2: 中三角 (右副帆)
      [[20, 230], [70, 180], [120, 230]], // 3: 小三角 A (左船头)
      [[220, 230], [270, 280], [170, 280]], // 4: 小三角 B (右船底)
      [[270, 180], [320, 230], [270, 280], [220, 230]], // 5: 正方形 (右船尾)
      [[20, 230], [120, 230], [170, 280], [70, 280]], // 6: 平行四边形 (左船底)
    ],
  },
];

const MODE_LABELS = ['7 块板大点名', '创意拼图演示'] as const;

/* ──────────── 工具函数 ──────────── */

function ptsStr(pts: [number, number][]): string {
  return pts.map((p) => p.map((v) => Math.round(v * 100) / 100).join(',')).join(' ');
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
        timer = setTimeout(() => setFlyCount((p) => p + 1), 550);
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
    setIsPlaying(true);
  }, []);

  const handlePlay = useCallback(() => {
    if (flyCount >= 7) {
      setFlyCount(0);
    }
    setIsPlaying((p) => !p);
  }, [flyCount]);

  const currentPuzzle = PUZZLES[puzzleIdx];
  const activePiece = hoveredId !== null ? PIECES[hoveredId] : selectedId !== null ? PIECES[selectedId] : null;

  /* ──────────── 渲染：七巧板大点名模式 ──────────── */
  const renderExploreMode = () => (
    <svg viewBox="0 0 720 380" width="100%" height="380" style={{ maxWidth: '720px' }}>
      <defs>
        <pattern id="tgGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
        </pattern>
        <filter id="tgShadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.1" />
        </filter>
      </defs>
      <rect x="0" y="0" width="720" height="380" fill="url(#tgGrid)" rx="12" />

      {/* 标题 */}
      <text x="360" y="24" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">
        标准七巧板（正方形边长 {S}px）— 悬停或点击任意板块查看介绍
      </text>

      {/* 七巧板正方形（精确放在 (75, 45) 处） */}
      <g transform="translate(75, 45)">
        <rect x="0" y="0" width={S} height={S} fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" rx="2" />

        {PIECES.map((piece) => {
          const isActive = hoveredId === piece.id || selectedId === piece.id;
          const [cx, cy] = centroid(piece.points);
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
              <text
                x={cx}
                y={cy + 4}
                textAnchor="middle"
                fontSize={isActive ? '11' : '10'}
                fontWeight="900"
                fill={isActive ? '#0f172a' : '#ffffff'}
                style={{ pointerEvents: 'none' }}
              >
                {piece.id + 1}
              </text>
            </g>
          );
        })}
      </g>

      {/* 右侧信息卡片 */}
      {activePiece ? (
        <g transform="translate(340, 55)">
          <rect x="0" y="0" width="340" height="175" rx="12" fill="#ffffff" stroke={activePiece.color} strokeWidth="2.5" filter="url(#tgShadow)" />
          <rect x="16" y="16" width="48" height="48" rx="8" fill={activePiece.color} />
          <text x="40" y="47" textAnchor="middle" fontSize="20" fontWeight="900" fill="#ffffff">
            {activePiece.id + 1}
          </text>
          <text x="80" y="37" fontSize="18" fontWeight="900" fill="#0f172a">
            {activePiece.name}
          </text>
          <text x="80" y="57" fontSize="12" fontWeight="700" fill={activePiece.color}>
            形状：{activePiece.shapeName}
          </text>
          <foreignObject x="16" y="78" width="308" height="82">
            <div style={{ fontSize: '13.5px', lineHeight: '1.6', color: '#334155', fontWeight: 500 }}>
              {activePiece.desc}
            </div>
          </foreignObject>
        </g>
      ) : (
        <g transform="translate(340, 65)">
          <rect x="0" y="0" width="340" height="145" rx="12" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="170" y="52" textAnchor="middle" fontSize="34">👆</text>
          <text x="170" y="88" textAnchor="middle" fontSize="14" fontWeight="700" fill="#475569">
            把鼠标移到左边的板块上
          </text>
          <text x="170" y="112" textAnchor="middle" fontSize="12.5" fontWeight="500" fill="#64748b">
            或点击板块查看它的几何特征卡片
          </text>
        </g>
      )}

      {/* 底部统计 */}
      <g transform="translate(60, 272)">
        <rect x="0" y="0" width="600" height="90" rx="10" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="300" y="24" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#0f172a">
          七巧板家族成员一览（点击下方标签也可选中）
        </text>
        {PIECES.map((p, i) => (
          <g
            key={p.id}
            transform={`translate(${24 + i * 82}, 36)`}
            style={{ cursor: 'pointer' }}
            onClick={() => setSelectedId(selectedId === p.id ? null : p.id)}
          >
            <rect x="0" y="0" width="64" height="22" rx="6" fill={selectedId === p.id ? p.color : '#ffffff'} stroke={p.color} strokeWidth="1.5" />
            <text x="32" y="15" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={selectedId === p.id ? '#ffffff' : '#334155'}>
              {p.id + 1}.{p.shapeName}
            </text>
          </g>
        ))}
        <text x="300" y="78" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">
          共 7 块板：2 块大三角形 + 1 块中三角形 + 2 块小三角形 + 1 块正方形 + 1 块平行四边形
        </text>
      </g>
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
        <text x="360" y="24" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">
          {currentPuzzle.emoji} {currentPuzzle.label} — 已拼入 {flyCount} / 7 块
        </text>

        {/* 左侧拼图主舞台（目标虚影 + 逐块飞入，坐标严格对应） */}
        <g transform={`translate(${currentPuzzle.offsetX}, ${currentPuzzle.offsetY}) scale(${currentPuzzle.scale})`}>
          {/* 目标轮廓底影 */}
          {targetPieces.map((pts, i) => (
            <polygon
              key={`ghost-${i}`}
              points={ptsStr(pts)}
              fill="#e2e8f0"
              fillOpacity="0.45"
              stroke="#94a3b8"
              strokeWidth={1.5 / currentPuzzle.scale}
              strokeDasharray="5 4"
            />
          ))}

          {/* 已拼入的板块 */}
          {targetPieces.map((pts, i) => {
            if (i >= flyCount) return null;
            const piece = PIECES[i];
            const [cx, cy] = centroid(pts);
            return (
              <g key={`placed-${i}`}>
                <polygon
                  points={ptsStr(pts)}
                  fill={piece.color}
                  stroke="#ffffff"
                  strokeWidth={2 / currentPuzzle.scale}
                  strokeLinejoin="round"
                />
                <text
                  x={cx}
                  y={cy + 4 / currentPuzzle.scale}
                  textAnchor="middle"
                  fontSize={12 / currentPuzzle.scale}
                  fontWeight="900"
                  fill="#ffffff"
                  style={{ pointerEvents: 'none' }}
                >
                  {i + 1}
                </text>
              </g>
            );
          })}
        </g>

        {/* 右侧：标准 7 块板原料对照盘 */}
        <g transform="translate(430, 50)">
          <rect x="0" y="0" width="265" height="270" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
          <text x="132" y="24" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#334155">
            原装 7 块七巧板（形状大小全等）
          </text>
          <g transform="translate(42, 42) scale(0.9)">
            <rect x="0" y="0" width={S} height={S} fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            {PIECES.map((piece, i) => {
              const isUsed = i < flyCount;
              const [cx, cy] = centroid(piece.points);
              return (
                <g key={`side-${i}`} opacity={isUsed ? 0.25 : 1} style={{ transition: 'opacity 0.25s ease' }}>
                  <polygon
                    points={ptsStr(piece.points)}
                    fill={piece.color}
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="900" fill="#ffffff">
                    {i + 1}
                  </text>
                </g>
              );
            })}
          </g>
          <text x="132" y="250" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">
            {flyCount < 7 ? `正在使用第 ${flyCount + 1} 块：${PIECES[flyCount].name}` : '✓ 全部 7 块已严丝合缝拼入左侧造型'}
          </text>
        </g>

        {/* 进度条 */}
        <g transform="translate(75, 332)">
          <rect x="0" y="0" width="260" height="10" rx="5" fill="#e2e8f0" />
          <rect x="0" y="0" width={Math.round((flyCount / 7) * 260)} height="10" rx="5" fill="#3b82f6" style={{ transition: 'width 0.3s ease' }} />
          <text x="272" y="9" fontSize="11" fontWeight="700" fill="#475569">
            {flyCount} / 7
          </text>
        </g>

        {/* 完成提示 */}
        {flyCount >= 7 && (
          <g transform="translate(75, 352)">
            <rect x="0" y="0" width="320" height="34" rx="8" fill="#ecfdf5" stroke="#22c55e" strokeWidth="1.5" />
            <text x="160" y="22" textAnchor="middle" fontSize="13" fontWeight="800" fill="#15803d">
              🎉 7 块板面积大小完全不变，零缝隙拼成{currentPuzzle.label}！
            </text>
          </g>
        )}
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
                💡 知识点：七巧板由一个正方形分割成 7 块板组成，包含 5 个三角形、1 个正方形和 1 个平行四边形。
              </span>
            </div>
          )}

          {mode === 1 && (
            <>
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
                    <span>{isPlaying ? '暂停' : flyCount >= 7 ? '重新播放' : '一键拼入演示'}</span>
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
        </div>
      </div>
    </div>
  );
}
