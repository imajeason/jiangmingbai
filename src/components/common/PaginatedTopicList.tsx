'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { TopicItem } from '@/types';
import TopicCard from '@/components/common/TopicCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from '@/styles/home.module.css';

interface PaginatedTopicListProps {
  topics: TopicItem[];
  pageSize?: number;
}

/** 计算分页窗口：最多显示 10 个连续页码（围绕当前页展开），并在首尾必要时显示 1 / totalPages 和省略号 */
function getPaginationItems(currentPage: number, totalPages: number): (number | 'ellipsis-start' | 'ellipsis-end')[] {
  const maxWindow = 10;
  if (totalPages <= maxWindow) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  let start = Math.max(1, currentPage - 4);
  let end = start + maxWindow - 1;
  if (end > totalPages) {
    end = totalPages;
    start = Math.max(1, end - maxWindow + 1);
  }

  const items: (number | 'ellipsis-start' | 'ellipsis-end')[] = [];
  if (start > 1) {
    items.push(1);
    if (start > 2) items.push('ellipsis-start');
  }
  for (let p = start; p <= end; p++) {
    items.push(p);
  }
  if (end < totalPages) {
    if (end < totalPages - 1) items.push('ellipsis-end');
    items.push(totalPages);
  }
  return items;
}

export default function PaginatedTopicList({ topics, pageSize = 6 }: PaginatedTopicListProps) {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const totalPages = Math.max(1, Math.ceil(topics.length / pageSize));

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [currentPage, totalPages]);

  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const currentTopics = topics.slice(startIndex, startIndex + pageSize);

  const pageItems = useMemo(() => getPaginationItems(safePage, totalPages), [safePage, totalPages]);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages || page === safePage) return;
    setCurrentPage(page);
    if (containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (topics.length === 0) return null;

  return (
    <div ref={containerRef}>
      {/* 知识点卡片网格 */}
      <div className={styles.grid}>
        {currentTopics.map((topic) => (
          <TopicCard key={topic.id} topic={topic} />
        ))}
      </div>

      {/* 翻页控制器（当知识点数量大于单页容量时显示） */}
      {totalPages > 1 && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            marginTop: '36px',
            paddingTop: '20px',
            borderTop: '1px solid var(--color-border)',
          }}
        >
          <div style={{ fontSize: '0.85rem', color: '#64748b', whiteSpace: 'nowrap' }}>
            共 <strong>{topics.length}</strong> 个知识点，当前第 <strong>{safePage}</strong> / <strong>{totalPages}</strong> 页
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '6px',
              maxWidth: '100%',
            }}
          >
            {/* 上一页 */}
            <button
              onClick={() => handlePageChange(safePage - 1)}
              disabled={safePage === 1}
              className="btn btn-secondary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 12px',
                height: '36px',
                fontSize: '0.85rem',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                opacity: safePage === 1 ? 0.5 : 1,
                cursor: safePage === 1 ? 'not-allowed' : 'pointer',
              }}
            >
              <ChevronLeft size={16} />
              <span>上一页</span>
            </button>

            {/* 滑动窗口页码 */}
            {pageItems.map((item) => {
              if (item === 'ellipsis-start' || item === 'ellipsis-end') {
                return (
                  <span
                    key={item}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minWidth: '28px',
                      height: '36px',
                      color: '#94a3b8',
                      fontSize: '0.9rem',
                      userSelect: 'none',
                    }}
                  >
                    …
                  </span>
                );
              }
              const isActive = item === safePage;
              return (
                <button
                  key={item}
                  onClick={() => handlePageChange(item)}
                  className={`btn ${isActive ? 'btn-primary' : 'btn-secondary'}`}
                  style={{
                    minWidth: '36px',
                    height: '36px',
                    padding: '0 8px',
                    fontSize: '0.875rem',
                    fontWeight: isActive ? 700 : 500,
                    flexShrink: 0,
                  }}
                >
                  {item}
                </button>
              );
            })}

            {/* 下一页 */}
            <button
              onClick={() => handlePageChange(safePage + 1)}
              disabled={safePage === totalPages}
              className="btn btn-secondary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 12px',
                height: '36px',
                fontSize: '0.85rem',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                opacity: safePage === totalPages ? 0.5 : 1,
                cursor: safePage === totalPages ? 'not-allowed' : 'pointer',
              }}
            >
              <span>下一页</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
