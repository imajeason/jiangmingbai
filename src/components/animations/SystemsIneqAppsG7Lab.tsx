'use client';

import React, { useState } from 'react';

export default function SystemsIneqAppsG7Lab() {
  // Classic dorm allocation problem:
  // If 4 students per room -> 19 students left without room => total students = 4x + 19
  // If 6 students per room -> last room is neither empty nor full => 0 < (4x + 19) - 6(x - 1) < 6
  // => 0 < 25 - 2x < 6 => 19 < 2x < 25 => 9.5 < x < 12.5 => x ∈ {10, 11, 12}
  const [rooms, setRooms] = useState<number>(11);

  const totalStudents = 4 * rooms + 19;
  const fullRoomsStudents = 6 * (rooms - 1);
  const lastRoomCount = totalStudents - fullRoomsStudents;
  const valid = lastRoomCount > 0 && lastRoomCount < 6;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          不等式组经典模型：分宿舍“最后一间住不满也不空”
        </text>

        {/* Problem statement */}
        <rect x={36} y={40} width={588} height={42} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={66} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#1e40af">
          若每间住 4 人，余 19 人（总人数 = 4x+19）；若每间住 6 人，则最后一间“住不满也不空”！
        </text>

        {/* Visual rooms: first (x-1) rooms packed with 6, last room highlighted */}
        <rect x={36} y={96} width={356} height={92} rx={10} fill="#ffffff" stroke="#cbd5e1" />
        <text x={214} y={118} textAnchor="middle" fontSize={13} fontWeight={800} fill="#334155">
          前 {rooms - 1} 间宿舍（每间住满 6 人）
        </text>
        <text x={214} y={146} textAnchor="middle" fontSize={16} fontWeight={900} fill="#1d4ed8">
          已住人数 = 6 × ({rooms} - 1) = {fullRoomsStudents} 人
        </text>
        <text x={214} y={172} textAnchor="middle" fontSize={12} fontWeight={600} fill="#64748b">
          总人数 = 4 × {rooms} + 19 = {totalStudents} 人
        </text>

        {/* Last room box */}
        <rect
          x={408}
          y={96}
          width={216}
          height={92}
          rx={10}
          fill={valid ? '#dcfce7' : '#fff1f2'}
          stroke={valid ? '#16a34a' : '#e11d48'}
          strokeWidth={2.2}
        />
        <text x={516} y={118} textAnchor="middle" fontSize={13} fontWeight={800} fill={valid ? '#15803d' : '#be123c'}>
          第 {rooms} 间（最后一间）
        </text>
        <text x={516} y={150} textAnchor="middle" fontSize={18} fontWeight={900} fill={valid ? '#15803d' : '#be123c'}>
          {lastRoomCount} 人
        </text>
        <text x={516} y={174} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={valid ? '#047857' : '#be123c'}>
          {lastRoomCount <= 0
            ? '✗ ≤ 0 人（空房或不够住！）'
            : lastRoomCount >= 6
            ? '✗ ≥ 6 人（住满或超载了！）'
            : '✓ 满足 0 < 人数 < 6！'}
        </text>

        {/* Inequality system bar */}
        <rect x={36} y={202} width={588} height={68} rx={10} fill="#fefce8" stroke="#fde047" />
        <text x={330} y={228} textAnchor="middle" fontSize={14} fontWeight={800} fill="#854d0e">
          双边不等式组：0 &lt; (4x + 19) - 6(x - 1) &lt; 6   ⇒   9.5 &lt; x &lt; 12.5
        </text>
        <text x={330} y={254} textAnchor="middle" fontSize={13} fontWeight={800} fill="#047857">
          全部合法整数方案：x = 10 间（59人）、x = 11 间（63人）、x = 12 间（67人）
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {[8, 9, 10, 11, 12, 13, 14].map((v) => {
          const isOk = v >= 10 && v <= 12;
          return (
            <button
              key={v}
              type="button"
              onClick={() => setRooms(v)}
              style={{
                padding: '5px 11px',
                borderRadius: 8,
                border: '1px solid',
                borderColor: rooms === v ? (isOk ? '#16a34a' : '#e11d48') : '#cbd5e1',
                background: rooms === v ? (isOk ? '#16a34a' : '#e11d48') : '#ffffff',
                color: rooms === v ? '#ffffff' : '#334155',
                fontWeight: 700,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              x={v}间
            </button>
          );
        })}
        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          拖动试探房间数 x = {rooms}
          <input type="range" min={8} max={14} step={1} value={rooms} onChange={(e) => setRooms(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
