'use client';

import React, { useState } from 'react';

export default function PolySimplifyEvalG7Lab() {
  const [xVal, setXVal] = useState<number>(-2);
  const [yVal, setYVal] = useState<number>(3);
  const [simplified, setSimplified] = useState<boolean>(true);

  // Original: 2(x^2 y + xy) - 3(x^2 y - xy) - 4x^2 y = -5 x^2 y + 5 xy? Wait: 2 - 3 - 4 = -5, let's make x^2 y cancel out!
  // Let's use: 2(x²y + xy) - (2x²y - 3xy) = 5xy (x²y cancels out cleanly!)
  const result = 5 * xVal * yVal;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#1e3a8a', marginBottom: 4 }}>x = {xVal}</div>
          <input type="range" min={-5} max={5} value={xVal} onChange={(e) => setXVal(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#065f46', marginBottom: 4 }}>y = {yVal}</div>
          <input type="range" min={-5} max={5} value={yVal} onChange={(e) => setYVal(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button
          onClick={() => setSimplified(true)}
          style={{ flex: 1, padding: '8px 12px', borderRadius: 10, border: simplified ? '2px solid #059669' : '1px solid #cbd5e1', background: simplified ? '#ecfdf5' : '#f8fafc', color: simplified ? '#065f46' : '#475569', fontSize: 13.5, fontWeight: 700, cursor: 'pointer' }}
        >
          先化简再求值（1 步秒算）
        </button>
        <button
          onClick={() => setSimplified(false)}
          style={{ flex: 1, padding: '8px 12px', borderRadius: 10, border: !simplified ? '2px solid #dc2626' : '1px solid #cbd5e1', background: !simplified ? '#fef2f2' : '#f8fafc', color: !simplified ? '#991b1b' : '#475569', fontSize: 13.5, fontWeight: 700, cursor: 'pointer' }}
        >
          直接硬代（繁琐易错）
        </button>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0', fontSize: 14, lineHeight: 1.8, color: '#0f172a' }}>
        <div><strong>原式：</strong>2(x²y + xy) - (2x²y - 3xy)</div>
        {simplified ? (
          <>
            <div style={{ color: '#1d4ed8', fontWeight: 700 }}>① 去括号：2x²y + 2xy - 2x²y + 3xy</div>
            <div style={{ color: '#047857', fontWeight: 700 }}>② 合并同类项（2x²y 刚好抵消！）：= 5xy</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#059669', marginTop: 4 }}>
              ③ 代入：5 × ({xVal}) × ({yVal}) = {result}
            </div>
          </>
        ) : (
          <>
            <div style={{ color: '#991b1b' }}>
              硬代：2×[({xVal})²×({yVal}) + ({xVal})×({yVal})] - [2×({xVal})²×({yVal}) - 3×({xVal})×({yVal})]
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#475569', marginTop: 4 }}>
              算了半天才得出 = {result}（稍不留神就符号算错！）
            </div>
          </>
        )}
      </div>
    </div>
  );
}
