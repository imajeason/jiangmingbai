'use client';

import React, { useState } from 'react';

export default function NumberLineG7Lab() {
  const [hasOrigin, setHasOrigin] = useState<boolean>(true);
  const [hasArrow, setHasArrow] = useState<boolean>(true);
  const [uniformUnit, setUniformUnit] = useState<boolean>(true);

  const valid = hasOrigin && hasArrow && uniformUnit;
  const ticks = uniformUnit ? [-3, -2, -1, 0, 1, 2, 3] : [-3, -2, -1, 0, 1, 2, 3];
  const xOf = (t: number) => {
    if (uniformUnit) return 230 + t * 54;
    const map: Record<number, number> = { '-3': 60, '-2': 110, '-1': 185, 0: 230, 1: 265, 2: 345, 3: 395 };
    return map[t] ?? 230;
  };

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a', marginBottom: 10 }}>
        点击开关，体验“数轴三要素”缺一不可！
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        <button
          onClick={() => setHasOrigin((v) => !v)}
          style={{ padding: '6px 14px', borderRadius: 999, border: hasOrigin ? '1.5px solid #059669' : '1.5px solid #dc2626', background: hasOrigin ? '#ecfdf5' : '#fef2f2', color: hasOrigin ? '#065f46' : '#991b1b', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
        >
          {hasOrigin ? '✓ 有原点 (0)' : '✗ 缺少原点'}
        </button>
        <button
          onClick={() => setHasArrow((v) => !v)}
          style={{ padding: '6px 14px', borderRadius: 999, border: hasArrow ? '1.5px solid #059669' : '1.5px solid #dc2626', background: hasArrow ? '#ecfdf5' : '#fef2f2', color: hasArrow ? '#065f46' : '#991b1b', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
        >
          {hasArrow ? '✓ 有正方向（箭头）' : '✗ 缺少正方向'}
        </button>
        <button
          onClick={() => setUniformUnit((v) => !v)}
          style={{ padding: '6px 14px', borderRadius: 999, border: uniformUnit ? '1.5px solid #059669' : '1.5px solid #dc2626', background: uniformUnit ? '#ecfdf5' : '#fef2f2', color: uniformUnit ? '#065f46' : '#991b1b', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
        >
          {uniformUnit ? '✓ 单位长度统一' : '✗ 单位长度不均匀'}
        </button>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0' }}>
        <svg viewBox="0 0 460 110" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <line x1={26} y1={54} x2={430} y2={54} stroke="#0f172a" strokeWidth={2.5} />
          {hasArrow && <polygon points="436,54 422,47 422,61" fill="#0f172a" />}
          {ticks.map((t) => {
            if (t === 0 && !hasOrigin) return null;
            const x = xOf(t);
            return (
              <g key={t}>
                <line x1={x} y1={46} x2={x} y2={62} stroke={t === 0 ? '#dc2626' : '#334155'} strokeWidth={t === 0 ? 3 : 1.8} />
                <text x={x} y={82} textAnchor="middle" fontSize={13} fontWeight={t === 0 ? 800 : 600} fill={t === 0 ? '#dc2626' : '#334155'}>
                  {t}
                </text>
              </g>
            );
          })}
          {!uniformUnit && (
            <text x={230} y={24} textAnchor="middle" fontSize={12} fontWeight={700} fill="#dc2626">
              ⚠ 看！每一格的宽窄不一致！
            </text>
          )}
        </svg>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: valid ? '#dcfce7' : '#fee2e2', color: valid ? '#166534' : '#991b1b', fontSize: 13.5, fontWeight: 700 }}>
        {valid
          ? '✓ 这是一条标准的数轴！（原点 + 正方向 + 统一单位长度，三要素齐全）'
          : '✗ 这不是数轴！缺少任何一个要素都不能准确表示有理数的位置。'}
      </div>
    </div>
  );
}
