/** 单条热搜行 — 排名 + 标题 + 热度 */
import type { HotItem } from '../types/hot';
import './RankItem.css';

interface RankItemProps {
  item: HotItem;
}

export default function RankItem({ item }: RankItemProps) {
  const rankClass = item.rank <= 3 ? `rank-no rank-top-${item.rank}` : 'rank-no';

  return (
    <li className="rank-item">
      <span className={rankClass}>{item.rank}</span>
      <a
        className="rank-title"
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        title={item.title}
      >
        {item.title}
      </a>
      <span className="rank-heat">{item.heat}</span>
    </li>
  );
}
