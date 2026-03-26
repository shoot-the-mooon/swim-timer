const CACHE_NAME = 'swim-timer-v1';

// オフライン動作のためにキャッシュ（保存）しておくべきファイルのリスト
const urlsToCache = [
  './',
  './index.html', // ユーザーが保存したHTMLファイル名に合わせてください（timer.html等の場合変更）
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  // 使用しているCDN（外部ライブラリ）も全てキャッシュする
  'https://unpkg.com/react@18/umd/react.development.js',
  'https://unpkg.com/react-dom@18/umd/react-dom.development.js',
  'https://unpkg.com/@babel/standalone/babel.min.js',
  'https://cdn.tailwindcss.com'
];

// インストール時にキャッシュを保存
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(urlsToCache);
      })
  );
});

// ネットワークリクエストの処理（オフライン時はキャッシュを返す）
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // キャッシュにデータがあればそれを返す（オフライン対応）
        if (response) {
          return response;
        }
        // キャッシュになければネットワークへ通信する
        return fetch(event.request);
      })
  );
});

// 古いキャッシュの削除処理
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});