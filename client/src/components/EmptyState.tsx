/** 卡片内"暂无热搜数据"提示 */
import './EmptyState.css';

export default function EmptyState() {
  return (
    <div className="empty-state">
      <span className="empty-icon">📭</span>
      <p className="empty-text">暂无热搜数据</p>
    </div>
  );
}
