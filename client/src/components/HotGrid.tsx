/** 热榜卡片网格 — CSS Grid 容器 */
import type { HotBoard } from '../types/hot';
import HotCard from './HotCard';
import './HotGrid.css';

interface HotGridProps {
  boards: HotBoard[];
}

export default function HotGrid({ boards }: HotGridProps) {
  return (
    <section className="hot-grid" aria-label="热搜榜单">
      {boards.map((board) => (
        <HotCard key={board.platform} board={board} />
      ))}
    </section>
  );
}
