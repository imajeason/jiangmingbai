'use client';

import React, { useState } from 'react';
import { Sparkles, Info } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type Tab = 0 | 1 | 2;
type TrapezoidType = '普通' | '等腰' | '直角';

export default function ParallelogramTrapezoidLab() {
  const [tab, setTab] = useState<Tab>(0);
  const [angle, setAngle] = useState(60);
  const [trapType, setTrapType] = useState<TrapezoidType>('等腰');

  const tabs = ['平行四边形', '梯形家族', '集合关系图'];

  // Parallelogram calculations
  const sideLen = 120;
  const rad = (angle * Math.PI) / 180;
  const dx = sideLen * Math.cos(rad);
  const dy = sideLen * Math.sin(rad);
  const baseX = 80, baseY = 220;
  const pA = { x: baseX, y: baseY };
  const pB = { x: baseX + 160, y: baseY };
  const pC = { x: baseX + 160 + dx, y: baseY - dy };
  const pD = { x: baseX + dx, y: baseY - dy };
  const footX = pA.x + dx;

  // Trapezoid calculations
  const tTopL = 120, tBotL = 200, tH = 100;
  let tA: [number, number], tB: [number, number], tC: [number, number], tD: [number, number];
  const tBaseX = 160, tBaseY = 230;
  if (trapType === '等腰') {
    const off = (tBotL - tTopL) / 2;
    tA = [tBaseX + off, tBaseY - tH]; tB = [tBaseX + off + tTopL, tBaseY - tH];
    tC = [tBaseX + tBotL, tBaseY]; tD = [tBaseX, tBaseY];
  } else if (trapType === '直角') {
    tA = [tBaseX, tBaseY - tH]; tB = [tBaseX + tTopL, tBaseY - tH];
    tC = [tBaseX + tBotL, tBaseY]; tD = [tBaseX, tBaseY];
  } else {
    const off = (tBotL - tTopL) / 3;
    tA = [tBaseX + off, tBaseY - tH]; tB = [tBaseX + off + tTopL, tBaseY - tH];
    tC = [tBaseX + tBotL, tBaseY]; tD = [tBaseX, tBaseY];
  }

  const tabBtnStyle = (active: boolean): React.CSSProperties => ({
    padding: '6px 14px', borderRadius: 8, border: active ? '2px solid #3b82f6' : '2px solid #e2e8f0',
    background: active ? '#eff6ff' : '#fff', color: active ? '#1d4ed8' : '#64748b',
    fontWeight: 600, fontSize: 13, cursor: 'pointer', transition: 'all .2s',
  });

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 520, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>四边形变形与高线实验台</span>
      </div>

      {/* Tab buttons */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        {tabs.map((t, i) => (
          <button key={i} style={tabBtnStyle(tab === i)} onClick={() => setTab(i as Tab)}>{t}</button>
        ))}
      </div>

      {/* SVG Canvas */}
      <svg viewBox="0 0 420 300" width="100%" style={{ maxHeight: 320, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        {tab === 0 && (<>
          {/* Parallelogram */}
          <polygon points={`${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y} ${pD.x},${pD.y}`} fill="#bfdbfe" stroke="#2563eb" strokeWidth={2.5} />
          {/* Height dashed line */}
          <line x1={footX} y1={baseY} x2={footX} y2={baseY - dy} stroke="#dc2626" strokeWidth={2} strokeDasharray="5,3" />
          {/* Right angle mark at foot */}
          <polyline points={`${footX},${baseY - 10} ${footX + 10},${baseY - 10} ${footX + 10},${baseY}`} fill="none" stroke="#dc2626" strokeWidth={1.5} />
          {/* Parallel arrows top/bottom */}
          <line x1={pD.x + 20} y1={pD.y - 8} x2={pC.x - 20} y2={pC.y - 8} stroke="#059669" strokeWidth={2} markerEnd="url(#arrowG)" />
          <line x1={pA.x + 20} y1={pA.y + 12} x2={pB.x - 20} y2={pB.y + 12} stroke="#059669" strokeWidth={2} markerEnd="url(#arrowG)" />
          {/* Parallel arrows left/right (along slanted edges) */}
          <line x1={pA.x - 10} y1={pA.y - 12} x2={pD.x - 10} y2={pD.y + 12} stroke="#7c3aed" strokeWidth={2} markerEnd="url(#arrowP)" />
          <line x1={pB.x + 10} y1={pB.y - 12} x2={pC.x + 10} y2={pC.y + 12} stroke="#7c3aed" strokeWidth={2} markerEnd="url(#arrowP)" />
          {/* Labels */}
          <text x={baseX + 80} y={baseY + 28} textAnchor="middle" fontSize={13} fill="#1e40af">底边</text>
          <text x={footX + 16} y={baseY - dy / 2} fontSize={12} fill="#dc2626">高</text>
          <text x={pC.x + 8} y={pC.y - 4} fontSize={12} fill="#059669">∥</text>
          <defs>
            <marker id="arrowG" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6Z" fill="#059669" /></marker>
            <marker id="arrowP" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6Z" fill="#7c3aed" /></marker>
          </defs>
        </>)}

        {tab === 1 && (<>
          {/* Trapezoid */}
          <polygon points={`${tA[0]},${tA[1]} ${tB[0]},${tB[1]} ${tC[0]},${tC[1]} ${tD[0]},${tD[1]}`} fill="#fef3c7" stroke="#d97706" strokeWidth={2.5} />
          {/* Top base highlight */}
          <line x1={tA[0]} y1={tA[1]} x2={tB[0]} y2={tB[1]} stroke="#dc2626" strokeWidth={3} />
          {/* Bottom base highlight */}
          <line x1={tD[0]} y1={tD[1]} x2={tC[0]} y2={tC[1]} stroke="#2563eb" strokeWidth={3} />
          {/* Height */}
          <line x1={(tA[0] + tB[0]) / 2} y1={tA[1]} x2={(tA[0] + tB[0]) / 2} y2={tBaseY} stroke="#059669" strokeWidth={2} strokeDasharray="5,3" />
          <polyline points={`${(tA[0] + tB[0]) / 2},${tBaseY - 10} ${(tA[0] + tB[0]) / 2 + 10},${tBaseY - 10} ${(tA[0] + tB[0]) / 2 + 10},${tBaseY}`} fill="none" stroke="#059669" strokeWidth={1.5} />
          {/* Labels */}
          <text x={(tA[0] + tB[0]) / 2} y={tA[1] - 10} textAnchor="middle" fontSize={13} fill="#dc2626">上底</text>
          <text x={(tD[0] + tC[0]) / 2} y={tBaseY + 20} textAnchor="middle" fontSize={13} fill="#2563eb">下底</text>
          <text x={(tA[0] + tB[0]) / 2 + 14} y={(tA[1] + tBaseY) / 2} fontSize={12} fill="#059669">高</text>
          <text x={tD[0] - 10} y={(tD[1] + tA[1]) / 2} textAnchor="end" fontSize={12} fill="#d97706">腰</text>
        </>)}

        {tab === 2 && (<>
          {/* Venn diagram */}
          <ellipse cx={210} cy={150} rx={180} ry={130} fill="none" stroke="#64748b" strokeWidth={2} />
          <text x={210} y={32} textAnchor="middle" fontSize={14} fontWeight={700} fill="#334155">四边形</text>
          <ellipse cx={170} cy={160} rx={120} ry={90} fill="#dbeafe" stroke="#2563eb" strokeWidth={2} opacity={0.7} />
          <text x={170} y={82} textAnchor="middle" fontSize={13} fontWeight={600} fill="#1d4ed8">平行四边形</text>
          <ellipse cx={150} cy={170} rx={75} ry={55} fill="#bbf7d0" stroke="#059669" strokeWidth={2} opacity={0.7} />
          <text x={150} y={128} textAnchor="middle" fontSize={12} fontWeight={600} fill="#047857">长方形</text>
          <ellipse cx={135} cy={178} rx={40} ry={30} fill="#fef08a" stroke="#ca8a04" strokeWidth={2} opacity={0.8} />
          <text x={135} y={182} textAnchor="middle" fontSize={12} fontWeight={700} fill="#92400e">正方形</text>
          {/* Trapezoid inside 四边形 */}
          <ellipse cx={332} cy={195} rx={42} ry={30} fill="#fce7f3" stroke="#db2777" strokeWidth={2} />
          <text x={332} y={200} textAnchor="middle" fontSize={12} fontWeight={600} fill="#be185d">梯形</text>
        </>)}
      </svg>

      {/* Controls */}
      {tab === 0 && (
        <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 13, color: '#475569', fontWeight: 600 }}>倾斜角度：{angle}°</span>
          <input type="range" min={20} max={80} value={angle} onChange={(e) => setAngle(+e.target.value)} style={{ flex: 1, accentColor: '#3b82f6' }} />
        </div>
      )}
      {tab === 1 && (
        <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
          {(['普通', '等腰', '直角'] as TrapezoidType[]).map((t) => (
            <button key={t} style={tabBtnStyle(trapType === t)} onClick={() => setTrapType(t)}>{t}梯形</button>
          ))}
        </div>
      )}

      {/* Info card */}
      <div style={{ marginTop: 14, padding: '10px 14px', background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
        <Info size={16} color="#2563eb" style={{ marginTop: 2, flexShrink: 0 }} />
        <div style={{ fontSize: 13, color: '#1e40af', lineHeight: 1.6 }}>
          {tab === 0 && <>平行四边形两组对边分别平行，拉动顶点可以改变形状——这就是「易变形」特性。高是从一边向对边作的垂线段。</>}
          {tab === 1 && <>梯形只有一组对边平行（上底∥下底），不平行的两边叫腰。等腰梯形两腰相等，直角梯形有一个角是直角。</>}
          {tab === 2 && <>四边形包含平行四边形和梯形。平行四边形中，长方形是特殊的（有直角），正方形又是特殊的长方形（四边相等）。</>}
        </div>
      </div>
    </div>
  );
}