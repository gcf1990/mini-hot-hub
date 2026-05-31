/** errorCode → 用户友好中文文案 */
export const ERROR_MESSAGES: Record<string, string> = {
  FETCH_TIMEOUT: '数据加载超时，请稍后刷新',
  UPSTREAM_ERROR: '数据来源暂时不可用',
  PARSE_ERROR: '数据格式异常，正在修复中',
  RATE_LIMITED: '访问过于频繁，请稍后再试',
  NETWORK_ERROR: '网络连接失败，请检查网络后刷新',
  SERVER_ERROR: '服务暂时不可用，请稍后重试',
};

/** 平台源站链接（用于错误卡片"访问 xxx →"） */
export const PLATFORM_URLS: Record<string, string> = {
  weibo: 'https://weibo.com',
  zhihu: 'https://www.zhihu.com',
  bilibili: 'https://www.bilibili.com',
};
