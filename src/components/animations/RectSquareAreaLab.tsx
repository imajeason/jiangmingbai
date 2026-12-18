'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface RectPreset {
  a: number;
  b: number;
  label: string;
}

const RECT_PRESETS: RectPreset[] = [
  { a: 5, b: 3, label: '5×3 长方形' },
  { a: 4, b: 4, label: '4×4 正方形' },
  { a: 6, b: 2, label: '6×2 细长方形' },
];

const CELL_SIZE = 40;
const GRID_OFFSET_X = 180;
const GRID_OFFSET_Y = 90;

export default function RectSquareAreaLab() {
  const [lengthA, setLengthA] = useState<number>(5);
  const [widthB, setWidthB] = useState<number>(3);
  const [filledCount, setFilledCount] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showResult, setShowResult] = useState<boolean>(false);

  const totalCells = lengthA * widthB;
  const area = lengthA * widthB;
  const perimeter = (lengthA + widthB) * 2;
  const isSquare = lengthA === widthB;

  // Reset fill when dimensions change
  useEffect(() => {
    setFilledCount(0);
    setIsPlaying(false);
    setShowResult(false);
  }, [lengthA, widthB]);

  // Auto-fill animation
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && filledCount < totalCells) {
      timer = setTimeout(() => {
        setFilledCount((prev) => prev + 1);
      }, 200);
    } else if (filledCount >= totalCells && isPlaying) {
      setIsPlaying(false);
      setShowResult(true);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, filledCount, totalCells]);

  const handleReset = (): void => {
    setFilledCount(0);
    setIsPlaying(false);
    setShowResult(false);
  };

  const handlePlay = (): void => {
    if (filledCount >= totalCells) {
      setFilledCount(0);
      setShowResult(false);
      setTimeout(() => setIsPlaying(true), 100);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleStepForward = (): void => {
    if (filledCount < totalCells) {
      setFilledCount((prev) => prev + 1);
      if (filledCount + 1 >= totalCells) setShowResult(true);
    }
  };

  const currentRow = Math.floor(filledCount / lengthA);
  const currentCol = filledCount % lengthA;
  const completedRows = Math.floor(filledCount / lengthA);

  // SVG dimensions based on grid
  const svgWidth = GRID_OFFSET_X * 2 + lengthA * CELL_SIZE + 60;
  const svgHeight = GRID_OFFSET_Y * 2 + widthB * CELL_SIZE + 80;

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>长方形和正方形面积实验室</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: 'var(--radius-full)', background: '#dbeafe', color: '#1d4ed8', fontWeight: 600 }}>三年级下册 · 面积</span>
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
            面积 = 长 × 宽，周长 = (长 + 宽) × 2，别搞混！
          </span>
        </div>
      </div>

      {/* 核心 SVG 实验工作台 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '460px', padding: '16px' }}>
        <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} width="100%" height="380" style={{ maxWidth: `${svgWidth}px` }}>
          <defs>
            <linearGradient id="cellFill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#93c5fd" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
            <linearGradient id="rectBorder" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1d4ed8" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>

          {/* 标题 */}
          <text x={svgWidth / 2} y="28" textAnchor="middle" fontSize="20" fontWeight="900" fill="#0f172a" fontFamily="var(--font-mono)">
            {isSquare ? `正方形 ${lengthA}×${lengthA}` : `长方形 ${lengthA}×${widthB}`}
          </text>
          <text x={svgWidth / 2} y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">
            {isSquare ? '特殊长方形：正方形！长 = 宽时就是正方形' : '拖动滑块改变长和宽，观察面积如何变化'}
          </text>

          {/* 标注：长 */}
          <line
            x1={GRID_OFFSET_X}
            y1={GRID_OFFSET_Y - 20}
            x2={GRID_OFFSET_X + lengthA * CELL_SIZE}
            y2={GRID_OFFSET_Y - 20}
            stroke="#dc2626"
            strokeWidth="2.5"
            markerEnd="url(#arrowR)"
          />
          <line x1={GRID_OFFSET_X} y1={GRID_OFFSET_Y - 28} x2={GRID_OFFSET_X} y2={GRID_OFFSET_Y - 12} stroke="#dc2626" strokeWidth="2" />
          <line x1={GRID_OFFSET_X + lengthA * CELL_SIZE} y1={GRID_OFFSET_Y - 28} x2={GRID_OFFSET_X + lengthA * CELL_SIZE} y2={GRID_OFFSET_Y - 12} stroke="#dc2626" strokeWidth="2" />
          <text x={GRID_OFFSET_X + (lengthA * CELL_SIZE) / 2} y={GRID_OFFSET_Y - 30} textAnchor="middle" fontSize="14" fontWeight="900" fill="#dc2626">
            {`长 ${lengthA} 厘米`}
          </text>

          {/* 标注：宽 */}
          <line
            x1={GRID_OFFSET_X - 20}
            y1={GRID_OFFSET_Y}
            x2={GRID_OFFSET_X - 20}
            y2={GRID_OFFSET_Y + widthB * CELL_SIZE}
            stroke="#059669"
            strokeWidth="2.5"
          />
          <line x1={GRID_OFFSET_X - 28} y1={GRID_OFFSET_Y} x2={GRID_OFFSET_X - 12} y2={GRID_OFFSET_Y} stroke="#059669" strokeWidth="2" />
          <line x1={GRID_OFFSET_X - 28} y1={GRID_OFFSET_Y + widthB * CELL_SIZE} x2={GRID_OFFSET_X - 12} y2={GRID_OFFSET_Y + widthB * CELL_SIZE} stroke="#059669" strokeWidth="2" />
          <text
            x={GRID_OFFSET_X - 38}
            y={GRID_OFFSET_Y + (widthB * CELL_SIZE) / 2}
            textAnchor="middle"
            fontSize="14"
            fontWeight="900"
            fill="#059669"
            transform={`rotate(-90, ${GRID_OFFSET_X - 38}, ${GRID_OFFSET_Y + (widthB * CELL_SIZE) / 2})`}
          >
            {`宽 ${widthB} 厘米`}
          </text>

          {/* 网格背景 */}
          <rect
            x={GRID_OFFSET_X}
            y={GRID_OFFSET_Y}
            width={lengthA * CELL_SIZE}
            height={widthB * CELL_SIZE}
            fill="#f8fafc"
            stroke="url(#rectBorder)"
            strokeWidth="3"
            rx="2"
          />

          {/* 网格线 */}
          {Array.from({ length: lengthA - 1 }).map((_, i) => (
            <line
              key={`vl-${i}`}
              x1={GRID_OFFSET_X + (i + 1) * CELL_SIZE}
              y1={GRID_OFFSET_Y}
              x2={GRID_OFFSET_X + (i + 1) * CELL_SIZE}
              y2={GRID_OFFSET_Y + widthB * CELL_SIZE}
              stroke="#cbd5e1"
              strokeWidth="0.8"
            />
          ))}
          {Array.from({ length: widthB - 1 }).map((_, i) => (
            <line
              key={`hl-${i}`}
              x1={GRID_OFFSET_X}
              y1={GRID_OFFSET_Y + (i + 1) * CELL_SIZE}
              x2={GRID_OFFSET_X + lengthA * CELL_SIZE}
              y2={GRID_OFFSET_Y + (i + 1) * CELL_SIZE}
              stroke="#cbd5e1"
              strokeWidth="0.8"
            />
          ))}

          {/* 已填充的格子 */}
          {Array.from({ length: filledCount }).map((_, idx) => {
            const row = Math.floor(idx / lengthA);
            const col = idx % lengthA;
            return (
              <rect
                key={`fill-${idx}`}
                x={GRID_OFFSET_X + col * CELL_SIZE + 2}
                y={GRID_OFFSET_Y + row * CELL_SIZE + 2}
                width={CELL_SIZE - 4}
                height={CELL_SIZE - 4}
                rx="3"
                fill="url(#cellFill)"
                opacity="0.85"
              />
            );
          })}

          {/* 当前正在填充的格子高亮 */}
          {isPlaying && filledCount < totalCells && (
            <rect
              x={GRID_OFFSET_X + currentCol * CELL_SIZE + 1}
              y={GRID_OFFSET_Y + currentRow * CELL_SIZE + 1}
              width={CELL_SIZE - 2}
              height={CELL_SIZE - 2}
              rx="3"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="3"
            >
              <animate attributeName="opacity" values="1;0.4;1" dur="0.6s" repeatCount="indefinite" />
            </rect>
          )}

          {/* 正方形高亮边框 */}
          {isSquare && (
            <rect
              x={GRID_OFFSET_X - 2}
              y={GRID_OFFSET_Y - 2}
              width={lengthA * CELL_SIZE + 4}
              height={widthB * CELL_SIZE + 4}
              fill="none"
              stroke="#7c3aed"
              strokeWidth="4"
              rx="4"
              strokeDasharray="8 4"
            >
              <animate attributeName="stroke-dashoffset" values="0;12" dur="1s" repeatCount="indefinite" />
            </rect>
          )}

          {/* 实时计数器 */}
          <g transform={`translate(${GRID_OFFSET_X + lengthA * CELL_SIZE + 30}, ${GRID_OFFSET_Y})`}>
            <rect x="0" y="0" width="160" height={Math.min(widthB, 6) * 28 + 40} rx="8" fill="#f0f9ff" stroke="#3b82f6" strokeWidth="1.5" />
            <text x="80" y="22" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1d4ed8">
              铺格进度
            </text>
            <text x="80" y="46" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a" fontFamily="var(--font-mono)">
              {`${filledCount} / ${totalCells}`}
            </text>
            {filledCount > 0 && (
              <>
                <text x="80" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
                  {`每行摆 ${lengthA} 个`}
                </text>
                <text x="80" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
                  {`已铺 ${completedRows} 行`}
                </text>
              </>
            )}
          </g>

          {/* 底部公式对比区 */}
          <g transform={`translate(20, ${GRID_OFFSET_Y + widthB * CELL_SIZE + 30})`}>
            {/* 面积公式 */}
            <rect x="0" y="0" width="280" height="50" rx="8" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2" />
            <text x="140" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#15803d">
              面积公式（内部大小）
            </text>
            <text x="140" y="40" textAnchor="middle" fontSize="16" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
              {`面积 = ${lengthA} × ${widthB} = ${area} cm²`}
            </text>

            {/* 周长公式 */}
            <rect x="300" y="0" width="280" height="50" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
            <text x="440" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b45309">
              周长公式（边框长度）
            </text>
            <text x="440" y="40" textAnchor="middle" fontSize="16" fontWeight="900" fill="#b45309" fontFamily="var(--font-mono)">
              {`周长 = (${lengthA} + ${widthB}) × 2 = ${perimeter} cm`}
            </text>
          </g>

          {/* 完成提示 */}
          {showResult && (
            <g transform={`translate(${svgWidth / 2 - 100}, ${GRID_OFFSET_Y + widthB * CELL_SIZE + 95})`}>
              <rect x="0" y="0" width="200" height="36" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
              <text x="100" y="24" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1d4ed8">
                {`铺满 ${totalCells} 个 1cm² 小方格！`}
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* 底部控制台 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* 预设按钮 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              快捷预设：
            </span>
            {RECT_PRESETS.map((p, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${lengthA === p.a && widthB === p.b ? styles.controlBtnActive : ''}`}
                onClick={() => {
                  setLengthA(p.a);
                  setWidthB(p.b);
                }}
                style={{ fontSize: '0.78rem' }}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* 滑块控制 */}
          <div className={styles.sliderGroup}>
            <div className={styles.sliderLabel}>
              <span>长（厘米）</span>
              <span className={styles.sliderValue}>{lengthA}</span>
            </div>
            <input
              type="range"
              min={2}
              max={8}
              step={1}
              value={lengthA}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLengthA(Number(e.target.value))}
              className={styles.sliderInput}
            />
          </div>

          <div className={styles.sliderGroup}>
            <div className={styles.sliderLabel}>
              <span>宽（厘米）</span>
              <span className={styles.sliderValue}>{widthB}</span>
            </div>
            <input
              type="range"
              min={2}
              max={6}
              step={1}
              value={widthB}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setWidthB(Number(e.target.value))}
              className={styles.sliderInput}
            />
          </div>

          {/* 操作按钮 */}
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
                <span>{isPlaying ? '暂停铺格' : filledCount >= totalCells ? '重新铺格' : '逐格铺满演示'}</span>
              </button>

              <button
                className="btn btn-secondary"
                onClick={handleStepForward}
                disabled={filledCount >= totalCells}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                <span>单步 (+1格)</span>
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

            {/* 状态指示 */}
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              {showResult && (
                <span
                  style={{
                    fontSize: '0.72rem',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-full)',
                    background: '#dcfce7',
                    color: '#15803d',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <CheckCircle2 size={12} />
                  铺满完成！面积 = {area} cm²
                </span>
              )}
              {isSquare && (
                <span
                  style={{
                    fontSize: '0.72rem',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-full)',
                    background: '#ede9fe',
                    color: '#6d28d9',
                    fontWeight: 600,
                  }}
                >
                  ★ 正方形（长=宽）
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}