/**
 * 数据获取 Hook — useEffect + fetch，三态分流（loading / error / ok）
 *
 * V1.0 可换 TanStack Query，只需改此 hook 内部实现，组件层不变。
 */
import { useState, useEffect, useCallback } from 'react';
import type { HotBoard, ApiResponse, FetchStatus } from '../types/hot';

/** 三个平台的静态元数据（后端缓存初始化中时前端展示用） */
const PLATFORM_META: Array<{
  platform: string;
  platformName: string;
  boardName: string;
  color: string;
  category: string;
}> = [
  {
    platform: 'weibo',
    platformName: '微博热搜',
    boardName: '实时热搜榜',
    color: '#f04142',
    category: '社交',
  },
  {
    platform: 'zhihu',
    platformName: '知乎热榜',
    boardName: '全站热榜',
    color: '#1772f6',
    category: '问答',
  },
  {
    platform: 'bilibili',
    platformName: 'B站热搜',
    boardName: '热门搜索',
    color: '#fb7299',
    category: '视频',
  },
];

interface UseHotBoardsResult {
  status: FetchStatus;
  boards: HotBoard[];
  error: string | null;
  refetch: () => void;
}

export function useHotBoards(): UseHotBoardsResult {
  const [status, setStatus] = useState<FetchStatus>('loading');
  const [boards, setBoards] = useState<HotBoard[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchBoards = useCallback(async () => {
    setStatus('loading');
    setError(null);

    try {
      const res = await fetch('/api/hot');

      if (!res.ok) {
        setStatus('error');
        setError('SERVER_ERROR');
        return;
      }

      const json: ApiResponse = await res.json();

      // 后端缓存为空（刚启动首轮抓取未完成）
      if (json.status === 'initializing' || !json.boards || json.boards.length === 0) {
        const placeholderBoards: HotBoard[] = PLATFORM_META.map((meta) => ({
          ...meta,
          status: 'initializing' as const,
          items: [],
        }));
        setBoards(placeholderBoards);
        setStatus('ok');
        return;
      }

      setBoards(json.boards);
      setStatus('ok');
    } catch {
      // fetch 抛异常（网络不通 / CORS 错误等）
      setStatus('error');
      setError('NETWORK_ERROR');
    }
  }, []);

  useEffect(() => {
    fetchBoards();
  }, [fetchBoards]);

  return { status, boards, error, refetch: fetchBoards };
}
