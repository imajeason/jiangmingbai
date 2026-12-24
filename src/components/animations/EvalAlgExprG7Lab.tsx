'use client';

import React, { useState } from 'react';

export default function EvalAlgExprG7Lab() {
  const [xVal, setXVal] = useState<number>(-2);
  const [yVal, setYVal] = useState<number>(3);

  const term1 = xVal * xVal;
  const term2 = -2 * xVal * yVal;
  const total = term1 + term2 + 1;
  const xStr = xVal < 0 ? `(${xVal})` : `${xVal}`;
  const yStr = yVal < 0 ? `(${yVal})` : `${yVal}`;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#1e3a8a', marginBottom: 4 }}>输入 x = {xVal}</div>
          <input type="range" min={-5} max={5} value={xVal} onChange={(e) => setXVal(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#065f46', marginBottom: 4 }}>输入 y = {yVal}</div>
          <input type="range" min={-5} max={5} value={yVal} onChange={(e) => setYVal(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      {/* Substitution machine */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 16, border: '1px solid #e2e8f0', textAlign: 'center', marginBottom: 12 }}>
        <div style={{ fontSize: 13, color: '#64748b' }}>代数式求值机</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', margin: '4px 0' }}>x² - 2xy + 1</div>
        <div style={{ fontSize: 15, color: '#1d4ed8', fontWeight: 700, marginTop: 8 }}>
          代入：{xStr}² - 2 × {xStr} × {yStr} + 1
        </div>
        <div style={{ fontSize: 16, color: '#047857', fontWeight: 800, marginTop: 6 }}>
          = {term1} {term2 >= 0 ? `+ ${term2}` : `- ${Math.abs(term2)}`} + 1 = <span style={{ fontSize: 22 }}>{total}</span>
        </div>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: xVal < 0 ? '#fef3c7' : '#eff6ff', color: xVal < 0 ? '#92400e' : '#1e3a8a', fontSize: 13.5 }}>
        {xVal < 0
          ? `⚠ 负数穿括号！x = ${xVal} 代入 x² 必须写成 (${xVal})² = ${term1}，绝不能写成 -${Math.abs(xVal)}² = -${term1}！`
          : '提示：如果把 x 拖到负数，观察代入时自动加上的“括号外套”！'}
      </div>
    </div>
  );
}
