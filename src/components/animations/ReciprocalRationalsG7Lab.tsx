'use client';

import React, { useState } from 'react';

const ITEMS = [
  { label: '-3', a: '-3', b: '-1/3', prod: '1', ok: true, note: '负数的倒数仍是负数（符号不变！），(-3)×(-1/3) = 1。' },
  { label: '-2/5', a: '-2/5', b: '-5/2', prod: '1', ok: true, note: '保留负号，分子分母颠倒：(-2/5)×(-5/2) = 1。' },
  { label: '-1.5', a: '-1.5 (-3/2)', b: '-2/3', prod: '1', ok: true, note: '先化假分数 -3/2，再颠倒得 -2/3！' },
  { label: '1', a: '1', b: '1', prod: '1', ok: true, note: '1 的倒数是它本身。' },
  { label: '-1', a: '-1', b: '-1', prod: '1', ok: true, note: '初中新增！(-1)×(-1) = 1，所以倒数等于本身的数有 1 和 -1 两个！' },
  { label: '0', a: '0', b: '不存在', prod: '✗', ok: false, note: '0 乘任何数都得 0，永远不可能等于 1，所以 0 没有倒数！' },
];

export default function ReciprocalRationalsG7Lab() {
  const [idx, setIdx] = useState<number>(0);
  const cur = ITEMS[idx];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {ITEMS.map((item, i) => (
          <button
            key={item.label}
            onClick={() => setIdx(i)}
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              border: idx === i ? `1.5px solid ${item.ok ? '#2563eb' : '#dc2626'}` : '1px solid #cbd5e1',
              background: idx === i ? (item.ok ? '#2563eb' : '#dc2626') : '#f8fafc',
              color: idx === i ? '#fff' : '#0f172a',
              fontSize: 13.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', justifyContent: 'center', background: '#f8fafc', borderRadius: 12, padding: 18, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <div style={{ padding: '12px 18px', borderRadius: 10, background: '#dbeafe', border: '2px solid #2563eb', color: '#1e3a8a', fontSize: 20, fontWeight: 800 }}>
          {cur.a}
        </div>
        <span style={{ fontSize: 22, fontWeight: 800, color: '#475569' }}>×</span>
        <div style={{ padding: '12px 18px', borderRadius: 10, background: cur.ok ? '#dcfce7' : '#fee2e2', border: `2px solid ${cur.ok ? '#059669' : '#dc2626'}`, color: cur.ok ? '#065f46' : '#991b1b', fontSize: 20, fontWeight: 800 }}>
          {cur.b}
        </div>
        <span style={{ fontSize: 22, fontWeight: 800, color: '#475569' }}>=</span>
        <div style={{ padding: '12px 18px', borderRadius: 10, background: cur.ok ? '#fef3c7' : '#f1f5f9', border: `2px solid ${cur.ok ? '#d97706' : '#94a3b8'}`, color: cur.ok ? '#92400e' : '#64748b', fontSize: 20, fontWeight: 800 }}>
          {cur.prod}
        </div>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: cur.ok ? '#eff6ff' : '#fef2f2', color: cur.ok ? '#1e3a8a' : '#991b1b', fontSize: 13.5 }}>
        <strong>解析：</strong>{cur.note}
      </div>
    </div>
  );
}
