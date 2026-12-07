/* STORE OPS 입구 페이지용 서비스 워커: 설치(앱으로 열기)를 가능하게 하고, 인터넷이 끊기면 안내 화면을 보여 줌. 앱 데이터는 저장하지 않음 */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>STORE OPS</title>' +
    '<body style="margin:0;display:grid;place-items:center;height:100vh;background:#121212;color:#F5F1EA;font-family:sans-serif;text-align:center">' +
    '<div><div style="font-size:15px;letter-spacing:.3em;margin-bottom:18px">STORE OPS</div>인터넷 연결을 확인한 뒤 다시 열어 주세요.</div>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
