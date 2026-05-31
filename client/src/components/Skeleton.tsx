/** 骨架屏 — 3 张卡片轮廓占位，用于全局 loading 状态 */
import './Skeleton.css';

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      {/* 卡片头部 */}
      <div className="skeleton-header">
        <div className="skeleton-platform-mark" />
        <div className="skeleton-title" />
        <div className="skeleton-badge" />
      </div>
      {/* 10 条榜单骨架 */}
      <div className="skeleton-list">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="skeleton-item">
            <div className="skeleton-rank" />
            <div className="skeleton-text" />
            <div className="skeleton-heat" />
          </div>
        ))}
      </div>
      {/* 卡片底部 */}
      <div className="skeleton-footer" />
    </div>
  );
}

export default function Skeleton() {
  return (
    <div className="skeleton-grid">
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </div>
  );
}
