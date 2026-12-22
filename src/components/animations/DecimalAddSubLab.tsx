'use client';

import React, { useState } from 'react';
import { Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Preset {
  label: string;
  topStr: string;
  botStr: string;
  op: '+' | '-';
  resultStr: string;
  maxDecimals: number;
}

const PRESETS: Preset[] = [
  { label: '① 6.45 + 4.29', topStr: '6.45', botStr: '4.29', op: '+', resultStr: '10.74', maxDecimals: 2 },
  { label: '② 8.3 − 6.45', topStr: '8.3', botStr: '6.45', op: '-', resultStr: '1.85', maxDecimals: 2 },
  { label: '③ 8 − 3.45', topStr: '8', botStr: '3.45', op: '-', resultStr: '4.55', maxDecimals: 2 },
];

const ROW = 46;
const COL_XS = [130, 174, 232, 276]; // 十位, 个位, 十分位, 百分位
const DOT_X = 203;

function splitParts(s: string): { intDigits: string[]; fracDigits: string[]; hasDot: boolean } {
  const di = s.indexOf('.');
  if (di < 0) return { intDigits: s.split(''), fracDigits: [], hasDot: false };
  return { intDigits: s.slice(0, di).split(''), fracDigits: s.slice(di + 1).split(''), hasDot: true };
}

function padStr(s: string, n: number): string {
  const di = s.indexOf('.');
  if (di < 0) return s + '.' + '0'.repeat(n);
  return s + '0'.repeat(n - (s.length - di - 1));
}

function renderNumberRow(
  s: string,
  y: number,
  color: string,
  wrongAlign: boolean,
  showPad: boolean,
  keyPrefix: string
) {
  const els: React.ReactElement[] = [];
  if (wrongAlign) {
    // 错位示范：忽略小数点，强行按末位对齐到百分位列 (x=276)
    const raw = s.replace('.', '').split('');
    const dotAfter = s.includes('.') ? s.indexOf('.') : raw.length;
    raw.forEach((ch, idx) => {
      const col = COL_XS.length - raw.length + idx;
      if (col >= 0) {
        els.push(
          <text key={`${keyPrefix}-d${idx}`} x={COL_XS[col]} y={y} textAnchor="middle" fontSize={28} fontWeight={700} fill={color}>
            {ch}
          </text>
        );
      }
    });
    if (s.includes('.')) {
      const rightCol = COL_XS.length - raw.length + dotAfter - 1;
      const dx = rightCol >= 0 ? COL_XS[rightCol] + 22 : DOT_X;
      els.push(
        <text key={`${keyPrefix}-dot`} x={dx} y={y} textAnchor="middle" fontSize={28} fontWeight={700} fill="#dc2626">
          .
        </text>
      );
    }
    return els;
  }

  // 正确对齐：小数点永远在 DOT_X
  const { intDigits, fracDigits, hasDot } = splitParts(s);
  intDigits.forEach((ch, i) => {
    const col = 1 - (intDigits.length - 1 - i); // 1=个位, 0=十位
    if (col >= 0) {
      els.push(
        <text key={`${keyPrefix}-i${i}`} x={COL_XS[col]} y={y} textAnchor="middle" fontSize={28} fontWeight={700} fill={color}>
          {ch}
        </text>
      );
    }
  });
  if (hasDot || showPad) {
    els.push(
      <text key={`${keyPrefix}-dot`} x={DOT_X} y={y} textAnchor="middle" fontSize={28} fontWeight={700} fill={hasDot ? '#dc2626' : '#f59e0b'}>
        .
      </text>
    );
  }
  fracDigits.forEach((ch, i) => {
    const col = 2 + i;
    if (col < COL_XS.length) {
      els.push(
        <text key={`${keyPrefix}-f${i}`} x={COL_XS[col]} y={y} textAnchor="middle" fontSize={28} fontWeight={700} fill={color}>
          {ch}
        </text>
      );
    }
  });
  if (showPad) {
    for (let i = fracDigits.length; i < 2; i++) {
      const x = COL_XS[2 + i];
      els.push(
        <g key={`${keyPrefix}-pad${i}`}>
          <rect x={x - 16} y={y - 29} width={32} height={36} rx={6} fill="#fef3c7" stroke="#f59e0b" strokeWidth={1.5} />
          <text x={x} y={y} textAnchor="middle" fontSize={24} fontWeight={700} fill="#d97706">0</text>
        </g>
      );
    }
  }
  return els;
}

export default function DecimalAddSubLab() {
  const [pi, setPi] = useState(0);
  const [wrongAlign, setWrongAlign] = useState(false);
  const [showPad, setShowPad] = useState(true);
  const p = PRESETS[pi];

  const topFracLen = splitParts(p.topStr).fracDigits.length;
  const botFracLen = splitParts(p.botStr).fracDigits.length;
  const padNeeded = Math.max(0, p.maxDecimals - topFracLen) + Math.max(0, p.maxDecimals - botFracLen);

  const topY = ROW + 12;
  const botY = ROW * 2 + 12;
  const resY = ROW * 3 + 22;
  const svgH = ROW * 4 + 52;

  return (
    <div className={styles.labContainer} style={{ maxWidth: 620, margin: '0 auto', fontFamily: 'system-ui, sans-serif' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', background: '#eff6ff', borderRadius: '12px 12px 0 0', borderBottom: '2px solid #bfdbfe' }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>小数竖式对齐实验室</span>
      </div>

      <div style={{ padding: '14px 16px', background: '#f8fafc', display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        {PRESETS.map((pr, i) => (
          <button key={i} onClick={() => { setPi(i); setShowPad(true); }} style={{
            padding: '6px 14px', borderRadius: 8, border: pi === i ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: pi === i ? '#dbeafe' : '#fff', color: pi === i ? '#1d4ed8' : '#475569',
            fontWeight: 600, fontSize: 13, cursor: 'pointer', transition: 'all .2s',
          }}>{pr.label}</button>
        ))}
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 8, fontSize: 13, color: '#64748b', cursor: 'pointer' }}>
          <input type="checkbox" checked={wrongAlign} onChange={(e) => { setWrongAlign(e.target.checked); if (e.target.checked) setShowPad(false); }} style={{ width: 16, height: 16 }} />
          <AlertTriangle size={14} color="#f59e0b" /> 错误末位对齐
        </label>
      </div>

      <svg viewBox="0 0 380 236" width="100%" style={{ maxHeight: 300, display: 'block', background: '#fff' }}>
        {/* 数位参考线 */}
        {COL_XS.map((x, i) => (
          <line key={i} x1={x} y1={22} x2={x} y2={resY + 18} stroke="#e2e8f0" strokeWidth={1} strokeDasharray="4 3" />
        ))}
        {/* 数位标签 */}
        {['十位', '个位', '十分位', '百分位'].map((lb, i) => (
          <text key={i} x={COL_XS[i]} y={16} textAnchor="middle" fontSize={11} fill="#64748b">{lb}</text>
        ))}

        {/* 红色小数点对齐线 */}
        {!wrongAlign && (
          <>
            <line x1={DOT_X} y1={22} x2={DOT_X} y2={resY + 18} stroke="#ef4444" strokeWidth={2} strokeDasharray="4 2" opacity={0.75} />
            <text x={DOT_X} y={16} textAnchor="middle" fontSize={10} fill="#ef4444" fontWeight={700}>点</text>
          </>
        )}

        {/* 第一行 */}
        {renderNumberRow(p.topStr, topY, '#1e40af', wrongAlign, showPad && !wrongAlign, 't')}

        {/* 运算符 */}
        <text x={82} y={botY} textAnchor="middle" fontSize={28} fontWeight={700} fill="#334155">{p.op === '-' ? '−' : '+'}</text>

        {/* 第二行 */}
        {renderNumberRow(p.botStr, botY, '#0f766e', wrongAlign, showPad && !wrongAlign, 'b')}

        {/* 横线 */}
        <line x1={68} y1={botY + 16} x2={310} y2={botY + 16} stroke="#334155" strokeWidth={2.5} />

        {/* 结果 */}
        {wrongAlign ? (
          <text x={203} y={resY} textAnchor="middle" fontSize={18} fontWeight={700} fill="#dc2626">
            ？错位无法计算
          </text>
        ) : (
          renderNumberRow(p.resultStr, resY, '#16a34a', false, false, 'r')
        )}

        {/* 错误对齐提示 */}
        {wrongAlign && (
          <g>
            <rect x={44} y={svgH - 36} width={292} height={28} rx={6} fill="#fef2f2" stroke="#fca5a5" strokeWidth={1} />
            <text x={190} y={svgH - 17} textAnchor="middle" fontSize={12} fill="#dc2626" fontWeight={600}>⚠️ 末位对齐时，小数点没有在同一条竖线上！</text>
          </g>
        )}
      </svg>

      <div style={{ padding: '10px 16px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button onClick={() => setShowPad(!showPad)} disabled={padNeeded <= 0 || wrongAlign} style={{
          padding: '8px 18px', borderRadius: 8, border: 'none',
          background: padNeeded > 0 && !wrongAlign ? '#2563eb' : '#94a3b8', color: '#fff', fontWeight: 600, fontSize: 14, cursor: padNeeded > 0 && !wrongAlign ? 'pointer' : 'default',
        }}>
          {showPad ? '隐藏补零占位' : `演示补零占位（需补 ${padNeeded} 个 0）`}
        </button>
      </div>

      <div style={{ margin: '0 16px 16px', padding: '14px 18px', background: '#f0fdf4', borderRadius: 12, border: '1px solid #bbf7d0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <CheckCircle2 size={18} color="#16a34a" />
          <span style={{ fontWeight: 700, fontSize: 15, color: '#166534' }}>算理提示</span>
        </div>
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13, color: '#15803d', lineHeight: 1.8 }}>
          <li><b>小数点对齐</b>：把小数点上下对齐，就是让相同数位对齐。</li>
          <li><b>补零占位</b>：位数不够时，在末尾添 0 再计算（如 {p.topStr} → {padStr(p.topStr, p.maxDecimals)}）。</li>
          <li><b>结果化简</b>：得数末尾的 0 可以去掉，如 4.50 = 4.5。</li>
        </ul>
      </div>
    </div>
  );
}