/**
 * Mock 服务器 — 返回模拟热榜数据，用于前端开发调试
 * 用法：node mock-server.mjs
 */
import http from 'node:http';

const PORT = 3001;

const MOCK_DATA = {
  updateTime: new Date().toISOString(),
  boards: [
    {
      platform: 'weibo',
      platformName: '微博热搜',
      boardName: '实时热搜榜',
      color: '#f04142',
      category: '社交',
      status: 'ok',
      items: [
        { rank: 1, title: '多地发布高温橙色预警', url: 'https://s.weibo.com/weibo?q=%23高温橙色预警%23', heat: '488.6万' },
        { rank: 2, title: '某明星官宣新剧引发热议', url: 'https://s.weibo.com/weibo?q=%23某明星新剧%23', heat: '412.1万' },
        { rank: 3, title: '高考成绩陆续公布', url: 'https://s.weibo.com/weibo?q=%23高考成绩%23', heat: '367.8万' },
        { rank: 4, title: 'NBA总决赛精彩对决', url: 'https://s.weibo.com/weibo?q=%23NBA总决赛%23', heat: '321.5万' },
        { rank: 5, title: '某科技公司发布新产品', url: 'https://s.weibo.com/weibo?q=%23新品发布%23', heat: '298.3万' },
        { rank: 6, title: '热门综艺节目最新一期', url: 'https://s.weibo.com/weibo?q=%23热门综艺%23', heat: '275.0万' },
        { rank: 7, title: '国际局势最新动态', url: 'https://s.weibo.com/weibo?q=%23国际局势%23', heat: '248.7万' },
        { rank: 8, title: '某地发生重大交通事故', url: 'https://s.weibo.com/weibo?q=%23交通事故%23', heat: '220.4万' },
        { rank: 9, title: '股市行情波动引发关注', url: 'https://s.weibo.com/weibo?q=%23股市行情%23', heat: '195.2万' },
        { rank: 10, title: '端午节假期旅游数据出炉', url: 'https://s.weibo.com/weibo?q=%23端午旅游%23', heat: '160.5万' },
      ],
    },
    {
      platform: 'zhihu',
      platformName: '知乎热榜',
      boardName: '全站热榜',
      color: '#1772f6',
      category: '问答',
      status: 'ok',
      items: [
        { rank: 1, title: '如何看待最近的人工智能发展趋势？', url: 'https://www.zhihu.com/question/123456', heat: '892万热度' },
        { rank: 2, title: '有哪些值得推荐的学习方法？', url: 'https://www.zhihu.com/question/234567', heat: '756万热度' },
        { rank: 3, title: '为什么年轻人越来越不愿意结婚？', url: 'https://www.zhihu.com/question/345678', heat: '689万热度' },
        { rank: 4, title: '如何评价某公司的商业模式？', url: 'https://www.zhihu.com/question/456789', heat: '612万热度' },
        { rank: 5, title: '有哪些冷门但有趣的冷知识？', url: 'https://www.zhihu.com/question/567890', heat: '548万热度' },
        { rank: 6, title: '买房和租房哪个更划算？', url: 'https://www.zhihu.com/question/678901', heat: '503万热度' },
        { rank: 7, title: '如何提高工作效率？', url: 'https://www.zhihu.com/question/789012', heat: '467万热度' },
        { rank: 8, title: '有哪些值得关注的科技趋势？', url: 'https://www.zhihu.com/question/890123', heat: '421万热度' },
        { rank: 9, title: '如何看待远程办公的未来？', url: 'https://www.zhihu.com/question/901234', heat: '385万热度' },
        { rank: 10, title: '什么样的简历更容易获得面试？', url: 'https://www.zhihu.com/question/123450', heat: '309万热度' },
      ],
    },
    {
      platform: 'bilibili',
      platformName: 'B站热搜',
      boardName: '热门搜索',
      color: '#fb7299',
      category: '视频',
      status: 'ok',
      items: [
        { rank: 1, title: '某某游戏实况', url: 'https://search.bilibili.com/all?keyword=%E6%B8%B8%E6%88%8F%E5%AE%9E%E5%86%B5', heat: '312.8万' },
        { rank: 2, title: '新番推荐', url: 'https://search.bilibili.com/all?keyword=%E6%96%B0%E7%95%AA%E6%8E%A8%E8%8D%90', heat: '287.5万' },
        { rank: 3, title: '某某UP主新视频', url: 'https://search.bilibili.com/all?keyword=UP%E4%B8%BB', heat: '254.3万' },
        { rank: 4, title: '音乐推荐', url: 'https://search.bilibili.com/all?keyword=%E9%9F%B3%E4%B9%90%E6%8E%A8%E8%8D%90', heat: '231.0万' },
        { rank: 5, title: '科技数码评测', url: 'https://search.bilibili.com/all?keyword=%E7%A7%91%E6%8A%80%E8%AF%84%E6%B5%8B', heat: '208.6万' },
        { rank: 6, title: '美食探店', url: 'https://search.bilibili.com/all?keyword=%E7%BE%8E%E9%A3%9F%E6%8E%A2%E5%BA%97', heat: '185.4万' },
        { rank: 7, title: '搞笑合集', url: 'https://search.bilibili.com/all?keyword=%E6%90%9E%E7%AC%91%E5%90%88%E9%9B%86', heat: '162.1万' },
        { rank: 8, title: '健身教程', url: 'https://search.bilibili.com/all?keyword=%E5%81%A5%E8%BA%AB%E6%95%99%E7%A8%8B', heat: '143.7万' },
        { rank: 9, title: 'Vlog日常分享', url: 'https://search.bilibili.com/all?keyword=Vlog%E6%97%A5%E5%B8%B8', heat: '120.9万' },
        { rank: 10, title: '学习干货', url: 'https://search.bilibili.com/all?keyword=%E5%AD%A6%E4%B9%A0%E5%B9%B2%E8%B4%A7', heat: '98.6万' },
      ],
    },
  ],
};

const server = http.createServer((req, res) => {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (url.pathname === '/api/hot') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(MOCK_DATA));
  } else if (url.pathname.startsWith('/api/hot/')) {
    const source = url.pathname.split('/').pop();
    const board = MOCK_DATA.boards.find((b) => b.platform === source);
    if (board) {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ updateTime: new Date().toISOString(), board }));
    } else {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'INVALID_SOURCE', message: `不支持的数据源: ${source}` }));
    }
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Mock server running at http://localhost:${PORT}`);
  console.log(`GET http://localhost:${PORT}/api/hot`);
});
