// Reads the channel's public YouTube feed and writes feed.js. New videos then appear on the site.
// Run: node update-videos.mjs   (needs Node 18 or newer)
import { readFile, writeFile } from 'node:fs/promises';
const CHANNEL = 'UCxYZ4TgjsjaRpGMg5mVO4pQ';
const FILE = new URL('./public/feed.js', import.meta.url);
const plain = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&');
export const parse = xml => [...xml.matchAll(/<entry>[\s\S]*?<\/entry>/g)].map(([e]) => ({
  id: e.match(/<yt:videoId>([\w-]{11})</)?.[1],
  title: plain(e.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ''),
  date: e.match(/<published>([^<]+)</)?.[1]
})).filter(v => v.id);
const source = process.argv[2];   // a saved feed file, for testing
const get = async () => {
  if (source) return readFile(source, 'utf8');
  const r = await fetch('https://www.youtube.com/feeds/videos.xml?channel_id=' + CHANNEL);
  if (!r.ok) throw new Error('YouTube feed answered ' + r.status);
  return r.text();
};
// The feed lists only the latest videos, so older ones are kept from the last run.
const old = JSON.parse((await readFile(FILE, 'utf8').catch(() => '')).match(/const FEED = (\[[\s\S]*\]);/)?.[1] ?? '[]');
const all = new Map(old.map(v => [v.id, v]));
for (const v of parse(await get())) all.set(v.id, v);
const list = [...all.values()].sort((a, b) => b.date.localeCompare(a.date));
await writeFile(FILE, '// Written by update-videos.mjs. Do not edit by hand.\nconst FEED = ' + JSON.stringify(list, null, 1) + ';\n');
console.log(list.length + ' videos in feed.js');
