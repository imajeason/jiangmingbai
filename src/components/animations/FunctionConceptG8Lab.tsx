'use client';

import React, { useState } from 'react';

type CurveKey = 'linear' | 'quad' | 'notFunc';

export default function FunctionConceptG8Lab() {
  const [curve, setCurve] = useState<CurveKey>('notFunc');
  const [scanX, setScanX] = useState<number>(2);

  // Plane centered at (184, 146), scale 24px/unit
  const ox = 184;
  const oy = 146;
  const sc = 24;
  const mapX = (x: number) => ox + x * sc;
  const mapY = (y: number) => oy - y * sc;

  const isFunc = curve !== 'notFunc';

  const hits: number[] = [];
  if (curve === 'linear') hits.push(0.5 * scanX + 0.5);
  else if (curve === 'quad') hits.push(0.35 * scanX * scanX - 1.5);
  else if (curve === 'notFunc' && scanX >= 0) {
    const r = Math.sqrt(scanX * 1.8);
    hits.push(r);
    if (r > 0.01) hits.push(-r);
  }

  const buildCurve = () => {
    if (curve === 'linear') {
      return `${mapX(-3.8)},${mapY(-1.4)} ${mapX(3.8)},${mapY(2.4)}`;
    }
    if (curve === 'quad') {
      return Array.from({ length: 41 }, (_, i) => {
        const x = -3.4 + i * 0.17;
        const y = 0.35 * x * x - 1.5;
        return `${mapX(x)},${mapY(y)}`;
      }).join(' ');
    }
    return Array.from({ length: 41 }, (_, i) => {
      const y = -2.6 + i * 0.13;
      const x = (y * y) / 1.8;
      return `${mapX(x)},${mapY(y)}`;
    }).join(' ');
  };

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#1e293b">
          函数垂直线检验仪：任意竖直线 x = c 至多只有【1 个交点】才是函数！
        </text>

        {/* Coordinate plane */}
        <rect x={36} y={42} width={296} height={196} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <line x1={52} y1={oy} x2={318} y2={oy} stroke="#334155" strokeWidth={1.8} />
        <line x1={ox} y1={52} x2={ox} y2={228} stroke="#334155" strokeWidth={1.8} />
        <text x={322} y={oy + 4} fontSize={11.5} fontWeight={800} fill="#334155">x</text>
        <text x={ox + 6} y={58} fontSize={11.5} fontWeight={800} fill="#334155">y</text>

        <polyline fill="none" stroke="#2563eb" strokeWidth={3} points={buildCurve()} />

        {/* Vertical scanner line x = scanX */}
        <line x1={mapX(scanX)} y1={52} x2={mapX(scanX)} y2={228} stroke="#e11d48" strokeWidth={2.2} strokeDasharray="5 3" />
        {hits.map((hy, idx) => (
          <g key={idx}>
            <line x1={ox} y1={mapY(hy)} x2={mapX(scanX)} y2={mapY(hy)} stroke={hits.length > 1 ? '#e11d48' : '#16a34a'} strokeWidth={1.4} strokeDasharray="3 3" />
            <circle cx={mapX(scanX)} cy={mapY(hy)} r={6} fill={hits.length > 1 ? '#e11d48' : '#16a34a'} stroke="#ffffff" strokeWidth={2} />
          </g>
        ))}

        {/* Right verdict panel (generous width 276px, clean font sizes, zero overflow!) */}
        <rect
          x={348}
          y={42}
          width={276}
          height={196}
          rx={12}
          fill={isFunc ? '#dcfce7' : '#fff1f2'}
          stroke={isFunc ? '#16a34a' : '#e11d48'}
          strokeWidth={2}
        />
        <text x={486} y={72} textAnchor="middle" fontSize={14.5} fontWeight={900} fill={isFunc ? '#15803d' : '#be123c'}>
          {curve === 'linear' && 'y = 0.5x + 0.5（一对一）'}
          {curve === 'quad' && 'y = 0.35x² - 1.5（多对一）'}
          {curve === 'notFunc' && 'y² = 1.8x（一对多！）'}
        </text>
        <text x={486} y={102} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e293b">
          当前扫描 x = {scanX}：交点数 = {hits.length} 个
        </text>
        <text x={486} y={134} textAnchor="middle" fontSize={14.5} fontWeight={900} fill={isFunc ? '#15803d' : '#e11d48'}>
          {isFunc ? '✓ 是函数（y 值唯一确定）' : '✗ 不是函数（一个 x 配两个 y）'}
        </text>
        <text x={486} y={162} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#334155">
          {hits.length === 0
            ? '此处无交点（不在定义域内）'
            : hits.length === 1
            ? `唯一输出：y = ${hits[0].toFixed(2)}`
            : `冲突输出：y₁ = +${hits[0].toFixed(2)}，y₂ = ${hits[1].toFixed(2)}`}
        </text>
        <text x={486} y={192} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#475569">
          {curve === 'quad'
            ? '不同 x 可以对应同一个 y（多对一合法）'
            : curve === 'notFunc'
            ? '一个 x 吐出两个 y，违背“唯一确定”！'
            : '每个 x 只锁死一个 y，完全满足定义！'}
        </text>
        <text x={486} y={220} textAnchor="middle" fontSize={12} fontWeight={900} fill="#0369a1">
          口诀：一对一✓ · 多对一✓ · 一对多✗
        </text>

        <rect x={36} y={248} width={588} height={28} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={267} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1e40af">
          拖动下方滑块左右移动红色扫描线，观察交点映射到 y 轴的个数与数值！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {([
          { k: 'linear' as const, l: '直线（一对一 ✓）' },
          { k: 'quad' as const, l: '抛物线（多对一 ✓）' },
          { k: 'notFunc' as const, l: '横抛物线 y²=x（一对多 ✗）' },
        ]).map((it) => (
          <button
            key={it.k}
            type="button"
            onClick={() => setCurve(it.k)}
            style={{
              padding: '5px 10px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: curve === it.k ? (it.k === 'notFunc' ? '#e11d48' : '#16a34a') : '#cbd5e1',
              background: curve === it.k ? (it.k === 'notFunc' ? '#e11d48' : '#16a34a') : '#ffffff',
              color: curve === it.k ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 12.5,
              cursor: 'pointer',
            }}
          >
            {it.l}
          </button>
        ))}

        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#be123c' }}>
          扫描线 x = {scanX}
          <input type="range" min={-3} max={3} step={0.5} value={scanX} onChange={(e) => setScanX(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
