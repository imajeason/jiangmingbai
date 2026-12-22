'use client';

import React, { useState } from 'react';
import { Sparkles, ArrowLeftRight, Wand2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const COLORS = ['#3b82f6', '#f97316', '#10b981', '#a855f7'];
const CHALLENGES = [
  { nums: [28, 56, 72], pairs: [[0, 2]], desc: '28+72=100' },
  { nums: [115, 132, 118, 85], pairs: [[0, 3], [1, 2]], desc: '115+85=200, 132+118=250' },
  { nums: [64, 175, 36, 25], pairs: [[0, 2], [1, 3]], desc: '64+36=100, 175+25=200' },
];

export default function AdditionLawsLab() {
  const [mode, setMode] = useState<'demo' | 'challenge'>('demo');
  const [law, setLaw] = useState<'commutative' | 'associative'>('commutative');
  const [swapped, setSwapped] = useState(false);
  const [grouped, setGrouped] = useState(false);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [solved, setSolved] = useState(false);

  const ch = CHALLENGES[challengeIdx];

  const renderCommutative = () => {
    const a = 35, b = 67, total = a + b;
    const scale = 4.2;
    const barY = 76;
    const firstVal = swapped ? b : a;
    const secondVal = swapped ? a : b;
    const firstColor = swapped ? COLORS[1] : COLORS[0];
    const secondColor = swapped ? COLORS[0] : COLORS[1];
    return (
      <svg viewBox="0 0 500 220" width="100%" style={{ maxHeight: 240 }}>
        <text x="250" y="32" textAnchor="middle" fontSize="18" fontWeight="700" fill="#1e3a8a">
          交换律：{swapped ? `${b} + ${a}` : `${a} + ${b}`} = {total}
        </text>
        <rect x={30} y={barY} width={firstVal * scale} height={42} rx={6} fill={firstColor} style={{ transition: 'all 0.4s' }} />
        <text x={30 + (firstVal * scale) / 2} y={barY + 27} textAnchor="middle" fontSize="16" fill="#fff" fontWeight="700">{firstVal}</text>
        <rect x={30 + firstVal * scale} y={barY} width={secondVal * scale} height={42} rx={6} fill={secondColor} style={{ transition: 'all 0.4s' }} />
        <text x={30 + firstVal * scale + (secondVal * scale) / 2} y={barY + 27} textAnchor="middle" fontSize="16" fill="#fff" fontWeight="700">{secondVal}</text>
        <rect x={30} y={barY + 56} width={total * scale} height={40} rx={6} fill={COLORS[2]} />
        <text x={30 + (total * scale) / 2} y={barY + 82} textAnchor="middle" fontSize="16" fill="#fff" fontWeight="700">总长不变 = {total}</text>
        <text x={250} y={202} textAnchor="middle" fontSize="14" fill="#64748b">交换两个加数的位置，和不变！</text>
      </svg>
    );
  };

  const renderAssociative = () => {
    const a = 25, b = 47, c = 53;
    const scale = 3.5;
    const barY = 80;
    return (
      <svg viewBox="0 0 500 280" width="100%" style={{ maxHeight: 280 }}>
        <text x="250" y="30" textAnchor="middle" fontSize="18" fontWeight="700" fill="#1e3a8a">
          结合律：{grouped ? 'a + (b+c)' : '(a+b) + c'} = {a + b + c}
        </text>
        <rect x={20} y={barY} width={a * scale} height={36} rx={5} fill={COLORS[0]} />
        <text x={20 + a * scale / 2} y={barY + 24} textAnchor="middle" fontSize="14" fill="#fff" fontWeight="600">{a}</text>
        {!grouped ? (
          <>
            <rect x={20 + a * scale} y={barY} width={b * scale} height={36} rx={5} fill={COLORS[1]} />
            <text x={20 + a * scale + b * scale / 2} y={barY + 24} textAnchor="middle" fontSize="14" fill="#fff" fontWeight="600">{b}</text>
            <rect x={20 + (a + b) * scale} y={barY} width={c * scale} height={36} rx={5} fill={COLORS[2]} />
            <text x={20 + (a + b) * scale + c * scale / 2} y={barY + 24} textAnchor="middle" fontSize="14" fill="#fff" fontWeight="600">{c}</text>
            <rect x={16} y={barY - 4} width={(a + b) * scale + 8} height={44} rx={8} fill="none" stroke="#ef4444" strokeWidth={3} />
            <text x={250} y={150} textAnchor="middle" fontSize="13" fill="#64748b">先算 ({a}+{b})={a + b}，再加 {c}</text>
          </>
        ) : (
          <>
            <rect x={20 + a * scale} y={barY} width={b * scale} height={36} rx={5} fill={COLORS[1]} />
            <text x={20 + a * scale + b * scale / 2} y={barY + 24} textAnchor="middle" fontSize="14" fill="#fff" fontWeight="600">{b}</text>
            <rect x={20 + (a + b) * scale} y={barY} width={c * scale} height={36} rx={5} fill={COLORS[2]} />
            <text x={20 + (a + b) * scale + c * scale / 2} y={barY + 24} textAnchor="middle" fontSize="14" fill="#fff" fontWeight="600">{c}</text>
            <rect x={20 + a * scale - 4} y={barY - 4} width={(b + c) * scale + 8} height={44} rx={8} fill="none" stroke="#ef4444" strokeWidth={3} />
            <text x={250} y={150} textAnchor="middle" fontSize="13" fill="#64748b">先算 ({b}+{c})={b + c}，再加 {a}</text>
          </>
        )}
        <rect x={20} y={barY + 60} width={(a + b + c) * scale} height={36} rx={5} fill={COLORS[3]} />
        <text x={20 + (a + b + c) * scale / 2} y={barY + 84} textAnchor="middle" fontSize="14" fill="#fff" fontWeight="600">总长 = {a + b + c}</text>
        <text x={250} y={260} textAnchor="middle" fontSize="14" fill="#64748b">改变运算顺序，和不变！</text>
      </svg>
    );
  };

  const renderChallenge = () => {
    const sum = ch.nums.reduce((s, n) => s + n, 0);
    const barMaxW = 460;
    const scale = barMaxW / sum;
    const barY = 74;

    const orderedItems = (() => {
      if (!solved) return ch.nums.map((n, i) => ({ n, color: COLORS[i % COLORS.length] }));
      const out: { n: number; color: string }[] = [];
      const used = new Array(ch.nums.length).fill(false);
      for (const [i, j] of ch.pairs) {
        out.push({ n: ch.nums[i], color: COLORS[i % COLORS.length] });
        out.push({ n: ch.nums[j], color: COLORS[j % COLORS.length] });
        used[i] = true;
        used[j] = true;
      }
      ch.nums.forEach((n, idx) => {
        if (!used[idx]) out.push({ n, color: COLORS[idx % COLORS.length] });
      });
      return out;
    })();

    let curX = 30;
    return (
      <svg viewBox="0 0 520 220" width="100%" style={{ maxHeight: 240 }}>
        <text x="260" y="28" textAnchor="middle" fontSize="16" fontWeight="700" fill="#1e3a8a">
          {ch.nums.join(' + ')} = {sum}
        </text>
        <text x="260" y="54" textAnchor="middle" fontSize="13" fill={solved ? '#16a34a' : '#64748b'} fontWeight={solved ? 600 : 400}>
          {solved ? `✨ 凑整配对：${ch.desc}` : '按原顺序排列（不容易直接口算凑整）'}
        </text>
        {orderedItems.map((item, i) => {
          const w = item.n * scale;
          const x = curX;
          curX += w;
          return (
            <g key={i}>
              <rect x={x} y={barY} width={Math.max(w - 2, 16)} height={40} rx={5} fill={item.color} />
              <text x={x + Math.max(w - 2, 16) / 2} y={barY + 25} textAnchor="middle" fontSize="13" fill="#fff" fontWeight="700">{item.n}</text>
            </g>
          );
        })}
        <rect x={30} y={barY + 56} width={barMaxW} height={38} rx={6} fill="#fbbf24" />
        <text x={260} y={barY + 80} textAnchor="middle" fontSize="14" fill="#92400e" fontWeight="700">总和不变 = {sum}</text>
        <text x="260" y={200} textAnchor="middle" fontSize="13" fill="#64748b">
          {solved ? '🎉 凑整好朋友配对成功！交换律+结合律让计算更简单！' : '点击下方按钮施展魔法，找到能凑整的好朋友！'}
        </text>
      </svg>
    );
  };

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 560, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>加法凑整好朋友实验室</span>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        <button onClick={() => { setMode('demo'); setSwapped(false); setGrouped(false); }}
          style={{ padding: '6px 14px', borderRadius: 8, border: mode === 'demo' ? '2px solid #2563eb' : '1px solid #cbd5e1', background: mode === 'demo' ? '#eff6ff' : '#fff', color: '#1e40af', fontWeight: 600, cursor: 'pointer', fontSize: 13 }}>
          📐 定律演示
        </button>
        <button onClick={() => { setMode('challenge'); setSolved(false); }}
          style={{ padding: '6px 14px', borderRadius: 8, border: mode === 'challenge' ? '2px solid #2563eb' : '1px solid #cbd5e1', background: mode === 'challenge' ? '#eff6ff' : '#fff', color: '#1e40af', fontWeight: 600, cursor: 'pointer', fontSize: 13 }}>
          🧩 连加凑整挑战
        </button>
      </div>

      {mode === 'demo' && (
        <div style={{ marginBottom: 10 }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
            <button onClick={() => { setLaw('commutative'); setSwapped(false); }}
              style={{ padding: '5px 12px', borderRadius: 6, border: law === 'commutative' ? '2px solid #f97316' : '1px solid #e2e8f0', background: law === 'commutative' ? '#fff7ed' : '#fff', fontSize: 13, cursor: 'pointer', fontWeight: 500 }}>
              <ArrowLeftRight size={14} style={{ verticalAlign: 'middle' }} /> 交换律 a+b=b+a
            </button>
            <button onClick={() => { setLaw('associative'); setGrouped(false); }}
              style={{ padding: '5px 12px', borderRadius: 6, border: law === 'associative' ? '2px solid #f97316' : '1px solid #e2e8f0', background: law === 'associative' ? '#fff7ed' : '#fff', fontSize: 13, cursor: 'pointer', fontWeight: 500 }}>
              结合律 (a+b)+c=a+(b+c)
            </button>
          </div>
          {law === 'commutative' ? renderCommutative() : renderAssociative()}
          <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
            {law === 'commutative' && (
              <button onClick={() => setSwapped(!swapped)}
                style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: '#3b82f6', color: '#fff', fontWeight: 600, cursor: 'pointer', fontSize: 14 }}>
                🔄 {swapped ? '换回来' : '交换位置！'}
              </button>
            )}
            {law === 'associative' && (
              <button onClick={() => setGrouped(!grouped)}
                style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: '#3b82f6', color: '#fff', fontWeight: 600, cursor: 'pointer', fontSize: 14 }}>
                🔄 {grouped ? '换回来' : '移动括号！'}
              </button>
            )}
          </div>
        </div>
      )}

      {mode === 'challenge' && (
        <div style={{ marginBottom: 10 }}>
          <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
            {CHALLENGES.map((_, i) => (
              <button key={i} onClick={() => { setChallengeIdx(i); setSolved(false); }}
                style={{ padding: '5px 10px', borderRadius: 6, border: challengeIdx === i ? '2px solid #10b981' : '1px solid #e2e8f0', background: challengeIdx === i ? '#ecfdf5' : '#fff', fontSize: 12, cursor: 'pointer', fontWeight: 500 }}>
                第{i + 1}题
              </button>
            ))}
          </div>
          {renderChallenge()}
          <button onClick={() => setSolved(!solved)} disabled={solved}
            style={{ marginTop: 8, padding: '8px 16px', borderRadius: 8, border: 'none', background: solved ? '#94a3b8' : '#10b981', color: '#fff', fontWeight: 600, cursor: solved ? 'default' : 'pointer', fontSize: 14 }}>
            <Wand2 size={14} style={{ verticalAlign: 'middle' }} /> {solved ? '已施展魔法 ✨' : '一键施展交换+结合魔法！'}
          </button>
        </div>
      )}

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#fefce8', border: '1px solid #fde047', fontSize: 13, color: '#854d0e', lineHeight: 1.6 }}>
        <strong>💡 算理提示：</strong><br />
        • 交换律：a + b = b + a，两个数相加交换位置，和不变。<br />
        • 结合律：(a + b) + c = a + (b + c)，三个数相加改变顺序，和不变。<br />
        • 凑整技巧：找到能凑成整十、整百的"好朋友"先算，计算更快更准！
      </div>
    </div>
  );
}