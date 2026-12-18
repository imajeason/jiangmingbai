'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, RotateCcw, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type ShapeType = 'circle' | 'triangle' | 'square';
type ColorType = 'red' | 'blue' | 'yellow';
type ViewMode = 'scatter' | 'byShape' | 'byColor';

interface Card {
  id: number;
  shape: ShapeType;
  color: ColorType;
}

const COLOR_HEX: Record<ColorType, string> = { red: '#E53935', blue: '#1E88E5', yellow: '#FDD835' };
const COLOR_CN: Record<ColorType, string> = { red: '红色', blue: '蓝色', yellow: '黄色' };
const SHAPE_CN: Record<ShapeType, string> = { circle: '圆形', triangle: '三角形', square: '正方形' };

function makeCards(): Card[] {
  const combos: [ShapeType, ColorType][] = [
    ['circle','red'],['circle','blue'],['circle','yellow'],
    ['triangle','red'],['triangle','blue'],['triangle','yellow'],
    ['square','red'],['square','blue'],['square','yellow'],
    ['circle','red'],['circle','red'],['circle','blue'],
  ];
  return combos.map(([shape, color], i) => ({ id: i + 1, shape, color }));
}

const SCATTER_POS = [
  { x: 50, y: 42 }, { x: 175, y: 38 }, { x: 300, y: 48 },
  { x: 62, y: 132 }, { x: 192, y: 128 }, { x: 318, y: 138 },
  { x: 45, y: 222 }, { x: 170, y: 218 }, { x: 296, y: 228 },
  { x: 58, y: 312 }, { x: 185, y: 308 }, { x: 310, y: 318 },
];

function ShapeIcon({ shape, color, cx, cy, r = 16 }: { shape: ShapeType; color: ColorType; cx: number; cy: number; r?: number }) {
  const fill = COLOR_HEX[color];
  if (shape === 'circle') return <circle cx={cx} cy={cy} r={r} fill={fill} stroke="#333" strokeWidth="1.5" />;
  if (shape === 'square') return <rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} rx={3} fill={fill} stroke="#333" strokeWidth="1.5" />;
  const s = r + 4;
  return <polygon points={`${cx},${cy - s} ${cx - s},${cy + s * 0.7} ${cx + s},${cy + s * 0.7}`} fill={fill} stroke="#333" strokeWidth="1.5" />;
}

function ShapeLabel({ shape, cx, cy }: { shape: ShapeType; cx: number; cy: number }) {
  const label = shape === 'circle' ? '○' : shape === 'triangle' ? '△' : '□';
  return <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central" fontSize="20" fill="#333">{label}</text>;
}

export default function ClassificationSortingLab() {
  const [view, setView] = useState<ViewMode>('scatter');
  const [cards] = useState<Card[]>(makeCards);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    setAnimating(true);
    const t = setTimeout(() => setAnimating(false), 500);
    return () => clearTimeout(t);
  }, [view]);

  const shapeCount: Record<ShapeType, number> = { circle: 0, triangle: 0, square: 0 };
  const colorCount: Record<ColorType, number> = { red: 0, blue: 0, yellow: 0 };
  cards.forEach(c => { shapeCount[c.shape]++; colorCount[c.color]++; });

  const renderScatter = () => (
    <g>
      <text x={200} y={28} textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">🎯 乱序原始堆</text>
      {cards.map((card, i) => {
        const pos = SCATTER_POS[i];
        return (
          <g key={card.id}>
            <rect x={pos.x - 28} y={pos.y - 28} width={56} height={56} rx={10} fill="#fff" stroke="#ccc" strokeWidth="1.5" filter="url(#shadow)" />
            <ShapeIcon shape={card.shape} color={card.color} cx={pos.x} cy={pos.y} r={18} />
          </g>
        );
      })}
    </g>
  );

  const renderByShape = () => {
    const shapes: ShapeType[] = ['circle', 'triangle', 'square'];
    const colX = [90, 230, 370];
    return (
      <g>
        <text x={280} y={24} textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">📊 按形状分类 — 象形统计图</text>
        {shapes.map((shape, ci) => {
          const cx = colX[ci];
          const matching = cards.filter(c => c.shape === shape);
          return (
            <g key={shape}>
              <rect x={cx - 50} y={36} width={100} height={306} rx={8} fill="#f5f7fa" stroke="#ddd" strokeWidth="1" />
              <ShapeLabel shape={shape} cx={cx} cy={52} />
              <text x={cx} y={74} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#555">{SHAPE_CN[shape]}</text>
              {matching.map((card, ri) => (
                <g key={card.id}>
                  <ShapeIcon shape={card.shape} color={card.color} cx={cx} cy={98 + ri * 40} r={14} />
                </g>
              ))}
              <text x={cx} y={358} textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">{matching.length} 个</text>
            </g>
          );
        })}
        {/* Right side stats table */}
        <g>
          <rect x={460} y={50} width={240} height={180} rx={10} fill="#fff" stroke="#4CAF50" strokeWidth="2" />
          <text x={580} y={78} textAnchor="middle" fontSize="15" fontWeight="bold" fill="#333">按形状统计表</text>
          <line x1={475} y1={90} x2={685} y2={90} stroke="#ddd" strokeWidth="1" />
          {shapes.map((shape, i) => (
            <g key={shape}>
              <ShapeLabel shape={shape} cx={500} cy={115 + i * 35} />
              <text x={540} y={120 + i * 35} textAnchor="start" fontSize="14" fill="#333">{SHAPE_CN[shape]}</text>
              <text x={670} y={120 + i * 35} textAnchor="end" fontSize="16" fontWeight="bold" fill="#E53935">{shapeCount[shape]} 个</text>
            </g>
          ))}
          <line x1={475} y1={200} x2={685} y2={200} stroke="#ddd" strokeWidth="1" />
          <text x={540} y={220} textAnchor="start" fontSize="14" fontWeight="bold" fill="#333">合计</text>
          <text x={670} y={220} textAnchor="end" fontSize="18" fontWeight="bold" fill="#E53935">= 12</text>
        </g>
      </g>
    );
  };

  const renderByColor = () => {
    const colors: ColorType[] = ['red', 'blue', 'yellow'];
    const colX = [90, 230, 370];
    return (
      <g>
        <text x={280} y={24} textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">🎨 按颜色分类 — 象形统计图</text>
        {colors.map((color, ci) => {
          const cx = colX[ci];
          const matching = cards.filter(c => c.color === color);
          return (
            <g key={color}>
              <rect x={cx - 50} y={36} width={100} height={306} rx={8} fill="#f5f7fa" stroke="#ddd" strokeWidth="1" />
              <circle cx={cx} cy={48} r={10} fill={COLOR_HEX[color]} stroke="#333" strokeWidth="1.5" />
              <text x={cx} y={74} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#555">{COLOR_CN[color]}</text>
              {matching.map((card, ri) => (
                <g key={card.id}>
                  <ShapeIcon shape={card.shape} color={card.color} cx={cx} cy={98 + ri * 40} r={14} />
                </g>
              ))}
              <text x={cx} y={358} textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">{matching.length} 个</text>
            </g>
          );
        })}
        {/* Right side stats table */}
        <g>
          <rect x={460} y={50} width={240} height={180} rx={10} fill="#fff" stroke="#FF9800" strokeWidth="2" />
          <text x={580} y={78} textAnchor="middle" fontSize="15" fontWeight="bold" fill="#333">按颜色统计表</text>
          <line x1={475} y1={90} x2={685} y2={90} stroke="#ddd" strokeWidth="1" />
          {colors.map((color, i) => (
            <g key={color}>
              <circle cx={500} cy={112 + i * 35} r={8} fill={COLOR_HEX[color]} stroke="#333" strokeWidth="1" />
              <text x={540} y={120 + i * 35} textAnchor="start" fontSize="14" fill="#333">{COLOR_CN[color]}</text>
              <text x={670} y={120 + i * 35} textAnchor="end" fontSize="16" fontWeight="bold" fill="#E53935">{colorCount[color]} 个</text>
            </g>
          ))}
          <line x1={475} y1={200} x2={685} y2={200} stroke="#ddd" strokeWidth="1" />
          <text x={540} y={220} textAnchor="start" fontSize="14" fontWeight="bold" fill="#333">合计</text>
          <text x={670} y={220} textAnchor="end" fontSize="18" fontWeight="bold" fill="#E53935">= 12</text>
        </g>
      </g>
    );
  };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <span style={{ fontWeight: 'bold', fontSize: 16, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Sparkles size={20} color="#FF9800" />
          分类与整理 — 二年级上册
        </span>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#fafcff', borderRadius: 12, border: '2px solid #e0e0e0' }}>
          <defs>
            <filter id="shadow" x="-10%" y="-10%" width="130%" height="130%">
              <feDropShadow dx="1" dy="2" stdDeviation="2" floodOpacity="0.12" />
            </filter>
          </defs>

          {view === 'scatter' && renderScatter()}
          {view === 'byShape' && renderByShape()}
          {view === 'byColor' && renderByColor()}

          {/* Bottom comparison bar always visible */}
          <g>
            <rect x={15} y={370} width={690} height={42} rx={8} fill="#FFF8E1" stroke="#FFB300" strokeWidth="1.5" />
            <text x={360} y={387} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#E65100">
              {'按形状分: ○' + shapeCount.circle + '个 + △' + shapeCount.triangle + '个 + □' + shapeCount.square + '个 = 12'}
            </text>
            <text x={360} y={403} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#1565C0">
              {'按颜色分: 红' + colorCount.red + '个 + 蓝' + colorCount.blue + '个 + 黄' + colorCount.yellow + '个 = 12'}
            </text>
          </g>
        </svg>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10, justifyContent: 'center' }}>
          <button
            className={view === 'scatter' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setView('scatter')}
          >
            🎯 乱序原始堆
          </button>
          <button
            className={view === 'byShape' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setView('byShape')}
          >
            📐 按形状分类
          </button>
          <button
            className={view === 'byColor' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setView('byColor')}
          >
            🎨 按颜色分类
          </button>
          <button
            className={styles.controlBtn}
            onClick={() => { setView('scatter'); }}
          >
            <RotateCcw size={16} /> 重置
          </button>
        </div>

        {/* Comparison insight card */}
        <div style={{
          marginTop: 14, padding: '14px 18px', borderRadius: 12,
          background: 'linear-gradient(135deg, #E8F5E9 0%, #FFF3E0 100%)',
          border: '2px solid #66BB6A', textAlign: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
            <CheckCircle2 size={20} color="#4CAF50" />
            <span style={{ fontWeight: 'bold', fontSize: 15, color: '#2E7D32' }}>重要发现</span>
          </div>
          <p style={{ margin: 0, fontSize: 14, color: '#333', lineHeight: 1.8 }}>
            {'按形状分: ○' + shapeCount.circle + '个 + △' + shapeCount.triangle + '个 + □' + shapeCount.square + '个 = 12'}
          </p>
          <p style={{ margin: '4px 0', fontSize: 14, color: '#333', lineHeight: 1.8 }}>
            {'按颜色分: 红' + colorCount.red + '个 + 蓝' + colorCount.blue + '个 + 黄' + colorCount.yellow + '个 = 12'}
          </p>
          <p style={{ margin: '8px 0 0', fontSize: 15, fontWeight: 'bold', color: '#D84315' }}>
            💡 分类标准不同，结果不同，但总数永远不变！
          </p>
        </div>
      </div>
    </div>
  );
}