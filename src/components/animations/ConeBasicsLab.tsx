'use client';

import React, { useState } from 'react';

export default function ConeBasicsLab() {
  const [view, setView] = useState<'solid' | 'rotate' | 'net'>('solid');

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {([
          ['solid', '立体圆锥与高'],
          ['rotate', '直角三角形旋转'],
          ['net', '侧面展开图（扇形）'],
        ] as const).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setView(k)}
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              border: view === k ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: view === k ? '#2563eb' : '#f8fafc',
              color: view === k ? '#fff' : '#0f172a',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0', textAlign: 'center' }}>
        {view === 'solid' && (
          <svg viewBox="0 0 340 210" style={{ width: '100%', maxWidth: 400, height: 'auto', display: 'block', margin: '0 auto' }}>
            <ellipse cx={170} cy={160} rx={78} ry={22} fill="#bfdbfe" stroke="#1e3a8a" strokeWidth={2} />
            <path d="M 92 160 L 170 32 L 248 160" fill="#93c5fd" fillOpacity={0.7} stroke="#1e3a8a" strokeWidth={2.5} />
            {/* Height */}
            <line x1={170} y1={32} x2={170} y2={160} stroke="#ef4444" strokeWidth={3} strokeDasharray="6 4" />
            <rect x={170} y={148} width={12} height={12} fill="none" stroke="#ef4444" strokeWidth={1.8} />
            <circle cx={170} cy={32} r={4.5} fill="#0f172a" />
            <circle cx={170} cy={160} r={4} fill="#ef4444" />
            <text x={182} y={32} fontSize={12.5} fontWeight={800} fill="#0f172a">顶点（1 个）</text>
            <text x={178} y={108} fontSize={12.5} fontWeight={800} fill="#b91c1c">唯一的高 h</text>
            <text x={256} y={115} fontSize={11.5} fontWeight={700} fill="#475569">侧面斜线（不是高！）</text>
            <text x={170} y={198} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#1e3a8a">底面：1 个圆</text>
          </svg>
        )}

        {view === 'rotate' && (
          <svg viewBox="0 0 340 210" style={{ width: '100%', maxWidth: 400, height: 'auto', display: 'block', margin: '0 auto' }}>
            <ellipse cx={170} cy={160} rx={78} ry={22} fill="none" stroke="#94a3b8" strokeWidth={2} strokeDasharray="6 4" />
            <line x1={170} y1={20} x2={170} y2={185} stroke="#ef4444" strokeWidth={2.5} />
            <polygon points="170,38 170,160 248,160" fill="#fde68a" stroke="#b45309" strokeWidth={2.5} />
            <rect x={170} y={148} width={12} height={12} fill="none" stroke="#b45309" strokeWidth={1.8} />
            <text x={115} y={102} fontSize={12.5} fontWeight={700} fill="#b91c1c">旋转轴 = 高</text>
            <text x={208} y={176} fontSize={12} fontWeight={700} fill="#92400e">底面半径 r</text>
            <text x={170} y={200} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#0f172a">直角三角形绕直角边转一周 → 圆锥</text>
          </svg>
        )}

        {view === 'net' && (
          <svg viewBox="0 0 340 210" style={{ width: '100%', maxWidth: 400, height: 'auto', display: 'block', margin: '0 auto' }}>
            <path d="M 170 28 L 88 122 A 125 125 0 0 0 252 122 Z" fill="#a7f3d0" stroke="#047857" strokeWidth={2.5} />
            <circle cx={170} cy={168} r={28} fill="#93c5fd" stroke="#1e3a8a" strokeWidth={2} />
            <text x={170} y={88} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#065f46">侧面展开 = 扇形</text>
            <text x={170} y={172} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1e3a8a">底面 = 圆</text>
          </svg>
        )}
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        <strong>对比圆柱记忆：</strong>圆柱有 <strong>2</strong> 个圆底面、<strong>无数条</strong>高、侧面展开是长方形；圆锥只有 <strong>1</strong> 个圆底面、<strong>1 条</strong>高、侧面展开是扇形！
      </div>
    </div>
  );
}
