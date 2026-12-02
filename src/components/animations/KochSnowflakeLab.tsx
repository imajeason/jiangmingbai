'use client';

import React, { useState, useMemo } from 'react';
import styles from '@/styles/animations.module.css';
import { Sparkles, RotateCcw, Plus, Minus, Circle } from 'lucide-react';

interface Pt {
  x: number;
  y: number;
}

// 将一条线段 p1 -> p2 替换为科赫曲线的 4 条子线段（向外长出等边三角形尖角）
function subdivideKoch(points: Pt[]): Pt[] {
  const result: Pt[] = [];
  const n = points.length;
  for (let i = 0; i < n; i++) {
    const a = points[i];
    const b = points[(i + 1) % n];

    const dx = b.x - a.x;
    const dy = b.y - a.y;

    const p1: Pt = { x: a.x + dx / 3, y: a.y + dy / 3 };
    const p3: Pt = { x: a.x + (2 * dx) / 3, y: a.y + (2 * dy) / 3 };

    // 等边三角形尖角（逆时针点序向外突出）
    const cos60 = 0.5;
    const sin60 = Math.sqrt(3) / 2;
    const vx = p3.x - p1.x;
    const vy = p3.y - p1.y;

    // SVG y轴向下，若初始三角形顶点顺时针排列(顶->右下->左下)，外侧在法向逆时针方向 (+vy, -vx)
    const peak: Pt = {
      x: p1.x + vx * cos60 + vy * sin60,
      y: p1.y - vx * sin60 + vy * cos60,
    };

    result.push(a, p1, peak, p3);
  }
  return result;
}

export default function KochSnowflakeLab() {
  const [depth, setDepth] = useState<number>(2);
  const [showBoundingCircle, setShowBoundingCircle] = useState<boolean>(true);
  const [showBaseTriangle, setShowBaseTriangle] = useState<boolean>(true);

  const cx = 200;
  const cy = 190;
  const radius = 148;

  // 初始等边三角形（顺时针：顶部 -> 右下 -> 左下）
  const basePoints: Pt[] = useMemo(() => {
    const angles = [-90, 30, 150];
    return angles.map((deg) => {
      const rad = (deg * Math.PI) / 180;
      return {
        x: cx + radius * Math.cos(rad),
        y: cy + radius * Math.sin(rad),
      };
    });
  }, []);

  // 递归生成第 depth 级雪花多边形顶点
  const snowflakePoints = useMemo(() => {
    let pts = basePoints;
    for (let i = 0; i < depth; i++) {
      pts = subdivideKoch(pts);
    }
    return pts;
  }, [basePoints, depth]);

  const polygonPath = useMemo(() => {
    return snowflakePoints.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
  }, [snowflakePoints]);

  // 理论指标计算
  const edgeCount = 3 * Math.pow(4, depth);
  const perimeterRatio = Math.pow(4 / 3, depth);
  // 面积公式：S_n = 1 + (3/5) * (1 - (4/9)^n)
  const areaRatio = 1 + (3 / 5) * (1 - Math.pow(4 / 9, depth));

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar} style={{ flexWrap: 'wrap', gap: '10px' }}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#0284c7" />
          <span>科赫雪花分形实验室：无限周长与有限面积封印</span>
        </div>
        <div className={styles.labControls} style={{ flexWrap: 'wrap' }}>
          <button
            className={`${styles.controlBtn} ${showBoundingCircle ? styles.controlBtnActive : ''}`}
            onClick={() => setShowBoundingCircle((v) => !v)}
          >
            <Circle size={14} />
            <span>外接圆封印</span>
          </button>
          <button
            className={`${styles.controlBtn} ${showBaseTriangle ? styles.controlBtnActive : ''}`}
            onClick={() => setShowBaseTriangle((v) => !v)}
          >
            <span>原始三角形</span>
          </button>
          <button className={styles.controlBtn} onClick={() => setDepth(0)}>
            <RotateCcw size={14} />
            <span>重置第 0 级</span>
          </button>
        </div>
      </div>

      {/* 主展示画布 */}
      <div
        className={styles.canvasWrapper}
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: '24px',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px 20px',
        }}
      >
        {/* 左侧雪花 SVG */}
        <div
          style={{
            width: '360px',
            maxWidth: '100%',
            background: 'radial-gradient(circle at center, #0f172a 0%, #020617 100%)',
            borderRadius: '16px',
            padding: '12px',
            border: '1px solid #1e293b',
            boxShadow: '0 10px 25px rgba(2, 6, 23, 0.25)',
          }}
        >
          <svg viewBox="0 0 400 380" width="100%" style={{ display: 'block' }}>
            <defs>
              <linearGradient id="kochFill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#818cf8" stopOpacity="0.38" />
              </linearGradient>
            </defs>

            {/* 外接圆封印 */}
            {showBoundingCircle && (
              <g>
                <circle
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="1.6"
                  strokeDasharray="6 5"
                  opacity="0.85"
                />
                <text x={cx} y="26" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="700">
                  外接圆面积封印（雪花永远冲不出此圆！）
                </text>
              </g>
            )}

            {/* 科赫雪花主体 */}
            <polygon
              points={polygonPath}
              fill="url(#kochFill)"
              stroke="#38bdf8"
              strokeWidth={depth >= 4 ? '1' : '1.8'}
              strokeLinejoin="round"
            />

            {/* 初始三角形虚线 */}
            {showBaseTriangle && (
              <polygon
                points={basePoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
                fill="none"
                stroke="#94a3b8"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                opacity="0.7"
              />
            )}

            {/* 底部阶数水印 */}
            <text x={cx} y="365" textAnchor="middle" fill="#cbd5e1" fontSize="12" fontWeight="600">
              当前迭代阶数：n = {depth} （边数 = {edgeCount.toLocaleString()} 条）
            </text>
          </svg>
        </div>

        {/* 右侧极限数据对比面板 */}
        <div style={{ flex: '1', minWidth: '250px', maxWidth: '340px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* 边数 */}
          <div style={{ padding: '12px 14px', borderRadius: '12px', background: '#f8fafc', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>边界线段总数 E = 3 × 4ⁿ</div>
            <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0f172a', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
              {edgeCount.toLocaleString()} 条
            </div>
          </div>

          {/* 周长发散 */}
          <div style={{ padding: '12px 14px', borderRadius: '12px', background: '#fef2f2', border: '1px solid #fecaca' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#b91c1c', fontWeight: 600 }}>
              <span>总周长倍率 (4/3)ⁿ</span>
              <span>极限 → ∞ 无穷大！</span>
            </div>
            <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#dc2626', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
              {perimeterRatio.toFixed(3)} × C₀
            </div>
            <div style={{ height: '7px', background: '#fee2e2', borderRadius: '999px', marginTop: '8px', overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  width: `${Math.min(100, (perimeterRatio / 4.5) * 100)}%`,
                  background: '#ef4444',
                  transition: 'width 0.3s ease',
                }}
              />
            </div>
          </div>

          {/* 面积收敛 */}
          <div style={{ padding: '12px 14px', borderRadius: '12px', background: '#ecfdf5', border: '1px solid #a7f3d0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#047857', fontWeight: 600 }}>
              <span>总面积倍率 S / S₀</span>
              <span>极限上限 = 1.6000</span>
            </div>
            <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#059669', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
              {areaRatio.toFixed(4)} × S₀
            </div>
            <div style={{ height: '7px', background: '#d1fae5', borderRadius: '999px', marginTop: '8px', overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  width: `${(areaRatio / 1.6) * 100}%`,
                  background: '#10b981',
                  transition: 'width 0.3s ease',
                }}
              />
            </div>
            <div style={{ fontSize: '0.74rem', color: '#065f46', marginTop: '6px' }}>
              距离 1.6 倍极限仅差：<strong>{(1.6 - areaRatio).toFixed(4)} S₀</strong>
            </div>
          </div>

          {/* 分形维数 */}
          <div style={{ padding: '10px 14px', borderRadius: '10px', background: '#eff6ff', border: '1px solid #bfdbfe', fontSize: '0.8rem', color: '#1e40af' }}>
            ❄️ <strong>分形维数：</strong>D = log 4 / log 3 ≈ <strong>1.2619</strong>（比光滑曲线更曲折，但填不满二维平面！）
          </div>
        </div>
      </div>

      {/* 底部迭代阶数滑块 */}
      <div className={styles.sliderPanel}>
        <div className={styles.sliderGroup}>
          <span className={styles.sliderLabel}>迭代阶数 n（0 ~ 5 级）</span>
          <button
            className={styles.controlBtn}
            onClick={() => setDepth((d) => Math.max(0, d - 1))}
            disabled={depth <= 0}
          >
            <Minus size={14} />
          </button>
          <input
            type="range"
            min={0}
            max={5}
            step={1}
            value={depth}
            onChange={(e) => setDepth(Number(e.target.value))}
            className={styles.sliderInput}
          />
          <button
            className={styles.controlBtn}
            onClick={() => setDepth((d) => Math.min(5, d + 1))}
            disabled={depth >= 5}
          >
            <Plus size={14} />
          </button>
          <span className={styles.sliderValue}>n = {depth}</span>
        </div>
      </div>
    </div>
  );
}
