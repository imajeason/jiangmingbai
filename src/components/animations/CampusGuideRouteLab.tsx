'use client';

import React, { useState, useCallback } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Spot {
  id: number;
  name: string;
  row: number;
  col: number;
  x: number;
  y: number;
  icon: string;
}

const SPOTS: Spot[] = [
  { id: 0, name: '体育馆', row: 0, col: 0, x: 78, y: 84, icon: '🏟️' },
  { id: 1, name: '教学楼', row: 0, col: 1, x: 206, y: 84, icon: '🏫' },
  { id: 2, name: '图书馆', row: 0, col: 2, x: 334, y: 84, icon: '📚' },
  { id: 3, name: '食堂', row: 1, col: 0, x: 78, y: 208, icon: '🍽️' },
  { id: 4, name: '中心花园', row: 1, col: 1, x: 206, y: 208, icon: '🌳' },
  { id: 5, name: '科技馆', row: 1, col: 2, x: 334, y: 208, icon: '🔬' },
  { id: 6, name: '操场', row: 2, col: 0, x: 78, y: 332, icon: '⚽' },
  { id: 7, name: '校园大门', row: 2, col: 1, x: 206, y: 332, icon: '🚪' },
  { id: 8, name: '艺术楼', row: 2, col: 2, x: 334, y: 332, icon: '🎨' },
];

const GATE_ID = 7;
const CARD_W = 78;
const CARD_H = 50;

function getDirection(from: Spot, to: Spot): string {
  const dx = to.col - from.col;
  const dy = to.row - from.row;
  if (dy < 0 && dx > 0) return '东北';
  if (dy < 0 && dx < 0) return '西北';
  if (dy > 0 && dx > 0) return '东南';
  if (dy > 0 && dx < 0) return '西南';
  if (dy < 0) return '北';
  if (dy > 0) return '南';
  if (dx > 0) return '东';
  if (dx < 0) return '西';
  return '原地';
}

const PRESETS = [
  { label: '经典游览线', ids: [7, 4, 1, 2, 5] },
  { label: '运动美食线', ids: [7, 6, 3, 0] },
  { label: '全环线', ids: [7, 8, 5, 2, 1] },
];

function cardEdge(from: Spot, to: Spot): { sx: number; sy: number; ex: number; ey: number } {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;
  const padStart = Math.abs(ux) > Math.abs(uy) ? CARD_W / 2 + 2 : CARD_H / 2 + 2;
  const padEnd = padStart + 6;
  return {
    sx: from.x + ux * padStart,
    sy: from.y + uy * padStart,
    ex: to.x - ux * padEnd,
    ey: to.y - uy * padEnd,
  };
}

export default function CampusGuideRouteLab() {
  const [route, setRoute] = useState<number[]>(PRESETS[0].ids);
  const [showReturn, setShowReturn] = useState(false);

  const toggleSpot = useCallback((id: number) => {
    if (id === GATE_ID) return; // 固定起点：校园大门
    setRoute((prev) => {
      const idx = prev.indexOf(id);
      if (idx > 0) return prev.filter((x) => x !== id);
      if (prev.length >= 6) return prev;
      return [...prev, id];
    });
  }, []);

  const undoStep = useCallback(() => {
    setRoute((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  const reset = useCallback(() => {
    setRoute([GATE_ID]);
    setShowReturn(false);
  }, []);

  const loadPreset = useCallback((ids: number[]) => {
    setRoute(ids);
    setShowReturn(false);
  }, []);

  const segments = route.slice(0, -1).map((id, i) => {
    const from = SPOTS[id];
    const to = SPOTS[route[i + 1]];
    return { from, to, dir: getDirection(from, to) };
  });

  const retSegments = [...segments].reverse().map((seg) => ({
    from: seg.to,
    to: seg.from,
    dir: getDirection(seg.to, seg.from),
  }));

  const activeLines = showReturn
    ? retSegments.map((seg, i) => `${i + 1}. 从${seg.from.name}向「${seg.dir}」到${seg.to.name}`)
    : [
        `起点：从【${SPOTS[route[0]].name}】出发`,
        ...segments.map((seg, i) => `${i + 1}. 向「${seg.dir}」走到【${seg.to.name}】`),
      ];

  const roads: Array<[Spot, Spot]> = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 2; c++) {
      roads.push([SPOTS[r * 3 + c], SPOTS[r * 3 + c + 1]]);
    }
  }
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      roads.push([SPOTS[r * 3 + c], SPOTS[(r + 1) * 3 + c]]);
    }
  }

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#16a34a" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#166534' }}>校园小导游 · 路线规划与返程方向反转</span>
        <span style={{ marginLeft: 'auto', fontSize: 13, color: '#475569', fontWeight: 600 }}>
          已选 {route.length} / 6 站
        </span>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ display: 'block', borderRadius: 12 }}>
          <defs>
            <marker id="campusArrowFwd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb" />
            </marker>
            <marker id="campusArrowRet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c" />
            </marker>
          </defs>

          {/* Outer canvas background */}
          <rect x={0} y={0} width={720} height={420} rx={12} fill="#f0fdf4" />

          {/* Left campus map box */}
          <rect x={16} y={16} width={428} height={388} rx={12} fill="#ecfdf5" stroke="#86efac" strokeWidth={2} />
          <text x={32} y={38} fontSize={12} fontWeight={700} fill="#15803d">
            🗺️ 点击景点连线规划路线（起点固定：校园大门）
          </text>

          {/* Compass rose (top right of map, no overlap with spots) */}
          <g transform="translate(410, 48)">
            <circle cx={0} cy={0} r={22} fill="#ffffff" stroke="#86efac" strokeWidth={1.5} />
            <line x1={0} y1={-12} x2={0} y2={12} stroke="#94a3b8" strokeWidth={1.2} />
            <line x1={-12} y1={0} x2={12} y2={0} stroke="#94a3b8" strokeWidth={1.2} />
            <polygon points="0,-16 -3.5,-9 3.5,-9" fill="#ef4444" />
            <text x={0} y={-14} textAnchor="middle" fontSize={8.5} fontWeight={900} fill="#dc2626">
              北
            </text>
            <text x={0} y={20} textAnchor="middle" fontSize={8} fontWeight={700} fill="#64748b">
              南
            </text>
            <text x={-16} y={3} textAnchor="middle" fontSize={8} fontWeight={700} fill="#64748b">
              西
            </text>
            <text x={16} y={3} textAnchor="middle" fontSize={8} fontWeight={700} fill="#64748b">
              东
            </text>
          </g>

          {/* Road grid lines */}
          {roads.map(([a, b], i) => (
            <line
              key={`road-${i}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="#cbd5e1"
              strokeWidth={3}
              strokeDasharray="4 4"
            />
          ))}

          {/* Forward route arrows */}
          {segments.map((seg, i) => {
            const { sx, sy, ex, ey } = cardEdge(seg.from, seg.to);
            const mx = (sx + ex) / 2;
            const my = (sy + ey) / 2;
            return (
              <g key={`fwd-${i}`} opacity={showReturn ? 0.35 : 1}>
                <line
                  x1={sx}
                  y1={sy}
                  x2={ex}
                  y2={ey}
                  stroke="#2563eb"
                  strokeWidth={3.2}
                  markerEnd="url(#campusArrowFwd)"
                />
                {!showReturn && (
                  <g>
                    <rect x={mx - 17} y={my - 10} width={34} height={20} rx={6} fill="#2563eb" />
                    <text x={mx} y={my + 4} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#ffffff">
                      {seg.dir}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Return route arrows */}
          {showReturn &&
            retSegments.map((seg, i) => {
              const { sx, sy, ex, ey } = cardEdge(seg.from, seg.to);
              const mx = (sx + ex) / 2;
              const my = (sy + ey) / 2;
              return (
                <g key={`ret-${i}`}>
                  <line
                    x1={sx}
                    y1={sy}
                    x2={ex}
                    y2={ey}
                    stroke="#ea580c"
                    strokeWidth={3.4}
                    strokeDasharray="7 3"
                    markerEnd="url(#campusArrowRet)"
                  />
                  <rect x={mx - 17} y={my - 10} width={34} height={20} rx={6} fill="#ea580c" />
                  <text x={mx} y={my + 4} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#ffffff">
                    {seg.dir}
                  </text>
                </g>
              );
            })}

          {/* Spot cards */}
          {SPOTS.map((spot) => {
            const orderIdx = route.indexOf(spot.id);
            const isSelected = orderIdx >= 0;
            const isGate = spot.id === GATE_ID;
            return (
              <g
                key={spot.id}
                onClick={() => toggleSpot(spot.id)}
                style={{ cursor: isGate ? 'default' : 'pointer' }}
              >
                <rect
                  x={spot.x - CARD_W / 2}
                  y={spot.y - CARD_H / 2}
                  width={CARD_W}
                  height={CARD_H}
                  rx={10}
                  fill={isGate ? '#fef3c7' : isSelected ? '#dbeafe' : '#ffffff'}
                  stroke={isGate ? '#f59e0b' : isSelected ? '#2563eb' : '#94a3b8'}
                  strokeWidth={isSelected || isGate ? 2.2 : 1.4}
                />
                <text x={spot.x} y={spot.y - 4} textAnchor="middle" fontSize={17}>
                  {spot.icon}
                </text>
                <text x={spot.x} y={spot.y + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#1e293b">
                  {spot.name}
                </text>
                {isSelected && (
                  <g>
                    <circle
                      cx={spot.x + CARD_W / 2 - 4}
                      cy={spot.y - CARD_H / 2 + 4}
                      r={10}
                      fill={showReturn ? '#ea580c' : '#2563eb'}
                      stroke="#ffffff"
                      strokeWidth={1.5}
                    />
                    <text
                      x={spot.x + CARD_W / 2 - 4}
                      y={spot.y - CARD_H / 2 + 8}
                      textAnchor="middle"
                      fontSize={10.5}
                      fontWeight={800}
                      fill="#ffffff"
                    >
                      {showReturn ? route.length - orderIdx : orderIdx + 1}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Right guide panel */}
          <rect x={456} y={16} width={248} height={388} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.6} />
          <rect
            x={456}
            y={16}
            width={248}
            height={38}
            rx={12}
            fill={showReturn ? '#ffedd5' : '#dbeafe'}
          />
          <text
            x={580}
            y={40}
            textAnchor="middle"
            fontSize={14}
            fontWeight={800}
            fill={showReturn ? '#c2410c' : '#1e40af'}
          >
            {showReturn ? '🔄 原路返程导游词（方向反转）' : '🎤 去程导游词播报'}
          </text>

          {route.length <= 1 ? (
            <text x={580} y={180} textAnchor="middle" fontSize={13} fill="#64748b">
              请点击左侧地图上的景点添加路线
            </text>
          ) : (
            activeLines.slice(0, 6).map((line, i) => (
              <g key={`${line}-${i}`}>
                <rect
                  x={468}
                  y={66 + i * 42}
                  width={224}
                  height={34}
                  rx={8}
                  fill={showReturn ? '#fff7ed' : '#f8fafc'}
                  stroke={showReturn ? '#fdba74' : '#e2e8f0'}
                  strokeWidth={1.2}
                />
                <text
                  x={478}
                  y={87 + i * 42}
                  fontSize={11.8}
                  fontWeight={700}
                  fill={showReturn ? '#9a3412' : '#1e293b'}
                >
                  {line}
                </text>
              </g>
            ))
          )}

          {/* Bottom tip inside right panel */}
          <rect x={468} y={334} width={224} height={58} rx={9} fill="#fefce8" stroke="#facc15" strokeWidth={1.4} />
          <text x={580} y={355} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#92400e">
            {showReturn ? '✨ 返程反转魔法' : '💡 观测中心提醒'}
          </text>
          <text x={580} y={376} textAnchor="middle" fontSize={11} fontWeight={600} fill="#b45309">
            {showReturn
              ? '北↔南、东↔西、东北↔西南全反转！'
              : '每到一个新景点，要站在新位置看方向！'}
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {PRESETS.map((p) => (
            <button
              key={p.label}
              className={`${styles.controlBtn} ${JSON.stringify(route) === JSON.stringify(p.ids) ? styles.controlBtnActive : ''}`}
              onClick={() => loadPreset(p.ids)}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          <button className={styles.controlBtn} onClick={undoStep} disabled={route.length <= 1}>
            撤销一步
          </button>
          <button className={styles.controlBtn} onClick={reset}>
            <RotateCcw size={13} /> 重新规划
          </button>
          <button
            className={`${styles.controlBtn} ${showReturn ? styles.controlBtnActive : ''}`}
            onClick={() => setShowReturn((v) => !v)}
            disabled={route.length <= 1}
          >
            {showReturn ? '切回：去程路线' : '切换：原路返程（看方向反转）'}
          </button>
        </div>
      </div>
    </div>
  );
}
