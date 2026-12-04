// Service Worker：讓計數器在沒有網路時也能打開
// 策略：有網路時先抓最新版（同時更新快取），沒網路時改用快取，
// 所以更新網站後，大家有網路時重新整理就會拿到新版。

const CACHE = 'nivel-counter-v4';          // 快取名稱；大改版時可以改版號
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png']; // 要預先存起來的檔案

// 安裝：把必要檔案先存進快取
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
  self.skipWaiting(); // 新版 Service Worker 立即接手，不用等所有分頁關閉
});

// 啟用：刪掉舊版本的快取
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim(); // 讓目前開著的頁面也由新版控制
});

// 攔截請求：網路優先，失敗時讀快取
self.addEventListener('fetch', event => {
  const req = event.request;
  // 只處理本站的 GET 請求
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  event.respondWith(
    fetch(req)
      .then(res => {
        // 抓到新版就順便更新快取
        const copy = res.clone();
        caches.open(CACHE).then(cache => cache.put(req, copy));
        return res;
      })
      .catch(() =>
        // 沒網路：用快取；網址帶參數等找不到時退回首頁
        caches.match(req).then(hit => hit || caches.match('./index.html'))
      )
  );
});
