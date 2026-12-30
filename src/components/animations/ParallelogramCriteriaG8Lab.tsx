'use client';

import React, { useState } from 'react';

interface CritItem {
  id: string;
  label: string;
  ok: boolean;
  desc: string;
}

const CRITERIA: CritItem[] = [
  { id: 'c1', label: '① 两组对边分别平行', ok: true, desc: 'AB ∥ CD 且 AD ∥ BC ⇒ 平行四边形（定义法，最基本）' },
  { id: 'c2', label: '② 两组对边分别相等', ok: true, desc: 'AB = CD 且 AD = BC ⇒ 平行四边形（连对角线用 SSS 证明）' },
  { id: 'c3', label: '③ 一组对边平行且相等', ok: true, desc: 'AB ∥ CD 且 AB = CD ⇒ 平行四边形（必须是同一组对边！最常用！）' },
  { id: 'c4', label: '④ 对角线互相平分', ok: true, desc: 'OA = OC 且 OB = OD ⇒ 平行四边形（对角线题首选！）' },
  { id: 'c5', label: '⑤ 两组对角分别相等', ok: true, desc: '∠A = ∠C 且 ∠B = ∠D ⇒ 平行四边形（利用四边形内角和 360° 推平行）' },
  { id: 'trap', label: '❌ 一组平行，另一组相等', ok: false, desc: '⚠️ 高频陷阱反例：AD ∥ BC 且 AB = CD 可以拼出【等腰梯形】，绝不是平行四边形！' },
];

export default function ParallelogramCriteriaG8Lab() {
  const [idx, setIdx] = useState<number>(5);
  const c = CRITERIA[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          平行四边形五大判定定理 vs 最高频反例“等腰梯形”！
        </text>

        {/* Left shape illustration */}
        <rect x={44} y={48} width={236} height={152} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        {c.ok ? (
          <g>
            <polygon points="104,78 244,78 214,174 74,174" fill="rgba(16,185,129,0.2)" stroke="#059669" strokeWidth={3} />
            <text x={160} y={132} textAnchor="middle" fontSize={14} fontWeight={900} fill="#047857">✓ 必为 ▱ABCD</text>
          </g>
        ) : (
          <g>
            {/* Isosceles trapezoid counterexample! */}
            <polygon points="116,78 208,78 248,174 76,174" fill="rgba(225,29,72,0.18)" stroke="#e11d48" strokeWidth={3} />
            <text x={162} y={70} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#1d4ed8">上底 ∥ 下底</text>
            <text x={82} y={128} fontSize={11.5} fontWeight={800} fill="#be123c">左腰=右腰</text>
            <text x={162} y={138} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#be123c">等腰梯形！</text>
          </g>
        )}

        {/* Right diagnosis card */}
        <rect
          x={298}
          y={48}
          width={326}
          height={152}
          rx={12}
          fill={c.ok ? '#dcfce7' : '#fff1f2'}
          stroke={c.ok ? '#16a34a' : '#e11d48'}
          strokeWidth={2}
        />
        <text x={461} y={84} textAnchor="middle" fontSize={16} fontWeight={900} fill={c.ok ? '#15803d' : '#be123c'}>
          {c.label}
        </text>
        <text x={461} y={126} textAnchor="middle" fontSize={13} fontWeight={800} fill="#334155">
          {c.ok ? '✓ 合法判定定理！可直接推出 ▱ABCD' : '✗ 无法判定平行四边形！'}
        </text>
        <text x={461} y={166} textAnchor="middle" fontSize={12} fontWeight={700} fill={c.ok ? '#065f46' : '#9f1239'}>
          {c.ok ? '记忆分类：从边找(3条)、从角找(1条)、从对角线找(1条)' : '必须“同一组对边”既平行又相等才行！'}
        </text>

        <rect x={44} y={214} width={580} height={50} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={334} y={244} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e40af">{c.desc}</text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12, alignItems: 'center' }}>
        {CRITERIA.map((item, i) => (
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
      </div>
    </div>
  );
}
