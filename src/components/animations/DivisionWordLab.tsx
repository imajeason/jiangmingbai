'use client';

import React, { useState } from 'react';
import { Sparkles, Bus, Shirt, Apple } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type Scenario = 'bus' | 'shirt' | 'apple';

const scenarioConfig: Record<Scenario, { title: string; desc: string; unit: string; icon: React.ReactNode; color: string }> = {
  bus: { title: '🚌 春游租车', desc: '同学们去春游，每辆车坐6人，需要租几辆车？', unit: '人', icon: <Bus size={20} color="#2563eb" />, color: '#dbeafe' },
  shirt: { title: '👕 布料做校服', desc: '一块布能做3件校服，这块布能做几件完整的校服？', unit: '件', icon: <Shirt size={20} color="#16a34a" />, color: '#dcfce7' },
  apple: { title: '🍎 苹果装箱', desc: '每箱装5个苹果，这些苹果能装满几箱？', unit: '个', icon: <Apple size={20} color="#dc2626" />, color: '#fee2e2' },
};

export default function DivisionWordLab() {
  const [scenario, setScenario] = useState<Scenario>('bus');
  const [total, setTotal] = useState(20);
  const [perGroup, setPerGroup] = useState(6);
  const [showAnswer, setShowAnswer] = useState(false);

  const quotient = Math.floor(total / perGroup);
  const remainder = total % perGroup;
  const config = scenarioConfig[scenario];

  const getMethod = () => {
    if (remainder === 0) return { label: '刚好整除', answer: quotient, color: '#16a34a', explain: `${total} ÷ ${perGroup} = ${quotient}，没有剩余，答案就是 ${quotient}。` };
    if (scenario === 'bus') return { label: '进一法（商+1）', answer: quotient + 1, color: '#2563eb', explain: `${total} ÷ ${perGroup} = ${quotient} 余 ${remainder}\n剩下的${remainder}人也需要坐车，所以要再加1辆车！\n答案：${quotient} + 1 = ${quotient + 1} 辆` };
    if (scenario === 'shirt') return { label: '去尾法（只取商）', answer: quotient, color: '#d97706', explain: `${total} ÷ ${perGroup} = ${quotient} 余 ${remainder}\n剩下的${remainder}不够做一件完整的校服，只能舍去！\n答案：${quotient} 件` };
    return { label: '去尾法（只取商）', answer: quotient, color: '#d97706', explain: `${total} ÷ ${perGroup} = ${quotient} 余 ${remainder}\n剩下的${remainder}个不够装满一箱，只能舍去！\n答案：${quotient} 箱` };
  };

  const method = getMethod();

  const cols = perGroup;
  const svgWidth = Math.max(cols, 5) * 50 + 60;
  const fullRows = quotient;
  const svgHeight = 56 + fullRows * 50 + (remainder > 0 ? 64 : 16) + 34;

  const renderGroups = () => {
    const items: React.ReactNode[] = [];
    for (let g = 0; g < quotient; g++) {
      const rowY = 50 + g * 50;
      items.push(
        <g key={`grp-${g}`}>
          <rect x={20} y={rowY - 4} width={cols * 50 + 2} height={46} rx={8} fill="#f0f9ff" stroke="#93c5fd" strokeWidth={1} strokeDasharray="3 2" />
          {Array.from({ length: perGroup }).map((_, i) => {
            const x = 26 + i * 50;
            return (
              <g key={`item-${g}-${i}`}>
                <rect x={x} y={rowY} width={38} height={38} rx={7} fill="#e0f2fe" stroke="#2563eb" strokeWidth={1.2} />
                <text x={x + 19} y={rowY + 25} textAnchor="middle" fontSize={17}>
                  {scenario === 'bus' ? '🧒' : scenario === 'shirt' ? '✂️' : '🍎'}
                </text>
              </g>
            );
          })}
        </g>
      );
    }
    if (remainder > 0) {
      const remY = 56 + fullRows * 50 + 6;
      items.push(
        <g key="rem-group">
          {Array.from({ length: remainder }).map((_, r) => {
            const x = 26 + r * 50;
            return (
              <g key={`r-${r}`}>
                <rect x={x} y={remY} width={38} height={38} rx={7} fill="#fef3c7" stroke="#f59e0b" strokeWidth={2} strokeDasharray="4 2" />
                <text x={x + 19} y={remY + 25} textAnchor="middle" fontSize={17}>
                  {scenario === 'bus' ? '🧒' : scenario === 'shirt' ? '✂️' : '🍎'}
                </text>
              </g>
            );
          })}
        </g>
      );
    }
    return items;
  };

  return (
    <div className={styles.labContainer} style={{ maxWidth: 640, margin: '0 auto', padding: 16 }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>生活余数大挑战</span>
      </div>

      {/* 场景切换 */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        {(Object.keys(scenarioConfig) as Scenario[]).map((s) => (
          <button
            key={s}
            onClick={() => { setScenario(s); setShowAnswer(false); }}
            style={{
              padding: '6px 14px', borderRadius: 8, border: scenario === s ? '2px solid #2563eb' : '1px solid #d1d5db',
              background: scenario === s ? '#dbeafe' : '#fff', cursor: 'pointer', fontWeight: 600, fontSize: 14,
            }}
          >
            {scenarioConfig[s].title}
          </button>
        ))}
      </div>

      <p style={{ fontSize: 14, color: '#374151', marginBottom: 8 }}>{config.desc}</p>

      {/* 滑块控制 */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 12, flexWrap: 'wrap' }}>
        <label style={{ fontSize: 13, color: '#1f2937' }}>
          总数：{total} {config.unit}
          <input type="range" min={5} max={40} value={total} onChange={(e) => { setTotal(+e.target.value); setShowAnswer(false); }} style={{ width: 120, marginLeft: 6 }} />
        </label>
        <label style={{ fontSize: 13, color: '#1f2937' }}>
          每份数：{perGroup}
          <input type="range" min={2} max={8} value={perGroup} onChange={(e) => { setPerGroup(+e.target.value); setShowAnswer(false); }} style={{ width: 100, marginLeft: 6 }} />
        </label>
      </div>

      {/* SVG 可视化 */}
      <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} width="100%" style={{ maxHeight: 380, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <text x={10} y={24} fontSize={13} fill="#64748b">分组展示（虚线框 = 余数小伙伴）</text>
        {renderGroups()}
        {/* 余数标注 */}
        {remainder > 0 && (
          <text x={10} y={svgHeight - 20} fontSize={13} fill="#d97706" fontWeight={600}>
            ⚠️ 余数 = {remainder}（{config.unit}）
          </text>
        )}
        {remainder === 0 && (
          <text x={10} y={svgHeight - 20} fontSize={13} fill="#16a34a" fontWeight={600}>
            ✅ 刚好分完，没有余数！
          </text>
        )}
      </svg>

      {/* 答案按钮 */}
      <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
        <button
          onClick={() => setShowAnswer(true)}
          style={{ padding: '8px 18px', borderRadius: 8, border: 'none', background: '#2563eb', color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}
        >
          揭晓答案 ✨
        </button>
        {showAnswer && (
          <span style={{ alignSelf: 'center', fontSize: 13, color: '#6b7280' }}>
            算式：{total} ÷ {perGroup} = {quotient} … {remainder}
          </span>
        )}
      </div>

      {/* 结论卡片 */}
      {showAnswer && (
        <div style={{ marginTop: 12, padding: 14, borderRadius: 10, background: config.color, border: `2px solid ${method.color}` }}>
          <p style={{ fontWeight: 700, fontSize: 15, color: method.color, marginBottom: 6 }}>
            {method.label} → 最终答案：{method.answer}
          </p>
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: 13, color: '#1f2937', margin: 0, fontFamily: 'inherit' }}>
            {method.explain}
          </pre>
        </div>
      )}
    </div>
  );
}