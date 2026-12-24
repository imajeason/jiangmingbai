'use client';

import React, { useState } from 'react';

export default function RationalMulLawsLab() {
  const [factors, setFactors] = useState<number[]>([-2, 3, -4, -1, 5]);

  const toggleSign = (i: number) => {
    setFactors((prev) => prev.map((v, idx) => (idx === i ? (v === 0 ? 2 : -v) : v)));
  };

  const toggleZero = (i: number) => {
    setFactors((prev) => prev.map((v, idx) => (idx === i ? (v === 0 ? 2 : 0) : v)));
  };

  const hasZero = factors.some((v) => v === 0);
  const negCount = factors.filter((v) => v < 0).length;
  const prod = factors.reduce((p, v) => p * v, 1);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a', marginBottom: 10 }}>
        点击任意因数切换正负号（或设为 0），观察“奇负偶正”与“见 0 得 0”！
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'center', background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0', marginBottom: 14 }}>
        {factors.map((v, i) => (
          <React.Fragment key={i}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'center' }}>
              <button
                onClick={() => toggleSign(i)}
                style={{
                  minWidth: 54,
                  padding: '8px 10px',
                  borderRadius: 10,
                  border: v < 0 ? '2px solid #dc2626' : v === 0 ? '2px solid #64748b' : '2px solid #2563eb',
                  background: v < 0 ? '#fee2e2' : v === 0 ? '#e2e8f0' : '#dbeafe',
                  color: v < 0 ? '#991b1b' : v === 0 ? '#334155' : '#1e3a8a',
                  fontSize: 16,
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                {v > 0 ? `+${v}` : v}
              </button>
              <button
                onClick={() => toggleZero(i)}
                style={{ fontSize: 11, color: '#64748b', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
              >
                {v === 0 ? '恢复非零' : '改为 0'}
              </button>
            </div>
            {i < factors.length - 1 && <span style={{ fontSize: 18, fontWeight: 800, color: '#64748b' }}>×</span>}
          </React.Fragment>
        ))}
        <span style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>=</span>
        <span style={{ fontSize: 22, fontWeight: 800, color: hasZero ? '#475569' : prod > 0 ? '#059669' : '#dc2626' }}>
          {prod > 0 ? `+${prod}` : prod}
        </span>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: hasZero ? '#f1f5f9' : negCount % 2 === 0 ? '#dcfce7' : '#fef2f2', color: hasZero ? '#334155' : negCount % 2 === 0 ? '#166534' : '#991b1b', fontSize: 13.5, lineHeight: 1.6 }}>
        {hasZero ? (
          <strong>第一步查到有因数 0 → 整串连乘结果直接为 0，不用再算后面的了！</strong>
        ) : (
          <>
            <strong>非零连乘口诀（奇负偶正）：</strong>共有 <strong>{negCount}</strong> 个负因数（{negCount % 2 === 0 ? '偶数个 → 积为正 +' : '奇数个 → 积为负 -'}），绝对值相乘 = {Math.abs(prod)}，所以积为 <strong>{prod > 0 ? `+${prod}` : prod}</strong>！
          </>
        )}
      </div>
    </div>
  );
}
