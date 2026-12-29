'use client';

import React, { useState } from 'react';

export default function LowCarbonLifeG7Lab() {
  // Weekly commute (7 days, 20 km round trip per day):
  // Driving fuel car: 0.2 kg/km * 20 km = 4.0 kg CO2 / day
  // Bus: 0.05 kg/km * 20 km = 1.0 kg CO2 / day
  // Target weekly commute CO2 <= 16 kg -> 4x + 1*(7-x) <= 16 => 3x <= 9 => x <= 3 days driving!
  const [driveDays, setDriveDays] = useState<number>(3);
  const busDays = 7 - driveDays;

  const driveCO2 = driveDays * 4;
  const busCO2 = busDays * 1;
  const totalCO2 = driveCO2 + busCO2;
  const target = 16;
  const ok = totalCO2 <= target;

  // Bar scaling (max 28 kg)
  const mapW = (kg: number) => (kg / 28) * 380;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          低碳出行不等式模型：每周通勤碳排放如何控制在 16 kg 以内？
        </text>

        {/* Parameters banner */}
        <rect x={36} y={40} width={588} height={40} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={65} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#065f46">
          往返 20 km/天：燃油车 4 kg CO₂/天，公交车 1 kg CO₂/天；一周 7 天共开 x 天车，坐 (7-x) 天公交
        </text>

        {/* Chart area */}
        <rect x={36} y={92} width={588} height={110} rx={10} fill="#ffffff" stroke="#cbd5e1" />
        <text x={54} y={118} fontSize={13} fontWeight={800} fill="#334155">燃油车 ({driveDays}天)</text>
        <rect x={162} y={102} width={Math.max(4, mapW(driveCO2))} height={22} rx={5} fill="#f97316" />
        <text x={172 + mapW(driveCO2)} y={118} fontSize={12.5} fontWeight={800} fill="#c2410c">{driveCO2} kg</text>

        <text x={54} y={150} fontSize={13} fontWeight={800} fill="#334155">公交车 ({busDays}天)</text>
        <rect x={162} y={134} width={Math.max(4, mapW(busCO2))} height={22} rx={5} fill="#10b981" />
        <text x={172 + mapW(busCO2)} y={150} fontSize={12.5} fontWeight={800} fill="#047857">{busCO2} kg</text>

        <text x={54} y={184} fontSize={13} fontWeight={900} fill="#1e293b">本周总碳排</text>
        <rect x={162} y={168} width={Math.max(4, mapW(totalCO2))} height={24} rx={5} fill={ok ? '#0284c7' : '#e11d48'} />
        <text x={172 + mapW(totalCO2)} y={185} fontSize={13} fontWeight={900} fill={ok ? '#0369a1' : '#be123c'}>{totalCO2} kg</text>

        {/* Red target line at 16 kg */}
        <line x1={162 + mapW(target)} y1={96} x2={162 + mapW(target)} y2={198} stroke="#e11d48" strokeWidth={2} strokeDasharray="5 3" />
        <text x={162 + mapW(target)} y={109} textAnchor="middle" fontSize={11} fontWeight={800} fill="#e11d48">目标红线 16kg</text>

        {/* Inequality conclusion */}
        <rect
          x={36}
          y={214}
          width={588}
          height={56}
          rx={10}
          fill={ok ? '#dcfce7' : '#fff1f2'}
          stroke={ok ? '#16a34a' : '#e11d48'}
        />
        <text x={330} y={238} textAnchor="middle" fontSize={14} fontWeight={900} fill={ok ? '#15803d' : '#be123c'}>
          列不等式：4x + 1×(7 - x) ≤ 16  ⇒  3x ≤ 9  ⇒  x ≤ 3（每周最多开 3 天燃油车）
        </text>
        <text x={330} y={258} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#334155">
          当前选择：开 {driveDays} 天车 + 乘 {busDays} 天公交 = {totalCO2} kg CO₂ —— {ok ? '✓ 达标！比全开车减排 ' + (28 - totalCO2) + ' kg' : '✗ 超标 ' + (totalCO2 - target) + ' kg，需增加绿色出行天数！'}
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDriveDays(d)}
            style={{
              padding: '5px 10px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: driveDays === d ? (d <= 3 ? '#16a34a' : '#e11d48') : '#cbd5e1',
              background: driveDays === d ? (d <= 3 ? '#16a34a' : '#e11d48') : '#ffffff',
              color: driveDays === d ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            开车{d}天
          </button>
        ))}
        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          开车天数 x = {driveDays}
          <input type="range" min={0} max={7} step={1} value={driveDays} onChange={(e) => setDriveDays(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
