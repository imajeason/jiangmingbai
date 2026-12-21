'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  Compass, 
  FolderTree, 
  Network, 
  Search, 
  ArrowRight, 
  Sparkles, 
  BookOpen, 
  Clock, 
  Lightbulb, 
  X,
  Layers,
  GraduationCap
} from 'lucide-react';
import { TopicItem } from '@/types';
import { STAGES, SUBJECTS } from '@/data/constants';
import { MODULE_CATEGORIES, TOPOLOGY_EDGES, ModuleCategory } from '@/data/knowledgeGraph';
import styles from '@/styles/explore.module.css';

interface ExploreDualViewProps {
  topics: TopicItem[];
}

type GradeFilter = 'all' | 'low' | 'mid' | 'high' | 'chuzhong';

export default function ExploreDualView({ topics }: ExploreDualViewProps) {
  const [viewMode, setViewMode] = useState<'catalog' | 'graph'>('catalog');
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSlug, setSelectedSlug] = useState<string | null>('swallowtail-model-geometry');
  const [focusBranchOnly, setFocusBranchOnly] = useState<boolean>(false);

  // 映射字典，方便按 slug 快速查找
  const topicMap = useMemo(() => {
    const map = new Map<string, TopicItem>();
    topics.forEach((t) => map.set(t.slug, t));
    return map;
  }, [topics]);

  // 匹配年级过滤判断
  const matchGrade = (topic: TopicItem, filter: GradeFilter): boolean => {
    if (filter === 'all') return true;
    if (filter === 'chuzhong') return topic.stage === 'chuzhong' || topic.grade.includes('初');
    if (filter === 'low') return topic.grade.includes('一年级') || topic.grade.includes('二年级') || topic.grade.includes('一/二年级');
    if (filter === 'mid') return topic.grade.includes('三年级') || topic.grade.includes('四年级') || topic.grade.includes('三/四年级');
    if (filter === 'high') return topic.grade.includes('五年级') || topic.grade.includes('六年级') || topic.grade.includes('五/六年级');
    return true;
  };

  // 本地关键字过滤
  const matchSearch = (topic: TopicItem, query: string): boolean => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      topic.title.toLowerCase().includes(q) ||
      topic.subtitle.toLowerCase().includes(q) ||
      topic.summary.toLowerCase().includes(q) ||
      topic.grade.toLowerCase().includes(q) ||
      topic.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  };

  // 当前选中的知识点（拓扑图抽屉展示）
  const selectedTopic = selectedSlug ? topicMap.get(selectedSlug) : null;

  // 计算当前选中节点的前置和后置依赖
  const { incomingEdges, outgoingEdges } = useMemo(() => {
    if (!selectedSlug) return { incomingEdges: [], outgoingEdges: [] };
    const incoming = TOPOLOGY_EDGES.filter((e) => e.to === selectedSlug);
    const outgoing = TOPOLOGY_EDGES.filter((e) => e.from === selectedSlug);
    return { incomingEdges: incoming, outgoingEdges: outgoing };
  }, [selectedSlug]);

  // 拓扑图实际渲染的知识点集合（应用年级筛选、关键词搜索与“只看当前分支”模式）
  const graphTopics = useMemo(() => {
    const filtered = topics
      .filter((t) => matchGrade(t, gradeFilter))
      .filter((t) => matchSearch(t, searchQuery));

    if (!focusBranchOnly || !selectedSlug) {
      return filtered;
    }

    const neighborSet = new Set<string>([selectedSlug]);
    incomingEdges.forEach((e) => neighborSet.add(e.from));
    outgoingEdges.forEach((e) => neighborSet.add(e.to));

    return topics.filter((t) => neighborSet.has(t.slug));
  }, [topics, gradeFilter, searchQuery, focusBranchOnly, selectedSlug, incomingEdges, outgoingEdges]);

  // 拓扑图节点分布与布局（每个层级内自动多行网格换行，彻底杜绝节点重叠）
  const graphLayout = useMemo(() => {
    const tiers: Record<number, TopicItem[]> = {
      1: [], // 1~2 年级启蒙
      2: [], // 3~4 年级模型
      3: [], // 5~6 年级高阶
      4: [], // 初中数理
    };

    graphTopics.forEach((t) => {
      if (t.stage === 'chuzhong' || t.grade.includes('初')) {
        tiers[4].push(t);
      } else if (t.grade.includes('一年级') || t.grade.includes('二年级') || t.grade.includes('一/二年级')) {
        tiers[1].push(t);
      } else if (t.grade.includes('三年级') || t.grade.includes('四年级') || t.grade.includes('三/四年级')) {
        tiers[2].push(t);
      } else {
        tiers[3].push(t);
      }
    });

    const tierMeta: Record<1 | 2 | 3 | 4, string> = {
      1: 'LEVEL 1 · 低年级数感与空间启蒙 (一至二年级)',
      2: 'LEVEL 2 · 中年级模型建立与转化 (三至四年级)',
      3: 'LEVEL 3 · 高年级几何五大模型与综合压轴 (五至六年级)',
      4: 'LEVEL 4 · 初中数理定理证明与物理公理 (七至九年级)',
    };

    const canvasWidth = 1040;
    const maxCols = 9;
    const padX = 76;
    const rowHeight = 68;
    const headerHeight = 36;
    const bandPadBottom = 18;
    const bandGap = 18;

    const nodeCoords = new Map<string, { x: number; y: number; tier: number }>();
    const bands: { tier: number; label: string; y: number; height: number; count: number }[] = [];

    let cursorY = 18;
    ([1, 2, 3, 4] as const).forEach((tierNum) => {
      const list = tiers[tierNum];
      if (list.length === 0) return;

      const rows = Math.ceil(list.length / maxCols);
      const bandHeight = headerHeight + rows * rowHeight + bandPadBottom;
      bands.push({
        tier: tierNum,
        label: `${tierMeta[tierNum]}（${list.length} 个）`,
        y: cursorY,
        height: bandHeight,
        count: list.length,
      });

      list.forEach((t, idx) => {
        const row = Math.floor(idx / maxCols);
        const col = idx % maxCols;
        const itemsInRow = Math.min(maxCols, list.length - row * maxCols);
        const usableW = canvasWidth - padX * 2;
        const stepX = itemsInRow > 1 ? usableW / (itemsInRow - 1) : 0;
        const x = itemsInRow > 1 ? padX + col * stepX : canvasWidth / 2;
        const y = cursorY + headerHeight + row * rowHeight + 28;
        nodeCoords.set(t.slug, { x, y, tier: tierNum });
      });

      cursorY += bandHeight + bandGap;
    });

    return {
      nodeCoords,
      bands,
      width: canvasWidth,
      height: Math.max(420, cursorY + 12),
    };
  }, [graphTopics]);

  return (
    <div className={`container ${styles.exploreContainer}`}>
      {/* 顶部 Hero 标头 */}
      <div className={styles.heroSection}>
        <div className={`badge badge-blue ${styles.heroBadge}`}>
          <Compass size={15} />
          <span>全站知识地图与认知导航</span>
        </div>
        <h1 className={styles.heroTitle}>中小学数理思维全景知识大目录</h1>
        <p className={styles.heroSubtitle}>
          告别孤立刷题！将全站所有交互式动画按 5 大核心思维体系与认知前置依赖全景串联。
          查漏补缺看前置，进阶提优看后续，让每个考点都有迹可循。
        </p>

        {/* 统计指标横幅 */}
        <div className={styles.statsBanner}>
          <div className={styles.statItem}>
            <Sparkles size={18} color="#2563eb" />
            <span>已收录</span>
            <span className={styles.statNumber}>{topics.length}</span>
            <span>个交互实验</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <Layers size={18} color="#7c3aed" />
            <span>划分为</span>
            <span className={styles.statNumber}>5</span>
            <span>大核心思维专题</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <GraduationCap size={18} color="#059669" />
            <span>覆盖</span>
            <span className={styles.statNumber}>1 ~ 9</span>
            <span>完整年级阶梯</span>
          </div>
        </div>
      </div>

      {/* 核心功能：双模式切换开关 */}
      <div className={styles.switchWrapper}>
        <div className={styles.switchPill}>
          <button
            className={`${styles.switchBtn} ${viewMode === 'catalog' ? styles.switchBtnActive : ''}`}
            onClick={() => setViewMode('catalog')}
          >
            <FolderTree size={16} />
            <span>📁 体系大目录视图</span>
          </button>
          <button
            className={`${styles.switchBtn} ${viewMode === 'graph' ? styles.switchBtnActive : ''}`}
            onClick={() => setViewMode('graph')}
          >
            <Network size={16} />
            <span>🕸️ 认知拓扑技能树</span>
          </button>
        </div>
      </div>

      {/* 筛选与本地搜索栏 */}
      <div className={styles.filterBar}>
        <div className={styles.gradeFilters}>
          <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 700, alignSelf: 'center' }}>
            年级分阶：
          </span>
          {[
            { key: 'all', label: '全部年级' },
            { key: 'low', label: '低年级启蒙 (1~2年级)' },
            { key: 'mid', label: '中年级模型 (3~4年级)' },
            { key: 'high', label: '高年级压轴 (5~6年级)' },
            { key: 'chuzhong', label: '初中数理公理' },
          ].map((item) => (
            <button
              key={item.key}
              className={`${styles.gradePill} ${gradeFilter === item.key ? styles.gradePillActive : ''}`}
              onClick={() => setGradeFilter(item.key as GradeFilter)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* 快速即时搜索 */}
        <div className={styles.localSearch}>
          <Search size={15} color="#94a3b8" />
          <input
            type="text"
            placeholder="在当前视图筛选知识点..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <X size={14} color="#94a3b8" style={{ cursor: 'pointer' }} onClick={() => setSearchQuery('')} />
          )}
        </div>
      </div>

      {/* ================= 视图 1：体系大目录 (Catalog Mode) ================= */}
      {viewMode === 'catalog' && (
        <div className={styles.catalogView}>
          {MODULE_CATEGORIES.map((cat: ModuleCategory) => {
            // 获取该模块下匹配年级和搜索词的所有知识点
            const moduleTopics = cat.slugs
              .map((slug) => topicMap.get(slug))
              .filter((t): t is TopicItem => Boolean(t))
              .filter((t) => matchGrade(t, gradeFilter))
              .filter((t) => matchSearch(t, searchQuery));

            if (moduleTopics.length === 0) return null;

            return (
              <section key={cat.id} className={styles.moduleSection}>
                <div className={styles.moduleHeader} style={{ background: cat.bgColor }}>
                  <div className={styles.moduleHeaderLeft}>
                    <div className={styles.moduleIcon} style={{ background: '#ffffff', border: `1px solid ${cat.borderColor}` }}>
                      {cat.icon}
                    </div>
                    <div className={styles.moduleTitleRow}>
                      <h2 style={{ color: cat.color }}>{cat.name}</h2>
                      <div className={styles.moduleDesc}>{cat.description}</div>
                    </div>
                  </div>
                  <div
                    className={styles.moduleTopicCount}
                    style={{ background: '#ffffff', color: cat.color, border: `1px solid ${cat.borderColor}` }}
                  >
                    已收录 {moduleTopics.length} 个考点
                  </div>
                </div>

                <div className={styles.topicsGrid}>
                  {moduleTopics.map((topic) => {
                    const stage = STAGES[topic.stage];
                    const subject = SUBJECTS[topic.subject];
                    const href = `/${topic.stage}/${topic.subject}/${topic.slug}`;

                    return (
                      <Link key={topic.slug} href={href} className={styles.catalogTopicCard}>
                        <div>
                          <div className={styles.topicMetaRow}>
                            <span className="badge badge-blue" style={{ fontSize: '0.7rem', padding: '1px 6px' }}>
                              {stage?.name}
                            </span>
                            <span
                              className="badge"
                              style={{
                                fontSize: '0.7rem',
                                padding: '1px 6px',
                                background: `${subject?.color}15`,
                                color: subject?.color,
                                border: `1px solid ${subject?.color}30`,
                              }}
                            >
                              {subject?.name}
                            </span>
                            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                              {topic.grade}
                            </span>
                          </div>

                          <h3 className={styles.topicCardTitle}>{topic.title}</h3>
                          <p className={styles.topicCardSummary}>{topic.summary}</p>

                          {topic.parentGuide?.keyTakeaway && (
                            <div style={{ fontSize: '0.76rem', color: '#b45309', background: '#fef3c7', padding: '4px 8px', borderRadius: '4px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <Lightbulb size={12} style={{ flexShrink: 0 }} />
                              <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                <strong>核心：</strong>{topic.parentGuide.keyTakeaway}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className={styles.topicCardFooter}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Clock size={12} />
                            约 {topic.durationMinutes} 分钟
                          </span>
                          <span className={styles.topicEnterLink}>
                            进入实验 <ArrowRight size={13} />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* ================= 视图 2：认知拓扑技能树 (Graph Mode) ================= */}
      {viewMode === 'graph' && (
        <div className={styles.graphContainer}>
          {/* 顶部工具栏（不再覆盖画布） */}
          <div className={styles.graphToolbar}>
            <div className={styles.graphLegendGroup}>
              <div className={styles.legendIndicator}>
                <span className={styles.legendDot} style={{ background: '#ea580c' }} />
                <span>橙色：前置基础（卡壳必补）</span>
              </div>
              <div className={styles.legendIndicator}>
                <span className={styles.legendDot} style={{ background: '#2563eb' }} />
                <span>蓝色：进阶延伸（学通提优）</span>
              </div>
              <span style={{ color: '#94a3b8' }}>
                当前显示 <strong>{graphTopics.length}</strong> 个节点
              </span>
            </div>

            <button
              className={`${styles.gradePill} ${focusBranchOnly ? styles.gradePillActive : ''}`}
              onClick={() => setFocusBranchOnly((v) => !v)}
              disabled={!selectedSlug}
            >
              {focusBranchOnly ? '✓ 已开启：只看当前分支（点击查看全部）' : '🎯 只看当前选中分支'}
            </button>
          </div>

          <div className={styles.graphMainLayout}>
            {/* SVG 拓扑画布（自适应高度，可滚动浏览） */}
            <div className={styles.graphCanvasScroll}>
              {graphTopics.length === 0 ? (
                <div style={{ padding: '60px 20px', textAlign: 'center', color: '#64748b' }}>
                  未找到匹配的知识点，请调整年级筛选或搜索关键词。
                </div>
              ) : (
                <svg
                  viewBox={`0 0 ${graphLayout.width} ${graphLayout.height}`}
                  style={{ width: '100%', minWidth: '820px', height: 'auto', display: 'block' }}
                >
                  <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1 L 9 5 L 0 9 z" fill="#94a3b8" />
                    </marker>
                    <marker id="arrowOrange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1 L 9 5 L 0 9 z" fill="#ea580c" />
                    </marker>
                    <marker id="arrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1 L 9 5 L 0 9 z" fill="#2563eb" />
                    </marker>
                  </defs>

                  {/* 动态年级分层背景横带 */}
                  {graphLayout.bands.map((band) => (
                    <g key={band.tier}>
                      <rect
                        x="16"
                        y={band.y}
                        width={graphLayout.width - 32}
                        height={band.height}
                        rx="12"
                        fill="#f8fafc"
                        stroke="#e2e8f0"
                      />
                      <text x="32" y={band.y + 23} fontSize="12" fontWeight="800" fill="#64748b">
                        {band.label}
                      </text>
                    </g>
                  ))}

                  {/* 渲染连接边（非高亮边弱化，避免 200+ 节点线条杂乱） */}
                  {TOPOLOGY_EDGES.map((edge, idx) => {
                    const fromNode = graphLayout.nodeCoords.get(edge.from);
                    const toNode = graphLayout.nodeCoords.get(edge.to);
                    if (!fromNode || !toNode) return null;

                    const isIncoming = selectedSlug === edge.to;
                    const isOutgoing = selectedSlug === edge.from;
                    const isHighlighted = isIncoming || isOutgoing;

                    const midX = (fromNode.x + toNode.x) / 2;
                    const midY = (fromNode.y + toNode.y) / 2;
                    const pathData = `M ${fromNode.x} ${fromNode.y} C ${fromNode.x} ${midY}, ${toNode.x} ${midY}, ${toNode.x} ${toNode.y}`;

                    return (
                      <g key={idx}>
                        <path
                          d={pathData}
                          fill="none"
                          stroke={
                            isIncoming ? '#ea580c' : isOutgoing ? '#2563eb' : '#cbd5e1'
                          }
                          strokeWidth={isHighlighted ? 2.6 : 0.9}
                          strokeDasharray={isHighlighted ? 'none' : '3 3'}
                          opacity={selectedSlug && !isHighlighted ? 0.16 : 0.75}
                          markerEnd={
                            isIncoming ? 'url(#arrowOrange)' : isOutgoing ? 'url(#arrowBlue)' : 'url(#arrow)'
                          }
                        />
                        {isHighlighted && (
                          <g>
                            <rect
                              x={midX - Math.min(110, edge.label.length * 5.6 + 10)}
                              y={midY - 9}
                              width={Math.min(220, edge.label.length * 11.2 + 20)}
                              height={18}
                              rx={9}
                              fill="#ffffff"
                              stroke={isIncoming ? '#fed7aa' : '#bfdbfe'}
                              strokeWidth={1}
                            />
                            <text
                              x={midX}
                              y={midY + 3.5}
                              fontSize="10"
                              fontWeight="700"
                              fill={isIncoming ? '#c2410c' : '#1d4ed8'}
                              textAnchor="middle"
                            >
                              {edge.label.length > 18 ? edge.label.slice(0, 18) + '…' : edge.label}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}

                  {/* 渲染所有知识点节点 */}
                  {graphTopics.map((t) => {
                    const coord = graphLayout.nodeCoords.get(t.slug);
                    if (!coord) return null;

                    const isSelected = selectedSlug === t.slug;
                    const isIncomingSource = incomingEdges.some((e) => e.from === t.slug);
                    const isOutgoingTarget = outgoingEdges.some((e) => e.to === t.slug);
                    const isRelated = isSelected || isIncomingSource || isOutgoingTarget;

                    const nodeColor =
                      isSelected
                        ? '#2563eb'
                        : isIncomingSource
                        ? '#ea580c'
                        : isOutgoingTarget
                        ? '#0284c7'
                        : t.stage === 'chuzhong'
                        ? '#7c3aed'
                        : '#475569';

                    return (
                      <g
                        key={t.slug}
                        onClick={() => setSelectedSlug(t.slug)}
                        style={{ cursor: 'pointer' }}
                        opacity={selectedSlug && !isRelated ? 0.42 : 1}
                      >
                        {isSelected && (
                          <circle cx={coord.x} cy={coord.y} r="21" fill="#eff6ff" stroke="#2563eb" strokeWidth="2.4" />
                        )}
                        {isIncomingSource && (
                          <circle cx={coord.x} cy={coord.y} r="17" fill="#fff7ed" stroke="#ea580c" strokeWidth="1.8" strokeDasharray="3 2" />
                        )}
                        <circle
                          cx={coord.x}
                          cy={coord.y}
                          r={isSelected ? 13 : 10}
                          fill={nodeColor}
                          stroke="#ffffff"
                          strokeWidth="2"
                        />
                        <text
                          x={coord.x}
                          y={coord.y + 24}
                          textAnchor="middle"
                          fontSize={isSelected ? '11.5' : '10'}
                          fontWeight={isSelected ? '800' : '600'}
                          fill={isSelected ? '#1e40af' : '#1e293b'}
                        >
                          {t.title.length > 7 ? t.title.slice(0, 7) + '…' : t.title}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              )}
            </div>

            {/* 侧边详情抽屉（桌面并排不遮挡节点） */}
            {selectedTopic && (
              <div className={styles.drawerCard}>
                <div className={styles.drawerHeader}>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    <span className="badge badge-blue" style={{ fontSize: '0.72rem' }}>
                      {STAGES[selectedTopic.stage]?.name}
                    </span>
                    <span
                      className="badge"
                      style={{
                        fontSize: '0.72rem',
                        background: `${SUBJECTS[selectedTopic.subject]?.color}15`,
                        color: SUBJECTS[selectedTopic.subject]?.color,
                      }}
                    >
                      {selectedTopic.grade}
                    </span>
                  </div>
                  <button className={styles.drawerCloseBtn} onClick={() => setSelectedSlug(null)}>
                    <X size={18} />
                  </button>
                </div>

                <h3 className={styles.drawerTitle}>{selectedTopic.title}</h3>
                <p className={styles.drawerSummary}>{selectedTopic.summary}</p>

                {/* 前置依赖溯源列表 */}
                <div className={styles.drawerSectionTitle}>
                  <span>🚨 前置必修根基（做题卡壳先查这里）：</span>
                </div>
                <div className={styles.depList}>
                  {incomingEdges.length > 0 ? (
                    incomingEdges.map((edge) => {
                      const pre = topicMap.get(edge.from);
                      if (!pre) return null;
                      return (
                        <div
                          key={edge.from}
                          className={`${styles.depItem} ${styles.depItemPre}`}
                          onClick={() => setSelectedSlug(edge.from)}
                        >
                          <strong>{pre.title}</strong>
                          <span style={{ fontSize: '0.72rem', opacity: 0.85 }}>关联：{edge.label}</span>
                        </div>
                      );
                    })
                  ) : (
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontStyle: 'italic', padding: '4px 0' }}>
                      该知识点为底层基础启蒙，无前置门槛，可直接开始！
                    </div>
                  )}
                </div>

                {/* 进阶延伸列表 */}
                <div className={styles.drawerSectionTitle}>
                  <span>🚀 学通后可进阶（知识树生长方向）：</span>
                </div>
                <div className={styles.depList}>
                  {outgoingEdges.length > 0 ? (
                    outgoingEdges.map((edge) => {
                      const next = topicMap.get(edge.to);
                      if (!next) return null;
                      return (
                        <div
                          key={edge.to}
                          className={`${styles.depItem} ${styles.depItemNext}`}
                          onClick={() => setSelectedSlug(edge.to)}
                        >
                          <strong>{next.title}</strong>
                          <span style={{ fontSize: '0.72rem', opacity: 0.85 }}>进阶：{edge.label}</span>
                        </div>
                      );
                    })
                  ) : (
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontStyle: 'italic', padding: '4px 0' }}>
                      已是该分支当前的压轴巅峰考点！
                    </div>
                  )}
                </div>

                {/* 跳转进入该知识点详情页 */}
                <Link
                  href={`/${selectedTopic.stage}/${selectedTopic.subject}/${selectedTopic.slug}`}
                  className={styles.drawerEnterBtn}
                >
                  <span>进入交互实验室</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
