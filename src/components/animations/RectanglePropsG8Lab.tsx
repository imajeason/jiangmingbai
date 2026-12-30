'use client';

import React, { useState } from 'react';

export default function RectanglePropsG8Lab() {
  const [w, setW] = useState<number>(8);
  const [h, setH] = useState<number>(6);

  const diag = Math.hypot(w, h);
  const halfDiag = diag / 2;
  const sc = 20;
  const rw = w * sc;
  const rh = h * sc;
  const rx = 180 - rw / 2;
  const ry = 136 - rh / 2;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          矩形独有两大特权：① 四个角全是 90°；② 对角线【相等】且互相平分（OA=OB=OC=OD）！
        </text>

        {/* Rectangle */}
        <rect x={rx} y={ry} width={rw} height={rh} fill="rgba(59,130,246,0.12)" stroke="#2563eb" strokeWidth={2.8} />
        {/* Diagonals */}
        <line x1={rx} y1={ry} x2={rx + rw} y2={ry + rh} stroke="#e11d48" strokeWidth={2.4} />
        <line x1={rx + rw} y1={ry} x2={rx} y2={ry + rh} stroke="#16a34a" strokeWidth={2.4} />
        <circle cx={180} cy={136} r={5} fill="#1e293b" />

        {/* Right angle marks */}
        <rect x={rx} y={ry} width={10} height={10} fill="none" stroke="#2563eb" strokeWidth={1.6} />
        <rect x={rx + rw - 10} y={ry + rh - 10} width={10} height={10} fill="none" stroke="#2563eb" strokeWidth={1.6} />

        <text x={rx - 10} y={ry - 6} fontSize={12.5} fontWeight={900} fill="#1d4ed8">A</text>
        <text x={rx + rw + 6} y={ry - 6} fontSize={12.5} fontWeight={900} fill="#1d4ed8">D</text>
        <text x={rx - 10} y={ry + rh + 14} fontSize={12.5} fontWeight={900} fill="#1d4ed8">B</text>
        <text x={rx + rw + 6} y={ry + rh + 14} fontSize={12.5} fontWeight={900} fill="#1d4ed8">C</text>
        <text x={180} y={124} textAnchor="middle" fontSize={12} fontWeight={900} fill="#1e293b">O</text>

        {/* Right property readout */}
        <rect x={346} y={48} width={280} height={180} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={486} y={76} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">矩形 ABCD 实时参数</text>
        <text x={364} y={106} fontSize={13} fontWeight={800} fill="#1d4ed8">长 = {w}，宽 = {h}，面积 = {w * h}</text>
        <text x={364} y={134} fontSize={13.5} fontWeight={900} fill="#be123c">
          对角线 AC = BD = √({w}²+{h}²) = {diag.toFixed(2)}
        </text>
        <text x={364} y={162} fontSize={13} fontWeight={800} fill="#047857">
          四段相等：OA = OB = OC = OD = {halfDiag.toFixed(2)}
        </text>
        <text x={364} y={194} fontSize={12} fontWeight={700} fill="#475569">
          ∴ △OAB、△OBC、△OCD、△OAD 全是等腰三角形！
        </text>
        <text x={364} y={214} fontSize={11.5} fontWeight={700} fill="#b45309">
          特例：若 ∠AOB = 60°，则 △OAB 直接是等边三角形！
        </text>

        <rect x={36} y={240} width={588} height={34} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={262} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">
          对比一般平行四边形：矩形多出“四角 90°”与“对角线相等”，且拥有 2 条对称轴！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#1d4ed8' }}>
          长 = {w}
          <input type="range" min={5} max={10} step={1} value={w} onChange={(e) => setW(Number(e.target.value))} />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#047857' }}>
          宽 = {h}
          <input type="range" min={3} max={7} step={1} value={h} onChange={(e) => setH(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
