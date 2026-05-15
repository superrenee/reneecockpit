export async function onRequest(context) {
  const { request, env } = context;
  const headers = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };

  if (request.method === 'OPTIONS') {
    return new Response(null, { headers });
  }

  if (request.method === 'GET') {
    const list = JSON.parse(await env.COCKPIT_KV.get('messages') || '[]');
    return new Response(JSON.stringify(list), { headers });
  }

  if (request.method === 'POST') {
    const { name, text } = await request.json();
    if (!text || text.length > 200) return new Response('{"error":"内容1-200字"}', { status: 400, headers });
    const list = JSON.parse(await env.COCKPIT_KV.get('messages') || '[]');
    list.unshift({ name: (name || '匿名').slice(0, 12), text: text.slice(0, 200), time: Date.now() });
    if (list.length > 50) list.length = 50;
    await env.COCKPIT_KV.put('messages', JSON.stringify(list));
    return new Response(JSON.stringify({ ok: true }), { headers });
  }

  return new Response('{"error":"Method not allowed"}', { status: 405, headers });
}
