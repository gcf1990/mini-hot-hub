/** 顶部导航栏 — sticky，包含站点标题和描述 */
import './Header.css';

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <h1 className="site-title">今日热搜</h1>
        <p className="site-desc">
          聚合全网热点，快速浏览微博、知乎、B站实时趋势。
        </p>
      </div>
    </header>
  );
}
