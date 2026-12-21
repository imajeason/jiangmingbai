'use client';
import React, { useState } from 'react';
import { Sparkles, RotateCcw, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

export default function AnglesIntroLab() {
  const [deg, setDeg] = useState(60);
  const [len, setLen] = useState(120);
  const [mag, setMag] = useState(false);

  const O: [number, number] = [170, 290];
  const eLen = mag ? len * 1.35 : len;
  const rad = (d: number) => (d * Math.PI) / 180;
  const p1: [number, number] = [O[0] + eLen, O[1]];
  const p2: [number, number] = [O[0] + eLen * Math.cos(rad(deg)), O[1] - eLen * Math.sin(rad(deg))];
  const r0 = mag ? 48 : 30;
  const a1: [number, number] = [O[0] + r0, O[1]];
  const a2: [number, number] = [O[0] + r0 * Math.cos(rad(deg)), O[1] - r0 * Math.sin(rad(deg))];

  const type = deg < 90 ? '锐角' : deg === 90 ? '直角' : '钝角';
  const tc = deg < 90 ? '#f59e0b' : deg === 90 ? '#10b981' : '#6366f1';

  const reset = () => { setDeg(60); setLen(120); setMag(false); };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={18} color="#f59e0b" />
        <span style={{ fontWeight: 700, fontSize: 15 }}>角的认识 — 大小与边长无关！</span>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" style={{ width: '100%', background: '#f8fafc', borderRadius: 12 }}>
          {/* 左侧角 */}
          {mag && <circle cx={(p1[0]+p2[0])/2+30} cy={(p1[1]+p2[1])/2-10} r={Math.min(eLen*0.75,160)} fill="none" stroke="#a78bfa" strokeWidth={4} strokeDasharray="8 4" />}
          {mag && <text x={(p1[0]+p2[0])/2+30} y={(p1[1]+p2[1])/2-10-Math.min(eLen*0.75,160)-8} textAnchor="middle" fill="#7c3aed" fontSize={13} fontWeight={700}>🔍 放大镜效果</text>}

          <line x1={O[0]} y1={O[1]} x2={p1[0]} y2={p1[1]} stroke="#3b82f6" strokeWidth={3.5} strokeLinecap="round" />
          <line x1={O[0]} y1={O[1]} x2={p2[0]} y2={p2[1]} stroke="#ef4444" strokeWidth={3.5} strokeLinecap="round" />
          <circle cx={O[0]} cy={O[1]} r={6} fill="#f59e0b" stroke="#fff" strokeWidth={2} />
          <text x={O[0]-18} y={O[1]+20} fill="#f59e0b" fontSize={15} fontWeight={700}>O</text>

          <path d={`M${a1[0]},${a1[1]} A${r0},${r0} 0 ${deg>180?1:0} 0 ${a2[0]},${a2[1]}`} fill="none" stroke="#f59e0b" strokeWidth={2.5} />
          <text x={O[0]+(r0+18)*Math.cos(rad(deg/2))} y={O[1]-(r0+18)*Math.sin(rad(deg/2))+5} textAnchor="middle" fill="#b45309" fontSize={14} fontWeight={700}>{deg}°</text>

          {/* 右侧信息卡 */}
          <rect x={430} y={28} width={268} height={360} rx={14} fill="#fff" stroke="#e2e8f0" strokeWidth={1.5} />
          <text x={564} y={60} textAnchor="middle" fill="#334155" fontSize={15} fontWeight={700}>📐 角的组成与性质</text>

          <CheckCircle2 x={452} y={82} width={16} height={16} color="#10b981" />
          <text x={474} y={95} fill="#334155" fontSize={13}>1 个顶点 + 2 条直边</text>

          <text x={452} y={128} fill="#64748b" fontSize={13}>当前张口：</text>
          <text x={540} y={128} fill="#b45309" fontSize={15} fontWeight={700}>{deg}°</text>

          <text x={452} y={156} fill="#64748b" fontSize={13}>当前边长：</text>
          <text x={540} y={156} fill="#3b82f6" fontSize={15} fontWeight={700}>{len}px</text>

          <rect x={452} y={175} width={224} height={36} rx={8} fill={tc+'18'} stroke={tc} strokeWidth={1.5} />
          <text x={564} y={198} textAnchor="middle" fill={tc} fontSize={15} fontWeight={700}>{type}</text>

          <rect x={452} y={230} width={224} height={80} rx={10} fill="#fef3c7" stroke="#fbbf24" strokeWidth={1.5} />
          <text x={564} y={258} textAnchor="middle" fill="#92400e" fontSize={13} fontWeight={700}>⭐ 黄金结论</text>
          <text x={564} y={280} textAnchor="middle" fill="#78350f" fontSize={12}>改变边长 → 张口不变</text>
          <text x={564} y={298} textAnchor="middle" fill="#78350f" fontSize={12}>→ 角的大小不变！</text>

          {mag && (
            <g>
              <rect x={452} y={325} width={224} height={40} rx={8} fill="#ede9fe" stroke="#a78bfa" strokeWidth={1.5} />
              <text x={564} y={350} textAnchor="middle" fill="#6d28d9" fontSize={12} fontWeight={700}>用放大镜看，角大小不变！</text>
            </g>
          )}
        </svg>

        {/* 控制栏 */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '10px 4px', alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: '#475569', minWidth: 70 }}>张口度数：</span>
          <button className={styles.controlBtn} onClick={() => setDeg(d => Math.max(20, d - 5))}>-5</button>
          <input type="range" min={20} max={150} value={deg} onChange={e => setDeg(+e.target.value)} style={{ width: 120 }} />
          <button className={styles.controlBtn} onClick={() => setDeg(d => Math.min(150, d + 5))}>+5</button>

          <span style={{ fontSize: 13, color: '#475569', minWidth: 60 }}>边长：</span>
          <button className={styles.controlBtn} onClick={() => setLen(l => Math.max(70, l - 10))}>-10</button>
          <input type="range" min={70} max={180} value={len} onChange={e => setLen(+e.target.value)} style={{ width: 100 }} />
          <button className={styles.controlBtn} onClick={() => setLen(l => Math.min(180, l + 10))}>+10</button>

          <button className={mag ? styles.controlBtnActive : styles.controlBtn} onClick={() => setMag(!mag)}>🔍 放大镜</button>
          {[30, 90, 120].map(d => (
            <button key={d} className={deg === d ? styles.controlBtnActive : styles.controlBtn} onClick={() => setDeg(d)}>{d}°</button>
          ))}
          <button className={styles.controlBtn} onClick={reset}><RotateCcw size={14} /> 重置</button>
        </div>
      </div>
    </div>
  );
}