'use client';
import React, { useState } from 'react';
import { Sparkles, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface P { a: number; b: number; r: number; mid0: boolean; endZeros: number; steps: string[]; tip: string; }

const PS: P[] = [
  { a:604,b:8,r:4832,mid0:true,endZeros:0,
    steps:['个位：4×8=32，写2进3','十位：0×8=0，加进位3得3','百位：6×8=48，写48','结果：4832'],
    tip:'⚠ 十位的0乘8得0，别忘加个位进上来的数！' },
  { a:501,b:3,r:1503,mid0:true,endZeros:0,
    steps:['个位：1×3=3','十位：0×3=0，写0占位','百位：5×3=15，写15','结果：1503'],
    tip:'⚠ 中间有0且无进位时，必须写0占位！' },
  { a:280,b:3,r:840,mid0:false,endZeros:1,
    steps:['末尾有0，先隔开','算 28×3=84','末尾补上1个0','结果：840'],
    tip:'💡 末尾有0时，先算非零部分再补0！' },
  { a:250,b:4,r:1000,mid0:false,endZeros:1,
    steps:['末尾有0，先隔开','算 25×4=100（自带2个0）','再补上原来的1个0','结果：1000（共3个0！）'],
    tip:'⚠ 易错王！25×4=100自带两个0，别漏掉！' },
];

const C = { bg:'#f8fafc', card:'#ffffff', border:'#e2e8f0', title:'#1e40af', num:'#1e293b', zero:'#ef4444', ok:'#16a34a', warn:'#f59e0b', tipBg:'#fef3c7', stepBg:'#eff6ff' };

export default function MultiplyWithZerosLab() {
  const [idx, setIdx] = useState(0);
  const [showSteps, setShowSteps] = useState(true);
  const p = PS[idx];

  const aStr = String(p.a);
  const bStr = String(p.b);
  const rStr = String(p.r);
  const isEnd = p.endZeros > 0;
  const nonZeroA = aStr.slice(0, aStr.length - p.endZeros);

  // 竖式布局参数
  const vLeft = 160;
  const digitW = 48;
  const rowH = 52;
  const vTop = 90;
  const maxLen = Math.max(aStr.length, bStr.length);

  const renderDigit = (ch: string, x: number, y: number, isZero: boolean, fontSize = 36) => (
    <text key={`${x}-${y}`} x={x} y={y} textAnchor="middle" dominantBaseline="central"
      fill={isZero ? C.zero : C.num} fontWeight={700} fontSize={fontSize} fontFamily="'Courier New',monospace">{ch}</text>
  );

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#6366f1" />
        <span style={{ fontWeight:700, fontSize:16 }}>因数中间或末尾有0的乘法</span>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background:C.bg, borderRadius:12 }}>
          {/* 左侧竖式卡片 */}
          <rect x={30} y={20} width={320} height={380} rx={16} fill={C.card} stroke={C.border} strokeWidth={2} />
          <text x={190} y={52} textAnchor="middle" fill={C.title} fontWeight={700} fontSize={18}>竖式计算</text>

          {/* 被乘数 */}
          {aStr.split('').map((ch, i) => {
            const x = vLeft + (maxLen - aStr.length + i) * digitW;
            return renderDigit(ch, x, vTop, ch === '0');
          })}

          {/* 乘数 */}
          {bStr.split('').map((ch, i) => {
            const x = vLeft + (maxLen - bStr.length - p.endZeros + i) * digitW;
            return renderDigit(ch, x, vTop + rowH, ch === '0');
          })}

          {/* 乘号 */}
          <text x={vLeft - 36} y={vTop + rowH} textAnchor="middle" dominantBaseline="central" fill={C.num} fontWeight={700} fontSize={28}>×</text>

          {/* 横线 */}
          <line x1={vLeft - 50} y1={vTop + rowH + 30} x2={vLeft + maxLen * digitW + 10} y2={vTop + rowH + 30} stroke={C.num} strokeWidth={2.5} />

          {/* 结果 */}
          {rStr.split('').map((ch, i) => {
            const x = vLeft + (maxLen - rStr.length + i) * digitW;
            return renderDigit(ch, x, vTop + rowH + 70, ch === '0');
          })}

          {/* 末尾有0的红色分隔线 */}
          {isEnd && (() => {
            const sepX = vLeft + (maxLen - p.endZeros) * digitW - digitW / 2;
            return <line x1={sepX} y1={vTop - 30} x2={sepX} y2={vTop + rowH + 90} stroke="#ef4444" strokeWidth={2.5} strokeDasharray="6,4" />;
          })()}

          {/* 末尾有0提示 */}
          {isEnd && (
            <text x={190} y={vTop + rowH + 120} textAnchor="middle" fill={C.zero} fontSize={13} fontWeight={600}>
              先算 {nonZeroA}×{p.b}，末尾补{p.endZeros}个0
            </text>
          )}

          {/* 右侧解说卡片 */}
          <rect x={370} y={20} width={330} height={showSteps ? 380 : 120} rx={16} fill={C.card} stroke={C.border} strokeWidth={2} />
          <text x={535} y={52} textAnchor="middle" fill={C.title} fontWeight={700} fontSize={18}>逐位计算解说</text>

          {/* 题目 */}
          <text x={535} y={82} textAnchor="middle" fill={C.num} fontWeight={700} fontSize={22}>
            {p.a} × {p.b} = {p.r}
          </text>

          {showSteps && (
            <>
              {/* 步骤 */}
              <rect x={390} y={100} width={290} height={162} rx={10} fill={C.stepBg} />
              {p.steps.map((s, i) => (
                <g key={i}>
                  <CheckCircle2 x={402} y={114 + i * 36} width={16} height={16} color={C.ok} />
                  <text x={426} y={127 + i * 36} fill={C.num} fontSize={13.5} fontWeight={600}>{s}</text>
                </g>
              ))}

              {/* 易错提示 */}
              <rect x={390} y={272} width={290} height={58} rx={10} fill={C.tipBg} />
              <text x={535} y={295} textAnchor="middle" fill="#92400e" fontSize={12.5} fontWeight={700}>
                {p.tip.slice(0, 19)}
              </text>
              {p.tip.length > 19 && (
                <text x={535} y={317} textAnchor="middle" fill="#92400e" fontSize={12.5} fontWeight={700}>
                  {p.tip.slice(19)}
                </text>
              )}

              {/* 类型标签 */}
              <rect x={390} y={342} width={290} height={40} rx={8} fill="#f0fdf4" stroke="#bbf7d0" />
              <text x={535} y={367} textAnchor="middle" fill={C.ok} fontSize={14} fontWeight={700}>
                {p.mid0 ? '📌 中间有0型：依次去乘不漏位' : '📌 末尾有0型：隔开0算完再补回'}
              </text>
            </>
          )}
        </svg>

        {/* 控制栏 */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:8, padding:'12px 0', justifyContent:'center' }}>
          {PS.map((q, i) => (
            <button key={i} className={i === idx ? `${styles.controlBtn} ${styles.controlBtnActive}` : styles.controlBtn}
              onClick={() => setIdx(i)} style={{ fontSize:13, padding:'6px 14px' }}>
              {q.a}×{q.b}
            </button>
          ))}
          <button className={showSteps ? `${styles.controlBtn} ${styles.controlBtnActive}` : styles.controlBtn}
            onClick={() => setShowSteps(!showSteps)} style={{ fontSize:13, padding:'6px 14px' }}>
            {showSteps ? '隐藏分步拆解' : '显示分步拆解'}
          </button>
        </div>
      </div>
    </div>
  );
}