'use client';

import React, { useState } from 'react';
import { Sparkles, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Preset {
  label: string;
  unitPrice: number;
  quantity: number;
  budget: number;
  mode: 'up' | 'down' | 'round';
}

const presets: Preset[] = [
  { label: '①带250元买8张29元门票够不够', unitPrice: 29, quantity: 8, budget: 250, mode: 'up' },
  { label: '②7排每排22人能坐140人吗', unitPrice: 22, quantity: 7, budget: 140, mode: 'down' },
  { label: '③298×5大约是多少', unitPrice: 298, quantity: 5, budget: 1500, mode: 'round' },
];

export default function MulEstimationLab() {
  const [unitPrice, setUnitPrice] = useState(29);
  const [quantity, setQuantity] = useState(8);
  const [budget, setBudget] = useState(250);
  const [activePreset, setActivePreset] = useState(0);

  const exact = unitPrice * quantity;
  // 往大估：把单价向上取整到最近的10的倍数
  const estUp = Math.ceil(unitPrice / 10) * 10 * quantity;
  // 往小估：把单价向下取整到最近的10的倍数
  const estDown = Math.floor(unitPrice / 10) * 10 * quantity;
  // 四舍五入估：把单价四舍五入到最近的10的倍数
  const estRound = Math.round(unitPrice / 10) * 10 * quantity;

  let conclusion: 'enough' | 'notEnough' | 'needCalc';
  let conclusionText: string;
  let ConclusionIcon: React.ReactNode;

  if (activePreset === 0 || activePreset === 2) {
    // 预算够不够场景
    if (estUp <= budget) {
      conclusion = 'enough';
      conclusionText = `往大估${estUp}元 ≤ ${budget}元，肯定够！`;
      ConclusionIcon = <CheckCircle size={20} color="#16a34a" />;
    } else if (exact > budget) {
      conclusion = 'notEnough';
      conclusionText = `精确值${exact}元 > ${budget}元，肯定不够！`;
      ConclusionIcon = <XCircle size={20} color="#dc2626" />;
    } else {
      conclusion = 'needCalc';
      conclusionText = `往大估${estUp}元 > ${budget}元，需要精算确认`;
      ConclusionIcon = <AlertTriangle size={20} color="#d97706" />;
    }
  } else {
    // 座位够不够场景（往小估）
    if (estDown >= budget) {
      conclusion = 'enough';
      conclusionText = `往小估${estDown}人 ≥ ${budget}人，肯定够坐！`;
      ConclusionIcon = <CheckCircle size={20} color="#16a34a" />;
    } else if (exact < budget) {
      conclusion = 'notEnough';
      conclusionText = `精确值${exact}人 < ${budget}人，肯定不够坐！`;
      ConclusionIcon = <XCircle size={20} color="#dc2626" />;
    } else {
      conclusion = 'needCalc';
      conclusionText = `往小估${estDown}人 < ${budget}人，需要精算确认`;
      ConclusionIcon = <AlertTriangle size={20} color="#d97706" />;
    }
  }

  const handlePreset = (idx: number) => {
    setActivePreset(idx);
    setUnitPrice(presets[idx].unitPrice);
    setQuantity(presets[idx].quantity);
    setBudget(presets[idx].budget);
  };

  // SVG数轴参数
  const svgW = 600;
  const svgH = 220;
  const axisY = 140;
  const axisXStart = 50;
  const axisXEnd = 550;
  const axisLen = axisXEnd - axisXStart;

  // 确定数轴范围
  const allVals = [estDown, exact, estUp, budget].filter(v => v > 0);
  const minVal = Math.min(...allVals) * 0.8;
  const maxVal = Math.max(...allVals) * 1.2;
  const range = maxVal - minVal || 1;

  const toX = (val: number) => axisXStart + ((val - minVal) / range) * axisLen;

  const estLabel = activePreset === 1 ? '往小估' : '往大估';
  const estVal = activePreset === 1 ? estDown : estUp;

  return (
    <div className={styles.labContainer} style={{ padding: 20, maxWidth: 680, margin: '0 auto', fontFamily: 'system-ui, sans-serif' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>乘法估算实验室</span>
      </div>

      {/* 预设按钮 */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        {presets.map((p, i) => (
          <button
            key={i}
            onClick={() => handlePreset(i)}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: activePreset === i ? '2px solid #2563eb' : '1px solid #cbd5e1',
              background: activePreset === i ? '#dbeafe' : '#f8fafc',
              color: activePreset === i ? '#1e40af' : '#475569',
              fontSize: 13,
              cursor: 'pointer',
              fontWeight: activePreset === i ? 600 : 400,
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* 滑块控制 */}
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 20 }}>
        <label style={{ fontSize: 13, color: '#334155' }}>
          单价/每排人数：{unitPrice}
          <input
            type="range" min={1} max={500} value={unitPrice}
            onChange={e => setUnitPrice(Number(e.target.value))}
            style={{ width: 140, display: 'block' }}
          />
        </label>
        <label style={{ fontSize: 13, color: '#334155' }}>
          数量/排数：{quantity}
          <input
            type="range" min={1} max={20} value={quantity}
            onChange={e => setQuantity(Number(e.target.value))}
            style={{ width: 140, display: 'block' }}
          />
        </label>
        <label style={{ fontSize: 13, color: '#334155' }}>
          预算/座位数：{budget}
          <input
            type="range" min={10} max={2000} step={10} value={budget}
            onChange={e => setBudget(Number(e.target.value))}
            style={{ width: 140, display: 'block' }}
          />
        </label>
      </div>

      {/* SVG 数轴可视化 */}
      <svg viewBox={`0 0 ${svgW} ${svgH}`} width="100%" style={{ maxHeight: 220, background: '#f0f9ff', borderRadius: 12, border: '1px solid #bae6fd' }}>
        {/* 数轴主线 */}
        <line x1={axisXStart} y1={axisY} x2={axisXEnd} y2={axisY} stroke="#64748b" strokeWidth={2} />
        {/* 刻度箭头 */}
        <polygon points={`${axisXEnd},${axisY} ${axisXEnd - 8},${axisY - 4} ${axisXEnd - 8},${axisY + 4}`} fill="#64748b" />

        {/* 预算/座位目标线（红色虚线） */}
        <line x1={toX(budget)} y1={axisY - 58} x2={toX(budget)} y2={axisY + 10} stroke="#dc2626" strokeWidth={2} strokeDasharray="4,3" />
        <text x={toX(budget)} y={axisY - 65} textAnchor="middle" fontSize={12} fill="#dc2626" fontWeight={600}>
          目标线 {budget}
        </text>

        {/* 往大/小估点（蓝色） */}
        <circle cx={toX(estVal)} cy={axisY} r={7} fill="#2563eb" />
        <text x={toX(estVal)} y={axisY + 24} textAnchor="middle" fontSize={12} fill="#2563eb" fontWeight={600}>
          {estLabel}：{estVal}
        </text>

        {/* 精确值点（绿色） */}
        <circle cx={toX(exact)} cy={axisY} r={7} fill="#16a34a" />
        <text x={toX(exact)} y={axisY + 42} textAnchor="middle" fontSize={12} fill="#16a34a" fontWeight={600}>
          精确值：{exact}
        </text>

        {/* 四舍五入估点（橙色，仅场景3显示） */}
        {activePreset === 2 && (
          <>
            <circle cx={toX(estRound)} cy={axisY - 30} r={5} fill="#d97706" />
            <text x={toX(estRound)} y={axisY - 40} textAnchor="middle" fontSize={11} fill="#d97706">
              四舍五入估：{estRound}
            </text>
          </>
        )}

        {/* 算式提示 */}
        <text x={svgW / 2} y={24} textAnchor="middle" fontSize={13} fill="#334155">
          {unitPrice} × {quantity} = {exact}（估算方法：取整到十位）
        </text>

        {/* 数轴刻度标注 */}
        <text x={axisXStart - 5} y={axisY + 16} textAnchor="end" fontSize={10} fill="#94a3b8">
          {Math.round(minVal)}
        </text>
        <text x={axisXEnd + 5} y={axisY + 16} textAnchor="start" fontSize={10} fill="#94a3b8">
          {Math.round(maxVal)}
        </text>
      </svg>

      {/* 结论徽章 */}
      <div style={{
        marginTop: 16,
        padding: '12px 16px',
        borderRadius: 10,
        background: conclusion === 'enough' ? '#f0fdf4' : conclusion === 'notEnough' ? '#fef2f2' : '#fffbeb',
        border: `1px solid ${conclusion === 'enough' ? '#bbf7d0' : conclusion === 'notEnough' ? '#fecaca' : '#fde68a'}`,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}>
        {ConclusionIcon}
        <span style={{ fontSize: 14, fontWeight: 600, color: conclusion === 'enough' ? '#166534' : conclusion === 'notEnough' ? '#991b1b' : '#92400e' }}>
          {conclusionText}
        </span>
      </div>

      {/* 算理提示 */}
      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 8, background: '#f1f5f9', fontSize: 13, color: '#475569', lineHeight: 1.6 }}>
        💡 <strong>估算小窍门：</strong>
        {activePreset === 0 && ' 判断"够不够"时，把单价往大估（29→30），如果估大了都够，那实际肯定够！'}
        {activePreset === 1 && ' 判断"够坐吗"时，把人数往小估（22→20），如果估少了都够坐，那实际肯定够！'}
        {activePreset === 2 && ' 求大约是多少时，把数四舍五入到最近的整十/整百数再计算，快速得到近似结果。'}
      </div>
    </div>
  );
}