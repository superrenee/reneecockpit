export async function onRequest(context) {
  const headers = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };

  // 尝试多个新闻源
  const sources = [
    'https://api.vvhan.com/api/hotlist/toutiao',
    'https://tenapi.cn/v2/toutiao'
  ];

  for (const url of sources) {
    try {
      const resp = await fetch(url, { signal: AbortSignal.timeout(5000) });
      const data = await resp.json();
      const items = extractItems(data);
      if (items && items.length > 0) {
        return new Response(JSON.stringify({ ok: true, items: items.slice(0, 10) }), { headers });
      }
    } catch(e) {}
  }

  return new Response(JSON.stringify({ ok: false, items: [] }), { headers });
}

function extractItems(data) {
  if (data.success && data.data && Array.isArray(data.data))
    return data.data.map(i => ({ title: i.title, desc: i.desc || '', url: i.url || '#' }));
  if (Array.isArray(data?.data))
    return data.data.slice(0, 10).map(i => ({ title: (i.title||i.name), desc: '', url: i.url || '#' }));
  return null;
}
