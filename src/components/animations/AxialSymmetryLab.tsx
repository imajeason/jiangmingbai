'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw, HelpCircle, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface ShapeDef {
  id: string;
  label: string;
  leftPoly: [number, number][];
  keyPoints: { name: string; pt: [number, number]; dist: number }[];
}

const GRID_COLS = 12;
const GRID_ROWS = 8;
const CELL = 40;
const PAD_X = 60;
const PAD_Y = 50;
const SVG_W = GRID_COLS * CELL + PAD_X * 2;
const SVG_H = GRID_ROWS * CELL + PAD_Y * 2 + 30;
const AXIS_X = PAD_X + (GRID_COLS / 2) * CELL;

const SHAPES: ShapeDef[] = [
  {
    id: 'tree',
    label: '🌲 小树',
    leftPoly: [
      [AXIS_X, PAD_Y + 10],
      [AXIS_X - 60, PAD_Y + 130],
      [AXIS_X - 40, PAD_Y + 130],
      [AXIS_X - 80, PAD_Y + 210],
      [AXIS_X - 55, PAD_Y + 210],
      [AXIS_X - 95, PAD_Y + 290],
      [AXIS_X - 12, PAD_Y + 290],
      [AXIS_X - 12, PAD_Y + 320],
      [AXIS_X, PAD_Y + 320],
    ],
    keyPoints: [
      { name: 'A', pt: [AXIS_X - 80, PAD_Y + 210], dist: 2 },
      { name: 'B', pt: [AXIS_X - 40, PAD_Y + 130], dist: 1 },
      { name: 'C', pt: [AXIS_X - 95, PAD_Y + 290], dist: 2.375 },
    ],
  },
  {
    id: 'butterfly',
    label: '🦋 蝴蝶',
    leftPoly: [
      [AXIS_X, PAD_Y + 160],
      [AXIS_X - 30, PAD_Y + 80],
      [AXIS_X - 70, PAD_Y + 50],
      [AXIS_X - 120, PAD_Y + 60],
      [AXIS_X - 140, PAD_Y + 100],
      [AXIS_X - 130, PAD_Y + 150],
      [AXIS_X - 90, PAD_Y + 180],
      [AXIS_X - 50, PAD_Y + 170],
      [AXIS_X - 20, PAD_Y + 200],
      [AXIS_X - 60, PAD_Y + 250],
      [AXIS_X - 100, PAD_Y + 300],
      [AXIS_X - 70, PAD_Y + 320],
      [AXIS_X - 30, PAD_Y + 280],
      [AXIS_X, PAD_Y + 240],
    ],
    keyPoints: [
      { name: 'A', pt: [AXIS_X - 140, PAD_Y + 100], dist: 3.5 },
      { name: 'B', pt: [AXIS_X - 70, PAD_Y + 50], dist: 1.75 },
      { name: 'C', pt: [AXIS_X - 100, PAD_Y + 300], dist: 2.5 },
    ],
  },
  {
    id: 'house',
    label: '🏠 梯形屋顶',
    leftPoly: [
      [AXIS_X, PAD_Y + 60],
      [AXIS_X - 100, PAD_Y + 160],
      [AXIS_X - 120, PAD_Y + 160],
      [AXIS_X - 120, PAD_Y + 310],
      [AXIS_X, PAD_Y + 310],
    ],
    keyPoints: [
      { name: 'A', pt: [AXIS_X - 120, PAD_Y + 160], dist: 3 },
      { name: 'B', pt: [AXIS_X - 100, PAD_Y + 160], dist: 2.5 },
      { name: 'C', pt: [AXIS_X - 120, PAD_Y + 310], dist: 3 },
    ],
  },
  {
    id: 'triangle',
    label: '🔺 等腰三角形',
    leftPoly: [
      [AXIS_X, PAD_Y + 50],
      [AXIS_X - 160, PAD_Y + 310],
      [AXIS_X, PAD_Y + 310],
    ],
    keyPoints: [
      { name: 'A', pt: [AXIS_X - 80, PAD_Y + 180], dist: 2 },
      { name: 'B', pt: [AXIS_X - 40, PAD_Y + 245], dist: 1 },
      { name: 'C', pt: [AXIS_X - 160, PAD_Y + 310], dist: 4 },
    ],
  },
];

function mirrorPt(x: number, y: number): [number, number] {
  return [2 * AXIS_X - x, y];
}

function polyStr(pts: [number, number][]): string {
  return pts.map((p) => p.join(',')).join(' ');
}

export default function AxialSymmetryLab() {
  const [shapeIdx, setShapeIdx] = useState<number>(0);
  const [foldT, setFoldT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showDist, setShowDist] = useState<boolean>(false);

  const shape = SHAPES[shapeIdx];

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isPlaying) {
      timer = setInterval(() => {
        setFoldT((prev) => {
          if (prev >= 1) {
            setIsPlaying(false);
            return 1;
          }
          return Math.min(1, prev + 0.008);
        });
      }, 30);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handlePlay = useCallback(() => {
    if (foldT >= 1) setFoldT(0);
    setIsPlaying((p) => !p);
  }, [foldT]);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setFoldT(0);
    setShowDist(false);
  }, []);

  const scaleX = 1 - 2 * foldT;
  const rightPoly: [number, number][] = shape.leftPoly.map(([x, y]) => mirrorPt(x, y));

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#dc2626" />
          <span>轴对称图形实验室：对折重合与对称点距离</span>
          <span style={{ fontSize: '0.75rem', background: '#fee2e2', color: '#991b1b', padding: '3px 10px', borderRadius: '9999px', fontWeight: 700 }}>
            四年级下册 · 轴对称
          </span>
        </div>
        <div className={styles.labControls}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#1e40af', background: '#dbeafe', padding: '4px 10px', borderRadius: '9999px' }}>
            核心：沿对称轴对折，两侧完全重合！对称点到轴距离相等。
          </span>
        </div>
      </div>

      {/* SVG 画布 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '420px', padding: '16px' }}>
        <svg viewBox={`0 0 ${SVG_W} ${SVG_H}`} width="100%" height="390" style={{ maxWidth: `${SVG_W}px` }}>
          {/* 方格纸背景 */}
          {Array.from({ length: GRID_COLS + 1 }).map((_, i) => (
            <line key={`gv${i}`} x1={PAD_X + i * CELL} y1={PAD_Y} x2={PAD_X + i * CELL} y2={PAD_Y + GRID_ROWS * CELL} stroke="#cbd5e1" strokeWidth="0.8" />
          ))}
          {Array.from({ length: GRID_ROWS + 1 }).map((_, i) => (
            <line key={`gh${i}`} x1={PAD_X} y1={PAD_Y + i * CELL} x2={PAD_X + GRID_COLS * CELL} y2={PAD_Y + i * CELL} stroke="#cbd5e1" strokeWidth="0.8" />
          ))}

          {/* 对称轴（红色虚线） */}
          <line x1={AXIS_X} y1={PAD_Y - 10} x2={AXIS_X} y2={PAD_Y + GRID_ROWS * CELL + 10} stroke="#dc2626" strokeWidth="3" strokeDasharray="10 5" />
          <text x={AXIS_X} y={PAD_Y - 16} textAnchor="middle" fontSize="14" fontWeight="900" fill="#dc2626">
            对称轴
          </text>

          {/* 右侧完整图形（浅色参考） */}
          <polygon points={polyStr(rightPoly)} fill="#fecaca" stroke="#f87171" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.5" />

          {/* 左侧图形 + 翻折动画 */}
          <g transform={`translate(${AXIS_X}, 0) scale(${scaleX}, 1) translate(${-AXIS_X}, 0)`}>
            <polygon points={polyStr(shape.leftPoly)} fill="#3b82f6" stroke="#1d4ed8" strokeWidth="2.5" opacity={foldT > 0.95 ? 0.85 : 1} />
          </g>

          {/* 重合提示 */}
          {foldT >= 0.98 && (
            <g>
              <rect x={SVG_W / 2 - 100} y={PAD_Y + GRID_ROWS * CELL + 14} width="200" height="36" rx="8" fill="#dcfce7" stroke="#22c55e" strokeWidth="2" />
              <text x={SVG_W / 2} y={PAD_Y + GRID_ROWS * CELL + 38} textAnchor="middle" fontSize="16" fontWeight="900" fill="#15803d">
                ✅ 完全重合！
              </text>
            </g>
          )}

          {/* 对称点距离透视 */}
          {showDist && (
            <g>
              {shape.keyPoints.map((kp) => {
                const [lx, ly] = kp.pt;
                const [rx, ry] = mirrorPt(lx, ly);
                const distGrids = Math.round(kp.dist * 2) / 2;
                return (
                  <g key={kp.name}>
                    {/* 连线 */}
                    <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 3" />
                    {/* 左点 */}
                    <circle cx={lx} cy={ly} r="6" fill="#dc2626" stroke="#fff" strokeWidth="2" />
                    <text x={lx - 14} y={ly - 10} fontSize="13" fontWeight="900" fill="#dc2626">{kp.name}</text>
                    {/* 右点 */}
                    <circle cx={rx} cy={ry} r="6" fill="#2563eb" stroke="#fff" strokeWidth="2" />
                    <text x={rx + 8} y={ry - 10} fontSize="13" fontWeight="900" fill="#2563eb">{kp.name}&apos;</text>
                    {/* 距离标注 */}
                    <rect x={(lx + AXIS_X) / 2 - 36} y={ly - 24} width="72" height="18" rx="4" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" />
                    <text x={(lx + AXIS_X) / 2} y={ly - 10} textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400e">
                      {distGrids}格
                    </text>
                    <rect x={(rx + AXIS_X) / 2 - 36} y={ry - 24} width="72" height="18" rx="4" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" />
                    <text x={(rx + AXIS_X) / 2} y={ry - 10} textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e40af">
                      {distGrids}格
                    </text>
                  </g>
                );
              })}
              {/* 总结框 */}
              <rect x={SVG_W / 2 - 160} y={PAD_Y + GRID_ROWS * CELL + 14} width="320" height="36" rx="8" fill="#fef9c3" stroke="#eab308" strokeWidth="2" />
              <text x={SVG_W / 2} y={PAD_Y + GRID_ROWS * CELL + 38} textAnchor="middle" fontSize="14" fontWeight="900" fill="#854d0e">
                对称点到对称轴的距离相等！
              </text>
            </g>
          )}

          {/* 标题 */}
          <text x={SVG_W / 2} y={26} textAnchor="middle" fontSize="18" fontWeight="900" fill="#0f172a">
            {shape.label} — 轴对称图形
          </text>
        </svg>
      </div>

      {/* 底部控制面板 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* 图案切换 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>选择图案：</span>
            {SHAPES.map((s, idx) => (
              <button
                key={s.id}
                className={`${styles.controlBtn} ${shapeIdx === idx ? styles.controlBtnActive : ''}`}
                onClick={() => { setShapeIdx(idx); handleReset(); }}
                style={{ fontSize: '0.78rem' }}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* 对折滑块 */}
          <div className={styles.sliderGroup}>
            <label className={styles.sliderLabel}>
              <HelpCircle size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              对折重合演示（拖动观察翻折过程）
            </label>
            <input
              type="range"
              className={styles.sliderInput}
              min={0}
              max={100}
              value={Math.round(foldT * 100)}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setIsPlaying(false);
                setFoldT(Number(e.target.value) / 100);
              }}
            />
            <span className={styles.sliderValue}>{Math.round(foldT * 100)}%</span>
          </div>

          {/* 按钮区 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            <button className="btn btn-primary" onClick={handlePlay} style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              <span>{isPlaying ? '暂停' : foldT >= 1 ? '重新播放' : '一键对折演示'}</span>
            </button>

            <button className="btn btn-secondary" onClick={() => setShowDist((p) => !p)} style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
              {showDist ? <CheckCircle2 size={15} color="#16a34a" /> : <HelpCircle size={15} />}
              <span>{showDist ? '关闭对称点透视' : '开启对称点距离透视'}</span>
            </button>

            <button className="btn btn-secondary" onClick={handleReset} style={{ padding: '8px 12px', fontSize: '0.85rem' }} title="重置">
              <RotateCcw size={14} />
              <span>重置</span>
            </button>

            {foldT >= 0.98 && (
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#15803d', background: '#dcfce7', padding: '4px 12px', borderRadius: '9999px' }}>
                🎉 太棒了！左右完全重合，这就是轴对称图形！
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}