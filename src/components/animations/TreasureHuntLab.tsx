'use client';

import React, { useState } from 'react';
import { Sparkles, Compass } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Target {
  name: string;
  angle: number; // 0=正北, 顺时针 90=正东, 180=正南, 270=正西
  dist: number;  // 米 (100~400)
}

const TARGETS: Target[] = [
  { name: '① 椰子树宝箱', angle: 35, dist: 300 },
  { name: '② 沉船金币', angle: 120, dist: 200 },
  { name: '③ 礁石皇冠', angle: 305, dist: 400 },
];

function describeBearing(angle: number): string {
  const a = ((angle % 360) + 360) % 360;
  if (a === 0) return '正北方向';
  if (a === 90) return '正东方向';
  if (a === 180) return '正南方向';
  if (a === 270) return '正西方向';
  if (a < 90) return `北偏东 ${a}°`;
  if (a < 180) return `南偏东 ${180 - a}°`;
  if (a < 270) return `南偏西 ${a - 180}°`;
  return `北偏西 ${360 - a}°`;
}

export default function TreasureHuntLab() {
  const [targetIdx, setTargetIdx] = useState(0);
  const [angle, setAngle] = useState(35);
  const [dist, setDist] = useState(300);

  const t = TARGETS[targetIdx];
  const cx = 180;
  const cy = 175;
  const pxPerMeter = 128 / 400; // 400m -> 128px radius

  const toXY = (ang: number, d: number) => {
    const rad = ((ang - 90) * Math.PI) / 180;
    return { x: cx + d * pxPerMeter * Math.cos(rad), y: cy + d * pxPerMeter * Math.sin(rad) };
  };

  const probe = toXY(angle, dist);
  const goal = toXY(t.angle, t.dist);
  const hit = Math.abs(angle - t.angle) <= 5 && Math.abs(dist - t.dist) <= 20;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 600, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>海盗岛寻宝雷达 · 方向与距离</span>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        {TARGETS.map((tg, i) => (
          <button key={tg.name} onClick={() => setTargetIdx(i)} style={{
            padding: '6px 12px', borderRadius: 8, border: targetIdx === i ? '2px solid #d97706' : '1px solid #cbd5e1',
            background: targetIdx === i ? '#fef3c7' : '#fff', color: targetIdx === i ? '#92400e' : '#334155', fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }}>{tg.name}</button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 10 }}>
        <label style={{ flex: 1, minWidth: 160, fontSize: 13, fontWeight: 600, color: '#334155' }}>
          方向角：{angle}°（{describeBearing(angle)}）
          <input type="range" min={0} max={355} step={5} value={angle} onChange={(e) => setAngle(+e.target.value)} style={{ width: '100%' }} />
        </label>
        <label style={{ flex: 1, minWidth: 160, fontSize: 13, fontWeight: 600, color: '#334155' }}>
          距离：{dist} 米
          <input type="range" min={100} max={400} step={20} value={dist} onChange={(e) => setDist(+e.target.value)} style={{ width: '100%' }} />
        </label>
      </div>

      <svg viewBox="0 0 360 350" width="100%" style={{ maxHeight: 330, display: 'block', margin: '0 auto', background: '#ecfeff', borderRadius: 12, border: '1px solid #a5f3fc' }}>
        {/* Concentric distance circles */}
        {[100, 200, 300, 400].map((m) => (
          <g key={m}>
            <circle cx={cx} cy={cy} r={m * pxPerMeter} fill="none" stroke="#67e8f9" strokeWidth={1.2} strokeDasharray="4 3" />
            <text x={cx + 4} y={cy - m * pxPerMeter + 11} fontSize={9.5} fill="#0e7490">{m}m</text>
          </g>
        ))}

        {/* N S E W axes */}
        <line x1={cx} y1={28} x2={cx} y2={322} stroke="#0e7490" strokeWidth={1.5} />
        <line x1={32} y1={cy} x2={328} y2={cy} stroke="#0e7490" strokeWidth={1.5} />
        <text x={cx} y={20} textAnchor="middle" fontSize={13} fontWeight={800} fill="#0f172a">北 N</text>
        <text x={cx} y={338} textAnchor="middle" fontSize={13} fontWeight={800} fill="#0f172a">南 S</text>
        <text x={342} y={cy + 5} textAnchor="middle" fontSize={13} fontWeight={800} fill="#0f172a">东 E</text>
        <text x={18} y={cy + 5} textAnchor="middle" fontSize={13} fontWeight={800} fill="#0f172a">西 W</text>

        {/* Goal hint marker */}
        <circle cx={goal.x} cy={goal.y} r={10} fill="#fef08a" stroke="#ca8a04" strokeWidth={2} strokeDasharray="3 2" />
        <text x={goal.x} y={goal.y + 4} textAnchor="middle" fontSize={12}>{hit ? '💎' : '❓'}</text>

        {/* Radar line from center to probe */}
        <line x1={cx} y1={cy} x2={probe.x} y2={probe.y} stroke={hit ? '#16a34a' : '#2563eb'} strokeWidth={2.5} />
        <circle cx={cx} cy={cy} r={6} fill="#1e3a8a" />
        <circle cx={probe.x} cy={probe.y} r={7} fill={hit ? '#16a34a' : '#2563eb'} stroke="#fff" strokeWidth={2} />
      </svg>

      <div style={{
        marginTop: 10, padding: '10px 14px', borderRadius: 10,
        background: hit ? '#ecfdf5' : '#eff6ff',
        border: `1.5px solid ${hit ? '#10b981' : '#93c5fd'}`,
        fontSize: 13.5, color: hit ? '#065f46' : '#1e3a8a', display: 'flex', gap: 8, alignItems: 'center',
      }}>
        <Compass size={17} color={hit ? '#059669' : '#2563eb'} style={{ flexShrink: 0 }} />
        <span>
          {hit
            ? `🎉 找到宝藏啦！${t.name} 就在「${describeBearing(t.angle)} ${t.dist} 米」处！`
            : `当前探测器：${describeBearing(angle)} ${dist} 米。提示：把蓝点移到黄色问号处！`}
        </span>
      </div>
    </div>
  );
}
