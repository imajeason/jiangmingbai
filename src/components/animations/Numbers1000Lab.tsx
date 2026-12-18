'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, RotateCcw, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const PRESETS = [
  { label: '235', v: 235 },
  { label: '305', v: 305 },
  { label: '350', v: 350 },
  { label: '199', v: 199 },
  { label: '999', v: 999 },
];

function toChinese(n: number): string {
  if (n === 0) return '零';
  if (n === 1000) return '一千';
  const d = ['零','一','二','三','四','五','六','七','八','九'];
  let r = '';
  const h = Math.floor((n % 1000) / 100);
  const t = Math.floor((n % 100) / 10);
  const o = n % 10;
  if (h > 0) r += d[h] + '百';
  if (t === 0 && o === 0) return r || d[n];
  if (t > 0) {
    r += (t === 1 && h === 0 ? '十' : d[t] + '十');
  } else if (h > 0 && o > 0) {
    r += '零';
  }
  if (o > 0) r += d[o];
  return r;
}

function getZeroNote(n: number): string {
  if (n === 1000) return '🎉 10个一百是一千，末尾三个0都不读！';
  const h = Math.floor((n % 1000) / 100);
  const t = Math.floor((n % 100) / 10);
  const o = n % 10;
  if (h > 0 && t === 0 && o > 0) return '⚠️ 十位是0，读作时要读"零"！';
  if (o === 0 && n >= 10) return '✅ 末尾的0不读出来哦！';
  return '';
}

const COL_X = [72, 148, 224, 300];
const ROD_TOP = 65;
const BEAD_R = 9;
const BEAD_GAP = 21;
const MAX_B = 9;
const COLORS = ['#A855F7', '#45B7D1', '#4ECDC4', '#FF6B6B'];
const NAMES = ['千位', '百位', '十位', '个位'];

function Bead({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 2} rx={13} ry={5} fill="rgba(0,0,0,0.1)" />
      <ellipse cx={x} cy={y} rx={13} ry={9} fill={color} stroke="#fff" strokeWidth={1.5} />
      <ellipse cx={x - 4} cy={y - 3} rx={4} ry={2.5} fill="rgba(255,255,255,0.4)" />
    </g>
  );
}

export default function Numbers1000Lab() {
  const [num, setNum] = useState(235);
  const [celebrate, setCelebrate] = useState(false);
  const [flash, setFlash] = useState(false);

  const th = Math.floor(num / 1000);
  const h = Math.floor((num % 1000) / 100);
  const t = Math.floor((num % 100) / 10);
  const o = num % 10;
  const digits = [th, h, t, o];

  useEffect(() => {
    if (num === 1000) {
      setCelebrate(true);
      const timer = setTimeout(() => setCelebrate(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [num]);

  const addN = (n: number) => {
    const nv = Math.min(1000, num + n);
    if (nv !== num) {
      setNum(nv);
      setFlash(true);
      setTimeout(() => setFlash(false), 300);
    }
  };

  const reset = () => { setNum(235); setCelebrate(false); };

  const renderBeads = (col: number) => {
    const count = digits[col];
    const cx = COL_X[col];
    const beads: React.ReactElement[] = [];
    for (let i = 0; i < count; i++) {
      const by = ROD_TOP + 28 + (MAX_B - 1 - i) * BEAD_GAP;
      beads.push(<Bead key={`b${col}-${i}`} x={cx} y={by} color={COLORS[col]} />);
    }
    return beads;
  };

  const renderRod = (col: number) => {
    const cx = COL_X[col];
    const active = digits[col] > 0 || (col === 0 && num >= 1000);
    return (
      <g key={`rod${col}`}>
        <rect x={cx - 4} y={ROD_TOP} width={8} height={250} rx={4}
          fill={active ? '#94A3B8' : '#CBD5E1'} />
        {renderBeads(col)}
        <text x={cx} y={340} textAnchor="middle" fontSize={16} fontWeight={700}
          fill={COLORS[col]}>{NAMES[col]}</text>
        <rect x={cx - 22} y={350} width={44} height={28} rx={8}
          fill={active ? COLORS[col] : '#E2E8F0'} />
        <text x={cx} y={370} textAnchor="middle" fontSize={18} fontWeight={800}
          fill={active ? '#fff' : '#94A3B8'}>{digits[col]}</text>
      </g>
    );
  };

  const zeroNote = getZeroNote(num);
  const chineseStr = toChinese(num);

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#F59E0B" />
        <span style={{ fontWeight: 700, fontSize: 16 }}>1000以内数的认识</span>
        <span style={{ marginLeft: 'auto', fontSize: 13, color: '#64748B' }}>
          二年级下册 · 互动实验室
        </span>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <defs>
            <linearGradient id="bgG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EEF2FF" />
              <stop offset="100%" stopColor="#E0E7FF" />
            </linearGradient>
            <linearGradient id="panelG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F8FAFC" />
            </linearGradient>
          </defs>

          <rect width={720} height={420} rx={16} fill="url(#bgG)" />

          {/* ====== LEFT: Counter ====== */}
          <rect x={20} y={18} width={350} height={384} rx={14} fill="url(#panelG)"
            stroke="#C7D2FE" strokeWidth={1.5} />
          <text x={195} y={46} textAnchor="middle" fontSize={17} fontWeight={800} fill="#3730A3">
            互动计数器
          </text>

          {flash && (
            <rect x={20} y={18} width={350} height={384} rx={14}
              fill="rgba(99,102,241,0.06)" pointerEvents="none" />
          )}

          {COL_X.map((_, i) => renderRod(i))}

          {/* ====== RIGHT: Info Panel ====== */}
          <rect x={385} y={18} width={320} height={384} rx={14} fill="url(#panelG)"
            stroke="#C7D2FE" strokeWidth={1.5} />

          {/* 写作 */}
          <text x={545} y={52} textAnchor="middle" fontSize={14} fontWeight={700} fill="#6366F1">
            ✏️ 写作（阿拉伯数字）
          </text>
          <rect x={480} y={60} width={130} height={42} rx={10} fill="#EEF2FF" stroke="#818CF8" strokeWidth={2} />
          <text x={545} y={89} textAnchor="middle" fontSize={30} fontWeight={900} fill="#3730A3">
            {num}
          </text>

          {/* 读作 */}
          <text x={545} y={122} textAnchor="middle" fontSize={14} fontWeight={700} fill="#6366F1">
            📖 读作（中文）
          </text>
          <rect x={420} y={130} width={250} height={38} rx={10} fill="#ECFDF5" stroke="#34D399" strokeWidth={2} />
          <text x={545} y={156} textAnchor="middle" fontSize={22} fontWeight={800} fill="#065F46">
            {chineseStr}
          </text>

          {/* 数的组成 */}
          <text x={545} y={192} textAnchor="middle" fontSize={14} fontWeight={700} fill="#6366F1">
            🔢 数的组成
          </text>
          <rect x={400} y={200} width={290} height={50} rx={10} fill="#FEF3C7" stroke="#FBBF24" strokeWidth={2} />
          <text x={545} y={232} textAnchor="middle" fontSize={16} fontWeight={700} fill="#92400E">
            {num === 1000
              ? '1个千（10个百）'
              : `${h > 0 ? `${h}个百` : ''}${h > 0 && (t > 0 || o > 0) ? ' + ' : ''}${t > 0 ? `${t}个十` : ''}${(h > 0 || t > 0) && o > 0 ? ' + ' : ''}${o > 0 ? `${o}个一` : ''}${num === 0 ? '0' : ''}`}
          </text>

          {/* 数位分解 */}
          <rect x={400} y={260} width={290} height={66} rx={10} fill="#FFF7ED" stroke="#FB923C" strokeWidth={1.5} />
          <text x={545} y={278} textAnchor="middle" fontSize={13} fontWeight={600} fill="#9A3412">
            数位分解表
          </text>
          {['千位', '百位', '十位', '个位'].map((name, i) => {
            const bx = 412 + i * 68;
            return (
              <g key={`decomp${i}`}>
                <text x={bx + 26} y={295} textAnchor="middle" fontSize={11} fill="#78716C">{name}</text>
                <rect x={bx + 4} y={299} width={44} height={22} rx={5} fill={COLORS[i]} opacity={0.15} />
                <text x={bx + 26} y={315} textAnchor="middle" fontSize={16} fontWeight={800} fill={COLORS[i]}>
                  {digits[i]}
                </text>
              </g>
            );
          })}

          {/* 零的提示 */}
          {zeroNote && (
            <g>
              <rect x={400} y={328} width={290} height={36} rx={10}
                fill={zeroNote.startsWith('⚠') ? '#FEF2F2' : '#F0FDF4'}
                stroke={zeroNote.startsWith('⚠') ? '#FCA5A5' : '#86EFAC'} strokeWidth={1.5} />
              <text x={545} y={352} textAnchor="middle" fontSize={14} fontWeight={700}
                fill={zeroNote.startsWith('⚠') ? '#991B1B' : '#166534'}>
                {zeroNote}
              </text>
            </g>
          )}

          {/* 小口诀 */}
          <rect x={400} y={372} width={290} height={26} rx={8} fill="#EDE9FE" />
          <text x={545} y={391} textAnchor="middle" fontSize={12} fontWeight={600} fill="#5B21B6">
            💡 中间有0要读零，末尾有0不用读！
          </text>

          {/* ====== CELEBRATION OVERLAY ====== */}
          {celebrate && (
            <g>
              <rect width={720} height={420} rx={16} fill="rgba(0,0,0,0.35)" />
              {[
                [80, 60], [200, 90], [350, 50], [500, 70], [640, 55],
                [120, 150], [400, 130], [600, 160], [250, 200], [550, 220],
                [100, 300], [300, 320], [500, 340], [680, 300], [170, 370],
              ].map(([cx, cy], i) => (
                <g key={`c${i}`}>
                  <circle cx={cx} cy={cy} r={5 + (i % 4) * 2}
                    fill={['#FBBF24', '#F87171', '#34D399', '#A78BFA', '#FB923C'][i % 5]}
                    opacity={0.85}>
                    <animate attributeName="cy" values={`${cy};${cy - 30};${cy}`}
                      dur={`${1 + (i % 3) * 0.4}s`} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.9;0.4;0.9"
                      dur={`${1 + (i % 3) * 0.4}s`} repeatCount="indefinite" />
                  </circle>
                </g>
              ))}
              <rect x={160} y={150} width={400} height={120} rx={20} fill="#FEF3C7" stroke="#F59E0B" strokeWidth={3} />
              <text x={360} y={198} textAnchor="middle" fontSize={32} fontWeight={900} fill="#92400E">
                🎉 太棒了！
              </text>
              <text x={360} y={240} textAnchor="middle" fontSize={22} fontWeight={800} fill="#B45309">
                999 + 1 = 1000！千位亮啦！
              </text>
            </g>
          )}
        </svg>

        {/* ====== CONTROLS BELOW SVG ====== */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '10px 4px' }}>
          {PRESETS.map((p) => (
            <button
              key={p.v}
              className={num === p.v ? `${styles.controlBtn} ${styles.controlBtnActive}` : styles.controlBtn}
              onClick={() => setNum(p.v)}
            >
              {p.label}
            </button>
          ))}

          <span style={{ width: 1, background: '#CBD5E1', margin: '0 4px' }} />

          <button className={styles.controlBtn} onClick={() => addN(1)}>+1</button>
          <button className={styles.controlBtn} onClick={() => addN(10)}>+10</button>
          <button className={styles.controlBtn} onClick={() => addN(100)}>+100</button>

          <span style={{ width: 1, background: '#CBD5E1', margin: '0 4px' }} />

          <button className={styles.controlBtn} onClick={reset}>
            <RotateCcw size={14} style={{ marginRight: 4 }} />重置
          </button>
        </div>
      </div>
    </div>
  );
}