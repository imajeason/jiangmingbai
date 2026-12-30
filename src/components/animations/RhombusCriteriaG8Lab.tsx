'use client';

import React, { useState } from 'react';

const ITEMS = [
  { id: 'rh1', label: '① ▱ + 邻边相等', ok: true, desc: '定义法：在平行四边形前提下，只要有一组邻边相等 ⇒ 必为菱形！' },
  { id: 'rh2', label: '② ▱ + 对角线垂直', ok: true, desc: '对角线法：在平行四边形前提下，对角线互相垂直（自然平分）⇒ 必为菱形！' },
  { id: 'rh3', label: '③ 四边形 + 四边相等', ok: true, desc: '边长法：无需先证平行四边形，四条边全相等直接就是菱形！' },
  { id: 'trap', label: '④ 拖动体验：垂直但不平分（反例）', ok: false, desc: '⚠️ 拖动下方滑块让交点偏离中点：对角线仍垂直，却变成风筝形而非菱形！' },
];

export default function RhombusCriteriaG8Lab() {
  const [idx, setIdx] = useState<number>(3);
  // Vertical offset of horizontal diagonal intersection (-32..32); 0 = exact midpoint => Rhombus!
  const [offsetY, setOffsetY] = useState<number>(-22);

  const c = ITEMS[idx];
  const isTrapMode = idx === 3;
  const activeOffset = isTrapMode ? offsetY : 0;
  const isRhombus = !isTrapMode || activeOffset === 0;

  const cx = 166;
  const topY = 66;
  const botY = 186;
  const midY = (topY + botY) / 2; // 126
  const crossY = midY + activeOffset;
  const halfW = 72;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#1e293b">
          菱形判定互动实验：对角线必须【既垂直又互相平分】，缺一即成风筝形！
        </text>

        {/* Left interactive geometry box */}
        <rect x={36} y={44} width={260} height={164} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <polygon
          points={`${cx},${topY} ${cx + halfW},${crossY} ${cx},${botY} ${cx - halfW},${crossY}`}
          fill={isRhombus ? 'rgba(16,185,129,0.18)' : 'rgba(225,29,72,0.16)'}
          stroke={isRhombus ? '#059669' : '#e11d48'}
          strokeWidth={2.8}
        />
        {/* Perpendicular diagonals */}
        <line x1={cx - halfW} y1={crossY} x2={cx + halfW} y2={crossY} stroke={isRhombus ? '#059669' : '#e11d48'} strokeWidth={2} strokeDasharray="4 3" />
        <line x1={cx} y1={topY} x2={cx} y2={botY} stroke={isRhombus ? '#059669' : '#e11d48'} strokeWidth={2} strokeDasharray="4 3" />
        <rect x={cx} y={crossY - 10} width={10} height={10} fill="none" stroke="#1e293b" strokeWidth={1.5} />
        <circle cx={cx} cy={crossY} r={4.5} fill={isRhombus ? '#059669' : '#e11d48'} />

        {/* Segment length labels on vertical diagonal */}
        <text x={cx - 8} y={(topY + crossY) / 2 + 4} textAnchor="end" fontSize={11} fontWeight={800} fill="#1d4ed8">
          上={Math.round((crossY - topY) / 10)}
        </text>
        <text x={cx - 8} y={(crossY + botY) / 2 + 4} textAnchor="end" fontSize={11} fontWeight={800} fill="#047857">
          下={Math.round((botY - crossY) / 10)}
        </text>
        <text x={cx} y={200} textAnchor="middle" fontSize={12} fontWeight={900} fill={isRhombus ? '#047857' : '#be123c'}>
          {isRhombus ? '✓ 四边相等：菱形' : '✗ 上短下长：风筝形'}
        </text>

        {/* Right diagnosis card */}
        <rect
          x={312}
          y={44}
          width={312}
          height={164}
          rx={12}
          fill={isRhombus ? '#dcfce7' : '#fff1f2'}
          stroke={isRhombus ? '#16a34a' : '#e11d48'}
          strokeWidth={2}
        />
        <text x={468} y={76} textAnchor="middle" fontSize={14.5} fontWeight={900} fill={isRhombus ? '#15803d' : '#be123c'}>
          {c.label}
        </text>
        <text x={468} y={110} textAnchor="middle" fontSize={14} fontWeight={900} fill={isRhombus ? '#047857' : '#e11d48'}>
          {isRhombus ? '✓ 判定成立：必为菱形！' : '✗ 判定不成立（仅垂直不平分）'}
        </text>
        <text x={468} y={144} textAnchor="middle" fontSize={12} fontWeight={700} fill="#334155">
          {isTrapMode
            ? activeOffset === 0
              ? '交点正好在中点（上=下=6），四边相等变成菱形！'
              : `交点偏离中点（上=${Math.round((crossY - topY) / 10)} ≠ 下=${Math.round((botY - crossY) / 10)}）`
            : '从平行四边形出发补 1 条，或直接证四边相等'}
        </text>
        <text x={468} y={176} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={isRhombus ? '#065f46' : '#9f1239'}>
          {isRhombus ? '三大判定：▱+邻边等 | ▱+对角线⊥ | 四边等' : '记住：必须“对角线互相垂直且平分”才是菱形！'}
        </text>

        <rect x={36} y={222} width={588} height={46} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={250} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">{c.desc}</text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {ITEMS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            style={{
              padding: '5px 10px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: idx === i ? (item.ok ? '#16a34a' : '#e11d48') : '#cbd5e1',
              background: idx === i ? (item.ok ? '#16a34a' : '#e11d48') : '#ffffff',
              color: idx === i ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 12.5,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}

        {isTrapMode && (
          <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 700, color: '#be123c' }}>
            移交点：
            <input type="range" min={-30} max={30} step={10} value={offsetY} onChange={(e) => setOffsetY(Number(e.target.value))} />
          </label>
        )}
      </div>
    </div>
  );
}
