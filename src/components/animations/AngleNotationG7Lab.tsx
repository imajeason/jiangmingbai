'use client';

import React, { useState } from 'react';

export default function AngleNotationG7Lab() {
  const [extraRay, setExtraRay] = useState<boolean>(true);
  const [angleDeg, setAngleDeg] = useState<number>(65);

  const ox = 110;
  const oy = 148;
  const r = 105;
  const rad = (angleDeg * Math.PI) / 180;
  const ax = ox + r * Math.cos(rad);
  const ay = oy - r * Math.sin(rad);
  const midRad = rad * 0.48;
  const cx = ox + r * Math.cos(midRad);
  const cy = oy - r * Math.sin(midRad);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 12, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={() => setExtraRay(false)}
            style={{ padding: '6px 14px', borderRadius: 999, border: !extraRay ? '1.5px solid #059669' : '1px solid #cbd5e1', background: !extraRay ? '#059669' : '#f8fafc', color: !extraRay ? '#fff' : '#0f172a', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
          >
            顶点 O 只有 1 个角
          </button>
          <button
            onClick={() => setExtraRay(true)}
            style={{ padding: '6px 14px', borderRadius: 999, border: extraRay ? '1.5px solid #dc2626' : '1px solid #cbd5e1', background: extraRay ? '#dc2626' : '#f8fafc', color: extraRay ? '#fff' : '#0f172a', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
          >
            顶点 O 引出 3 条射线（易错！）
          </button>
        </div>
        <label style={{ fontSize: 13, fontWeight: 700 }}>
          张开角度：{angleDeg}°{' '}
          <input type="range" min={25} max={140} value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 340 175" style={{ width: '100%', maxWidth: 400, height: 'auto', display: 'block', margin: '0 auto' }}>
          <line x1={ox} y1={oy} x2={ox + r} y2={oy} stroke="#1d4ed8" strokeWidth={3} />
          <line x1={ox} y1={oy} x2={ax} y2={ay} stroke="#1d4ed8" strokeWidth={3} />
          {extraRay && <line x1={ox} y1={oy} x2={cx} y2={cy} stroke="#f59e0b" strokeWidth={2.8} strokeDasharray="6 3" />}
          <circle cx={ox} cy={oy} r={5} fill="#0f172a" />
          <text x={ox - 16} y={oy + 6} fontSize={14} fontWeight={800} fill="#0f172a">O</text>
          <text x={ox + r + 10} y={oy + 5} fontSize={14} fontWeight={800} fill="#1d4ed8">B</text>
          <text x={ax + 8} y={ay - 4} fontSize={14} fontWeight={800} fill="#1d4ed8">A</text>
          {extraRay && (
            <>
              <text x={cx + 8} y={cy - 2} fontSize={14} fontWeight={800} fill="#b45309">C</text>
              <text x={ox + 44} y={oy - 10} fontSize={12.5} fontWeight={800} fill="#059669">∠1</text>
              <text x={ox + 34} y={oy - 32} fontSize={12.5} fontWeight={800} fill="#7c3aed">∠α</text>
            </>
          )}
        </svg>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: extraRay ? '#fef2f2' : '#ecfdf5', color: extraRay ? '#991b1b' : '#065f46', fontSize: 13.5, lineHeight: 1.6 }}>
        {!extraRay ? (
          <>✓ 以 O 为顶点的角只有 1 个，既可以写 <strong>∠AOB</strong>（或 ∠BOA），也可以简写成 <strong>∠O</strong>！</>
        ) : (
          <>✗ 以 O 为顶点的角有 <strong>3 个</strong>（∠AOB、∠AOC、∠BOC），此时<strong>绝对不能写 ∠O</strong>，否则别人不知道你指哪一个！只能写三个字母（如 ∠AOC）或标号（∠1、∠α）。</>
        )}
      </div>
    </div>
  );
}
