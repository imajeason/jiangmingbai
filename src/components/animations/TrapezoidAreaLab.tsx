'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

export default function TrapezoidAreaLab() {
  const [topBase, setTopBase] = useState<number>(4);
  const [bottomBase, setBottomBase] = useState<number>(7);
  const [height, setHeight] = useState<number>(5);
  const [progress, setProgress] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      if (progress < 100) {
        timer = setTimeout(() => setProgress((prev) => Math.min(prev + 1, 100)), 35);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, progress]);

  const handlePlay = (): void => {
    if (progress >= 100) setProgress(0);
    setIsPlaying(!isPlaying);
  };

  const handleReset = (): void => {
    setIsPlaying(false);
    setProgress(0);
  };

  // Geometry calculations
  const scale = 32;
  const svgW = 680;
  const svgH = 340;
  const centerX = 190;
  const baseY = 275;

  const topOffset = ((bottomBase - topBase) * scale) / 2;
  const hPx = height * scale;
  const aPx = topBase * scale;
  const bPx = bottomBase * scale;

  // Blue trapezoid vertices (absolute SVG coords)
  const bx1 = centerX + topOffset;
  const by1 = baseY - hPx;
  const bx2 = bx1 + aPx;
  const by2 = by1;
  const bx3 = centerX + topOffset + aPx + ((bottomBase - topBase) * scale) / 2;
  const by3 = baseY;
  const bx4 = centerX;
  const by4 = baseY;

  // Right leg midpoint (rotation center)
  const midX = (bx2 + bx3) / 2;
  const midY = (by2 + by3) / 2;

  // Progress phases
  const showOrange: boolean = progress >= 1;
  const rotationPhase: number = Math.max(0, Math.min((progress - 30) / 70, 1));
  const easedRotation: number =
    rotationPhase < 0.5 ? 2 * rotationPhase * rotationPhase : 1 - Math.pow(-2 * rotationPhase + 2, 2) / 2;
  const angleDeg: number = easedRotation * 180;
  const angleRad: number = (angleDeg * Math.PI) / 180;

  // Orange trapezoid initial vertices (same as blue)
  const ox1 = bx1, oy1 = by1;
  const ox2 = bx2, oy2 = by2;
  const ox3 = bx3, oy3 = by3;
  const ox4 = bx4, oy4 = by4;

  // Rotate orange vertices around midpoint
  const rotPt = (px: number, py: number): [number, number] => {
    const dx = px - midX;
    const dy = py - midY;
    return [
      midX + dx * Math.cos(angleRad) - dy * Math.sin(angleRad),
      midY + dx * Math.sin(angleRad) + dy * Math.cos(angleRad),
    ];
  };

  const [ro1x, ro1y] = rotPt(ox1, oy1);
  const [ro2x, ro2y] = rotPt(ox2, oy2);
  const [ro3x, ro3y] = rotPt(ox3, oy3);
  const [ro4x, ro4y] = rotPt(ox4, oy4);

  // Results
  const areaResult: number = ((topBase + bottomBase) * height) / 2;
  const paraArea: number = (topBase + bottomBase) * height;
  const isComplete: boolean = progress >= 100;

  // Grid lines
  const gridLines: React.ReactElement[] = [];
  for (let gx = 0; gx <= svgW; gx += scale) {
    gridLines.push(
      <line key={`gv${gx}`} x1={gx} y1={0} x2={gx} y2={svgH} stroke="#e2e8f0" strokeWidth="0.5" />
    );
  }
  for (let gy = 0; gy <= svgH; gy += scale) {
    gridLines.push(
      <line key={`gh${gy}`} x1={0} y1={gy} x2={svgW} y2={gy} stroke="#e2e8f0" strokeWidth="0.5" />
    );
  }

  return (
    <div className={styles.labContainer}>
      {/* Toolbar */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>梯形面积实验室：双拼旋转变平行四边形</span>
          <span style={{ fontSize: '0.7rem', background: '#dbeafe', color: '#1e40af', padding: '2px 8px', borderRadius: '9999px', fontWeight: 600 }}>五年级上册 · 多边形的面积</span>
        </div>
        <div className={styles.labControls}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#b45309', background: '#fef3c7', padding: '4px 10px', borderRadius: 'var(--radius-full)' }}>
            核心思路：两个完全相同的梯形 → 拼成平行四边形 → 面积 ÷ 2
          </span>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className={styles.canvasWrapper} style={{ minHeight: '380px', padding: '16px' }}>
        <svg viewBox={`0 0 ${svgW} ${svgH}`} width="100%" height="340" style={{ maxWidth: `${svgW}px` }}>
          {/* Grid background */}
          {gridLines}

          {/* Blue trapezoid */}
          <polygon
            points={`${bx1},${by1} ${bx2},${by2} ${bx3},${by3} ${bx4},${by4}`}
            fill="rgba(59,130,246,0.25)"
            stroke="#2563eb"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Height dashed line */}
          <line x1={bx1 + aPx / 2} y1={by1} x2={bx1 + aPx / 2} y2={baseY} stroke="#64748b" strokeWidth="1.5" strokeDasharray="5 3" />
          {/* Height label */}
          <text x={bx1 + aPx / 2 - 14} y={(by1 + baseY) / 2 + 4} textAnchor="end" fontSize="13" fontWeight="800" fill="#475569">
            h={height}
          </text>

          {/* Top base label */}
          <text x={(bx1 + bx2) / 2} y={by1 - 10} textAnchor="middle" fontSize="13" fontWeight="800" fill="#2563eb">
            a={topBase}
          </text>

          {/* Bottom base label */}
          <text x={(bx4 + bx3) / 2} y={by4 + 18} textAnchor="middle" fontSize="13" fontWeight="800" fill="#2563eb">
            b={bottomBase}
          </text>

          {/* Orange trapezoid (rotating copy) */}
          {showOrange && (
            <polygon
              points={`${ro1x},${ro1y} ${ro2x},${ro2y} ${ro3x},${ro3y} ${ro4x},${ro4y}`}
              fill="rgba(249,115,22,0.25)"
              stroke="#ea580c"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          )}

          {/* Rotation center dot */}
          {showOrange && rotationPhase < 1 && (
            <>
              <circle cx={midX} cy={midY} r="4" fill="#dc2626" />
              <text x={midX + 8} y={midY - 8} fontSize="10" fontWeight="700" fill="#dc2626">旋转中心</text>
            </>
          )}

          {/* Rotation arc indicator */}
          {showOrange && rotationPhase > 0 && rotationPhase < 1 && (
            <path
              d={`M ${midX + 20} ${midY} A 20 20 0 ${angleDeg > 180 ? 1 : 0} 1 ${midX + 20 * Math.cos(angleRad)} ${midY + 20 * Math.sin(angleRad)}`}
              fill="none"
              stroke="#dc2626"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
          )}

          {/* Right side info panel */}
          <g transform={`translate(${svgW - 240}, 20)`}>
            <rect x="0" y="0" width="225" height={isComplete ? 170 : 80} rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="112" y="22" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
              实时数据
            </text>

            {!isComplete && (
              <>
                <text x="14" y="46" fontSize="12" fontWeight="600" fill="#475569">
                  {`上底 a = ${topBase}，下底 b = ${bottomBase}`}
                </text>
                <text x="14" y="66" fontSize="12" fontWeight="600" fill="#475569">
                  {`高 h = ${height}`}
                </text>
              </>
            )}

            {isComplete && (
              <>
                <text x="14" y="46" fontSize="12" fontWeight="700" fill="#15803d">
                  {`✓ 拼成平行四边形！`}
                </text>
                <text x="14" y="68" fontSize="12" fontWeight="600" fill="#475569">
                  {`底 = a + b = ${topBase} + ${bottomBase} = ${topBase + bottomBase}`}
                </text>
                <text x="14" y="88" fontSize="12" fontWeight="600" fill="#475569">
                  {`高 = h = ${height}`}
                </text>
                <line x1="14" y1="98" x2="210" y2="98" stroke="#e2e8f0" strokeWidth="1" />
                <text x="14" y="118" fontSize="12" fontWeight="700" fill="#1d4ed8">
                  {`平行四边形面积 = ${topBase + bottomBase} × ${height} = ${paraArea}`}
                </text>
                <rect x="8" y="126" width="209" height="36" rx="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
                <text x="112" y="149" textAnchor="middle" fontSize="13" fontWeight="900" fill="#b45309">
                  {`梯形面积 = ${paraArea} ÷ 2 = ${areaResult}`}
                </text>
              </>
            )}
          </g>

          {/* Status message */}
          <text x={svgW / 2 - 60} y={svgH - 12} textAnchor="middle" fontSize="12" fontWeight="700" fill="#64748b">
            {progress === 0 && '拖动下方滑块调整梯形尺寸，然后点击播放观察推导过程'}
            {progress > 0 && progress < 30 && '正在复制一个完全相同的橙色梯形...'}
            {progress >= 30 && progress < 100 && `橙色梯形绕右边腰中点旋转 ${Math.round(angleDeg)}° ...`}
            {isComplete && '拼合完成！两个梯形组成平行四边形，所以梯形面积 = 平行四边形面积 ÷ 2'}
          </text>
        </svg>
      </div>

      {/* Controls Panel */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* Dimension sliders */}
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <div className={styles.sliderGroup}>
              <label className={styles.sliderLabel}>上底 a</label>
              <input
                className={styles.sliderInput}
                type="range"
                min={2}
                max={6}
                step={1}
                value={topBase}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setTopBase(Number(e.target.value)); handleReset(); }}
              />
              <span className={styles.sliderValue}>{topBase}</span>
            </div>
            <div className={styles.sliderGroup}>
              <label className={styles.sliderLabel}>下底 b</label>
              <input
                className={styles.sliderInput}
                type="range"
                min={4}
                max={9}
                step={1}
                value={bottomBase}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setBottomBase(Number(e.target.value)); handleReset(); }}
              />
              <span className={styles.sliderValue}>{bottomBase}</span>
            </div>
            <div className={styles.sliderGroup}>
              <label className={styles.sliderLabel}>高 h</label>
              <input
                className={styles.sliderInput}
                type="range"
                min={3}
                max={6}
                step={1}
                value={height}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setHeight(Number(e.target.value)); handleReset(); }}
              />
              <span className={styles.sliderValue}>{height}</span>
            </div>
          </div>

          {/* Progress slider + buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderTop: '1px solid #f1f5f9', paddingTop: '10px', flexWrap: 'wrap' }}>
            <button
              className="btn btn-primary"
              onClick={handlePlay}
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              <span>{isPlaying ? '暂停' : progress >= 100 ? '重新播放' : '一键播放推导'}</span>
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

            <div className={styles.sliderGroup} style={{ flex: 1, minWidth: '200px' }}>
              <label className={styles.sliderLabel}>推导进度</label>
              <input
                className={styles.sliderInput}
                type="range"
                min={0}
                max={100}
                step={1}
                value={progress}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setIsPlaying(false); setProgress(Number(e.target.value)); }}
              />
              <span className={styles.sliderValue}>{progress}%</span>
            </div>

            {isComplete && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#15803d', fontWeight: 700, fontSize: '0.82rem' }}>
                <CheckCircle2 size={16} />
                推导完成！
              </span>
            )}
          </div>

          {/* Formula derivation card */}
          <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'stretch' }}>
              <div style={{ flex: 1, minWidth: '200px', background: '#eff6ff', borderRadius: '8px', padding: '12px', border: '1px solid #bfdbfe' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1e40af', marginBottom: '6px' }}>平行四边形面积</div>
                <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#1d4ed8', fontFamily: 'monospace' }}>
                  {`(a + b) × h = (${topBase} + ${bottomBase}) × ${height} = ${paraArea}`}
                </div>
              </div>
              <div style={{ flex: 1, minWidth: '200px', background: '#fef3c7', borderRadius: '8px', padding: '12px', border: '2px solid #f59e0b' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#b45309', marginBottom: '6px' }}>
                  ⭐ 梯形面积公式（为什么要 ÷ 2？）
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#92400e', fontFamily: 'monospace' }}>
                  {`(a + b) × h ÷ 2 = ${areaResult}`}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#92400e', marginTop: '4px' }}>
                  因为两个完全相同的梯形拼成了平行四边形，所以一个梯形的面积是平行四边形的一半！
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}