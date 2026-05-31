/**
 * 单平台热榜卡片
 *
 * 按 board.status 渲染四种 UI：
 * - ok → 正常榜单
 * - initializing → "正在获取数据…"
 * - empty → <EmptyState />
 * - error → 友好提示 + 源站链接
 */
import type { HotBoard } from '../types/hot';
import { ERROR_MESSAGES, PLATFORM_URLS } from '../constants/messages';
import RankItem from './RankItem';
import EmptyState from './EmptyState';
import './HotCard.css';

interface HotCardProps {
  board: HotBoard;
}

export default function HotCard({ board }: HotCardProps) {
  return (
    <article
      className="hot-card"
      style={{ '--platform-color': board.color } as React.CSSProperties}
      aria-label={`${board.platformName} ${board.boardName}`}
    >
      {/* 卡片头部 — 所有状态都展示 */}
      <header className="card-header">
        <div className="platform">
          <span className="platform-mark" />
          <h2 className="platform-title">{board.platformName}</h2>
        </div>
        <span className="board-name">{board.boardName}</span>
      </header>

      {/* 卡片内容 — 按状态分流 */}
      {board.status === 'ok' && (
        <ol className="rank-list">
          {board.items.map((item) => (
            <RankItem key={item.rank} item={item} />
          ))}
        </ol>
      )}

      {board.status === 'initializing' && (
        <div className="card-state">
          <span className="card-state-text">正在获取数据…</span>
        </div>
      )}

      {board.status === 'empty' && <EmptyState />}

      {board.status === 'error' && (
        <div className="card-state card-state-error">
          <p className="card-error-message">
            {board.errorMessage
              ? ERROR_MESSAGES[board.errorMessage] || board.errorMessage
              : '数据加载失败，请稍后刷新'}
          </p>
          <a
            className="card-source-link"
            href={PLATFORM_URLS[board.platform] || '#'}
            target="_blank"
            rel="noopener noreferrer"
          >
            访问{board.platformName} →
          </a>
        </div>
      )}

      {/* 卡片底部 — 所有状态都展示 */}
      <footer className="card-footer">更新于：刚刚</footer>
    </article>
  );
}
