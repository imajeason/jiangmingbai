'use client';

import React, { useState } from 'react';

export default function TransposeSolveEqG7Lab() {
  const [a, setA] = useState<number>(5);
  const [b, setB] = useState<number>(-4);
  const [c, setC] = useState<number>(2);
  const [d, setD] = useState<number>(8);
  const [step, setStep] = useState<number>(0);

  const safeA = a === c ? a + 1 : a;
  const coefX = safeA - c;
  const rhs = d - b;
  const ans = Math.round((rhs / coefX) * 100) / 100;

  const fmtB = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
  const fmtD = d >= 0 ? `+ ${d}` : `- ${Math.abs(d)}`;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 8, fontSize: 12.5 }}>
          <div style={{ fontWeight: 700 }}>左 x 系数：{safeA}</div>
          <input type="range" min={1} max={8} value={safeA} onChange={(e) => { setA(Number(e.target.value)); setStep(0); }} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 8, fontSize: 12.5 }}>
          <div style={{ fontWeight: 700 }}>左常数：{b}</div>
          <input type="range" min={-8} max={8} value={b} onChange={(e) => { setB(Number(e.target.value)); setStep(0); }} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 8, fontSize: 12.5 }}>
          <div style={{ fontWeight: 700 }}>右 x 系数：{c}</div>
          <input type="range" min={-4} max={5} value={c} onChange={(e) => { setC(Number(e.target.value)); setStep(0); }} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 8, fontSize: 12.5 }}>
          <div style={{ fontWeight: 700 }}>右常数：{d}</div>
          <input type="range" min={-8} max={10} value={d} onChange={(e) => { setD(Number(e.target.value)); setStep(0); }} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ padding: '12px 16px', borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0', fontSize: 20, fontWeight: 800, color: '#0f172a', textAlign: 'center' }}>
          {safeA}x {fmtB} = {c}x {fmtD}
        </div>
        <button
          onClick={() => setStep((s) => Math.max(s, 1))}
          style={{ padding: '10px 14px', borderRadius: 10, border: step >= 1 ? '1.5px solid #2563eb' : '1.5px dashed #94a3b8', background: step >= 1 ? '#eff6ff' : '#f8fafc', color: step >= 1 ? '#1e3a8a' : '#64748b', fontSize: 14, fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}
        >
          {step >= 1 ? `① 移项（跨等号必变号！）：${safeA}x ${-c >= 0 ? `+ ${-c}` : `- ${c}`}x = ${d} ${-b >= 0 ? `+ ${-b}` : `- ${b}`}` : '点击展开 ①：移项（未知数移左、常数移右）'}
        </button>
        <button
          onClick={() => setStep((s) => Math.max(s, 2))}
          style={{ padding: '10px 14px', borderRadius: 10, border: step >= 2 ? '1.5px solid #d97706' : '1.5px dashed #94a3b8', background: step >= 2 ? '#fffbeb' : '#f8fafc', color: step >= 2 ? '#92400e' : '#64748b', fontSize: 14, fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}
        >
          {step >= 2 ? `② 合并同类项：${coefX}x = ${rhs}` : '点击展开 ②：合并同类项'}
        </button>
        <button
          onClick={() => setStep(3)}
          style={{ padding: '10px 14px', borderRadius: 10, border: step >= 3 ? '1.5px solid #059669' : '1.5px dashed #94a3b8', background: step >= 3 ? '#ecfdf5' : '#f8fafc', color: step >= 3 ? '#065f46' : '#64748b', fontSize: 14, fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}
        >
          {step >= 3 ? `③ 系数化为 1（两边同除以 ${coefX}）：x = ${rhs} / ${coefX} = ${ans}` : '点击展开 ③：系数化为 1'}
        </button>
      </div>
    </div>
  );
}
