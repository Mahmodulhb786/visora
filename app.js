const $=id=>document.getElementById(id);
function show(text){$('out').textContent=text;}
$('copy').onclick=async()=>{await navigator.clipboard.writeText($('out').textContent);$('copy').textContent='Copied';setTimeout(()=>$('copy').textContent='Copy result',1200);};
$('download').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([$('out').textContent],{type:'text/plain'}));a.download=document.title.split(' —')[0].toLowerCase().replaceAll(' ','-')+'.txt';a.click();URL.revokeObjectURL(a.href);};

$('run').onclick=()=>{try{const r=Visora.analyzeHtml($('html').value,{llms:$('llms').value,oaiBot:$('oaiBot').value});
show(`Score: ${r.score}/100 — ${r.grade}\n\n`+r.checks.map(c=>`${c.ok?'PASS':'FAIL'}  ${c.name} (${c.earned}/${c.points})`).join('\n')+(r.fixes.length?'\n\nFix next:\n'+r.fixes.map((f,i)=>`${i+1}. ${f}`).join('\n'):'\n\nNothing to fix.')); }
if($('robots').value.trim()){const rb=Visora.analyzeRobots($('robots').value);
show($('out').textContent+'\n\nAI crawler access: '+rb.allowed+'/'+rb.total+' allowed ('+rb.score+'%)\n'+rb.results.map(x=>(x.status==='allowed'?'ALLOW ':'BLOCK ')+x.ai+' — '+x.bot+' ('+x.kind+')').join('\n'));}
}catch(e){show(e.message);}};
$('sample').onclick=()=>{$('html').value='<html><head><title>AI Spotlight — practical AI tools</title><meta name="description" content="Practical AI tools, automation workflows and product notes for creators, freelancers and small teams, updated weekly."><link rel="canonical" href="https://getaispotlight.com"><meta property="og:title" content="AI Spotlight"><meta property="og:description" content="Practical AI tools"></head><body><h1>AI Spotlight</h1><h2>FAQ</h2></body></html>';$('llms').value='no';$('robots').value='User-agent: *\nAllow: /\n\nUser-agent: GPTBot\nDisallow: /';$('run').click();};

$('fetchUrl').onclick=async()=>{const u=$('url').value.trim();if(!u){show('Enter a website URL first.');return;}
 const base=u.startsWith('http')?u:'https://'+u;show('Fetching '+base+' ...');
 try{const r=await fetch(base);$('html').value=await r.text();
  try{const rb=await fetch(new URL('/robots.txt',base));if(rb.ok)$('robots').value=await rb.text();}catch(e){}
  $('run').click();}
 catch(e){show('Browser blocked direct fetch for this site (CORS). Open view-source:'+base+', copy all, paste in Page HTML, then Generate.');}};
$('fixRobots').onclick=()=>{const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([Visora.generateRobotsFix()],{type:'text/plain'}));a.download='robots.txt';a.click();URL.revokeObjectURL(a.href);};
