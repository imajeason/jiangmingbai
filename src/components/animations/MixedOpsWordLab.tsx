'use client';

import React, { useState } from 'react';
import { Sparkles, ShieldCheck, ShieldOff } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const scenarios = [
  { id: 0, title: '买面包找零再分装', expr: '(30-12)÷3', desc: '妈妈给30元，面包12元，剩下的钱平分给3个人' },
  { id: 1, title: '男生女生合并分小组', expr: '(14+10)÷4', desc: '男生14人，女生10人，每4人一组' },
  { id: 2, title: '买票总价', expr: '3×8+15', desc: '买3张票每张8元，再加15元纪念品' },
];

export default function MixedOpsWordLab() {
  const [scene, setScene] = useState(0);
  const [quantity, setQuantity] = useState(3);
  const [showParen, setShowParen] = useState(true);

  const s = scenarios[scene];

  // 计算结果
  let resultWith: number;
  let resultWithout: number;
  if (scene === 0) {
    resultWith = Math.round(((30 - 12) / quantity) * 100) / 100;
    resultWithout = Math.round((30 - 12 / quantity) * 100) / 100;
  } else if (scene === 1) {
    resultWith = Math.round(((14 + 10) / quantity) * 100) / 100;
    resultWithout = Math.round((14 + 10 / quantity) * 100) / 100;
  } else {
    resultWith = 3 * 8 + 15;
    resultWithout = 3 * (8 + 15);
  }

  return (
    <div className={styles.labContainer} style={{ maxWidth: 640, margin: '0 auto', padding: 16 }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>混合运算两步计算实验室</span>
      </div>

      {/* 场景切换 */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
        {scenarios.map((sc) => (
          <button
            key={sc.id}
            onClick={() => setScene(sc.id)}
            style={{
              padding: '6px 14px',
              borderRadius: 8,
              border: scene === sc.id ? '2px solid #2563eb' : '1px solid #d1d5db',
              background: scene === sc.id ? '#dbeafe' : '#fff',
              color: scene === sc.id ? '#1e40af' : '#374151',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {sc.title}
          </button>
        ))}
      </div>

      {/* 场景描述 */}
      <div style={{ background: '#fef9c3', borderRadius: 8, padding: '8px 12px', marginBottom: 10, fontSize: 14, color: '#713f12' }}>
        📖 {s.desc}
      </div>

      {/* 滑块 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <span style={{ fontSize: 13, color: '#374151' }}>分组人数：</span>
        <input
          type="range"
          min={2}
          max={6}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          style={{ flex: 1 }}
        />
        <span className={styles.labBadge} style={{ background: '#dbeafe', padding: '2px 10px', borderRadius: 6, fontWeight: 700 }}>
          {quantity}人
        </span>
      </div>

      {/* 括号开关 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <button
          onClick={() => setShowParen(true)}
          style={{
            padding: '5px 12px', borderRadius: 6, border: showParen ? '2px solid #059669' : '1px solid #d1d5db',
            background: showParen ? '#d1fae5' : '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 13,
          }}
        >
          <ShieldCheck size={16} color="#059669" /> 有小括号
        </button>
        <button
          onClick={() => setShowParen(false)}
          style={{
            padding: '5px 12px', borderRadius: 6, border: !showParen ? '2px solid #dc2626' : '1px solid #d1d5db',
            background: !showParen ? '#fee2e2' : '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 13,
          }}
        >
          <ShieldOff size={16} color="#dc2626" /> 无括号对比
        </button>
      </div>

      {/* SVG 可视化 */}
      <svg viewBox="0 0 480 235" width="100%" style={{ maxHeight: 235, background: '#f8fafc', borderRadius: 10, border: '1px solid #e2e8f0' }}>
        {/* 流程图背景 */}
        <rect x={10} y={10} width={460} height={60} rx={8} fill="#fff" stroke="#cbd5e1" />
        {showParen ? (
          <>
            <rect x={18} y={17} width={220} height={24} rx={5} fill="#fef3c7" stroke="#f59e0b" strokeWidth={1} />
            <text x={26} y={33} fontSize={13} fontWeight={700} fill="#b45309">
              {scene === 0 ? '① 先算括号：30 - 12 = 18' : scene === 1 ? '① 先算括号：14 + 10 = 24' : '① 先算乘法：3 × 8 = 24'}
            </text>
            <text x={26} y={57} fontSize={13} fontWeight={600} fill="#047857">
              {scene === 2 ? '② 再算加法：24 + 15 = 39' : `② 再算除法：${scene === 0 ? 18 : 24} ÷ ${quantity} = ${resultWith}`}
            </text>
          </>
        ) : (
          <>
            <text x={26} y={34} fontSize={13} fontWeight={700} fill="#dc2626">
              {scene === 2 ? '错加括号先算加法！3 × (8 + 15) = 3 × 23' : '去掉括号先算乘除！运算顺序全变了'}
            </text>
            <text x={26} y={57} fontSize={13} fill="#6b7280">
              {scene === 0 ? `30 - 12 ÷ ${quantity} = 30 - ${(12 / quantity).toFixed(1)} = ${resultWithout}` : scene === 1 ? `14 + 10 ÷ ${quantity} = 14 + ${(10 / quantity).toFixed(1)} = ${resultWithout}` : `3 × (8 + 15) = 3 × 23 = ${resultWithout}`}
            </text>
          </>
        )}

        {/* 结果对比框（置于顶部右侧，绝不遮挡分组） */}
        <rect x={370} y={18} width={90} height={44} rx={7} fill={showParen ? '#d1fae5' : '#fee2e2'} stroke={showParen ? '#059669' : '#dc2626'} strokeWidth={1.5} />
        <text x={415} y={35} textAnchor="middle" fontSize={11} fontWeight={700} fill={showParen ? '#059669' : '#dc2626'}>
          {showParen ? '✓ 正确' : '✗ 错误'}
        </text>
        <text x={415} y={53} textAnchor="middle" fontSize={13} fontWeight={700} fill={showParen ? '#059669' : '#dc2626'}>
          = {showParen ? resultWith : resultWithout}
        </text>

        {/* 分组可视化 */}
        <rect x={10} y={82} width={460} height={140} rx={8} fill="#fff" stroke="#cbd5e1" />
        <text x={22} y={102} fontSize={13} fontWeight={600} fill="#1e3a8a">
          {scene === 2 ? '3 张门票 + 纪念品示意图：' : `平均分成 ${quantity} 组展示：`}
        </text>

        {Array.from({ length: scene === 2 ? 3 : quantity }).map((_, gi) => {
          const count = scene === 2 ? 3 : quantity;
          const cardW = Math.min(68, Math.floor((430 - (count - 1) * 8) / count));
          const x = 22 + gi * (cardW + 8);
          return (
            <g key={gi}>
              <rect x={x} y={114} width={cardW} height={94} rx={6} fill="#ecfdf5" stroke="#10b981" strokeWidth={1.5} />
              <text x={x + cardW / 2} y={132} textAnchor="middle" fontSize={11} fill="#065f46">
                {scene === 2 ? `第${gi + 1}张` : `第${gi + 1}组`}
              </text>
              {scene === 0 && (
                <>
                  <circle cx={x + cardW / 2} cy={158} r={13} fill="#fef3c7" stroke="#f59e0b" />
                  <text x={x + cardW / 2} y={163} textAnchor="middle" fontSize={13}>🍞</text>
                  <text x={x + cardW / 2} y={193} textAnchor="middle" fontSize={11} fontWeight={600} fill="#374151">
                    {resultWith !== Math.floor(resultWith) ? `${resultWith.toFixed(1)}元` : `${resultWith}元`}
                  </text>
                </>
              )}
              {scene === 1 && (
                <>
                  <circle cx={x + cardW / 2 - 9} cy={158} r={7} fill="#60a5fa" />
                  <circle cx={x + cardW / 2 + 9} cy={158} r={7} fill="#f472b6" />
                  <text x={x + cardW / 2} y={193} textAnchor="middle" fontSize={11} fontWeight={600} fill="#374151">
                    {resultWith !== Math.floor(resultWith) ? `${resultWith.toFixed(1)}人` : `${resultWith}人`}
                  </text>
                </>
              )}
              {scene === 2 && (
                <>
                  <rect x={x + cardW / 2 - 14} y={142} width={28} height={30} rx={4} fill="#8b5cf6" />
                  <text x={x + cardW / 2} y={161} textAnchor="middle" fontSize={11} fill="#fff" fontWeight={700}>8元</text>
                  <text x={x + cardW / 2} y={193} textAnchor="middle" fontSize={10} fill="#6d28d9">门票</text>
                </>
              )}
            </g>
          );
        })}
        {scene === 2 && (
          <g>
            <rect x={265} y={114} width={96} height={94} rx={6} fill="#fffbeb" stroke="#f59e0b" strokeWidth={1.5} />
            <text x={313} y={132} textAnchor="middle" fontSize={11} fill="#b45309">另加</text>
            <text x={313} y={164} textAnchor="middle" fontSize={22}>🎁</text>
            <text x={313} y={193} textAnchor="middle" fontSize={11} fontWeight={600} fill="#b45309">纪念品 15元</text>
          </g>
        )}
      </svg>

      {/* 底部结论卡片 */}
      <div style={{ marginTop: 12, background: '#eff6ff', borderRadius: 10, padding: '12px 14px', border: '1px solid #bfdbfe' }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#1e40af', marginBottom: 4 }}>
          💡 算理提示
        </div>
        <div style={{ fontSize: 13, color: '#1e3a5f', lineHeight: 1.6 }}>
          {showParen ? (
            <>
              <span style={{ background: '#fef3c7', padding: '1px 6px', borderRadius: 4, fontWeight: 600 }}>小括号魔法盾</span>
              {' '}让括号里的部分<b>最先计算</b>！算式：{s.expr} = <b style={{ color: '#059669' }}>{resultWith}</b>
            </>
          ) : (
            <>
              没有小括号时，要<b style={{ color: '#dc2626' }}>先算乘除再算加减</b>，顺序变了结果就不同！对比：有括号={resultWith}，无括号={resultWithout}
            </>
          )}
        </div>
      </div>
    </div>
  );
}