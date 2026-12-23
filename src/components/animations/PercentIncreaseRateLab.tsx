'use client';

import React, { useState } from 'react';

export default function PercentIncreaseRateLab() {
  const [bVal, setBVal] = useState<number>(40); // 乙（基准）
  const [aVal, setAVal] = useState<number>(50); // 甲

  const diff = aVal - bVal;
  const absDiff = Math.abs(diff);
  const aVsB = Math.round((absDiff / bVal) * 1000) / 10;
  const bVsA = Math.round((absDiff / aVal) * 1000) / 10;
  const maxBar = Math.max(aVal, bVal, 1);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#1e3a8a', marginBottom: 4 }}>甲的值（新值）：{aVal}</div>
          <input type="range" min={10} max={100} step={5} value={aVal} onChange={(e) => setAVal(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#92400e', marginBottom: 4 }}>乙的值（原值）：{bVal}</div>
          <input type="range" min={10} max={100} step={5} value={bVal} onChange={(e) => setBVal(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <span style={{ width: 54, fontSize: 13, fontWeight: 700, color: '#1d4ed8' }}>甲 {aVal}</span>
          <div style={{ flex: 1, height: 26, background: '#e2e8f0', borderRadius: 6, overflow: 'hidden' }}>
            <div style={{ width: `${(aVal / maxBar) * 100}%`, height: '100%', background: '#3b82f6', transition: 'width 0.2s' }} />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 54, fontSize: 13, fontWeight: 700, color: '#b45309' }}>乙 {bVal}</span>
          <div style={{ flex: 1, height: 26, background: '#e2e8f0', borderRadius: 6, overflow: 'hidden' }}>
            <div style={{ width: `${(bVal / maxBar) * 100}%`, height: '100%', background: '#f59e0b', transition: 'width 0.2s' }} />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
        <div style={{ background: '#eff6ff', borderRadius: 10, padding: 12, border: '1px solid #bfdbfe', fontSize: 13.5, color: '#1e3a8a' }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>甲比乙{diff >= 0 ? '多' : '少'}百分之几？（基准=乙）</div>
          <div>{absDiff} ÷ <strong>{bVal}</strong> × 100% = <strong>{aVsB}%</strong></div>
        </div>
        <div style={{ background: '#fffbeb', borderRadius: 10, padding: 12, border: '1px solid #fde68a', fontSize: 13.5, color: '#92400e' }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>乙比甲{diff >= 0 ? '少' : '多'}百分之几？（基准=甲）</div>
          <div>{absDiff} ÷ <strong>{aVal}</strong> × 100% = <strong>{bVsA}%</strong></div>
        </div>
      </div>

      {diff !== 0 && (
        <div style={{ marginTop: 10, padding: '8px 12px', borderRadius: 8, background: '#fef2f2', color: '#991b1b', fontSize: 12.5, textAlign: 'center' }}>
          ⚠ 注意：两个百分比<strong>不相等</strong>（{aVsB}% ≠ {bVsA}%），因为“比”字后面的<strong>单位“1”不同</strong>！
        </div>
      )}
    </div>
  );
}
