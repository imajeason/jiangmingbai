'use client';

import React, { useState } from 'react';

const CHECKS = [
  { stmt: '若 a = b，则 a + 5 = b + 5', valid: true, note: '性质 1：两边同时加 5，等式仍然成立 ✓' },
  { stmt: '若 a = b，则 ac = bc', valid: true, note: '性质 2：两边同时乘同一个数 c（就算 c=0 也成立！）✓' },
  { stmt: '若 ac = bc，则 a = b', valid: false, note: '超级陷阱！当 c = 0 时，2×0 = 5×0，但 2 ≠ 5！必须标明 c ≠ 0 才成立 ✗' },
  { stmt: '若 a/c = b/c，则 a = b', valid: true, note: '分母出现 c 已经隐含 c ≠ 0，两边同乘 c 一定得 a = b ✓' },
  { stmt: '若 a = b，则 a/(x²+1) = b/(x²+1)', valid: true, note: '因为 x² + 1 ≥ 1 > 0 永远不为 0，放心同除 ✓' },
];

export default function EqualityPropsG7Lab() {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [opVal, setOpVal] = useState<number>(3);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ background: '#eff6ff', borderRadius: 12, padding: 14, border: '1px solid #bfdbfe', marginBottom: 14 }}>
        <div style={{ fontSize: 13.5, fontWeight: 700, color: '#1e3a8a', marginBottom: 8 }}>
          天平演练：已知 a = b = 6，两边同时操作 c = {opVal}
        </div>
        <input type="range" min={-4} max={6} value={opVal} onChange={(e) => setOpVal(Number(e.target.value))} style={{ width: '100%', marginBottom: 8 }} />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 13, color: '#1e3a8a' }}>
          <span>同加：{6 + opVal} = {6 + opVal} ✓</span>
          <span>同乘：{6 * opVal} = {6 * opVal} ✓</span>
          <span style={{ color: opVal === 0 ? '#dc2626' : '#047857', fontWeight: 700 }}>
            同除：{opVal === 0 ? '禁止除以 0！' : `${(6 / opVal).toFixed(2).replace(/\.?0+$/, '')} = ${(6 / opVal).toFixed(2).replace(/\.?0+$/, '')} ✓`}
          </span>
        </div>
      </div>

      <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>
        中考/期中高频判断题（点击判断对错）：
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {CHECKS.map((item, i) => {
          const picked = answers[i];
          const answered = picked !== undefined;
          const ok = answered && picked === item.valid;
          return (
            <div key={i} style={{ border: '1px solid #e2e8f0', borderRadius: 10, padding: '10px 12px', background: '#f8fafc' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 14.5, fontWeight: 700, color: '#0f172a' }}>{item.stmt}</span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    onClick={() => setAnswers((p) => ({ ...p, [i]: true }))}
                    style={{ padding: '4px 10px', borderRadius: 8, border: picked === true ? '1.5px solid #059669' : '1px solid #cbd5e1', background: picked === true ? '#dcfce7' : '#fff', color: '#065f46', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
                  >
                    一定成立
                  </button>
                  <button
                    onClick={() => setAnswers((p) => ({ ...p, [i]: false }))}
                    style={{ padding: '4px 10px', borderRadius: 8, border: picked === false ? '1.5px solid #dc2626' : '1px solid #cbd5e1', background: picked === false ? '#fee2e2' : '#fff', color: '#991b1b', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
                  >
                    不一定
                  </button>
                </div>
              </div>
              {answered && (
                <div style={{ marginTop: 6, fontSize: 12.5, color: ok ? '#166534' : '#991b1b' }}>
                  {ok ? '答对了！' : '掉坑啦：'}{item.note}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
