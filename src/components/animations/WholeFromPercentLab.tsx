'use client';

import React, { useState } from 'react';

export default function WholeFromPercentLab() {
  const [part, setPart] = useState<number>(160);
  const [pct, setPct] = useState<number>(80);

  const whole = Math.round((part / (pct / 100)) * 100) / 100;
  const maxVal = Math.max(whole, part, 1);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>已知部分量（如现价/已读页数）：{part}</div>
          <input type="range" min={20} max={240} step={20} value={part} onChange={(e) => setPart(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>对应的百分率：{pct}%</div>
          <input type="range" min={10} max={90} step={10} value={pct} onChange={(e) => setPct(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#1e3a8a', marginBottom: 6 }}>
          未知的单位“1”（100%）→ 反推结果：<strong>{whole}</strong>
        </div>
        <div style={{ height: 28, background: '#93c5fd', borderRadius: 8, border: '1.5px dashed #1d4ed8', width: `${(whole / maxVal) * 100}%`, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12.5, fontWeight: 800, color: '#1e3a8a' }}>
          {whole}
        </div>

        <div style={{ fontSize: 13, fontWeight: 700, color: '#065f46', marginBottom: 6 }}>
          已知部分量：{part}（占单位“1”的 {pct}%）
        </div>
        <div style={{ height: 28, background: '#10b981', borderRadius: 8, width: `${(part / maxVal) * 100}%`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12.5, fontWeight: 800, color: '#fff', transition: 'width 0.2s' }}>
          {part}
        </div>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, lineHeight: 1.6 }}>
        <div><strong>除法反推：</strong>单位“1” = {part} ÷ {pct}% = {part} ÷ {(pct / 100).toFixed(2).replace(/0$/, '')} = <strong>{whole}</strong></div>
        <div style={{ fontSize: 12.5, color: '#475569' }}><strong>方程验算：</strong>设单位“1”为 x，x × {pct}% = {part} → x = {whole} ✓</div>
      </div>
    </div>
  );
}
