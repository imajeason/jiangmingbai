'use client';

import React, { useState } from 'react';

export default function InterestRateLab() {
  const [principal, setPrincipal] = useState<number>(10000);
  const [ratePct, setRatePct] = useState<number>(2.5);
  const [years, setYears] = useState<number>(3);

  const interest = Math.round(principal * (ratePct / 100) * years * 100) / 100;
  const totalBack = Math.round((principal + interest) * 100) / 100;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>本金：{principal.toLocaleString()} 元</div>
          <input type="range" min={1000} max={50000} step={1000} value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>年利率：{ratePct.toFixed(1)}%</div>
          <input type="range" min={1.0} max={5.0} step={0.5} value={ratePct} onChange={(e) => setRatePct(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>存期：{years} 年</div>
          <input type="range" min={1} max={5} value={years} onChange={(e) => setYears(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      {/* Stacked bar visual */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>
          到期一共取回 = 本金 + 利息
        </div>
        <div style={{ display: 'flex', height: 32, borderRadius: 8, overflow: 'hidden', border: '1px solid #cbd5e1' }}>
          <div
            style={{
              width: `${(principal / totalBack) * 100}%`,
              background: '#3b82f6',
              color: '#fff',
              fontSize: 12.5,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            本金 {principal.toLocaleString()}
          </div>
          <div
            style={{
              width: `${(interest / totalBack) * 100}%`,
              background: '#f59e0b',
              color: '#78350f',
              fontSize: 11.5,
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: 52,
            }}
          >
            +{interest.toLocaleString()}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
        <div style={{ background: '#fffbeb', borderRadius: 10, padding: 12, border: '1px solid #fde68a', fontSize: 13.5, color: '#92400e' }}>
          <div style={{ fontWeight: 700 }}>利息 = 本金 × 利率 × 存期</div>
          <div style={{ marginTop: 4 }}>{principal} × {ratePct}% × {years} = <strong>{interest.toLocaleString()} 元</strong></div>
        </div>
        <div style={{ background: '#eff6ff', borderRadius: 10, padding: 12, border: '1px solid #bfdbfe', fontSize: 13.5, color: '#1e3a8a' }}>
          <div style={{ fontWeight: 700 }}>到期取回总钱数（别忘加本金！）</div>
          <div style={{ marginTop: 4 }}>{principal} + {interest} = <strong>{totalBack.toLocaleString()} 元</strong></div>
        </div>
      </div>
    </div>
  );
}
