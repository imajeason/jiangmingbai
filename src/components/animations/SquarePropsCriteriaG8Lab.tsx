'use client';

import React, { useState } from 'react';

type ModeKey = 'rect2sq' | 'rhom2sq';

export default function SquarePropsCriteriaG8Lab() {
  const [mode, setMode] = useState<ModeKey>('rect2sq');
  const [widthRatio, setWidthRatio] = useState<number>(1.5); // 1.0 => Square!
  const [angleDeg, setAngleDeg] = useState<number>(60); // 90 => Square!

  const isSq = mode === 'rect2sq' ? Math.abs(widthRatio - 1) < 0.01 : angleDeg === 90;

  // Shape coordinates in left box [36..336] x [44..224]
  const cx = 186;
  const cy = 136;
  const side = 96;

  // For rect2sq: width = side * widthRatio, height = side
  const rw = side * widthRatio;
  const rh = side;

  // For rhom2sq: side = 104, acute angle = angleDeg
  const rSide = 104;
  const rad = (angleDeg * Math.PI) / 180;
  const dx = rSide * Math.cos(rad);
  const dy = rSide * Math.sin(rad);
  const bx = cx - (rSide + dx) / 2;
  const by = cy + dy / 2;
  const pB = [bx, by];
  const pC = [bx + rSide, by];
  const pA = [bx + dx, by - dy];
  const pD = [bx + rSide + dx, by - dy];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#1e293b">
          正方形动态升级台：把矩形调成“邻边相等”，或把菱形扳成“90°”，瞬间变正方形！
        </text>

        {/* Left dynamic morphing stage */}
        <rect x={36} y={44} width={300} height={184} rx={12} fill="#ffffff" stroke={isSq ? '#f59e0b' : '#cbd5e1'} strokeWidth={isSq ? 2.5 : 1.4} />

        {mode === 'rect2sq' ? (
          <g>
            <rect
              x={cx - rw / 2}
              y={cy - rh / 2}
              width={rw}
              height={rh}
              fill={isSq ? 'rgba(245,158,11,0.22)' : 'rgba(37,99,235,0.14)'}
              stroke={isSq ? '#d97706' : '#2563eb'}
              strokeWidth={3}
            />
            <line x1={cx - rw / 2} y1={cy - rh / 2} x2={cx + rw / 2} y2={cy + rh / 2} stroke={isSq ? '#d97706' : '#94a3b8'} strokeWidth={1.8} strokeDasharray="4 3" />
            <line x1={cx + rw / 2} y1={cy - rh / 2} x2={cx - rw / 2} y2={cy + rh / 2} stroke={isSq ? '#d97706' : '#94a3b8'} strokeWidth={1.8} strokeDasharray="4 3" />
            <text x={cx} y={cy - rh / 2 - 8} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1d4ed8">长 = {(widthRatio * 6).toFixed(1)}</text>
            <text x={cx - rw / 2 - 8} y={cy + 4} textAnchor="end" fontSize={12} fontWeight={800} fill="#047857">宽=6</text>
          </g>
        ) : (
          <g>
            <polygon
              points={`${pA[0]},${pA[1]} ${pD[0]},${pD[1]} ${pC[0]},${pC[1]} ${pB[0]},${pB[1]}`}
              fill={isSq ? 'rgba(245,158,11,0.22)' : 'rgba(16,185,129,0.16)'}
              stroke={isSq ? '#d97706' : '#059669'}
              strokeWidth={3}
            />
            <line x1={pA[0]} y1={pA[1]} x2={pC[0]} y2={pC[1]} stroke={isSq ? '#d97706' : '#94a3b8'} strokeWidth={1.8} strokeDasharray="4 3" />
            <line x1={pB[0]} y1={pB[1]} x2={pD[0]} y2={pD[1]} stroke={isSq ? '#d97706' : '#94a3b8'} strokeWidth={1.8} strokeDasharray="4 3" />
            <text x={pB[0] + 18} y={pB[1] - 10} fontSize={12} fontWeight={900} fill={isSq ? '#b45309' : '#047857'}>{angleDeg}°</text>
          </g>
        )}

        <text x={cx} y={218} textAnchor="middle" fontSize={12.5} fontWeight={900} fill={isSq ? '#b45309' : '#475569'}>
          {isSq ? '✨ 升级成功：正方形（4条对称轴，45°对角线！）' : mode === 'rect2sq' ? '当前：普通矩形（把长调成 6.0 试试！）' : '当前：普通菱形（把角调成 90° 试试！）'}
        </text>

        {/* Right summary box */}
        <rect x={352} y={44} width={272} height={184} rx={12} fill={isSq ? '#fefce8' : '#ffffff'} stroke={isSq ? '#f59e0b' : '#cbd5e1'} strokeWidth={isSq ? 2 : 1.4} />
        <text x={488} y={74} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">
          {mode === 'rect2sq' ? '路线①：矩形 → 正方形' : '路线②：菱形 → 正方形'}
        </text>
        <text x={370} y={104} fontSize={12.5} fontWeight={700} fill="#334155">
          {mode === 'rect2sq' ? '已有基因：四个角全是 90°' : '已有基因：四条边全部相等'}
        </text>
        <text x={370} y={132} fontSize={12.5} fontWeight={800} fill="#1d4ed8">
          {mode === 'rect2sq' ? '补菱形条件：邻边相等 或 对角线⊥' : '补矩形条件：一角 90° 或 对角线相等'}
        </text>
        <rect x={368} y={148} width={240} height={64} rx={8} fill="#ffffff" stroke="#e2e8f0" />
        <text x={488} y={170} textAnchor="middle" fontSize={12} fontWeight={800} fill="#047857">家族包含关系：</text>
        <text x={488} y={194} textAnchor="middle" fontSize={12} fontWeight={900} fill="#be123c">正方形 = 矩形 ∩ 菱形</text>

        <rect x={36} y={240} width={588} height={34} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={262} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">
          正方形兼有平行四边形、矩形、菱形全部性质：四边等、四角 90°、对角线相等且垂直平分！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setMode('rect2sq')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: mode === 'rect2sq' ? '#2563eb' : '#cbd5e1',
            background: mode === 'rect2sq' ? '#2563eb' : '#ffffff',
            color: mode === 'rect2sq' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          路线①：矩形变正方形
        </button>
        <button
          type="button"
          onClick={() => setMode('rhom2sq')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: mode === 'rhom2sq' ? '#059669' : '#cbd5e1',
            background: mode === 'rhom2sq' ? '#059669' : '#ffffff',
            color: mode === 'rhom2sq' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          路线②：菱形变正方形
        </button>

        {mode === 'rect2sq' ? (
          <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#1d4ed8' }}>
            调矩形长 = {(widthRatio * 6).toFixed(1)}（宽=6）
            <input type="range" min={1} max={1.8} step={0.1} value={widthRatio} onChange={(e) => setWidthRatio(Number(e.target.value))} />
          </label>
        ) : (
          <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#047857' }}>
            调菱形内角 = {angleDeg}°
            <input type="range" min={50} max={90} step={5} value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} />
          </label>
        )}
      </div>
    </div>
  );
}
