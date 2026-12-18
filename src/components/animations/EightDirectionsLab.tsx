'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2, ArrowLeft, ArrowRight, HelpCircle, Award } from 'lucide-react';
import styles from '@/styles/animations.module.css';

/* ────────── 类型定义 ────────── */
interface Location {
  id: string;
  name: string;
  emoji: string;
  row: number; // 0=top,1=mid,2=bot
  col: number; // 0=left,1=mid,2=right
}

type Mode = 'radar' | 'swap';

/* ────────── 常量数据 ────────── */
const LOCATIONS: Location[] = [
  { id: 'zoo', name: '动物园', emoji: '🦁', row: 0, col: 0 },
  { id: 'amusement', name: '游乐园', emoji: '🎡', row: 0, col: 1 },
  { id: 'library', name: '图书馆', emoji: '📚', row: 0, col: 2 },
  { id: 'palace', name: '少年宫', emoji: '🏫', row: 1, col: 0 },
  { id: 'school', name: '学校', emoji: '🏠', row: 1, col: 1 },
  { id: 'hospital', name: '医院', emoji: '🏥', row: 1, col: 2 },
  { id: 'gym', name: '体育馆', emoji: '🏟️', row: 2, col: 0 },
  { id: 'stadium', name: '体育场', emoji: '⚽', row: 2, col: 1 },
  { id: 'lake', name: '湖泊', emoji: '🏞️', row: 2, col: 2 },
];

const DIR_NAMES = ['西北','北','东北','西','中心','东','西南','南','东南'];

function getDirection(fromId: string, toId: string): string {
  const from = LOCATIONS.find(l => l.id === fromId);
  const to = LOCATIONS.find(l => l.id === toId);
  if (!from || !to) return '';
  const dr = to.row - from.row;
  const dc = to.col - from.col;
  const idx = (dr + 1) * 3 + (dc + 1);
  return DIR_NAMES[idx] || '';
}

function getDirectionAngle(toId: string): number {
  const loc = LOCATIONS.find(l => l.id === toId);
  if (!loc) return 0;
  const dr = loc.row - 1;
  const dc = loc.col - 1;
  return Math.atan2(dc, -dr) * (180 / Math.PI);
}

/* ────────── SVG 地图坐标 ────────── */
const MAP_CX = 360;
const MAP_CY = 240;
const CELL = 90;

function locPos(loc: Location): { x: number; y: number } {
  return {
    x: MAP_CX + (loc.col - 1) * CELL,
    y: MAP_CY + (loc.row - 1) * CELL,
  };
}

/* ────────── 主组件 ────────── */
export default function EightDirectionsLab() {
  const [mode, setMode] = useState<Mode>('radar');
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null);
  const [needleAngle, setNeedleAngle] = useState<number>(0);
  const [targetNeedleAngle, setTargetNeedleAngle] = useState<number>(0);

  // swap mode
  const [swapFrom, setSwapFrom] = useState<string>('school');
  const [swapTo, setSwapTo] = useState<string>('amusement');
  const [swapStep, setSwapStep] = useState<number>(0); // 0=初始,1=展示正向,2=互换动画中,3=展示反向
  const [compassCenter, setCompassCenter] = useState<{ x: number; y: number }>({ x: MAP_CX, y: MAP_CY });

  // 平滑旋转指针
  useEffect(() => {
    let raf: number;
    const animate = () => {
      setNeedleAngle(prev => {
        const diff = targetNeedleAngle - prev;
        if (Math.abs(diff) < 0.5) return targetNeedleAngle;
        // 处理最短路径旋转
        let d = diff;
        while (d > 180) d -= 360;
        while (d < -180) d += 360;
        raf = requestAnimationFrame(animate);
        return prev + d * 0.12;
      });
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [targetNeedleAngle]);

  // swap mode compass center animation
  useEffect(() => {
    if (mode !== 'swap') return;
    const targetLoc = LOCATIONS.find(l => l.id === swapTo);
    if (!targetLoc) return;
    const targetPos = locPos(targetLoc);
    let raf: number;
    const animate = () => {
      setCompassCenter(prev => {
        const dx = targetPos.x - prev.x;
        const dy = targetPos.y - prev.y;
        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return targetPos;
        raf = requestAnimationFrame(animate);
        return { x: prev.x + dx * 0.1, y: prev.y + dy * 0.1 };
      });
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [mode, swapTo, swapStep]);

  const handleSelectTarget = useCallback((id: string) => {
    if (mode !== 'radar') return;
    setSelectedTarget(id);
    setTargetNeedleAngle(getDirectionAngle(id));
  }, [mode]);

  const handleModeSwitch = (m: Mode) => {
    setMode(m);
    setSelectedTarget(null);
    setTargetNeedleAngle(0);
    setSwapStep(0);
    setCompassCenter({ x: MAP_CX, y: MAP_CY });
  };

  const handleDoSwap = () => {
    if (swapStep === 0) {
      setSwapStep(1); // show forward direction
    } else if (swapStep === 1) {
      setSwapStep(2); // animate compass moving
      setTimeout(() => setSwapStep(3), 800);
    } else if (swapStep === 3) {
      // reset swap
      setSwapStep(0);
      setCompassCenter({ x: MAP_CX, y: MAP_CY });
    }
  };

  const handleReset = () => {
    setSelectedTarget(null);
    setTargetNeedleAngle(0);
    setSwapStep(0);
    setCompassCenter({ x: MAP_CX, y: MAP_CY });
  };

  const dirFromSchoolToTarget = selectedTarget ? getDirection('school', selectedTarget) : '';
  const forwardDir = getDirection(swapFrom, swapTo);
  const reverseDir = getDirection(swapTo, swapFrom);
  const fromLoc = LOCATIONS.find(l => l.id === swapFrom);
  const toLoc = LOCATIONS.find(l => l.id === swapTo);

  /* ────────── 渲染 ────────── */
  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>八方位实验室：罗盘与观察中心互换</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 10px', borderRadius: 'var(--radius-full)', background: '#dbeafe', color: '#1d4ed8', fontWeight: 600 }}>
            三年级下册 · 位置与方向
          </span>
        </div>
        <div className={styles.labControls}>
          <button
            className={`${styles.controlBtn} ${mode === 'radar' ? styles.controlBtnActive : ''}`}
            onClick={() => handleModeSwitch('radar')}
            style={{ fontSize: '0.82rem', padding: '6px 14px' }}
          >
            🧭 八方位雷达
          </button>
          <button
            className={`${styles.controlBtn} ${mode === 'swap' ? styles.controlBtnActive : ''}`}
            onClick={() => handleModeSwitch('swap')}
            style={{ fontSize: '0.82rem', padding: '6px 14px' }}
          >
            🔄 观察中心互换
          </button>
        </div>
      </div>

      {/* 核心 SVG */}
      <div className={styles.canvasWrapper} style={{ minHeight: '520px', padding: '12px' }}>
        <svg viewBox="0 0 720 500" width="100%" height="500" style={{ maxWidth: '720px' }}>
          <defs>
            <radialGradient id="edgCompassBg" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e0f2fe" />
            </radialGradient>
            <marker id="edgArrowRed" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 Z" fill="#ef4444" />
            </marker>
            <filter id="edgShadow">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.15" />
            </filter>
          </defs>

          {/* 标题 */}
          <text x="360" y="28" textAnchor="middle" fontSize="20" fontWeight="900" fill="#0f172a">
            {mode === 'radar' ? '🧭 八方位雷达 — 点击地点看方向！' : '🔄 观察中心互换 — 谁在谁的哪一面？'}
          </text>

          {/* ====== 罗盘（可移动中心） ====== */}
          {(() => {
            const cx = mode === 'swap' ? compassCenter.x : MAP_CX;
            const cy = mode === 'swap' && swapStep >= 2 ? compassCenter.y : MAP_CY - 100;
            const compassR = 55;
            return (
              <g filter="url(#edgShadow)">
                {/* 罗盘底盘 */}
                <circle cx={cx} cy={cy} r={compassR} fill="url(#edgCompassBg)" stroke="#2563eb" strokeWidth="2.5" />
                <circle cx={cx} cy={cy} r={compassR - 4} fill="none" stroke="#93c5fd" strokeWidth="1" />

                {/* 方位文字 */}
                {[
                  { label: '北', angle: 0 },
                  { label: '东北', angle: 45 },
                  { label: '东', angle: 90 },
                  { label: '东南', angle: 135 },
                  { label: '南', angle: 180 },
                  { label: '西南', angle: 225 },
                  { label: '西', angle: 270 },
                  { label: '西北', angle: 315 },
                ].map(d => {
                  const rad = (d.angle - 90) * Math.PI / 180;
                  const tx = cx + Math.cos(rad) * (compassR - 16);
                  const ty = cy + Math.sin(rad) * (compassR - 16);
                  return (
                    <text key={d.label} x={tx} y={ty + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e40af">
                      {d.label}
                    </text>
                  );
                })}

                {/* 红色指针 */}
                <g transform={`rotate(${needleAngle}, ${cx}, ${cy})`}>
                  <polygon
                    points={`${cx},${cy - compassR + 12} ${cx - 5},${cy + 6} ${cx + 5},${cy + 6}`}
                    fill="#ef4444"
                    stroke="#b91c1c"
                    strokeWidth="0.5"
                  />
                </g>
                {/* 中心圆点 */}
                <circle cx={cx} cy={cy} r="4" fill="#1e40af" />

                {/* 罗盘中心标注 */}
                {mode === 'swap' && swapStep >= 2 && (
                  <text x={cx} y={cy + compassR + 16} textAnchor="middle" fontSize="11" fontWeight="800" fill="#dc2626">
                    观察中心：{toLoc?.name || ''}
                  </text>
                )}
              </g>
            );
          })()}

          {/* ====== 3×3 校园地图 ====== */}
          <g>
            {/* 背景网格 */}
            {LOCATIONS.map(loc => {
              const pos = locPos(loc);
              const isSelected = mode === 'radar' && selectedTarget === loc.id;
              const isSwapFrom = mode === 'swap' && swapFrom === loc.id;
              const isSwapTo = mode === 'swap' && swapTo === loc.id;
              const isCenter = loc.id === 'school';

              let fillColor = '#f8fafc';
              let strokeColor = '#cbd5e1';
              let strokeWidth = 1.5;

              if (isSelected) { fillColor = '#fef3c7'; strokeColor = '#f59e0b'; strokeWidth = 2.5; }
              if (isSwapFrom) { fillColor = '#dbeafe'; strokeColor = '#2563eb'; strokeWidth = 2.5; }
              if (isSwapTo) { fillColor = '#fce7f3'; strokeColor = '#db2777'; strokeWidth = 2.5; }
              if (isCenter && mode === 'radar') { fillColor = '#ecfdf5'; strokeColor = '#22c55e'; strokeWidth = 2; }

              return (
                <g
                  key={loc.id}
                  onClick={() => handleSelectTarget(loc.id)}
                  style={{ cursor: mode === 'radar' ? 'pointer' : 'default' }}
                >
                  <rect
                    x={pos.x - 38}
                    y={pos.y - 32}
                    width="76"
                    height="64"
                    rx="10"
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={strokeWidth}
                  />
                  <text x={pos.x} y={pos.y - 8} textAnchor="middle" fontSize="22">
                    {loc.emoji}
                  </text>
                  <text x={pos.x} y={pos.y + 16} textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">
                    {loc.name}
                  </text>
                </g>
              );
            })}

            {/* 连接线：从中心到学校/目标 */}
            {mode === 'radar' && selectedTarget && selectedTarget !== 'school' && (() => {
              const from = locPos(LOCATIONS.find(l => l.id === 'school')!);
              const to = locPos(LOCATIONS.find(l => l.id === selectedTarget)!);
              return (
                <line
                  x1={from.x} y1={from.y}
                  x2={to.x} y2={to.y}
                  stroke="#ef4444"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  markerEnd="url(#edgArrowRed)"
                />
              );
            })()}

            {/* swap mode: 连线 */}
            {mode === 'swap' && swapStep >= 1 && (() => {
              const from = locPos(LOCATIONS.find(l => l.id === swapFrom)!);
              const to = locPos(LOCATIONS.find(l => l.id === swapTo)!);
              return (
                <line
                  x1={from.x} y1={from.y}
                  x2={to.x} y2={to.y}
                  stroke="#7c3aed"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />
              );
            })()}
          </g>

          {/* ====== 底部信息面板 ====== */}
          <g transform="translate(60, 400)">
            {mode === 'radar' && (
              <>
                {selectedTarget && selectedTarget !== 'school' ? (
                  <>
                    <rect x="0" y="0" width="600" height="70" rx="12" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
                    <text x="300" y="30" textAnchor="middle" fontSize="18" fontWeight="900" fill="#92400e">
                      {`${LOCATIONS.find(l => l.id === selectedTarget)?.name || ''} 在中心学校的【${dirFromSchoolToTarget}】方向`}
                    </text>
                    <text x="300" y="55" textAnchor="middle" fontSize="12" fontWeight="600" fill="#b45309">
                      提示：先找到正北方向，再判断偏东还是偏西！
                    </text>
                  </>
                ) : (
                  <>
                    <rect x="0" y="0" width="600" height="70" rx="12" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
                    <text x="300" y="30" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">
                      👆 点击地图上任意地点，罗盘指针会指向该方位！
                    </text>
                    <text x="300" y="55" textAnchor="middle" fontSize="12" fontWeight="600" fill="#94a3b8">
                      中心学校（绿色）是你的观察原点，试着找出所有八个方向吧！
                    </text>
                  </>
                )}
              </>
            )}

            {mode === 'swap' && (
              <>
                {swapStep === 0 && (
                  <>
                    <rect x="0" y="0" width="600" height="70" rx="12" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
                    <text x="300" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">
                      选择两个地点，点击下方按钮开始探索！
                    </text>
                    <text x="300" y="52" textAnchor="middle" fontSize="12" fontWeight="600" fill="#94a3b8">
                      {`当前：${fromLoc?.name || ''}（蓝）vs ${toLoc?.name || ''}（粉）`}
                    </text>
                  </>
                )}
                {swapStep === 1 && (
                  <>
                    <rect x="0" y="0" width="600" height="70" rx="12" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
                    <text x="300" y="28" textAnchor="middle" fontSize="17" fontWeight="900" fill="#1e40af">
                      {`${toLoc?.name || ''} 在 ${fromLoc?.name || ''} 的【${forwardDir}】方向`}
                    </text>
                    <text x="300" y="52" textAnchor="middle" fontSize="12" fontWeight="600" fill="#3b82f6">
                      站在{fromLoc?.name || ''}看，{toLoc?.name || ''}在【{forwardDir}】方。那反过来呢？点击互换！
                    </text>
                  </>
                )}
                {swapStep === 3 && (
                  <>
                    <rect x="0" y="0" width="600" height="70" rx="12" fill="#fce7f3" stroke="#db2777" strokeWidth="2" />
                    <text x="300" y="24" textAnchor="middle" fontSize="15" fontWeight="900" fill="#9d174d">
                      {`${toLoc?.name || ''} 在 ${fromLoc?.name || ''} 的【${forwardDir}】方`}
                    </text>
                    <text x="300" y="46" textAnchor="middle" fontSize="15" fontWeight="900" fill="#be185d">
                      {`${fromLoc?.name || ''} 在 ${toLoc?.name || ''} 的【${reverseDir}】方`}
                    </text>
                    <text x="300" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9d174d">
                      💡 观察中心变了，方向就变成相反的！这就是「的」字前面的地点是参照点！
                    </text>
                  </>
                )}
              </>
            )}
          </g>
        </svg>
      </div>

      {/* 底部控制面板 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {mode === 'radar' && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
                  <HelpCircle size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
                  快速选择方位：
                </span>
                {LOCATIONS.filter(l => l.id !== 'school').map(loc => (
                  <button
                    key={loc.id}
                    className={`${styles.controlBtn} ${selectedTarget === loc.id ? styles.controlBtnActive : ''}`}
                    onClick={() => handleSelectTarget(loc.id)}
                    style={{ fontSize: '0.78rem' }}
                  >
                    {loc.emoji} {getDirection('school', loc.id)}
                  </button>
                ))}
              </div>
            </>
          )}

          {mode === 'swap' && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
                  观察中心（参照点）：
                </span>
                {LOCATIONS.filter(l => l.id !== swapTo).map(loc => (
                  <button
                    key={loc.id}
                    className={`${styles.controlBtn} ${swapFrom === loc.id ? styles.controlBtnActive : ''}`}
                    onClick={() => { setSwapFrom(loc.id); setSwapStep(0); }}
                    style={{ fontSize: '0.78rem' }}
                  >
                    {loc.emoji} {loc.name}
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
                  目标地点：
                </span>
                {LOCATIONS.filter(l => l.id !== swapFrom).map(loc => (
                  <button
                    key={loc.id}
                    className={`${styles.controlBtn} ${swapTo === loc.id ? styles.controlBtnActive : ''}`}
                    onClick={() => { setSwapTo(loc.id); setSwapStep(0); }}
                    style={{ fontSize: '0.78rem' }}
                  >
                    {loc.emoji} {loc.name}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* 操作按钮 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              borderTop: '1px solid #f1f5f9',
              paddingTop: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {mode === 'swap' && (
                <button
                  className="btn btn-primary"
                  onClick={handleDoSwap}
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  <RotateCcw size={15} />
                  <span>
                    {swapStep === 0 ? '开始探索方向' : swapStep === 1 ? '互换观察中心！' : '重新探索'}
                  </span>
                </button>
              )}

              <button
                className="btn btn-secondary"
                onClick={handleReset}
                style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                title="重置"
              >
                <RotateCcw size={14} />
                <span>重置</span>
              </button>
            </div>

            {/* 状态提示 */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {mode === 'radar' ? (
                <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: 'var(--radius-full)', background: '#dbeafe', color: '#1d4ed8', fontWeight: 600 }}>
                  🧭 雷达模式：点击地图探索八方位
                </span>
              ) : (
                <>
                  {['选择地点', '正向观察', '互换中心', '反向观察'].map((title, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: '0.72rem',
                        padding: '3px 8px',
                        borderRadius: 'var(--radius-full)',
                        background: swapStep === idx ? '#7c3aed' : '#f1f5f9',
                        color: swapStep === idx ? '#ffffff' : '#64748b',
                        fontWeight: 600,
                      }}
                    >
                      {idx + 1}. {title}
                    </span>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}