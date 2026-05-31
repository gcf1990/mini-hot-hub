/** 单条热搜数据 */
export interface HotItem {
  rank: number;
  title: string;
  url: string;
  heat: string;
}

/** 单个平台的热榜数据 */
export interface HotBoard {
  platform: string;
  platformName: string;
  boardName: string;
  color: string;
  category: string;
  status: 'ok' | 'error' | 'empty' | 'initializing';
  errorMessage?: string;
  items: HotItem[];
}

/** GET /api/hot 返回格式 */
export interface ApiResponse {
  updateTime: string;
  boards?: HotBoard[];
  board?: HotBoard;
  status?: string;
}

/** useHotBoards 的三态 */
export type FetchStatus = 'loading' | 'error' | 'ok';
