'use client';

import React, { useState } from 'react';

interface CaseItem {
  expr: string;
  inner: string;
  sign: 'pos' | 'zero' | 'neg';
  result: string;
  explain: string;
}

const CASES: CaseItem[] = [
  { expr: '|5 - 2|', inner: '5 - 2 = 3', sign: 'pos', result: '3', explain: '里面 > 0，直接脱掉绝对值符号！' },
  { expr: '|3 - π|', inner: '3 - 3.14159… < 0', sign: 'neg', result: 'π - 3', explain: '高频考点！里面 < 0，脱掉绝对值后变成相反数 -(3 - π) = π - 3！' },
  { expr: '|a| (当 a < 0)', inner: 'a < 0', sign: 'neg', result: '-a', explain: 'a 本身是负数，所以它的相反数 -a 才是正数！' },
  { expr: '|a - 2| (当 a < 2)', inner: 'a - 2 < 0', sign: 'neg', result: '2 - a', explain: '因为 a < 2，所以 a - 2 < 0，去绝对值得 -(a - 2) = 2 - a！' },
  { expr: '|x - 2| + |y + 3| = 0', inner: '两项都 ≥ 0', sign: 'zero', result: 'x = 2, y = -3', explain: '非负数之和为 0 ⇒ 每一项都必须为 0：x - 2 = 0 且 y + 3 = 0！' },
];

export default function AbsValueSimplifyLab() {
  const [idx, setIdx] = useState<number>(1);
  const [aVal, setAVal] = useState<number>(-3);

  const cur = CASES[idx];
  const exprVal = Math.abs(aVal - 2);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
        {CASES.map((c, i) => (
          <button
            key={c.expr}
            onClick={() => setIdx(i)}
            style={{
              padding: '6px 12px',
              borderRadius: 999,
              border: idx === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: idx === i ? '#2563eb' : '#f8fafc',
              color: idx === i ? '#fff' : '#0f172a',
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {c.expr}
          </button>
        ))}
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 16, border: '1px solid #e2e8f0', marginBottom: 14 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 800 }}>
          <span style={{ color: '#1e3a8a' }}>{cur.expr}</span>
          <span style={{ color: '#64748b' }}>→</span>
          <span style={{ padding: '4px 12px', borderRadius: 8, background: cur.sign === 'neg' ? '#fee2e2' : cur.sign === 'pos' ? '#dcfce7' : '#fef3c7', color: cur.sign === 'neg' ? '#991b1b' : cur.sign === 'pos' ? '#166534' : '#92400e', fontSize: 14 }}>
            判断内部：{cur.inner}
          </span>
          <span style={{ color: '#64748b' }}>→</span>
          <span style={{ color: '#059669' }}>{cur.result}</span>
        </div>
        <div style={{ marginTop: 10, textAlign: 'center', fontSize: 13.5, color: '#334155' }}>{cur.explain}</div>
      </div>

      <label style={{ display: 'block', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 12, fontSize: 13.5, color: '#1e3a8a' }}>
        <div style={{ fontWeight: 700, marginBottom: 6 }}>
          动手验证 |a - 2|：当 a = {aVal} 时，a - 2 = {aVal - 2}（{aVal - 2 >= 0 ? '≥ 0，取 a - 2' : '< 0，取 2 - a'}），结果 = <strong>{exprVal}</strong>
        </div>
        <input type="range" min={-5} max={7} value={aVal} onChange={(e) => setAVal(Number(e.target.value))} style={{ width: '100%' }} />
      </label>
    </div>
  );
}
