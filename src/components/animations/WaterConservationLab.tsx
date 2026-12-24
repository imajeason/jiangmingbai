'use client';

import React, { useState } from 'react';

export default function WaterConservationLab() {
  const [mlPerMin, setMlPerMin] = useState<number>(50);
  const [faucets, setFaucets] = useState<number>(1);

  const lPerHour = Math.round(((mlPerMin * 60) / 1000) * 100) / 100;
  const lPerDay = Math.round(lPerHour * 24 * 10) / 10;
  const lPerYearOne = Math.round(lPerDay * 365);
  const tonsTotal = Math.round(((lPerYearOne * faucets) / 1000) * 100) / 100;
  const bottles = Math.round((lPerYearOne * faucets) / 0.5); // 500mL bottles
  const fillPct = Math.min(100, Math.round((tonsTotal / 120) * 100));

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>1 个水龙头每分钟漏水：{mlPerMin} mL</div>
          <input type="range" min={10} max={100} step={10} value={mlPerMin} onChange={(e) => setMlPerMin(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>学校漏水龙头个数：{faucets} 个</div>
          <input type="range" min={1} max={5} value={faucets} onChange={(e) => setFaucets(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10, marginBottom: 12 }}>
        <div style={{ background: '#eff6ff', borderRadius: 10, padding: 12, textAlign: 'center', color: '#1e3a8a' }}>
          <div style={{ fontSize: 12 }}>1 个龙头 1 小时</div>
          <div style={{ fontSize: 20, fontWeight: 800 }}>{lPerHour} L</div>
        </div>
        <div style={{ background: '#e0f2fe', borderRadius: 10, padding: 12, textAlign: 'center', color: '#0369a1' }}>
          <div style={{ fontSize: 12 }}>1 个龙头 1 天</div>
          <div style={{ fontSize: 20, fontWeight: 800 }}>{lPerDay} L</div>
        </div>
        <div style={{ background: '#fef2f2', borderRadius: 10, padding: 12, textAlign: 'center', color: '#991b1b' }}>
          <div style={{ fontSize: 12 }}>{faucets} 个龙头 1 年</div>
          <div style={{ fontSize: 20, fontWeight: 800 }}>{tonsTotal} 吨</div>
        </div>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0' }}>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a', marginBottom: 6 }}>
          一年白白流掉的水量（相当于 {bottles.toLocaleString()} 瓶 500 mL 矿泉水！）
        </div>
        <div style={{ height: 24, background: '#e2e8f0', borderRadius: 8, overflow: 'hidden' }}>
          <div style={{ width: `${Math.max(8, fillPct)}%`, height: '100%', background: '#0284c7', transition: 'width 0.25s' }} />
        </div>
        <div style={{ marginTop: 8, fontSize: 12.5, color: '#475569' }}>
          换算提示：1 立方米水 = 1000 升 = 1 吨。随手拧紧水龙头，一年可省下 <strong>{tonsTotal} 吨</strong>淡水！
        </div>
      </div>
    </div>
  );
}
