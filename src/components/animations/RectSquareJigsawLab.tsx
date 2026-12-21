'use client';

import React, { useState } from 'react';
import { Sparkles, Info } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type LayoutMode = 'line' | 'square' | 'lshape' | 'separate';

interface LayoutConfig {
  label: string;
  emoji: string;
  positions: [number, number][];
  hiddenEdges: number;
  perimeter: number;
}

const CELL = 48;
const OX = 74;
const OY = 26;

const LAYOUTS: Record<LayoutMode, LayoutConfig> = {
  line: {
    label: '一字长条', emoji: '➖',
    positions: [[0, 0], [1, 0], [2, 0], [3, 0]],
    hiddenEdges: 6, perimeter: 10,
  },
  square: {
    label: '田字正方形', emoji: '🟧',
    positions: [[0, 0], [1, 0], [0, 1], [1, 1]],
    hiddenEdges: 8, perimeter: 8,
  },
  lshape: {
    label: 'L字形', emoji: '🔲',
    positions: [[0, 0], [0, 1], [1, 1], [2, 1]],
    hiddenEdges: 6, perimeter: 10,
  },
  separate: {
    label: '分开摆放', emoji: '⬜',
    positions: [[0, 0], [3, 0], [0, 3], [3, 3]],
    hiddenEdges: 0, perimeter: 16,
  },
};

const MODES: LayoutMode[] = ['line', 'square', 'lshape', 'separate'];

function getPerimeterEdges(positions: [number, number][]): { x1: number; y1: number; x2: number; y2: number }[] {
  const set = new Set(positions.map(([x, y]) => `${x},${y}`));
  const edges: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (const [gx, gy] of positions) {
    const px = gx * CELL + OX, py = gy * CELL + OY;
    if (!set.has(`${gx},${gy - 1}`)) edges.push({ x1: px, y1: py, x2: px + CELL, y2: py });
    if (!set.has(`${gx},${gy + 1}`)) edges.push({ x1: px, y1: py + CELL, x2: px + CELL, y2: py + CELL });
    if (!set.has(`${gx - 1},${gy}`)) edges.push({ x1: px, y1: py, x2: px, y2: py + CELL });
    if (!set.has(`${gx + 1},${gy}`)) edges.push({ x1: px + CELL, y1: py, x2: px + CELL, y2: py + CELL });
  }
  return edges;
}

function getHiddenEdges(positions: [number, number][]): { x1: number; y1: number; x2: number; y2: number }[] {
  const set = new Set(positions.map(([x, y]) => `${x},${y}`));
  const edges: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (const [gx, gy] of positions) {
    const px = gx * CELL + OX, py = gy * CELL + OY;
    if (set.has(`${gx + 1},${gy}`)) edges.push({ x1: px + CELL, y1: py, x2: px + CELL, y2: py + CELL });
    if (set.has(`${gx},${gy + 1}`)) edges.push({ x1: px, y1: py + CELL, x2: px + CELL, y2: py + CELL });
  }
  return edges;
}

export default function RectSquareJigsawLab() {
  const [mode, setMode] = useState<LayoutMode>('square');
  const cfg = LAYOUTS[mode];
  const perimEdges = getPerimeterEdges(cfg.positions);
  const hiddenEdges = getHiddenEdges(cfg.positions);

  return (
    <div className={styles.labContainer} style={{ maxWidth: 520, margin: '0 auto', padding: 16 }}>
      {/* 标题栏 */}
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={20} color="#7c3aed" />
        <span style={{ fontWeight: 700, fontSize: 17, color: '#4c1d95' }}>🧩 拼图周长实验室</span>
      </div>

      {/* 模式切换按钮 */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
        {MODES.map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            style={{
              padding: '8px 14px', borderRadius: 10, border: 'none', cursor: 'pointer',
              fontWeight: 600, fontSize: 14, transition: 'all .2s',
              background: mode === m ? '#7c3aed' : '#f3e8ff',
              color: mode === m ? '#fff' : '#6d28d9',
              boxShadow: mode === m ? '0 2px 8px rgba(124,58,237,.3)' : 'none',
            }}
          >
            {LAYOUTS[m].emoji} {LAYOUTS[m].label}
          </button>
        ))}
      </div>

      {/* SVG 画布 */}
      <svg
        viewBox="0 0 340 280"
        width="100%"
        style={{ maxHeight: 300, background: '#faf5ff', borderRadius: 12, border: '2px solid #e9d5ff' }}
      >
        {/* 网格背景 */}
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={`gv${i}`} x1={OX + i * CELL} y1={OY} x2={OX + i * CELL} y2={OY + 4 * CELL} stroke="#e9d5ff" strokeWidth={1} />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={`gh${i}`} x1={OX} y1={OY + i * CELL} x2={OX + 4 * CELL} y2={OY + i * CELL} stroke="#e9d5ff" strokeWidth={1} />
        ))}

        {/* 小正方形填充 */}
        {cfg.positions.map(([gx, gy], i) => (
          <rect
            key={`sq${i}`}
            x={gx * CELL + OX} y={gy * CELL + OY}
            width={CELL} height={CELL}
            fill="#c4b5fd" stroke="#7c3aed" strokeWidth={1.5} rx={2}
          />
        ))}

        {/* 格子编号 */}
        {cfg.positions.map(([gx, gy], i) => (
          <text
            key={`lbl${i}`}
            x={gx * CELL + OX + CELL / 2} y={gy * CELL + OY + CELL / 2 + 6}
            textAnchor="middle" fontSize={16} fontWeight={700} fill="#4c1d95"
          >
            {i + 1}
          </text>
        ))}

        {/* 隐藏边（橙色虚线） */}
        {hiddenEdges.map((e, i) => (
          <line
            key={`he${i}`}
            x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2}
            stroke="#f97316" strokeWidth={3} strokeDasharray="6 4" strokeLinecap="round"
          />
        ))}

        {/* 外围周长边（红色粗线） */}
        {perimEdges.map((e, i) => (
          <line
            key={`pe${i}`}
            x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2}
            stroke="#ef4444" strokeWidth={3.5} strokeLinecap="round"
          />
        ))}

        {/* 图例 */}
        <line x1={74} y1={248} x2={104} y2={248} stroke="#ef4444" strokeWidth={3.5} />
        <text x={110} y={253} fontSize={12} fill="#b91c1c">外围周长边</text>
        <line x1={190} y1={248} x2={220} y2={248} stroke="#f97316" strokeWidth={3} strokeDasharray="5 3" />
        <text x={226} y={253} fontSize={12} fill="#c2410c">藏起来的重合边</text>
      </svg>

      {/* 底部数据卡片 */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 14,
      }}>
        <div style={cardStyle('#dbeafe', '#1e40af')}>
          <div style={{ fontSize: 12, marginBottom: 2 }}>📐 面积</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>4 格</div>
        </div>
        <div style={cardStyle('#fee2e2', '#991b1b')}>
          <div style={{ fontSize: 12, marginBottom: 2 }}>📏 周长</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>{cfg.perimeter} 段</div>
        </div>
        <div style={cardStyle('#ffedd5', '#9a3412')}>
          <div style={{ fontSize: 12, marginBottom: 2 }}>🙈 隐藏边</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>{cfg.hiddenEdges} 段</div>
        </div>
      </div>

      {/* 结论提示 */}
      <div style={{
        marginTop: 14, padding: '12px 16px', borderRadius: 10,
        background: '#fefce8', border: '1.5px solid #fde047',
        display: 'flex', alignItems: 'flex-start', gap: 8,
      }}>
        <Info size={18} color="#a16207" style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 14, color: '#854d0e', lineHeight: 1.6 }}>
          <strong>发现了吗？</strong>面积都是 4 格，但周长不同！
          {mode === 'square' && '田字拼法最紧凑，重合边最多（8段），所以周长最短（8段）。'}
          {mode === 'line' && '一字长条有 6 段重合边，周长 = 10 段。'}
          {mode === 'lshape' && 'L字形也有 6 段重合边，周长 = 10 段。'}
          {mode === 'separate' && '分开摆放没有重合边，总周长最大（16段）！'}
          <br />👉 <strong>拼在一起越紧凑，重合边越多，周长越短！</strong>
        </div>
      </div>
    </div>
  );
}

function cardStyle(bg: string, color: string): React.CSSProperties {
  return {
    background: bg, color, borderRadius: 10, padding: '10px 8px',
    textAlign: 'center' as const, fontWeight: 600,
  };
}