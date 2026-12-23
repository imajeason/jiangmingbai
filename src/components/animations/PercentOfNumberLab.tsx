'use client';

import React, { useState } from 'react';

export default function PercentOfNumberLab() {
  const [total, setTotal] = useState<number>(200);
  const [pct, setPct] = useState<number>(80);

  const part = Math.round(((total * pct) / 100) * 100) / 100;
  const dec = (pct / 100).toFixed(2).replace(/0$/, '');

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>单位“1”总量（如原价）：{total} 元</div>
          <input type="range" min={50} max={500} step={10} value={total} onChange={(e) => setTotal(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>百分率（如打折）：{pct}%</div>
          <input type="range" min={5} max={100} step={5} value={pct} onChange={(e) => setPct(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#1e3a8a', marginBottom: 6 }}>单位“1”：{total} 元（100%）</div>
        <div style={{ height: 28, background: '#bfdbfe', borderRadius: 8, border: '1.5px solid #2563eb', marginBottom: 12 }} />

        <div style={{ fontSize: 13, fontWeight: 700, color: '#065f46', marginBottom: 6 }}>
          其中的 {pct}%（{pct % 10 === 0 && pct < 100 ? `相当于打 ${pct / 10} 折` : `即 ${dec}`}）：<strong>{part} 元</strong>
        </div>
        <div style={{ height: 28, background: '#e2e8f0', borderRadius: 8, overflow: 'hidden', border: '1px solid #cbd5e1' }}>
          <div
            style={{
              width: `${pct}%`,
              height: '100%',
              background: '#10b981',
              color: '#fff',
              fontSize: 12.5,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'width 0.2s',
            }}
          >
            {pct >= 18 ? `${part} 元` : ''}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        <strong>列式计算：</strong>{total} × {pct}% = {total} × {dec} = <strong>{part} 元</strong>
        （提醒：5% = 0.05，千万别错写成 0.5！）
      </div>
    </div>
  );
}
