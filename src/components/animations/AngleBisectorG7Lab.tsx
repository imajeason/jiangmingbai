'use client';

import React, { useState } from 'react';

export default function AngleBisectorG7Lab() {
  const [aob, setAob] = useState<number>(120);
  const [ocDeg, setOcDeg] = useState<number>(40);

  // OA at 0 deg (right), OB at aob deg, OC at ocDeg (can go inside 0..aob or outside!)
  const omDeg = ocDeg / 2;
  const onDeg = (ocDeg + aob) / 2;
  const monDeg = Math.round(Math.abs(onDeg - omDeg) * 10) / 10;

  const ox = 180;
  const oy = 158;
  const r = 115;
  const pt = (deg: number, len = r) => ({
    x: ox + len * Math.cos((deg * Math.PI) / 180),
    y: oy - len * Math.sin((deg * Math.PI) / 180),
  });

  const pA = pt(0);
  const pB = pt(aob);
  const pC = pt(ocDeg);
  const pM = pt(omDeg, 96);
  const pN = pt(onDeg, 96);

  // Arc for MON
  const arcR = 46;
  const aStart = pt(Math.min(omDeg, onDeg), arcR);
  const aEnd = pt(Math.max(omDeg, onDeg), arcR);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 12 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>固定总角 ∠AOB = {aob}°</div>
          <input type="range" min={60} max={140} step={10} value={aob} onChange={(e) => setAob(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#1e3a8a', marginBottom: 4 }}>
            旋转射线 OC：{ocDeg}°（{ocDeg <= aob ? '在 ∠AOB 内部' : '在 ∠AOB 外部！'}）
          </div>
          <input type="range" min={10} max={170} step={2} value={ocDeg} onChange={(e) => setOcDeg(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 360 185" style={{ width: '100%', maxWidth: 420, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* MON sector highlight */}
          <path d={`M ${ox} ${oy} L ${aStart.x} ${aStart.y} A ${arcR} ${arcR} 0 0 0 ${aEnd.x} ${aEnd.y} Z`} fill="#bbf7d0" stroke="#059669" strokeWidth={2} />
          {/* Rays OA, OB */}
          <line x1={ox} y1={oy} x2={pA.x} y2={pA.y} stroke="#1d4ed8" strokeWidth={3} />
          <line x1={ox} y1={oy} x2={pB.x} y2={pB.y} stroke="#1d4ed8" strokeWidth={3} />
          {/* Moving ray OC */}
          <line x1={ox} y1={oy} x2={pC.x} y2={pC.y} stroke="#dc2626" strokeWidth={2.5} strokeDasharray="5 3" />
          {/* Bisectors OM, ON */}
          <line x1={ox} y1={oy} x2={pM.x} y2={pM.y} stroke="#059669" strokeWidth={2.6} />
          <line x1={ox} y1={oy} x2={pN.x} y2={pN.y} stroke="#059669" strokeWidth={2.6} />
          <circle cx={ox} cy={oy} r={4.5} fill="#0f172a" />

          <text x={pA.x + 8} y={pA.y + 4} fontSize={13} fontWeight={800} fill="#1d4ed8">A</text>
          <text x={pB.x - 6} y={pB.y - 6} fontSize={13} fontWeight={800} fill="#1d4ed8">B</text>
          <text x={pC.x} y={pC.y - 8} textAnchor="middle" fontSize={13} fontWeight={800} fill="#dc2626">C</text>
          <text x={pM.x + 6} y={pM.y - 4} fontSize={12.5} fontWeight={800} fill="#047857">M</text>
          <text x={pN.x - 10} y={pN.y - 6} fontSize={12.5} fontWeight={800} fill="#047857">N</text>
          <text x={ox} y={176} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">
            双角平分线夹角 ∠MON = {monDeg}°（永远 = ½∠AOB！）
          </text>
        </svg>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#ecfdf5', color: '#065f46', fontSize: 13.5 }}>
        <strong>神奇的“双角平分线模型”：</strong>OM 平分 ∠AOC、ON 平分 ∠BOC。无论把红线 OC 拖到 ∠AOB 内部还是外部，<strong>∠MON 永远等于 ½∠AOB = {monDeg}°</strong>！
      </div>
    </div>
  );
}
