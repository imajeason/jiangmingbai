'use client';

import React, { useState } from 'react';
import { Sparkles, ArrowRight, RotateCw, FlipHorizontal } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type Mode = 'translate' | 'rotate' | 'reflect';

export default function ShapeTransformLab() {
  const [mode, setMode] = useState<Mode>('translate');
  const [shiftCells, setShiftCells] = useState(4);
  const [rotDeg, setRotDeg] = useState<0 | 90 | 180>(90);
  const [reflected, setReflected] = useState(true);

  const cell = 28;
  const ox = 40;
  const oy = 24;

  // L-shaped base triangle in grid units relative to (1,1)
  const basePts = [
    [0, 0],
    [2, 0],
    [0, 2],
  ];

  const toPx = (gx: number, gy: number) => `${ox + gx * cell},${oy + gy * cell}`;

  const renderShape = (pts: [number, number][], fill: string, stroke: string, dashed?: boolean) => (
    <polygon
      points={pts.map(([x, y]) => toPx(x, y)).join(' ')}
      fill={fill}
      stroke={stroke}
      strokeWidth={2.5}
      strokeDasharray={dashed ? '5 3' : undefined}
      strokeLinejoin="round"
    />
  );

  // Transform around pivot (6, 3) for rotate
  const origShift: [number, number][] = basePts.map(([x, y]) => [x + 1, y + 1]);
  const transPts: [number, number][] = origShift.map(([x, y]) => [x + shiftCells, y]);

  const pivot: [number, number] = [6, 3];
  const rotOrig: [number, number][] = [
    [6, 1],
    [8, 3],
    [6, 3],
  ];
  const rad = (rotDeg * Math.PI) / 180;
  const rotPts: [number, number][] = rotOrig.map(([x, y]) => {
    const dx = x - pivot[0];
    const dy = y - pivot[1];
    return [pivot[0] + Math.round(dx * Math.cos(rad) - dy * Math.sin(rad)), pivot[1] + Math.round(dx * Math.sin(rad) + dy * Math.cos(rad))];
  });

  const axisX = 6;
  const symOrig: [number, number][] = [
    [3, 1],
    [5, 2],
    [3, 4],
  ];
  const symPts: [number, number][] = symOrig.map(([x, y]) => [axisX + (axisX - x), y]);

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>图形的运动 · 方格纸三要素台</span>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        {[
          { k: 'translate' as const, label: '平移', icon: <ArrowRight size={15} /> },
          { k: 'rotate' as const, label: '旋转', icon: <RotateCw size={15} /> },
          { k: 'reflect' as const, label: '轴对称', icon: <FlipHorizontal size={15} /> },
        ].map((b) => (
          <button key={b.k} onClick={() => setMode(b.k)} style={{
            flex: 1, padding: '7px 0', borderRadius: 8, border: mode === b.k ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: mode === b.k ? '#dbeafe' : '#fff', color: mode === b.k ? '#1e40af' : '#334155',
            fontWeight: 700, fontSize: 13.5, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 4,
          }}>{b.icon} {b.label}</button>
        ))}
      </div>

      {mode === 'translate' && (
        <div style={{ marginBottom: 10 }}>
          <label style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>
            向右平移格数（数对应点！）：<span style={{ color: '#2563eb' }}>{shiftCells} 格</span>
            <input type="range" min={1} max={7} value={shiftCells} onChange={(e) => setShiftCells(+e.target.value)} style={{ width: '100%' }} />
          </label>
        </div>
      )}
      {mode === 'rotate' && (
        <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
          {([0, 90, 180] as const).map((deg) => (
            <button key={deg} onClick={() => setRotDeg(deg)} style={{
              padding: '5px 12px', borderRadius: 6, border: rotDeg === deg ? '2px solid #f59e0b' : '1px solid #cbd5e1',
              background: rotDeg === deg ? '#fef3c7' : '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer',
            }}>顺时针 {deg}°</button>
          ))}
        </div>
      )}
      {mode === 'reflect' && (
        <div style={{ marginBottom: 10 }}>
          <button onClick={() => setReflected((r) => !r)} style={{
            padding: '5px 14px', borderRadius: 6, border: '2px solid #7c3aed',
            background: reflected ? '#ede9fe' : '#fff', color: '#6d28d9', fontWeight: 700, fontSize: 13, cursor: 'pointer',
          }}>{reflected ? '隐藏镜像图形' : '画出对称图形'}</button>
        </div>
      )}

      <svg viewBox="0 0 420 210" width="100%" style={{ maxHeight: 230, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        {/* Grid */}
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={`v${i}`} x1={ox + i * cell} y1={oy} x2={ox + i * cell} y2={oy + 6 * cell} stroke="#e2e8f0" strokeWidth={1} />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={`h${i}`} x1={ox} y1={oy + i * cell} x2={ox + 12 * cell} y2={oy + i * cell} stroke="#e2e8f0" strokeWidth={1} />
        ))}

        {mode === 'translate' && (
          <>
            {renderShape(origShift, '#dbeafe', '#2563eb', true)}
            {renderShape(transPts, 'rgba(16,185,129,0.45)', '#059669')}
            <circle cx={ox + 1 * cell} cy={oy + 1 * cell} r={4} fill="#dc2626" />
            <circle cx={ox + (1 + shiftCells) * cell} cy={oy + 1 * cell} r={4} fill="#dc2626" />
            <line x1={ox + 1 * cell} y1={oy + 1 * cell} x2={ox + (1 + shiftCells) * cell - 4} y2={oy + 1 * cell} stroke="#dc2626" strokeWidth={2} strokeDasharray="4 2" />
          </>
        )}
        {mode === 'rotate' && (
          <>
            {renderShape(rotOrig, '#dbeafe', '#2563eb', true)}
            {renderShape(rotPts, 'rgba(249,115,22,0.45)', '#ea580c')}
            <circle cx={ox + pivot[0] * cell} cy={oy + pivot[1] * cell} r={5} fill="#dc2626" />
            <text x={ox + pivot[0] * cell - 10} y={oy + pivot[1] * cell + 16} textAnchor="end" fontSize={11} fontWeight={700} fill="#dc2626">中心O</text>
          </>
        )}
        {mode === 'reflect' && (
          <>
            <line x1={ox + axisX * cell} y1={oy - 6} x2={ox + axisX * cell} y2={oy + 6 * cell + 6} stroke="#7c3aed" strokeWidth={2.5} strokeDasharray="5 3" />
            {renderShape(symOrig, '#dbeafe', '#2563eb')}
            {reflected && renderShape(symPts, 'rgba(124,58,237,0.4)', '#7c3aed')}
          </>
        )}
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe', fontSize: 13, color: '#1e40af' }}>
        💡 <b>三要素口诀：</b>平移看「<b>方向 + 格数</b>」（数对应点！）；旋转看「<b>中心 + 方向 + 角度</b>」；轴对称看「<b>到对称轴距离相等</b>」。
      </div>
    </div>
  );
}
