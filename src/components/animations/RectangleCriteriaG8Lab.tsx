'use client';

import React, { useState } from 'react';

const ITEMS = [
  { id: 'r1', label: '① 平行四边形 + 1个直角', ok: true, desc: '定义法：先证是平行四边形，再找 1 个 90° 角 ⇒ 必为矩形！' },
  { id: 'r2', label: '② 平行四边形 + 对角线相等', ok: true, desc: '对角线法：在平行四边形前提下，只要 AC = BD ⇒ 必为矩形！' },
  { id: 'r3', label: '③ 普通四边形 + 3个直角', ok: true, desc: '角度法：不用先证平行四边形！有 3 个直角，第 4 个必为 90° ⇒ 矩形！' },
  { id: 'trap', label: '❌ 普通四边形 + 对角线相等', ok: false, desc: '⚠️ 最高频扣分坑：只说“对角线相等的四边形”，等腰梯形也满足，绝不是矩形！' },
];

export default function RectangleCriteriaG8Lab() {
  const [idx, setIdx] = useState<number>(3);
  const c = ITEMS[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          矩形的判定安检仪：看清前提是“平行四边形”还是“普通四边形”！
        </text>

        <rect x={44} y={48} width={236} height={152} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        {c.ok ? (
          <g>
            <rect x={82} y={76} width={160} height={96} fill="rgba(16,185,129,0.18)" stroke="#059669" strokeWidth={3} />
            <line x1={82} y1={76} x2={242} y2={172} stroke="#059669" strokeDasharray="4 3" strokeWidth={1.6} />
            <line x1={242} y1={76} x2={82} y2={172} stroke="#059669" strokeDasharray="4 3" strokeWidth={1.6} />
            <text x={162} y={130} textAnchor="middle" fontSize={14} fontWeight={900} fill="#047857">✓ 必为矩形</text>
          </g>
        ) : (
          <g>
            <polygon points="116,78 208,78 248,172 76,172" fill="rgba(225,29,72,0.16)" stroke="#e11d48" strokeWidth={3} />
            <line x1={116} y1={78} x2={248} y2={172} stroke="#e11d48" strokeDasharray="4 3" strokeWidth={2} />
            <line x1={208} y1={78} x2={76} y2={172} stroke="#e11d48" strokeDasharray="4 3" strokeWidth={2} />
            <text x={162} y={144} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#be123c">等腰梯形（对角线相等！）</text>
          </g>
        )}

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
        <text x={461} y={86} textAnchor="middle" fontSize={15.5} fontWeight={900} fill={c.ok ? '#15803d' : '#be123c'}>{c.label}</text>
        <text x={461} y={128} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#334155">
          {c.ok ? '✓ 判定成立！' : '✗ 判定不成立（缺少“互相平分”前提！）'}
        </text>
        <text x={461} y={168} textAnchor="middle" fontSize={12} fontWeight={700} fill={c.ok ? '#065f46' : '#9f1239'}>
          {c.ok ? '记住升级阶梯：四边形 →(3直角) 矩形；平行四边形 →(1直角/等对角线) 矩形' : '改为“对角线互相平分且相等的四边形”才正确！'}
        </text>

        <rect x={44} y={214} width={580} height={50} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={334} y={244} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e40af">{c.desc}</text>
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
      </div>
    </div>
  );
}
