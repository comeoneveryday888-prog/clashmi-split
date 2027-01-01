// ClashMi 分流 v3：AI/X/Instagram/Google/Telegram -> PROXY；其余 -> 直连
function main(config) {
  var groups = config['proxy-groups'] || [];
  var proxyName = null;
  for (var i = 0; i < groups.length; i++) {
    if (groups[i].name === 'PROXY') { proxyName = 'PROXY'; break; }
  }
  if (!proxyName && groups.length > 0) proxyName = groups[0].name;
  if (!proxyName && config.proxies && config.proxies.length > 0) proxyName = config.proxies[0].name;
  if (!proxyName) return config;
  var proxySites = ['chatgpt.com','openai.com','oaistatic.com','oaiusercontent.com','muse.ai','meta.ai','facebook.net','meta.com','muse.ai','hatch.ai','metaaivm.com','ai.meta.com','graph.facebook.com','connect.facebook.net','gemini.google.com','aistudio.google.com','x.com','twitter.com','twimg.com','instagram.com','cdninstagram.com','facebook.com','fbcdn.net','google.com','googleapis.com','gstatic.com','googleusercontent.com','youtube.com','ytimg.com','telegram.org','t.me','telegram.me','whatsapp.com','whatsapp.net','tiktok.com','tiktokv.com','tiktokcdn.com','musical.ly','byteoversea.com','muscdn.com','tiktokcdn-us.com','github.com','githubusercontent.com','githubassets.com','oracle.com','oraclecloud.com','cybersource.com','snapchat.com','snap.com','sc-cdn.net','sc-dev.net','sc-static.net','apple.com','a1.hr','corvus.hr'];
  var rules = [];
  for (var k = 0; k < proxySites.length; k++) rules.push('DOMAIN-SUFFIX,' + proxySites[k] + ',' + proxyName);
  rules.push('IP-CIDR,127.0.0.0/8,DIRECT,no-resolve');
  rules.push('IP-CIDR,10.0.0.0/8,DIRECT,no-resolve');
  rules.push('IP-CIDR,172.16.0.0/12,DIRECT,no-resolve');
  rules.push('IP-CIDR,192.168.0.0/16,DIRECT,no-resolve');
  rules.push('MATCH,DIRECT');
  config.rules = rules;
  return config;
}
