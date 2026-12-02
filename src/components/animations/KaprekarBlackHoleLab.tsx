'use client';

import React, { useState, useMemo } from 'react';
import styles from '@/styles/animations.module.css';
import { Sparkles, Shuffle, ArrowDown, CheckCircle2, AlertCircle } from 'lucide-react';

interface KaprekarStep {
  step: number;
  current: string;
  desc: string;
  asc: string;
  diff: string;
  diffVal: number;
}

function computeKaprekarChain(startStr: string, digits: 3 | 4): { steps: KaprekarStep[]; error: string | null } {
  const cleaned = startStr.replace(/\D/g, '');
  if (cleaned.length === 0) {
    return { steps: [], error: `请输入一个 ${digits} 位数字` };
  }
  const padded = cleaned.slice(0, digits).padStart(digits, '0');
  const uniqueDigits = new Set(padded.split(''));
  if (uniqueDigits.size < 2) {
    return { steps: [], error: `不能所有数字都相同（如 ${padded}），请至少包含两个不同数字！` };
  }

  const target = digits === 4 ? '6174' : '495';
  const steps: KaprekarStep[] = [];
  let cur = padded;

  for (let i = 1; i <= 10; i++) {
    const arr = cur.split('');
    const desc = [...arr].sort((a, b) => Number(b) - Number(a)).join('');
    const asc = [...arr].sort((a, b) => Number(a) - Number(b)).join('');
    const diffVal = Number(desc) - Number(asc);
    const diff = String(diffVal).padStart(digits, '0');

    steps.push({
      step: i,
      current: cur,
      desc,
      asc,
      diff,
      diffVal,
    });

    if (diff === target) break;
    cur = diff;
  }

  return { steps, error: null };
}

export default function KaprekarBlackHoleLab() {
  const [digits, setDigits] = useState<3 | 4>(4);
  const [inputVal, setInputVal] = useState<string>('2026');

  const { steps, error } = useMemo(() => computeKaprekarChain(inputVal, digits), [inputVal, digits]);
  const target = digits === 4 ? '6174' : '495';

  const switchMode = (d: 3 | 4) => {
    setDigits(d);
    setInputVal(d === 4 ? '2026' : '318');
  };

  const pickRandom = () => {
    let candidate = '';
    while (true) {
      const max = digits === 4 ? 9999 : 999;
      const num = Math.floor(Math.random() * max) + 1;
      const s = String(num).padStart(digits, '0');
      if (new Set(s.split('')).size >= 2) {
        candidate = s;
        break;
      }
    }
    setInputVal(candidate);
  };

  const presets =
    digits === 4
      ? [
          { label: '2026 (6步)', val: '2026' },
          { label: '1004 (最远7步!)', val: '1004' },
          { label: '9831 (7步)', val: '9831' },
          { label: '6174 (1步锁定)', val: '6174' },
        ]
      : [
          { label: '318 (4步)', val: '318' },
          { label: '102 (最远6步!)', val: '102' },
          { label: '495 (1步锁定)', val: '495' },
        ];

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar} style={{ flexWrap: 'wrap', gap: '10px' }}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#7c3aed" />
          <span>卡普雷卡尔数字黑洞实验室（6174 &amp; 495 引力追踪）</span>
        </div>
        <div className={styles.labControls} style={{ flexWrap: 'wrap' }}>
          <button
            className={`${styles.controlBtn} ${digits === 4 ? styles.controlBtnActive : ''}`}
            onClick={() => switchMode(4)}
          >
            四位数黑洞 6174
          </button>
          <button
            className={`${styles.controlBtn} ${digits === 3 ? styles.controlBtnActive : ''}`}
            onClick={() => switchMode(3)}
          >
            三位数黑洞 495
          </button>
          <button className={styles.controlBtn} onClick={pickRandom}>
            <Shuffle size={14} />
            <span>随机数字</span>
          </button>
        </div>
      </div>

      {/* 主展示区 */}
      <div className={styles.canvasWrapper} style={{ gap: '18px', padding: '24px 20px' }}>
        {/* 输入与快捷预设栏 */}
        <div
          style={{
            width: '100%',
            maxWidth: '660px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            padding: '14px 18px',
            borderRadius: '14px',
            background: '#ffffff',
            border: '1px solid #e2e8f0',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <label style={{ fontSize: '0.88rem', fontWeight: 700, color: '#334155' }}>
              输入任意 {digits} 位数：
            </label>
            <input
              type="text"
              maxLength={digits}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value.replace(/\D/g, ''))}
              placeholder={digits === 4 ? '例如 2026' : '例如 318'}
              style={{
                width: '110px',
                padding: '7px 12px',
                fontSize: '1.15rem',
                fontWeight: 800,
                fontFamily: 'var(--font-mono)',
                textAlign: 'center',
                letterSpacing: '0.18em',
                borderRadius: '10px',
                border: '2px solid #7c3aed',
                color: '#4c1d95',
                background: '#faf5ff',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {presets.map((p) => (
              <button
                key={p.val}
                onClick={() => setInputVal(p.val)}
                style={{
                  padding: '5px 10px',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  borderRadius: '8px',
                  border: inputVal === p.val ? '1.5px solid #7c3aed' : '1px solid #cbd5e1',
                  background: inputVal === p.val ? '#f3e8ff' : '#f8fafc',
                  color: inputVal === p.val ? '#6d28d9' : '#475569',
                  cursor: 'pointer',
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* 错误提示 */}
        {error && (
          <div
            style={{
              width: '100%',
              maxWidth: '660px',
              padding: '12px 16px',
              borderRadius: '10px',
              background: '#fef2f2',
              border: '1px solid #fca5a5',
              color: '#b91c1c',
              fontSize: '0.88rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {/* 跌入黑洞的步进演化链 */}
        {!error && steps.length > 0 && (
          <div style={{ width: '100%', maxWidth: '660px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {steps.map((s, idx) => {
              const isFinal = s.diff === target;
              return (
                <React.Fragment key={s.step}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      padding: '12px 16px',
                      borderRadius: '12px',
                      background: isFinal
                        ? 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)'
                        : '#ffffff',
                      color: isFinal ? '#ffffff' : '#0f172a',
                      border: isFinal ? '2px solid #818cf8' : '1px solid #e2e8f0',
                      boxShadow: isFinal ? '0 8px 20px rgba(49, 46, 129, 0.25)' : '0 1px 3px rgba(15, 23, 42, 0.04)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span
                        style={{
                          padding: '3px 9px',
                          borderRadius: '999px',
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          background: isFinal ? '#4f46e5' : '#f1f5f9',
                          color: isFinal ? '#e0e7ff' : '#475569',
                        }}
                      >
                        第 {s.step} 步
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.08rem', fontWeight: 700 }}>
                        <span style={{ color: isFinal ? '#fbbf24' : '#dc2626' }}>{s.desc}</span>
                        {' − '}
                        <span style={{ color: isFinal ? '#38bdf8' : '#2563eb' }}>{s.asc}</span>
                        {' = '}
                        <span
                          style={{
                            padding: '2px 8px',
                            borderRadius: '6px',
                            background: isFinal ? '#f59e0b' : '#f3e8ff',
                            color: isFinal ? '#0f172a' : '#6d28d9',
                            fontWeight: 900,
                          }}
                        >
                          {s.diff}
                        </span>
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.76rem' }}>
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: '6px',
                          background: isFinal ? 'rgba(255,255,255,0.14)' : '#ecfdf5',
                          color: isFinal ? '#a7f3d0' : '#047857',
                          fontWeight: 600,
                        }}
                      >
                        9 × {s.diffVal / 9}（9 的倍数 ✓）
                      </span>
                      {isFinal && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#fde68a', fontWeight: 700 }}>
                          <CheckCircle2 size={15} />
                          跌入黑洞 {target}！
                        </span>
                      )}
                    </div>
                  </div>
                  {idx < steps.length - 1 && (
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                      <ArrowDown size={16} color="#94a3b8" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        )}
      </div>

      {/* 底部规律总结 */}
      <div className={styles.sliderPanel} style={{ justifyContent: 'space-between', fontSize: '0.84rem', color: '#475569' }}>
        <span>
          🌌 <strong>位值原理密码：</strong>
          {digits === 4
            ? 'abcd − dcba = 999(a−d) + 90(b−c)，结果必为 9 的倍数，最多 7 步必锁死在 7641 − 1467 = 6174！'
            : 'abc − cba = 99(a−c)，中间位 b 完美抵消，结果必为 99 的倍数，最多 6 步必锁死在 954 − 459 = 495！'}
        </span>
        {!error && steps.length > 0 && (
          <span className={styles.metricBadge} style={{ background: '#f3e8ff', color: '#6d28d9' }}>
            本次共需 {steps.length} 步抵达 {target}
          </span>
        )}
      </div>
    </div>
  );
}
