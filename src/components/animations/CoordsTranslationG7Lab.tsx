'use client';

import React, { useState } from 'react';

export default function CoordsTranslationG7Lab() {
  const [dx, setDx] = useState<number>(3);
  const [dy, setDy] = useState<number>(2);

  const x0 = -1;
  const y0 = -1;
  const x1 = x0 + dx;
  const y1 = y0 + dy;

  const cx = 190;
  const cy = 114;
  const step = 26;
  const sx0 = cx + x0 * step;
  const sy0 = cy - y0 * step;
  const sx1 = cx + x1 * step;
  const sy1 = cy - y1 * step;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      {/* 坐标系平移舞台 */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 380 224" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => (
            <line key={'tv' + i} x1={cx + i * step} y1={14} x2={cx + i * step} y2={210} stroke="#e2e8f0" strokeWidth={1} />
          ))}
          {[-3, -2, -1, 0, 1, 2, 3].map((j) => (
            <line key={'th' + j} x1={46} y1={cy - j * step} x2={334} y2={cy - j * step} stroke="#e2e8f0" strokeWidth={1} />
          ))}

          <line x1={38} y1={cy} x2={346} y2={cy} stroke="#0f172a" strokeWidth={2.2} />
          <line x1={cx} y1={212} x2={cx} y2={14} stroke="#0f172a" strokeWidth={2.2} />
          <text x={352} y={cy + 4} fontSize={13} fontWeight={800} fill="#0f172a">x</text>
          <text x={cx + 8} y={22} fontSize={13} fontWeight={800} fill="#0f172a">y</text>

          {/* 水平 + 竖直分步路径 */}
          <line x1={sx0} y1={sy0} x2={sx1} y2={sy0} stroke="#2563eb" strokeWidth={2.8} strokeDasharray="6 4" />
          <line x1={sx1} y1={sy0} x2={sx1} y2={sy1} stroke="#059669" strokeWidth={2.8} strokeDasharray="6 4" />

          {/* 原点 P */}
          <circle cx={sx0} cy={sy0} r={6} fill="#64748b" stroke="#ffffff" strokeWidth={2} />
          <text x={sx0 - 10} y={sy0 + 18} textAnchor="end" fontSize={12.5} fontWeight={800} fill="#475569">
            原 P({x0}, {y0})
          </text>

          {/* 新点 P' */}
          <circle cx={sx1} cy={sy1} r={6.5} fill="#ef4444" stroke="#ffffff" strokeWidth={2} />
          <text x={sx1 + 10} y={sy1 - 8} fontSize={13} fontWeight={800} fill="#dc2626">
            新 P&apos;({x1}, {y1})
          </text>
        </svg>
      </div>

      {/* 紧贴画布正下方的左右/上下平移滑块 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
        <label style={{ flex: '1 1 170px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#1d4ed8', marginBottom: 4 }}>
            左右平移：{dx >= 0 ? `向右 ${dx} 格（x + ${dx}）` : `向左 ${-dx} 格（x - ${-dx}）`}
          </div>
          <input type="range" min={-3} max={5} value={dx} onChange={(e) => setDx(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ flex: '1 1 170px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#047857', marginBottom: 4 }}>
            上下平移：{dy >= 0 ? `向上 ${dy} 格（y + ${dy}）` : `向下 ${-dy} 格（y - ${-dy}）`}
          </div>
          <input type="range" min={-2} max={4} value={dy} onChange={(e) => setDy(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#ecfdf5', color: '#065f46', fontSize: 13.5, lineHeight: 1.6 }}>
        <strong>黄金口诀（右加左减，上加下减）：</strong>
        P({x0}, {y0}) → P&apos;({x0} {dx >= 0 ? `+ ${dx}` : `- ${-dx}`}, {y0} {dy >= 0 ? `+ ${dy}` : `- ${-dy}`}) = <strong>({x1}, {y1})</strong>！
      </div>
    </div>
  );
}
