'use client';

import React, { useState } from 'react';

type Judgment = 'certain' | 'possible' | 'impossible';

interface EventItem {
  id: string;
  text: string;
  answer: Judgment;
  reason: string;
}

const EVENTS: EventItem[] = [
  { id: 'sun', text: '太阳明天从东方升起', answer: 'certain', reason: '这是客观规律，100% 确定会发生，属于“一定”。' },
  { id: 'all-red', text: '从全是红球的袋子里摸出 1 个白球', answer: 'impossible', reason: '袋子里根本没有白球，怎么摸都不可能出现，属于“不可能”。' },
  { id: 'rain', text: '明天下午会下雨', answer: 'possible', reason: '受天气变化影响，可能下也可能不下，属于“可能”。' },
  { id: 'dice7', text: '掷一个普通六面骰子，朝上的数是 7', answer: 'impossible', reason: '普通骰子只有 1~6 六个面，不可能出现 7。' },
  { id: 'monday', text: '今天是星期三，明天是星期四', answer: 'certain', reason: '星期顺序固定不变，今天周三明天一定是周四。' },
  { id: 'coin', text: '抛一枚硬币，落地后正面朝上', answer: 'possible', reason: '正面和反面都有机会朝上，单次结果不确定，属于“可能”。' },
];

const BAG_MODES = [
  { name: '全红袋（6红0白）', red: 6, white: 0, label: '摸出红球：一定 ｜ 摸出白球：不可能' },
  { name: '混合袋（3红3白）', red: 3, white: 3, label: '摸出红球：可能 ｜ 摸出白球：可能' },
  { name: '全白袋（0红6白）', red: 0, white: 6, label: '摸出红球：不可能 ｜ 摸出白球：一定' },
];

const LABEL_MAP: Record<Judgment, { text: string; bg: string; color: string; border: string }> = {
  certain: { text: '一定', bg: '#dcfce7', color: '#166534', border: '#22c55e' },
  possible: { text: '可能', bg: '#fef3c7', color: '#92400e', border: '#f59e0b' },
  impossible: { text: '不可能', bg: '#fee2e2', color: '#991b1b', border: '#ef4444' },
};

export default function ProbabilityBasicsLab() {
  const [bagIdx, setBagIdx] = useState<number>(1);
  const [lastBall, setLastBall] = useState<'red' | 'white' | null>(null);
  const [choices, setChoices] = useState<Record<string, Judgment>>({});

  const bag = BAG_MODES[bagIdx];

  const drawBall = () => {
    const pick = Math.random() * (bag.red + bag.white);
    setLastBall(pick < bag.red ? 'red' : 'white');
  };

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: '#0f172a', marginBottom: 10 }}>实验一：切换袋子里的球，亲手摸一摸</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        {BAG_MODES.map((b, i) => (
          <button
            key={b.name}
            onClick={() => {
              setBagIdx(i);
              setLastBall(null);
            }}
            style={{
              padding: '6px 12px',
              borderRadius: 999,
              border: bagIdx === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: bagIdx === i ? '#2563eb' : '#f8fafc',
              color: bagIdx === i ? '#ffffff' : '#0f172a',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {b.name}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', minWidth: 180 }}>
          {Array.from({ length: bag.red }).map((_, i) => (
            <span key={`r-${i}`} style={{ width: 28, height: 28, borderRadius: '50%', background: '#ef4444', border: '2px solid #991b1b', display: 'inline-block' }} />
          ))}
          {Array.from({ length: bag.white }).map((_, i) => (
            <span key={`w-${i}`} style={{ width: 28, height: 28, borderRadius: '50%', background: '#ffffff', border: '2px solid #64748b', display: 'inline-block' }} />
          ))}
        </div>

        <button
          onClick={drawBall}
          style={{
            padding: '8px 18px',
            borderRadius: 10,
            border: 'none',
            background: '#0f172a',
            color: '#ffffff',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          摸一个球！
        </button>

        <div style={{ fontSize: 13.5, color: '#1e293b' }}>
          {lastBall ? (
            <span>
              摸到了：<strong style={{ color: lastBall === 'red' ? '#dc2626' : '#334155' }}>{lastBall === 'red' ? '红球' : '白球'}</strong>
            </span>
          ) : (
            <span style={{ color: '#64748b' }}>点击按钮试试看</span>
          )}
          <div style={{ fontSize: 12.5, color: '#0369a1', marginTop: 4 }}>{bag.label}</div>
        </div>
      </div>

      <div style={{ fontSize: 14, fontWeight: 700, color: '#0f172a', margin: '18px 0 10px' }}>实验二：小法官判断（点击分类）</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {EVENTS.map((ev) => {
          const picked = choices[ev.id];
          const ok = picked === ev.answer;
          return (
            <div key={ev.id} style={{ border: '1px solid #e2e8f0', borderRadius: 10, padding: '10px 12px', background: '#ffffff' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 13.5, fontWeight: 600, color: '#0f172a' }}>{ev.text}</span>
                <div style={{ display: 'flex', gap: 6 }}>
                  {(['certain', 'possible', 'impossible'] as Judgment[]).map((j) => {
                    const m = LABEL_MAP[j];
                    const active = picked === j;
                    return (
                      <button
                        key={j}
                        onClick={() => setChoices((prev) => ({ ...prev, [ev.id]: j }))}
                        style={{
                          padding: '4px 10px',
                          borderRadius: 8,
                          border: `1.5px solid ${active ? m.border : '#cbd5e1'}`,
                          background: active ? m.bg : '#f8fafc',
                          color: active ? m.color : '#475569',
                          fontSize: 12.5,
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        {m.text}
                      </button>
                    );
                  })}
                </div>
              </div>
              {picked && (
                <div style={{ marginTop: 6, fontSize: 12.5, color: ok ? '#166534' : '#991b1b' }}>
                  {ok ? '回答正确！' : `再想想哦，应该是“${LABEL_MAP[ev.answer].text}”。`} {ev.reason}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
