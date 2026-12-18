'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

/* ── 类型定义 ── */
type Mode = 'stamp' | 'detective';

interface BlockDef {
  id: string;
  label: string;
  shapeLabel: string;
  edges: number;
  corners: number;
  edgeType: string;
  examples: string;
}

const BLOCKS: BlockDef[] = [
  { id: 'cuboid', label: '长方体', shapeLabel: '长方形', edges: 4, corners: 4, edgeType: '直边', examples: '课本封面、黑板面' },
  { id: 'cube', label: '正方体', shapeLabel: '正方形', edges: 4, corners: 4, edgeType: '直边', examples: '魔方一面、方手帕' },
  { id: 'cylinder', label: '圆柱', shapeLabel: '圆', edges: 1, corners: 0, edgeType: '曲边（弯的）', examples: '硬币面、光盘面' },
  { id: 'prism', label: '三棱柱', shapeLabel: '三角形', edges: 3, corners: 3, edgeType: '直边', examples: '红领巾、三明治' },
];

interface ShapeDef {
  id: string;
  label: string;
  color: string;
  strokeColor: string;
  edges: number;
  corners: number;
  edgeType: string;
  examples: string;
}

const SHAPES: ShapeDef[] = [
  { id: 'rect', label: '长方形', color: '#dbeafe', strokeColor: '#2563eb', edges: 4, corners: 4, edgeType: '直边，对边相等', examples: '课桌面、门板' },
  { id: 'square', label: '正方形', color: '#dcfce7', strokeColor: '#16a34a', edges: 4, corners: 4, edgeType: '直边，四边相等', examples: '魔方一面、棋盘格' },
  { id: 'para', label: '平行四边形', color: '#fef9c3', strokeColor: '#ca8a04', edges: 4, corners: 4, edgeType: '直边，对边相等', examples: '伸缩门格子、斜拉桥' },
  { id: 'tri', label: '三角形', color: '#fce7f3', strokeColor: '#db2777', edges: 3, corners: 3, edgeType: '直边', examples: '三角尺、三明治' },
  { id: 'circle', label: '圆', color: '#e0e7ff', strokeColor: '#4f46e5', edges: 1, corners: 0, edgeType: '曲边（弯的）', examples: '硬币、呼啦圈' },
];

const STAMP_STEPS = ['选择积木', '蘸印泥', '按在纸上', '观察印记'];

/* ── SVG 路径生成 ── */
function shapePath(id: string, cx: number, cy: number): string {
  switch (id) {
    case 'rect':
      return `M ${cx - 70} ${cy - 45} L ${cx + 70} ${cy - 45} L ${cx + 70} ${cy + 45} L ${cx - 70} ${cy + 45} Z`;
    case 'square':
      return `M ${cx - 55} ${cy - 55} L ${cx + 55} ${cy - 55} L ${cx + 55} ${cy + 55} L ${cx - 55} ${cy + 55} Z`;
    case 'para':
      return `M ${cx - 40} ${cy - 45} L ${cx + 80} ${cy - 45} L ${cx + 40} ${cy + 45} L ${cx - 80} ${cy + 45} Z`;
    case 'tri':
      return `M ${cx} ${cy - 60} L ${cx + 70} ${cy + 50} L ${cx - 70} ${cy + 50} Z`;
    default:
      return '';
  }
}

function shapeVertices(id: string, cx: number, cy: number): Array<{ x: number; y: number }> {
  switch (id) {
    case 'rect':
      return [
        { x: cx - 70, y: cy - 45 },
        { x: cx + 70, y: cy - 45 },
        { x: cx + 70, y: cy + 45 },
        { x: cx - 70, y: cy + 45 },
      ];
    case 'square':
      return [
        { x: cx - 55, y: cy - 55 },
        { x: cx + 55, y: cy - 55 },
        { x: cx + 55, y: cy + 55 },
        { x: cx - 55, y: cy + 55 },
      ];
    case 'para':
      return [
        { x: cx - 40, y: cy - 45 },
        { x: cx + 80, y: cy - 45 },
        { x: cx + 40, y: cy + 45 },
        { x: cx - 80, y: cy + 45 },
      ];
    case 'tri':
      return [
        { x: cx, y: cy - 60 },
        { x: cx + 70, y: cy + 50 },
        { x: cx - 70, y: cy + 50 },
      ];
    default:
      return [];
  }
}

/* ── 主组件 ── */
export default function Shapes2DLab() {
  const [mode, setMode] = useState<Mode>('stamp');

  /* 积木印章状态 */
  const [selectedBlock, setSelectedBlock] = useState<number>(0);
  const [stampStep, setStampStep] = useState<number>(-1); // -1=未开始
  const [isStampPlaying, setIsStampPlaying] = useState<boolean>(false);

  /* 侦探模式状态 */
  const [selectedShape, setSelectedShape] = useState<number>(0);
  const [rotation, setRotation] = useState<number>(0);
  const [showFeatures, setShowFeatures] = useState<boolean>(true);

  /* 自动播放印章动画 */
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isStampPlaying && mode === 'stamp') {
      if (stampStep < 3) {
        timer = setTimeout(() => setStampStep((p) => p + 1), 1200);
      } else {
        setIsStampPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isStampPlaying, stampStep, mode]);

  const handleNextStamp = useCallback(() => {
    setIsStampPlaying(false);
    setStampStep((p) => (p < 3 ? p + 1 : -1));
  }, []);

  const resetStamp = useCallback(() => {
    setIsStampPlaying(false);
    setStampStep(-1);
  }, []);

  const switchMode = useCallback((m: Mode) => {
    setMode(m);
    setIsStampPlaying(false);
    setStampStep(-1);
    setRotation(0);
    setShowFeatures(true);
  }, []);

  const currentBlock = BLOCKS[selectedBlock];
  const currentShape = SHAPES[selectedShape];

  /* ── 渲染：积木印章模式 ── */
  const renderStampMode = () => {
    const blockY = stampStep >= 1 ? (stampStep === 1 ? 60 : stampStep === 2 ? 140 : 140) : -30;
    const blockOpacity = stampStep >= 2 ? Math.max(0.15, 1 - (stampStep - 2) * 0.85) : 1;
    const showImprint = stampStep >= 3;

    return (
      <svg viewBox="0 0 720 400" width="100%" height="400" style={{ maxWidth: '720px' }}>
        <defs>
          <linearGradient id="s2dPaper" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f8fafc" />
          </linearGradient>
          <filter id="s2dShadow">
            <feDropShadow dx="2" dy="3" stdDeviation="3" floodOpacity="0.15" />
          </filter>
        </defs>

        {/* 白纸 */}
        <rect x="160" y="200" width="400" height="180" rx="6" fill="url(#s2dPaper)" stroke="#cbd5e1" strokeWidth="2" filter="url(#s2dShadow)" />
        <text x="360" y="225" textAnchor="middle" fontSize="13" fontWeight="700" fill="#94a3b8">
          白纸（把积木按在这里）
        </text>

        {/* 印泥盘 */}
        <ellipse cx="560" cy="320" rx="50" ry="18" fill="#fecaca" stroke="#ef4444" strokeWidth="2" />
        <text x="560" y="325" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">印泥</text>

        {/* 积木 */}
        <g transform={`translate(360, ${blockY})`} opacity={blockOpacity}>
          {renderBlock3D(currentBlock.id)}
        </g>

        {/* 蘸印泥提示 */}
        {stampStep === 1 && (
          <g>
            <path d="M 420 80 Q 500 120 540 290" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="6 4" />
            <text x="500" y="100" textAnchor="middle" fontSize="14" fontWeight="800" fill="#dc2626">
              蘸一蘸印泥！
            </text>
          </g>
        )}

        {/* 按压箭头 */}
        {stampStep === 2 && (
          <g>
            <line x1="360" y1="100" x2="360" y2="180" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#s2dArrowDown)" />
            <defs>
              <marker id="s2dArrowDown" markerWidth="10" markerHeight="10" refX="5" refY="8" orient="auto">
                <path d="M 0 0 L 5 8 L 10 0 Z" fill="#f59e0b" />
              </marker>
            </defs>
            <text x="360" y="90" textAnchor="middle" fontSize="14" fontWeight="800" fill="#b45309">
              用力按下去！
            </text>
          </g>
        )}

        {/* 纸上印记 */}
        {showImprint && (
          <g transform="translate(360, 310)">
            {renderImprint(currentBlock.id)}
            <text x="0" y="55" textAnchor="middle" fontSize="18" fontWeight="900" fill="#1e40af">
              {currentBlock.shapeLabel}
            </text>
          </g>
        )}

        {/* 结论提示 */}
        {showImprint && (
          <g transform="translate(360, 250)">
            <rect x="-180" y="-14" width="360" height="28" rx="14" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2" />
            <text x="0" y="5" textAnchor="middle" fontSize="14" fontWeight="800" fill="#15803d">
              面在体上！积木的一个面 = {currentBlock.shapeLabel}
            </text>
          </g>
        )}

        {/* 步骤提示 */}
        {stampStep < 0 && (
          <text x="360" y="170" textAnchor="middle" fontSize="15" fontWeight="700" fill="#64748b">
            点击下方「自动演示」或选择积木后按步骤操作
          </text>
        )}

        {/* 星星奖励 */}
        {showImprint && (
          <g transform="translate(620, 370)">
            <path d="M 0 -14 L 4 -4 L 15 -4 L 6 3 L 9 13 L 0 7 L -9 13 L -6 3 L -15 -4 L -4 -4 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
          </g>
        )}
      </svg>
    );
  };

  /* ── 渲染：侦探模式 ── */
  const renderDetectiveMode = () => {
    const cx = 360;
    const cy = 180;
    const path = currentShape.id === 'circle' ? '' : shapePath(currentShape.id, cx, cy);
    const verts = shapeVertices(currentShape.id, cx, cy);

    return (
      <svg viewBox="0 0 720 400" width="100%" height="400" style={{ maxWidth: '720px' }}>
        {/* 旋转的图形 */}
        <g transform={`rotate(${rotation}, ${cx}, ${cy})`}>
          {currentShape.id === 'circle' ? (
            <>
              <circle cx={cx} cy={cy} r="65" fill={currentShape.color} stroke={currentShape.strokeColor} strokeWidth="3" />
              {/* 圆心标记 */}
              <circle cx={cx} cy={cy} r="4" fill={currentShape.strokeColor} />
            </>
          ) : (
            <path d={path} fill={currentShape.color} stroke={currentShape.strokeColor} strokeWidth="3" strokeLinejoin="round" />
          )}

          {/* 特征标注 */}
          {showFeatures && currentShape.id !== 'circle' && (
            <>
              {/* 角标记（红点） */}
              {verts.map((v, i) => (
                <circle key={`corner-${i}`} cx={v.x} cy={v.y} r="7" fill="#ef4444" stroke="#fff" strokeWidth="2" />
              ))}
              {/* 边标记（蓝线加粗） */}
              {verts.map((v, i) => {
                const next = verts[(i + 1) % verts.length];
                return (
                  <line
                    key={`edge-${i}`}
                    x1={v.x}
                    y1={v.y}
                    x2={next.x}
                    y2={next.y}
                    stroke="#3b82f6"
                    strokeWidth="4"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                );
              })}
              {/* 对边相等虚线 */}
              {currentShape.id === 'rect' && (
                <>
                  <line x1={cx - 70} y1={cy - 55} x2={cx + 70} y2={cy - 55} stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 3" />
                  <text x={cx} y={cy - 60} textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">对边相等</text>
                </>
              )}
              {currentShape.id === 'square' && (
                <text x={cx} y={cy + 72} textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">四边都相等</text>
              )}
            </>
          )}

          {/* 圆的特征 */}
          {showFeatures && currentShape.id === 'circle' && (
            <>
              <line x1={cx} y1={cy} x2={cx + 65} y2={cy} stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5 3" />
              <text x={cx + 35} y={cy - 8} textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">半径</text>
            </>
          )}
        </g>

        {/* 图例 */}
        <g transform="translate(30, 20)">
          <rect x="0" y="0" width="160" height={showFeatures && currentShape.id !== 'circle' ? 80 : 50} rx="8" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
          <text x="10" y="20" fontSize="12" fontWeight="700" fill="#334155">图例说明：</text>
          {showFeatures && currentShape.id !== 'circle' && (
            <>
              <circle cx="20" cy="38" r="5" fill="#ef4444" />
              <text x="32" y="42" fontSize="11" fontWeight="600" fill="#64748b">红点 = 角（顶点）</text>
              <line x1="12" y1="58" x2="28" y2="58" stroke="#3b82f6" strokeWidth="3" />
              <text x="32" y="62" fontSize="11" fontWeight="600" fill="#64748b">蓝线 = 边</text>
            </>
          )}
          {showFeatures && currentShape.id === 'circle' && (
            <text x="10" y="42" fontSize="11" fontWeight="600" fill="#64748b">虚线 = 半径（处处相等）</text>
          )}
        </g>

        {/* 核心结论 */}
        <g transform="translate(360, 350)">
          <rect x="-220" y="-18" width="440" height="36" rx="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
          <text x="0" y="5" textAnchor="middle" fontSize="14" fontWeight="800" fill="#92400e">
            {`无论怎么转，${currentShape.label}的 ${currentShape.edges} 条${currentShape.edgeType}、${currentShape.corners} 个角都不会变！`}
          </text>
        </g>

        {/* 旋转角度显示 */}
        <g transform="translate(650, 30)">
          <rect x="-40" y="-12" width="80" height="24" rx="12" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="0" y="5" textAnchor="middle" fontSize="13" fontWeight="700" fill="#334155">
            {`${rotation}\u00B0`}
          </text>
        </g>
      </svg>
    );
  };

  /* ── 积木 3D 渲染辅助 ── */
  function renderBlock3D(id: string): React.ReactElement {
    switch (id) {
      case 'cuboid':
        return (
          <g>
            {/* 顶面 */}
            <polygon points="-50,-20 50,-20 60,-40 -40,-40" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="2" />
            {/* 正面 */}
            <rect x="-50" y="-20" width="100" height="60" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="2" rx="2" />
            {/* 右侧面 */}
            <polygon points="50,-20 60,-40 60,20 50,40" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="2" />
            <text x="0" y="10" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">长方体</text>
          </g>
        );
      case 'cube':
        return (
          <g>
            <polygon points="-40,-25 40,-25 50,-45 -30,-45" fill="#86efac" stroke="#15803d" strokeWidth="2" />
            <rect x="-40" y="-25" width="80" height="70" fill="#4ade80" stroke="#15803d" strokeWidth="2" rx="2" />
            <polygon points="40,-25 50,-45 50,25 40,45" fill="#22c55e" stroke="#15803d" strokeWidth="2" />
            <text x="0" y="15" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">正方体</text>
          </g>
        );
      case 'cylinder':
        return (
          <g>
            <ellipse cx="0" cy="-30" rx="40" ry="14" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
            <rect x="-40" y="-30" width="80" height="60" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
            <ellipse cx="0" cy="30" rx="40" ry="14" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
            <text x="0" y="8" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">圆柱</text>
          </g>
        );
      case 'prism':
        return (
          <g>
            {/* 顶面三角形 */}
            <polygon points="0,-50 45,-20 -45,-20" fill="#fbcfe8" stroke="#be185d" strokeWidth="2" />
            {/* 正面矩形 */}
            <rect x="-45" y="-20" width="90" height="55" fill="#f9a8d4" stroke="#be185d" strokeWidth="2" rx="2" />
            <text x="0" y="12" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">三棱柱</text>
          </g>
        );
      default:
        return <g />;
    }
  }

  /* ── 纸上印记渲染 ── */
  function renderImprint(id: string): React.ReactElement {
    switch (id) {
      case 'cuboid':
        return <rect x="-60" y="-35" width="120" height="70" rx="3" fill="#dbeafe" stroke="#2563eb" strokeWidth="2.5" />;
      case 'cube':
        return <rect x="-45" y="-45" width="90" height="90" rx="3" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.5" />;
      case 'cylinder':
        return <circle cx="0" cy="0" r="45" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2.5" />;
      case 'prism':
        return <polygon points="0,-45 50,35 -50,35" fill="#fce7f3" stroke="#db2777" strokeWidth="2.5" />;
      default:
        return <g />;
    }
  }

  /* ── 主渲染 ── */
  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#7c3aed" />
          <span>认识平面图形实验室：面在体上</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: 'var(--radius-full)', background: '#ede9fe', color: '#6d28d9', fontWeight: 600 }}>
            一年级下册 · 平面图形的认识
          </span>
        </div>
        <div className={styles.labControls}>
          <button
            className={`${styles.controlBtn} ${mode === 'stamp' ? styles.controlBtnActive : ''}`}
            onClick={() => switchMode('stamp')}
            style={{ fontSize: '0.8rem' }}
          >
            积木印章拓印
          </button>
          <button
            className={`${styles.controlBtn} ${mode === 'detective' ? styles.controlBtnActive : ''}`}
            onClick={() => switchMode('detective')}
            style={{ fontSize: '0.8rem' }}
          >
            五大平面图形侦探
          </button>
        </div>
      </div>

      {/* SVG 画布 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '430px', padding: '16px' }}>
        {mode === 'stamp' ? renderStampMode() : renderDetectiveMode()}
      </div>

      {/* 底部信息卡片 */}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', padding: '0 4px' }}>
        {(mode === 'stamp' ? [currentBlock] : [currentShape]).map((item, idx) => (
          <div
            key={idx}
            style={{
              flex: 1,
              minWidth: '280px',
              background: '#f8fafc',
              border: '2px solid #e2e8f0',
              borderRadius: '12px',
              padding: '14px 18px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <CheckCircle2 size={16} color="#16a34a" />
              <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#1e293b' }}>
                {'shapeLabel' in item ? item.shapeLabel : item.label}
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '0.8rem' }}>
              <span style={{ color: '#64748b' }}>边数：<strong style={{ color: '#2563eb' }}>{item.edges}</strong></span>
              <span style={{ color: '#64748b' }}>角数：<strong style={{ color: '#dc2626' }}>{item.corners}</strong></span>
              <span style={{ color: '#64748b', gridColumn: '1 / -1' }}>边的类型：<strong style={{ color: '#9333ea' }}>{item.edgeType}</strong></span>
              <span style={{ color: '#64748b', gridColumn: '1 / -1' }}>生活实物：<strong style={{ color: '#0d9488' }}>{item.examples}</strong></span>
            </div>
          </div>
        ))}
      </div>

      {/* 底部控制面板 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {mode === 'stamp' ? (
            <>
              {/* 积木选择 */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>选择积木：</span>
                {BLOCKS.map((b, idx) => (
                  <button
                    key={b.id}
                    className={`${styles.controlBtn} ${selectedBlock === idx ? styles.controlBtnActive : ''}`}
                    onClick={() => {
                      setSelectedBlock(idx);
                      resetStamp();
                    }}
                    style={{ fontSize: '0.78rem' }}
                  >
                    {b.label}
                  </button>
                ))}
              </div>

              {/* 印章步骤控制 */}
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
                    onClick={() => {
                      if (stampStep >= 3) setStampStep(-1);
                      setIsStampPlaying(!isStampPlaying);
                    }}
                    style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                  >
                    {isStampPlaying ? <Pause size={15} /> : <Play size={15} />}
                    <span>{isStampPlaying ? '暂停' : stampStep === -1 ? '自动演示拓印' : '继续演示'}</span>
                  </button>

                  <button
                    className="btn btn-secondary"
                    onClick={handleNextStamp}
                    style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                  >
                    <span>下一步 ({Math.max(0, stampStep + 1)} / 4)</span>
                    <ChevronRight size={14} />
                  </button>

                  <button
                    className="btn btn-secondary"
                    onClick={resetStamp}
                    style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                    title="重新开始"
                  >
                    <RotateCcw size={14} />
                    <span>重置</span>
                  </button>
                </div>

                {/* 步骤进度 */}
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {STAMP_STEPS.map((title, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: '0.72rem',
                        padding: '3px 8px',
                        borderRadius: 'var(--radius-full)',
                        background: stampStep === idx ? '#7c3aed' : '#f1f5f9',
                        color: stampStep === idx ? '#ffffff' : '#64748b',
                        fontWeight: 600,
                      }}
                    >
                      {idx + 1}. {title}
                    </span>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* 图形选择 */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>选择图形：</span>
                {SHAPES.map((s, idx) => (
                  <button
                    key={s.id}
                    className={`${styles.controlBtn} ${selectedShape === idx ? styles.controlBtnActive : ''}`}
                    onClick={() => {
                      setSelectedShape(idx);
                      setRotation(0);
                    }}
                    style={{ fontSize: '0.78rem' }}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {/* 旋转滑块 + 特征开关 */}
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
                <div className={styles.sliderGroup} style={{ flex: 1, minWidth: '200px' }}>
                  <label className={styles.sliderLabel}>
                    旋转角度：
                    <span className={styles.sliderValue}>{rotation}&#xB0;</span>
                  </label>
                  <input
                    type="range"
                    className={styles.sliderInput}
                    min={0}
                    max={360}
                    value={rotation}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRotation(Number(e.target.value))}
                    style={{ width: '100%' }}
                  />
                </div>

                <button
                  className={`${styles.controlBtn} ${showFeatures ? styles.controlBtnActive : ''}`}
                  onClick={() => setShowFeatures(!showFeatures)}
                  style={{ fontSize: '0.8rem', padding: '8px 14px' }}
                >
                  {showFeatures ? '隐藏特征标注' : '显示特征标注'}
                </button>

                <button
                  className="btn btn-secondary"
                  onClick={() => setRotation(0)}
                  style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                  title="归零"
                >
                  <RotateCcw size={14} />
                  <span>归零</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}