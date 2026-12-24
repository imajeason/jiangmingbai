'use client';

import React, { useState } from 'react';

export default function RationalDivG7Lab() {
  const [a, setA] = useState<number>(-12);
  const [b, setB] = useState<number>(-4);
  const [asMul, setAsMul] = useState<boolean>(true);

  const safeB = b === 0 ? 1 : b;
  const quotient = Math.round((a / safeB) * 100) / 100;
  const sameSign = (a > 0 && safeB > 0) || (a < 0 && safeB < 0);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#1e3a8a', marginBottom: 4 }}>被除数 a = {a}</div>
          <input type="range" min={-24} max={24} step={2} value={a} onChange={(e) => setA(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#92400e', marginBottom: 4 }}>除数 b = {safeB}（≠ 0）</div>
          <input
            type="range"
            min={-6}
            max={6}
            value={safeB}
            onChange={(e) => {
              const v = Number(e.target.value);
              setB(v === 0 ? (safeB > 0 ? -1 : 1) : v);
            }}
            style={{ width: '100%' }}
          />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 16, border: '1px solid #e2e8f0', textAlign: 'center', marginBottom: 12 }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#0f172a' }}>
          {asMul ? (
            <>({a}) ÷ ({safeB}) = ({a}) × ({safeB > 0 ? `1/${safeB}` : `-1/${Math.abs(safeB)}`}) = <span style={{ color: '#059669' }}>{quotient}</span></>
          ) : (
            <>({a}) ÷ ({safeB}) = <span style={{ color: '#059669' }}>{quotient}</span></>
          )}
        </div>
        <button
          onClick={() => setAsMul((m) => !m)}
          style={{ marginTop: 10, padding: '6px 14px', borderRadius: 999, border: 'none', background: '#0f172a', color: '#fff', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
        >
          {asMul ? '切换为直接定号相除' : '切换为“乘倒数”形式'}
        </button>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, lineHeight: 1.6 }}>
        <div>
          <strong>符号判断：</strong>
          {a === 0 ? '0 除以任何非零数都得 0。' : sameSign ? '同号得正（+）' : '异号得负（-）'}，绝对值相除 {Math.abs(a)} ÷ {Math.abs(safeB)} = {Math.abs(quotient)}。
        </div>
        <div style={{ fontSize: 12.5, color: '#b91c1c', marginTop: 4 }}>
          ⚠ <strong>避坑提醒：</strong>除法没有分配律！12 ÷ (1/2 + 1/3) 必须先算括号内 5/6，结果是 14.4，绝不能拆成 12÷1/2 + 12÷1/3！
        </div>
      </div>
    </div>
  );
}
