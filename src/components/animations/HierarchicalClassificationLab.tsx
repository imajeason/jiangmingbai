'use client';

import React, { useState } from 'react';
import styles from '@/styles/animations.module.css';

interface CardInfo {
  id: number;
  shape: 'circle' | 'triangle';
  color: 'red' | 'blue' | 'yellow';
}

const CARDS: CardInfo[] = [
  { id: 1, shape: 'circle', color: 'red' },
  { id: 2, shape: 'circle', color: 'red' },
  { id: 3, shape: 'circle', color: 'red' },
  { id: 4, shape: 'circle', color: 'blue' },
  { id: 5, shape: 'circle', color: 'blue' },
  { id: 6, shape: 'circle', color: 'yellow' },
  { id: 7, shape: 'triangle', color: 'red' },
  { id: 8, shape: 'triangle', color: 'red' },
  { id: 9, shape: 'triangle', color: 'blue' },
  { id: 10, shape: 'triangle', color: 'yellow' },
  { id: 11, shape: 'triangle', color: 'yellow' },
  { id: 12, shape: 'triangle', color: 'yellow' },
];

const COLOR_HEX: Record<string, string> = { red: '#E74C3C', blue: '#3498DB', yellow: '#F1C40F' };
const COLOR_CN: Record<string, string> = { red: '红色', blue: '蓝色', yellow: '黄色' };
const SHAPE_CN: Record<string, string> = { circle: '圆形', triangle: '三角形' };

function ShapeIcon({ shape, color, cx, cy, r }: { shape: string; color: string; cx: number; cy: number; r: number }) {
  const fill = COLOR_HEX[color];
  if (shape === 'circle') return <circle cx={cx} cy={cy} r={r} fill={fill} stroke="#555" strokeWidth="1.2" />;
  const h = r * 1.73;
  return <polygon points={`${cx},${cy - h * 0.6} ${cx - r},${cy + h * 0.4} ${cx + r},${cy + h * 0.4}`} fill={fill} stroke="#555" strokeWidth="1.2" />;
}

function MiniCards({ shape, color, count, cx, cy }: { shape: string; color: string; count: number; cx: number; cy: number }) {
  const gap = 14;
  const startX = cx - ((count - 1) * gap) / 2;
  return <>{Array.from({ length: count }, (_, i) => <ShapeIcon key={i} shape={shape} color={color} cx={startX + i * gap} cy={cy} r={5} />)}</>;
}

export default function HierarchicalClassificationLab() {
  const [path, setPath] = useState<'A' | 'B'>('A');

  const shapeGroups = ['circle', 'triangle'].map(s => ({
    key: s, label: SHAPE_CN[s], count: CARDS.filter(c => c.shape === s).length,
    children: (['red', 'blue', 'yellow'] as const).map(col => ({
      key: `${s}-${col}`, shape: s, color: col,
      label: `${COLOR_CN[col]}${SHAPE_CN[s]}`, count: CARDS.filter(c => c.shape === s && c.color === col).length,
    })),
  }));

  const colorGroups = ['red', 'blue', 'yellow'].map(col => ({
    key: col, label: COLOR_CN[col], count: CARDS.filter(c => c.color === col).length,
    children: (['circle', 'triangle'] as const).map(s => ({
      key: `${col}-${s}`, shape: s, color: col,
      label: `${COLOR_CN[col]}${SHAPE_CN[s]}`, count: CARDS.filter(c => c.color === col && c.shape === s).length,
    })),
  }));

  const groups = path === 'A' ? shapeGroups : colorGroups;
  const firstLabel = path === 'A' ? '按形状分' : '按颜色分';
  const secondLabel = path === 'A' ? '再按颜色分' : '再按形状分';
  const leafX = [115, 213, 311, 409, 507, 605];
  const groupX = path === 'A' ? [213, 507] : [164, 360, 556];
  const childrenPerGroup = path === 'A' ? 3 : 2;

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <span style={{ fontWeight: 700, fontSize: 18 }}>🔍 逐层分类实验室</span>
        <span style={{ fontSize: 13, color: '#666', marginLeft: 12 }}>二年级上册 · 分类与整理</span>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ display: 'block' }}>
          <rect x="0" y="0" width="720" height="420" fill="#F8FBFF" rx="12" />

          {/* ===== Title ===== */}
          <text x="360" y="24" textAnchor="middle" fontSize="15" fontWeight="bold" fill="#2C3E50">
            {'逐层分类：共 12 个图形卡片'}
          </text>

          {/* ===== Card Grid (3 rows × 4 cols) ===== */}
          {CARDS.map((card, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            const cx = 270 + col * 60;
            const cy = 52 + row * 30;
            return (
              <g key={card.id}>
                <rect x={cx - 22} y={cy - 13} width="44" height="26" rx="5" fill="#fff" stroke="#CBD5E1" strokeWidth="1" />
                <ShapeIcon shape={card.shape} color={card.color} cx={cx - 5} cy={cy} r={7} />
                <text x={cx + 13} y={cy + 4} textAnchor="middle" fontSize="9" fill="#64748B">{card.id}</text>
              </g>
            );
          })}

          {/* ===== Arrow from cards to root ===== */}
          <line x1="360" y1="132" x2="360" y2="150" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arrowGray)" />
          <defs>
            <marker id="arrowGray" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#94A3B8" />
            </marker>
          </defs>

          {/* ===== Root Node (Level 0) ===== */}
          <rect x="270" y="152" width="180" height="36" rx="10" fill="#6366F1" stroke="#4F46E5" strokeWidth="2" />
          <text x="360" y="175" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#fff">全部 12 个图形</text>

          {/* ===== Level-1 Branch Lines ===== */}
          {groups.map((g, i) => {
            const gx = groupX[i];
            return (
              <line key={`l1-${g.key}`} x1="360" y1="188" x2={gx} y2="215" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arrowGray)" />
            );
          })}

          {/* ===== Level-1 Nodes ===== */}
          {groups.map((g, i) => {
            const gx = groupX[i];
            const isShape = path === 'A';
            return (
              <g key={`n1-${g.key}`}>
                <rect x={gx - 70} y="218" width="140" height="46" rx="10" fill="#fff" stroke="#3B82F6" strokeWidth="2.5" />
                {isShape ? (
                  <ShapeIcon shape={g.key} color="red" cx={gx - 44} cy={237} r={9} />
                ) : (
                  <circle cx={gx - 44} cy={237} r={10} fill={COLOR_HEX[g.key]} stroke="#555" strokeWidth="1.2" />
                )}
                <text x={gx + 10} y={236} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#1E40AF">{g.label}</text>
                <text x={gx + 10} y={252} textAnchor="middle" fontSize="11" fill="#64748B">{g.count} 个</text>
              </g>
            );
          })}

          {/* ===== Level-2 Branch Lines ===== */}
          {groups.map((g, i) => {
            const gx = groupX[i];
            return g.children.map((child, j) => {
              const cx2 = leafX[i * childrenPerGroup + j];
              return <line key={`l2-${g.key}-${j}`} x1={gx} y1="264" x2={cx2} y2="298" stroke="#CBD5E1" strokeWidth="1.2" markerEnd="url(#arrowGray)" />;
            });
          })}

          {/* ===== Level-2 Nodes ===== */}
          {groups.map((g, i) => {
            return g.children.map((child, j) => {
              const cx2 = leafX[i * childrenPerGroup + j];
              return (
                <g key={`n2-${child.key}`}>
                  <rect x={cx2 - 44} y="300" width="88" height="72" rx="8" fill="#FFFDE7" stroke="#F59E0B" strokeWidth="2" />
                  <MiniCards shape={child.shape} color={child.color} count={child.count} cx={cx2} cy={318} />
                  <text x={cx2} y={342} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#92400E">{child.label}</text>
                  <text x={cx2} y={358} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#DC2626">{child.count} 个</text>
                </g>
              );
            });
          })}

          {/* ===== Labels for levels ===== */}
          <text x="30" y="175" fontSize="11" fill="#6366F1" fontWeight="bold">第 0 层</text>
          <text x="30" y="245" fontSize="11" fill="#3B82F6" fontWeight="bold">{firstLabel}</text>
          <text x="30" y="340" fontSize="11" fill="#F59E0B" fontWeight="bold">{secondLabel}</text>

          {/* ===== Conclusion Box ===== */}
          <rect x="80" y="382" width="560" height="32" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
          <text x="360" y="403" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#065F46">
            {'✅ 无论先按什么分，最底层都是 6 个小类，总数 = 12，完全一致！'}
          </text>
        </svg>

        {/* ===== Controls below SVG ===== */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '10px 0' }}>
          <button
            className={path === 'A' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setPath('A')}
          >
            {'路径 A：先按形状 → 再按颜色'}
          </button>
          <button
            className={path === 'B' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setPath('B')}
          >
            {'路径 B：先按颜色 → 再按形状'}
          </button>
        </div>
      </div>
    </div>
  );
}