import React from 'react';
import Link from 'next/link';
import { TopicItem } from '@/types';
import { STAGES, SUBJECTS } from '@/data/constants';
import { PlayCircle, Clock, Lightbulb, ArrowRight } from 'lucide-react';
import styles from '@/styles/home.module.css';

interface TopicCardProps {
  topic: TopicItem;
}

export default function TopicCard({ topic }: TopicCardProps) {
  const stage = STAGES[topic.stage];
  const subject = SUBJECTS[topic.subject];

  return (
    <Link href={`/${topic.stage}/${topic.subject}/${topic.slug}`} className={styles.card}>
      <div className={styles.cardPreviewHeader}>
        <div className={styles.cardPlayBadge}>
          <PlayCircle size={14} />
          <span>交互动画</span>
        </div>

        {/* 动态示意 SVG 简化微缩图 */}
        {topic.animationType === 'circle-area' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <circle cx="45" cy="50" r="32" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
            <path d="M 45 50 L 77 50 A 32 32 0 0 1 68 73 Z" fill="#2563eb" />
            <line x1="90" y1="50" x2="110" y2="50" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 3" />
            <rect x="115" y="32" width="40" height="36" fill="#cffafe" stroke="#0891b2" strokeWidth="2" />
          </svg>
        )}

        {topic.animationType === 'pythagorean-theorem' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <polygon points="40,25 110,25 110,75" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
            <rect x="100" y="25" width="10" height="10" fill="none" stroke="#2563eb" strokeWidth="1.5" />
            <text x="75" y="20" fill="#2563eb" fontSize="12" fontWeight="700">a²</text>
            <text x="115" y="55" fill="#0891b2" fontSize="12" fontWeight="700">b²</text>
            <text x="65" y="60" fill="#dc2626" fontSize="12" fontWeight="700">c²</text>
          </svg>
        )}

        {topic.animationType === 'buoyancy-archimedes' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="30" y="40" width="50" height="50" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" rx="2" />
            <rect x="42" y="30" width="26" height="26" fill="#64748b" stroke="#334155" strokeWidth="1.5" />
            <line x1="55" y1="10" x2="55" y2="30" stroke="#ef4444" strokeWidth="2" />
            <rect x="100" y="60" width="24" height="30" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
            <text x="102" y="50" fontSize="11" fill="#059669" fontWeight="700">G排</text>
          </svg>
        )}

        {topic.animationType === 'clock-reading' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <circle cx="80" cy="50" r="38" fill="#ffffff" stroke="#334155" strokeWidth="2" />
            <circle cx="80" cy="50" r="3" fill="#0f172a" />
            {/* 7点55分指针：时针指到接近8，分针指到11 */}
            <line x1="80" y1="50" x2="62" y2="65" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
            <line x1="80" y1="50" x2="63" y2="22" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" />
            <text x="80" y="22" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748b">12</text>
            <text x="80" y="85" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748b">6</text>
            <text x="110" y="53" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748b">3</text>
            <text x="50" y="53" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748b">9</text>
          </svg>
        )}

        {topic.animationType === 'ten-frame' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 十格阵微缩盒子 */}
            <rect x="18" y="30" width="80" height="40" fill="#f8fafc" stroke="#3b82f6" strokeWidth="1.5" rx="3" />
            <line x1="18" y1="50" x2="98" y2="50" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="34" y1="30" x2="34" y2="70" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="50" y1="30" x2="50" y2="70" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="66" y1="30" x2="66" y2="70" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="82" y1="30" x2="82" y2="70" stroke="#bfdbfe" strokeWidth="1" />
            {/* 里面放满小蓝球 */}
            <circle cx="26" cy="40" r="5" fill="#3b82f6" />
            <circle cx="42" cy="40" r="5" fill="#3b82f6" />
            <circle cx="58" cy="40" r="5" fill="#3b82f6" />
            <circle cx="74" cy="40" r="5" fill="#3b82f6" />
            <circle cx="90" cy="40" r="5" fill="#f59e0b" />
            {/* 散装黄色球 */}
            <circle cx="120" cy="40" r="5" fill="#f59e0b" />
            <circle cx="135" cy="40" r="5" fill="#f59e0b" />
            <circle cx="128" cy="55" r="5" fill="#f59e0b" />
            <text x="58" y="22" textAnchor="middle" fontSize="9" fill="#2563eb" fontWeight="700">十格阵凑10</text>
          </svg>
        )}

        {topic.animationType === 'nine-plus-carry' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 9加几微缩图：十格阵满盒 + 借1箭头 */}
            <rect x="14" y="30" width="76" height="38" fill="#f8fafc" stroke="#3b82f6" strokeWidth="1.5" rx="3" />
            <line x1="14" y1="49" x2="90" y2="49" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="29" y1="30" x2="29" y2="68" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="44" y1="30" x2="44" y2="68" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="59" y1="30" x2="59" y2="68" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="74" y1="30" x2="74" y2="68" stroke="#bfdbfe" strokeWidth="1" />
            {/* 满盒 10 颗：9 蓝 + 1 黄（借入） */}
            <circle cx="21.5" cy="39.5" r="4.5" fill="#3b82f6" />
            <circle cx="36.5" cy="39.5" r="4.5" fill="#3b82f6" />
            <circle cx="51.5" cy="39.5" r="4.5" fill="#3b82f6" />
            <circle cx="66.5" cy="39.5" r="4.5" fill="#3b82f6" />
            <circle cx="81.5" cy="39.5" r="4.5" fill="#3b82f6" />
            <circle cx="21.5" cy="58.5" r="4.5" fill="#3b82f6" />
            <circle cx="36.5" cy="58.5" r="4.5" fill="#3b82f6" />
            <circle cx="51.5" cy="58.5" r="4.5" fill="#3b82f6" />
            <circle cx="66.5" cy="58.5" r="4.5" fill="#3b82f6" />
            <circle cx="81.5" cy="58.5" r="4.5" fill="#f59e0b" />
            {/* 借 1 箭头 */}
            <path d="M 128 42 Q 112 26 96 40" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="3 2" />
            <polygon points="96,40 101,36 102,42" fill="#f59e0b" />
            {/* 散装剩余 */}
            <circle cx="122" cy="58" r="4.5" fill="#f59e0b" />
            <circle cx="136" cy="58" r="4.5" fill="#f59e0b" />
            <text x="80" y="20" textAnchor="middle" fontSize="9" fill="#2563eb" fontWeight="700">9加几：借1凑十</text>
            <text x="80" y="88" textAnchor="middle" fontSize="9" fill="#b45309" fontWeight="700">9+4=10+3=13</text>
          </svg>
        )}

        {topic.animationType === 'carry-plus-eight-seven-six' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 8、7、6加几微缩图：十格阵满盒 + 拆2箭头 */}
            <rect x="14" y="30" width="76" height="38" fill="#f8fafc" stroke="#3b82f6" strokeWidth="1.5" rx="3" />
            <line x1="14" y1="49" x2="90" y2="49" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="29" y1="30" x2="29" y2="68" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="44" y1="30" x2="44" y2="68" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="59" y1="30" x2="59" y2="68" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="74" y1="30" x2="74" y2="68" stroke="#bfdbfe" strokeWidth="1" />
            {/* 满盒 10 颗：8 蓝 + 2 黄（拆入） */}
            <circle cx="21.5" cy="39.5" r="4.5" fill="#3b82f6" />
            <circle cx="36.5" cy="39.5" r="4.5" fill="#3b82f6" />
            <circle cx="51.5" cy="39.5" r="4.5" fill="#3b82f6" />
            <circle cx="66.5" cy="39.5" r="4.5" fill="#3b82f6" />
            <circle cx="81.5" cy="39.5" r="4.5" fill="#3b82f6" />
            <circle cx="21.5" cy="58.5" r="4.5" fill="#3b82f6" />
            <circle cx="36.5" cy="58.5" r="4.5" fill="#3b82f6" />
            <circle cx="51.5" cy="58.5" r="4.5" fill="#3b82f6" />
            <circle cx="66.5" cy="58.5" r="4.5" fill="#f59e0b" />
            <circle cx="81.5" cy="58.5" r="4.5" fill="#f59e0b" />
            {/* 拆 2 箭头 */}
            <path d="M 128 42 Q 112 26 96 40" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="3 2" />
            <polygon points="96,40 101,36 102,42" fill="#f59e0b" />
            {/* 散装剩余 */}
            <circle cx="122" cy="58" r="4.5" fill="#f59e0b" />
            <circle cx="136" cy="58" r="4.5" fill="#f59e0b" />
            <text x="80" y="20" textAnchor="middle" fontSize="9" fill="#2563eb" fontWeight="700">8、7、6加几：拆几凑十</text>
            <text x="80" y="88" textAnchor="middle" fontSize="9" fill="#b45309" fontWeight="700">8+5=10+3=13</text>
          </svg>
        )}

        {topic.animationType === 'teen-minus-nine' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 十几减9微缩图：十格阵破十 + 拿走9颗 */}
            <rect x="14" y="30" width="76" height="38" fill="#f8fafc" stroke="#3b82f6" strokeWidth="1.5" rx="3" />
            <line x1="14" y1="49" x2="90" y2="49" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="29" y1="30" x2="29" y2="68" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="44" y1="30" x2="44" y2="68" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="59" y1="30" x2="59" y2="68" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="74" y1="30" x2="74" y2="68" stroke="#bfdbfe" strokeWidth="1" />
            {/* 前 9 格被拿走（红叉），剩 1 颗绿珠 */}
            <circle cx="21.5" cy="39.5" r="4.5" fill="#cbd5e1" />
            <circle cx="36.5" cy="39.5" r="4.5" fill="#cbd5e1" />
            <circle cx="51.5" cy="39.5" r="4.5" fill="#cbd5e1" />
            <circle cx="66.5" cy="39.5" r="4.5" fill="#cbd5e1" />
            <circle cx="81.5" cy="39.5" r="4.5" fill="#cbd5e1" />
            <circle cx="21.5" cy="58.5" r="4.5" fill="#cbd5e1" />
            <circle cx="36.5" cy="58.5" r="4.5" fill="#cbd5e1" />
            <circle cx="51.5" cy="58.5" r="4.5" fill="#cbd5e1" />
            <circle cx="66.5" cy="58.5" r="4.5" fill="#22c55e" />
            {/* 散装 3 颗 */}
            <circle cx="112" cy="49" r="4.5" fill="#f59e0b" />
            <circle cx="126" cy="49" r="4.5" fill="#f59e0b" />
            <circle cx="140" cy="49" r="4.5" fill="#f59e0b" />
            {/* 破十箭头 */}
            <path d="M 100 30 Q 92 20 84 30" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="3 2" />
            <polygon points="84,30 89,26 90,32" fill="#ef4444" />
            <text x="80" y="20" textAnchor="middle" fontSize="9" fill="#2563eb" fontWeight="700">十几减9：破十法</text>
            <text x="80" y="88" textAnchor="middle" fontSize="9" fill="#b91c1c" fontWeight="700">13−9=1+3=4</text>
          </svg>
        )}

        {topic.animationType === 'teen-minus-eight-seven-six' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 十几减8、7、6微缩图：破十拿走8颗剩2颗 */}
            <rect x="14" y="30" width="76" height="38" fill="#f8fafc" stroke="#3b82f6" strokeWidth="1.5" rx="3" />
            <line x1="14" y1="49" x2="90" y2="49" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="29" y1="30" x2="29" y2="68" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="44" y1="30" x2="44" y2="68" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="59" y1="30" x2="59" y2="68" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="74" y1="30" x2="74" y2="68" stroke="#bfdbfe" strokeWidth="1" />
            {/* 前 8 格被拿走（灰），剩 2 颗绿珠 */}
            <circle cx="21.5" cy="39.5" r="4.5" fill="#cbd5e1" />
            <circle cx="36.5" cy="39.5" r="4.5" fill="#cbd5e1" />
            <circle cx="51.5" cy="39.5" r="4.5" fill="#cbd5e1" />
            <circle cx="66.5" cy="39.5" r="4.5" fill="#cbd5e1" />
            <circle cx="81.5" cy="39.5" r="4.5" fill="#cbd5e1" />
            <circle cx="21.5" cy="58.5" r="4.5" fill="#cbd5e1" />
            <circle cx="36.5" cy="58.5" r="4.5" fill="#cbd5e1" />
            <circle cx="51.5" cy="58.5" r="4.5" fill="#22c55e" />
            <circle cx="66.5" cy="58.5" r="4.5" fill="#22c55e" />
            {/* 散装 5 颗 */}
            <circle cx="108" cy="49" r="4.5" fill="#f59e0b" />
            <circle cx="120" cy="49" r="4.5" fill="#f59e0b" />
            <circle cx="132" cy="49" r="4.5" fill="#f59e0b" />
            <circle cx="144" cy="49" r="4.5" fill="#f59e0b" />
            <circle cx="126" cy="64" r="4.5" fill="#f59e0b" />
            {/* 破十箭头 */}
            <path d="M 100 30 Q 92 20 84 30" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="3 2" />
            <polygon points="84,30 89,26 90,32" fill="#ef4444" />
            <text x="80" y="20" textAnchor="middle" fontSize="9" fill="#2563eb" fontWeight="700">十几减8、7、6：破十通用</text>
            <text x="80" y="88" textAnchor="middle" fontSize="9" fill="#b91c1c" fontWeight="700">15−8=2+5=7</text>
          </svg>
        )}

        {topic.animationType === 'tens-and-ones' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 十位和个位微缩图：1捆 + 3根散装 → 数位表 1|3 */}
            {/* 左：捆好的十 */}
            <rect x="16" y="34" width="26" height="40" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
            <line x1="16" y1="46" x2="42" y2="46" stroke="#b45309" strokeWidth="2" />
            <line x1="16" y1="62" x2="42" y2="62" stroke="#b45309" strokeWidth="2" />
            <text x="29" y="57" textAnchor="middle" fontSize="8" fontWeight="900" fill="#1d4ed8">10</text>
            {/* 散装 3 根 */}
            <line x1="52" y1="36" x2="52" y2="72" stroke="#22c55e" strokeWidth="2.5" />
            <line x1="60" y1="36" x2="60" y2="72" stroke="#22c55e" strokeWidth="2.5" />
            <line x1="68" y1="36" x2="68" y2="72" stroke="#22c55e" strokeWidth="2.5" />
            {/* 箭头 */}
            <path d="M 78 54 Q 90 44 100 54" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="3 2" />
            <polygon points="100,54 95,50 94,56" fill="#f59e0b" />
            {/* 右：数位表 */}
            <rect x="106" y="34" width="22" height="40" rx="3" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.5" />
            <rect x="130" y="34" width="22" height="40" rx="3" fill="#ffffff" stroke="#22c55e" strokeWidth="1.5" />
            <text x="117" y="46" textAnchor="middle" fontSize="7" fontWeight="800" fill="#2563eb">十位</text>
            <text x="141" y="46" textAnchor="middle" fontSize="7" fontWeight="800" fill="#15803d">个位</text>
            <text x="117" y="66" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1d4ed8" fontFamily="var(--font-mono)">1</text>
            <text x="141" y="66" textAnchor="middle" fontSize="14" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">3</text>
            <text x="80" y="20" textAnchor="middle" fontSize="9" fill="#2563eb" fontWeight="700">十位和个位：捆一捆</text>
            <text x="80" y="88" textAnchor="middle" fontSize="9" fill="#b45309" fontWeight="700">13 = 1个十 + 3个一</text>
          </svg>
        )}

        {topic.animationType === 'recognizing-numbers-11-20' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 11～20各数的认识微缩图：1捆+7根 → 写作17读作十七 */}
            {/* 左：捆好的十 */}
            <rect x="16" y="34" width="26" height="40" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
            <line x1="16" y1="46" x2="42" y2="46" stroke="#b45309" strokeWidth="2" />
            <line x1="16" y1="62" x2="42" y2="62" stroke="#b45309" strokeWidth="2" />
            <text x="29" y="57" textAnchor="middle" fontSize="8" fontWeight="900" fill="#1d4ed8">10</text>
            {/* 散装 7 根 */}
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <line key={i} x1={52 + i * 7} y1="36" x2={52 + i * 7} y2="72" stroke="#22c55e" strokeWidth="2.5" />
            ))}
            {/* 箭头 */}
            <path d="M 104 54 Q 114 44 122 54" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="3 2" />
            <polygon points="122,54 117,50 116,56" fill="#f59e0b" />
            {/* 右：读写卡片 */}
            <rect x="126" y="34" width="30" height="40" rx="4" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.5" />
            <text x="141" y="50" textAnchor="middle" fontSize="8" fontWeight="800" fill="#2563eb">写作</text>
            <text x="141" y="68" textAnchor="middle" fontSize="15" fontWeight="900" fill="#1d4ed8" fontFamily="var(--font-mono)">17</text>
            <text x="80" y="20" textAnchor="middle" fontSize="9" fill="#2563eb" fontWeight="700">11～20各数的认识</text>
            <text x="80" y="88" textAnchor="middle" fontSize="9" fill="#b45309" fontWeight="700">1捆+7根=17 读作十七</text>
          </svg>
        )}

        {topic.animationType === 'recognizing-rmb' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 认识人民币微缩图：50+20+10 凑 80 元，付 100 找 20 */}
            {/* 三张纸币 */}
            <rect x="14" y="30" width="34" height="20" rx="3" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
            <text x="31" y="44" textAnchor="middle" fontSize="10" fontWeight="900" fill="#15803d">50</text>
            <rect x="54" y="30" width="34" height="20" rx="3" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
            <text x="71" y="44" textAnchor="middle" fontSize="10" fontWeight="900" fill="#b45309">20</text>
            <rect x="94" y="30" width="34" height="20" rx="3" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
            <text x="111" y="44" textAnchor="middle" fontSize="10" fontWeight="900" fill="#1d4ed8">10</text>
            {/* 加号 */}
            <text x="50" y="44" textAnchor="middle" fontSize="10" fontWeight="800" fill="#64748b">+</text>
            <text x="90" y="44" textAnchor="middle" fontSize="10" fontWeight="800" fill="#64748b">+</text>
            {/* 结果 */}
            <text x="80" y="68" textAnchor="middle" fontSize="10" fontWeight="800" fill="#16a34a">50+20+10=80元</text>
            <text x="80" y="82" textAnchor="middle" fontSize="9" fontWeight="700" fill="#b45309">付100元 找回20元</text>
            <text x="80" y="20" textAnchor="middle" fontSize="9" fill="#2563eb" fontWeight="700">认识人民币：凑钱找零</text>
          </svg>
        )}

        {topic.animationType === 'understanding-multiples' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 倍的认识微缩图：每2个一份圈3份，6是2的3倍 */}
            {/* 第一行：1份量（蓝） */}
            <circle cx="30" cy="32" r="8" fill="#3b82f6" />
            <circle cx="50" cy="32" r="8" fill="#3b82f6" />
            <text x="70" y="36" fontSize="9" fontWeight="700" fill="#2563eb">1份量</text>
            {/* 下面3行：每行2个（橙），圈起来 */}
            {[0, 1, 2].map((row) => (
              <g key={row}>
                <circle cx="30" cy={52 + row * 16} r="7" fill="#f97316" />
                <circle cx="48" cy={52 + row * 16} r="7" fill="#f97316" />
                <ellipse cx="39" cy={52 + row * 16} rx="16" ry="10" fill="none" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="3 2" />
              </g>
            ))}
            <text x="112" y="52" textAnchor="middle" fontSize="9" fontWeight="800" fill="#16a34a">3份</text>
            <text x="112" y="66" textAnchor="middle" fontSize="9" fontWeight="800" fill="#ea580c">6是2的3倍</text>
            <text x="80" y="18" textAnchor="middle" fontSize="9" fill="#2563eb" fontWeight="700">倍的认识：几个几</text>
          </svg>
        )}

        {topic.animationType === 'area-and-area-units' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 面积和面积单位微缩图：铺方格数格子 */}
            {/* 小长方形 3×2 格 */}
            <rect x="14" y="30" width="42" height="28" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
            {[1, 2].map((c) => (
              <line key={`sc${c}`} x1={14 + c * 14} y1="30" x2={14 + c * 14} y2="58" stroke="#2563eb" strokeWidth="0.8" />
            ))}
            <line x1="14" y1="44" x2="56" y2="44" stroke="#2563eb" strokeWidth="0.8" />
            <text x="35" y="70" textAnchor="middle" fontSize="8" fontWeight="800" fill="#2563eb">6格</text>
            {/* 大长方形 5×3 格 */}
            <rect x="76" y="26" width="70" height="42" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
            {[1, 2, 3, 4].map((c) => (
              <line key={`bc${c}`} x1={76 + c * 14} y1="26" x2={76 + c * 14} y2="68" stroke="#d97706" strokeWidth="0.8" />
            ))}
            {[1, 2].map((r) => (
              <line key={`br${r}`} x1="76" y1={26 + r * 14} x2="146" y2={26 + r * 14} stroke="#d97706" strokeWidth="0.8" />
            ))}
            <text x="111" y="80" textAnchor="middle" fontSize="8" fontWeight="800" fill="#b45309">15格</text>
            <text x="80" y="18" textAnchor="middle" fontSize="9" fill="#2563eb" fontWeight="700">面积和面积单位</text>
            <text x="80" y="92" textAnchor="middle" fontSize="8" fontWeight="700" fill="#16a34a">铺方格 数格子 比大小</text>
          </svg>
        )}

        {topic.animationType === 'recognizing-decimals' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 认识小数微缩图：长条分10份涂5份 = 0.5 */}
            {/* 长条 10 格 */}
            {Array.from({ length: 10 }).map((_, i) => (
              <rect
                key={i}
                x={14 + i * 13}
                y="30"
                width="13"
                height="20"
                fill={i < 5 ? '#f97316' : '#f1f5f9'}
                stroke={i < 5 ? '#c2410c' : '#94a3b8'}
                strokeWidth="0.8"
              />
            ))}
            <text x="79" y="62" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ea580c">涂5份 = 0.5</text>
            {/* 小数结构 */}
            <text x="79" y="80" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1d4ed8" fontFamily="var(--font-mono)">1.5</text>
            <text x="52" y="80" textAnchor="middle" fontSize="7" fontWeight="700" fill="#2563eb">整数</text>
            <text x="106" y="80" textAnchor="middle" fontSize="7" fontWeight="700" fill="#ea580c">小数</text>
            <text x="80" y="20" textAnchor="middle" fontSize="9" fill="#2563eb" fontWeight="700">认识小数：十分之几</text>
          </svg>
        )}

        {topic.animationType === 'line-ray-segment' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 线段射线直线微缩图 */}
            <defs>
              <marker id="tcLrArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#334155" />
              </marker>
            </defs>
            {/* 线段：2端点 */}
            <line x1="20" y1="30" x2="70" y2="30" stroke="#2563eb" strokeWidth="2.5" />
            <circle cx="20" cy="30" r="3.5" fill="#dc2626" />
            <circle cx="70" cy="30" r="3.5" fill="#dc2626" />
            <text x="45" y="22" textAnchor="middle" fontSize="8" fontWeight="800" fill="#2563eb">线段 2端点</text>
            {/* 射线：1端点 */}
            <line x1="20" y1="52" x2="70" y2="52" stroke="#ea580c" strokeWidth="2.5" markerEnd="url(#tcLrArrow)" />
            <circle cx="20" cy="52" r="3.5" fill="#dc2626" />
            <text x="45" y="66" textAnchor="middle" fontSize="8" fontWeight="800" fill="#ea580c">射线 1端点</text>
            {/* 直线：0端点 */}
            <line x1="15" y1="82" x2="75" y2="82" stroke="#16a34a" strokeWidth="2.5" markerStart="url(#tcLrArrow)" markerEnd="url(#tcLrArrow)" />
            <text x="45" y="95" textAnchor="middle" fontSize="8" fontWeight="800" fill="#16a34a">直线 0端点</text>
            {/* 右侧对比 */}
            <text x="118" y="34" textAnchor="middle" fontSize="8" fontWeight="700" fill="#334155">端点个数</text>
            <text x="118" y="46" textAnchor="middle" fontSize="8" fontWeight="700" fill="#334155">2 / 1 / 0</text>
            <text x="118" y="62" textAnchor="middle" fontSize="8" fontWeight="700" fill="#334155">只有线段</text>
            <text x="118" y="74" textAnchor="middle" fontSize="8" fontWeight="700" fill="#334155">能量长度</text>
            <text x="118" y="18" textAnchor="middle" fontSize="9" fill="#2563eb" fontWeight="700">线段射线直线</text>
          </svg>
        )}

        {topic.animationType === 'transfer-and-balance' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 天平微缩图 */}
            <polygon points="80,45 72,82 88,82" fill="#94a3b8" />
            <rect x="65" y="82" width="30" height="5" rx="2" fill="#64748b" />
            <circle cx="80" cy="45" r="4" fill="#334155" />
            {/* 横梁 */}
            <line x1="25" y1="45" x2="135" y2="45" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
            {/* 左右托盘 */}
            <line x1="35" y1="45" x2="25" y2="65" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="35" y1="45" x2="45" y2="65" stroke="#94a3b8" strokeWidth="1.2" />
            <path d="M 20 65 Q 35 72 50 65 Z" fill="#3b82f6" />
            <line x1="125" y1="45" x2="115" y2="65" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="125" y1="45" x2="135" y2="65" stroke="#94a3b8" strokeWidth="1.2" />
            <path d="M 110 65 Q 125 72 140 65 Z" fill="#ef4444" />
            {/* 托盘上的小球 */}
            <circle cx="35" cy="60" r="3.5" fill="#60a5fa" />
            <circle cx="125" cy="60" r="3.5" fill="#f87171" />
            <text x="80" y="22" textAnchor="middle" fontSize="9" fill="#2563eb" fontWeight="700">移多补少天平</text>
          </svg>
        )}

        {topic.animationType === 'line-up-ordering' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 排队小朋友队列 */}
            <circle cx="25" cy="55" r="9" fill="#3b82f6" />
            <circle cx="50" cy="55" r="9" fill="#10b981" />
            <circle cx="80" cy="55" r="12" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
            <circle cx="110" cy="55" r="9" fill="#8b5cf6" />
            <circle cx="135" cy="55" r="9" fill="#ec4899" />
            {/* 小明头顶上的星星 */}
            <polygon points="80,30 82,35 87,35 83,38 85,43 80,40 75,43 77,38 73,35 78,35" fill="#f59e0b" />
            <text x="80" y="22" textAnchor="middle" fontSize="9" fill="#b45309" fontWeight="700">小明(被数2次)</text>
            <text x="80" y="80" textAnchor="middle" fontSize="8" fill="#64748b" fontWeight="600">4 + 5 - 1 = 8</text>
          </svg>
        )}

        {topic.animationType === 'front-back-left-right' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 左右两侧物品 */}
            <circle cx="30" cy="50" r="14" fill="#fee2e2" />
            <text x="30" y="55" textAnchor="middle" fontSize="12">🍎</text>
            <circle cx="130" cy="50" r="14" fill="#fef9c3" />
            <text x="130" y="55" textAnchor="middle" fontSize="12">🍌</text>
            {/* 中间转身小人 */}
            <circle cx="80" cy="38" r="12" fill="#fed7aa" />
            <rect x="70" y="50" width="20" height="24" rx="4" fill="#3b82f6" />
            {/* 蓝色左手和红色右手 */}
            <line x1="70" y1="56" x2="52" y2="44" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
            <line x1="90" y1="56" x2="108" y2="44" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
            <text x="80" y="88" textAnchor="middle" fontSize="9" fill="#1e40af" fontWeight="700">面对面左右互换</text>
          </svg>
        )}

        {topic.animationType === 'compass-directions' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 罗盘圆盘 */}
            <circle cx="80" cy="50" r="34" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="80" y1="20" x2="80" y2="80" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="50" y1="50" x2="110" y2="50" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2 2" />
            {/* 指针：红指北，蓝指南 */}
            <polygon points="80,24 84,50 76,50" fill="#ef4444" />
            <polygon points="80,76 84,50 76,50" fill="#3b82f6" />
            <circle cx="80" cy="50" r="3" fill="#1e293b" />
            {/* 四向标签 */}
            <text x="80" y="18" textAnchor="middle" fontSize="9" fill="#dc2626" fontWeight="800">北</text>
            <text x="80" y="89" textAnchor="middle" fontSize="9" fill="#2563eb" fontWeight="800">南</text>
            <text x="42" y="53" textAnchor="middle" fontSize="9" fill="#6b21a8" fontWeight="800">西</text>
            <text x="118" y="53" textAnchor="middle" fontSize="9" fill="#d97706" fontWeight="800">东</text>
          </svg>
        )}

        {topic.animationType === 'multiplication-array' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 3行4列点阵微缩图 */}
            {Array.from({ length: 3 }).map((_, r) =>
              Array.from({ length: 4 }).map((_, c) => (
                <circle
                  key={`${r}-${c}`}
                  cx={45 + c * 24}
                  cy={30 + r * 18}
                  r="6"
                  fill="#3b82f6"
                />
              ))
            )}
            <text x="80" y="88" textAnchor="middle" fontSize="9" fill="#1e40af" fontWeight="700">3×4 = 4×3 = 12</text>
          </svg>
        )}

        {topic.animationType === 'hidden-cubes-counting' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 3D 正方体阶梯立体微缩图 */}
            {/* 底层左 */}
            <polygon points="50,45 65,37 80,45 65,53" fill="#93c5fd" stroke="#fff" strokeWidth="0.8" />
            <polygon points="50,45 65,53 65,70 50,62" fill="#3b82f6" stroke="#fff" strokeWidth="0.8" />
            <polygon points="65,53 80,45 80,62 65,70" fill="#1d4ed8" stroke="#fff" strokeWidth="0.8" />
            {/* 底层右 */}
            <polygon points="80,45 95,37 110,45 95,53" fill="#93c5fd" stroke="#fff" strokeWidth="0.8" />
            <polygon points="80,45 95,53 95,70 80,62" fill="#3b82f6" stroke="#fff" strokeWidth="0.8" />
            <polygon points="95,53 110,45 110,62 95,70" fill="#1d4ed8" stroke="#fff" strokeWidth="0.8" />
            {/* 第二层 (叠在左上) */}
            <polygon points="50,28 65,20 80,28 65,36" fill="#fde047" stroke="#fff" strokeWidth="0.8" />
            <polygon points="50,28 65,36 65,53 50,45" fill="#eab308" stroke="#fff" strokeWidth="0.8" />
            <polygon points="65,36 80,28 80,45 65,53" fill="#ca8a04" stroke="#fff" strokeWidth="0.8" />
            <text x="80" y="88" textAnchor="middle" fontSize="9" fill="#1e40af" fontWeight="700">立体数积木(透视暗块)</text>
          </svg>
        )}

        {topic.animationType === 'chicken-rabbit-cage' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 鸡兔同笼微缩示意图 */}
            {/* 笼子边框 */}
            <rect x="25" y="20" width="110" height="60" rx="8" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />
            <line x1="25" y1="35" x2="135" y2="35" stroke="#bbf7d0" strokeWidth="1" strokeDasharray="3 3" />
            {/* 鸡 */}
            <circle cx="55" cy="48" r="14" fill="#fef08a" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="55" y="53" textAnchor="middle" fontSize="13">🐥</text>
            {/* 兔 */}
            <circle cx="105" cy="48" r="14" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
            <text x="105" y="53" textAnchor="middle" fontSize="13">🐰</text>
            {/* 哨子和抬腿文字 */}
            <text x="80" y="88" textAnchor="middle" fontSize="9" fill="#15803d" fontWeight="700">吹哨抬腿法(金鸡独立)</text>
          </svg>
        )}

        {topic.animationType === 'triangle-area-parallelogram' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 三角形1（蓝色） */}
            <polygon points="25,75 95,75 55,30" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="1.5" />
            {/* 三角形2（绿色，旋转180°合体拼成平行四边形） */}
            <polygon points="95,75 125,30 55,30" fill="#10b981" stroke="#047857" strokeWidth="1.5" strokeDasharray="2 2" />
            {/* 高度虚线 */}
            <line x1="55" y1="30" x2="55" y2="75" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="2 2" />
            <text x="50" y="55" textAnchor="end" fontSize="8" fill="#dc2626" fontWeight="700">h</text>
            <text x="60" y="85" textAnchor="middle" fontSize="8" fill="#1e293b" fontWeight="700">底 a</text>
            <text x="80" y="18" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">S = a × h ÷ 2</text>
          </svg>
        )}

        {topic.animationType === 'perimeter-vs-area' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 扁长方形对比 (10x2) */}
            <rect x="15" y="24" width="60" height="15" rx="3" fill="#fee2e2" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="3 2" />
            <text x="45" y="35" textAnchor="middle" fontSize="7.5" fill="#991b1b" fontWeight="700">10×2 = 20</text>
            {/* 正方形 (6x6) */}
            <rect x="85" y="24" width="55" height="55" rx="4" fill="#dcfce7" stroke="#10b981" strokeWidth="1.8" />
            <text x="112" y="55" textAnchor="middle" fontSize="11" fill="#047857" fontWeight="900">6×6 = 36</text>
            <text x="112" y="70" textAnchor="middle" fontSize="7.5" fill="#15803d" fontWeight="700">正方形最大</text>
            {/* 底部周长相同说明 */}
            <text x="80" y="92" textAnchor="middle" fontSize="8" fill="#2563eb" fontWeight="800">同周长 (24cm) 面积相差近一倍</text>
          </svg>
        )}

        {topic.animationType === 'cube-nets-folding' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 左侧展开十字图 (1-4-1) */}
            <g transform="translate(18, 25)">
              <rect x="14" y="0" width="14" height="14" fill="#f97316" stroke="#fff" strokeWidth="0.8" />
              <rect x="0" y="14" width="14" height="14" fill="#10b981" stroke="#fff" strokeWidth="0.8" />
              <rect x="14" y="14" width="14" height="14" fill="#475569" stroke="#fff" strokeWidth="0.8" />
              <rect x="28" y="14" width="14" height="14" fill="#8b5cf6" stroke="#fff" strokeWidth="0.8" />
              <rect x="42" y="14" width="14" height="14" fill="#0284c7" stroke="#fff" strokeWidth="0.8" />
              <rect x="14" y="28" width="14" height="14" fill="#ef4444" stroke="#fff" strokeWidth="0.8" />
            </g>
            {/* 中间旋转折叠箭头 */}
            <path d="M 85 45 L 95 45 M 92 41 L 96 45 L 92 49" stroke="#2563eb" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            {/* 右侧立体的正方体 */}
            <g transform="translate(120, 48)">
              {/* 顶面 */}
              <polygon points="0,-18 18,-27 0,-36 -18,-27" fill="#38bdf8" stroke="#0284c7" strokeWidth="1" />
              {/* 左面 */}
              <polygon points="-18,-27 0,-18 0,14 -18,5" fill="#34d399" stroke="#059669" strokeWidth="1" />
              {/* 右面 */}
              <polygon points="0,-18 18,-27 18,5 0,14" fill="#f87171" stroke="#dc2626" strokeWidth="1" />
            </g>
            <text x="80" y="88" textAnchor="middle" fontSize="8.5" fill="#1e40af" fontWeight="800">11种展开图 3D折叠</text>
          </svg>
        )}

        {topic.animationType === 'speed-meeting-chasing' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 公路轨道 */}
            <rect x="15" y="38" width="130" height="24" rx="4" fill="#334155" />
            <line x1="15" y1="50" x2="145" y2="50" stroke="#facc15" strokeWidth="1.5" strokeDasharray="6 4" />
            {/* 红车从左向右 */}
            <g transform="translate(25, 41)">
              <rect x="0" y="0" width="22" height="10" rx="3" fill="#ef4444" />
              <circle cx="5" cy="11" r="3" fill="#0f172a" />
              <circle cx="17" cy="11" r="3" fill="#0f172a" />
              <path d="M 25 5 L 34 5 M 30 2 L 34 5 L 30 8" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" />
            </g>
            {/* 蓝车从右向左相向而行 */}
            <g transform="translate(112, 41)">
              <rect x="0" y="0" width="22" height="10" rx="3" fill="#3b82f6" />
              <circle cx="5" cy="11" r="3" fill="#0f172a" />
              <circle cx="17" cy="11" r="3" fill="#0f172a" />
              <path d="M -3 5 L -12 5 M -8 2 L -12 5 L -8 8" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" />
            </g>
            {/* 中间相遇星号 */}
            <circle cx="80" cy="50" r="8" fill="#fef08a" opacity="0.8" />
            <text x="80" y="53" textAnchor="middle" fontSize="10">💥</text>
            <text x="80" y="24" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">相遇(和) · 追及(差)</text>
            <text x="80" y="85" textAnchor="middle" fontSize="8" fill="#475569" fontWeight="700">双车动态时间轴</text>
          </svg>
        )}

        {topic.animationType === 'cylinder-cone-volume' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 左侧圆锥杯 */}
            <g transform="translate(18, 20)">
              <polygon points="5,8 45,8 25,58" fill="#38bdf8" opacity="0.85" />
              <line x1="5" y1="8" x2="25" y2="58" stroke="#0284c7" strokeWidth="1.2" />
              <line x1="45" y1="8" x2="25" y2="58" stroke="#0284c7" strokeWidth="1.2" />
              <ellipse cx="25" cy="8" rx="20" ry="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="1" />
              <text x="25" y="70" textAnchor="middle" fontSize="7.5" fill="#0369a1" fontWeight="700">V=⅓Sh</text>
            </g>
            {/* 倒水箭头与水滴 */}
            <path d="M 68 35 Q 78 28 88 40" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 2" />
            <text x="78" y="26" textAnchor="middle" fontSize="9">💧×3</text>
            {/* 右侧圆柱桶 */}
            <g transform="translate(95, 20)">
              <rect x="5" y="8" width="40" height="50" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.2" />
              {/* 1/3, 2/3 水线 */}
              <line x1="5" y1="41.3" x2="45" y2="41.3" stroke="#94a3b8" strokeWidth="0.8" strokeDasharray="2 2" />
              <line x1="5" y1="24.6" x2="45" y2="24.6" stroke="#94a3b8" strokeWidth="0.8" strokeDasharray="2 2" />
              {/* 满水 */}
              <rect x="5" y="8" width="40" height="50" fill="#38bdf8" opacity="0.75" />
              <ellipse cx="25" cy="8" rx="20" ry="4" fill="#bae6fd" stroke="#64748b" strokeWidth="1" />
              <ellipse cx="25" cy="58" rx="20" ry="4" fill="none" stroke="#64748b" strokeWidth="1" />
              <text x="25" y="70" textAnchor="middle" fontSize="7.5" fill="#15803d" fontWeight="700">V=Sh</text>
            </g>
            <text x="80" y="88" textAnchor="middle" fontSize="8" fill="#1e40af" fontWeight="800">等底等高 3次倒满</text>
          </svg>
        )}

        {topic.animationType === 'fractions-basics' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 披萨盘底 */}
            <circle cx="50" cy="48" r="30" fill="#d97706" stroke="#b45309" strokeWidth="2" />
            <circle cx="50" cy="48" r="27" fill="#fef08a" />
            {/* 4等分切线 */}
            <line x1="23" y1="48" x2="77" y2="48" stroke="#b45309" strokeWidth="1.2" />
            <line x1="50" y1="21" x2="50" y2="75" stroke="#b45309" strokeWidth="1.2" />
            {/* 突出的 1/4 块 */}
            <path d="M 52 46 L 77 46 A 27 27 0 0 0 52 21 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.2" />
            <circle cx="62" cy="34" r="2" fill="#ef4444" />
            {/* 右侧分数展示 */}
            <g transform="translate(110, 48)">
              <text x="0" y="-8" textAnchor="middle" fontSize="16" fontWeight="900" fill="#ef4444">1</text>
              <line x1="-14" y1="-3" x2="14" y2="-3" stroke="#0f172a" strokeWidth="2" />
              <text x="0" y="15" textAnchor="middle" fontSize="16" fontWeight="900" fill="#2563eb">4</text>
            </g>
            <text x="80" y="90" textAnchor="middle" fontSize="8" fill="#15803d" fontWeight="800">必须“平均分”</text>
          </svg>
        )}

        {topic.animationType === 'tree-planting-intervals' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 道路地面 */}
            <rect x="15" y="45" width="130" height="15" rx="3" fill="#64748b" />
            {/* 4 棵树 */}
            {[25, 60, 95, 130].map((tx, idx) => (
              <g key={idx} transform={`translate(${tx}, 44)`}>
                <rect x="-2" y="0" width="4" height="12" fill="#78350f" />
                <circle cx="0" cy="-6" r="8" fill="#16a34a" stroke="#14532d" strokeWidth="1" />
              </g>
            ))}
            {/* 3 个指缝间隔标注 */}
            <line x1="25" y1="67" x2="60" y2="67" stroke="#ef4444" strokeWidth="1.2" />
            <line x1="60" y1="67" x2="95" y2="67" stroke="#ef4444" strokeWidth="1.2" />
            <line x1="95" y1="67" x2="130" y2="67" stroke="#ef4444" strokeWidth="1.2" />
            <text x="80" y="24" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">5指4缝 · 树比缝多1</text>
            <text x="80" y="86" textAnchor="middle" fontSize="8" fill="#15803d" fontWeight="800">4棵树 = 3个间隔 + 1</text>
          </svg>
        )}

        {topic.animationType === 'sum-difference-multiple' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 大数条 */}
            <rect x="20" y="32" width="65" height="14" rx="3" fill="#3b82f6" />
            <rect x="85" y="32" width="30" height="14" rx="3" fill="#ef4444" />
            <text x="100" y="42" textAnchor="middle" fontSize="7.5" fill="#fff" fontWeight="700">差</text>
            {/* 小数条 */}
            <rect x="20" y="52" width="65" height="14" rx="3" fill="#3b82f6" />
            {/* 虚线对齐 */}
            <line x1="85" y1="28" x2="85" y2="70" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
            {/* 剪刀剪差 */}
            <text x="120" y="44" fontSize="11">✂️</text>
            <text x="80" y="22" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">线段图找“一份量”</text>
            <text x="80" y="86" textAnchor="middle" fontSize="8" fill="#1e40af" fontWeight="800">去差双小 · 补差双大</text>
          </svg>
        )}

        {topic.animationType === 'surplus-and-deficiency' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 盘子与糖果 */}
            <ellipse cx="45" cy="50" rx="20" ry="7" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.2" />
            <circle cx="38" cy="48" r="3" fill="#ef4444" />
            <circle cx="45" cy="48" r="3" fill="#ef4444" />
            <circle cx="52" cy="48" r="3" fill="#ef4444" />
            {/* 托盘余量（多出） */}
            <rect x="80" y="32" width="40" height="16" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="1" />
            <text x="100" y="43" textAnchor="middle" fontSize="7.5" fill="#15803d" fontWeight="700">+8 (盈)</text>
            {/* 托盘缺量（倒欠） */}
            <rect x="80" y="52" width="40" height="16" rx="4" fill="#fee2e2" stroke="#dc2626" strokeWidth="1" strokeDasharray="2 2" />
            <text x="100" y="63" textAnchor="middle" fontSize="7.5" fill="#b91c1c" fontWeight="700">-4 (亏)</text>
            <text x="80" y="22" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">一盈一亏要相加</text>
            <text x="80" y="86" textAnchor="middle" fontSize="8" fill="#475569" fontWeight="700">总差 ÷ 单人差 = 人数</text>
          </svg>
        )}

        {topic.animationType === 'work-rate-problem' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 施工槽背景 */}
            <rect x="20" y="40" width="120" height="18" rx="4" fill="#f1f5f9" stroke="#64748b" strokeWidth="1" />
            {/* 甲贡献 (蓝) */}
            <rect x="20" y="40" width="60" height="18" rx="4" fill="#3b82f6" />
            {/* 乙贡献 (橙) */}
            <rect x="80" y="40" width="40" height="18" rx="4" fill="#f59e0b" />
            <text x="50" y="52" textAnchor="middle" fontSize="7.5" fill="#fff" fontWeight="700">甲 1/10</text>
            <text x="100" y="52" textAnchor="middle" fontSize="7.5" fill="#fff" fontWeight="700">乙 1/15</text>
            {/* 顶部标语 */}
            <text x="80" y="24" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">合做天数不是平均！</text>
            <text x="80" y="86" textAnchor="middle" fontSize="8" fill="#15803d" fontWeight="800">1 ÷ (1/10 + 1/15) = 6天</text>
          </svg>
        )}

        {topic.animationType === 'newton-cow-pasture' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 牧场绿地 */}
            <rect x="15" y="48" width="130" height="32" rx="4" fill="#86efac" stroke="#15803d" strokeWidth="1" />
            {/* 动态生长嫩草芽 */}
            <path d="M 25 48 L 28 42 L 31 48 M 45 48 L 48 40 L 51 48 M 120 48 L 123 41 L 126 48" stroke="#16a34a" strokeWidth="1.5" fill="none" />
            {/* 吃草小黄牛 */}
            <ellipse cx="80" cy="54" rx="14" ry="9" fill="#f59e0b" stroke="#b45309" strokeWidth="1.2" />
            <ellipse cx="94" cy="56" rx="5" ry="4" fill="#f59e0b" stroke="#b45309" strokeWidth="1" />
            <line x1="72" y1="62" x2="72" y2="70" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
            <line x1="76" y1="62" x2="76" y2="70" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
            <line x1="84" y1="62" x2="84" y2="70" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
            <line x1="88" y1="62" x2="88" y2="70" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
            {/* 标语 */}
            <text x="80" y="24" textAnchor="middle" fontSize="8.5" fill="#15803d" fontWeight="800">牛吃草是追及问题！</text>
            <text x="80" y="90" textAnchor="middle" fontSize="7.5" fill="#1e40af" fontWeight="700">专职吃新草 · 攻坚啃老草</text>
          </svg>
        )}

        {topic.animationType === 'algebraic-equations-basics' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 天平立柱与横梁 */}
            <line x1="80" y1="36" x2="80" y2="75" stroke="#475569" strokeWidth="3" />
            <rect x="70" y="74" width="20" height="6" rx="2" fill="#334155" />
            <circle cx="80" cy="36" r="3.5" fill="#1e293b" />
            <line x1="30" y1="36" x2="130" y2="36" stroke="#475569" strokeWidth="2.5" />
            {/* 左盘吊绳与托盘 */}
            <line x1="45" y1="36" x2="35" y2="60" stroke="#94a3b8" strokeWidth="1" />
            <line x1="45" y1="36" x2="55" y2="60" stroke="#94a3b8" strokeWidth="1" />
            <ellipse cx="45" cy="60" rx="16" ry="3" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
            {/* 左盘物品: x 盒 + 小砝码 */}
            <rect x="37" y="44" width="10" height="14" rx="2" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="1" />
            <text x="42" y="55" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="800">x</text>
            <rect x="49" y="50" width="7" height="8" rx="1.5" fill="#eab308" stroke="#ca8a04" strokeWidth="0.8" />
            {/* 右盘吊绳与托盘 */}
            <line x1="115" y1="36" x2="105" y2="60" stroke="#94a3b8" strokeWidth="1" />
            <line x1="115" y1="36" x2="125" y2="60" stroke="#94a3b8" strokeWidth="1" />
            <ellipse cx="115" cy="60" rx="16" ry="3" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
            {/* 右盘砝码堆 */}
            <rect x="109" y="46" width="12" height="12" rx="2" fill="#eab308" stroke="#ca8a04" strokeWidth="1" />
            <text x="115" y="55" textAnchor="middle" fontSize="6.5" fill="#713f12" fontWeight="700">18g</text>
            {/* 标语 */}
            <text x="80" y="20" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">方程本质是天平</text>
            <text x="80" y="90" textAnchor="middle" fontSize="7.5" fill="#1e40af" fontWeight="700">两边同加同减 · 同乘同除</text>
          </svg>
        )}

        {topic.animationType === 'river-boat-motion' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 河水背景 */}
            <rect x="15" y="32" width="130" height="48" rx="6" fill="#cffafe" stroke="#06b6d4" strokeWidth="1" />
            {/* 水流向右波纹 */}
            <path d="M 25 45 Q 40 40 55 45 T 85 45 T 115 45 T 135 45" stroke="#0284c7" strokeWidth="1.2" fill="none" opacity="0.6" />
            <path d="M 20 68 Q 35 63 50 68 T 80 68 T 110 68 T 130 68" stroke="#0284c7" strokeWidth="1.2" fill="none" opacity="0.6" />
            {/* 航行小汽艇 */}
            <path d="M 50 56 L 95 56 Q 105 55 110 47 L 58 47 Z" fill="#ffffff" stroke="#0284c7" strokeWidth="1.2" />
            <rect x="65" y="40" width="22" height="8" rx="2" fill="#38bdf8" />
            <polygon points="62,40 68,36 62,32" fill="#ef4444" />
            {/* 顺水水流助推箭头 */}
            <line x1="40" y1="58" x2="115" y2="58" stroke="#06b6d4" strokeWidth="2" strokeDasharray="3 2" />
            {/* 标语 */}
            <text x="80" y="22" textAnchor="middle" fontSize="8.5" fill="#0369a1" fontWeight="800">顺水加水速 · 逆水减水速</text>
            <text x="80" y="90" textAnchor="middle" fontSize="7.5" fill="#0891b2" fontWeight="700">顺逆速度差 = 2 倍水速</text>
          </svg>
        )}

        {topic.animationType === 'train-bridge-crossing' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 大桥桁架与桥墩 */}
            <rect x="35" y="55" width="90" height="4" fill="#475569" />
            <line x1="60" y1="59" x2="60" y2="72" stroke="#64748b" strokeWidth="2" />
            <line x1="100" y1="59" x2="100" y2="72" stroke="#64748b" strokeWidth="2" />
            <path d="M 35 55 L 50 42 L 65 55 L 80 42 L 95 55 L 110 42 L 125 55" stroke="#64748b" strokeWidth="1" fill="none" />
            {/* 正在过桥的火车 (车头已出桥) */}
            <rect x="75" y="46" width="45" height="9" rx="1.5" fill="#22c55e" stroke="#15803d" strokeWidth="0.8" />
            <circle cx="82" cy="56" r="1.5" fill="#0f172a" />
            <circle cx="112" cy="56" r="1.5" fill="#0f172a" />
            {/* 车头红旗 */}
            <polygon points="120,44 125,47 120,50" fill="#ef4444" />
            {/* 标语 */}
            <text x="80" y="22" textAnchor="middle" fontSize="8.5" fill="#15803d" fontWeight="800">过桥路程 = 桥长 + 车长</text>
            <text x="80" y="90" textAnchor="middle" fontSize="7.5" fill="#b45309" fontWeight="700">车身长度也是位移！</text>
          </svg>
        )}

        {topic.animationType === 'average-benchmark' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 基底 */}
            <rect x="25" y="72" width="110" height="3" fill="#64748b" />
            {/* 5 根高低水柱 */}
            <rect x="32" y="48" width="14" height="24" rx="1" fill="#38bdf8" />
            <rect x="54" y="32" width="14" height="40" rx="1" fill="#60a5fa" />
            <rect x="76" y="58" width="14" height="14" rx="1" fill="#38bdf8" />
            <rect x="98" y="28" width="14" height="44" rx="1" fill="#60a5fa" />
            <rect x="120" y="42" width="14" height="30" rx="1" fill="#38bdf8" />
            {/* 红色平均虚线 */}
            <line x1="20" y1="44" x2="140" y2="44" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="3 2" />
            {/* 标语 */}
            <text x="80" y="20" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">移多补少 · 削峰填谷</text>
            <text x="80" y="88" textAnchor="middle" fontSize="7.5" fill="#dc2626" fontWeight="700">基准数秒算 · 平均非真数</text>
          </svg>
        )}

        {/* 28. 容斥原理与重叠问题 */}
        {(topic.animationType === 'inclusion-exclusion-venn' || topic.animationType === 'inclusion-exclusion') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <circle cx="62" cy="50" r="28" fill="#3b82f6" fillOpacity="0.3" stroke="#2563eb" strokeWidth="1.8" />
            <circle cx="98" cy="50" r="28" fill="#ef4444" fillOpacity="0.3" stroke="#dc2626" strokeWidth="1.8" />
            <text x="50" y="53" textAnchor="middle" fontSize="10" fill="#1e40af" fontWeight="800">A</text>
            <text x="110" y="53" textAnchor="middle" fontSize="10" fill="#b91c1c" fontWeight="800">B</text>
            <text x="80" y="53" textAnchor="middle" fontSize="8" fill="#7c3aed" fontWeight="900">A∩B</text>
            <text x="80" y="18" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">两圈相交扣重复</text>
            <text x="80" y="88" textAnchor="middle" fontSize="7.5" fill="#7c3aed" fontWeight="700">总数 = A + B - 重叠</text>
          </svg>
        )}

        {/* 29. 年龄问题 */}
        {(topic.animationType === 'age-difference' || topic.animationType === 'age-difference-problem') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 爸爸长线段 */}
            <rect x="25" y="34" width="70" height="11" rx="3" fill="#3b82f6" />
            <rect x="95" y="34" width="35" height="11" rx="3" fill="#f59e0b" />
            {/* 孩子短线段 */}
            <rect x="25" y="52" width="70" height="11" rx="3" fill="#3b82f6" />
            {/* 差量对齐虚线 */}
            <line x1="95" y1="30" x2="95" y2="68" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="2 2" />
            <line x1="130" y1="30" x2="130" y2="50" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="2 2" />
            <text x="112" y="43" textAnchor="middle" fontSize="7" fill="#fff" fontWeight="800">差24岁</text>
            <text x="80" y="19" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">年龄差永远恒定！</text>
            <text x="80" y="88" textAnchor="middle" fontSize="7.5" fill="#d97706" fontWeight="700">过多少年差都不改</text>
          </svg>
        )}

        {/* 30. 周期与余数问题 */}
        {(topic.animationType === 'repeating-patterns-modulo' || topic.animationType === 'periodic-patterns') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 传送带槽 */}
            <rect x="18" y="40" width="124" height="22" rx="4" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.2" />
            {/* 周期框一 (红蓝绿) */}
            <rect x="22" y="43" width="46" height="16" rx="2" fill="none" stroke="#2563eb" strokeWidth="1.2" strokeDasharray="2 2" />
            <circle cx="30" cy="51" r="5" fill="#ef4444" />
            <circle cx="45" cy="51" r="5" fill="#3b82f6" />
            <circle cx="60" cy="51" r="5" fill="#10b981" />
            {/* 周期框二 */}
            <circle cx="75" cy="51" r="5" fill="#ef4444" />
            <circle cx="90" cy="51" r="5" fill="#3b82f6" />
            <circle cx="105" cy="51" r="5" fill="#10b981" />
            {/* 余数单出闪烁 */}
            <circle cx="125" cy="51" r="6" fill="#f59e0b" stroke="#d97706" strokeWidth="1.5" />
            <text x="80" y="20" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">周期打包 · 余数定位</text>
            <text x="80" y="88" textAnchor="middle" fontSize="7.5" fill="#15803d" fontWeight="700">余几看第几 · 0余踩末尾</text>
          </svg>
        )}

        {/* 31. 环形跑道问题 */}
        {(topic.animationType === 'circular-track' || topic.animationType === 'circular-track-problem') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 跑道底 */}
            <ellipse cx="80" cy="49" rx="54" ry="23" fill="#f8fafc" stroke="#475569" strokeWidth="5.5" />
            <ellipse cx="80" cy="49" rx="54" ry="23" fill="none" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3" />
            {/* 跑车红 */}
            <circle cx="124" cy="38" r="4.5" fill="#ef4444" />
            <path d="M 129 35 Q 132 42 129 45" fill="none" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" />
            {/* 跑车蓝 */}
            <circle cx="40" cy="60" r="4.5" fill="#3b82f6" />
            <path d="M 35 63 Q 32 56 35 53" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" />
            <text x="80" y="18" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">同向差一圈 · 反向合一圈</text>
            <text x="80" y="88" textAnchor="middle" fontSize="7.5" fill="#475569" fontWeight="700">封闭跑道追及相遇模型</text>
          </svg>
        )}

        {/* 32. 倒推还原问题 */}
        {(topic.animationType === 'reverse-thinking' || topic.animationType === 'reverse-thinking-reduction') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 正向流 */}
            <g transform="translate(25, 33)">
              <rect x="0" y="0" width="22" height="13" rx="2.5" fill="#93c5fd" />
              <text x="11" y="9.5" textAnchor="middle" fontSize="7.5" fill="#1e40af" fontWeight="700">+5</text>
              <path d="M 26 6.5 L 42 6.5 M 38 3.5 L 42 6.5 L 38 9.5" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" />
              <rect x="46" y="0" width="22" height="13" rx="2.5" fill="#93c5fd" />
              <text x="57" y="9.5" textAnchor="middle" fontSize="7.5" fill="#1e40af" fontWeight="700">×2</text>
              <path d="M 72 6.5 L 88 6.5 M 84 3.5 L 88 6.5 L 84 9.5" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" />
              <rect x="92" y="0" width="22" height="13" rx="2.5" fill="#fde047" stroke="#ca8a04" strokeWidth="1" />
              <text x="103" y="9.5" textAnchor="middle" fontSize="7.5" fill="#713f12" fontWeight="800">20</text>
            </g>
            {/* 倒推流 */}
            <g transform="translate(25, 53)">
              <rect x="0" y="0" width="22" height="13" rx="2.5" fill="#86efac" stroke="#16a34a" strokeWidth="1" />
              <text x="11" y="9.5" textAnchor="middle" fontSize="7.5" fill="#14532d" fontWeight="800">5</text>
              <path d="M 42 6.5 L 26 6.5 M 30 3.5 L 26 6.5 L 30 9.5" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" />
              <rect x="46" y="0" width="22" height="13" rx="2.5" fill="#bbf7d0" />
              <text x="57" y="9.5" textAnchor="middle" fontSize="7.5" fill="#166534" fontWeight="700">-5</text>
              <path d="M 88 6.5 L 72 6.5 M 76 3.5 L 72 6.5 L 76 9.5" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" />
              <rect x="92" y="0" width="22" height="13" rx="2.5" fill="#bbf7d0" />
              <text x="103" y="9.5" textAnchor="middle" fontSize="7.5" fill="#166534" fontWeight="700">÷2</text>
            </g>
            <text x="80" y="19" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">原路返回 · 符号反转</text>
            <text x="80" y="88" textAnchor="middle" fontSize="7.5" fill="#15803d" fontWeight="700">后发生先解开 (+变-，×变÷)</text>
          </svg>
        )}

        {/* 33. 九宫格与三阶幻方 */}
        {(topic.animationType === 'magic-square' || topic.animationType === 'magic-square-number-array') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <g transform="translate(54, 23)">
              <rect x="0" y="0" width="52" height="52" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <line x1="17.3" y1="0" x2="17.3" y2="52" stroke="#e2e8f0" strokeWidth="1" />
              <line x1="34.6" y1="0" x2="34.6" y2="52" stroke="#e2e8f0" strokeWidth="1" />
              <line x1="0" y1="17.3" x2="52" y2="17.3" stroke="#e2e8f0" strokeWidth="1" />
              <line x1="0" y1="34.6" x2="52" y2="34.6" stroke="#e2e8f0" strokeWidth="1" />
              <text x="26" y="12" textAnchor="middle" fontSize="8.5" fill="#1e293b" fontWeight="700">9</text>
              <text x="26" y="47" textAnchor="middle" fontSize="8.5" fill="#1e293b" fontWeight="700">1</text>
              <text x="8.5" y="30" textAnchor="middle" fontSize="8.5" fill="#1e293b" fontWeight="700">3</text>
              <text x="43.5" y="30" textAnchor="middle" fontSize="8.5" fill="#1e293b" fontWeight="700">7</text>
              <rect x="18.5" y="18.5" width="15" height="15" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" rx="2" />
              <text x="26" y="30" textAnchor="middle" fontSize="9.5" fill="#b45309" fontWeight="900">5</text>
              <text x="8.5" y="12" textAnchor="middle" fontSize="7.5" fill="#64748b">4</text>
              <text x="43.5" y="12" textAnchor="middle" fontSize="7.5" fill="#64748b">2</text>
              <text x="8.5" y="47" textAnchor="middle" fontSize="7.5" fill="#64748b">8</text>
              <text x="43.5" y="47" textAnchor="middle" fontSize="7.5" fill="#64748b">6</text>
            </g>
            <text x="80" y="16" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">戴九履一 · 五居中央</text>
            <text x="80" y="90" textAnchor="middle" fontSize="7.5" fill="#b45309" fontWeight="700">三阶幻方 · 幻和恒等于 15</text>
          </svg>
        )}

        {/* 34. 正方体涂色切块 */}
        {(topic.animationType === 'cube-coloring' || topic.animationType === 'cube-coloring-cutting') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <g transform="translate(80, 50)">
              {/* 顶角红色块 */}
              <g transform="translate(-24, -18)">
                <polygon points="0,-7 8,-11 0,-15 -8,-11" fill="#f87171" stroke="#dc2626" strokeWidth="0.8" />
                <polygon points="-8,-11 0,-7 0,3 -8,-1" fill="#ef4444" stroke="#dc2626" strokeWidth="0.8" />
                <polygon points="0,-7 8,-11 8,-1 0,3" fill="#b91c1c" stroke="#dc2626" strokeWidth="0.8" />
              </g>
              {/* 棱上蓝色块 */}
              <g transform="translate(24, -18)">
                <polygon points="0,-7 8,-11 0,-15 -8,-11" fill="#60a5fa" stroke="#2563eb" strokeWidth="0.8" />
                <polygon points="-8,-11 0,-7 0,3 -8,-1" fill="#3b82f6" stroke="#2563eb" strokeWidth="0.8" />
                <polygon points="0,-7 8,-11 8,-1 0,3" fill="#1d4ed8" stroke="#2563eb" strokeWidth="0.8" />
              </g>
              {/* 面心黄色块 */}
              <g transform="translate(-24, 13)">
                <polygon points="0,-7 8,-11 0,-15 -8,-11" fill="#fde047" stroke="#ca8a04" strokeWidth="0.8" />
                <polygon points="-8,-11 0,-7 0,3 -8,-1" fill="#eab308" stroke="#ca8a04" strokeWidth="0.8" />
                <polygon points="0,-7 8,-11 8,-1 0,3" fill="#a16207" stroke="#ca8a04" strokeWidth="0.8" />
              </g>
              {/* 内部绿色核心 */}
              <g transform="translate(24, 13)">
                <polygon points="0,-7 8,-11 0,-15 -8,-11" fill="#86efac" stroke="#16a34a" strokeWidth="0.8" />
                <polygon points="-8,-11 0,-7 0,3 -8,-1" fill="#22c55e" stroke="#16a34a" strokeWidth="0.8" />
                <polygon points="0,-7 8,-11 8,-1 0,3" fill="#15803d" stroke="#16a34a" strokeWidth="0.8" />
              </g>
              {/* 爆炸拉伸虚线 */}
              <line x1="-12" y1="-9" x2="12" y2="9" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="12" y1="-9" x2="-12" y2="9" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
            </g>
            <text x="80" y="17" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">顶8 · 棱12 · 面6 · 核立方</text>
            <text x="80" y="88" textAnchor="middle" fontSize="7.5" fill="#475569" fontWeight="700">3D爆炸透视涂色切块</text>
          </svg>
        )}

        {/* 35. 抽屉原理（鸽巢原理） */}
        {topic.animationType === 'pigeonhole-principle' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 3 个笼子 */}
            <g transform="translate(20, 30)">
              {/* 笼子 1 (1只) */}
              <rect x="0" y="0" width="36" height="36" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="18" y="24" textAnchor="middle" fontSize="16">🕊️</text>
              {/* 笼子 2 (2只，高亮) */}
              <rect x="42" y="0" width="36" height="36" rx="4" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.8" />
              <text x="13" y="24" textAnchor="middle" fontSize="13">🕊️</text>
              <text x="27" y="24" textAnchor="middle" fontSize="13">🕊️</text>
              <polygon points="60,2 62,6 66,3 64,8 60,6 56,8 54,3 58,6" fill="#f59e0b" />
              {/* 笼子 3 (1只) */}
              <rect x="84" y="0" width="36" height="36" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="102" y="24" textAnchor="middle" fontSize="16">🕊️</text>
            </g>
            <text x="80" y="18" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">4鸽3笼 · 必有笼≥2只</text>
            <text x="80" y="88" textAnchor="middle" fontSize="7.5" fill="#dc2626" fontWeight="700">最不利原则 · 倒霉蛋+1</text>
          </svg>
        )}

        {/* 36. 等差数列与高斯求和 */}
        {(topic.animationType === 'arithmetic-progression' || topic.animationType === 'arithmetic-progression-gauss') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 倒扣拼合阶梯大矩形 */}
            <g transform="translate(42, 24)">
              {/* 第1行: 蓝1 红4 */}
              <rect x="0" y="0" width="15" height="11" rx="1.5" fill="#3b82f6" />
              <rect x="15" y="0" width="60" height="11" rx="1.5" fill="#f87171" />
              {/* 第2行: 蓝2 红3 */}
              <rect x="0" y="13" width="30" height="11" rx="1.5" fill="#3b82f6" />
              <rect x="30" y="13" width="45" height="11" rx="1.5" fill="#f87171" />
              {/* 第3行: 蓝3 红2 */}
              <rect x="0" y="26" width="45" height="11" rx="1.5" fill="#3b82f6" />
              <rect x="45" y="26" width="30" height="11" rx="1.5" fill="#f87171" />
              {/* 第4行: 蓝4 红1 */}
              <rect x="0" y="39" width="60" height="11" rx="1.5" fill="#3b82f6" />
              <rect x="60" y="39" width="15" height="11" rx="1.5" fill="#f87171" />
            </g>
            <text x="80" y="17" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">倒序相加 · 阶梯拼图</text>
            <text x="80" y="90" textAnchor="middle" fontSize="7.5" fill="#15803d" fontWeight="700">和 = (首项 + 末项) × 项数 ÷ 2</text>
          </svg>
        )}

        {/* 37. 巧求不规则图形周长：平移法 */}
        {(topic.animationType === 'irregular-perimeter' || topic.animationType === 'irregular-perimeter-translation') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 大长方形参考虚线 */}
            <rect x="25" y="24" width="110" height="52" fill="none" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="3 3" />
            {/* 凹字形多边形实体 */}
            <polygon points="25,24 60,24 60,45 100,45 100,24 135,24 135,76 25,76" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.5" />
            {/* 凹陷两条红线标注 */}
            <line x1="60" y1="24" x2="60" y2="45" stroke="#dc2626" strokeWidth="2.5" />
            <line x1="100" y1="24" x2="100" y2="45" stroke="#dc2626" strokeWidth="2.5" />
            {/* 向上平移推平虚线 */}
            <line x1="60" y1="24" x2="100" y2="24" stroke="#10b981" strokeWidth="2" strokeDasharray="2 2" />
            <path d="M 80 40 L 80 28 M 77 31 L 80 27 L 83 31" stroke="#10b981" strokeWidth="1.2" fill="none" />
            <text x="80" y="18" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">平移推平 · 凹多两边</text>
            <text x="80" y="90" textAnchor="middle" fontSize="7.5" fill="#dc2626" fontWeight="700">周长 = 大长方形 + 凹深×2</text>
          </svg>
        )}

        {/* 38. 乘法分配律与面积拼图 */}
        {(topic.animationType === 'distributive-law' || topic.animationType === 'distributive-law-area') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 蓝色块 a×c */}
            <rect x="25" y="26" width="60" height="48" rx="2" fill="#93c5fd" stroke="#2563eb" strokeWidth="1.5" />
            <text x="55" y="54" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1e3a8a">a × c</text>
            {/* 黄色块 b×c */}
            <rect x="88" y="26" width="45" height="48" rx="2" fill="#fde047" stroke="#ca8a04" strokeWidth="1.5" />
            <text x="110" y="54" textAnchor="middle" fontSize="10" fontWeight="800" fill="#713f12">b × c</text>
            {/* 公共高 c 标注 */}
            <line x1="20" y1="26" x2="20" y2="74" stroke="#2563eb" strokeWidth="1.5" />
            <text x="15" y="53" textAnchor="middle" fontSize="8" fontWeight="800" fill="#2563eb">c</text>
            <text x="80" y="18" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">面积拼图 · 必须乘两次</text>
            <text x="80" y="90" textAnchor="middle" fontSize="7.5" fill="#15803d" fontWeight="700">(a + b) × c = ac + bc</text>
          </svg>
        )}

        {/* 39. 消元法与等量代换 */}
        {(topic.animationType === 'substitution-elimination' || topic.animationType === 'substitution-elimination-method') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 上篮 */}
            <rect x="25" y="24" width="110" height="22" rx="4" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.2" />
            <text x="35" y="39" fontSize="13">🍉</text>
            <text x="50" y="39" fontSize="13">🍉</text>
            <text x="70" y="39" fontSize="13" opacity="0.3">🍇</text>
            <line x1="68" y1="34" x2="84" y2="34" stroke="#dc2626" strokeWidth="1.5" />
            <text x="110" y="39" textAnchor="middle" fontSize="9" fontWeight="800" fill="#1e3a8a">54元</text>
            {/* 下篮 */}
            <rect x="25" y="52" width="110" height="22" rx="4" fill="#ffffff" stroke="#10b981" strokeWidth="1.2" />
            <text x="35" y="67" fontSize="13">🍉</text>
            <text x="70" y="67" fontSize="13" opacity="0.3">🍇</text>
            <line x1="68" y1="62" x2="84" y2="62" stroke="#dc2626" strokeWidth="1.5" />
            <text x="110" y="67" textAnchor="middle" fontSize="9" fontWeight="800" fill="#065f46">26元</text>
            <text x="80" y="17" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">等量消元 · 抓差额</text>
            <text x="80" y="90" textAnchor="middle" fontSize="7.5" fill="#dc2626" fontWeight="700">消去相同项 · 差额归单物</text>
          </svg>
        )}

        {/* 40. 溶液浓度问题与十字交叉法 */}
        {(topic.animationType === 'ratio-concentration' || topic.animationType === 'ratio-concentration-problem') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 烧杯外框 */}
            <path d="M 32 28 L 32 72 Q 32 78 38 78 L 72 78 Q 78 78 78 72 L 78 28" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
            {/* 烧杯刻度线 */}
            <line x1="32" y1="42" x2="40" y2="42" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="32" y1="56" x2="44" y2="56" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="32" y1="68" x2="40" y2="68" stroke="#94a3b8" strokeWidth="1.2" />
            {/* 溶液液面 */}
            <path d="M 33 46 L 77 46 L 77 72 Q 77 77 72 77 L 38 77 Q 33 77 33 72 Z" fill="#fed7aa" opacity="0.8" />
            {/* 溶质糖颗粒 */}
            <circle cx="45" cy="58" r="2.5" fill="#ea580c" />
            <circle cx="55" cy="66" r="2.5" fill="#ea580c" />
            <circle cx="65" cy="56" r="2.5" fill="#ea580c" />
            <circle cx="50" cy="70" r="2.5" fill="#ea580c" />
            {/* 滴管/加水箭头 */}
            <path d="M 55 18 L 55 36 M 50 31 L 55 36 L 60 31" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            {/* 右侧十字交叉杠杆示意 */}
            <rect x="94" y="32" width="56" height="42" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <line x1="100" y1="40" x2="144" y2="66" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="100" y1="66" x2="144" y2="40" stroke="#94a3b8" strokeWidth="1.5" />
            <circle cx="122" cy="53" r="7" fill="#059669" />
            <text x="122" y="56" textAnchor="middle" fontSize="6.5" fill="#ffffff" fontWeight="800">%</text>
            <text x="80" y="16" textAnchor="middle" fontSize="8.5" fill="#0369a1" fontWeight="800">溶液浓度 · 抓不变量</text>
            <text x="80" y="90" textAnchor="middle" fontSize="7.5" fill="#d97706" fontWeight="700">稀释抓溶质 · 十字交叉平杠杆</text>
          </svg>
        )}

        {/* 41. 钟表问题：时针分针的追及与夹角 */}
        {(topic.animationType === 'clock-angle-pursuit' || topic.animationType === 'clock-angle-problem' || topic.animationType === 'clock-hands-pursuit') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 钟表外圈 */}
            <circle cx="56" cy="52" r="30" fill="#ffffff" stroke="#334155" strokeWidth="2" />
            {/* 刻度点 */}
            <line x1="56" y1="24" x2="56" y2="28" stroke="#1e293b" strokeWidth="1.5" />
            <line x1="84" y1="52" x2="80" y2="52" stroke="#1e293b" strokeWidth="1.5" />
            <line x1="56" y1="80" x2="56" y2="76" stroke="#1e293b" strokeWidth="1.5" />
            <line x1="28" y1="52" x2="32" y2="52" stroke="#1e293b" strokeWidth="1.5" />
            {/* 夹角扇形 */}
            <path d="M 56 52 L 72 52 A 16 16 0 0 0 71 44 Z" fill="rgba(239,68,68,0.25)" />
            {/* 时针 (3点多) */}
            <line x1="56" y1="52" x2="73" y2="54" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" />
            {/* 分针 (追赶到接近重合) */}
            <line x1="56" y1="52" x2="72" y2="43" stroke="#2563eb" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="56" cy="52" r="2.5" fill="#0f172a" />
            {/* 右侧追及公式示意卡片 */}
            <rect x="94" y="28" width="56" height="48" rx="4" fill="#f0fdf4" stroke="#86efac" strokeWidth="1" />
            <text x="122" y="42" textAnchor="middle" fontSize="7.5" fill="#166534" fontWeight="800">速度差</text>
            <text x="122" y="55" textAnchor="middle" fontSize="9" fill="#dc2626" fontWeight="800">5.5°/分</text>
            <text x="122" y="67" textAnchor="middle" fontSize="6.5" fill="#047857" fontWeight="700">11/12 格/分</text>
            <text x="80" y="16" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">时钟追及 · 环形赛道</text>
            <text x="80" y="92" textAnchor="middle" fontSize="7.5" fill="#059669" fontWeight="700">时间 = 差距角度 ÷ 5.5°</text>
          </svg>
        )}

        {/* 42. 梯形蝴蝶模型与沙漏模型 */}
        {(topic.animationType === 'butterfly-model' || topic.animationType === 'butterfly-model-geometry' || topic.animationType === 'trapezoid-butterfly-model') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 左翅膀 */}
            <polygon points="50,30 30,75 80,48" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.2" />
            {/* 右翅膀 */}
            <polygon points="110,30 130,75 80,48" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.2" />
            {/* 上三角 S1 */}
            <polygon points="50,30 110,30 80,48" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.2" />
            {/* 下三角 S2 */}
            <polygon points="30,75 130,75 80,48" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1.2" />
            {/* 梯形外框线 */}
            <polygon points="50,30 110,30 130,75 30,75" fill="none" stroke="#1e293b" strokeWidth="1.8" />
            {/* 对角线交叉 */}
            <line x1="50" y1="30" x2="130" y2="75" stroke="#475569" strokeWidth="1.2" />
            <line x1="110" y1="30" x2="30" y2="75" stroke="#475569" strokeWidth="1.2" />
            {/* 翅膀面积等号 */}
            <text x="50" y="56" fontSize="7.5" fontWeight="800" fill="#c2410c">S₃</text>
            <text x="105" y="56" fontSize="7.5" fontWeight="800" fill="#c2410c">S₄</text>
            <text x="80" y="40" fontSize="7" fontWeight="800" fill="#a16207" textAnchor="middle">S₁</text>
            <text x="80" y="68" fontSize="7" fontWeight="800" fill="#15803d" textAnchor="middle">S₂</text>
            <text x="80" y="16" textAnchor="middle" fontSize="8.5" fill="#ea580c" fontWeight="800">蝴蝶模型 · 双翅等积</text>
            <text x="80" y="90" textAnchor="middle" fontSize="7.5" fill="#2563eb" fontWeight="700">S₃ = S₄ · S₁ × S₂ = S₃ × S₄</text>
          </svg>
        )}

        {/* 43. 数线段与握手模型 */}
        {(topic.animationType === 'counting-segments-handshakes' || topic.animationType === 'handshake-counting-model' || topic.animationType === 'counting-segments') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 主横线 */}
            <line x1="25" y1="62" x2="135" y2="62" stroke="#64748b" strokeWidth="2" />
            {/* 彩色拱形弧 */}
            <path d="M 32 62 Q 54 28 76 62" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
            <path d="M 54 62 Q 76 34 98 62" fill="none" stroke="#10b981" strokeWidth="1.5" />
            <path d="M 76 62 Q 98 38 120 62" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
            <path d="M 32 62 Q 76 14 120 62" fill="none" stroke="#dc2626" strokeWidth="1.8" />
            {/* 4个点 */}
            {[32, 54, 76, 98, 120].map((x, i) => (
              <g key={i}>
                <circle cx={x} cy="62" r="3.5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.2" />
                <text x={x} y="74" fontSize="7" fontWeight="800" fill="#334155" textAnchor="middle">
                  {String.fromCharCode(65 + i)}
                </text>
              </g>
            ))}
            <text x="80" y="16" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">数线段 · 握手模型</text>
            <text x="80" y="90" textAnchor="middle" fontSize="7.5" fill="#059669" fontWeight="700">去重除以 2 · n(n-1) ÷ 2</text>
          </svg>
        )}

        {/* 44. 分数巧算之裂项相消法 */}
        {(topic.animationType === 'fraction-telescoping-sum' || topic.animationType === 'telescoping-fractions' || topic.animationType === 'fraction-telescoping') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 骨牌卡片 */}
            <rect x="24" y="32" width="26" height="36" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.2" />
            <text x="37" y="47" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#1e40af">1/1</text>
            <text x="37" y="60" textAnchor="middle" fontSize="7" fontWeight="700" fill="#15803d">首项</text>

            <rect x="54" y="32" width="24" height="36" rx="4" fill="#fee2e2" stroke="#dc2626" strokeWidth="1" strokeDasharray="2 2" />
            <text x="66" y="52" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#dc2626" textDecoration="line-through">-1/2</text>

            <rect x="82" y="32" width="24" height="36" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="1" strokeDasharray="2 2" />
            <text x="94" y="52" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#16a34a" textDecoration="line-through">+1/2</text>

            <rect x="110" y="32" width="26" height="36" rx="4" fill="#fee2e2" stroke="#ef4444" strokeWidth="1.2" />
            <text x="123" y="47" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#991b1b">-1/n</text>
            <text x="123" y="60" textAnchor="middle" fontSize="7" fontWeight="700" fill="#dc2626">末项</text>

            {/* 对消跨弧 */}
            <path d="M 66 32 Q 80 18 94 32" fill="none" stroke="#dc2626" strokeWidth="1.5" />
            <text x="80" y="24" textAnchor="middle" fontSize="7" fontWeight="800" fill="#dc2626">对消</text>

            <text x="80" y="16" textAnchor="middle" fontSize="8.5" fill="#2563eb" fontWeight="800">裂项相消 · 骨牌对消</text>
            <text x="80" y="88" textAnchor="middle" fontSize="7.5" fill="#15803d" fontWeight="700">首项 - 末项 · 1/(n·(n+1)) = 1/n - 1/(n+1)</text>
          </svg>
        )}

        {/* 45. 鸟头模型与共角定理 */}
        {(topic.animationType === 'bird-head-model' || topic.animationType === 'bird-head-model-geometry' || topic.animationType === 'shared-angle-model') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 下部四边形 DBCE */}
            <polygon points="58,54 35,76 135,76 95,54" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.2" />
            {/* 上部鸟头小三角 ADE */}
            <polygon points="70,26 58,54 95,54" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.5" />
            {/* 大外边框 ABC */}
            <polygon points="70,26 35,76 135,76" fill="none" stroke="#1e293b" strokeWidth="1.8" />
            {/* 顶点 A 标红 */}
            <circle cx="70" cy="26" r="2.5" fill="#dc2626" />
            <text x="70" y="21" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#dc2626">A (共角)</text>
            <text x="74" y="47" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#c2410c">鸟头</text>
            <text x="85" y="69" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#0369a1">四边形</text>
            <text x="80" y="15" textAnchor="middle" fontSize="8.5" fill="#ea580c" fontWeight="800">鸟头模型 · 共角定理</text>
            <text x="80" y="90" textAnchor="middle" fontSize="7.5" fill="#2563eb" fontWeight="700">S小 ÷ S大 = (AD/AB) × (AE/AC)</text>
          </svg>
        )}

        {/* 46. 方阵问题：实心与空心圈层 */}
        {(topic.animationType === 'square-formation' || topic.animationType === 'square-formation-problem' || topic.animationType === 'matrix-square-formation') && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 4x4 方阵点阵展示 */}
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const x = 62 + c * 12;
                const y = 30 + r * 12;
                const isCorner = (r === 0 || r === 3) && (c === 0 || c === 3);
                const isOuter = r === 0 || r === 3 || c === 0 || c === 3;
                return (
                  <circle
                    key={`${r}-${c}`}
                    cx={x}
                    cy={y}
                    r={isCorner ? 3.5 : isOuter ? 2.8 : 2}
                    fill={isCorner ? '#dc2626' : isOuter ? '#2563eb' : '#cbd5e1'}
                  />
                );
              })
            )}
            <text x="80" y="18" textAnchor="middle" fontSize="8.5" fill="#1e3a8a" fontWeight="800">方阵问题 · 圈层密码</text>
            <text x="80" y="88" textAnchor="middle" fontSize="7.5" fill="#dc2626" fontWeight="700">最外层 4(n-1) · 圈差恒为 8</text>
          </svg>
        )}

        {['prime-factorization-lcm-gcd', 'prime-factorization-short-division', 'prime-factorization'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 短除法阶梯微缩示意 */}
            <rect x="22" y="8" width="116" height="84" rx="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
            {/* L型底衬高亮 */}
            <path d="M 36 18 L 36 82 L 126 82" fill="none" stroke="#fed7aa" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
            {/* 左侧GCD高亮竖条 */}
            <line x1="36" y1="20" x2="36" y2="68" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" opacity="0.8" />

            {/* 短除法阶梯竖横线 */}
            <path d="M 44 26 L 44 32 L 122 32" fill="none" stroke="#64748b" strokeWidth="1.5" />
            <path d="M 44 44 L 44 50 L 122 50" fill="none" stroke="#64748b" strokeWidth="1.5" />
            <path d="M 44 62 L 44 68 L 122 68" fill="none" stroke="#64748b" strokeWidth="1.5" />

            {/* 数字排列 */}
            {/* Step 1 */}
            <text x="36" y="29" textAnchor="middle" fontSize="10" fill="#2563eb" fontWeight="800">2</text>
            <text x="68" y="29" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="600">24</text>
            <text x="100" y="29" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="600">36</text>
            {/* Step 2 */}
            <text x="36" y="47" textAnchor="middle" fontSize="10" fill="#2563eb" fontWeight="800">2</text>
            <text x="68" y="47" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="600">12</text>
            <text x="100" y="47" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="600">18</text>
            {/* Step 3 */}
            <text x="36" y="65" textAnchor="middle" fontSize="10" fill="#2563eb" fontWeight="800">3</text>
            <text x="68" y="65" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="600">6</text>
            <text x="100" y="65" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="600">9</text>
            {/* Bottom quotients */}
            <text x="68" y="80" textAnchor="middle" fontSize="10" fill="#ea580c" fontWeight="800">2</text>
            <text x="100" y="80" textAnchor="middle" fontSize="10" fill="#ea580c" fontWeight="800">3</text>

            {/* 标签提示 */}
            <text x="25" y="16" fontSize="7" fill="#2563eb" fontWeight="700">左侧 GCD=12</text>
            <text x="132" y="86" textAnchor="end" fontSize="7" fill="#ea580c" fontWeight="700">大 L 乘积 LCM=72</text>
          </svg>
        )}

        {['divisibility-rules-math', 'divisibility-rules', 'divisibility-criterion'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 数的整除特征微缩示意 */}
            <rect x="18" y="10" width="124" height="80" rx="8" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />

            {/* 顶部标题 */}
            <text x="80" y="24" textAnchor="middle" fontSize="9" fill="#0369a1" fontWeight="800">数的整除特征 · 位值密码</text>

            {/* 中间公式与拆解示意 */}
            <rect x="28" y="32" width="46" height="26" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.2" />
            <text x="51" y="44" textAnchor="middle" fontSize="7.5" fill="#15803d" fontWeight="700">99...9 部分</text>
            <text x="51" y="54" textAnchor="middle" fontSize="8" fill="#166534" fontWeight="800">必定整除 ✓</text>

            <text x="80" y="48" textAnchor="middle" fontSize="12" fill="#94a3b8" fontWeight="800">+</text>

            <rect x="86" y="32" width="46" height="26" rx="4" fill="#ffedd5" stroke="#ea580c" strokeWidth="1.2" />
            <text x="109" y="44" textAnchor="middle" fontSize="7.5" fill="#c2410c" fontWeight="700">各位数字之和</text>
            <text x="109" y="54" textAnchor="middle" fontSize="8" fill="#9a3412" fontWeight="800">一锤定音 ✨</text>

            {/* 底部小字标签 */}
            <text x="80" y="74" textAnchor="middle" fontSize="7" fill="#64748b" fontWeight="600">3/9 看数字和 · 11 看奇偶位差</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#2563eb" fontWeight="700">2/5看末位 · 4/25看末两位</text>
          </svg>
        )}

        {['swallowtail-model', 'swallowtail-model-geometry', 'swallowtail-theorem'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 燕尾模型微缩示意 */}
            <polygon points="80,12 25,82 135,82" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
            {/* 左翼 S1 */}
            <polygon points="80,12 25,82 72,55" fill="#38bdf8" fillOpacity="0.5" stroke="#0284c7" strokeWidth="1.2" />
            {/* 右翼 S2 */}
            <polygon points="80,12 135,82 72,55" fill="#f472b6" fillOpacity="0.5" stroke="#db2777" strokeWidth="1.2" />
            {/* 贯穿线 AD */}
            <line x1="80" y1="12" x2="68" y2="82" stroke="#0f172a" strokeWidth="1.2" strokeDasharray="2 2" />
            {/* O 点 */}
            <circle cx="72" cy="55" r="2.5" fill="#e11d48" />
            {/* 两翼标签 */}
            <text x="50" y="44" fontSize="7.5" fill="#0284c7" fontWeight="800">S₁</text>
            <text x="100" y="44" fontSize="7.5" fill="#db2777" fontWeight="800">S₂</text>
            {/* 底部分段 */}
            <text x="46" y="93" fontSize="6.5" fill="#0284c7" fontWeight="700">BD</text>
            <text x="100" y="93" fontSize="6.5" fill="#db2777" fontWeight="700">CD</text>
            <text x="80" y="24" textAnchor="middle" fontSize="7.5" fill="#1e293b" fontWeight="800">S₁ : S₂ = BD : CD</text>
          </svg>
        )}

        {['profit-loss-discount', 'profit-and-loss', 'economic-profit-problem'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 经济利润与打折微缩示意 */}
            <rect x="18" y="10" width="124" height="80" rx="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
            <text x="80" y="22" textAnchor="middle" fontSize="8.5" fill="#15803d" fontWeight="800">经济利润 · 打折陷阱</text>

            {/* 进价 ➔ 标价 ➔ 售价 流水线 */}
            <rect x="25" y="30" width="30" height="20" rx="3" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1" />
            <text x="40" y="43" textAnchor="middle" fontSize="7" fill="#1d4ed8" fontWeight="700">进价</text>

            <text x="61" y="43" textAnchor="middle" fontSize="9" fill="#94a3b8" fontWeight="700">➔</text>

            <rect x="68" y="30" width="30" height="20" rx="3" fill="#faf5ff" stroke="#a855f7" strokeWidth="1" />
            <text x="83" y="43" textAnchor="middle" fontSize="7" fill="#6b21a8" fontWeight="700">标价</text>

            <text x="104" y="43" textAnchor="middle" fontSize="9" fill="#94a3b8" fontWeight="700">➔</text>

            <rect x="110" y="30" width="30" height="20" rx="3" fill="#fff7ed" stroke="#ea580c" strokeWidth="1" />
            <text x="125" y="43" textAnchor="middle" fontSize="7" fill="#c2410c" fontWeight="700">售价</text>

            {/* 陷阱与公式警示 */}
            <rect x="25" y="58" width="110" height="24" rx="4" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1" />
            <text x="80" y="69" textAnchor="middle" fontSize="6.8" fill="#991b1b" fontWeight="800">先涨20%再降20% = 96% (亏4%)</text>
            <text x="80" y="78" textAnchor="middle" fontSize="6.5" fill="#475569" fontWeight="600">利润率基准单位“1”恒为成本进价</text>
          </svg>
        )}

        {['repeated-meeting-motion', 'repeated-meeting', 'turnback-motion'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 多次相遇与折返模型微缩示意 */}
            <rect x="18" y="10" width="124" height="80" rx="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
            <text x="80" y="24" textAnchor="middle" fontSize="8" fill="#1d4ed8" fontWeight="800">多次相遇 · 折返模型</text>

            {/* 跑道线段 */}
            <line x1="30" y1="38" x2="130" y2="38" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
            <circle cx="30" cy="38" r="3" fill="#2563eb" />
            <text x="30" y="32" textAnchor="middle" fontSize="6" fill="#2563eb" fontWeight="800">A</text>
            <circle cx="130" cy="38" r="3" fill="#ea580c" />
            <text x="130" y="32" textAnchor="middle" fontSize="6" fill="#ea580c" fontWeight="800">B</text>

            {/* 第1次相遇点 */}
            <circle cx="70" cy="38" r="3.5" fill="#dc2626" />
            <text x="70" y="49" textAnchor="middle" fontSize="6" fill="#dc2626" fontWeight="700">第1次(1S)</text>

            {/* 核心公式标签 */}
            <rect x="25" y="56" width="110" height="26" rx="4" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <text x="80" y="67" textAnchor="middle" fontSize="7" fill="#1e40af" fontWeight="800">第 n 次相遇合走 (2n - 1)S</text>
            <text x="80" y="77" textAnchor="middle" fontSize="6.5" fill="#2563eb" fontWeight="700">第2次合走 3S · 各自路程×3</text>
          </svg>
        )}

        {['addition-multiplication-principles', 'addition-multiplication-principle', 'combinatorics-principles'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 加法与乘法原理微缩示意 */}
            <rect x="18" y="10" width="124" height="80" rx="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
            <text x="80" y="24" textAnchor="middle" fontSize="8" fill="#7e22ce" fontWeight="800">排列组合 · 加乘两大基石</text>

            {/* 分类加法 (左) */}
            <rect x="24" y="32" width="52" height="34" rx="4" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1" />
            <text x="50" y="44" textAnchor="middle" fontSize="7" fill="#1e40af" fontWeight="800">分类加法 ➕</text>
            <text x="50" y="53" textAnchor="middle" fontSize="6" fill="#2563eb">独立成事</text>
            <text x="50" y="61" textAnchor="middle" fontSize="6" fill="#64748b">m₁ + m₂ + ...</text>

            {/* 分步乘法 (右) */}
            <rect x="84" y="32" width="52" height="34" rx="4" fill="#f0fdf4" stroke="#22c55e" strokeWidth="1" />
            <text x="110" y="44" textAnchor="middle" fontSize="7" fill="#15803d" fontWeight="800">分步乘法 ✖️</text>
            <text x="110" y="53" textAnchor="middle" fontSize="6" fill="#16a34a">链条相接</text>
            <text x="110" y="61" textAnchor="middle" fontSize="6" fill="#64748b">m₁ × m₂ × ...</text>

            {/* 口诀标语 */}
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fill="#475569" fontWeight="700">分类互斥用加法 · 分步连环用乘法</text>
          </svg>
        )}

        {['half-model-geometry', 'half-model', 'equal-area-transformation'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 一半模型微缩封面 */}
            <text x="80" y="22" textAnchor="middle" fontSize="8" fill="#2563eb" fontWeight="800">几何核心 · 一半模型</text>

            {/* 长方形外框 */}
            <rect x="25" y="30" width="110" height="48" fill="#f8fafc" stroke="#64748b" strokeWidth="1.2" rx="2" />

            {/* 核心三角形 (正好占一半) */}
            <polygon points="25,78 135,78 95,30" fill="#93c5fd" stroke="#2563eb" strokeWidth="1.5" />

            {/* 左右空白三角形 */}
            <polygon points="25,78 25,30 95,30" fill="#fef08a" opacity="0.6" stroke="#ca8a04" strokeWidth="1" strokeDasharray="2,2" />
            <polygon points="135,78 135,30 95,30" fill="#fef08a" opacity="0.6" stroke="#ca8a04" strokeWidth="1" strokeDasharray="2,2" />

            {/* 顶点 P */}
            <circle cx="95" cy="30" r="3.5" fill="#ef4444" />

            <text x="80" y="62" textAnchor="middle" fontSize="8" fill="#1e3a8a" fontWeight="800">S = 50%</text>
            <text x="80" y="90" textAnchor="middle" fontSize="6.5" fill="#475569" fontWeight="700">等底等高 · 顶点对边滑动面积恒定</text>
          </svg>
        )}

        {['mistake-correction-arithmetic', 'mistake-correction', 'careless-mistake-arithmetic'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 错中求解微缩封面 */}
            <text x="80" y="22" textAnchor="middle" fontSize="8" fill="#0284c7" fontWeight="800">错中求解 · 算式还原侦探</text>

            {/* 错误算式纸条 */}
            <rect x="22" y="30" width="116" height="22" rx="4" fill="#fee2e2" stroke="#ef4444" strokeWidth="1" />
            <text x="80" y="44" textAnchor="middle" fontSize="7.5" fill="#b91c1c" fontWeight="700">36 + 52(看错) = 88 ❌</text>

            {/* 还原箭头 */}
            <path d="M 80 54 L 80 62" stroke="#0ea5e9" strokeWidth="2" markerEnd="url(#arrow)" />

            {/* 正确算式纸条 */}
            <rect x="22" y="63" width="116" height="22" rx="4" fill="#f0fdf4" stroke="#22c55e" strokeWidth="1" />
            <text x="80" y="77" textAnchor="middle" fontSize="7.5" fill="#15803d" fontWeight="800">36 + 25 = 61 (还原) ✔️</text>

            <text x="80" y="94" textAnchor="middle" fontSize="6.5" fill="#64748b" fontWeight="600">多看就减 · 少看就加 · 抓不变量</text>
          </svg>
        )}

        {['proportional-distribution-sharing', 'proportional-sharing', 'continuous-ratio-unification'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 按比例分配微缩封面 */}
            <text x="80" y="22" textAnchor="middle" fontSize="8" fill="#059669" fontWeight="800">按比例分配 · 连比统一桥梁</text>

            {/* 三色彩色比例条 */}
            <rect x="22" y="32" width="30" height="26" rx="3" fill="#3b82f6" />
            <text x="37" y="48" textAnchor="middle" fontSize="7" fill="#ffffff" fontWeight="800">甲 8份</text>

            <rect x="54" y="32" width="46" height="26" rx="3" fill="#f59e0b" />
            <text x="77" y="48" textAnchor="middle" fontSize="7" fill="#ffffff" fontWeight="800">乙 12份 (桥梁)</text>

            <rect x="102" y="32" width="36" height="26" rx="3" fill="#10b981" />
            <text x="120" y="48" textAnchor="middle" fontSize="7" fill="#ffffff" fontWeight="800">丙 15份</text>

            {/* 连比结果 */}
            <rect x="22" y="64" width="116" height="18" rx="4" fill="#ecfdf5" stroke="#10b981" strokeWidth="1" />
            <text x="80" y="76" textAnchor="middle" fontSize="7.5" fill="#047857" fontWeight="800">甲:乙:丙 = 8 : 12 : 15 (共35份)</text>

            <text x="80" y="93" textAnchor="middle" fontSize="6.5" fill="#64748b" fontWeight="600">统一一份量 · 算总份数 · 分配到人</text>
          </svg>
        )}

        {['logic-reasoning-truth-lie', 'logic-truth-lie', 'truth-and-lie-reasoning'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 逻辑推理与真假话微缩封面 */}
            <text x="80" y="22" textAnchor="middle" fontSize="8" fill="#dc2626" fontWeight="800">逻辑推理 · 矛盾法则破案</text>

            {/* 侦探放大镜与对立双方 */}
            <circle cx="80" cy="52" r="22" fill="#fef2f2" stroke="#ef4444" strokeWidth="1.5" />
            <line x1="95" y1="67" x2="110" y2="82" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />

            {/* 矛盾两人对话 */}
            <rect x="20" y="36" width="36" height="20" rx="3" fill="#fee2e2" stroke="#ef4444" strokeWidth="1" />
            <text x="38" y="49" textAnchor="middle" fontSize="6.5" fill="#991b1b" fontWeight="700">乙: 是丁</text>

            <text x="80" y="48" textAnchor="middle" fontSize="11" fill="#dc2626" fontWeight="900">⚡</text>
            <text x="80" y="60" textAnchor="middle" fontSize="6.5" fill="#b91c1c" fontWeight="800">互为对立</text>

            <rect x="104" y="36" width="36" height="20" rx="3" fill="#f0fdf4" stroke="#22c55e" strokeWidth="1" />
            <text x="122" y="49" textAnchor="middle" fontSize="6.5" fill="#15803d" fontWeight="700">丁: 不是我</text>

            <text x="80" y="93" textAnchor="middle" fontSize="6.5" fill="#475569" fontWeight="700">对立必有一真一假 · 假设法逐一排查</text>
          </svg>
        )}

        {['vertical-cryptarithm-math-puzzle', 'vertical-cryptarithm', 'cryptarithm-puzzle'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 竖式数谜微缩封面 */}
            <text x="80" y="22" textAnchor="middle" fontSize="8" fill="#7c3aed" fontWeight="800">竖式数谜 · 虫食算解密</text>

            {/* 竖式黑板卡片 */}
            <rect x="25" y="28" width="110" height="52" rx="4" fill="#0f172a" />

            {/* 被乘数 */}
            <text x="75" y="44" fontSize="9" fill="#94a3b8" fontWeight="800">2</text>
            <rect x="85" y="34" width="12" height="13" rx="2" fill="#22c55e" />
            <text x="91" y="44" textAnchor="middle" fontSize="8" fill="#ffffff" fontWeight="800">3</text>
            <text x="103" y="44" fontSize="9" fill="#94a3b8" fontWeight="800">6</text>

            {/* 乘数 */}
            <text x="60" y="56" fontSize="9" fill="#cbd5e1" fontWeight="800">×</text>
            <rect x="101" y="47" width="12" height="13" rx="2" fill="#3b82f6" />
            <text x="107" y="57" textAnchor="middle" fontSize="8" fill="#ffffff" fontWeight="800">8</text>

            {/* 横线 */}
            <line x1="50" y1="62" x2="115" y2="62" stroke="#64748b" strokeWidth="1" />

            {/* 积 */}
            <text x="65" y="73" fontSize="9" fill="#38bdf8" fontWeight="800">1 8 8 8</text>

            <text x="80" y="92" textAnchor="middle" fontSize="6.5" fill="#475569" fontWeight="700">末位乘法口诀 · 首位极值夹击</text>
          </svg>
        )}

        {['escalator-motion-problem', 'escalator-motion', 'escalator-problem'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 自动扶梯微缩封面 */}
            <text x="80" y="22" textAnchor="middle" fontSize="8" fill="#0284c7" fontWeight="800">自动扶梯 · 隐形流水行船</text>

            {/* 扶梯斜坡 */}
            <line x1="30" y1="76" x2="130" y2="34" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
            <line x1="30" y1="72" x2="130" y2="30" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />

            {/* 台阶锯齿 */}
            <line x1="45" y1="69" x2="52" y2="66" stroke="#0284c7" strokeWidth="3" />
            <line x1="70" y1="59" x2="77" y2="56" stroke="#0284c7" strokeWidth="3" />
            <line x1="95" y1="48" x2="102" y2="45" stroke="#0284c7" strokeWidth="3" />

            {/* 小人 */}
            <circle cx="85" cy="40" r="4" fill="#f59e0b" />
            <line x1="85" y1="44" x2="85" y2="52" stroke="#2563eb" strokeWidth="2" />

            {/* 顺行公式气泡 */}
            <rect x="22" y="78" width="116" height="15" rx="3" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <text x="80" y="89" textAnchor="middle" fontSize="6.5" fill="#1e40af" fontWeight="800">顺行：总级数 = 人走 + 梯送 (40+20=60)</text>
          </svg>
        )}

        {['optimization-pancake-scheduling', 'pancake-optimization', 'pancake-problem'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 烙饼问题微缩封面 */}
            <text x="80" y="22" textAnchor="middle" fontSize="8" fill="#ea580c" fontWeight="800">统筹最优化 · 烙饼问题</text>

            {/* 平底锅 */}
            <rect x="25" y="30" width="110" height="42" rx="8" fill="#1e293b" />

            {/* 两个饼位 */}
            <circle cx="58" cy="51" r="15" fill="#f59e0b" stroke="#d97706" strokeWidth="1.5" />
            <text x="58" y="54" textAnchor="middle" fontSize="7" fill="#ffffff" fontWeight="800">1号反</text>

            <circle cx="98" cy="51" r="15" fill="#f59e0b" stroke="#d97706" strokeWidth="1.5" />
            <text x="98" y="54" textAnchor="middle" fontSize="7" fill="#ffffff" fontWeight="800">2号正</text>

            {/* 轮换标识 */}
            <text x="80" y="87" textAnchor="middle" fontSize="7" fill="#15803d" fontWeight="800">3张饼最优轮换 = 9分钟 ✔️</text>
            <text x="80" y="96" textAnchor="middle" fontSize="6" fill="#64748b">锅底利用率 100% · 绝无闲置</text>
          </svg>
        )}

        {['three-set-venn-diagram', 'three-set-venn', 'three-set-inclusion-exclusion'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 三集合容斥微缩封面 */}
            <text x="80" y="20" textAnchor="middle" fontSize="8" fill="#ec4899" fontWeight="800">三集合容斥 · 三圈韦恩图</text>

            {/* 三圈交错 */}
            <circle cx="80" cy="42" r="18" fill="#ef4444" opacity="0.3" stroke="#ef4444" strokeWidth="1.2" />
            <circle cx="68" cy="58" r="18" fill="#3b82f6" opacity="0.3" stroke="#3b82f6" strokeWidth="1.2" />
            <circle cx="92" cy="58" r="18" fill="#10b981" opacity="0.3" stroke="#10b981" strokeWidth="1.2" />

            {/* 中心核心点 */}
            <circle cx="80" cy="53" r="5" fill="#fde047" stroke="#ca8a04" strokeWidth="1.2" />
            <text x="80" y="55.5" textAnchor="middle" fontSize="5" fontWeight="900" fill="#854d0e">+ABC</text>

            {/* 公式标语 */}
            <text x="80" y="86" textAnchor="middle" fontSize="6.5" fill="#be185d" fontWeight="800">全场 = A+B+C - (两两交) + ABC</text>
            <text x="80" y="95" textAnchor="middle" fontSize="6" fill="#64748b">中心先被加3次 ➔ 扣3次(0) ➔ 补1次</text>
          </svg>
        )}

        {['fast-slow-clock-problem', 'fast-slow-clock'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 快慢钟微缩封面 */}
            <text x="80" y="20" textAnchor="middle" fontSize="8" fill="#2563eb" fontWeight="800">快慢钟 · 走速比对齐</text>
            {/* 左表：标准 */}
            <circle cx="50" cy="50" r="18" fill="#f0fdf4" stroke="#16a34a" strokeWidth="1.2" />
            <line x1="50" y1="50" x2="50" y2="38" stroke="#16a34a" strokeWidth="1.5" />
            <line x1="50" y1="50" x2="60" y2="50" stroke="#166534" strokeWidth="1.5" />
            <text x="50" y="76" textAnchor="middle" fontSize="6.5" fill="#166534" fontWeight="700">标准表 (60分)</text>
            {/* 右表：慢钟 */}
            <circle cx="110" cy="50" r="18" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.2" />
            <line x1="110" y1="50" x2="105" y2="38" stroke="#2563eb" strokeWidth="1.5" />
            <line x1="110" y1="50" x2="118" y2="53" stroke="#1e3a8a" strokeWidth="1.5" />
            <text x="110" y="76" textAnchor="middle" fontSize="6.5" fill="#1e40af" fontWeight="700">慢钟 (55分)</text>
            <text x="80" y="92" textAnchor="middle" fontSize="6.5" fill="#475569" fontWeight="700">走速比 = 60 : 55 ➔ 还原真时间</text>
          </svg>
        )}

        {['pick-theorem-lattice', 'pick-theorem'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 皮克定理微缩封面 */}
            <text x="80" y="20" textAnchor="middle" fontSize="8" fill="#059669" fontWeight="800">皮克定理 · 钉子板面积</text>
            {/* 网格点 */}
            {Array.from({ length: 4 }).map((_, r) => (
              Array.from({ length: 6 }).map((_, c) => (
                <circle key={`${r}-${c}`} cx={35 + c * 18} cy={30 + r * 14} r="1.5" fill="#cbd5e1" />
              ))
            ))}
            {/* 多边形 */}
            <polygon points="53,44 107,30 89,72 53,58" fill="#3b82f6" fillOpacity="0.25" stroke="#2563eb" strokeWidth="1.5" />
            {/* 内部点 (青) */}
            <circle cx="71" cy="44" r="2.5" fill="#06b6d4" />
            <circle cx="71" cy="58" r="2.5" fill="#06b6d4" />
            {/* 边界点 (黄) */}
            <circle cx="53" cy="44" r="2.5" fill="#f59e0b" />
            <circle cx="107" cy="30" r="2.5" fill="#f59e0b" />
            <circle cx="89" cy="72" r="2.5" fill="#f59e0b" />
            <circle cx="53" cy="58" r="2.5" fill="#f59e0b" />
            <text x="80" y="92" textAnchor="middle" fontSize="6.5" fill="#047857" fontWeight="800">S = i (内) + b/2 (边) - 1</text>
          </svg>
        )}

        {['queuing-tian-ji-strategy', 'queuing-strategy', 'tian-ji-horse-racing'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 统筹排队与田忌赛马微缩封面 */}
            <text x="80" y="20" textAnchor="middle" fontSize="8" fill="#0284c7" fontWeight="800">统筹博弈 · 短耗时优先与田忌</text>
            {/* 卡车队列 */}
            <rect x="25" y="32" width="28" height="20" rx="3" fill="#ecfdf5" stroke="#10b981" strokeWidth="1" />
            <text x="39" y="45" textAnchor="middle" fontSize="6.5" fill="#065f46" fontWeight="700">丙 1分</text>
            <text x="59" y="45" textAnchor="middle" fontSize="8" fill="#64748b">→</text>
            <rect x="66" y="32" width="28" height="20" rx="3" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1" />
            <text x="80" y="45" textAnchor="middle" fontSize="6.5" fill="#1e40af" fontWeight="700">乙 4分</text>
            <text x="100" y="45" textAnchor="middle" fontSize="8" fill="#64748b">→</text>
            <rect x="107" y="32" width="28" height="20" rx="3" fill="#fef2f2" stroke="#ef4444" strokeWidth="1" />
            <text x="121" y="45" textAnchor="middle" fontSize="6.5" fill="#991b1b" fontWeight="700">甲 8分</text>
            {/* 口诀标语 */}
            <text x="80" y="74" textAnchor="middle" fontSize="6.5" fill="#0369a1" fontWeight="700">短耗时排前面 · 总等待时间最少</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#d97706" fontWeight="800">田忌赛马：下对上 · 上对中 · 中对下 (2:1)</text>
          </svg>
        )}

        {['modular-congruence-arithmetic', 'modular-congruence', 'chinese-remainder-theorem'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 同余特性微缩封面 */}
            <text x="80" y="20" textAnchor="middle" fontSize="8" fill="#7c3aed" fontWeight="800">同余特性 · 韩信点兵</text>
            {/* 周期跳步轨道 */}
            <line x1="25" y1="46" x2="135" y2="46" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="3,2" />
            <circle cx="45" cy="46" r="6" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.2" />
            <text x="45" y="49" textAnchor="middle" fontSize="6" fontWeight="700" fill="#7c3aed">2</text>
            <path d="M 45 40 Q 67 24 90 40" fill="none" stroke="#7c3aed" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <text x="67" y="26" textAnchor="middle" fontSize="6" fill="#a855f7" fontWeight="800">+21</text>
            <circle cx="90" cy="46" r="8" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
            <text x="90" y="49" textAnchor="middle" fontSize="7" fontWeight="800" fill="#15803d">23</text>
            <text x="90" y="66" textAnchor="middle" fontSize="6" fill="#166534" fontWeight="700">23÷5 余 3 ✔️</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#475569" fontWeight="700">余同取余 · 差同减差 · 和同加和</text>
          </svg>
        )}

        {['kite-quadrilateral-geometry', 'kite-model', 'quadrilateral-diagonal-ratio'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            {/* 风筝模型与共边定理微缩封面 */}
            <text x="80" y="20" textAnchor="middle" fontSize="8" fill="#0891b2" fontWeight="800">风筝模型 · 对顶乘积相等</text>
            {/* 凸四边形与对角线 */}
            <polygon points="80,28 125,50 90,80 35,55" fill="#f8fafc" stroke="#475569" strokeWidth="1.2" />
            <line x1="80" y1="28" x2="90" y2="80" stroke="#0891b2" strokeWidth="1.5" strokeDasharray="2,2" />
            <line x1="35" y1="55" x2="125" y2="50" stroke="#0891b2" strokeWidth="1.5" strokeDasharray="2,2" />
            {/* 四块面积 */}
            <text x="75" y="42" fontSize="6" fill="#2563eb" fontWeight="800">S₁</text>
            <text x="100" y="52" fontSize="6" fill="#d97706" fontWeight="800">S₂</text>
            <text x="90" y="68" fontSize="6" fill="#16a34a" fontWeight="800">S₃</text>
            <text x="55" y="58" fontSize="6" fill="#db2777" fontWeight="800">S₄</text>
            <text x="80" y="93" textAnchor="middle" fontSize="6.5" fill="#0e7490" fontWeight="800">S₁ × S₃ = S₂ × S₄ (对顶乘积守恒)</text>
          </svg>
        )}

        {['grid-shortest-path-counting', 'grid-shortest-path', 'street-grid-counting'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <line x1="45" y1="20" x2="115" y2="20" stroke="#cbd5e1" strokeWidth="1.5" />
            <line x1="45" y1="50" x2="115" y2="50" stroke="#cbd5e1" strokeWidth="1.5" />
            <line x1="45" y1="80" x2="115" y2="80" stroke="#cbd5e1" strokeWidth="1.5" />
            <line x1="45" y1="20" x2="45" y2="80" stroke="#cbd5e1" strokeWidth="1.5" />
            <line x1="80" y1="20" x2="80" y2="80" stroke="#cbd5e1" strokeWidth="1.5" />
            <line x1="115" y1="20" x2="115" y2="80" stroke="#cbd5e1" strokeWidth="1.5" />
            <circle cx="45" cy="80" r="7" fill="#10b981" />
            <text x="45" y="83" textAnchor="middle" fontSize="7" fill="#fff" fontWeight="800">A</text>
            <circle cx="115" cy="20" r="7" fill="#ef4444" />
            <text x="115" y="23" textAnchor="middle" fontSize="7" fill="#fff" fontWeight="800">6</text>
            <circle cx="80" cy="80" r="6" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" />
            <text x="80" y="82.5" textAnchor="middle" fontSize="6.5" fill="#1d4ed8" fontWeight="800">1</text>
            <circle cx="115" cy="80" r="6" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" />
            <text x="115" y="82.5" textAnchor="middle" fontSize="6.5" fill="#1d4ed8" fontWeight="800">1</text>
            <circle cx="45" cy="50" r="6" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" />
            <text x="45" y="52.5" textAnchor="middle" fontSize="6.5" fill="#1d4ed8" fontWeight="800">1</text>
            <circle cx="80" cy="50" r="6.5" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="1" />
            <text x="80" y="52.5" textAnchor="middle" fontSize="7" fill="#1e3a8a" fontWeight="800">2</text>
            <circle cx="115" cy="50" r="6.5" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="1" />
            <text x="115" y="52.5" textAnchor="middle" fontSize="7" fill="#1e3a8a" fontWeight="800">3</text>
            <text x="80" y="94" textAnchor="middle" fontSize="6.5" fill="#2563eb" fontWeight="800">标数法：左 + 下 = 本点走法</text>
          </svg>
        )}

        {['circle-square-yin-yang-area', 'circle-square-area', 'leaf-flower-area'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="50" y="20" width="60" height="60" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
            <path d="M 50 20 A 60 60 0 0 1 110 80 A 60 60 0 0 1 50 20 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.5" />
            <text x="80" y="53" textAnchor="middle" fontSize="8" fill="#0369a1" fontWeight="800">0.57r²</text>
            <text x="80" y="92" textAnchor="middle" fontSize="6.5" fill="#0284c7" fontWeight="800">重叠叶形 = 两扇形 - 正方形</text>
          </svg>
        )}

        {['power-last-digit-periodicity', 'power-last-digit', 'last-digit-period'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <circle cx="80" cy="45" r="28" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="3 3" />
            <circle cx="80" cy="17" r="9" fill="#3b82f6" />
            <text x="80" y="20" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="800">2</text>
            <circle cx="108" cy="45" r="9" fill="#10b981" />
            <text x="108" y="48" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="800">4</text>
            <circle cx="80" cy="73" r="9" fill="#f59e0b" />
            <text x="80" y="76" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="800">8</text>
            <circle cx="52" cy="45" r="9" fill="#ec4899" />
            <text x="52" y="48" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="800">6</text>
            <text x="80" y="48" textAnchor="middle" fontSize="7" fill="#64748b" fontWeight="800">T=4</text>
            <text x="80" y="93" textAnchor="middle" fontSize="6.5" fill="#2563eb" fontWeight="800">2ⁿ 周期律：除以 4 看余数</text>
          </svg>
        )}

        {['defining-new-operations', 'defined-operations', 'new-math-operations'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="35" y="25" width="90" height="46" rx="8" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="1.5" />
            <text x="80" y="43" textAnchor="middle" fontSize="8.5" fill="#6d28d9" fontWeight="800">a ⊕ b = 2a + 3b</text>
            <path d="M 50 15 L 50 25 M 110 15 L 110 25" stroke="#8b5cf6" strokeWidth="2" />
            <text x="80" y="61" textAnchor="middle" fontSize="7.5" fill="#4c1d95" fontWeight="700">对号入座替换零件</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#7c3aed" fontWeight="800">特殊符号也是代数流水线</text>
          </svg>
        )}

        {['water-tank-pipes-problem', 'water-pipe-problem', 'tank-pipes-problem'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="50" y="25" width="60" height="50" rx="3" fill="#f1f5f9" stroke="#334155" strokeWidth="1.5" />
            <rect x="52" y="45" width="56" height="28" fill="#38bdf8" opacity="0.8" />
            <rect x="58" y="10" width="10" height="15" fill="#93c5fd" stroke="#2563eb" strokeWidth="1" />
            <line x1="63" y1="25" x2="63" y2="45" stroke="#60a5fa" strokeWidth="2" strokeDasharray="2 2" />
            <rect x="110" y="60" width="15" height="8" fill="#fca5a5" stroke="#ef4444" strokeWidth="1" />
            <text x="80" y="58" textAnchor="middle" fontSize="7" fill="#0369a1" fontWeight="800">净工效</text>
            <text x="80" y="90" textAnchor="middle" fontSize="6.5" fill="#0284c7" fontWeight="800">进出抵消：1/A - 1/B</text>
          </svg>
        )}

        {['trailing-zeros-factorial', 'trailing-zeros', 'factorial-zeros'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="25" width="110" height="48" rx="8" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="1.5" />
            <text x="80" y="44" textAnchor="middle" fontSize="8.5" fill="#6d28d9" fontWeight="800">100! 末尾有 24 个 0</text>
            <text x="80" y="58" textAnchor="middle" fontSize="7" fill="#4338ca" fontWeight="700">100÷5 + 100÷25 = 20 + 4</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#6d28d9" fontWeight="800">2×5 配对 · 勒让德定理</text>
          </svg>
        )}

        {['radiant-number-array-puzzle', 'radiant-number-array', 'number-array-puzzle'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <polygon points="80,18 40,75 120,75" fill="none" stroke="#cbd5e1" strokeWidth="2" />
            <circle cx="80" cy="18" r="7" fill="#ea580c" />
            <text x="80" y="21" textAnchor="middle" fontSize="7" fill="#fff" fontWeight="800">1</text>
            <circle cx="40" cy="75" r="7" fill="#ea580c" />
            <text x="40" y="78" textAnchor="middle" fontSize="7" fill="#fff" fontWeight="800">2</text>
            <circle cx="120" cy="75" r="7" fill="#ea580c" />
            <text x="120" y="78" textAnchor="middle" fontSize="7" fill="#fff" fontWeight="800">3</text>
            <circle cx="60" cy="46" r="6" fill="#3b82f6" />
            <circle cx="100" cy="46" r="6" fill="#3b82f6" />
            <circle cx="80" cy="75" r="6" fill="#3b82f6" />
            <text x="80" y="92" textAnchor="middle" fontSize="6.5" fill="#ea580c" fontWeight="800">顶点重叠算2次 · 公共数守恒</text>
          </svg>
        )}

        {['map-coloring-combinatorics', 'map-coloring', 'color-regions-puzzle'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="45" y="20" width="35" height="30" fill="#3b82f6" stroke="#1e293b" strokeWidth="1.2" />
            <rect x="80" y="20" width="35" height="30" fill="#10b981" stroke="#1e293b" strokeWidth="1.2" />
            <rect x="45" y="50" width="35" height="30" fill="#8b5cf6" stroke="#1e293b" strokeWidth="1.2" />
            <rect x="80" y="50" width="35" height="30" fill="#f59e0b" stroke="#1e293b" strokeWidth="1.2" />
            <text x="80" y="93" textAnchor="middle" fontSize="6.5" fill="#2563eb" fontWeight="800">相邻不同色 · 限制最多先涂</text>
          </svg>
        )}

        {['cylinder-cutting-surface-area', 'cylinder-cutting', 'cylinder-cross-section'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <ellipse cx="80" cy="25" rx="30" ry="10" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
            <path d="M 50 25 L 50 75 A 30 10 0 0 0 110 75 L 110 25" fill="#f0f9ff" stroke="#0284c7" strokeWidth="1.5" />
            <line x1="50" y1="50" x2="110" y2="50" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="80" y="53" textAnchor="middle" fontSize="7" fill="#dc2626" fontWeight="800">+2个底圆</text>
            <text x="80" y="92" textAnchor="middle" fontSize="6.5" fill="#0284c7" fontWeight="800">横切多两底 · 纵切多两长方</text>
          </svg>
        )}

        {['river-crossing-puzzle', 'river-crossing', 'bridge-and-torch'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="30" y="20" width="100" height="56" rx="8" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
            <text x="80" y="40" textAnchor="middle" fontSize="8" fill="#1e40af" fontWeight="800">提灯过桥最优 17 分钟</text>
            <text x="80" y="56" textAnchor="middle" fontSize="7" fill="#059669" fontWeight="700">捆绑最慢 5分 &amp; 10分 同过</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#2563eb" fontWeight="800">运筹极值 · 狼羊逆向带回</text>
          </svg>
        )}

        {['snail-climbing-well', 'snail-well', 'frog-climbing-well'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <line x1="25" y1="20" x2="60" y2="20" stroke="#10b981" strokeWidth="2" />
            <line x1="100" y1="20" x2="135" y2="20" stroke="#10b981" strokeWidth="2" />
            <rect x="60" y="20" width="40" height="60" fill="#f1f5f9" stroke="#475569" strokeWidth="1.5" />
            <circle cx="80" cy="50" r="8" fill="#f59e0b" stroke="#b45309" strokeWidth="1" />
            <text x="80" y="53" textAnchor="middle" fontSize="9">🐌</text>
            <line x1="60" y1="40" x2="100" y2="40" stroke="#ef4444" strokeWidth="1" strokeDasharray="2 2" />
            <text x="80" y="92" textAnchor="middle" fontSize="6.5" fill="#dc2626" fontWeight="800">临界预留 · 最后一冲直接出井</text>
          </svg>
        )}

        {['cube-hole-drilling-surface-area', 'cube-hole-drilling', 'cube-drilling'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="55" y="30" width="45" height="45" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.2" />
            <polygon points="55,30 75,15 120,15 100,30" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
            <polygon points="100,30 120,15 120,60 100,75" fill="#7dd3fc" stroke="#0284c7" strokeWidth="1.2" />
            <rect x="70" y="45" width="15" height="15" fill="#1e293b" />
            <polygon points="70,45 85,30 100,30 85,45" fill="#fde047" opacity="0.9" />
            <text x="80" y="90" textAnchor="middle" fontSize="6.5" fill="#ca8a04" fontWeight="800">打通隧道 · 表面积不减反增</text>
          </svg>
        )}

        {['divisibility-by-7-11-13', 'divisibility-7-11-13', 'divisibility-rules-1001'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="30" y="25" width="100" height="48" rx="8" fill="#f5f3ff" stroke="#8b5cf6" strokeWidth="1.5" />
            <text x="80" y="42" textAnchor="middle" fontSize="7.5" fill="#6d28d9" fontWeight="800">7 × 11 × 13 = 1001</text>
            <text x="80" y="58" textAnchor="middle" fontSize="7" fill="#4338ca" fontWeight="700">|末三位 - 前面数| 降维判断</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#7c3aed" fontWeight="800">1001 密码 · 一箭三雕</text>
          </svg>
        )}

        {['zhao-shuang-string-figure', 'zhao-shuang', 'pythagorean-puzzle'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="50" y="20" width="60" height="60" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="2 2" />
            <polygon points="50,20 110,20 90,40" fill="#ef4444" opacity="0.8" />
            <polygon points="110,20 110,80 90,60" fill="#3b82f6" opacity="0.8" />
            <polygon points="110,80 50,80 70,60" fill="#10b981" opacity="0.8" />
            <polygon points="50,80 50,20 70,40" fill="#f59e0b" opacity="0.8" />
            <rect x="70" y="40" width="20" height="20" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
            <text x="80" y="93" textAnchor="middle" fontSize="6.5" fill="#dc2626" fontWeight="800">赵爽弦图 · 4三角形+小正方=c²</text>
          </svg>
        )}

        {['tiered-pricing-taxi-fare', 'tiered-pricing', 'taxi-fare-problem'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="35" y="40" width="35" height="30" fill="#93c5fd" stroke="#2563eb" strokeWidth="1" />
            <text x="52" y="58" textAnchor="middle" fontSize="7" fill="#1e40af" fontWeight="800">起步10元</text>
            <rect x="70" y="25" width="55" height="45" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
            <text x="97" y="52" textAnchor="middle" fontSize="7" fill="#854d0e" fontWeight="800">超额2.4元/km</text>
            <text x="80" y="90" textAnchor="middle" fontSize="6.5" fill="#2563eb" fontWeight="800">分段计费 · 进一法拐点</text>
          </svg>
        )}

        {['hourglass-pyramid-geometry', 'hourglass-pyramid', 'hourglass-model'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <polygon points="65,22 95,22 80,48" fill="#93c5fd" stroke="#2563eb" strokeWidth="1.2" />
            <polygon points="50,78 110,78 80,48" fill="#86efac" stroke="#16a34a" strokeWidth="1.2" />
            <polygon points="65,22 50,78 80,48" fill="#fde68a" stroke="#d97706" strokeWidth="1" opacity="0.6" />
            <polygon points="95,22 110,78 80,48" fill="#fde68a" stroke="#d97706" strokeWidth="1" opacity="0.6" />
            <text x="80" y="92" textAnchor="middle" fontSize="6.5" fill="#7c3aed" fontWeight="800">沙漏对顶 · 边长比a:b ➔ 面积比a²:b²</text>
          </svg>
        )}

        {['chinese-remainder-theorem', 'chinese-remainder', 'han-xin-counting'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="22" width="110" height="50" rx="6" fill="#f0f9ff" stroke="#0284c7" strokeWidth="1.5" />
            <text x="80" y="40" textAnchor="middle" fontSize="7" fill="#0369a1" fontWeight="800">三人同行七十稀 · 五树梅花廿一枝</text>
            <text x="80" y="54" textAnchor="middle" fontSize="7" fill="#0369a1" fontWeight="800">七子团圆正半月 · 除百零五便得知</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#0284c7" fontWeight="800">中国剩余定理 · 正交独立基数</text>
          </svg>
        )}

        {['repeating-decimal-to-fraction', 'repeating-decimals', 'decimals-to-fractions'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="30" y="24" width="100" height="46" rx="6" fill="#f8fafc" stroke="#3b82f6" strokeWidth="1.2" />
            <text x="80" y="42" textAnchor="middle" fontSize="7.5" fill="#1e40af" fontWeight="800">10x - x = 9x = 3</text>
            <text x="80" y="56" textAnchor="middle" fontSize="8" fill="#15803d" fontWeight="900">0.3̇ = 3/9 = 1/3</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#2563eb" fontWeight="800">循环小数化分数 · 借位相消灭尾巴</text>
          </svg>
        )}

        {['bash-game-strategy', 'bash-game', 'take-away-stones'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="25" width="110" height="45" rx="6" fill="#fff7ed" stroke="#ea580c" strokeWidth="1.2" />
            <text x="80" y="42" textAnchor="middle" fontSize="7.5" fill="#c2410c" fontWeight="800">控制周期 (m + 1)</text>
            <text x="80" y="56" textAnchor="middle" fontSize="7" fill="#9a3412" fontWeight="700">抢2, 6, 10, 14, 18, 22, 26, 30</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#ea580c" fontWeight="800">巴什博弈 · 安全地标必胜态</text>
          </svg>
        )}

        {['counterfeit-coin-balance', 'counterfeit-coin', 'balance-scale-fake-coin'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <line x1="45" y1="45" x2="115" y2="45" stroke="#475569" strokeWidth="2.5" />
            <polygon points="76,45 84,45 80,75" fill="#64748b" />
            <circle cx="50" cy="55" r="7" fill="#fbbf24" stroke="#d97706" strokeWidth="1" />
            <circle cx="110" cy="55" r="7" fill="#fbbf24" stroke="#d97706" strokeWidth="1" />
            <text x="80" y="90" textAnchor="middle" fontSize="6.5" fill="#059669" fontWeight="800">天平三分法 · 3^k次幂信息极限</text>
          </svg>
        )}

        {['euclidean-algorithm-gcd', 'euclidean-algorithm', 'euclidean-gcd'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="25" width="110" height="48" rx="6" fill="#f0f9ff" stroke="#0284c7" strokeWidth="1.2" />
            <text x="80" y="42" textAnchor="middle" fontSize="7.5" fill="#0369a1" fontWeight="800">gcd(a, b) = gcd(b, a mod b)</text>
            <text x="80" y="56" textAnchor="middle" fontSize="7" fill="#0284c7" fontWeight="700">377 ÷ 319 ... 58 ➔ 29</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#0284c7" fontWeight="800">欧几里得辗转相除 · 铺地砖剪纸</text>
          </svg>
        )}

        {['geometric-progression-sum', 'geometric-progression', 'geometric-series'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="30" y="25" width="45" height="45" fill="#3b82f6" opacity="0.8" />
            <rect x="75" y="25" width="25" height="45" fill="#10b981" opacity="0.8" />
            <rect x="100" y="25" width="15" height="25" fill="#f59e0b" opacity="0.8" />
            <text x="52" y="50" textAnchor="middle" fontSize="8" fill="#ffffff" fontWeight="800">1/2</text>
            <text x="87" y="50" textAnchor="middle" fontSize="7" fill="#ffffff" fontWeight="800">1/4</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#2563eb" fontWeight="800">等比数列 · 错位相减与折半收敛</text>
          </svg>
        )}

        {['submerged-volume-water-level', 'submerged-volume', 'water-level-rise'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="50" y="25" width="60" height="50" fill="none" stroke="#475569" strokeWidth="1.5" rx="3" />
            <rect x="51" y="45" width="58" height="29" fill="#38bdf8" opacity="0.4" />
            <rect x="68" y="55" width="24" height="18" fill="#64748b" />
            <text x="80" y="67" textAnchor="middle" fontSize="6" fill="#ffffff" fontWeight="800">铁块</text>
            <text x="80" y="90" textAnchor="middle" fontSize="6.5" fill="#0284c7" fontWeight="800">浸水升降 · 有效底面积与排开水</text>
          </svg>
        )}

        {['hound-pursues-rabbit', 'hound-rabbit-pursuit', 'dog-chases-rabbit'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <line x1="25" y1="50" x2="135" y2="50" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="3 3" />
            <circle cx="45" cy="45" r="9" fill="#ea580c" />
            <text x="45" y="48" textAnchor="middle" fontSize="9">🐕</text>
            <circle cx="115" cy="45" r="9" fill="#0284c7" />
            <text x="115" y="48" textAnchor="middle" fontSize="9">🐇</text>
            <text x="80" y="70" textAnchor="middle" fontSize="7" fill="#c2410c" fontWeight="800">速度比 = 步频 × 步长 = 10:9</text>
            <text x="80" y="90" textAnchor="middle" fontSize="6.5" fill="#ea580c" fontWeight="800">猎狗追兔 · 步长步频合成速度</text>
          </svg>
        )}

        {['shuttle-bus-pickup-problem', 'shuttle-bus-pickup', 'bus-pickup-problem'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <line x1="30" y1="65" x2="130" y2="65" stroke="#94a3b8" strokeWidth="1" />
            <polyline points="30,65 75,35 60,65 130,35" fill="none" stroke="#ea580c" strokeWidth="1.5" strokeDasharray="3 2" />
            <polyline points="30,65 75,35 130,35" fill="none" stroke="#2563eb" strokeWidth="1.5" />
            <text x="80" y="80" textAnchor="middle" fontSize="7" fill="#9a3412" fontWeight="800">人车同时达 · 对称徒步 x = S/4</text>
            <text x="80" y="92" textAnchor="middle" fontSize="6.5" fill="#ea580c" fontWeight="800">校车接送运筹 · 时空折线方程</text>
          </svg>
        )}

        {['worst-case-pigeonhole-balls', 'worst-case-pigeonhole', 'guaranteed-ball-draw'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="24" width="110" height="48" rx="6" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.2" />
            <circle cx="45" cy="44" r="6" fill="#ef4444" />
            <circle cx="65" cy="44" r="6" fill="#eab308" />
            <circle cx="85" cy="44" r="6" fill="#3b82f6" />
            <circle cx="105" cy="44" r="6" fill="#10b981" />
            <text x="80" y="62" textAnchor="middle" fontSize="7" fill="#047857" fontWeight="800">各摸1个(倒霉透顶) + 1 必成一双</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#059669" fontWeight="800">最不利原则 · 摸球保底极限</text>
          </svg>
        )}

        {['boat-drift-stream-reference', 'boat-drift-reference', 'stream-drift-hat'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="25" width="110" height="46" rx="6" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
            <text x="80" y="42" textAnchor="middle" fontSize="7.5" fill="#0369a1" fontWeight="800">以水为镜 · 草帽静止</text>
            <text x="80" y="56" textAnchor="middle" fontSize="7" fill="#0284c7" fontWeight="700">t去(30分) = t追(30分) · 与水速无关</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#0284c7" fontWeight="800">流水行舟 · 相对运动水流参照系</text>
          </svg>
        )}

        {['stars-and-bars-combinatorics', 'stars-and-bars', 'divider-method'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="25" width="110" height="46" rx="6" fill="#fff7ed" stroke="#ea580c" strokeWidth="1.2" />
            <circle cx="45" cy="44" r="5" fill="#ef4444" />
            <circle cx="60" cy="44" r="5" fill="#ef4444" />
            <line x1="72" y1="36" x2="72" y2="52" stroke="#ea580c" strokeWidth="2" strokeLinecap="round" />
            <circle cx="84" cy="44" r="5" fill="#ef4444" />
            <circle cx="99" cy="44" r="5" fill="#ef4444" />
            <line x1="111" y1="36" x2="111" y2="52" stroke="#ea580c" strokeWidth="2" strokeLinecap="round" />
            <circle cx="123" cy="44" r="5" fill="#ef4444" />
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#c2410c" fontWeight="800">隔板法 · n-1空隙插k-1板</text>
          </svg>
        )}

        {['cavalieri-zu-geng-principle', 'cavalieri-principle', 'zu-geng-principle'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <line x1="30" y1="35" x2="130" y2="35" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
            <line x1="30" y1="75" x2="130" y2="75" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
            <rect x="45" y="35" width="30" height="40" fill="#3b82f6" opacity="0.75" />
            <polygon points="95,35 125,35 110,75 80,75" fill="#10b981" opacity="0.75" />
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#7c3aed" fontWeight="800">祖暅原理 · 幂势既同则积不容异</text>
          </svg>
        )}

        {['mini-sudoku-logic-grid', 'mini-sudoku', 'sudoku-logic-grid'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="55" y="20" width="50" height="50" fill="#ffffff" stroke="#334155" strokeWidth="1.5" />
            <line x1="80" y1="20" x2="80" y2="70" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="55" y1="45" x2="105" y2="45" stroke="#0f172a" strokeWidth="1.5" />
            <text x="67" y="36" textAnchor="middle" fontSize="10" fontWeight="900" fill="#2563eb">1</text>
            <text x="92" y="36" textAnchor="middle" fontSize="10" fontWeight="900" fill="#64748b">?</text>
            <text x="67" y="61" textAnchor="middle" fontSize="10" fontWeight="900" fill="#64748b">?</text>
            <text x="92" y="61" textAnchor="middle" fontSize="10" fontWeight="900" fill="#16a34a">4</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#0284c7" fontWeight="800">四宫格数独 · 唯一数与十字排除</text>
          </svg>
        )}

        {['pascal-yang-hui-triangle', 'yang-hui-triangle', 'pascal-triangle'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <circle cx="80" cy="24" r="7" fill="#4f46e5" />
            <text x="80" y="27" textAnchor="middle" fontSize="7" fill="#ffffff" fontWeight="bold">1</text>
            <circle cx="68" cy="42" r="7" fill="#4f46e5" />
            <text x="68" y="45" textAnchor="middle" fontSize="7" fill="#ffffff" fontWeight="bold">1</text>
            <circle cx="92" cy="42" r="7" fill="#4f46e5" />
            <text x="92" y="45" textAnchor="middle" fontSize="7" fill="#ffffff" fontWeight="bold">1</text>
            <circle cx="56" cy="60" r="7" fill="#4f46e5" />
            <text x="56" y="63" textAnchor="middle" fontSize="7" fill="#ffffff" fontWeight="bold">1</text>
            <circle cx="80" cy="60" r="8" fill="#ea580c" />
            <text x="80" y="63" textAnchor="middle" fontSize="8" fill="#ffffff" fontWeight="bold">2</text>
            <circle cx="104" cy="60" r="7" fill="#4f46e5" />
            <text x="104" y="63" textAnchor="middle" fontSize="7" fill="#ffffff" fontWeight="bold">1</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#4338ca" fontWeight="800">杨辉三角 · 两肩之和等于脚底数</text>
          </svg>
        )}

        {['derangement-letter-envelope', 'derangement-problem', 'bernoulli-letter-envelope'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="28" width="24" height="28" rx="4" fill="#fee2e2" stroke="#ef4444" strokeWidth="1" />
            <text x="37" y="45" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#dc2626">✉️B</text>
            <rect x="55" y="28" width="24" height="28" rx="4" fill="#fee2e2" stroke="#ef4444" strokeWidth="1" />
            <text x="67" y="45" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#dc2626">✉️A</text>
            <rect x="85" y="28" width="24" height="28" rx="4" fill="#fee2e2" stroke="#ef4444" strokeWidth="1" />
            <text x="97" y="45" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#dc2626">✉️D</text>
            <rect x="115" y="28" width="24" height="28" rx="4" fill="#fee2e2" stroke="#ef4444" strokeWidth="1" />
            <text x="127" y="45" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#dc2626">✉️C</text>
            <text x="80" y="70" textAnchor="middle" fontSize="7.5" fill="#16a34a" fontWeight="bold">D(4) = 9 种全错配</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#be123c" fontWeight="800">错位重排 · 伯努利装信递推</text>
          </svg>
        )}

        {['cone-surface-shortest-path', 'cone-surface-path', 'cone-ant-shortest-path'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <path d="M 40 25 L 15 65 A 30 8 0 0 0 65 65 Z" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="1.2" />
            <path d="M 120 20 L 90 65 A 45 45 0 0 1 150 65 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
            <line x1="90" y1="65" x2="150" y2="65" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="120" y="62" textAnchor="middle" fontSize="8">🐜</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#d97706" fontWeight="800">圆锥侧面展开 · 两点之间线段最短</text>
          </svg>
        )}

        {['messenger-army-motion', 'messenger-army', 'courier-army-motion'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <line x1="20" y1="68" x2="140" y2="68" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="40" y="32" width="60" height="20" rx="3" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="1.2" />
            <text x="70" y="45" textAnchor="middle" fontSize="7" fill="#1e40af" fontWeight="bold">队伍 (长L, 速度v₁)</text>
            <circle cx="115" cy="42" r="7" fill="#ea580c" />
            <text x="115" y="45" textAnchor="middle" fontSize="8" fill="#ffffff">🚴</text>
            <text x="70" y="62" textAnchor="middle" fontSize="6.5" fill="#64748b">去程: 速度差 / 回程: 速度和</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#ea580c" fontWeight="800">传令兵行程 · 追及与相遇往返</text>
          </svg>
        )}

        {['water-pouring-measure-puzzle', 'poisson-wine-puzzle', 'water-pouring-puzzle'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="35" y="30" width="22" height="38" rx="2" fill="#bfdbfe" stroke="#1e293b" strokeWidth="1.2" />
            <text x="46" y="52" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#1e40af">4L</text>
            <text x="46" y="24" textAnchor="middle" fontSize="6" fill="#64748b">8L瓶</text>
            <rect x="70" y="40" width="20" height="28" rx="2" fill="#bfdbfe" stroke="#1e293b" strokeWidth="1.2" />
            <text x="80" y="58" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#1e40af">4L</text>
            <text x="80" y="34" textAnchor="middle" fontSize="6" fill="#64748b">5L瓶</text>
            <rect x="105" y="50" width="18" height="18" rx="2" fill="#f8fafc" stroke="#1e293b" strokeWidth="1.2" />
            <text x="114" y="62" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#94a3b8">0L</text>
            <text x="114" y="44" textAnchor="middle" fontSize="6" fill="#64748b">3L瓶</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#0284c7" fontWeight="800">泊松分酒 · 8/5/3无刻度量杯平分4L</text>
          </svg>
        )}

        {['boomerang-arrowhead-angle', 'boomerang-angle', 'arrowhead-angle'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <polygon points="80,18 35,78 80,52 125,78" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.5" />
            <circle cx="80" cy="52" r="3" fill="#ea580c" />
            <text x="80" y="44" textAnchor="middle" fontSize="6.5" fill="#c2410c" fontWeight="bold">∠D = ∠A+∠B+∠C</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#4338ca" fontWeight="800">飞镖模型 · 凹角等于三角和</text>
          </svg>
        )}

        {['three-view-cube-reconstruction', 'three-view-cube', 'three-views-cubes'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="35" y="25" width="22" height="22" rx="2" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1.2" />
            <text x="46" y="39" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1d4ed8">2</text>
            <rect x="61" y="25" width="22" height="22" rx="2" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="1.2" />
            <text x="72" y="39" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#6d28d9">1</text>
            <rect x="35" y="51" width="22" height="22" rx="2" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="1.2" />
            <text x="46" y="65" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#6d28d9">1</text>
            <rect x="61" y="51" width="22" height="22" rx="2" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
            <text x="72" y="65" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#94a3b8">0</text>
            <text x="115" y="42" textAnchor="middle" fontSize="7.5" fill="#059669" fontWeight="bold">最多: 5个</text>
            <text x="115" y="60" textAnchor="middle" fontSize="7.5" fill="#4f46e5" fontWeight="bold">最少: 3个</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#0284c7" fontWeight="800">三视图 · 俯视地基推导最值</text>
          </svg>
        )}

        {['nim-game-binary-xor', 'nim-game', 'nim-game-matches'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <line x1="35" y1="30" x2="35" y2="60" stroke="#f59e0b" strokeWidth="2.5" />
            <circle cx="35" cy="28" r="2.5" fill="#dc2626" />
            <line x1="42" y1="30" x2="42" y2="60" stroke="#f59e0b" strokeWidth="2.5" />
            <circle cx="42" cy="28" r="2.5" fill="#dc2626" />
            <line x1="49" y1="30" x2="49" y2="60" stroke="#f59e0b" strokeWidth="2.5" />
            <circle cx="49" cy="28" r="2.5" fill="#dc2626" />
            <rect x="70" y="32" width="60" height="26" rx="4" fill="#f8fafc" stroke="#3b82f6" strokeWidth="1" />
            <text x="100" y="48" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#1e40af">S = A⊕B⊕C = 0</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#d97706" fontWeight="800">尼姆博弈 · 异或和为零必胜法</text>
          </svg>
        )}

        {['bus-dispatch-interval', 'bus-interval-problem', 'bus-dispatch'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="20" y="36" width="120" height="24" rx="4" fill="#e2e8f0" />
            <rect x="30" y="40" width="22" height="14" rx="2" fill="#4f46e5" />
            <text x="41" y="50" textAnchor="middle" fontSize="6" fill="#ffffff" fontWeight="bold">🚌</text>
            <text x="80" y="50" textAnchor="middle" fontSize="10">🚶</text>
            <rect x="108" y="40" width="22" height="14" rx="2" fill="#ea580c" />
            <text x="119" y="50" textAnchor="middle" fontSize="6" fill="#ffffff" fontWeight="bold">🚌</text>
            <text x="80" y="72" textAnchor="middle" fontSize="7" fill="#059669" fontWeight="bold">发车T = 2·t追·t迎/(t追+t迎)</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#ea580c" fontWeight="800">发车间隔 · 车距守恒调和公式</text>
          </svg>
        )}

        {['ramsey-theory-party-problem', 'ramsey-party-problem', 'ramsey-theory'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <polygon points="80,24 110,40 110,68 80,84 50,68 50,40" fill="none" stroke="#cbd5e1" strokeWidth="1" />
            <polygon points="80,24 110,68 50,68" fill="rgba(239,68,68,0.2)" stroke="#ef4444" strokeWidth="1.8" />
            <circle cx="80" cy="24" r="3.5" fill="#4f46e5" />
            <circle cx="110" cy="40" r="3.5" fill="#4f46e5" />
            <circle cx="110" cy="68" r="3.5" fill="#4f46e5" />
            <circle cx="80" cy="84" r="3.5" fill="#4f46e5" />
            <circle cx="50" cy="68" r="3.5" fill="#4f46e5" />
            <circle cx="50" cy="40" r="3.5" fill="#4f46e5" />
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#dc2626" fontWeight="800">拉姆齐六人聚会 · 必有单色三人组</text>
          </svg>
        )}

        {['liu-hui-pi-cutting-circle', 'liu-hui-pi', 'cutting-circle-pi'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <circle cx="80" cy="46" r="28" fill="#e0e7ff" stroke="#4338ca" strokeWidth="1.2" strokeDasharray="2 2" />
            <polygon points="80,18 104,32 104,60 80,74 56,60 56,32" fill="none" stroke="#ea580c" strokeWidth="1.8" />
            <circle cx="80" cy="46" r="2" fill="#4338ca" />
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#4338ca" fontWeight="800">刘徽割圆术 · 正多边形逼近圆周率</text>
          </svg>
        )}

        {['trains-crossing-each-other', 'trains-crossing', 'train-overtaking'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <line x1="20" y1="40" x2="140" y2="40" stroke="#cbd5e1" strokeWidth="1.5" />
            <line x1="20" y1="62" x2="140" y2="62" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="35" y="32" width="45" height="15" rx="2" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.2" />
            <text x="57" y="43" textAnchor="middle" fontSize="6.5" fill="#9a3412" fontWeight="bold">甲车 L₁ ➡️</text>
            <rect x="75" y="55" width="55" height="15" rx="2" fill="#bfdbfe" stroke="#2563eb" strokeWidth="1.2" />
            <text x="102" y="66" textAnchor="middle" fontSize="6.5" fill="#1e40af" fontWeight="bold">⬅️ 乙车 L₂</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#ea580c" fontWeight="800">双火车错车超车 · 车长总和相对速度</text>
          </svg>
        )}

        {['rolling-circle-swept-area', 'rolling-circle', 'rolling-coin-swept-area'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="60" y="32" width="40" height="28" rx="1" fill="#334155" />
            <rect x="52" y="24" width="56" height="44" rx="8" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 2" />
            <circle cx="106" cy="24" r="6" fill="#fde047" stroke="#d97706" strokeWidth="1.2" />
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#d97706" fontWeight="800">硬币滚过多边形 · 拐角扇形拼合整圆</text>
          </svg>
        )}

        {['tower-of-hanoi-recursion', 'tower-of-hanoi', 'hanoi-tower'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <line x1="25" y1="72" x2="135" y2="72" stroke="#475569" strokeWidth="2" />
            <line x1="45" y1="36" x2="45" y2="72" stroke="#94a3b8" strokeWidth="2" />
            <line x1="80" y1="36" x2="80" y2="72" stroke="#94a3b8" strokeWidth="2" />
            <line x1="115" y1="36" x2="115" y2="72" stroke="#94a3b8" strokeWidth="2" />
            <rect x="33" y="64" width="24" height="6" rx="2" fill="#f59e0b" />
            <rect x="36" y="56" width="18" height="6" rx="2" fill="#3b82f6" />
            <rect x="39" y="48" width="12" height="6" rx="2" fill="#10b981" />
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#4f46e5" fontWeight="800">汉诺塔 · 2ⁿ - 1 步指数递归转移</text>
          </svg>
        )}

        {['binary-magic-cards-puzzle', 'binary-magic-cards', 'magic-cards-puzzle'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="30" y="24" width="22" height="28" rx="2" fill="#e0e7ff" stroke="#6366f1" strokeWidth="1" />
            <text x="35" y="33" fontSize="6" fontWeight="bold" fill="#4338ca">1</text>
            <rect x="58" y="24" width="22" height="28" rx="2" fill="#e0e7ff" stroke="#6366f1" strokeWidth="1" />
            <text x="63" y="33" fontSize="6" fontWeight="bold" fill="#4338ca">2</text>
            <rect x="86" y="24" width="22" height="28" rx="2" fill="#e0e7ff" stroke="#6366f1" strokeWidth="1" />
            <text x="91" y="33" fontSize="6" fontWeight="bold" fill="#4338ca">4</text>
            <rect x="114" y="24" width="22" height="28" rx="2" fill="#e0e7ff" stroke="#6366f1" strokeWidth="1" />
            <text x="119" y="33" fontSize="6" fontWeight="bold" fill="#4338ca">8</text>
            <text x="80" y="66" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#059669">首数相加 1+4+8 = 13！</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#7c3aed" fontWeight="800">二进制猜数卡片 · 首数位权读心魔术</text>
          </svg>
        )}

        {/* 108. 斐波那契数列与黄金螺旋 */}
        {['fibonacci-rabbit-sequence', 'fibonacci-sequence', 'fibonacci-spiral'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f5f3ff" stroke="#c4b5fd" strokeWidth="1" />
            <rect x="75" y="45" width="12" height="12" fill="#818cf8" fillOpacity="0.25" stroke="#6366f1" strokeWidth="1" />
            <rect x="75" y="33" width="12" height="12" fill="#a78bfa" fillOpacity="0.25" stroke="#8b5cf6" strokeWidth="1" />
            <rect x="51" y="33" width="24" height="24" fill="#f472b6" fillOpacity="0.25" stroke="#ec4899" strokeWidth="1" />
            <rect x="51" y="57" width="36" height="36" fill="#fbbf24" fillOpacity="0.25" stroke="#f59e0b" strokeWidth="1" />
            <rect x="87" y="33" width="60" height="60" fill="#34d399" fillOpacity="0.25" stroke="#10b981" strokeWidth="1" />
            <path d="M 75 57 A 12 12 0 0 1 87 45 A 12 12 0 0 1 75 33 A 24 24 0 0 1 51 57 A 36 36 0 0 1 87 93 A 60 60 0 0 1 147 33" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
            <text x="80" y="24" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#4f46e5">1, 1, 2, 3, 5, 8, 13... → 1.618</text>
            <text x="80" y="94" textAnchor="middle" fontSize="6.5" fill="#6d28d9" fontWeight="800">斐波那契数列 · 黄金螺旋生长密码</text>
          </svg>
        )}

        {/* 109. 三角形重心与六等分面积 */}
        {['triangle-centroid-six-areas', 'triangle-centroid', 'centroid-six-areas'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <polygon points="80,18 35,76 125,76" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
            {/* 三条中线 */}
            <line x1="80" y1="18" x2="80" y2="76" stroke="#f43f5e" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="35" y1="76" x2="102.5" y2="47" stroke="#f43f5e" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="125" y1="76" x2="57.5" y2="47" stroke="#f43f5e" strokeWidth="1" strokeDasharray="2 2" />
            {/* 重心 G */}
            <circle cx="80" cy="56.6" r="3" fill="#fbbf24" stroke="#d97706" strokeWidth="1" />
            <text x="80" y="52" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#b45309">G重心</text>
            <text x="56" y="65" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#2563eb">1/6</text>
            <text x="104" y="65" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#2563eb">1/6</text>
            <text x="80" y="88" textAnchor="middle" fontSize="6.5" fill="#1d4ed8" fontWeight="800">三中线交于重心 · 面积六等分 2:1</text>
          </svg>
        )}

        {/* 110. 卡特兰数与折线反折 */}
        {['catalan-number-combinatorics', 'catalan-number', 'catalan-numbers'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            {/* 网格线 */}
            <line x1="50" y1="70" x2="110" y2="70" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="50" y1="50" x2="110" y2="50" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="50" y1="30" x2="110" y2="30" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="50" y1="70" x2="50" y2="30" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="70" y1="70" x2="70" y2="30" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="90" y1="70" x2="90" y2="30" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="110" y1="70" x2="110" y2="30" stroke="#e2e8f0" strokeWidth="1" />
            {/* 对角线 y=x */}
            <line x1="50" y1="70" x2="110" y2="30" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 2" />
            {/* 反折折线 */}
            <polyline points="50,70 70,70 70,50 90,50 90,30 110,30" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="80" y="22" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#059669">Cn = 1/(n+1) · C(2n, n)</text>
            <text x="80" y="86" textAnchor="middle" fontSize="6.5" fill="#2563eb" fontWeight="800">卡特兰数 · 折线反折与括号匹配</text>
          </svg>
        )}

        {/* 111. 威佐夫博弈与黄金分割常数 */}
        {['wythoff-game-golden-ratio', 'wythoff-game', 'singular-position'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fdf4ff" stroke="#f0abfc" strokeWidth="1" />
            {/* 两个石子堆 */}
            <circle cx="58" cy="45" r="14" fill="#a855f7" fillOpacity="0.2" stroke="#9333ea" strokeWidth="1.5" />
            <text x="58" y="49" textAnchor="middle" fontSize="11" fontWeight="black" fill="#7e22ce">6</text>
            <circle cx="102" cy="45" r="14" fill="#f59e0b" fillOpacity="0.2" stroke="#d97706" strokeWidth="1.5" />
            <text x="102" y="49" textAnchor="middle" fontSize="11" fontWeight="black" fill="#b45309">10</text>
            <text x="80" y="24" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#c026d3">奇异局势 (6, 10) 必败</text>
            <text x="80" y="70" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#4b5563">ak = ⌊k · 1.618⌋</text>
            <text x="80" y="86" textAnchor="middle" fontSize="6.5" fill="#a21caf" fontWeight="800">威佐夫博弈 · 双堆取子与黄金奇异态</text>
          </svg>
        )}

        {/* 112. 逻辑网格推理法 */}
        {['logic-grid-deduction-puzzle', 'logic-grid-puzzle', 'einstein-puzzle'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdf4" stroke="#86efac" strokeWidth="1" />
            {/* 3x3 逻辑网格 */}
            <rect x="52" y="24" width="18" height="15" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <text x="61" y="35" textAnchor="middle" fontSize="10" fontWeight="black" fill="#16a34a">✓</text>
            <rect x="70" y="24" width="18" height="15" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <text x="79" y="35" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#dc2626">✗</text>
            <rect x="88" y="24" width="18" height="15" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <text x="97" y="35" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#dc2626">✗</text>

            <rect x="52" y="39" width="18" height="15" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <text x="61" y="50" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#dc2626">✗</text>
            <rect x="70" y="39" width="18" height="15" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <text x="79" y="50" textAnchor="middle" fontSize="10" fontWeight="black" fill="#16a34a">✓</text>
            <rect x="88" y="39" width="18" height="15" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <text x="97" y="50" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#dc2626">✗</text>

            <rect x="52" y="54" width="18" height="15" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <text x="61" y="65" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#dc2626">✗</text>
            <rect x="70" y="54" width="18" height="15" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <text x="79" y="65" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#dc2626">✗</text>
            <rect x="88" y="54" width="18" height="15" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <text x="97" y="65" textAnchor="middle" fontSize="10" fontWeight="black" fill="#16a34a">✓</text>

            <text x="80" y="20" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#15803d">十字排他律 · 交叉传递</text>
            <text x="80" y="86" textAnchor="middle" fontSize="6.5" fill="#166534" fontWeight="800">逻辑网格法 · 爱因斯坦谜题排除术</text>
          </svg>
        )}

        {/* 113. 欧拉示性数与多面体定理 */}
        {['euler-formula-polyhedron', 'euler-polyhedron', 'polyhedron-euler-formula'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />
            {/* 立方体透视图 */}
            <polygon points="50,45 80,45 80,75 50,75" fill="#e0e7ff" stroke="#6366f1" strokeWidth="1.2" />
            <polygon points="65,30 95,30 95,60 65,60" fill="none" stroke="#6366f1" strokeWidth="1.2" strokeDasharray="2 2" />
            <line x1="50" y1="45" x2="65" y2="30" stroke="#6366f1" strokeWidth="1.2" />
            <line x1="80" y1="45" x2="95" y2="30" stroke="#6366f1" strokeWidth="1.2" />
            <line x1="80" y1="75" x2="95" y2="60" stroke="#6366f1" strokeWidth="1.2" />
            <line x1="50" y1="75" x2="65" y2="60" stroke="#6366f1" strokeWidth="1.2" strokeDasharray="2 2" />
            {/* 欧拉公式文案 */}
            <text x="110" y="45" textAnchor="middle" fontSize="9" fontWeight="black" fill="#4f46e5">V - E + F</text>
            <text x="110" y="65" textAnchor="middle" fontSize="14" fontWeight="black" fill="#dc2626">= 2</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#0284c7">8点 - 12棱 + 6面 = 2</text>
            <text x="80" y="86" textAnchor="middle" fontSize="6.5" fill="#4338ca" fontWeight="800">欧拉多面体定理 · 拓扑示性数不变量</text>
          </svg>
        )}

        {/* 114. 费马点与最短管线问题 */}
        {['fermat-point-triangle', 'fermat-point', 'torricelli-point'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdf4" stroke="#86efac" strokeWidth="1" />
            {/* 三角形与费马点连线 */}
            <polygon points="80,25 45,72 115,72" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
            <line x1="80" y1="25" x2="80" y2="55" stroke="#f43f5e" strokeWidth="2" />
            <line x1="45" y1="72" x2="80" y2="55" stroke="#f43f5e" strokeWidth="2" />
            <line x1="115" y1="72" x2="80" y2="55" stroke="#f43f5e" strokeWidth="2" />
            <circle cx="80" cy="55" r="3" fill="#fbbf24" stroke="#d97706" strokeWidth="1" />
            <text x="80" y="52" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill="#b45309">P(120°)</text>
            <text x="80" y="20" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#15803d">PA+PB+PC 达绝对最小</text>
            <text x="80" y="86" textAnchor="middle" fontSize="6.5" fill="#166534" fontWeight="800">费马点模型 · 三顶点张角120°网络</text>
          </svg>
        )}

        {/* 115. 约瑟夫环与报数淘汰 */}
        {['josephus-problem-elimination', 'josephus-problem', 'josephus-ring'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fdf4ff" stroke="#f0abfc" strokeWidth="1" />
            {/* 圆形环绕点 */}
            <circle cx="80" cy="50" r="22" fill="none" stroke="#e879f9" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx="80" cy="28" r="4" fill="#a855f7" />
            <text x="80" y="31" textAnchor="middle" fontSize="5" fill="#ffffff" fontWeight="bold">1</text>
            <circle cx="102" cy="50" r="4" fill="#64748b" />
            <text x="102" y="53" textAnchor="middle" fontSize="5" fill="#ffffff">✕</text>
            <circle cx="80" cy="72" r="4" fill="#fbbf24" />
            <text x="80" y="75" textAnchor="middle" fontSize="5" fill="#000000" fontWeight="black">👑</text>
            <circle cx="58" cy="50" r="4" fill="#64748b" />
            <text x="58" y="53" textAnchor="middle" fontSize="5" fill="#ffffff">✕</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#9333ea">J(N) = 2L + 1</text>
            <text x="80" y="86" textAnchor="middle" fontSize="6.5" fill="#7e22ce" fontWeight="800">约瑟夫环 · 报数淘汰与二进制循环移位</text>
          </svg>
        )}

        {/* 116. 神奇幻六角形 */}
        {['magic-hexagon-puzzle', 'magic-hexagon', 'adams-hexagon'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fefce8" stroke="#fde047" strokeWidth="1" />
            {/* 蜂巢小阵 */}
            <polygon points="80,32 90,38 90,50 80,56 70,50 70,38" fill="#fde047" stroke="#ca8a04" strokeWidth="1" />
            <text x="80" y="47" textAnchor="middle" fontSize="9" fontWeight="black" fill="#854d0e">8</text>
            <circle cx="62" cy="44" r="5" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.8" />
            <circle cx="98" cy="44" r="5" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.8" />
            <circle cx="71" cy="62" r="5" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.8" />
            <circle cx="89" cy="62" r="5" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.8" />
            <text x="80" y="24" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#ca8a04">三向 15 线全部和 = 38</text>
            <text x="80" y="86" textAnchor="middle" fontSize="6.5" fill="#a16207" fontWeight="800">阿恩斯幻六角 · 蜂巢连续19数唯一解</text>
          </svg>
        )}

        {/* 117. 青蛙跳荷叶随机游走 */}
        {['frog-jumping-probability', 'frog-jumping', 'random-walk-frog'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="1" />
            {/* 荷叶与青蛙 */}
            <rect x="32" y="40" width="12" height="24" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
            <text x="38" y="55" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#334155">岸0</text>
            <circle cx="60" cy="52" r="7" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1" />
            <circle cx="80" cy="52" r="9" fill="#86efac" stroke="#16a34a" strokeWidth="1.5" />
            <text x="80" y="49" textAnchor="middle" fontSize="10">🐸</text>
            <circle cx="100" cy="52" r="7" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1" />
            <rect x="116" y="40" width="12" height="24" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
            <text x="122" y="55" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#334155">岸N</text>
            <text x="80" y="24" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#0284c7">E(x) = x · (N + 1 - x)</text>
            <text x="80" y="86" textAnchor="middle" fontSize="6.5" fill="#0369a1" fontWeight="800">青蛙跳荷叶 · 马尔可夫吸收与期望方程</text>
          </svg>
        )}

        {/* 118. 法里数列与中位加法 */}
        {['farey-sequence-mediant', 'farey-sequence', 'farey-mediant'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            {/* 数轴 */}
            <line x1="40" y1="52" x2="120" y2="52" stroke="#64748b" strokeWidth="1.5" />
            <line x1="40" y1="44" x2="40" y2="60" stroke="#64748b" strokeWidth="1.5" />
            <text x="40" y="70" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#475569">0/1</text>
            <line x1="80" y1="42" x2="80" y2="62" stroke="#10b981" strokeWidth="2" />
            <text x="80" y="70" textAnchor="middle" fontSize="6.5" fontWeight="black" fill="#059669">1/2</text>
            <line x1="120" y1="44" x2="120" y2="60" stroke="#64748b" strokeWidth="1.5" />
            <text x="120" y="70" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#475569">1/1</text>
            <text x="80" y="24" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#0284c7">bc - ad = 1 恒成立</text>
            <text x="80" y="36" textAnchor="middle" fontSize="6.5" fill="#6366f1">中位加法 (a+c)/(b+d)</text>
            <text x="80" y="86" textAnchor="middle" fontSize="6.5" fill="#0f172a" fontWeight="800">法里数列 · 最简真分数连环生成树</text>
          </svg>
        )}

        {/* 119. 冰雹猜想与3n+1轨道 */}
        {['collatz-conjecture-3n1', 'collatz-conjecture', 'collatz-3n1'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="1" />
            {/* 冰雹折线波峰波谷 */}
            <polyline
              points="38,62 50,42 60,54 75,25 90,52 105,68 115,70 122,70"
              fill="none"
              stroke="#0284c7"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="75" cy="25" r="3" fill="#ef4444" />
            <text x="75" y="20" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill="#b91c1c">最高峰</text>
            <circle cx="122" cy="70" r="3" fill="#10b981" />
            <text x="80" y="40" textAnchor="middle" fontSize="7" fontWeight="black" fill="#1e293b">偶数÷2 奇数×3+1</text>
            <text x="80" y="86" textAnchor="middle" fontSize="6.5" fill="#0369a1" fontWeight="800">冰雹猜想 · 终归四二一归一黑洞</text>
          </svg>
        )}

        {/* 120. 黄金矩形连环切 */}
        {['golden-rectangle-spiral-cut', 'golden-rectangle-cut', 'golden-rectangle'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fdf4ff" stroke="#f0abfc" strokeWidth="1" />
            {/* 黄金矩形裁正方形 */}
            <rect x="35" y="24" width="90" height="55.6" fill="none" stroke="#d946ef" strokeWidth="1.2" />
            <rect x="35" y="24" width="55.6" height="55.6" fill="#f5d0fe" fillOpacity="0.4" stroke="#c026d3" strokeWidth="1" />
            <rect x="90.6" y="24" width="34.4" height="34.4" fill="#fae8ff" fillOpacity="0.6" stroke="#c026d3" strokeWidth="1" />
            <circle cx="98" cy="46" r="2.5" fill="#ef4444" />
            <text x="80" y="20" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#a21caf">φ - 1 = 1 / φ (自相似)</text>
            <text x="80" y="86" textAnchor="middle" fontSize="6.5" fill="#86198f" fontWeight="800">黄金矩形 · 正方连环切与上帝之眼</text>
          </svg>
        )}

        {/* 121. 哥尼斯堡七桥 */}
        {['bridges-of-konigsberg-euler-path', 'bridges-of-konigsberg', 'seven-bridges-konigsberg'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fefce8" stroke="#fef08a" strokeWidth="1" />
            {/* 4点7线 */}
            <circle cx="80" cy="28" r="5" fill="#38bdf8" />
            <circle cx="80" cy="72" r="5" fill="#38bdf8" />
            <circle cx="55" cy="50" r="6" fill="#a855f7" />
            <circle cx="105" cy="50" r="5" fill="#f59e0b" />
            <line x1="80" y1="28" x2="55" y2="50" stroke="#f43f5e" strokeWidth="1.2" />
            <line x1="80" y1="28" x2="105" y2="50" stroke="#f43f5e" strokeWidth="1.2" />
            <line x1="80" y1="72" x2="55" y2="50" stroke="#f43f5e" strokeWidth="1.2" />
            <line x1="80" y1="72" x2="105" y2="50" stroke="#f43f5e" strokeWidth="1.2" />
            <line x1="55" y1="50" x2="105" y2="50" stroke="#f43f5e" strokeWidth="1.2" />
            <text x="80" y="20" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#b45309">4 个奇顶点 (＞2)</text>
            <text x="80" y="86" textAnchor="middle" fontSize="6.5" fill="#78350f" fontWeight="800">哥尼斯堡七桥 · 一笔画充要拓扑定理</text>
          </svg>
        )}

        {/* 122. 残缺棋盘与L型骨牌覆盖 */}
        {['chessboard-tromino-tiling', 'defective-chessboard-tiling', 'chessboard-tiling'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
            {/* 4x4 棋盘缩略 */}
            <rect x="58" y="25" width="44" height="44" fill="#334155" stroke="#1e293b" strokeWidth="1" />
            <rect x="58" y="25" width="11" height="11" fill="#ef4444" />
            <rect x="69" y="36" width="11" height="11" fill="#f59e0b" />
            <rect x="80" y="36" width="11" height="11" fill="#f59e0b" />
            <rect x="80" y="47" width="11" height="11" fill="#f59e0b" />
            <text x="80" y="20" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#0f172a">分治递归 · 中心L破局</text>
            <text x="80" y="86" textAnchor="middle" fontSize="6.5" fill="#1e293b" fontWeight="800">残缺棋盘 · L型三格骨牌完美覆盖</text>
          </svg>
        )}

        {/* 123. 谢尔宾斯基三角形与分形几何 */}
        {['sierpinski-triangle-fractal', 'sierpinski-triangle', 'sierpinski-fractal'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
            <polygon points="80,18 45,72 115,72" fill="#10b981" />
            <polygon points="80,72 62.5,45 97.5,45" fill="#f0fdf4" />
            <polygon points="80,45 71.25,31.5 88.75,31.5" fill="#10b981" />
            <polygon points="80,31.5 75.6,24.8 84.4,24.8" fill="#f0fdf4" />
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#065f46" fontWeight="bold">自相似分形 · 面积趋零周长无限</text>
          </svg>
        )}

        {/* 124. 十二枚金币称重谜题 */}
        {['twelve-coins-balance-puzzle', 'twelve-coins-balance', 'twelve-coins-puzzle'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fffbeb" stroke="#fef3c7" strokeWidth="1" />
            <line x1="80" y1="35" x2="80" y2="68" stroke="#78350f" strokeWidth="2" />
            <polygon points="74,68 86,68 80,62" fill="#78350f" />
            <line x1="45" y1="38" x2="115" y2="32" stroke="#d97706" strokeWidth="2.5" />
            <path d="M 40 48 Q 45 53 50 48" fill="none" stroke="#b45309" strokeWidth="1.5" />
            <path d="M 110 42 Q 115 47 120 42" fill="none" stroke="#b45309" strokeWidth="1.5" />
            <circle cx="45" cy="46" r="3.5" fill="#f59e0b" />
            <circle cx="115" cy="40" r="3.5" fill="#ef4444" />
            <text x="80" y="24" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#92400e">3³=27 · 称三次锁定未知假币</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#b45309" fontWeight="bold">信息论三进制 · 4vs4 破局称重</text>
          </svg>
        )}

        {/* 125. 裴蜀定理与扩展欧几里得 */}
        {['euclidean-extended-bezout', 'extended-euclid', 'bezout-identity'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="36" y="22" width="88" height="24" rx="4" fill="#3b82f6" fillOpacity="0.1" stroke="#3b82f6" strokeWidth="1" />
            <text x="80" y="37" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#1d4ed8">ax + by = gcd(a, b)</text>
            <path d="M 60 52 L 80 62 L 100 52" fill="none" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="2 2" />
            <text x="80" y="74" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#0f172a">辗转相除正推 · 逆向代换回代</text>
            <text x="80" y="85" textAnchor="middle" fontSize="6.5" fill="#64748b">裴蜀定理不定方程整数解通解</text>
          </svg>
        )}

        {/* 126. 曼哈顿出租车几何 */}
        {['manhattan-taxicab-geometry', 'taxicab-geometry', 'manhattan-distance'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdfa" stroke="#ccfbf1" strokeWidth="1" />
            <path d="M 50 25 L 110 25 M 50 40 L 110 40 M 50 55 L 110 55 M 50 70 L 110 70" stroke="#99f6e4" strokeWidth="0.8" />
            <path d="M 50 25 L 50 70 M 65 25 L 65 70 M 80 25 L 80 70 M 95 25 L 95 70 M 110 25 L 110 70" stroke="#99f6e4" strokeWidth="0.8" />
            <polygon points="80,30 100,47.5 80,65 60,47.5" fill="none" stroke="#0d9488" strokeWidth="2" strokeDasharray="3 2" />
            <polyline points="65,55 80,55 80,40 95,40" fill="none" stroke="#f43f5e" strokeWidth="2" />
            <circle cx="65" cy="55" r="2.5" fill="#f43f5e" />
            <circle cx="95" cy="40" r="2.5" fill="#f43f5e" />
            <text x="80" y="20" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#115e59">网格折线距离 · 出租车圆是菱形</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#0f766e" fontWeight="bold">非欧几何启蒙 · 出租车圆周率 π=4</text>
          </svg>
        )}

        {/* 127. 帕斯卡六边形定理 */}
        {['pascals-hexagon-conic', 'pascals-hexagon', 'pascal-mystic-hexagram'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fdf2f8" stroke="#fbcfe8" strokeWidth="1" />
            <circle cx="80" cy="46" r="24" fill="none" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2 2" />
            <polygon points="70,24 95,28 102,52 88,68 62,64 58,40" fill="#f472b6" fillOpacity="0.15" stroke="#db2777" strokeWidth="1.5" />
            <line x1="38" y1="28" x2="122" y2="70" stroke="#e11d48" strokeWidth="1.8" strokeDasharray="3 2" />
            <circle cx="50" cy="34" r="2.2" fill="#e11d48" />
            <circle cx="80" cy="49" r="2.2" fill="#e11d48" />
            <circle cx="110" cy="64" r="2.2" fill="#e11d48" />
            <text x="80" y="20" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9d174d">神秘六角星 · 三组对边交点共线</text>
            <text x="80" y="85" textAnchor="middle" fontSize="6.5" fill="#be185d" fontWeight="bold">帕斯卡线 · 射影几何黄金瑰宝</text>
          </svg>
        )}

        {/* 128. 蒙提霍尔三门问题 */}
        {['monty-hall-three-doors', 'monty-hall', 'three-doors-problem'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <rect x="38" y="28" width="22" height="38" rx="3" fill="#3b82f6" stroke="#f59e0b" strokeWidth="1.8" />
            <rect x="69" y="28" width="22" height="38" rx="3" fill="#10b981" stroke="#047857" strokeWidth="1.5" strokeDasharray="2 2" />
            <rect x="100" y="28" width="22" height="38" rx="3" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.2" />
            <text x="49" y="50" textAnchor="middle" fontSize="8" fill="#ffffff" fontWeight="bold">1/3</text>
            <text x="80" y="50" textAnchor="middle" fontSize="8" fill="#ffffff" fontWeight="bold">2/3</text>
            <text x="111" y="50" textAnchor="middle" fontSize="9">🐐</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">三门选奖 · 换门中奖率翻倍</text>
            <text x="80" y="82" textAnchor="middle" fontSize="6.5" fill="#1d4ed8" fontWeight="bold">主持排雷缩概率 · 换门 2/3</text>
          </svg>
        )}

        {/* 129. 科赫雪花分形 */}
        {['koch-snowflake-fractal', 'koch-snowflake', 'koch-curve'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="1" />
            <circle cx="80" cy="48" r="24" fill="none" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 2" />
            <polygon points="80,25 87,37 100,37 93,48 100,59 87,59 80,71 73,59 60,59 67,48 60,37 73,37" fill="#38bdf8" fillOpacity="0.25" stroke="#0284c7" strokeWidth="1.5" />
            <text x="80" y="20" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#0369a1">科赫雪花 · 无限长海岸线</text>
            <text x="80" y="85" textAnchor="middle" fontSize="6.5" fill="#0284c7" fontWeight="bold">周长无穷 (4/3)ⁿ · 面积封印 1.6 倍</text>
          </svg>
        )}

        {/* 130. 生日悖论 */}
        {['birthday-paradox-probability', 'birthday-paradox', 'birthday-problem'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fdf2f8" stroke="#fbcfe8" strokeWidth="1" />
            <line x1="38" y1="68" x2="122" y2="68" stroke="#94a3b8" strokeWidth="1" />
            <line x1="38" y1="26" x2="38" y2="68" stroke="#94a3b8" strokeWidth="1" />
            <line x1="38" y1="47" x2="122" y2="47" stroke="#f43f5e" strokeWidth="0.9" strokeDasharray="2 2" />
            <path d="M 38 68 Q 58 64 70 47 T 118 28" fill="none" stroke="#db2777" strokeWidth="2" />
            <circle cx="70" cy="47" r="3" fill="#e11d48" />
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9d174d">23人 253对握手 · 撞生日破 50%</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#be185d" fontWeight="bold">正难则反补集 · 50人高达 97%</text>
          </svg>
        )}

        {/* 131. 卡普雷卡尔黑洞数 6174 */}
        {['kaprekar-constant-6174', 'kaprekar-6174', 'kaprekar-black-hole'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f5f3ff" stroke="#ddd6fe" strokeWidth="1" />
            <circle cx="80" cy="48" r="21" fill="#312e81" stroke="#818cf8" strokeWidth="2" />
            <circle cx="80" cy="48" r="25" fill="none" stroke="#a78bfa" strokeWidth="1" strokeDasharray="3 3" />
            <text x="80" y="52" textAnchor="middle" fontSize="11" fontWeight="900" fill="#fde68a">6174</text>
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#5b21b6">大排减小排 · 最多 7 步吞噬</text>
            <text x="80" y="85" textAnchor="middle" fontSize="6.5" fill="#6d28d9" fontWeight="bold">数字黑洞 7641−1467=6174</text>
          </svg>
        )}

        {/* 132. 莫比乌斯带拓扑奇观 */}
        {['mobius-strip-topology', 'mobius-strip', 'mobius-band'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1" />
            <path d="M 46,48 C 46,30 68,30 80,48 C 92,66 114,66 114,48 C 114,30 92,30 80,48 C 68,66 46,66 46,48 Z" fill="none" stroke="#0d9488" strokeWidth="6" strokeOpacity="0.35" />
            <path d="M 46,48 C 46,30 68,30 80,48 C 92,66 114,66 114,48 C 114,30 92,30 80,48 C 68,66 46,66 46,48 Z" fill="none" stroke="#14b8a6" strokeWidth="1.5" strokeDasharray="3 2" />
            <circle cx="114" cy="48" r="3" fill="#ec4899" />
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#115e59">半拧 180° · 只有 1 个面和 1 条边</text>
            <text x="80" y="85" textAnchor="middle" fontSize="6.5" fill="#0f766e" fontWeight="bold">中线剪变大环 · 三分剪套连环</text>
          </svg>
        )}

        {/* 133. 几和第几 */}
        {topic.animationType === 'cardinal-and-ordinal-numbers' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fffbeb" stroke="#fde68a" strokeWidth="1" />
            <rect x="33" y="34" width="56" height="28" rx="14" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="3 2" />
            {[45, 61, 77, 97, 113].map((cx, i) => (
              <circle key={cx} cx={cx} cy="48" r="6.5" fill={i === 2 ? '#ef4444' : '#fbbf24'} stroke="#ffffff" strokeWidth="1" />
            ))}
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#b45309">圈一堆是“几” · 指一个是“第几”</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#1d4ed8" fontWeight="bold">先看左右方向 · 基数序数不混淆</text>
          </svg>
        )}

        {/* 134. 认识长方体、正方体、圆柱和球 */}
        {topic.animationType === 'recognizing-3d-shapes' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <rect x="35" y="36" width="22" height="26" rx="2" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="1.2" />
            <rect x="65" y="40" width="20" height="22" rx="2" fill="#34d399" stroke="#047857" strokeWidth="1.2" />
            <ellipse cx="101" cy="39" rx="9" ry="4" fill="#fbbf24" stroke="#b45309" strokeWidth="1.2" />
            <rect x="92" y="39" width="18" height="22" fill="#fde68a" stroke="#b45309" strokeWidth="1.2" />
            <circle cx="122" cy="51" r="10" fill="#f87171" stroke="#b91c1c" strokeWidth="1.2" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">立体四家族 · 摸一摸滚一滚搭一搭</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#2563eb" fontWeight="bold">平面搭得稳 · 曲面能滚动</text>
          </svg>
        )}

        {/* 135. 认识平面图形 */}
        {topic.animationType === 'recognizing-2d-shapes' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
            <rect x="34" y="37" width="24" height="18" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.4" />
            <polygon points="75,35 63,57 87,57" fill="#fce7f3" stroke="#db2777" strokeWidth="1.4" />
            <circle cx="103" cy="47" r="11" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.4" />
            <polygon points="118,57 123,37 132,37 127,57" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.4" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#166534">面在体上 · 积木印章拓出平面图</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#15803d" fontWeight="bold">旋转不改特征 · 边角一眼辨认</text>
          </svg>
        )}

        {/* 136. 认识厘米及用厘米量 */}
        {topic.animationType === 'measuring-centimeters' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fefce8" stroke="#fef08a" strokeWidth="1" />
            <rect x="34" y="52" width="92" height="16" rx="2" fill="#fde047" stroke="#ca8a04" strokeWidth="1.2" />
            {[42, 56, 70, 84, 98, 112].map((x, i) => (
              <g key={x}>
                <line x1={x} y1="52" x2={x} y2="59" stroke="#713f12" strokeWidth="1.1" />
                <text x={x} y="66" textAnchor="middle" fontSize="6" fill="#713f12">{i}</text>
              </g>
            ))}
            <rect x="56" y="34" width="56" height="10" rx="3" fill="#ef4444" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#854d0e">0刻度对齐 · 断尺终点减起点</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#a16207" fontWeight="bold">5 − 1 = 4 cm · 几大格就是几厘米</text>
          </svg>
        )}

        {/* 137. 除法的意义 */}
        {topic.animationType === 'meaning-of-division' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fdf2f8" stroke="#fbcfe8" strokeWidth="1" />
            {[48, 80, 112].map((cx) => (
              <g key={cx}>
                <ellipse cx={cx} cy="56" rx="13" ry="6" fill="#ffffff" stroke="#ec4899" strokeWidth="1.3" />
                <circle cx={cx - 4} cy="48" r="3" fill="#ef4444" />
                <circle cx={cx + 4} cy="48" r="3" fill="#ef4444" />
                <circle cx={cx} cy="42" r="3" fill="#ef4444" />
              </g>
            ))}
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9d174d">平均分双模型 · 等分除 vs 包含除</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#be185d" fontWeight="bold">被除数 ÷ 除数 = 商 · 彻底懂除法</text>
          </svg>
        )}

        {/* 138. 直角、锐角、钝角 */}
        {topic.animationType === 'acute-right-obtuse-angles' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <polyline points="42,64 42,40 62,64" fill="none" stroke="#16a34a" strokeWidth="1.8" />
            <polyline points="74,40 74,64 96,64" fill="none" stroke="#2563eb" strokeWidth="1.8" />
            <rect x="74" y="57" width="7" height="7" fill="none" stroke="#2563eb" strokeWidth="1.2" />
            <polyline points="104,44 114,64 130,64" fill="none" stroke="#dc2626" strokeWidth="1.8" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">锐角 &lt; 直角(90°) &lt; 钝角</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#1d4ed8" fontWeight="bold">三角尺比一比 · 与边长无关</text>
          </svg>
        )}

        {/* 139. 长方形和正方形的面积 */}
        {topic.animationType === 'rectangle-square-area' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
            <rect x="44" y="31" width="72" height="36" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
            {[56, 68, 80, 92, 104].map((x) => (
              <line key={x} x1={x} y1="31" x2={x} y2="67" stroke="#86efac" strokeWidth="1" />
            ))}
            {[43, 55].map((y) => (
              <line key={y} x1="44" y1={y} x2="116" y2={y} stroke="#86efac" strokeWidth="1" />
            ))}
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#166534">铺满 1cm² 方格 · 每行 × 行数</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#15803d" fontWeight="bold">面积 = 长 × 宽 · 正方形 = 边 × 边</text>
          </svg>
        )}

        {/* 140. 同分母分数的加减法 */}
        {topic.animationType === 'same-denominator-fractions' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fffbeb" stroke="#fde68a" strokeWidth="1" />
            <circle cx="56" cy="49" r="16" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
            <path d="M 56 49 L 56 33 A 16 16 0 0 1 72 49 Z" fill="#3b82f6" />
            <text x="80" y="53" textAnchor="middle" fontSize="11" fontWeight="900" fill="#b45309">+</text>
            <circle cx="104" cy="49" r="16" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
            <path d="M 104 49 L 104 33 A 16 16 0 0 1 120 49 L 104 49 Z" fill="#f97316" />
            <path d="M 104 49 L 120 49 A 16 16 0 0 1 104 65 Z" fill="#f97316" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#92400e">披萨切法不变 · 只加分子块数</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#b45309" fontWeight="bold">分母不变 · 告别分母相加错题</text>
          </svg>
        )}

        {/* 141. 三角形的三边关系 */}
        {topic.animationType === 'triangle-inequality' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#faf5ff" stroke="#e9d5ff" strokeWidth="1" />
            <line x1="42" y1="64" x2="118" y2="64" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
            <line x1="42" y1="64" x2="76" y2="33" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
            <line x1="118" y1="64" x2="76" y2="33" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#6b21a8">任意两边之和 &gt; 第三边</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#7c3aed" fontWeight="bold">三根木棒搭三角 · 速判能否围成</text>
          </svg>
        )}

        {/* 142. 三角形的内角和 */}
        {topic.animationType === 'triangle-angle-sum' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fdf2f8" stroke="#fbcfe8" strokeWidth="1" />
            <polygon points="80,29 46,64 114,64" fill="#ffffff" stroke="#db2777" strokeWidth="1.5" />
            <path d="M 80 29 L 73 36 A 10 10 0 0 0 87 36 Z" fill="#ef4444" fillOpacity="0.65" />
            <path d="M 46 64 L 56 64 A 10 10 0 0 0 53 57 Z" fill="#3b82f6" fillOpacity="0.65" />
            <path d="M 114 64 L 107 57 A 10 10 0 0 0 104 64 Z" fill="#22c55e" fillOpacity="0.65" />
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9d174d">撕角拼平角 · ∠A+∠B+∠C=180°</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#be185d" fontWeight="bold">无论大小胖瘦 · 恒等于 180°</text>
          </svg>
        )}

        {/* 143. 角的度量 */}
        {topic.animationType === 'angle-measurement-protractor' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <path d="M 48 64 A 32 32 0 0 1 112 64 Z" fill="#fef08a" fillOpacity="0.65" stroke="#ca8a04" strokeWidth="1.2" />
            <line x1="80" y1="64" x2="112" y2="64" stroke="#2563eb" strokeWidth="1.8" />
            <line x1="80" y1="64" x2="98" y2="38" stroke="#ef4444" strokeWidth="1.8" />
            <circle cx="80" cy="64" r="2.2" fill="#dc2626" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">量角器两重合 · 破除看反内外圈</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#1d4ed8" fontWeight="bold">中心对顶点 · 零线对一边</text>
          </svg>
        )}

        {/* 144. 轴对称 */}
        {topic.animationType === 'axial-symmetry-folding' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fdf2f8" stroke="#fbcfe8" strokeWidth="1" />
            <line x1="80" y1="26" x2="80" y2="70" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 2" />
            <polygon points="80,32 54,48 66,64 80,64" fill="#3b82f6" fillOpacity="0.35" stroke="#2563eb" strokeWidth="1.3" />
            <polygon points="80,32 106,48 94,64 80,64" fill="#ec4899" fillOpacity="0.35" stroke="#db2777" strokeWidth="1.3" />
            <line x1="54" y1="48" x2="106" y2="48" stroke="#64748b" strokeWidth="1" strokeDasharray="2 2" />
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9d174d">沿对称轴对折重合 · 等距垂直</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#be185d" fontWeight="bold">对称点连线垂直于对称轴</text>
          </svg>
        )}

        {/* 145. 小数点移动引起的大小变化 */}
        {topic.animationType === 'decimal-point-shift' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1" />
            {[42, 62, 82, 102].map((x, idx) => (
              <rect key={x} x={x} y="34" width="18" height="26" rx="3" fill="#ffffff" stroke="#14b8a6" strokeWidth="1.1" />
            ))}
            <text x="51" y="51" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f766e">0</text>
            <text x="71" y="51" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f766e">3</text>
            <text x="91" y="51" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f766e">5</text>
            <text x="111" y="51" textAnchor="middle" fontSize="11" fontWeight="800" fill="#16a34a">0</text>
            <circle cx="61" cy="57" r="2.2" fill="#94a3b8" />
            <path d="M 61 61 Q 81 71 101 61" fill="none" stroke="#ef4444" strokeWidth="1.4" />
            <circle cx="101" cy="57" r="2.5" fill="#ef4444" />
            <text x="80" y="23" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#115e59">右移变大乘十百千 · 左移变小</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#0f766e" fontWeight="bold">0.35 × 100 = 35 · 空位补 0</text>
          </svg>
        )}

        {/* 146. 分数的基本性质 */}
        {topic.animationType === 'equivalent-fractions-property' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fffbeb" stroke="#fde68a" strokeWidth="1" />
            <rect x="40" y="32" width="40" height="14" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="1" />
            <rect x="80" y="32" width="40" height="14" fill="#ffffff" stroke="#1d4ed8" strokeWidth="1" />
            <rect x="40" y="52" width="40" height="14" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="1" />
            <rect x="80" y="52" width="40" height="14" fill="#ffffff" stroke="#1d4ed8" strokeWidth="1" />
            <line x1="60" y1="52" x2="60" y2="66" stroke="#ffffff" strokeWidth="1.2" />
            <line x1="100" y1="52" x2="100" y2="66" stroke="#1d4ed8" strokeWidth="1" />
            <line x1="80" y1="28" x2="80" y2="70" stroke="#ef4444" strokeWidth="1.4" strokeDasharray="2 2" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#92400e">分子分母同乘同除 · 大小不变</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#b45309" fontWeight="bold">1/2 = 2/4 = 4/8 · 约分通分基石</text>
          </svg>
        )}

        {/* 147. 梯形的面积 */}
        {topic.animationType === 'trapezoid-area-derivation' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
            <polygon points="56,34 80,34 94,64 42,64" fill="#93c5fd" stroke="#2563eb" strokeWidth="1.3" />
            <polygon points="80,34 118,34 104,64 94,64" fill="#fdba74" stroke="#ea580c" strokeWidth="1.3" strokeDasharray="3 2" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#166534">双拼旋转 180° · 变平行四边形</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#15803d" fontWeight="bold">S = (上底 + 下底) × 高 ÷ 2</text>
          </svg>
        )}

        {/* 148. 异分母分数加减法 */}
        {topic.animationType === 'unlike-denominator-fractions' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <rect x="38" y="34" width="28" height="28" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.2" />
            <rect x="38" y="34" width="14" height="28" fill="#3b82f6" fillOpacity="0.65" />
            <line x1="38" y1="43" x2="66" y2="43" stroke="#1e40af" strokeWidth="0.8" strokeDasharray="2 1" />
            <line x1="38" y1="53" x2="66" y2="53" stroke="#1e40af" strokeWidth="0.8" strokeDasharray="2 1" />
            <text x="80" y="52" textAnchor="middle" fontSize="11" fontWeight="900" fill="#1d4ed8">+</text>
            <rect x="94" y="34" width="28" height="28" fill="#ffedd5" stroke="#ea580c" strokeWidth="1.2" />
            <rect x="94" y="34" width="28" height="9.5" fill="#f97316" fillOpacity="0.7" />
            <line x1="108" y1="34" x2="108" y2="62" stroke="#9a3412" strokeWidth="0.8" strokeDasharray="2 1" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">十字网格通分 · 统一小格再相加</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#1d4ed8" fontWeight="bold">1/2 + 1/3 = 3/6 + 2/6 = 5/6</text>
          </svg>
        )}

        {/* 149. 用有序数对确定位置 */}
        {topic.animationType === 'ordered-pair-coordinates' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
            {[46, 62, 78, 94, 110].map((x) => (
              <line key={x} x1={x} y1="28" x2={x} y2="66" stroke="#cbd5e1" strokeWidth="0.9" />
            ))}
            {[28, 41, 54, 66].map((y) => (
              <line key={y} x1="46" y1={y} x2="110" y2={y} stroke="#cbd5e1" strokeWidth="0.9" />
            ))}
            <circle cx="78" cy="41" r="4.5" fill="#2563eb" />
            <circle cx="94" cy="54" r="4" fill="#f97316" fillOpacity="0.7" />
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#166534">先列后行 · (2,3) ≠ (3,2)</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#15803d" fontWeight="bold">竖列横行 · 精准锁定坐标位置</text>
          </svg>
        )}

        {/* 150. 圆的周长 */}
        {topic.animationType === 'circle-circumference-pi' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fffbeb" stroke="#fde68a" strokeWidth="1" />
            <circle cx="52" cy="44" r="14" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
            <circle cx="52" cy="58" r="2.2" fill="#ef4444" />
            <line x1="36" y1="62" x2="124" y2="62" stroke="#64748b" strokeWidth="1.5" />
            <line x1="52" y1="62" x2="116" y2="62" stroke="#ef4444" strokeWidth="2.4" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#92400e">滚轮测周长 · 化曲为直看 π</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#b45309" fontWeight="bold">C = πd = 2πr · 约 3.14 倍直径</text>
          </svg>
        )}

        {/* 151. 一个数乘分数 */}
        {topic.animationType === 'fraction-multiplication-grid' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#faf5ff" stroke="#e9d5ff" strokeWidth="1" />
            <rect x="44" y="31" width="72" height="36" fill="#ffffff" stroke="#7c3aed" strokeWidth="1.2" />
            <rect x="44" y="31" width="48" height="36" fill="#93c5fd" fillOpacity="0.55" />
            <rect x="44" y="31" width="48" height="18" fill="#f97316" fillOpacity="0.6" />
            <line x1="68" y1="31" x2="68" y2="67" stroke="#7c3aed" strokeWidth="0.9" />
            <line x1="92" y1="31" x2="92" y2="67" stroke="#7c3aed" strokeWidth="0.9" />
            <line x1="44" y1="49" x2="116" y2="49" stroke="#7c3aed" strokeWidth="0.9" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#6b21a8">折纸双涂色 · 求几分之几是多少</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#7c3aed" fontWeight="bold">分子×分子 · 分母×分母</text>
          </svg>
        )}

        {/* 152. 认识负数 */}
        {topic.animationType === 'negative-numbers-numberline' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1" />
            <line x1="36" y1="50" x2="124" y2="50" stroke="#475569" strokeWidth="1.6" />
            <polygon points="124,50 119,47 119,53" fill="#475569" />
            <circle cx="80" cy="50" r="3" fill="#0f172a" />
            <text x="80" y="64" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0f172a">0</text>
            <circle cx="52" cy="50" r="3.2" fill="#2563eb" />
            <text x="52" y="42" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#1d4ed8">-10</text>
            <circle cx="106" cy="50" r="3.2" fill="#ef4444" />
            <text x="106" y="42" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#dc2626">+8</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#115e59">以 0 为分界 · 越往左数值越小</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#0f766e" fontWeight="bold">-10℃ &lt; -2℃ · 相反意义的量</text>
          </svg>
        )}

        {/* 153. 分数除法 */}
        {topic.animationType === 'fraction-division-reciprocal' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <circle cx="58" cy="49" r="15" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.2" />
            <path d="M 58 49 L 58 34 A 15 15 0 1 1 45 56 Z" fill="#3b82f6" fillOpacity="0.8" />
            <text x="83" y="53" textAnchor="middle" fontSize="11" fontWeight="900" fill="#ea580c">÷</text>
            <circle cx="108" cy="49" r="15" fill="#fff7ed" stroke="#ea580c" strokeWidth="1.2" />
            <path d="M 108 49 L 108 34 A 15 15 0 0 1 121 41 Z" fill="#f97316" fillOpacity="0.85" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">包含除切块 · 除以分数等于乘倒数</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#1d4ed8" fontWeight="bold">2/3 ÷ 1/6 = 2/3 × 6 = 4</text>
          </svg>
        )}

        {/* 154. 百分数的意义 */}
        {topic.animationType === 'percentage-meaning-grid' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
            <rect x="42" y="31" width="36" height="36" fill="#ffffff" stroke="#16a34a" strokeWidth="1.2" />
            <rect x="42" y="40" width="36" height="27" fill="#22c55e" fillOpacity="0.7" />
            <text x="103" y="55" textAnchor="middle" fontSize="15" fontWeight="900" fill="#15803d">75%</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#166534">百格方阵 · 表示两数倍数关系</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#15803d" fontWeight="bold">75% = 75/100 · 不能带单位</text>
          </svg>
        )}

        {/* 155. 比例的意义和基本性质 */}
        {topic.animationType === 'proportion-cross-product' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fffbeb" stroke="#fde68a" strokeWidth="1" />
            <rect x="40" y="38" width="22" height="17" rx="2" fill="#93c5fd" stroke="#2563eb" strokeWidth="1.3" />
            <text x="72" y="50" textAnchor="middle" fontSize="11" fontWeight="900" fill="#b45309">=</text>
            <rect x="82" y="32" width="36" height="28" rx="2" fill="#fde047" stroke="#ca8a04" strokeWidth="1.3" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#92400e">照片不变形 · 内项积 = 外项积</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#b45309" fontWeight="bold">4 : 3 = 8 : 6 · 4×6 = 3×8</text>
          </svg>
        )}

        {/* 156. 正比例 */}
        {topic.animationType === 'direct-proportion-graph' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#faf5ff" stroke="#e9d5ff" strokeWidth="1" />
            <line x1="44" y1="68" x2="118" y2="68" stroke="#64748b" strokeWidth="1.3" />
            <line x1="44" y1="28" x2="44" y2="68" stroke="#64748b" strokeWidth="1.3" />
            <line x1="44" y1="68" x2="114" y2="30" stroke="#7c3aed" strokeWidth="2.2" />
            <circle cx="67" cy="55" r="2.6" fill="#7c3aed" />
            <circle cx="91" cy="42" r="2.6" fill="#7c3aed" />
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#6b21a8">商(比值)一定 · 过原点射线</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#7c3aed" fontWeight="bold">y / x = k · 同增同减成直线</text>
          </svg>
        )}

        {/* 157. 反比例 */}
        {topic.animationType === 'inverse-proportion-curve' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fdf2f8" stroke="#fbcfe8" strokeWidth="1" />
            <line x1="44" y1="68" x2="118" y2="68" stroke="#64748b" strokeWidth="1.3" />
            <line x1="44" y1="28" x2="44" y2="68" stroke="#64748b" strokeWidth="1.3" />
            <path d="M 52 31 Q 63 57 115 63" fill="none" stroke="#db2777" strokeWidth="2.2" />
            <circle cx="60" cy="46" r="2.5" fill="#db2777" />
            <circle cx="84" cy="58" r="2.5" fill="#db2777" />
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9d174d">乘积一定 · 光滑弯曲双曲线</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#be185d" fontWeight="bold">x × y = k · 此消彼长积不变</text>
          </svg>
        )}

        {/* 158. 东北、东南、西北、西南 */}
        {topic.animationType === 'eight-compass-directions' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <circle cx="80" cy="49" r="21" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.2" />
            <line x1="80" y1="28" x2="80" y2="70" stroke="#cbd5e1" strokeWidth="1" />
            <line x1="59" y1="49" x2="101" y2="49" stroke="#cbd5e1" strokeWidth="1" />
            <line x1="65" y1="34" x2="95" y2="64" stroke="#f59e0b" strokeWidth="1.3" strokeDasharray="2 2" />
            <line x1="95" y1="34" x2="65" y2="64" stroke="#ef4444" strokeWidth="1.8" />
            <circle cx="80" cy="49" r="2.5" fill="#1d4ed8" />
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">八方位罗盘 · 东北↔西南对调</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#1d4ed8" fontWeight="bold">找准“的”字前中心 · 互换取反</text>
          </svg>
        )}

        {/* 159. 商不变的规律 */}
        {topic.animationType === 'quotient-invariance-law' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fffbeb" stroke="#fde68a" strokeWidth="1" />
            <text x="80" y="42" textAnchor="middle" fontSize="11" fontWeight="900" fill="#b45309">840 ÷ 50 = 16</text>
            <line x1="57" y1="33" x2="63" y2="43" stroke="#ef4444" strokeWidth="1.5" />
            <line x1="87" y1="33" x2="93" y2="43" stroke="#ef4444" strokeWidth="1.5" />
            <text x="80" y="61" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#dc2626">余数 = 40 (不是 4!)</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#92400e">同乘同除商不变 · 划 0 陷阱</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#b45309" fontWeight="bold">划掉几个 0 · 余数末尾补回几个 0</text>
          </svg>
        )}

        {/* 160. 长方体和正方体的体积 */}
        {topic.animationType === 'cuboid-volume-blocks' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
            <polygon points="56,36 80,27 104,36 80,45" fill="#86efac" stroke="#16a34a" strokeWidth="1.2" />
            <polygon points="56,36 80,45 80,68 56,59" fill="#4ade80" stroke="#16a34a" strokeWidth="1.2" />
            <polygon points="104,36 80,45 80,68 104,59" fill="#22c55e" stroke="#16a34a" strokeWidth="1.2" />
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#166534">1cm³ 积木层层搭 · V = a×b×h</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#15803d" fontWeight="bold">每层个数 × 层数 · 底面积 × 高</text>
          </svg>
        )}

        {/* 161. 图形的旋转 */}
        {topic.animationType === 'geometric-rotation-90' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#faf5ff" stroke="#e9d5ff" strokeWidth="1" />
            <circle cx="72" cy="56" r="3" fill="#ef4444" />
            <polygon points="72,56 72,30 88,42" fill="#c4b5fd" stroke="#7c3aed" strokeWidth="1.2" strokeDasharray="2 2" />
            <polygon points="72,56 98,56 86,72" fill="#7c3aed" fillOpacity="0.65" stroke="#5b21b6" strokeWidth="1.3" />
            <path d="M 72 39 A 17 17 0 0 1 89 56" fill="none" stroke="#ef4444" strokeWidth="1.5" />
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#6b21a8">绕中心点 O 旋转 90°</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#7c3aed" fontWeight="bold">中心不动 · 抓关键直角边先转</text>
          </svg>
        )}

        {/* 162. 一个数除以小数 */}
        {topic.animationType === 'dividing-by-decimal' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1" />
            <text x="80" y="42" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0f766e">1.8 ÷ 0.25</text>
            <path d="M 60 47 Q 70 55 78 47" fill="none" stroke="#2563eb" strokeWidth="1.4" />
            <path d="M 97 47 Q 106 55 113 47" fill="none" stroke="#ef4444" strokeWidth="1.4" />
            <text x="80" y="65" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0284c7">➔ 180 ÷ 25 = 7.2</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#115e59">除数变整数 · 同步右移补 0</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#0f766e" fontWeight="bold">商不变搬移小数点 · 位数不够补 0</text>
          </svg>
        )}

        {/* 163. 七巧板 */}
        {topic.animationType === 'tangram-shapes-puzzle' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fdf2f8" stroke="#fbcfe8" strokeWidth="1" />
            <g transform="translate(59, 28)">
              <polygon points="0,0 42,0 21,21" fill="#ef4444" stroke="#ffffff" strokeWidth="1" />
              <polygon points="0,0 21,21 0,42" fill="#f59e0b" stroke="#ffffff" strokeWidth="1" />
              <polygon points="42,0 42,21 31.5,10.5" fill="#3b82f6" stroke="#ffffff" strokeWidth="1" />
              <polygon points="21,21 31.5,10.5 42,21 31.5,31.5" fill="#22c55e" stroke="#ffffff" strokeWidth="1" />
              <polygon points="21,21 31.5,31.5 10.5,31.5" fill="#a855f7" stroke="#ffffff" strokeWidth="1" />
              <polygon points="0,42 10.5,31.5 31.5,31.5 21,42" fill="#ec4899" stroke="#ffffff" strokeWidth="1" />
              <polygon points="21,42 42,21 42,42" fill="#14b8a6" stroke="#ffffff" strokeWidth="1" />
            </g>
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9d174d">7 块积木大变身 · 创意拼组</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#be185d" fontWeight="bold">5 个三角形 · 1 正方 · 1 平行四边</text>
          </svg>
        )}

        {/* 164. 毫米、分米和米的换算 */}
        {topic.animationType === 'length-units-mm-dm-km' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fefce8" stroke="#fef08a" strokeWidth="1" />
            <rect x="38" y="34" width="22" height="16" rx="3" fill="#fde047" stroke="#ca8a04" strokeWidth="1" />
            <rect x="64" y="42" width="22" height="16" rx="3" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
            <rect x="90" y="50" width="22" height="16" rx="3" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1" />
            <text x="49" y="45" textAnchor="middle" fontSize="8" fontWeight="800" fill="#713f12">m</text>
            <text x="75" y="53" textAnchor="middle" fontSize="8" fontWeight="800" fill="#713f12">dm</text>
            <text x="101" y="61" textAnchor="middle" fontSize="8" fontWeight="800" fill="#713f12">cm</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#854d0e">相邻十进制阶梯 · 降级 ×10 添 0</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#a16207" fontWeight="bold">1m = 10dm = 100cm = 1000mm</text>
          </svg>
        )}

        {/* 165. 含有小括号的两级运算 */}
        {topic.animationType === 'order-of-operations-parentheses' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <rect x="38" y="34" width="44" height="22" rx="6" fill="#fef08a" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="80" y="49" textAnchor="middle" fontSize="11" fontWeight="900" fill="#1e40af">(24 + 16) ÷ 4</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">先乘除后加减 · 小括号最优先</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#1d4ed8" fontWeight="bold">小括号一出场 · 括号里面先算</text>
          </svg>
        )}

        {/* 166. 搭配问题 */}
        {topic.animationType === 'outfit-combinations-pairing' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
            <circle cx="56" cy="35" r="5" fill="#ef4444" />
            <circle cx="104" cy="35" r="5" fill="#3b82f6" />
            {[46, 80, 114].map((x) => (
              <g key={x}>
                <line x1="56" y1="40" x2={x} y2="60" stroke="#f87171" strokeWidth="1.2" />
                <line x1="104" y1="40" x2={x} y2="60" stroke="#60a5fa" strokeWidth="1.2" strokeDasharray="2 2" />
                <circle cx={x} cy="64" r="5" fill="#16a34a" />
              </g>
            ))}
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#166534">有序连线法 · 不重不漏</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#15803d" fontWeight="bold">2 × 3 = 6 种 · 乘法搭配启蒙</text>
          </svg>
        )}

        {/* 167. 垂直与点到直线的距离 */}
        {topic.animationType === 'perpendicular-lines-distance' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#faf5ff" stroke="#e9d5ff" strokeWidth="1" />
            <line x1="36" y1="64" x2="124" y2="64" stroke="#64748b" strokeWidth="2" />
            <circle cx="80" cy="34" r="3" fill="#7c3aed" />
            <line x1="80" y1="34" x2="80" y2="64" stroke="#16a34a" strokeWidth="2" />
            <line x1="80" y1="34" x2="112" y2="64" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 2" />
            <rect x="80" y="57" width="7" height="7" fill="none" stroke="#ef4444" strokeWidth="1.2" />
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#6b21a8">点到直线 · 垂线段永远最短</text>
            <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#7c3aed" fontWeight="bold">垂直成 90° · 垂线段最短</text>
          </svg>
        )}

        {/* 168. 认识米及用米量 */}
        {topic.animationType === 'knowing-meters' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
            <rect x="34" y="34" width="92" height="14" rx="2" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
            {[0, 23, 46, 69, 92].map((dx) => (
              <line key={dx} x1={34 + dx} y1="34" x2={34 + dx} y2="42" stroke="#713f12" strokeWidth="1" />
            ))}
            <text x="80" y="23" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#166534">张开双臂约 1 米</text>
            <text x="80" y="65" textAnchor="middle" fontSize="8" fontWeight="900" fill="#15803d">1 米 = 100 厘米</text>
            <text x="80" y="82" textAnchor="middle" fontSize="6.5" fill="#16a34a" fontWeight="bold">长物用米 · 短物用厘米</text>
          </svg>
        )}

        {/* 169. 认识线段 */}
        {topic.animationType === 'line-segment-basics' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fefce8" stroke="#fde68a" strokeWidth="1" />
            <path d="M 40 38 Q 60 28 80 38 T 120 38" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 2" />
            <line x1="40" y1="60" x2="120" y2="60" stroke="#e11d48" strokeWidth="3" />
            <circle cx="40" cy="60" r="4" fill="#facc15" stroke="#b45309" strokeWidth="1.2" />
            <circle cx="120" cy="60" r="4" fill="#facc15" stroke="#b45309" strokeWidth="1.2" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#b45309">拉直毛线变线段</text>
            <text x="80" y="82" textAnchor="middle" fontSize="6.5" fill="#be123c" fontWeight="bold">直直的 · 两个端点 · 可测量</text>
          </svg>
        )}

        {/* 170. 乘法的初步认识 */}
        {topic.animationType === 'meaning-of-multiplication' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            {[36, 68, 100].map((x) => (
              <g key={x}>
                <rect x={x} y="30" width="24" height="28" rx="4" fill="#ffffff" stroke="#3b82f6" strokeWidth="1" />
                <circle cx={x + 8} cy="39" r="3" fill="#ef4444" />
                <circle cx={x + 16} cy="39" r="3" fill="#ef4444" />
                <circle cx={x + 8} cy="49" r="3" fill="#ef4444" />
                <circle cx={x + 16} cy="49" r="3" fill="#ef4444" />
              </g>
            ))}
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">几个相同加数连加</text>
            <text x="80" y="76" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#7c3aed">4+4+4 = 3 × 4</text>
          </svg>
        )}

        {/* 171. 乘加、乘减 */}
        {topic.animationType === 'multiply-add-subtract' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fff7ed" stroke="#fed7aa" strokeWidth="1" />
            {[34, 60, 86].map((x) => (
              <rect key={x} x={x} y="32" width="20" height="24" rx="3" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" />
            ))}
            <rect x="112" y="32" width="16" height="24" rx="3" fill="#ffedd5" stroke="#f97316" strokeWidth="1" strokeDasharray="2 2" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9a3412">先算乘法 · 再算加减</text>
            <text x="80" y="76" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#c2410c">3×4+2 = 4×4-2</text>
          </svg>
        )}

        {/* 172. 有余数的除法 */}
        {topic.animationType === 'division-with-remainder' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fef2f2" stroke="#fecaca" strokeWidth="1" />
            {[38, 66, 94].map((x) => (
              <circle key={x} cx={x + 8} cy="44" r="10" fill="#fee2e2" stroke="#ef4444" strokeWidth="1" />
            ))}
            <circle cx="122" cy="44" r="4" fill="#f59e0b" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#991b1b">余数必须比除数小</text>
            <text x="80" y="76" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#b91c1c">14 ÷ 4 = 3 …… 2</text>
          </svg>
        )}

        {/* 173. 7～9的乘法口诀 */}
        {topic.animationType === 'multiplication-table-7-to-9' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <rect x="38" y="30" width="48" height="30" rx="3" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1.2" />
            <rect x="88" y="30" width="34" height="30" rx="3" fill="#ffedd5" stroke="#f97316" strokeWidth="1.2" />
            <text x="62" y="49" textAnchor="middle" fontSize="8" fontWeight="800" fill="#1d4ed8">7×5</text>
            <text x="105" y="49" textAnchor="middle" fontSize="8" fontWeight="800" fill="#c2410c">7×3</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">拆格子推算 · 9的减法魔法</text>
            <text x="80" y="78" textAnchor="middle" fontSize="7" fontWeight="900" fill="#1d4ed8">7×8 = 35+21 = 56</text>
          </svg>
        )}

        {/* 174. 用2～6的乘法口诀求商 */}
        {topic.animationType === 'quotient-by-multiplication-table' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#faf5ff" stroke="#e9d5ff" strokeWidth="1" />
            <text x="80" y="23" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#6b21a8">想乘法 · 算除法</text>
            <text x="80" y="44" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#7c3aed">12 ÷ 3 = ( 4 )</text>
            <text x="80" y="61" textAnchor="middle" fontSize="8" fontWeight="800" fill="#059669">3 × ( 4 ) = 12</text>
            <text x="80" y="79" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#6b21a8">口诀：三（四）十二</text>
          </svg>
        )}

        {/* 175. 1000以内数的认识 */}
        {topic.animationType === 'numbers-within-1000' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fefce8" stroke="#fde68a" strokeWidth="1" />
            {[50, 80, 110].map((x, idx) => (
              <g key={x}>
                <line x1={x} y1="30" x2={x} y2="62" stroke="#92400e" strokeWidth="2" />
                <circle cx={x} cy="56" r="4" fill={['#ef4444', '#3b82f6', '#22c55e'][idx]} />
                <circle cx={x} cy="47" r="4" fill={['#ef4444', '#3b82f6', '#22c55e'][idx]} />
              </g>
            ))}
            <line x1="36" y1="62" x2="124" y2="62" stroke="#78350f" strokeWidth="3" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#92400e">计数器满十进一</text>
            <text x="80" y="79" textAnchor="middle" fontSize="7" fontWeight="900" fill="#b45309">10个一百是一千</text>
          </svg>
        )}

        {/* 176. 万以内数的大小比较 */}
        {topic.animationType === 'comparing-numbers-10000' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="1" />
            <rect x="34" y="34" width="38" height="22" rx="4" fill="#d1fae5" stroke="#059669" strokeWidth="1.2" />
            <rect x="88" y="34" width="38" height="22" rx="4" fill="#fee2e2" stroke="#ef4444" strokeWidth="1.2" />
            <text x="53" y="48" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#065f46">1000</text>
            <text x="80" y="49" textAnchor="middle" fontSize="11" fontWeight="900" fill="#d97706">&gt;</text>
            <text x="107" y="48" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#991b1b">999</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#065f46">先比位数 · 再比最高位</text>
            <text x="80" y="79" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#047857">数位对齐 · 逐位 PK</text>
          </svg>
        )}

        {/* 177. 分类与整理 */}
        {topic.animationType === 'classification-and-sorting' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fdf2f8" stroke="#fbcfe8" strokeWidth="1" />
            <circle cx="52" cy="54" r="6" fill="#ef4444" />
            <circle cx="52" cy="40" r="6" fill="#3b82f6" />
            <polygon points="80,48 73,60 87,60" fill="#eab308" />
            <polygon points="80,34 73,46 87,46" fill="#ef4444" />
            <rect x="102" y="48" width="12" height="12" rx="1" fill="#3b82f6" />
            <rect x="102" y="34" width="12" height="12" rx="1" fill="#eab308" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9d174d">按颜色分 vs 按形状分</text>
            <text x="80" y="79" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#be185d">标准变了 · 总数不变</text>
          </svg>
        )}

        {/* 178. 时、分、秒的进率 */}
        {topic.animationType === 'time-units-hms' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <circle cx="80" cy="48" r="20" fill="#ffffff" stroke="#2563eb" strokeWidth="2" />
            <line x1="80" y1="48" x2="80" y2="33" stroke="#1e40af" strokeWidth="2" strokeLinecap="round" />
            <line x1="80" y1="48" x2="92" y2="48" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
            <line x1="80" y1="48" x2="90" y2="56" stroke="#ef4444" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="80" cy="48" r="2" fill="#ef4444" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">60 进制 · 三针联动</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#1d4ed8">1时=60分 · 1分=60秒</text>
          </svg>
        )}

        {/* 179. 万以内数的组成 */}
        {topic.animationType === 'composition-of-10000' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#faf5ff" stroke="#e9d5ff" strokeWidth="1" />
            <rect x="34" y="34" width="20" height="20" rx="3" fill="#a855f7" />
            <rect x="59" y="36" width="18" height="18" rx="3" fill="#3b82f6" />
            <rect x="82" y="38" width="16" height="16" rx="3" fill="#22c55e" />
            <rect x="103" y="40" width="14" height="14" rx="3" fill="#f97316" />
            <text x="44" y="47" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#fff">千</text>
            <text x="68" y="48" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#fff">百</text>
            <text x="90" y="49" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#fff">十</text>
            <text x="110" y="50" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#fff">个</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#6b21a8">千百十个 · 空位补 0</text>
            <text x="80" y="79" textAnchor="middle" fontSize="7" fontWeight="900" fill="#7c3aed">3405 = 3000+400+5</text>
          </svg>
        )}

        {/* 180. 加减法各部分间的关系 */}
        {topic.animationType === 'addition-subtraction-relations' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="1" />
            <rect x="36" y="34" width="48" height="16" rx="3" fill="#3b82f6" />
            <rect x="86" y="34" width="38" height="16" rx="3" fill="#10b981" />
            <text x="60" y="45" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#fff">部分 A</text>
            <text x="105" y="45" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#fff">部分 B</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#065f46">一图三式 · 互逆验算</text>
            <text x="80" y="79" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#047857">加数+加数=和 · 和-加数=加数</text>
          </svg>
        )}

        {/* 181. 数量间的乘除关系 */}
        {topic.animationType === 'multiplication-division-relations' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fff7ed" stroke="#fed7aa" strokeWidth="1" />
            <polygon points="80,28 50,62 110,62" fill="#ffedd5" stroke="#f97316" strokeWidth="1.5" />
            <text x="80" y="42" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#c2410c">总数</text>
            <text x="64" y="58" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#9a3412">每份</text>
            <text x="96" y="58" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#9a3412">份数</text>
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9a3412">乘除万能三角 · 知二求一</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#c2410c">每份数 × 份数 = 总数</text>
          </svg>
        )}

        {/* 182. 几百几十的口算加法 */}
        {topic.animationType === 'hundreds-tens-addition' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fefce8" stroke="#fde68a" strokeWidth="1" />
            <text x="80" y="23" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#92400e">看成几十个十 · 满十进一</text>
            <text x="80" y="46" textAnchor="middle" fontSize="10" fontWeight="900" fill="#b45309">380 + 550 = 930</text>
            <text x="80" y="64" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#059669">38个十 + 55个十 = 93个十</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#a16207">别忘进位 1 和末尾 0</text>
          </svg>
        )}

        {/* 183. 九九乘法表全景图 */}
        {topic.animationType === 'multiplication-table-9x9' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            {[0, 1, 2, 3].map((row) =>
              Array.from({ length: row + 1 }, (_, col) => (
                <rect
                  key={`${row}-${col}`}
                  x={42 + col * 18}
                  y={28 + row * 11}
                  width="15"
                  height="9"
                  rx="2"
                  fill={row === col ? '#fef08a' : '#dbeafe'}
                  stroke={row === col ? '#f59e0b' : '#3b82f6'}
                  strokeWidth="0.8"
                />
              ))
            )}
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">阶梯 45 句 · 对称省一半</text>
            <text x="80" y="82" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#1d4ed8">九九乘法表 · 背诵诀窍</text>
          </svg>
        )}

        {/* 184. 十九以内乘法表（19×19速算表） */}
        {topic.animationType === 'multiplication-table-19x19' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#faf5ff" stroke="#e9d5ff" strokeWidth="1" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#6b21a8">11×11 ~ 19×19 印度速算</text>
            <rect x="38" y="28" width="84" height="22" rx="4" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="1" />
            <text x="80" y="42" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#5b21b6">14 × 17 = 238</text>
            <text x="80" y="64" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#059669">(14+7)×10 + 4×7</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#7c3aed">加尾添0 · 再加尾乘尾</text>
          </svg>
        )}

        {/* 185. 用7～9的乘法口诀求商 */}
        {topic.animationType === 'quotient-table-7-to-9' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <text x="80" y="23" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">看除数 · 召唤大口诀</text>
            <text x="80" y="45" textAnchor="middle" fontSize="10" fontWeight="900" fill="#2563eb">56 ÷ 8 = ( 7 )</text>
            <text x="80" y="63" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#d97706">口诀：七八五十六</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#1d4ed8">7~9 表内除法速算</text>
          </svg>
        )}

        {/* 186. 有余数除法的应用（进一法 vs 去尾法） */}
        {topic.animationType === 'remainder-division-applications' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fef2f2" stroke="#fecaca" strokeWidth="1" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#991b1b">同算式 22÷4=5……2</text>
            <rect x="33" y="29" width="44" height="32" rx="4" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" />
            <text x="55" y="43" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1d4ed8">租船进一</text>
            <text x="55" y="55" textAnchor="middle" fontSize="8" fontWeight="900" fill="#1e40af">5+1=6</text>
            <rect x="83" y="29" width="44" height="32" rx="4" fill="#ffedd5" stroke="#f97316" strokeWidth="1" />
            <text x="105" y="43" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#c2410c">买面包去尾</text>
            <text x="105" y="55" textAnchor="middle" fontSize="8" fontWeight="900" fill="#9a3412">最多 5 个</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#b91c1c">生活场景决定加 1 或舍去</text>
          </svg>
        )}

        {/* 187. 几百几十的口算减法 */}
        {topic.animationType === 'hundreds-tens-subtraction' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fff7ed" stroke="#fed7aa" strokeWidth="1" />
            <text x="80" y="23" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9a3412">退位借 1 当 10 · 别忘减 1</text>
            <text x="80" y="46" textAnchor="middle" fontSize="10" fontWeight="900" fill="#c2410c">550 − 380 = 170</text>
            <text x="80" y="64" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#059669">55个十 − 38个十 = 17个十</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#ea580c">转化口算 · 准确不丢 0</text>
          </svg>
        )}

        {/* 188. 加法的估算 */}
        {topic.animationType === 'addition-estimation' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="1" />
            <text x="80" y="23" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#065f46">钱够不够 · 往大估 / 往小估</text>
            <text x="80" y="45" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#047857">298+195 &lt; 300+200</text>
            <text x="80" y="63" textAnchor="middle" fontSize="8" fontWeight="800" fill="#15803d">带 500 元肯定够！</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#059669">同向估算 · 一秒判断</text>
          </svg>
        )}

        {/* 189. 寻找、测量、运用身体尺 */}
        {topic.animationType === 'body-rulers-measurement' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fefce8" stroke="#fde68a" strokeWidth="1" />
            <text x="80" y="23" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#92400e">随身自带的 4 把身体尺</text>
            <text x="54" y="46" textAnchor="middle" fontSize="8" fontWeight="800" fill="#2563eb">1拃≈14cm</text>
            <text x="106" y="46" textAnchor="middle" fontSize="8" fontWeight="800" fill="#059669">1步≈50cm</text>
            <text x="54" y="64" textAnchor="middle" fontSize="8" fontWeight="800" fill="#d97706">1脚≈20cm</text>
            <text x="106" y="64" textAnchor="middle" fontSize="8" fontWeight="800" fill="#7c3aed">1庹≈120cm</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#b45309">因物选尺 · 估测实战</text>
          </svg>
        )}

        {/* 190. 三位数笔算加法（连续进位） */}
        {topic.animationType === 'three-digit-addition-carry' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <text x="80" y="23" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">满十进一 · 连续进位竖式</text>
            <text x="80" y="47" textAnchor="middle" fontSize="10" fontWeight="900" fill="#2563eb">445 + 298 = 743</text>
            <text x="80" y="65" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#dc2626">个位十位双进位小“1”</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#1d4ed8">数位对齐 · 交换验算</text>
          </svg>
        )}

        {/* 191. 三位数笔算减法（隔位退位） */}
        {topic.animationType === 'three-digit-subtraction-borrow' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fef2f2" stroke="#fecaca" strokeWidth="1" />
            <text x="80" y="23" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#991b1b">隔位退位 · 0上有点看作9</text>
            <text x="80" y="47" textAnchor="middle" fontSize="10" fontWeight="900" fill="#dc2626">403 − 158 = 245</text>
            <text x="80" y="65" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#b45309">百位借1 → 十位变10借1剩9</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#b91c1c">差 + 减数 = 被减数验算</text>
          </svg>
        )}

        {/* 192. 逐层分类 */}
        {topic.animationType === 'hierarchical-classification' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#faf5ff" stroke="#e9d5ff" strokeWidth="1" />
            <circle cx="80" cy="30" r="5" fill="#7c3aed" />
            <line x1="80" y1="35" x2="55" y2="48" stroke="#8b5cf6" strokeWidth="1.5" />
            <line x1="80" y1="35" x2="105" y2="48" stroke="#8b5cf6" strokeWidth="1.5" />
            <circle cx="55" cy="51" r="4" fill="#3b82f6" />
            <circle cx="105" cy="51" r="4" fill="#ef4444" />
            <line x1="55" y1="55" x2="44" y2="66" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="55" y1="55" x2="66" y2="66" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="105" y1="55" x2="94" y2="66" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="105" y1="55" x2="116" y2="66" stroke="#94a3b8" strokeWidth="1.2" />
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#6b21a8">两层分类树 · 顺序互换结果同</text>
            <text x="80" y="82" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#7c3aed">先分大类 · 再分小类</text>
          </svg>
        )}

        {/* 193. 用乘法解决购物问题 */}
        {topic.animationType === 'multiplication-shopping-problems' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="1" />
            <text x="80" y="23" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#065f46">文具店购物 · 总价与找零</text>
            <text x="80" y="46" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#047857">单价 × 数量 = 总价</text>
            <text x="80" y="64" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#059669">5元 × 4本 = 20元</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#065f46">付出的钱 − 总价 = 找回</text>
          </svg>
        )}

        {/* 194. 解决连续两问的问题 */}
        {topic.animationType === 'two-step-linked-problems' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fff7ed" stroke="#fed7aa" strokeWidth="1" />
            <rect x="33" y="34" width="38" height="24" rx="5" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1.2" />
            <text x="52" y="49" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#1d4ed8">第一问</text>
            <line x1="73" y1="46" x2="87" y2="46" stroke="#f97316" strokeWidth="2" />
            <rect x="89" y="34" width="38" height="24" rx="5" fill="#ffedd5" stroke="#f97316" strokeWidth="1.2" />
            <text x="108" y="49" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#c2410c">第二问</text>
            <text x="80" y="23" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9a3412">接力棒思维 · 连续两问</text>
            <text x="80" y="79" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#c2410c">第一问答案 → 第二问条件</text>
          </svg>
        )}

        {/* 195. 认识时间（几时几分） */}
        {topic.animationType === 'reading-time-minutes' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <circle cx="62" cy="52" r="20" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.6" />
            <line x1="62" y1="52" x2="71" y2="43" stroke="#1e40af" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="62" y1="52" x2="55" y2="36" stroke="#ef4444" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="62" cy="52" r="2" fill="#1e3a8a" />
            <rect x="88" y="41" width="40" height="20" rx="4" fill="#1e293b" />
            <text x="108" y="54" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#38bdf8">4:55</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">5分5分数 · 几时几分</text>
            <text x="80" y="83" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#dc2626">时针过几是几时 · 不误读</text>
          </svg>
        )}

        {/* 196. 10000以内数的认识 */}
        {topic.animationType === 'numbers-within-10000' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f5f3ff" stroke="#ddd6fe" strokeWidth="1" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#5b21b6">10个一千是一万 · 含0读写</text>
            <text x="80" y="47" textAnchor="middle" fontSize="13" fontWeight="900" fill="#4f46e5">3 0 0 5</text>
            <text x="80" y="64" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#dc2626">读作：三千零五</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#6d28d9">中间双0读一个 · 末尾0不读</text>
          </svg>
        )}

        {/* 197. 整百、整千数加减法 */}
        {topic.animationType === 'whole-hundreds-thousands-add-sub' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#ecfeff" stroke="#a5f3fc" strokeWidth="1" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#0e7490">整百整千口算 · 换计数单位</text>
            <text x="80" y="46" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#0284c7">900 + 600 = 1500</text>
            <text x="80" y="64" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#0f766e">9个百 + 6个百 = 15个百</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#0369a1">转化20以内加减 · 零不错</text>
          </svg>
        )}

        {/* 198. 选择一种运算解决问题（乘法 vs 加法） */}
        {topic.animationType === 'choosing-add-or-multiply' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fffbeb" stroke="#fde68a" strokeWidth="1" />
            <rect x="33" y="30" width="42" height="36" rx="4" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" />
            <text x="54" y="45" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#1d4ed8">4 × 5</text>
            <text x="54" y="58" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#2563eb">4个5同</text>
            <rect x="85" y="30" width="42" height="36" rx="4" fill="#ffedd5" stroke="#f97316" strokeWidth="1" />
            <text x="106" y="45" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#c2410c">4 + 5</text>
            <text x="106" y="58" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#ea580c">4和5异</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#92400e">画图辨乘法还是加法</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#b45309">每排相同用× · 不同用+</text>
          </svg>
        )}

        {/* 199. 设计导游路线（校园小导游） */}
        {topic.animationType === 'campus-guide-route' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
            <polyline points="52,66 52,44 82,44 108,32" fill="none" stroke="#16a34a" strokeWidth="2.2" strokeDasharray="3 2" />
            <circle cx="52" cy="66" r="3.5" fill="#ef4444" />
            <circle cx="52" cy="44" r="3" fill="#22c55e" />
            <circle cx="82" cy="44" r="3" fill="#22c55e" />
            <circle cx="108" cy="32" r="3.5" fill="#2563eb" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#166534">校园小导游 · 上北下南左西右东</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#15803d">规划路线写导游词 · 返程反转</text>
          </svg>
        )}

        {/* 200. 平均分（等分） */}
        {topic.animationType === 'equal-sharing-division' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fff7ed" stroke="#fed7aa" strokeWidth="1" />
            {[50, 80, 110].map((cx) => (
              <g key={cx}>
                <ellipse cx={cx} cy="58" rx="12" ry="5" fill="#ffffff" stroke="#f97316" strokeWidth="1.2" />
                <circle cx={cx - 4} cy="50" r="3" fill="#fb923c" />
                <circle cx={cx + 4} cy="50" r="3" fill="#fb923c" />
                <circle cx={cx} cy="44" r="3" fill="#fb923c" />
              </g>
            ))}
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9a3412">按指定份数平均分（等分）</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#c2410c">总数 ÷ 份数 = 每份数</text>
          </svg>
        )}

        {/* 201. 平均分（包含） */}
        {topic.animationType === 'equal-grouping-division' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
            {[36, 66, 96].map((x) => (
              <g key={x}>
                <rect x={x} y="36" width="26" height="28" rx="6" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.2" strokeDasharray="3 2" />
                <circle cx={x + 8} cy="50" r="3.5" fill="#f59e0b" />
                <circle cx={x + 18} cy="50" r="3.5" fill="#f59e0b" />
              </g>
            ))}
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#166534">每几个一份圈一圈（包含）</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#15803d">总数 ÷ 每份数 = 份数</text>
          </svg>
        )}

        {/* 202. 除法的基本应用 */}
        {topic.animationType === 'basic-division-applications' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <rect x="33" y="32" width="42" height="32" rx="5" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" />
            <text x="54" y="46" textAnchor="middle" fontSize="8" fontWeight="900" fill="#1d4ed8">15÷3=5</text>
            <text x="54" y="58" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#2563eb">求每份</text>
            <rect x="85" y="32" width="42" height="32" rx="5" fill="#dcfce7" stroke="#22c55e" strokeWidth="1" />
            <text x="106" y="46" textAnchor="middle" fontSize="8" fontWeight="900" fill="#15803d">15÷5=3</text>
            <text x="106" y="58" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#16a34a">求份数</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">两类除法应用 · 单位不写错</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#1d4ed8">同用一句口诀 · 乘法反向验</text>
          </svg>
        )}

        {/* 203. 表内乘、除法综合运用 */}
        {topic.animationType === 'mul-div-mixed-problems' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f5f3ff" stroke="#ddd6fe" strokeWidth="1" />
            <rect x="33" y="36" width="26" height="22" rx="4" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" />
            <text x="46" y="50" textAnchor="middle" fontSize="7" fontWeight="800" fill="#1d4ed8">条件</text>
            <rect x="67" y="36" width="26" height="22" rx="4" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.2" />
            <text x="80" y="50" textAnchor="middle" fontSize="7" fontWeight="800" fill="#6d28d9">桥梁</text>
            <rect x="101" y="36" width="26" height="22" rx="4" fill="#dcfce7" stroke="#22c55e" strokeWidth="1" />
            <text x="114" y="50" textAnchor="middle" fontSize="7" fontWeight="800" fill="#15803d">答案</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#5b21b6">乘除两步应用 · 找中间桥梁</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#6d28d9">先乘后除求总数 · 先除后乘求1份</text>
          </svg>
        )}

        {/* 204. 用估量解决问题 */}
        {topic.animationType === 'length-estimation-solving' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fefce8" stroke="#fde047" strokeWidth="1" />
            <line x1="56" y1="68" x2="56" y2="30" stroke="#475569" strokeWidth="2.2" />
            <polygon points="56,30 74,36 56,42" fill="#ef4444" />
            <text x="104" y="46" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#b45309">13 米？</text>
            <text x="104" y="62" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#64748b">13 厘米？</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#92400e">厘米还是米 · 参照物比一比</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#a16207">1米=100厘米 · 告别单位笑话</text>
          </svg>
        )}

        {/* 205. 我与时间的故事 */}
        {topic.animationType === 'elapsed-time-daily-story' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <line x1="36" y1="56" x2="124" y2="56" stroke="#64748b" strokeWidth="1.5" />
            <path d="M 42 56 Q 62 34 82 56" fill="none" stroke="#2563eb" strokeWidth="1.8" />
            <path d="M 82 56 Q 100 38 118 56" fill="none" stroke="#f97316" strokeWidth="1.8" />
            <circle cx="82" cy="56" r="2.8" fill="#f59e0b" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">计算经过时间 · 整点搭桥法</text>
            <text x="80" y="70" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1d4ed8">9:40 → 10:00 → 10:15 (35分)</text>
            <text x="80" y="83" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#0369a1">1时=60分 · 不按100借位</text>
          </svg>
        )}

        {/* 206. 我的时间小书 */}
        {topic.animationType === 'my-time-book-schedule' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fdf2f8" stroke="#fbcfe8" strokeWidth="1" />
            <rect x="44" y="30" width="34" height="36" rx="3" fill="#ffffff" stroke="#ec4899" strokeWidth="1.2" />
            <rect x="82" y="30" width="34" height="36" rx="3" fill="#ffffff" stroke="#ec4899" strokeWidth="1.2" />
            <text x="61" y="48" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#be185d">1分</text>
            <text x="61" y="59" textAnchor="middle" fontSize="6" fill="#9d174d">跳绳80下</text>
            <text x="99" y="48" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#be185d">10时</text>
            <text x="99" y="59" textAnchor="middle" fontSize="6" fill="#9d174d">充足睡眠</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9d174d">我的时间小书 · 时分秒量感</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#be185d">合理规划一日作息时间表</text>
          </svg>
        )}

        {/* 207. 连环画分享会 */}
        {topic.animationType === 'math-comic-storytelling' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fffbeb" stroke="#fde68a" strokeWidth="1" />
            <rect x="38" y="28" width="38" height="20" rx="3" fill="#ffffff" stroke="#f59e0b" strokeWidth="1" />
            <rect x="84" y="28" width="38" height="20" rx="3" fill="#ffffff" stroke="#f59e0b" strokeWidth="1" />
            <rect x="38" y="52" width="38" height="20" rx="3" fill="#ffffff" stroke="#f59e0b" strokeWidth="1" />
            <rect x="84" y="52" width="38" height="20" rx="3" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
            <text x="57" y="41" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#92400e">①原来</text>
            <text x="103" y="41" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#92400e">②变化</text>
            <text x="57" y="65" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#92400e">③问题</text>
            <text x="103" y="65" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#b45309">④算式</text>
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#92400e">数学连环画 · 四格讲故事</text>
            <text x="80" y="83" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#b45309">看图说清变化 · 一式多画</text>
          </svg>
        )}

        {/* 208. 认识质量单位（克与千克） */}
        {topic.animationType === 'mass-units-gram-kilogram' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
            <line x1="80" y1="36" x2="80" y2="66" stroke="#475569" strokeWidth="2" />
            <line x1="46" y1="42" x2="114" y2="42" stroke="#16a34a" strokeWidth="2.2" />
            <rect x="40" y="46" width="18" height="12" rx="2" fill="#3b82f6" />
            <text x="49" y="54" textAnchor="middle" fontSize="6" fontWeight="800" fill="#ffffff">1kg</text>
            <rect x="98" y="46" width="22" height="12" rx="2" fill="#f59e0b" />
            <text x="109" y="54" textAnchor="middle" fontSize="6" fontWeight="800" fill="#ffffff">1000g</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#166534">天平称重 · 克与千克</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#15803d">1千克(kg) = 1000克(g)</text>
          </svg>
        )}

        {/* 209. 面积单位间的进率 */}
        {topic.animationType === 'area-units-conversion' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f5f3ff" stroke="#ddd6fe" strokeWidth="1" />
            <rect x="58" y="28" width="44" height="44" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.4" />
            {[69, 80, 91].map((v) => (
              <g key={v}>
                <line x1={v} y1="28" x2={v} y2="72" stroke="#a78bfa" strokeWidth="0.8" />
                <line x1="58" y1={v - 30} x2="102" y2={v - 30} stroke="#a78bfa" strokeWidth="0.8" />
              </g>
            ))}
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#5b21b6">10×10=100 · 面积进率揭秘</text>
            <text x="80" y="83" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#6d28d9">1dm²=100cm² · 1m²=100dm²</text>
          </svg>
        )}

        {/* 210. 吨的认识 */}
        {topic.animationType === 'mass-unit-ton' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <rect x="42" y="34" width="52" height="28" rx="4" fill="#3b82f6" />
            <rect x="94" y="42" width="24" height="20" rx="3" fill="#60a5fa" />
            <circle cx="56" cy="64" r="5" fill="#1e293b" />
            <circle cx="104" cy="64" r="5" fill="#1e293b" />
            <text x="68" y="51" textAnchor="middle" fontSize="9" fontWeight="900" fill="#ffffff">1 吨</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">大卡车装货 · 认识吨 (t)</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#1d4ed8">1吨 = 1000千克 ≈ 40名学生</text>
          </svg>
        )}

        {/* 211. 千米的认识及单位换算 */}
        {topic.animationType === 'kilometer-unit-conversion' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
            <rect x="42" y="32" width="76" height="36" rx="18" fill="#dcfce7" stroke="#ea580c" strokeWidth="3.5" />
            <text x="80" y="53" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#166534">400m×2.5圈</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#166534">操场跑2圈半 = 1千米</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#15803d">1千米(km) = 1000米(m)</text>
          </svg>
        )}

        {/* 212. 长方形和正方形的特征 */}
        {topic.animationType === 'rectangle-square-properties' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#faf5ff" stroke="#e9d5ff" strokeWidth="1" />
            <rect x="38" y="34" width="44" height="28" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
            <rect x="92" y="34" width="28" height="28" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.5" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#6b21a8">对边相等 · 四个角都是直角</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#7c3aed">正方形是特殊的长方形</text>
          </svg>
        )}

        {/* 213. 简单的分数大小比较 */}
        {topic.animationType === 'comparing-simple-fractions' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fffbeb" stroke="#fde68a" strokeWidth="1" />
            <circle cx="56" cy="50" r="15" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
            <path d="M 56 50 L 56 35 A 15 15 0 0 1 56 65 Z" fill="#f97316" />
            <text x="80" y="54" textAnchor="middle" fontSize="13" fontWeight="900" fill="#dc2626">&gt;</text>
            <circle cx="104" cy="50" r="15" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
            <path d="M 104 50 L 104 35 A 15 15 0 0 1 119 50 Z" fill="#3b82f6" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#92400e">1/2 &gt; 1/4 · 越切越小</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#b45309">同分母比分子 · 同分子比分母</text>
          </svg>
        )}

        {/* 214. 简单的小数加、减法 */}
        {topic.animationType === 'simple-decimal-add-sub' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#ecfeff" stroke="#a5f3fc" strokeWidth="1" />
            <line x1="80" y1="28" x2="80" y2="70" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="2 2" />
            <text x="80" y="42" textAnchor="middle" fontSize="10" fontWeight="900" fill="#0369a1">0.8 + 0.6</text>
            <text x="80" y="61" textAnchor="middle" fontSize="11" fontWeight="900" fill="#dc2626">= 1.4</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#0e7490">小数点对齐 · 元角相加减</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#0284c7">整数减小数 · 先补 .0</text>
          </svg>
        )}

        {/* 215. 同级运算与两级运算 */}
        {topic.animationType === 'mixed-operations-order' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">脱式计算 · 运算顺序铁律</text>
            <text x="80" y="46" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#1d4ed8">7 + 4 × 3</text>
            <line x1="76" y1="50" x2="105" y2="50" stroke="#ef4444" strokeWidth="1.5" />
            <text x="80" y="64" textAnchor="middle" fontSize="9" fontWeight="800" fill="#059669">= 7 + 12 = 19</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#2563eb">同级从左往右 · 两级先乘除</text>
          </svg>
        )}

        {/* 216. 因数中间或末尾有0的乘法 */}
        {topic.animationType === 'multiply-with-zeros' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f5f3ff" stroke="#ddd6fe" strokeWidth="1" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#5b21b6">中间/末尾有0的竖式乘法</text>
            <text x="80" y="45" textAnchor="middle" fontSize="10" fontWeight="900" fill="#6d28d9">604 × 8 = 4832</text>
            <text x="80" y="63" textAnchor="middle" fontSize="10" fontWeight="900" fill="#7c3aed">280 × 3 = 840</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#5b21b6">0乘任何数得0 · 末尾补0</text>
          </svg>
        )}

        {/* 217. 认识二分之一 */}
        {topic.animationType === 'understanding-one-half' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fff7ed" stroke="#fed7aa" strokeWidth="1" />
            <circle cx="62" cy="51" r="16" fill="#ffedd5" stroke="#ea580c" strokeWidth="1.4" />
            <path d="M 62 51 L 62 35 A 16 16 0 0 1 62 67 Z" fill="#f97316" />
            <text x="104" y="55" textAnchor="middle" fontSize="16" fontWeight="900" fill="#c2410c">1/2</text>
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9a3412">认识二分之一 · 平均分前提</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#c2410c">分成2份取1份 · 形状变面积同</text>
          </svg>
        )}

        {/* 218. 小数的大小比较 */}
        {topic.animationType === 'comparing-decimals' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#166534">逐位比较 · 不是比位数多</text>
            <text x="80" y="47" textAnchor="middle" fontSize="12" fontWeight="900" fill="#15803d">0.9 &gt; 0.85</text>
            <rect x="44" y="56" width="56" height="6" rx="3" fill="#22c55e" />
            <rect x="44" y="65" width="52" height="6" rx="3" fill="#86efac" />
            <text x="80" y="83" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#166534">先比整数 · 再比十分位</text>
          </svg>
        )}

        {/* 219. 角的认识 */}
        {topic.animationType === 'understanding-angles' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fefce8" stroke="#fde047" strokeWidth="1" />
            <polyline points="52,66 112,66" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="52" y1="66" x2="96" y2="34" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 70 66 A 18 18 0 0 0 66 56" fill="none" stroke="#ef4444" strokeWidth="1.6" />
            <circle cx="52" cy="66" r="2.8" fill="#dc2626" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#92400e">1个顶点 + 2条直边</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#b45309">大小只看张口 · 无关边长</text>
          </svg>
        )}

        {/* 220. 笔算乘法（多位数乘一位数） */}
        {topic.animationType === 'vertical-multiplication-1digit' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">笔算乘法 · 满几十进几</text>
            <text x="80" y="45" textAnchor="middle" fontSize="11" fontWeight="900" fill="#1d4ed8">16 × 3 = 48</text>
            <text x="80" y="63" textAnchor="middle" fontSize="8" fontWeight="700" fill="#ea580c">个位进1 · 十位1×3+1=4</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#2563eb">从个位乘起 · 先乘再加进位</text>
          </svg>
        )}

        {/* 221. 笔算除法（除数是一位数） */}
        {topic.animationType === 'vertical-division-1digit' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#166534">笔算除法 · 商乘减比落</text>
            <text x="80" y="46" textAnchor="middle" fontSize="11" fontWeight="900" fill="#15803d">208 ÷ 2 = 104</text>
            <text x="80" y="64" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#dc2626">不够商1就商0占位</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#166534">从最高位除起 · 余数&lt;除数</text>
          </svg>
        )}

        {/* 222. 口算乘法 */}
        {topic.animationType === 'mental-multiplication-1digit' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fff7ed" stroke="#fed7aa" strokeWidth="1" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9a3412">口算乘法 · 拆分先乘再加</text>
            <text x="80" y="45" textAnchor="middle" fontSize="11" fontWeight="900" fill="#c2410c">12 × 3 = 36</text>
            <text x="80" y="63" textAnchor="middle" fontSize="8" fontWeight="700" fill="#ea580c">10×3=30 + 2×3=6</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#9a3412">整十整百添0 · 40×5=200</text>
          </svg>
        )}

        {/* 223. 口算除法 */}
        {topic.animationType === 'mental-division-1digit' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#ecfeff" stroke="#a5f3fc" strokeWidth="1" />
            <text x="80" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#0e7490">口算除法 · 几个十除以几</text>
            <text x="80" y="45" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0369a1">120 ÷ 3 = 40</text>
            <text x="80" y="63" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0284c7">12个十 ÷ 3 = 4个十</text>
            <text x="80" y="81" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#0e7490">200÷4=50 · 别多写0</text>
          </svg>
        )}

        {/* 224. 年历中的秘密 */}
        {topic.animationType === 'calendar-year-month-day' && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="10" width="110" height="80" rx="8" fill="#fdf2f8" stroke="#fbcfe8" strokeWidth="1" />
            <rect x="44" y="28" width="72" height="40" rx="5" fill="#ffffff" stroke="#ec4899" strokeWidth="1.2" />
            <rect x="44" y="28" width="72" height="12" rx="4" fill="#ec4899" />
            <text x="80" y="37" textAnchor="middle" fontSize="7" fontWeight="800" fill="#ffffff">2月 · 平28 / 闰29</text>
            <text x="80" y="57" textAnchor="middle" fontSize="10" fontWeight="900" fill="#be185d">365 / 366 天</text>
            <text x="80" y="21" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#9d174d">年历秘密 · 7大4小特殊2月</text>
            <text x="80" y="82" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#be185d">四年一闰 · 百年不闰四百闰</text>
          </svg>
        )}

        {/* 默认精致兜底（保证任何新增知识点都不会有空白卡片） */}
        {!['circle-area', 'pythagorean-theorem', 'buoyancy-archimedes', 'clock-reading', 'ten-frame', 'nine-plus-carry', 'carry-plus-eight-seven-six', 'teen-minus-nine', 'teen-minus-eight-seven-six', 'tens-and-ones', 'recognizing-numbers-11-20', 'recognizing-rmb', 'understanding-multiples', 'area-and-area-units', 'recognizing-decimals', 'line-ray-segment', 'transfer-and-balance', 'line-up-ordering', 'front-back-left-right', 'compass-directions', 'multiplication-array', 'hidden-cubes-counting', 'chicken-rabbit-cage', 'triangle-area-parallelogram', 'perimeter-vs-area', 'cube-nets-folding', 'speed-meeting-chasing', 'cylinder-cone-volume', 'fractions-basics', 'tree-planting-intervals', 'sum-difference-multiple', 'surplus-and-deficiency', 'work-rate-problem', 'newton-cow-pasture', 'algebraic-equations-basics', 'river-boat-motion', 'train-bridge-crossing', 'average-benchmark', 'inclusion-exclusion-venn', 'inclusion-exclusion', 'age-difference', 'age-difference-problem', 'periodic-patterns', 'repeating-patterns-modulo', 'circular-track', 'circular-track-problem', 'reverse-thinking', 'reverse-thinking-reduction', 'magic-square', 'magic-square-number-array', 'cube-coloring', 'cube-coloring-cutting', 'pigeonhole-principle', 'arithmetic-progression', 'arithmetic-progression-gauss', 'irregular-perimeter', 'irregular-perimeter-translation', 'distributive-law', 'distributive-law-area', 'substitution-elimination', 'substitution-elimination-method', 'ratio-concentration', 'ratio-concentration-problem', 'clock-angle-pursuit', 'clock-angle-problem', 'clock-hands-pursuit', 'butterfly-model', 'butterfly-model-geometry', 'trapezoid-butterfly-model', 'counting-segments-handshakes', 'handshake-counting-model', 'counting-segments', 'fraction-telescoping-sum', 'telescoping-fractions', 'fraction-telescoping', 'bird-head-model', 'bird-head-model-geometry', 'shared-angle-model', 'square-formation', 'square-formation-problem', 'matrix-square-formation', 'prime-factorization-lcm-gcd', 'prime-factorization-short-division', 'prime-factorization', 'divisibility-rules-math', 'divisibility-rules', 'divisibility-criterion', 'swallowtail-model', 'swallowtail-model-geometry', 'swallowtail-theorem', 'profit-loss-discount', 'profit-and-loss', 'economic-profit-problem', 'repeated-meeting-motion', 'repeated-meeting', 'turnback-motion', 'addition-multiplication-principles', 'addition-multiplication-principle', 'combinatorics-principles', 'half-model-geometry', 'half-model', 'equal-area-transformation', 'mistake-correction-arithmetic', 'mistake-correction', 'careless-mistake-arithmetic', 'proportional-distribution-sharing', 'proportional-sharing', 'continuous-ratio-unification', 'logic-reasoning-truth-lie', 'logic-truth-lie', 'truth-and-lie-reasoning', 'vertical-cryptarithm-math-puzzle', 'vertical-cryptarithm', 'cryptarithm-puzzle', 'escalator-motion-problem', 'escalator-motion', 'escalator-problem', 'optimization-pancake-scheduling', 'pancake-optimization', 'pancake-problem', 'three-set-venn-diagram', 'three-set-venn', 'three-set-inclusion-exclusion', 'fast-slow-clock-problem', 'fast-slow-clock', 'pick-theorem-lattice', 'pick-theorem', 'queuing-tian-ji-strategy', 'queuing-strategy', 'tian-ji-horse-racing', 'modular-congruence-arithmetic', 'modular-congruence', 'chinese-remainder-theorem', 'chinese-remainder', 'han-xin-counting', 'kite-quadrilateral-geometry', 'kite-model', 'quadrilateral-diagonal-ratio', 'grid-shortest-path-counting', 'grid-shortest-path', 'street-grid-counting', 'circle-square-yin-yang-area', 'circle-square-area', 'leaf-flower-area', 'power-last-digit-periodicity', 'power-last-digit', 'last-digit-period', 'defining-new-operations', 'defined-operations', 'new-math-operations', 'water-tank-pipes-problem', 'water-pipe-problem', 'tank-pipes-problem', 'trailing-zeros-factorial', 'trailing-zeros', 'factorial-zeros', 'radiant-number-array-puzzle', 'radiant-number-array', 'number-array-puzzle', 'map-coloring-combinatorics', 'map-coloring', 'color-regions-puzzle', 'cylinder-cutting-surface-area', 'cylinder-cutting', 'cylinder-cross-section', 'river-crossing-puzzle', 'river-crossing', 'bridge-and-torch', 'snail-climbing-well', 'snail-well', 'frog-climbing-well', 'cube-hole-drilling-surface-area', 'cube-hole-drilling', 'cube-drilling', 'divisibility-by-7-11-13', 'divisibility-7-11-13', 'divisibility-rules-1001', 'zhao-shuang-string-figure', 'zhao-shuang', 'pythagorean-puzzle', 'tiered-pricing-taxi-fare', 'tiered-pricing', 'taxi-fare-problem', 'hourglass-pyramid-geometry', 'hourglass-pyramid', 'hourglass-model', 'repeating-decimal-to-fraction', 'repeating-decimals', 'decimals-to-fractions', 'bash-game-strategy', 'bash-game', 'take-away-stones', 'counterfeit-coin-balance', 'counterfeit-coin', 'balance-scale-fake-coin', 'euclidean-algorithm-gcd', 'euclidean-algorithm', 'euclidean-gcd', 'geometric-progression-sum', 'geometric-progression', 'geometric-series', 'submerged-volume-water-level', 'submerged-volume', 'water-level-rise', 'hound-pursues-rabbit', 'hound-rabbit-pursuit', 'dog-chases-rabbit', 'shuttle-bus-pickup-problem', 'shuttle-bus-pickup', 'bus-pickup-problem', 'worst-case-pigeonhole-balls', 'worst-case-pigeonhole', 'guaranteed-ball-draw', 'boat-drift-stream-reference', 'boat-drift-reference', 'stream-drift-hat', 'stars-and-bars-combinatorics', 'stars-and-bars', 'divider-method', 'cavalieri-zu-geng-principle', 'cavalieri-principle', 'zu-geng-principle', 'mini-sudoku-logic-grid', 'mini-sudoku', 'sudoku-logic-grid', 'pascal-yang-hui-triangle', 'yang-hui-triangle', 'pascal-triangle', 'derangement-letter-envelope', 'derangement-problem', 'bernoulli-letter-envelope', 'cone-surface-shortest-path', 'cone-surface-path', 'cone-ant-shortest-path', 'messenger-army-motion', 'messenger-army', 'courier-army-motion', 'water-pouring-measure-puzzle', 'poisson-wine-puzzle', 'water-pouring-puzzle', 'boomerang-arrowhead-angle', 'boomerang-angle', 'arrowhead-angle', 'three-view-cube-reconstruction', 'three-view-cube', 'three-views-cubes', 'nim-game-binary-xor', 'nim-game', 'nim-game-matches', 'bus-dispatch-interval', 'bus-interval-problem', 'bus-dispatch', 'ramsey-theory-party-problem', 'ramsey-party-problem', 'ramsey-theory', 'liu-hui-pi-cutting-circle', 'liu-hui-pi', 'cutting-circle-pi', 'trains-crossing-each-other', 'trains-crossing', 'train-overtaking', 'rolling-circle-swept-area', 'rolling-circle', 'rolling-coin-swept-area', 'tower-of-hanoi-recursion', 'tower-of-hanoi', 'hanoi-tower', 'binary-magic-cards-puzzle', 'binary-magic-cards', 'magic-cards-puzzle', 'fibonacci-rabbit-sequence', 'fibonacci-sequence', 'fibonacci-spiral', 'triangle-centroid-six-areas', 'triangle-centroid', 'centroid-six-areas', 'catalan-number-combinatorics', 'catalan-number', 'catalan-numbers', 'wythoff-game-golden-ratio', 'wythoff-game', 'singular-position', 'logic-grid-deduction-puzzle', 'logic-grid-puzzle', 'einstein-puzzle', 'euler-formula-polyhedron', 'euler-polyhedron', 'polyhedron-euler-formula', 'fermat-point-triangle', 'fermat-point', 'torricelli-point', 'josephus-problem-elimination', 'josephus-problem', 'josephus-ring', 'magic-hexagon-puzzle', 'magic-hexagon', 'adams-hexagon', 'frog-jumping-probability', 'frog-jumping', 'random-walk-frog', 'farey-sequence-mediant', 'farey-sequence', 'farey-mediant', 'collatz-conjecture-3n1', 'collatz-conjecture', 'collatz-3n1', 'golden-rectangle-spiral-cut', 'golden-rectangle-cut', 'golden-rectangle', 'bridges-of-konigsberg-euler-path', 'bridges-of-konigsberg', 'seven-bridges-konigsberg', 'chessboard-tromino-tiling', 'defective-chessboard-tiling', 'chessboard-tiling', 'sierpinski-triangle-fractal', 'sierpinski-triangle', 'sierpinski-fractal', 'twelve-coins-balance-puzzle', 'twelve-coins-balance', 'twelve-coins-puzzle', 'euclidean-extended-bezout', 'extended-euclid', 'bezout-identity', 'manhattan-taxicab-geometry', 'taxicab-geometry', 'manhattan-distance', 'pascals-hexagon-conic', 'pascals-hexagon', 'pascal-mystic-hexagram', 'monty-hall-three-doors', 'monty-hall', 'three-doors-problem', 'koch-snowflake-fractal', 'koch-snowflake', 'koch-curve', 'birthday-paradox-probability', 'birthday-paradox', 'birthday-problem', 'kaprekar-constant-6174', 'kaprekar-6174', 'kaprekar-black-hole', 'mobius-strip-topology', 'mobius-strip', 'mobius-band', 'cardinal-and-ordinal-numbers', 'recognizing-3d-shapes', 'recognizing-2d-shapes', 'measuring-centimeters', 'meaning-of-division', 'acute-right-obtuse-angles', 'rectangle-square-area', 'same-denominator-fractions', 'triangle-inequality', 'triangle-angle-sum', 'angle-measurement-protractor', 'axial-symmetry-folding', 'decimal-point-shift', 'equivalent-fractions-property', 'trapezoid-area-derivation', 'unlike-denominator-fractions', 'ordered-pair-coordinates', 'circle-circumference-pi', 'fraction-multiplication-grid', 'negative-numbers-numberline', 'fraction-division-reciprocal', 'percentage-meaning-grid', 'proportion-cross-product', 'direct-proportion-graph', 'inverse-proportion-curve', 'eight-compass-directions', 'quotient-invariance-law', 'cuboid-volume-blocks', 'geometric-rotation-90', 'dividing-by-decimal', 'tangram-shapes-puzzle', 'length-units-mm-dm-km', 'order-of-operations-parentheses', 'outfit-combinations-pairing', 'perpendicular-lines-distance', 'knowing-meters', 'line-segment-basics', 'meaning-of-multiplication', 'multiply-add-subtract', 'division-with-remainder', 'multiplication-table-7-to-9', 'quotient-by-multiplication-table', 'numbers-within-1000', 'comparing-numbers-10000', 'classification-and-sorting', 'time-units-hms', 'composition-of-10000', 'addition-subtraction-relations', 'multiplication-division-relations', 'hundreds-tens-addition', 'multiplication-table-9x9', 'multiplication-table-19x19', 'quotient-table-7-to-9', 'remainder-division-applications', 'hundreds-tens-subtraction', 'addition-estimation', 'body-rulers-measurement', 'three-digit-addition-carry', 'three-digit-subtraction-borrow', 'hierarchical-classification', 'multiplication-shopping-problems', 'two-step-linked-problems', 'reading-time-minutes', 'numbers-within-10000', 'whole-hundreds-thousands-add-sub', 'choosing-add-or-multiply', 'campus-guide-route', 'equal-sharing-division', 'equal-grouping-division', 'basic-division-applications', 'mul-div-mixed-problems', 'length-estimation-solving', 'elapsed-time-daily-story', 'my-time-book-schedule', 'math-comic-storytelling', 'mass-units-gram-kilogram', 'area-units-conversion', 'mass-unit-ton', 'kilometer-unit-conversion', 'rectangle-square-properties', 'comparing-simple-fractions', 'simple-decimal-add-sub', 'mixed-operations-order', 'multiply-with-zeros', 'understanding-one-half', 'comparing-decimals', 'understanding-angles', 'vertical-multiplication-1digit', 'vertical-division-1digit', 'mental-multiplication-1digit', 'mental-division-1digit', 'calendar-year-month-day'].includes(topic.animationType) && (
          <svg viewBox="0 0 160 100" width="130" height="80">
            <rect x="25" y="20" width="110" height="60" rx="8" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="1.5" />
            <circle cx="80" cy="46" r="16" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.5" />
            <polygon points="76,38 90,46 76,54" fill="#0284c7" />
            <text x="80" y="74" textAnchor="middle" fontSize="8" fill="#0284c7" fontWeight="700">动手拖拽探索动画</text>
          </svg>
        )}
      </div>








      <div className={styles.cardBody}>
        <div className={styles.cardMeta}>
          <span className="badge badge-blue">{stage?.name}</span>
          <span
            className="badge"
            style={{ background: `${subject?.color}15`, color: subject?.color, border: `1px solid ${subject?.color}30` }}
          >
            {subject?.name}
          </span>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>
            {topic.grade}
          </span>
        </div>

        <h3 className={styles.cardTitle}>{topic.title}</h3>
        <p className={styles.cardSummary}>{topic.summary}</p>

        <div className={styles.cardParentTip}>
          <Lightbulb size={16} style={{ flexShrink: 0, marginTop: '1px' }} />
          <span><strong>辅导关键：</strong>{topic.parentGuide.keyTakeaway}</span>
        </div>

        <div className={styles.cardFooter}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={13} />
            约 {topic.durationMinutes} 分钟讲透
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-primary)', fontWeight: 600 }}>
            开始探索 <ArrowRight size={13} />
          </span>
        </div>
      </div>
    </Link>
  );
}
