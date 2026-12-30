'use client';

import React, { useState } from 'react';

export default function ParallelogramPropsG8Lab() {
  const [angleA, setAngleA] = useState<number>(65);
  const angleB = 180 - angleA;

  // Parallelogram ABCD: B(96, 198), C(276, 198), side AB length = 115 at angle `angleA`
  const bx = 96;
  const by = 198;
  const cx = 276;
  const cy = 198;
  const L = 112;
  const rad = (angleA * Math.PI) / 180;
  const ax = bx + L * Math.cos(rad);
  const ay = by - L * Math.sin(rad);
  const dx = ax + (cx - bx);
  const dy = ay;

  const ox = (ax + cx) / 2;
  const oy = (ay + cy) / 2;
  const lenAC = Math.hypot(cx - ax, cy - ay) / 24;
  const lenBD = Math.hypot(dx - bx, dy - by) / 24;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          平行四边形 ▱ABCD 三大性质：对边平行且相等、对角相等邻角互补、对角线互相平分！
        </text>

        {/* Parallelogram */}
        <polygon points={`${ax},${ay} ${dx},${dy} ${cx},${cy} ${bx},${by}`} fill="rgba(59,130,246,0.12)" stroke="#2563eb" strokeWidth={2.8} />
        {/* Diagonals */}
        <line x1={ax} y1={ay} x2={cx} y2={cy} stroke="#e11d48" strokeWidth={2} strokeDasharray="5 3" />
        <line x1={bx} y1={by} x2={dx} y2={dy} stroke="#16a34a" strokeWidth={2} strokeDasharray="5 3" />
        <circle cx={ox} cy={oy} r={5} fill="#1e293b" />

        <text x={ax - 12} y={ay - 6} fontSize={13} fontWeight={900} fill="#1d4ed8">A</text>
        <text x={dx + 8} y={dy - 6} fontSize={13} fontWeight={900} fill="#1d4ed8">D</text>
        <text x={bx - 12} y={by + 14} fontSize={13} fontWeight={900} fill="#1d4ed8">B({angleA}°)</text>
        <text x={cx + 8} y={cy + 14} fontSize={13} fontWeight={900} fill="#1d4ed8">C({angleB}°)</text>
        <text x={ox + 8} y={oy - 6} fontSize={12} fontWeight={900} fill="#1e293b">O</text>

        {/* Right property readout */}
        <rect x={360} y={48} width={266} height={184} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={493} y={76} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">实时性质验证</text>
        <text x={378} y={104} fontSize={12.5} fontWeight={800} fill="#1d4ed8">① 边：AD ∥ BC 且 AD = BC；AB ∥ CD 且 AB = CD</text>
        <text x={378} y={132} fontSize={12.5} fontWeight={800} fill="#047857">
          ② 角：∠B=∠D={angleA}°，∠A=∠C={angleB}°（邻补）
        </text>
        <text x={378} y={160} fontSize={12.5} fontWeight={800} fill="#be123c">
          ③ 对角线互相平分：OA=OC={(lenAC / 2).toFixed(1)}，OB=OD={(lenBD / 2).toFixed(1)}
        </text>
        <rect x={376} y={176} width={236} height={44} rx={8} fill="#fff1f2" stroke="#fda4af" />
        <text x={494} y={196} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#be123c">
          ⚠️ 易错：一般平行四边形对角线一长一短，
        </text>
        <text x={494} y={212} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#be123c">
          既不相等也不垂直（但把面积分成 4 等份！）
        </text>

        <rect x={36} y={244} width={588} height={30} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={264} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">
          拖动倾斜角 ∠B，观察四个内角始终“对角等、邻角补”，O 始终是两条对角线的共同中点！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 700, color: '#1d4ed8', flex: 1 }}>
          拖动倾斜角 ∠B = {angleA}°（∠C 自动互补 = {angleB}°）：
          <input type="range" min={45} max={125} step={5} value={angleA} onChange={(e) => setAngleA(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
