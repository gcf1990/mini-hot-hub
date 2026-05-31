/** 顶层 App — 状态分流：loading / error / ok */
import { useHotBoards } from './hooks/useHotBoards';
import { ERROR_MESSAGES } from './constants/messages';
import Header from './components/Header';
import Footer from './components/Footer';
import Skeleton from './components/Skeleton';
import ErrorBanner from './components/ErrorBanner';
import HotGrid from './components/HotGrid';
import './App.css';

export default function App() {
  const { status, boards, error, refetch } = useHotBoards();

  return (
    <>
      <Header />
      <main className="page">
        {status === 'loading' && <Skeleton />}

        {status === 'error' && (
          <ErrorBanner
            message={
              error
                ? ERROR_MESSAGES[error] || error
                : ERROR_MESSAGES.SERVER_ERROR
            }
            onRetry={refetch}
          />
        )}

        {status === 'ok' && <HotGrid boards={boards} />}
      </main>
      <Footer />
    </>
  );
}
