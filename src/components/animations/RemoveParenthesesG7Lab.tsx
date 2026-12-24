'use client';

import React, { useState } from 'react';

export default function RemoveParenthesesG7Lab() {
  const [coeff, setCoeff] = useState<number>(-3);
  const [expanded, setExpanded] = useState<boolean>(true);

  const t1 = coeff * 2;
  const t2 = coeff * -1;
  const t3 = coeff * 4;
  const isNeg = coeff < 0;

  const fmtSign = (v: number, first: boolean) => {
    if (first) return `${v}`;
    return v >= 0 ? ` + ${v}` : ` - ${Math.abs(v)}`;
  };

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {[1, 2, -1, -2, -3].map((k) => (
            <button
              key={k}
              onClick={() => setCoeff(k)}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                border: coeff === k ? `1.5px solid ${k < 0 ? '#dc2626' : '#059669'}` : '1px solid #cbd5e1',
                background: coeff === k ? (k < 0 ? '#dc2626' : '#059669') : '#f8fafc',
                color: coeff === k ? '#fff' : '#0f172a',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              括号前系数：{k > 0 ? `+${k}` : k}
            </button>
          ))}
        </div>
        <button
          onClick={() => setExpanded((e) => !e)}
          style={{ padding: '6px 14px', borderRadius: 999, border: 'none', background: '#0f172a', color: '#fff', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
        >
          {expanded ? '收起括号' : '一键去括号'}
        </button>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 18, border: '1px solid #e2e8f0', textAlign: 'center', marginBottom: 12 }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#0f172a' }}>
          <span style={{ color: isNeg ? '#dc2626' : '#059669' }}>{coeff === 1 ? '+' : coeff === -1 ? '-' : coeff}</span>
          (2x - y + 4)
        </div>
        {expanded && (
          <div style={{ marginTop: 12, fontSize: 22, fontWeight: 800, color: '#1d4ed8' }}>
            = {fmtSign(t1, true)}x{fmtSign(t2, false)}y{fmtSign(t3, false)}
          </div>
        )}
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: isNeg ? '#fef2f2' : '#ecfdf5', color: isNeg ? '#991b1b' : '#065f46', fontSize: 13.5 }}>
        {isNeg
          ? `⚠ 括号前是负数（${coeff}）：括号里 3 项（+2x、-y、+4）全部变号，并且都要乘以 ${Math.abs(coeff)}，绝不能漏乘常数项 4！`
          : `✓ 括号前是正数（+${coeff}）：括号里各项符号全部保持不变，直接乘以 ${coeff}。`}
      </div>
    </div>
  );
}
