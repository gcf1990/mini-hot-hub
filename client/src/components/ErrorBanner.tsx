/** 全局错误横幅 — 用于 fetch 失败（NetworkError / 后端 500） */
import './ErrorBanner.css';

interface ErrorBannerProps {
  message: string;
  onRetry: () => void;
}

export default function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div className="error-banner">
      <p className="error-icon">⚠️</p>
      <p className="error-message">{message}</p>
      <button className="error-retry-btn" onClick={onRetry}>
        重新加载
      </button>
    </div>
  );
}
