(function(root){'use strict';
function has(re,s){return re.test(s);}
function analyzeHtml(html,{llms='unknown',oaiBot='unknown'}={}){
 const s=String(html||'');if(s.trim().length<20)throw new Error('Paste the page HTML first');
 const checks=[];
 const add=(name,ok,fix,points)=>checks.push({name,ok,fix,points,earned:ok?points:0});
 const title=(s.match(/<title[^>]*>([^<]*)<\/title>/i)||[])[1]||'';
 add('Title tag (10-70 chars)',title.trim().length>=10&&title.trim().length<=70,'Add a clear 10-70 character title with your main keyword.',10);
 add('Meta description',has(/<meta[^>]+name=["']description["'][^>]+content=["'][^"']{50,}/i,s),'Add a 120-160 character meta description answering what the page offers.',15);
 add('Canonical URL',has(/<link[^>]+rel=["']canonical["']/i,s),'Add a canonical link so AI/search engines cite the right URL.',10);
 add('Open Graph tags',has(/property=["']og:title["']/i,s)&&has(/property=["']og:description["']/i,s),'Add og:title and og:description for rich citations and shares.',10);
 add('Structured data (JSON-LD)',has(/application\/ld\+json/i,s),'Add JSON-LD schema (Organization, Product, FAQ or Article) so machines can parse facts.',15);
 add('Single H1 heading',((s.match(/<h1[\s>]/gi)||[]).length===1),'Use exactly one H1 that states the page topic plainly.',10);
 add('FAQ or Q&A content',has(/faq|frequently asked/i,s),'Add a short FAQ section; AI answers love direct question-answer pairs.',10);
 add('llms.txt file',llms==='yes',llms==='no'?'Create /llms.txt summarising your site for AI crawlers.':'Check yourdomain.com/llms.txt and add one if missing.',10);
 add('ChatGPT crawler allowed (OAI-Searchbot)',oaiBot==='yes',oaiBot==='no'?'Allow OAI-Searchbot in robots.txt, otherwise ChatGPT search cannot include the site.':'Check robots.txt: OAI-Searchbot must not be blocked for ChatGPT search eligibility.',10);
 const score=checks.reduce((a,c)=>a+c.earned,0);
 const grade=score>=85?'Excellent':score>=65?'Good':score>=40?'Needs work':'Poor';
 return {score,grade,checks,fixes:checks.filter(c=>!c.ok).map(c=>c.fix)};}

const AI_BOTS=[
 {ai:'ChatGPT (OpenAI)',bot:'OAI-Searchbot',kind:'search'},
 {ai:'ChatGPT (OpenAI)',bot:'ChatGPT-User',kind:'assistant'},
 {ai:'ChatGPT (OpenAI)',bot:'GPTBot',kind:'training'},
 {ai:'Claude (Anthropic)',bot:'Claude-SearchBot',kind:'search'},
 {ai:'Claude (Anthropic)',bot:'Claude-User',kind:'assistant'},
 {ai:'Claude (Anthropic)',bot:'ClaudeBot',kind:'training'},
 {ai:'Perplexity',bot:'PerplexityBot',kind:'search'},
 {ai:'Perplexity',bot:'Perplexity-User',kind:'assistant'},
 {ai:'Google Gemini / AI Overviews',bot:'Googlebot',kind:'search'},
 {ai:'Google Gemini',bot:'Google-Extended',kind:'training'},
 {ai:'Google (other AI)',bot:'GoogleOther',kind:'training'},
 {ai:'Microsoft Copilot / Bing',bot:'Bingbot',kind:'search'},
 {ai:'Meta AI',bot:'Meta-WebIndexer',kind:'search'},
 {ai:'Meta AI',bot:'Meta-ExternalFetcher',kind:'assistant'},
 {ai:'Meta AI',bot:'Meta-ExternalAgent',kind:'training'},
 {ai:'Apple Intelligence / Siri',bot:'Applebot',kind:'search'},
 {ai:'Apple Intelligence',bot:'Applebot-Extended',kind:'training'},
 {ai:'Amazon Alexa / Rufus',bot:'Amzn-SearchBot',kind:'search'},
 {ai:'Amazon Alexa',bot:'Amzn-User',kind:'assistant'},
 {ai:'Amazon AI',bot:'Amazonbot',kind:'training'},
 {ai:'Mistral (Le Chat)',bot:'MistralAI-Index',kind:'search'},
 {ai:'Mistral (Le Chat)',bot:'MistralAI-User',kind:'assistant'},
 {ai:'Mistral',bot:'MistralAI-Training',kind:'training'},
 {ai:'DuckDuckGo AI',bot:'DuckAssistBot',kind:'search'},
 {ai:'ByteDance (TikTok/Doubao)',bot:'Bytespider',kind:'training'},
 {ai:'Common Crawl (many AIs)',bot:'CCBot',kind:'training'},
 {ai:'Cohere',bot:'cohere-ai',kind:'training'},
 {ai:'You.com',bot:'YouBot',kind:'search'},
 {ai:'Grok (xAI)',bot:'xAI-SearchBot',kind:'search'},
 {ai:'Grok (xAI)',bot:'GrokBot',kind:'training'},
 {ai:'Kimi (Moonshot)',bot:'Kimi-SearchBot',kind:'search'},
 {ai:'Kimi (Moonshot)',bot:'Kimi-User',kind:'assistant'},
 {ai:'Qwen (Alibaba)',bot:'Qwen-User',kind:'assistant'},
 {ai:'DeepSeek',bot:'DeepSeekBot',kind:'training'},
 {ai:'Baidu Ernie',bot:'Baiduspider',kind:'search'},
 {ai:'Baidu Ernie',bot:'ERNIEBot',kind:'training'},
 {ai:'YandexGPT',bot:'YandexBot',kind:'search'},
 {ai:'YandexGPT',bot:'YandexAdditional',kind:'training'},
 {ai:'Huawei Petal / PanGu',bot:'PetalBot',kind:'search'},
 {ai:'Huawei PanGu',bot:'PanguBot',kind:'training'},
 {ai:'Naver Cue',bot:'Yeti',kind:'search'},
 {ai:'Seznam AI',bot:'SeznamBot',kind:'search'},
 {ai:'Qwant AI',bot:'Qwantbot',kind:'search'},
 {ai:'Mojeek',bot:'MojeekBot',kind:'search'},
 {ai:'Kagi',bot:'Kagibot',kind:'search'},
 {ai:'Allen AI (OLMo)',bot:'AI2Bot',kind:'training'},
 {ai:'Allen AI (Dolma)',bot:'AI2Bot-Dolma',kind:'training'},
 {ai:'Diffbot',bot:'Diffbot',kind:'training'},
 {ai:'Diffbot',bot:'Diffbot-User',kind:'assistant'},
 {ai:'Phind',bot:'PhindBot',kind:'search'},
];
function analyzeRobots(text){
 const groups={};let current=[];
 String(text||'').split('\n').forEach(raw=>{
  const line=raw.split('#')[0].trim();if(!line)return;
  const i=line.indexOf(':');if(i<0)return;
  const key=line.slice(0,i).trim().toLowerCase(),val=line.slice(i+1).trim();
  if(key==='user-agent'){current=[val.toLowerCase()];current.forEach(a=>groups[a]=groups[a]||[]);}
  else if(key==='disallow'||key==='allow'){current.forEach(a=>groups[a].push({rule:key,path:val}));}});
 const wildcard=groups['*']||[];
 const results=AI_BOTS.map(({ai,bot,kind})=>{
  const own=groups[bot.toLowerCase()];
  const rules=own&&own.length?own:wildcard;
  const blocked=rules.some(r=>r.rule==='disallow'&&r.path==='/')&&!rules.some(r=>r.rule==='allow'&&r.path==='/');
  return {ai,bot,kind,status:blocked?'blocked':'allowed'};});
 const allowed=results.filter(r=>r.status==='allowed').length;
 return {results,allowed,total:results.length,score:Math.round(allowed/results.length*100)};}
function generateRobotsFix(sitemapUrl){
 const lines=['# Allow all major AI crawlers (generated by Visora)','User-agent: *','Allow: /',''];
 AI_BOTS.forEach(({bot})=>{lines.push('User-agent: '+bot,'Allow: /','');});
 if(sitemapUrl)lines.push('Sitemap: '+sitemapUrl);
 return lines.join('\n');}
const api={analyzeHtml,analyzeRobots,AI_BOTS,generateRobotsFix};
if(typeof module!=='undefined')module.exports=api;root.Visora=api;})(typeof window!=='undefined'?window:globalThis);
