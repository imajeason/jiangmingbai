'use client';

import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

export default function CapacityLitersLab() {
  const [liters, setLiters] = useState(1.5);
  const ml = Math.round(liters * 1000);
  const dm3 = liters;
  const cm3 = ml;

  const fillPct = Math.min(1, liters / 3);
  const waterH = Math.round(fillPct * 116);
  const waterY = 166 - waterH;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>容积 · 升/毫升与体积单位换算台</span>
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ fontSize: 13.5, fontWeight: 700, color: '#334155' }}>
          倒水量：<span style={{ color: '#0284c7' }}>{liters.toFixed(1)} 升（L）</span> = <span style={{ color: '#2563eb' }}>{ml} 毫升（mL）</span>
          <input type="range" min={0.2} max={3} step={0.1} value={liters} onChange={(e) => setLiters(Number(e.target.value))} style={{ width: '100%', marginTop: 4 }} />
        </label>
      </div>

      <svg viewBox="0 0 460 198" width="100%" style={{ maxHeight: 220, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        {/* Measuring cup */}
        <rect x={48} y={40} width={108} height={130} rx={8} fill="#fff" stroke="#475569" strokeWidth={2.5} />
        <rect x={51} y={waterY} width={102} height={waterH} rx={4} fill="#38bdf8" opacity={0.8} />
        {[1, 2, 3].map((l) => {
          const y = 166 - (l / 3) * 116;
          return (
            <g key={l}>
              <line x1={48} y1={y} x2={68} y2={y} stroke="#0f172a" strokeWidth={1.5} />
              <text x={42} y={y + 4} textAnchor="end" fontSize={10.5} fill="#334155">{l}L</text>
            </g>
          );
        })}
        <text x={102} y={188} textAnchor="middle" fontSize={12} fontWeight={700} fill="#0369a1">量杯（从里面量）</text>

        {/* Equivalence cards */}
        <rect x={196} y={36} width={236} height={58} rx={10} fill="#eff6ff" stroke="#3b82f6" strokeWidth={2} />
        <text x={314} y={58} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#1d4ed8">桥梁 ①：1 L = 1 dm³</text>
        <text x={314} y={82} textAnchor="middle" fontSize={17} fontWeight={800} fill="#0f172a">{dm3.toFixed(1)} L = {dm3.toFixed(1)} dm³</text>

        <rect x={196} y={108} width={236} height={58} rx={10} fill="#ecfdf5" stroke="#10b981" strokeWidth={2} />
        <text x={314} y={130} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#047857">桥梁 ②：1 mL = 1 cm³</text>
        <text x={314} y={154} textAnchor="middle" fontSize={17} fontWeight={800} fill="#0f172a">{ml} mL = {cm3} cm³</text>
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe', fontSize: 13, color: '#1e40af', display: 'flex', gap: 8, alignItems: 'center' }}>
        <CheckCircle2 size={16} color="#2563eb" style={{ flexShrink: 0 }} />
        <span>区分：<b>体积</b>从容器<b>外面</b>量，<b>容积</b>从容器<b>里面</b>量；如果容器壁有厚度，容积 &lt; 体积！</span>
      </div>
    </div>
  );
}
