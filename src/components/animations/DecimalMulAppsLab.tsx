'use client';

import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

export default function DecimalMulAppsLab() {
  const [distance, setDistance] = useState(6.3);
  const baseKm = 3;
  const baseFare = 7;
  const extraPrice = 1.5;

  const roundedKm = Math.ceil(distance);
  const extraKm = Math.max(0, roundedKm - baseKm);
  const extraCost = extraKm * extraPrice;
  const totalCost = baseFare + extraCost;

  const maxKm = 12;
  const x0 = 40;
  const barW = 380;
  const baseW = (baseKm / maxKm) * barW;
  const extraW = (extraKm / maxKm) * barW;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>小数乘法应用 · 出租车分段计费台</span>
      </div>

      <div style={{ background: '#fef9c3', borderRadius: 8, padding: '8px 12px', fontSize: 13, color: '#713f12', marginBottom: 10 }}>
        🚕 收费规则：<b>3 km 以内（含 3 km）起步价 7 元</b>；超过 3 km 的部分，<b>每千米 1.5 元</b>（不足 1 km 按 1 km 计算）。
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ fontSize: 13.5, fontWeight: 700, color: '#334155' }}>
          实际行驶里程：<span style={{ color: '#2563eb' }}>{distance.toFixed(1)} 千米</span>（计费里程按 <span style={{ color: '#dc2626' }}>{roundedKm} 千米</span> 算）
          <input type="range" min={1} max={12} step={0.1} value={distance} onChange={(e) => setDistance(Number(e.target.value))} style={{ width: '100%', marginTop: 4 }} />
        </label>
      </div>

      <svg viewBox="0 0 460 198" width="100%" style={{ maxHeight: 220, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <text x={230} y={24} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#1e3a8a">
          分段拆解：起步段（{baseKm}km 内）+ 超出段（{extraKm}km）
        </text>

        {/* Track ticks */}
        <line x1={x0} y1={96} x2={x0 + barW} y2={96} stroke="#cbd5e1" strokeWidth={12} strokeLinecap="round" />

        {/* Base segment */}
        <rect x={x0} y={76} width={Math.min(roundedKm, baseKm) / maxKm * barW} height={40} rx={6} fill="#3b82f6" />
        <text x={x0 + baseW / 2} y={100} textAnchor="middle" fontSize={12} fontWeight={700} fill="#fff">
          起步 {baseFare}元
        </text>

        {/* Extra segment */}
        {extraKm > 0 && (
          <>
            <rect x={x0 + baseW} y={76} width={extraW} height={40} rx={6} fill="#f97316" />
            <text x={x0 + baseW + extraW / 2} y={100} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#fff">
              {extraKm >= 2 ? `超出 ${extraKm}km` : `${extraKm}`}
            </text>
          </>
        )}

        {/* Ruler marks */}
        {[0, 3, 6, 9, 12].map((km) => (
          <text key={km} x={x0 + (km / maxKm) * barW} y={132} textAnchor="middle" fontSize={11} fill="#64748b">{km}km</text>
        ))}

        {/* Formula box */}
        <rect x={30} y={148} width={400} height={36} rx={8} fill="#ecfdf5" stroke="#10b981" strokeWidth={1.8} />
        <text x={230} y={171} textAnchor="middle" fontSize={14} fontWeight={800} fill="#065f46">
          {extraKm > 0
            ? `总价 = ${baseFare} + ${extraPrice} × ${extraKm} = ${baseFare} + ${extraCost.toFixed(1)} = ${totalCost.toFixed(1)} 元`
            : `未超起步里程，总价 = ${baseFare} 元`}
        </text>
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe', fontSize: 13, color: '#1e40af', display: 'flex', gap: 8, alignItems: 'center' }}>
        <CheckCircle2 size={16} color="#2563eb" style={{ flexShrink: 0 }} />
        <span>计算时遵守<b>每份数 × 份数</b>：超出单价 <b>1.5 元/km × {extraKm} km = {extraCost.toFixed(1)} 元</b>，再加上起步价 7 元！</span>
      </div>
    </div>
  );
}
