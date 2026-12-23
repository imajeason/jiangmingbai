'use client';

import React, { useState } from 'react';

export default function FindingPercentagesLab() {
  const [scene, setScene] = useState<'attendance' | 'salt'>('attendance');
  const [part, setPart] = useState<number>(36);
  const [rest, setRest] = useState<number>(4);

  const total = part + rest;
  const rate = total > 0 ? Math.round((part / total) * 1000) / 10 : 0;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        <button
          onClick={() => {
            setScene('attendance');
            setPart(36);
            setRest(4);
          }}
          style={{
            padding: '6px 14px',
            borderRadius: 999,
            border: scene === 'attendance' ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
            background: scene === 'attendance' ? '#2563eb' : '#f8fafc',
            color: scene === 'attendance' ? '#fff' : '#0f172a',
            fontSize: 13,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          出勤率（出勤 ÷ 总人数）
        </button>
        <button
          onClick={() => {
            setScene('salt');
            setPart(20);
            setRest(80);
          }}
          style={{
            padding: '6px 14px',
            borderRadius: 999,
            border: scene === 'salt' ? '1.5px solid #059669' : '1px solid #cbd5e1',
            background: scene === 'salt' ? '#059669' : '#f8fafc',
            color: scene === 'salt' ? '#fff' : '#0f172a',
            fontSize: 13,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          含盐率（盐 ÷ 盐水总质量！）
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>
            {scene === 'attendance' ? `出勤人数：${part} 人` : `盐的质量：${part} g`}
          </div>
          <input type="range" min={1} max={scene === 'attendance' ? 50 : 50} value={part} onChange={(e) => setPart(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>
            {scene === 'attendance' ? `缺勤人数：${rest} 人` : `水的质量：${rest} g`}
          </div>
          <input type="range" min={0} max={scene === 'attendance' ? 20 : 150} value={rest} onChange={(e) => setRest(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', height: 30, borderRadius: 8, overflow: 'hidden', border: '1px solid #cbd5e1', marginBottom: 10 }}>
          <div
            style={{
              width: `${rate}%`,
              background: scene === 'attendance' ? '#3b82f6' : '#10b981',
              color: '#fff',
              fontSize: 12.5,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'width 0.2s',
            }}
          >
            {rate >= 18 ? `${rate}%` : ''}
          </div>
          <div
            style={{
              width: `${100 - rate}%`,
              background: '#e2e8f0',
              color: '#475569',
              fontSize: 12,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'width 0.2s',
            }}
          >
            {100 - rate >= 20 ? `${(100 - rate).toFixed(1)}%` : ''}
          </div>
        </div>
        <div style={{ fontSize: 14, color: '#0f172a', textAlign: 'center' }}>
          {scene === 'attendance' ? (
            <>出勤率 = {part} ÷ ({part} + {rest}) × 100% = {part} ÷ {total} × 100% = <strong style={{ color: '#1d4ed8' }}>{rate}%</strong></>
          ) : (
            <>含盐率 = {part} ÷ ({part} + {rest}) × 100% = {part} ÷ {total} × 100% = <strong style={{ color: '#047857' }}>{rate}%</strong></>
          )}
        </div>
        {scene === 'salt' && (
          <div style={{ marginTop: 8, fontSize: 12.5, color: '#b45309', textAlign: 'center' }}>
            ⚠ 避坑提示：分母是<strong>盐 + 水 = {total} g</strong>，千万不能只除以水（{rest} g）！
          </div>
        )}
      </div>
    </div>
  );
}
