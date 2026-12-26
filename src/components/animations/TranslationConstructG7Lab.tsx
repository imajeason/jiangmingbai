'use client';

import React, { useState } from 'react';

const STEPS = [
  { title: '第 1 步：找关键顶点', desc: '先圈出原图形 △ABC 的 3 个关键顶点 A、B、C（不用管中间的边）。' },
  { title: '第 2 步：定方向与距离', desc: '明确平移向量：向右平移 4 格，向下平移 1 格（所有点走同一套路线）。' },
  { title: '第 3 步：逐点标出对应点', desc: '把 A、B、C 分别向右数 4 格、向下数 1 格，标出 A\'、B\'、C\'。' },
  { title: '第 4 步：顺次连线成图', desc: '用直尺顺次连接 A\'B\'、B\'C\'、C\'A\'，大功告成！' },
];

export default function TranslationConstructG7Lab() {
  const [step, setStep] = useState<number>(3);

  const cell = 36;
  const ox = 28;
  const oy = 18;
  const pt = (gx: number, gy: number) => ({ x: ox + gx * cell, y: oy + gy * cell });

  const A = pt(1, 1);
  const B = pt(1, 4);
  const C = pt(4, 3);
  const A2 = pt(5, 2);
  const B2 = pt(5, 5);
  const C2 = pt(8, 4);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      {/* 分步按钮 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        {STEPS.map((s, i) => (
          <button
            key={s.title}
            type="button"
            onClick={() => setStep(i)}
            style={{
              padding: '6px 12px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13, fontWeight: 700,
              background: step === i ? '#1d4ed8' : '#f8fafc', color: step === i ? '#ffffff' : '#334155',
            }}
          >
            {s.title}
          </button>
        ))}
      </div>

      {/* 网格作图舞台 */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 380 228" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* 9x5 方格网 */}
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={'v' + i} x1={ox + i * cell} y1={oy} x2={ox + i * cell} y2={oy + 5 * cell} stroke="#e2e8f0" strokeWidth={1.2} />
          ))}
          {Array.from({ length: 6 }).map((_, j) => (
            <line key={'h' + j} x1={ox} y1={oy + j * cell} x2={ox + 9 * cell} y2={oy + j * cell} stroke="#e2e8f0" strokeWidth={1.2} />
          ))}

          {/* 原图形 △ABC */}
          <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(59, 130, 246, 0.18)" stroke="#2563eb" strokeWidth={3} />
          {[{ n: 'A', p: A }, { n: 'B', p: B }, { n: 'C', p: C }].map((item) => (
            <g key={item.n}>
              <circle cx={item.p.x} cy={item.p.y} r={step === 0 ? 7 : 5} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />
              <text x={item.p.x - 12} y={item.p.y - 6} fontSize={13} fontWeight={800} fill="#1d4ed8">{item.n}</text>
            </g>
          ))}

          {/* 第 2 步起：显示平移路径箭头（右 4 下 1） */}
          {step >= 1 && (
            <>
              <line x1={A.x} y1={A.y} x2={A2.x} y2={A2.y} stroke="#f59e0b" strokeWidth={2.4} strokeDasharray="6 4" />
              <line x1={B.x} y1={B.y} x2={B2.x} y2={B2.y} stroke="#f59e0b" strokeWidth={2.4} strokeDasharray="6 4" />
              <line x1={C.x} y1={C.y} x2={C2.x} y2={C2.y} stroke="#f59e0b" strokeWidth={2.4} strokeDasharray="6 4" />
              <text x={(A.x + A2.x) / 2} y={A.y + 4} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#b45309">右4格，下1格</text>
            </>
          )}

          {/* 第 3 步起：标出对应顶点 */}
          {step >= 2 && [{ n: "A'", p: A2 }, { n: "B'", p: B2 }, { n: "C'", p: C2 }].map((item) => (
            <g key={item.n}>
              <circle cx={item.p.x} cy={item.p.y} r={6} fill="#10b981" stroke="#ffffff" strokeWidth={2} />
              <text x={item.p.x + 8} y={item.p.y - 6} fontSize={13} fontWeight={800} fill="#047857">{item.n}</text>
            </g>
          ))}

          {/* 第 4 步：连线成图 */}
          {step >= 3 && (
            <polygon points={`${A2.x},${A2.y} ${B2.x},${B2.y} ${C2.x},${C2.y}`} fill="rgba(16, 185, 129, 0.24)" stroke="#059669" strokeWidth={3} />
          )}
        </svg>
      </div>

      {/* 紧贴画布正下方的步进控制 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          style={{ padding: '7px 14px', borderRadius: 10, border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: 700, cursor: step === 0 ? 'not-allowed' : 'pointer' }}
        >
          ← 上一步
        </button>
        <button
          type="button"
          onClick={() => setStep((s) => Math.min(3, s + 1))}
          disabled={step === 3}
          style={{ padding: '7px 14px', borderRadius: 10, border: '1px solid #1d4ed8', background: step === 3 ? '#94a3b8' : '#1d4ed8', color: '#ffffff', fontWeight: 700, cursor: step === 3 ? 'not-allowed' : 'pointer' }}
        >
          下一步 →
        </button>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, lineHeight: 1.6 }}>
        <strong>{STEPS[step].title}：</strong>{STEPS[step].desc}
      </div>
    </div>
  );
}
