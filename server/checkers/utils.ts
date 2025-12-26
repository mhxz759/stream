import fs from 'fs';
import path from 'path';
import { SocksProxyAgent } from 'socks-proxy-agent';

export function randomUserAgent() {
  const userAgents = [
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36",
    "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:124.0) Gecko/20100101 Firefox/124.0",
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.3 Mobile/15E148 Safari/604.1",
    "Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Mobile Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 13_4_1) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15",
    "Mozilla/5.0 (Windows NT 11.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36"
  ];
  return userAgents[Math.floor(Math.random() * userAgents.length)];
}

let cachedProxies: string[] = [];

function loadProxies() {
  if (cachedProxies.length > 0) return cachedProxies;
  
  const files = [
    'Socks5_(2)_1766789994124.txt',
    'Socks5_1766789994126.txt'
  ];

  let allProxies: string[] = [];
  for (const file of files) {
    const filePath = path.join(process.cwd(), 'attached_assets', file);
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf-8');
      const lines = content.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
      allProxies = [...allProxies, ...lines];
    }
  }
  cachedProxies = allProxies;
  return allProxies;
}

export function getRandomProxyAgent() {
  const proxies = loadProxies();
  if (proxies.length === 0) return null;
  
  const proxy = proxies[Math.floor(Math.random() * proxies.length)];
  return new SocksProxyAgent(`socks5://${proxy}`, {
    timeout: 5000
  });
}
