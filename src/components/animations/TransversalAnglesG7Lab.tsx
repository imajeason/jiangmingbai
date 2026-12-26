'use client';

import React, { useState } from 'react';

type PatternMode = 'corresponding' | 'alternate' | 'cointerior';

const MODE_INFO: Record<PatternMode, { label: string; letter: string; color: string; desc: string; pairText: string }> = {
  corresponding: {
    label: 'F 型 · 同位角',
    letter: 'F',
    color: '#2563eb',
    desc: '在截线的同一侧，两条被截线的同一方（像大写字母 F 的两个内拐角）。',
    pairText: '∠1 与 ∠5（右上对右上）',
  },
  alternate: {
    label: 'Z 型 · 内错角',
    letter: 'Z',
    color: '#059669',
    desc: '夹在两条被截线之间，且分居截线的左右两侧（像大写字母 Z 的两个拐角）。',
    pairText: '∠3 与 ∠5（左下对右上，交错在内部）',
  },
  cointerior: {
    label: 'U 型 · 同旁内角',
    letter: 'U',
    color: '#d97706',
    desc: '夹在两条被截线之间，且在截线的同一侧（像倒放的字母 U 的两个内角）。',
    pairText: '∠4 与 ∠5（都在截线右侧的内部）',
  },
};

export default function TransversalAnglesG7Lab() {
  const [mode, setMode] = useState<PatternMode>('corresponding');
  const [tilt, setTilt] = useState<number>(8); // 故意默认微倾，强调三线八角是“位置关系”，不要求平行

  const info = MODE_INFO[mode];

  // 截线穿过 (165, 20) 到 (235, 210)
  const tx1 = 155, ty1 = 18;
  const tx2 = 225, ty2 = 208;
  // 上交点 A(175, 72)，下交点 B(202, 146)
  const ax = 175, ay = 72;
  const bx = 202, by = 146;

  const rad = (tilt * Math.PI) / 180;
  const lLen = 130;
  const aLeftX = ax - lLen * Math.cos(rad);
  const aLeftY = ay - lLen * Math.sin(rad);
  const aRightX = ax + lLen * Math.cos(rad);
  const aRightY = ay + lLen * Math.sin(rad);

  const bLeftX = bx - lLen;
  const bRightX = bx + lLen;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      {/* 三种模型切换胶囊 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        {(Object.keys(MODE_INFO) as PatternMode[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setMode(k)}
            style={{
              padding: '7px 14px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13.5, fontWeight: 700,
              background: mode === k ? MODE_INFO[k].color : '#f8fafc',
              color: mode === k ? '#ffffff' : '#334155',
            }}
          >
            {MODE_INFO[k].label}
          </button>
        ))}
      </div>

      {/* 动画主舞台 */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 380 222" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* 原始三条直线 */}
          <line x1={aLeftX} y1={aLeftY} x2={aRightX} y2={aRightY} stroke="#94a3b8" strokeWidth={2.5} />
          <line x1={bLeftX} y1={by} x2={bRightX} y2={by} stroke="#94a3b8" strokeWidth={2.5} />
          <line x1={tx1} y1={ty1} x2={tx2} y2={ty2} stroke="#94a3b8" strokeWidth={2.5} />

          {/* 高亮分离出的 F / Z / U 基本骨架 */}
          {mode === 'corresponding' && (
            <>
              <line x1={tx1 + 10} y1={ty1 + 27} x2={bx + 10} y2={by + 27} stroke={info.color} strokeWidth={5} strokeLinecap="round" />
              <line x1={ax} y1={ay} x2={aRightX - 24} y2={aRightY - 24 * Math.sin(rad)} stroke={info.color} strokeWidth={5} strokeLinecap="round" />
              <line x1={bx} y1={by} x2={bRightX - 24} y2={by} stroke={info.color} strokeWidth={5} strokeLinecap="round" />
              <circle cx={ax + 24} cy={ay - 14} r={14} fill="#dbeafe" stroke={info.color} strokeWidth={2} />
              <text x={ax + 24} y={ay - 9} textAnchor="middle" fontSize={13} fontWeight={800} fill={info.color}>∠1</text>
              <circle cx={bx + 24} cy={by - 16} r={14} fill="#dbeafe" stroke={info.color} strokeWidth={2} />
              <text x={bx + 24} y={by - 11} textAnchor="middle" fontSize={13} fontWeight={800} fill={info.color}>∠5</text>
            </>
          )}

          {mode === 'alternate' && (
            <>
              <line x1={aLeftX + 26} y1={aLeftY + 26 * Math.sin(rad)} x2={ax} y2={ay} stroke={info.color} strokeWidth={5} strokeLinecap="round" />
              <line x1={ax} y1={ay} x2={bx} y2={by} stroke={info.color} strokeWidth={5} strokeLinecap="round" />
              <line x1={bx} y1={by} x2={bRightX - 24} y2={by} stroke={info.color} strokeWidth={5} strokeLinecap="round" />
              <circle cx={ax - 22} cy={ay + 18} r={14} fill="#d1fae5" stroke={info.color} strokeWidth={2} />
              <text x={ax - 22} y={ay + 23} textAnchor="middle" fontSize={13} fontWeight={800} fill={info.color}>∠3</text>
              <circle cx={bx + 24} cy={by - 16} r={14} fill="#d1fae5" stroke={info.color} strokeWidth={2} />
              <text x={bx + 24} y={by - 11} textAnchor="middle" fontSize={13} fontWeight={800} fill={info.color}>∠5</text>
            </>
          )}

          {mode === 'cointerior' && (
            <>
              <line x1={ax} y1={ay} x2={aRightX - 24} y2={aRightY - 24 * Math.sin(rad)} stroke={info.color} strokeWidth={5} strokeLinecap="round" />
              <line x1={ax} y1={ay} x2={bx} y2={by} stroke={info.color} strokeWidth={5} strokeLinecap="round" />
              <line x1={bx} y1={by} x2={bRightX - 24} y2={by} stroke={info.color} strokeWidth={5} strokeLinecap="round" />
              <circle cx={ax + 28} cy={ay + 20} r={14} fill="#fef3c7" stroke={info.color} strokeWidth={2} />
              <text x={ax + 28} y={ay + 25} textAnchor="middle" fontSize={13} fontWeight={800} fill={info.color}>∠4</text>
              <circle cx={bx + 24} cy={by - 16} r={14} fill="#fef3c7" stroke={info.color} strokeWidth={2} />
              <text x={bx + 24} y={by - 11} textAnchor="middle" fontSize={13} fontWeight={800} fill={info.color}>∠5</text>
            </>
          )}

          {/* 交点标记与直线标签 */}
          <circle cx={ax} cy={ay} r={4} fill="#0f172a" />
          <circle cx={bx} cy={by} r={4} fill="#0f172a" />
          <text x={aRightX + 6} y={aRightY + 4} fontSize={12} fontWeight={700} fill="#475569">a</text>
          <text x={bRightX + 6} y={by + 4} fontSize={12} fontWeight={700} fill="#475569">b</text>
          <text x={tx1 - 12} y={ty1 + 12} fontSize={12} fontWeight={700} fill="#475569">截线 l</text>
        </svg>
      </div>

      {/* 紧贴画布正下方的倾斜度滑块 */}
      <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13.5, marginBottom: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>
          倾斜直线 a（当前倾角 {tilt}°）：即使 a 与 b 不平行，<strong>{info.pairText}</strong> 依然是{info.label.split(' · ')[1]}！
        </div>
        <input type="range" min={-16} max={16} value={tilt} onChange={(e) => setTilt(Number(e.target.value))} style={{ width: '100%' }} />
      </label>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#f8fafc', borderLeft: `4px solid ${info.color}`, color: '#1e293b', fontSize: 13.5, lineHeight: 1.6 }}>
        <strong>识别秘籍（{info.letter} 字模型）：</strong>{info.desc}
        <br />
        <strong>高频避坑：</strong>同位角、内错角、同旁内角只是<strong>位置关系</strong>，不要求两直线平行，所以默认<strong>不相等、不互补</strong>！
      </div>
    </div>
  );
}
