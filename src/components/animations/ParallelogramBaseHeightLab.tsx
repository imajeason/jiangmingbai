'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import styles from '@/styles/animations.module.css';

export default function ParallelogramBaseHeightLab() {
  const [shift, setShift] = useState(64);
  const [useBottom, setUseBottom] = useState(true);

  const baseW = 190;
  const h = 110;
  const x0 = 96;
  const yBot = 178;
  const yTop = yBot - h;

  const pA = { x: x0, y: yBot };
  const pB = { x: x0 + baseW, y: yBot };
  const pC = { x: x0 + baseW + shift, y: yTop };
  const pD = { x: x0 + shift, y: yTop };

  // 斜边长度
  const slant = Math.round(Math.hypot(shift, h));
  const area = baseW * h;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>平行四边形的底和高 · 垂直对应台</span>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        <button onClick={() => setUseBottom(true)} style={{
          padding: '6px 12px', borderRadius: 8, border: useBottom ? '2px solid #2563eb' : '1px solid #cbd5e1',
          background: useBottom ? '#dbeafe' : '#fff', color: useBottom ? '#1e40af' : '#334155', fontWeight: 700, fontSize: 13, cursor: 'pointer',
        }}>✅ 正确：底 × 对应的高</button>
        <button onClick={() => setUseBottom(false)} style={{
          padding: '6px 12px', borderRadius: 8, border: !useBottom ? '2px solid #dc2626' : '1px solid #cbd5e1',
          background: !useBottom ? '#fee2e2' : '#fff', color: !useBottom ? '#991b1b' : '#334155', fontWeight: 700, fontSize: 13, cursor: 'pointer',
        }}>❌ 易错：拿斜边当高！</button>
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ fontSize: 13.5, fontWeight: 700, color: '#334155' }}>
          拖动滑块倾斜平行四边形（观察高和面积变化）：倾斜偏移 {shift}px
          <input type="range" min={20} max={110} value={shift} onChange={(e) => setShift(+e.target.value)} style={{ width: '100%', marginTop: 4 }} />
        </label>
      </div>

      <svg viewBox="0 0 460 220" width="100%" style={{ maxHeight: 240, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <polygon points={`${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y} ${pD.x},${pD.y}`} fill="#dbeafe" stroke="#2563eb" strokeWidth={2.5} />

        {/* Base highlight */}
        <line x1={pA.x} y1={pA.y} x2={pB.x} y2={pB.y} stroke="#1d4ed8" strokeWidth={4} />
        <text x={(pA.x + pB.x) / 2} y={yBot + 20} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1d4ed8">底 a = {baseW}</text>

        {/* True height line (vertical dashed) */}
        <line x1={pD.x} y1={yTop} x2={pD.x} y2={yBot} stroke="#16a34a" strokeWidth={useBottom ? 3 : 1.5} strokeDasharray="5 3" />
        <rect x={pD.x} y={yBot - 12} width={12} height={12} fill="none" stroke="#16a34a" strokeWidth={1.8} />
        <text x={pD.x + 16} y={(yTop + yBot) / 2 + 4} fontSize={12.5} fontWeight={700} fill="#15803d">高 h = {h}</text>

        {/* Slant edge highlight when wrong mode */}
        {!useBottom && (
          <>
            <line x1={pA.x} y1={pA.y} x2={pD.x} y2={pD.y} stroke="#dc2626" strokeWidth={4} />
            <text x={pA.x - 10} y={(yTop + yBot) / 2} textAnchor="end" fontSize={12} fontWeight={800} fill="#dc2626">斜边={slant}≠高!</text>
          </>
        )}

        <rect x={36} y={12} width={388} height={32} rx={8} fill={useBottom ? '#ecfdf5' : '#fef2f2'} stroke={useBottom ? '#10b981' : '#f87171'} strokeWidth={1.5} />
        <text x={230} y={33} textAnchor="middle" fontSize={13} fontWeight={800} fill={useBottom ? '#065f46' : '#991b1b'}>
          {useBottom
            ? `正确面积：${baseW} × ${h} = ${area.toLocaleString()}（高度不变，面积永远不变！）`
            : `❌ 错误算法：${baseW} × ${slant} = ${(baseW * slant).toLocaleString()}（斜边比高更长！）`}
        </text>
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#fefce8', borderRadius: 10, border: '1px solid #fde047', fontSize: 13, color: '#854d0e' }}>
        💡 <b>牢记：</b>底和高必须<b>互相垂直、一一对应</b>。高是两条平行边之间的垂直距离，<b>斜边绝不能当高！</b>
      </div>
    </div>
  );
}
