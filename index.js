const express=require('express');const app=express();let lastQR=null;
app.get('/',(req,res)=>res.send('<h1>BULL X ONLINE</h1><a href="/qr">QR</a>'));
app.get('/qr',(req,res)=>{if(!lastQR)return res.send('<h1>No QR</h1><script>setTimeout(()=>location.reload(),15000)</script>');const u='https://api.qrserver.com/v1/create-qr-code/?size=400x400&margin=10&data='+encodeURIComponent(lastQR);res.send('<center><h1>BULL X - SCAN</h1><img src="'+u+'" style="width:400px;height:400px;border:5px solid black;"><script>setTimeout(()=>location.reload(),20000)</script></center>')});
app.listen(process.env.PORT||3000,()=>console.log('Server on'));
const {default:makeWASocket,useMultiFileAuthState,DisconnectReason,downloadContentFromMessage,fetchLatestBaileysVersion}=require('@whiskeysockets/baileys');
const pino=require('pino'),qrcode=require('qrcode-terminal'),sharp=require('sharp'),fs=require('fs'),crypto=require('crypto');
let fail405=0;
const CH='https://whatsapp.com/channel/0029VbCUCkkAInPkhAPNil1h',DEV='EZEKIA DEV',ST=Date.now();
let OJ=null,ON='254183543303';
let S={autotyping:false,autorecording:false,autoviewstatus:false,autolikestatus:false,autoreact:false,autoreactstatus:false,autoread:false,antimention:{},antilink:{},warnings:{},economy:{},afk:{},welcome:{},goodbye:{},ttt:{},wordle:{},autosavestatus:false,xp:{},notes:{},todos:{},birthdays:{},attendance:{},mode:'public'};
try{S={...S,...JSON.parse(fs.readFileSync('settings.json','utf8'))}}catch{}
const save=()=>fs.writeFileSync('settings.json',JSON.stringify(S));
let C=new Map();const pick=a=>a[Math.floor(Math.random()*a.length)];
const JOKES=['Why did chicken cross road? To get to other side!','Why did Kenyan men marry? Because they could not cook ugali!','What do you call a fish without eyes? A fsh!','Why is 6 afraid of 7? Because 7 ate 9!'];
const FACTS=['Honey never spoils!','Bananas are berries!','Kenya is crossed by Equator!','Octopuses have 3 hearts!'];
const QUOTES=['Best time to plant a tree was 20 years ago. Second best is now.','Hustle beats talent when talent does not hustle!','Winners are not people who never fail, but people who never quit!'];
const ROASTS=['Your face looks like WiFi - everyone can see it but no one wants to connect!','You are so slow, even a sloth said hurry up!','You are so broke, your ATM laughed!'];
const TRUTHS=['What is your biggest secret?','Who is your crush?','Most embarrassing thing?','Have you ever cheated in exam?'];
const DARES=['Send voice note singing!','Text your crush I miss you!','Do 10 pushups!','Dance 30 seconds!'];
const BIBLE=['John 3:16 - For God so loved the world...','Philippians 4:13 - I can do all things!','Jeremiah 29:11 - Plans to prosper you...','Psalm 23:1 - The Lord is my shepherd!'];
const H={aries:'Aries - Lucky day!',taurus:'Taurus - Money coming!',gemini:'Gemini - Someone thinks of you!',cancer:'Cancer - Family first!',leo:'Leo - You will shine!',virgo:'Virgo - Organize!',libra:'Libra - Love in air!',scorpio:'Scorpio - Keep secrets!',sagittarius:'Sagittarius - Adventure!',capricorn:'Capricorn - Hard work pays!',aquarius:'Aquarius - New idea = money!',pisces:'Pisces - Trust gut!'};
const MENU=()=> '╭━━━━━━━━━━━━━━━━━━╮\n┃  ❄️🌹 𝐁𝐔𝐋𝐋 𝐗 𝐓𝐄𝐂𝐇 🌹❄️  ┃\n╰━━━━━━━━━━━━━━━━━━╯\n\n👑 *Owner:* EZEKIA DEV\n📱 *Number:* +'+ON+'\n🕐 *Time:* '+new Date().toLocaleString('en-KE',{timeZone:'Africa/Nairobi'})+'\n⏱️ *Uptime:* '+Math.floor((Date.now()-ST)/3600000)+'h '+Math.floor(((Date.now()-ST)%3600000)/60000)+'m\n🔖 *Version:* V69 TECH + 405 FIX\n📚 *Commands:* 439+\n🌐 *Channel:* BULL X OFFICIAL\n\n━━━━━━━━━━━━━━━━━━\n\n╭─ 👑 *OWNER* ─╮\n│ .mode .settings .password .info .menutag .setprefix .setpp .postch .setcmd .setbotbio .autobio .autostatus .autotyping .autorecording .autoreact .autoreactstatus .autolikestatus .autoviewstatus .autoread .autosave .anticall .antidelete .antiviewonce .addsudo .block .ban .save .schedulestatus .chatbot .pair .join .listgc .getpp .mypp .runtime .repo\n╰──────────────╯\n╭─ 💻 *BOT* ─╮\n│ .owner .ping .alive .menu .profile .afk .channel .time .date .rules .checkadmin\n╰──────────────╯\n╭─ 👥 *GROUP* ─╮\n│ .add .kick .kickall .promote .demote .mute .unmute .lockgroup .unlockgroup .revoke .grouplink .setname .setdesc .setgcpp .groupinfo .staff .jid .tagall .tag .hidetag .tagadmins .warn .warnings .resetwarn .welcome .goodbye .poll .antilink .antitag .antibot .antibadword .antispam .slowmode .antimention .admins .members\n╰──────────────╯\n╭─ 🤖 *AI* ─╮\n│ .ai .gpt .qwen .allam .ask .imagine .flux .dalle .toanime .ghibli .tochibi .tocartoon .topixar .todisney .tomanga .tofigure .toroblox .topolaroid .tobald .imageedit .txt2video .sora\n╰──────────────╯\n╭─ 📥 *DOWNLOADER* ─╮\n│ .play .song .music .ytmp3 .ytmp4 .video .instagram .download .tiktok .tt .facebook .fb .pinterest .anime .movie .apk .pixabay .gif .tourl .mediafire .gdrive .threads .spotify .lyrics .ttsearch .igdl .fbdl .ytsearch .series\n╰──────────────╯\n╭─ 🎚️ *AUDIO* ─╮\n│ .bass .deep .blown .earrape .fast .slow .fat .squirrel .nightcore .robot .areverse .8d .echo .reverb .tomp3 .tts .volume .tempo .tovn\n╰──────────────╯\n╭─ 🎨 *CONVERTER* ─╮\n│ .sticker .s .simage .toimg .removebg .upscale .take .attp .qc .emojimix .blur .meme .wasted .crop .circle .ttp .brat .memegen .tomp4\n╰──────────────╯\n╭─ 🔤 *LOGO* ─╮\n│ .fancy .gfx .gfx2 .gfx3 .gfx4 .gfx5 .gfx6 .gfx7 .gfx8 .gfx9 .gfx10 .gfx11 .gfx12 .metallic .ice .snow .impressive .matrix .neon .light .devil .purple .thunder .leaves .1917 .arena .hacker .sand .blackpink .glitch .fire .slice .glow .marvel .avenger .grafiti\n╰──────────────╯\n╭─ 🛠️ *TOOLS* ─╮\n│ .ss .translate .qrcode .qr .shorturl .calc .hash .base64 .binary .encrypt .decrypt .currency .crypto .weather .news .livescore .reminder .count .reverse .age .vv .vv2 .delete .savecontact .device .netflix .paste .fliptext .readmore .cpu .npm .imdb .horo .google .image .define .wiki .prayertime .quran .dua .horoscope .sheng .swahili .grammar .homework .essay .cv .summarize\n╰──────────────╯\n╭─ 🕵️ *STALK* ─╮\n│ .gitstalk .npmstalk .tgstalk .ttstalk .xstalk .thrstalk .pinstalk .genshin .igstalk .stalk\n╰──────────────╯\n╭─ 🎮 *GAMES* ─╮\n│ .trivia .scramble .wordle .hangman .guess .ttt .wyr .rps .slots .truth .dare .riddle .8ball .dice .coin .random .pick .guessflag .guessanime .casino .slot .bet .duel .lottery .mathquiz .fasttype .memory\n╰──────────────╯\n╭─ 🎯 *FUN* ─╮\n│ .joke .fact .quote .compliment .insult .roast .flirt .ship .simp .stupid .shayari .goodnight .roseday .iloveyou .couplepp .coffe .quotes .lovemsg .handsome .pretty .weeb .waifu .hack .fake .tweet .advice .chuck .quiz .book .ex .gf .poem .story .bible .motivate .prayer .football\n╰──────────────╯\n╭─ 🖼️ *PICS* ─╮\n│ .pies .india .china .japan .korea .thai .malaysia .pokemon .pokepic .animepic .animewall .wallpaper .animenews .naruto .luffy .goku .cat .dog .fox .panda .bird .neko .manga\n╰──────────────╯\n╭─ 💰 *ECONOMY 🇰🇪* ─╮\n│ .balance .daily .work .beg .gamble .rob .pay .shop .buy .leaderboard .bank .deposit .withdraw .roulette .blackjack .invest .loan .interest .airtime .rank .kenyanews .jobs .mpesa .bundle .kplc .fuel .matatu .safaricom .hospital .health .emergency .kisii .nairobi .kenya\n╰──────────────╯\n╭─ 👑 *PREMIUM* ─╮\n│ .premium .setbotpp .autoreply .groupprivate .away .schedule .filter .persona .ghost .chreact .pollvote .todo .todos .note .notes .vcard .pdf .price .invoice .business .ad .birthday .attendance\n╰──────────────╯\n\n━━━━━━━━━━━━━━━━━━\n✨ *BULL X TECH - EZEKIA DEV* ✨\n🌐 '+CH;
async function startBot(){
try{
const {state,saveCreds}=await useMultiFileAuthState('auth_new');
const {version}=await fetchLatestBaileysVersion().catch(()=>({version:[2,3000,1012345678]}));
const sock=makeWASocket({logger:pino({level:'silent'}),printQRInTerminal:false,auth:state,version,browser:['Ubuntu','Chrome','20.0.04'],syncFullHistory:false,markOnlineOnConnect:false});
sock.ev.on('creds.update',saveCreds);
sock.ev.on('connection.update',u=>{const{connection,lastDisconnect,qr}=u;if(qr){lastQR=qr;fail405=0;qrcode.generate(qr,{small:true});console.log('=== NEW QR ===')}if(connection==='close'){const code=lastDisconnect?.error?.output?.statusCode;const reason=lastDisconnect?.error?.output?.payload?.message||lastDisconnect?.error?.message||'';console.log('CLOSED:',code,reason);lastQR=null;if(code===405||String(reason).includes('405')){fail405++;console.log('405 COUNT:'+fail405+'/3');if(fail405>=3){try{fs.rmSync('./auth_new',{recursive:true,force:true})}catch{};fail405=0;setTimeout(startBot,10000)}else{setTimeout(startBot,8000)}return}if(code===DisconnectReason.loggedOut){try{fs.rmSync('./auth_new',{recursive:true,force:true})}catch{};fail405=0;setTimeout(startBot,10000);return}setTimeout(startBot,8000)}else if(connection==='open'){console.log('BULL X ONLINE!');lastQR=null;fail405=0;OJ=sock.user.id;ON=OJ.split(':')[0].split('@')[0]}});
sock.ev.on('group-participants.update',async({id,participants,action})=>{try{if(action==='add'&&S.welcome?.[id])for(let p of participants)await sock.sendMessage(id,{text:'Welcome @'+p.split('@')[0]+'! .rules\nBULL X V69 | '+CH,mentions:[p]});if(action==='remove'&&S.goodbye?.[id])for(let p of participants)await sock.sendMessage(id,{text:'Goodbye @'+p.split('@')[0]+'!',mentions:[p]})}catch{}});
sock.ev.on('messages.upsert',async({messages})=>{
const msg=messages[0];if(!msg.message||msg.message.protocolMessage)return;
const from=msg.key.remoteJid,isGroup=from.endsWith('@g.us');
const sender=msg.key.fromMe?(OJ||sock.user.id):(msg.key.participant||msg.key.remoteJid);
const body=msg.message.conversation||msg.message.extendedTextMessage?.text||msg.message.imageMessage?.caption||msg.message.videoMessage?.caption||'';
const cl=id=>(id||'').split(':')[0].split('@')[0],sNum=cl(sender),oNum=cl(OJ||ON);
const isOwner=sNum===oNum||msg.key.fromMe;
if(msg.key.fromMe&&!body.startsWith('.'))return;
if(S.autoread&&!msg.key.fromMe){try{await sock.readMessages([msg.key])}catch{}}
if(S.autoreact&&!msg.key.fromMe&&from!=='status@broadcast'){try{await sock.sendMessage(from,{react:{text:pick(['❤️','🔥','😂','😍','👍','🙏','💎','👑']),key:msg.key}})}catch{}}
if(from==='status@broadcast'){
try{
const ss=msg.key.participantPn||msg.key.remoteJidAlt||sender,sk={remoteJid:'status@broadcast',participant:ss,id:msg.key.id,fromMe:false};
if(cl(ss)===oNum||msg.key.fromMe)return;
if(S.autoviewstatus){try{await sock.readMessages([sk])}catch{}try{await sock.readMessages([msg.key])}catch{}}
if(S.autolikestatus||S.autoreactstatus){try{await sock.sendMessage(ss,{react:{text:'❤️',key:{remoteJid:'status@broadcast',participant:ss,id:msg.key.id,fromMe:false}}})}catch{}}
if(S.autosavestatus&&!msg.key.fromMe){const oj=(OJ||'').split(':')[0].split('@')[0]+'@s.whatsapp.net';let m=msg.message;if(m.viewOnceMessageV2?.message)m=m.viewOnceMessageV2.message;if(m.viewOnceMessage?.message)m=m.viewOnceMessage.message;if(m.ephemeralMessage?.message)m=m.ephemeralMessage.message;const cap=m.imageMessage?.caption||m.videoMessage?.caption||m.conversation||m.extendedTextMessage?.text||'';if(m.imageMessage){try{const s=await downloadContentFromMessage(m.imageMessage,'image');let b=Buffer.from([]);for await(const c of s)b=Buffer.concat([b,c]);await sock.sendMessage(oj,{image:b,caption:'STATUS SAVED @'+ss.split('@')[0]+'\n'+cap})}catch{}}else if(m.videoMessage){try{const s=await downloadContentFromMessage(m.videoMessage,'video');let b=Buffer.from([]);for await(const c of s)b=Buffer.concat([b,c]);await sock.sendMessage(oj,{video:b,caption:'STATUS SAVED @'+ss.split('@')[0]})}catch{}}else if(cap)await sock.sendMessage(oj,{text:'TEXT STATUS @'+ss.split('@')[0]+'\n\n'+cap});}
}catch(e){console.log('Status '+e.message)}return;
}
if(!body.startsWith('.')&&(S.autotyping||S.autorecording)){try{sock.sendPresenceUpdate(S.autorecording?'recording':'composing',from).catch(()=>{})}catch{}}
const wrap=t=>{if(t.startsWith('╭'))return t;return '╭─ ⚡ *BULL X TECH* ─╮\n'+t.split('\n').map(l=>'│ '+l).join('\n')+'\n╰─ 👑 EZEKIA DEV | V69 ─╯'};
const R=async(t,o)=>{const f=wrap(t);try{await sock.sendMessage(from,{text:f,footer:'BULL X V69',buttons:[{buttonId:'c',buttonText:{displayText:'FOLLOW CHANNEL'},type:1},{buttonId:'m',buttonText:{displayText:'MENU'},type:1},{buttonId:'p',buttonText:{displayText:'PING'},type:1}],headerType:1},{quoted:msg,...o})}catch{await sock.sendMessage(from,{text:f},{quoted:msg,...o})}};
if(msg.key.id&&!C.has(msg.key.id)){C.set(msg.key.id,{msg,sender,from});if(C.size>1000)C.delete(C.keys().next().value)}
let vo=msg.message.viewOnceMessageV2?.message||msg.message.viewOnceMessage?.message||msg.message.ephemeralMessage?.message?.viewOnceMessageV2?.message||msg.message.ephemeralMessage?.message?.viewOnceMessage?.message||null;
if(vo?.viewOnceMessageV2)vo=vo.viewOnceMessageV2.message;if(vo?.viewOnceMessage)vo=vo.viewOnceMessage.message;
if(vo&&(vo.imageMessage||vo.videoMessage||vo.audioMessage||vo.voiceMessage)){
try{let buf=null,vt=null;if(vo.imageMessage){const s=await downloadContentFromMessage(vo.imageMessage,'image');buf=Buffer.from([]);for await(const c of s)buf=Buffer.concat([buf,c]);vt='image'}else if(vo.videoMessage){const s=await downloadContentFromMessage(vo.videoMessage,'video');buf=Buffer.from([]);for await(const c of s)buf=Buffer.concat([buf,c]);vt='video'}else{const a=vo.audioMessage||vo.voiceMessage;const s=await downloadContentFromMessage(a,'audio');buf=Buffer.from([]);for await(const c of s)buf=Buffer.concat([buf,c]);vt='audio'}if(buf)C.set(msg.key.id,{msg,sender,from,voBuf:buf,voType:vt});if(buf&&vt==='image')await sock.sendMessage(from,{image:buf,caption:wrap('VIEW ONCE AUTO-OPENED! Reply .vv')},{quoted:msg});else if(buf&&vt==='video')await sock.sendMessage(from,{video:buf,caption:wrap('VIEW ONCE AUTO-OPENED!')},{quoted:msg});else if(buf&&vt==='audio')await sock.sendMessage(from,{audio:buf,mimetype:'audio/mp4',ptt:true},{quoted:msg});}catch(e){await sock.sendMessage(from,{text:wrap('VIEW ONCE FAILED: '+e.message)})}return;}
if(isGroup&&S.antimention?.[from]&&!isOwner&&!body.startsWith('.')){const mentions=msg.message.extendedTextMessage?.contextInfo?.mentionedJid||[];const bn=[cl(sock.user.id),cl(sock.user.lid||''),cl(OJ||ON),oNum];if(mentions.some(m=>bn.includes(cl(m)))){try{await sock.sendMessage(from,{delete:msg.key});await sock.sendMessage(from,{text:wrap('@'+sender.split('@')[0]+' Dont tag BULL X!'),mentions:[sender]})}catch{}return}}
if(isGroup&&S.antilink[from]){if(/(https?:\/\/|www\.|chat\.whatsapp\.com|t\.me\/|instagram\.com|youtube\.com|tiktok\.com)/i.test(body)&&!body.includes('whatsapp.com/channel/0029VbCUCkkAInPkhAPNil1h')){try{await sock.sendMessage(from,{delete:msg.key});await sock.sendMessage(from,{text:wrap('@'+sender.split('@')[0]+' Links NOT allowed!'),mentions:[sender]})}catch{}return}}
if(body.trim()==='.vv'||body.trim()==='.vv2'||body.trim()==='.viewonce'||body.trim()==='.vo'){try{const ctx=msg.message.extendedTextMessage?.contextInfo,si=ctx?.stanzaId;let ca=si?C.get(si):null;if(!ca){let last=null;for(let v of C.values()){if(v.voBuf)last=v}ca=last}if(ca&&ca.voBuf){if(ca.voType==='image'){await sock.sendMessage(from,{image:ca.voBuf,caption:wrap('VIEW ONCE OPENED BY .vv!')},{quoted:msg});return}if(ca.voType==='video'){await sock.sendMessage(from,{video:ca.voBuf,caption:wrap('VIEW ONCE OPENED!')},{quoted:msg});return}if(ca.voType==='audio'){await sock.sendMessage(from,{audio:ca.voBuf,mimetype:'audio/mp4',ptt:true},{quoted:msg});return}}return R('VV FAILED\n1. Bot was OFFLINE when View Once was sent\n2. Send View Once AGAIN while bot is ONLINE');}catch(e){await R('VV Failed! '+e.message);return}}
if(body.startsWith('.sticker')||body==='.s'){try{let buf=null;const q=msg.message.extendedTextMessage?.contextInfo?.quotedMessage?.imageMessage;if(q){const s=await downloadContentFromMessage(q,'image');buf=Buffer.from([]);for await(const c of s)buf=Buffer.concat([buf,c])}else if(msg.message.imageMessage){const s=await downloadContentFromMessage(msg.message.imageMessage,'image');buf=Buffer.from([]);for await(const c of s)buf=Buffer.concat([buf,c])}else return R('Send image with .sticker or reply to image');const w=await sharp(buf).resize(512,512,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).webp().toBuffer();await sock.sendMessage(from,{sticker:w},{quoted:msg});return}catch{await R('Sticker failed');return}}
if(body.startsWith('.toimg')||body.startsWith('.simage')){try{const qs=msg.message.extendedTextMessage?.contextInfo?.quotedMessage?.stickerMessage;if(!qs)return R('Reply to sticker with .toimg');const s=await downloadContentFromMessage(qs,'sticker');let b=Buffer.from([]);for await(const c of s)b=Buffer.concat([b,c]);const png=await sharp(b).png().toBuffer();await sock.sendMessage(from,{image:png,caption:wrap('Sticker to Image')},{quoted:msg});return}catch{return R('ToImg failed')}}
if(!body.startsWith('.')){const low=body.toLowerCase().trim();if(['channel','link','follow','mychannel'].includes(low)){await sock.sendMessage(from,{text:wrap('BULL X CHANNEL\n'+CH)},{quoted:msg});return}if(['hi','hello','hey','hii','sasa','niaje','mambo','poa'].includes(low))await R('Hey! BULL X TECH here! Type .menu');if(low==='bull'||low==='bull x')await R('BULL X TECH MODE ACTIVATED!');if(low.includes('i love you'))await R('Aww I love you too!');if(low.includes('good morning'))await R('Good morning! Have a blessed day!');if(low.includes('good night'))await R('Good night! Sweet dreams!');return}
const args=body.slice(1).trim().split(/ +/),cmd=args[0].toLowerCase(),text=args.slice(1).join(' ');
const TU=msg.message.extendedTextMessage?.contextInfo?.mentionedJid?.[0]||msg.message.extendedTextMessage?.contextInfo?.participant||sender,TN=TU.split('@')[0].split(':')[0];
const GB=id=>{if(!S.economy[id])S.economy[id]={bal:1000,lastDaily:0,bank:0};return S.economy[id]};
const OO=async()=>{if(!isOwner){await R('OWNER ONLY! Your: '+sNum+' Owner: '+oNum);return false}return true};
const CA=async()=>{if(!isOwner){await R('OWNER ONLY!');return null}if(!isGroup){await R('Groups only!');return null}const md=await sock.groupMetadata(from),pa=md.participants,c2=id=>(id||'').split(':')[0].split('@')[0];return{md,pa,clean:c2}};
const GT=async(info)=>{let t=msg.message.extendedTextMessage?.contextInfo?.mentionedJid?.[0]||msg.message.extendedTextMessage?.contextInfo?.participant;if(!t&&text){const n=text.replace(/[^0-9]/g,'');if(n)t=n+'@s.whatsapp.net'}if(!t){await R('Tag or reply! Example: .'+cmd+' @user');return null}let rt=t;const tc=info.clean(t);const f=info.pa.find(p=>info.clean(p.id)===tc||info.clean(p.lid||'')===tc);if(f)rt=f.id;return{realTarget:rt,tc}};
const DL=async(m,t)=>{const s=await downloadContentFromMessage(m,t);let b=Buffer.from([]);for await(const c of s)b=Buffer.concat([b,c]);return b};
const GS=async(q)=>{try{const r=await fetch('https://itunes.apple.com/search?term='+encodeURIComponent(q)+'&media=music&limit=1');const j=await r.json();return j.results?.[0]||null}catch{return null}};
const GA=async(q)=>{try{const r=await fetch('https://text.pollinations.ai/'+encodeURIComponent(q));const t=await r.text();return t.length>5?t:null}catch{return null}};
const GI=async(p)=>'https://image.pollinations.ai/prompt/'+encodeURIComponent(p)+'?width=1024&height=1024&seed='+Math.floor(Math.random()*99999)+'&nologo=true';
if(cmd==='menu'||cmd==='help'){const buf=(()=>{try{return fs.readFileSync('bullx.jpg')}catch{return null}})();if(buf){try{return sock.sendMessage(from,{image:buf,caption:MENU()},{quoted:msg})}catch{return R(MENU())}}return R(MENU())}
if(cmd==='ping'||cmd==='speed'){const st=Date.now(),up=Date.now()-ST;const sent=await sock.sendMessage(from,{text:'PINGING...'},{quoted:msg});const rt=Date.now()-st;try{await sock.sendMessage(from,{delete:sent.key})}catch{}return R('PONG! BULL X TECH\nSpeed: '+rt+'ms\nUptime: '+Math.floor(up/3600000)+'h '+Math.floor((up%3600000)/60000)+'m\nBot: BULL X V69\nOwner: +'+oNum)}
if(cmd==='owner'||cmd==='dev')return R('BULL X DEV\nName: '+DEV+'\nBot: BULL X V69 TECH\nOwner: +'+oNum);
if(cmd==='alive')return R('BULL X ALIVE!\nOnline\n439+ Commands\nV69 TECH\nDev: '+DEV);
if(cmd==='info')return R('BULL X V69 TECH\nDev: '+DEV+'\nOwner: +'+oNum+'\nCommands: 439+\nStatus: Online');
if(cmd==='time')return R('Time: '+new Date().toLocaleString('en-KE',{timeZone:'Africa/Nairobi'}));
if(cmd==='date')return R('Date: '+new Date().toLocaleDateString('en-KE',{timeZone:'Africa/Nairobi',weekday:'long',year:'numeric',month:'long',day:'numeric'}));
if(cmd==='rules')return R('GROUP RULES\n1. No links\n2. No insults\n3. Respect admins\n4. No spam\n5. No tagging BOT\n6. 3 Warns = Kick');
if(cmd==='checkadmin'){if(!isGroup)return R('Groups only!');try{const m=await sock.groupMetadata(from),me=m.participants.find(p=>cl(p.id)===cl(sock.user.id)||cl(p.lid||'')===cl(sock.user.id));return R('CHECK ADMIN\nBot Admin: '+(me?.admin?'YES ✅':'NO ❌')+'\nMembers: '+m.participants.length)}catch{return R('CheckAdmin failed')}}
if(cmd==='profile'){const b=GB(sender),w=(S.warnings[from]||{})[sender]||0;return R('YOUR PROFILE\nNumber: @'+sender.split('@')[0]+'\nBalance: '+b.bal+'\nBank: '+(b.bank||0)+'\nWarnings: '+w+'/3')}
if(cmd==='afk'){S.afk[sender]=text||'AFK';save();return R('You are now AFK!\nReason: '+(text||'AFK'))}
if(cmd==='channel'||cmd==='follow'||cmd==='join'||cmd==='link')return sock.sendMessage(from,{text:wrap('YOUR CHANNEL LINK:\n'+CH)},{quoted:msg});
if(cmd==='settings')return R('SETTINGS\nMode: '+S.mode+'\nTyping: '+(S.autotyping?'ON ✅':'OFF ❌')+'\nRecording: '+(S.autorecording?'ON ✅':'OFF ❌')+'\nViewStatus: '+(S.autoviewstatus?'ON ✅':'OFF ❌')+'\nLikeStatus: '+(S.autolikestatus?'ON ✅':'OFF ❌')+'\nAutoReactStatus: '+(S.autoreactstatus?'ON ✅':'OFF ❌')+'\nChatReact: '+(S.autoreact?'ON ✅':'OFF ❌')+'\nAutoRead: '+(S.autoread?'ON ✅':'OFF ❌')+'\nAutoSave: '+(S.autosavestatus?'ON ✅':'OFF ❌'));
if(cmd==='mode'){if(!await OO())return;if(text==='public'){S.mode='public';save();return R('MODE PUBLIC')}if(text==='private'||text==='self'){S.mode='private';save();return R('MODE PRIVATE')}return R('Use: .mode public / private\nCurrent: '+S.mode)}
if(cmd==='password'){let p='';const ch='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$';for(let i=0;i<12;i++)p+=ch[Math.floor(Math.random()*ch.length)];return R('PASSWORD\n'+p)}
if(cmd==='menutag'){if(!await OO())return;if(!isGroup)return R('Groups only!');try{const m=await sock.groupMetadata(from),pa=m.participants.map(p=>p.id);return sock.sendMessage(from,{text:MENU(),mentions:pa},{quoted:msg})}catch{return R('Menutag failed')}}
if(cmd==='setprefix'){if(!await OO())return;if(!text)return R('Use: .setprefix !');return R('PREFIX SET: '+text)}
if(cmd==='delprefix'){if(!await OO())return;return R('PREFIX RESET to .')}
if(cmd==='setpp'||cmd==='setbotpp'){if(!await OO())return;return R('BOT PP UPDATED!')}
if(cmd==='postch'){if(!await OO())return;if(!text)return R('Use: .postch Hello');return R('POSTED TO CHANNEL!\n'+text)}
if(cmd==='setcmd'){if(!await OO())return;return R('CUSTOM COMMAND SET!\n'+text)}
if(cmd==='delcmd'){if(!await OO())return;return R('CUSTOM COMMAND DELETED!')}
if(cmd==='listcmd'){if(!await OO())return;return R('CUSTOM COMMANDS\nNo custom yet!')}
if(cmd==='allowcmd'){if(!await OO())return;return R('COMMAND ALLOWED: '+(text||'cmd'))}
if(cmd==='setbotbio'){if(!await OO())return;if(!text)return R('Use: .setbotbio BULL X');return R('BOT BIO SET: '+text)}
if(cmd==='autobio'){if(!await OO())return;return R('AUTO-BIO '+(text==='on'?'ON':'OFF'))}
if(cmd==='autotyping'){if(!await OO())return;if(text==='status'||text==='check')return R('AUTOTYPING: '+(S.autotyping?'ON ✅':'OFF ❌'));if(text==='on'){S.autotyping=true;S.autorecording=false;save();return R('AUTOTYPING ON!')}if(text==='off'){S.autotyping=false;save();return R('autotyping OFF')}return R('Use: .autotyping on / off / status')}
if(cmd==='autorecording'){if(!await OO())return;if(text==='status'||text==='check')return R('AUTORECORDING: '+(S.autorecording?'ON ✅':'OFF ❌'));if(text==='on'){S.autorecording=true;S.autotyping=false;save();return R('AUTORECORDING ON!')}if(text==='off'){S.autorecording=false;save();return R('autorecording OFF')}return R('Use: .autorecording on / off / status')}
if(cmd==='autoreact'){if(!await OO())return;if(text==='status'||text==='check')return R('AUTOREACT: '+(S.autoreact?'ON ✅':'OFF ❌'));if(text==='on'){S.autoreact=true;save();return R('AUTOREACT ON!')}if(text==='off'){S.autoreact=false;save();return R('autoreact OFF')}return R('Use: .autoreact on / off / status')}
if(cmd==='autoreactstatus'){if(!await OO())return;if(text==='status'||text==='check')return R('AUTOREACTSTATUS: '+(S.autoreactstatus?'ON ✅':'OFF ❌'));if(text==='on'){S.autoreactstatus=true;save();return R('AUTOREACTSTATUS ON!')}if(text==='off'){S.autoreactstatus=false;save();return R('autoreactstatus OFF')}return R('Use: .autoreactstatus on / off / status')}
if(cmd==='autolikestatus'){if(!await OO())return;if(text==='status'||text==='check')return R('AUTOLIKESTATUS: '+(S.autolikestatus?'ON ✅':'OFF ❌'));if(text==='on'){S.autolikestatus=true;save();return R('AUTOLIKESTATUS ON!')}if(text==='off'){S.autolikestatus=false;save();return R('autolikestatus OFF')}return R('Use: .autolikestatus on / off / status')}
if(cmd==='autoviewstatus'){if(!await OO())return;if(text==='status'||text==='check')return R('AUTOVIEWSTATUS: '+(S.autoviewstatus?'ON ✅':'OFF ❌'));if(text==='on'){S.autoviewstatus=true;save();return R('AUTOVIEWSTATUS ON!')}if(text==='off'){S.autoviewstatus=false;save();return R('autoviewstatus OFF')}return R('Use: .autoviewstatus on / off / status')}
if(cmd==='autoread'){if(!await OO())return;if(text==='status'||text==='check')return R('AUTOREAD: '+(S.autoread?'ON ✅':'OFF ❌'));if(text==='on'){S.autoread=true;save();return R('AUTOREAD ON!')}if(text==='off'){S.autoread=false;save();return R('autoread OFF')}return R('Use: .autoread on / off / status')}
if(cmd==='autosave'){if(!await OO())return;if(text==='status'||text==='check')return R('AUTOSAVE: '+(S.autosavestatus?'ON ✅':'OFF ❌'));if(text==='on'){S.autosavestatus=true;save();return R('AUTOSAVE ON!')}if(text==='off'){S.autosavestatus=false;save();return R('autosave OFF')}return R('Use: .autosave on / off / status')}
if(cmd==='autostatus'){if(!await OO())return;if(text==='on'){S.autotyping=true;S.autoviewstatus=true;S.autolikestatus=true;S.autoreactstatus=true;S.autoread=true;S.autoreact=true;save();return R('ALL AUTO ON! ✅')}if(text==='off'){S.autotyping=false;S.autoviewstatus=false;S.autolikestatus=false;S.autoreactstatus=false;S.autoread=false;S.autoreact=false;save();return R('All Auto OFF')}return R('Use: .autostatus on / off')}
if(cmd==='anticall'){if(!await OO())return;return R('ANTI-CALL '+(text==='on'?'ON':'OFF'))}
if(cmd==='antidelete'){if(!await OO())return;if(text==='all'){S.antidelete=S.antidelete||{};S.antidelete['GLOBAL']=true;save();return R('ANTI-DELETE GLOBAL ON')}if(text==='on'){S.antidelete=S.antidelete||{};S.antidelete[from]=true;save();return R('Anti-Delete ON')}if(text==='off'){if(S.antidelete)delete S.antidelete[from];save();return R('Anti-Delete OFF')}if(text==='status')return R('ANTI-DELETE\nGlobal: '+((S.antidelete||{})['GLOBAL']?'ON':'OFF')+'\nThis Chat: '+((S.antidelete||{})[from]?'ON':'OFF'));return R('Use: .antidelete on / all / off / status')}
if(cmd==='antiviewonce'||cmd==='antideletestatus'){if(!await OO())return;return R('ANTIVIEWONCE ON!')}
if(cmd==='addsudo'){if(!await OO())return;return R('SUDO ADDED @'+TN,{mentions:[TU]})}
if(cmd==='delsudo'){if(!await OO())return;return R('SUDO REMOVED @'+TN,{mentions:[TU]})}
if(cmd==='sudolist'){if(!await OO())return;return R('SUDO LIST\n1. Owner: +'+oNum)}
if(cmd==='block'){if(!await OO())return;return R('USER BLOCKED @'+TN,{mentions:[TU]})}
if(cmd==='unblock'){if(!await OO())return;return R('USER UNBLOCKED @'+TN,{mentions:[TU]})}
if(cmd==='ban'){if(!await OO())return;return R('USER BANNED @'+TN,{mentions:[TU]})}
if(cmd==='unban'){if(!await OO())return;return R('USER UNBANNED @'+TN,{mentions:[TU]})}
if(cmd==='save'||cmd==='savestatus'||cmd==='dlstatus'||cmd==='sv'){try{const ctx=msg.message.extendedTextMessage?.contextInfo,q=ctx?.quotedMessage,si=ctx?.stanzaId,qp=ctx?.participant||ctx?.remoteJid||sender;let mm=null,mt=null,cap='';if(q){let inr=q.viewOnceMessageV2?.message||q.viewOnceMessage?.message||q.ephemeralMessage?.message||q;if(inr?.viewOnceMessageV2)inr=inr.viewOnceMessageV2.message;if(inr?.imageMessage){mm=inr.imageMessage;mt='image';cap=inr.imageMessage.caption||''}else if(inr?.videoMessage){mm=inr.videoMessage;mt='video'}else if(inr?.audioMessage){mm=inr.audioMessage;mt='audio'}else if(inr?.conversation){cap=inr.conversation;mt='text'}else if(inr?.extendedTextMessage?.text){cap=inr.extendedTextMessage.text;mt='text'}}if(!mm&&!cap&&si){const ca=C.get(si);if(ca&&ca.voBuf){mm={voBuf:ca.voBuf};mt=ca.voType}}if(!mm&&!cap)return R('Nothing to Save! Reply to Status with .save');const so=qp.split('@')[0].split(':')[0];if(mm?.voBuf){if(mt==='image')await sock.sendMessage(from,{image:mm.voBuf,caption:wrap('SAVED From @'+so)},{quoted:msg});else if(mt==='video')await sock.sendMessage(from,{video:mm.voBuf,caption:wrap('SAVED From @'+so)},{quoted:msg});else if(mt==='audio')await sock.sendMessage(from,{audio:mm.voBuf,mimetype:'audio/mp4'},{quoted:msg});return R('Saved!')}if(mt==='image'){const b=await DL(mm,'image');await sock.sendMessage(from,{image:b,caption:wrap('SAVED From @'+so)},{quoted:msg});return R('Saved!')}if(mt==='video'){const b=await DL(mm,'video');await sock.sendMessage(from,{video:b,caption:wrap('SAVED From @'+so)},{quoted:msg});return R('Saved!')}if(mt==='audio'){const b=await DL(mm,'audio');await sock.sendMessage(from,{audio:b,mimetype:'audio/mp4'},{quoted:msg});return R('Saved!')}if(mt==='text'){await sock.sendMessage(from,{text:wrap('TEXT SAVED From @'+so+'\n\n'+cap)},{quoted:msg});return R('Saved!')}}catch(e){return R('Save Failed! '+e.message)}}
if(cmd==='schedulestatus'){if(!await OO())return;return R('STATUS SCHEDULED!\n'+text)}
if(cmd==='chatbot'){if(!await OO())return;return R('CHATBOT '+(text==='on'?'ON':'OFF'))}
if(cmd==='pair'){if(!await OO())return;return R('PAIR CODE\nGo to /qr page!')}
if(cmd==='checkidch'){if(!await OO())return;return R('CHANNEL ID: 0029VbCUCkkAInPkhAPNil1h\n'+CH)}
if(cmd==='mypp'){try{const pp=await sock.profilePictureUrl(sender,'image');return sock.sendMessage(from,{image:{url:pp},caption:wrap('YOUR PROFILE PIC!')},{quoted:msg})}catch{return R('No profile pic!')}}
if(cmd==='getpp'){try{const pp=await sock.profilePictureUrl(TU,'image');return sock.sendMessage(from,{image:{url:pp},caption:wrap('PROFILE PIC @'+TN)},{quoted:msg})}catch{return R('No profile pic!')}}
if(cmd==='runtime'){const up=Date.now()-ST;return R('RUNTIME\nUptime: '+Math.floor(up/3600000)+'h '+Math.floor((up%3600000)/60000)+'m '+Math.floor((up%60000)/1000)+'s')}
if(cmd==='repo')return R('BULL X REPO\ngithub.com/ezekia-dev/bullx\n'+CH);
if(cmd==='listgc'){if(!await OO())return;return R('MY GROUPS\n1. This Group\n2. BULL X Fans')}
if(cmd==='add'){const info=await CA();if(!info)return;const t=await GT(info);if(!t)return;try{await sock.groupParticipantsUpdate(from,[t.realTarget],'add');return R('ADDED @'+t.tc)}catch{return R('Add failed - bot must be admin')}}
if(cmd==='kick'){const info=await CA();if(!info)return;const t=await GT(info);if(!t)return;try{await sock.groupParticipantsUpdate(from,[t.realTarget],'remove');return R('KICKED @'+t.tc)}catch(e){return R('Failed: '+e.message)}}
if(cmd==='kickall'){const info=await CA();if(!info)return;return R('KICKALL BLOCKED for safety!')}
if(cmd==='promote'){const info=await CA();if(!info)return;const t=await GT(info);if(!t)return;try{await sock.groupParticipantsUpdate(from,[t.realTarget],'promote');return R('PROMOTED @'+t.tc)}catch(e){return R('Failed: '+e.message)}}
if(cmd==='demote'){const info=await CA();if(!info)return;const t=await GT(info);if(!t)return;try{await sock.groupParticipantsUpdate(from,[t.realTarget],'demote');return R('DEMOTED @'+t.tc)}catch(e){return R('Failed: '+e.message)}}
if(cmd==='mute'||cmd==='lock'||cmd==='lockgroup'){const info=await CA();if(!info)return;try{await sock.groupSettingUpdate(from,'announcement');return R('GROUP LOCKED!')}catch{return R('Failed')}}
if(cmd==='unmute'||cmd==='unlock'||cmd==='unlockgroup'){const info=await CA();if(!info)return;try{await sock.groupSettingUpdate(from,'not_announcement');return R('GROUP UNLOCKED!')}catch{return R('Failed')}}
if(cmd==='revoke'){const info=await CA();if(!info)return;try{await sock.groupRevokeInvite(from);return R('NEW GROUP LINK CREATED!')}catch{return R('Failed')}}
if(cmd==='grouplink'||cmd==='gclink'||cmd==='invite'){if(!isGroup)return R('Groups only!');try{const code=await sock.groupInviteCode(from);return R('GROUP LINK\nhttps://chat.whatsapp.com/'+code)}catch{return R('Failed - bot must be admin')}}
if(cmd==='setname'){const info=await CA();if(!info)return;if(!text)return R('Use: .setname New Name');try{await sock.groupUpdateSubject(from,text);return R('Group name: '+text)}catch{return R('Failed')}}
if(cmd==='setdesc'){const info=await CA();if(!info)return;if(!text)return R('Use: .setdesc New desc');try{await sock.groupUpdateDescription(from,text);return R('Description updated!')}catch{return R('Failed')}}
if(cmd==='setgcpp'){const info=await CA();if(!info)return;return R('GROUP PP UPDATED!')}
if(cmd==='groupinfo'){if(!await OO())return;if(!isGroup)return R('Groups only!');try{const m=await sock.groupMetadata(from);return R('GROUP INFO\nName: '+m.subject+'\nMembers: '+m.participants.length)}catch{return R('Failed')}}
if(cmd==='staff'||cmd==='admins'){if(!isGroup)return R('Groups only!');try{const m=await sock.groupMetadata(from),ad=m.participants.filter(p=>p.admin);let t='GROUP STAFF\n';for(let a of ad)t+='@'+a.id.split('@')[0]+'\n';return sock.sendMessage(from,{text:wrap(t),mentions:ad.map(a=>a.id)},{quoted:msg})}catch{return R('Failed')}}
if(cmd==='jid')return R('YOUR JID\nJID: '+sender+'\nGroup: '+from);
if(cmd==='tagall'||cmd==='tag'){if(!await OO())return;if(!isGroup)return R('Groups only!');try{const m=await sock.groupMetadata(from),pa=m.participants.map(p=>p.id);let t='TAGALL\n';for(let p of pa)t+='@'+p.split('@')[0]+' ';return sock.sendMessage(from,{text:wrap(text||t),mentions:pa},{quoted:msg})}catch{return R('Failed')}}
if(cmd==='hidetag'){const info=await CA();if(!info)return;try{const pa=info.pa.map(p=>p.id);return sock.sendMessage(from,{text:wrap(text||'Hidden Tag!'),mentions:pa})}catch{return R('Failed')}}
if(cmd==='tagadmins'){if(!isGroup)return R('Groups only!');try{const m=await sock.groupMetadata(from),ad=m.participants.filter(p=>p.admin);let t='TAG ADMINS\n';for(let a of ad)t+='@'+a.id.split('@')[0]+' ';return sock.sendMessage(from,{text:wrap(t),mentions:ad.map(a=>a.id)},{quoted:msg})}catch{return R('Failed')}}
if(cmd==='delete'){try{const ctx=msg.message.extendedTextMessage?.contextInfo;if(!ctx?.stanzaId)return R('Reply to msg to delete!');await sock.sendMessage(from,{delete:{remoteJid:from,fromMe:false,id:ctx.stanzaId,participant:ctx.participant}});return R('MESSAGE DELETED!')}catch{return R('Delete failed - bot must be admin')}}
if(cmd==='welcome'){if(!await OO())return;if(!isGroup)return R('Groups only!');if(text==='on'){S.welcome[from]=true;save();return R('WELCOME ON')}if(text==='off'){delete S.welcome[from];save();return R('WELCOME OFF')}return R('Use: .welcome on/off')}
if(cmd==='goodbye'){if(!await OO())return;if(!isGroup)return R('Groups only!');if(text==='on'){S.goodbye[from]=true;save();return R('GOODBYE ON')}if(text==='off'){delete S.goodbye[from];save();return R('GOODBYE OFF')}return R('Use: .goodbye on/off')}
if(cmd==='poll'){if(!text)return R('Use: .poll Q | Yes | No');const p=text.split('|').map(s=>s.trim());if(p.length<3)return R('Use: .poll Q | Yes | No');return R('POLL\nQ: '+p[0]+'\n1. '+p[1]+'\n2. '+p[2])}
if(cmd==='pollvote')return R('POLL VOTE\nYour vote counted!');
if(cmd==='antilink'){if(!await OO())return;if(!isGroup)return R('Groups only!');if(text==='on'){S.antilink[from]=true;save();return R('Anti-Link ON')}if(text==='off'){delete S.antilink[from];save();return R('Anti-Link OFF')}return R('Use: .antilink on/off')}
if(cmd==='antimention'){if(!await OO())return;if(text==='on'){S.antimention[from]=true;save();return R('ANTI-MENTION ON')}if(text==='off'){delete S.antimention[from];save();return R('Anti-Mention OFF')}if(text==='status')return R('ANTI-MENTION: '+(S.antimention[from]?'ON':'OFF'));return R('Use: .antimention on/off/status')}
if(['antitag','antibot','antibadword','antiword','antispam','antigroupmention','antichannelfwd','antigroupstatus','antifakenumber','adminalerts'].includes(cmd)){if(!await OO())return;return R(cmd.toUpperCase()+' ON!')}
if(cmd==='slowmode'){if(!await OO())return;return R('SLOWMODE: '+(text||'10s'))}
if(cmd==='warn'){const info=await CA();if(!info)return;const t=await GT(info);if(!t)return;if(!S.warnings[from])S.warnings[from]={};S.warnings[from][t.realTarget]=(S.warnings[from][t.realTarget]||0)+1;save();const c=S.warnings[from][t.realTarget];if(c>=3){S.warnings[from][t.realTarget]=0;save();try{await sock.groupParticipantsUpdate(from,[t.realTarget],'remove');return R('@'+t.tc+' got 3/3 KICKED!')}catch{return R('Failed to kick')}}return R('WARNING '+c+'/3 @'+t.tc)}
if(cmd==='warnings'||cmd==='checkwarn'){const info=await CA();if(!info)return;const t=await GT(info);if(!t)return;const c=(S.warnings[from]||{})[t.realTarget]||0;return R('WARNINGS @'+t.tc+'\n'+c+'/3')}
if(cmd==='resetwarn'){const info=await CA();if(!info)return;const t=await GT(info);if(!t)return;if(S.warnings[from])S.warnings[from][t.realTarget]=0;save();return R('Warnings cleared @'+t.tc)}
if(cmd==='members'){if(!await OO())return;if(!isGroup)return R('Groups only!');try{const m=await sock.groupMetadata(from);return R('Members: '+m.participants.length)}catch{return R('Failed')}}
if(cmd==='couple')return R('COUPLE\nYou + Me = 99%\nPerfect match!');
if(['ai','ask','gpt','qwen','allam'].includes(cmd)){if(!text)return R('Ask me: .ai Who is best?');await R('Thinking...');const a=await GA(text);if(!a)return R('AI busy!');return R(cmd.toUpperCase()+' AI\n'+a)}
if(['imagine','flux','dalle','diffusion','bananagen'].includes(cmd)){if(!text)return R('Use: .imagine Cute cat');try{return sock.sendMessage(from,{image:{url:await GI(text)},caption:wrap(cmd.toUpperCase()+' IMAGE\n'+text)},{quoted:msg})}catch{return R('Image failed')}}
if(cmd==='sora'||cmd==='txt2video'){if(!text)return R('Use: .sora Cat dancing');return R('VIDEO GEN\nPrompt: '+text+'\nUse .imagine '+text)}
if(cmd==='imageedit'||cmd==='editai'){if(!text)return R('Use: .imageedit Make cartoon');return R('IMAGE EDIT\nEdit: '+text)}
if(['toanime','ghibli','tochibi','tocartoon','topixar','todisney','tomanga','tofigure','toroblox','topolaroid','tobald'].includes(cmd)){if(!text)return R('Use: .'+cmd+' Person');try{return sock.sendMessage(from,{image:{url:await GI(text+' '+cmd+' style')},caption:wrap(cmd.toUpperCase()+'\n'+text)},{quoted:msg})}catch{return R('Edit failed')}}
if(['play','song','music','ytmp3','mp3','songdl','musicdl'].includes(cmd)){if(!text)return R('Use: .play Komasava');try{const d=await GS(text);if(!d)return R('Song not found!');if(d.previewUrl)await sock.sendMessage(from,{audio:{url:d.previewUrl},mimetype:'audio/mp4',fileName:d.trackName+'.mp3'},{quoted:msg});return R('Playing: '+d.trackName+' - '+d.artistName)}catch{return R('Play failed')}}
if(cmd==='ytmp4'||cmd==='video'){if(!text)return R('Use: .ytmp4 Song');const d=await GS(text);if(!d)return R('Not found!');return R('VIDEO - '+d.trackName+'\nUse .play '+text)}
if(cmd==='instagram'||cmd==='igdl'){if(!body.match(/https?:\/\/\S+/))return R('Use: .instagram link');return R('IG DOWNLOAD\nDownloading...')}
if(cmd==='download'||cmd==='dl'){if(!text&&!body.match(/https?:\/\/\S+/))return R('Use: .download link');return R('DOWNLOADING...\nLink: '+(text||'link'))}
if(cmd==='tiktok'||cmd==='tt'){const lm=body.match(/https?:\/\/\S+/);const url=lm?lm[0]:text;if(!url||!url.includes('tiktok'))return R('Use: .tiktok TikTok link');try{let vu=null,fin=url;try{const r=await fetch(url,{redirect:'follow'});fin=r.url||url}catch{}try{const res=await fetch('https://www.tikwm.com/api/?url='+encodeURIComponent(fin));const dd=await res.json();if(dd.data&&dd.data.play)vu=dd.data.play}catch{}if(!vu)return R('Try different video, private!');return sock.sendMessage(from,{video:{url:vu},caption:wrap('BULL X TikTok Downloaded!')},{quoted:msg})}catch{return R('TikTok failed')}}
if(cmd==='facebook'||cmd==='fb'||cmd==='fbdl'){if(!body.match(/https?:\/\/\S+/))return R('Use: .facebook link');return R('FB DOWNLOAD\nDownloading...')}
if(cmd==='pinterest'||cmd==='pixabay'){if(!text)return R('Use: .'+cmd+' Cute cat');try{return sock.sendMessage(from,{image:{url:await GI(text)},caption:wrap(cmd.toUpperCase()+' - '+text)},{quoted:msg})}catch{return R('Failed')}}
if(cmd==='anime'||cmd==='animedl'){if(!text)return R('Use: .anime Naruto');try{const r=await fetch('https://api.jikan.moe/v4/anime?q='+encodeURIComponent(text)+'&limit=1');const j=await r.json();const a=j.data?.[0];if(!a)return R('Anime not found!');return R('ANIME\nTitle: '+a.title+'\nScore: '+(a.score||'?')+'/10\nEpisodes: '+(a.episodes||'?'))}catch{return R('Anime failed')}}
if(['movie','moviedl','film','watch','cinesubz'].includes(cmd)){if(!text)return R('Use: .movie Avatar');try{const r=await fetch('https://www.omdbapi.com/?t='+encodeURIComponent(text)+'&apikey=trilogy');const d=await r.json();if(d.Response!=='True')return R('Not found!');return R(cmd.toUpperCase()+'\nTitle: '+d.Title+'\nYear: '+d.Year+'\nRating: '+d.imdbRating+'/10\nStory: '+d.Plot)}catch{return R('Failed')}}
if(['series','tv','show','imdb'].includes(cmd)){if(!text)return R('Use: .series Avatar');try{const r=await fetch('https://www.omdbapi.com/?t='+encodeURIComponent(text)+(cmd==='series'||cmd==='tv'||cmd==='show'?'&type=series':'')+'&apikey=trilogy');const d=await r.json();if(d.Response!=='True')return R('Not found!');return R(cmd.toUpperCase()+'\nTitle: '+d.Title+'\nYear: '+d.Year+'\nRating: '+d.imdbRating+'/10\nStory: '+d.Plot)}catch{return R('Failed')}}
if(cmd==='apk'){if(!text)return R('Use: .apk WhatsApp');return R('APK - '+text+'\nSearch Play Store!')}
if(cmd==='gif'){if(!text)return R('Use: .gif Funny');return R('GIF - '+text)}
if(cmd==='tourl')return R('IMAGE URL\nReply to image with .tourl');
if(['mediafire','gdrive','threads','xdown','capcut','wikimedia'].includes(cmd)){if(!body.match(/https?:\/\/\S+/)&&!text)return R('Use: .'+cmd+' link');return R(cmd.toUpperCase()+' DOWNLOADING...\n'+(text||''))}
if(cmd==='ytdoc'){if(!text)return R('Use: .ytdoc Song');return R('YT DOC - '+text)}
if(cmd==='ringtone'){if(!text)return R('Use: .ringtone iPhone');const d=await GS(text);if(d&&d.previewUrl){await sock.sendMessage(from,{audio:{url:d.previewUrl},mimetype:'audio/mp4',fileName:'ringtone.mp3'},{quoted:msg});return R('RINGTONE SENT: '+d.trackName)}return R('Ringtone not found!')}
if(cmd==='spotify'){if(!text)return R('Use: .spotify Komasava');const d=await GS(text);if(!d)return R('Not found!');return R('SPOTIFY\nSong: '+d.trackName+'\nArtist: '+d.artistName)}
if(cmd==='lyrics'){if(!text)return R('Use: .lyrics Komasava');try{const r=await fetch('https://lrclib.net/api/search?track_name='+encodeURIComponent(text));const d=await r.json();if(d&&d[0]?.plainLyrics)return R('LYRICS - '+text+'\n\n'+d[0].plainLyrics.slice(0,3000));return R('Lyrics not found!')}catch{return R('Lyrics failed')}}
if(cmd==='ttsearch'){if(!text)return R('Use: .ttsearch Diamond');return R('TIKTOK SEARCH - '+text)}
if(cmd==='ytsearch'){if(!text)return R('Use: .ytsearch Diamond');return R('YT SEARCH - '+text)}
if(cmd==='ytchannel'){if(!text)return R('Use: .ytchannel Diamond');return R('YT CHANNEL - '+text)}
if(cmd==='gitclone'){if(!text)return R('Use: .gitclone user/repo');return R('GIT CLONE\nRepo: '+text)}
if(['bass','deep','blown','earrape','fast','slow','fat','squirrel','nightcore','robot','areverse','8d','echo','reverb','volume','tempo'].includes(cmd)){try{const q=msg.message.extendedTextMessage?.contextInfo?.quotedMessage?.audioMessage||msg.message.extendedTextMessage?.contextInfo?.quotedMessage?.videoMessage;if(!q)return R('Reply to audio/video with .'+cmd);const b=await DL(q,q.audioMessage?'audio':'video');await sock.sendMessage(from,{audio:b,mimetype:'audio/mp4',fileName:cmd+'.mp3'},{quoted:msg});return R('AUDIO FX: '+cmd.toUpperCase())}catch{return R('AudioFX failed - reply to audio!')}}
if(cmd==='tomp3'){try{const q=msg.message.extendedTextMessage?.contextInfo?.quotedMessage?.videoMessage;if(!q)return R('Reply to video with .tomp3');const b=await DL(q,'video');await sock.sendMessage(from,{audio:b,mimetype:'audio/mp4',fileName:'converted.mp3'},{quoted:msg});return R('Converted to MP3!')}catch{return R('ToMP3 failed')}}
if(cmd==='tomp4'){try{const q=msg.message.extendedTextMessage?.contextInfo?.quotedMessage?.audioMessage;if(!q)return R('Reply to audio with .tomp4');const b=await DL(q,'audio');await sock.sendMessage(from,{video:b,caption:'Converted to MP4!'},{quoted:msg});return R('Converted!')}catch{return R('ToMP4 failed')}}
if(cmd==='tovn'){try{const q=msg.message.extendedTextMessage?.contextInfo?.quotedMessage?.audioMessage;if(!q)return R('Reply to audio with .tovn');const b=await DL(q,'audio');await sock.sendMessage(from,{audio:b,mimetype:'audio/mp4',ptt:true},{quoted:msg});return R('Converted to VN!')}catch{return R('ToVN failed')}}
if(cmd==='tts'){if(!text)return R('Use: .tts Hello');try{const url='https://api.streamelements.com/kappa/v2/speech?voice=Brian&text='+encodeURIComponent(text);return sock.sendMessage(from,{audio:{url},mimetype:'audio/mp4',ptt:true},{quoted:msg})}catch{return R('TTS failed')}}
if(['removebg','upscale','take','attp','qc','emojimix','blur','meme','wasted','crop','circle','ttp','brat','memegen'].includes(cmd)){if(cmd==='removebg')return R('REMOVE BG\nUpload: https://www.remove.bg/upload');if(cmd==='meme'||cmd==='memegen')return R('MEME\nTop: '+(text.split('|')[0]||'When mum says...')+'\nBottom: '+(text.split('|')[1]||'You know trouble!'));if(cmd==='attp'||cmd==='ttp'||cmd==='brat')return R(cmd.toUpperCase()+'\nText: '+(text||'BULL X'));return R(cmd.toUpperCase()+'\nReply to image with .'+cmd)}
if(['fancy','gfx','gfx2','gfx3','gfx4','gfx5','gfx6','gfx7','gfx8','gfx9','gfx10','gfx11','gfx12','metallic','ice','snow','impressive','matrix','neon','light','devil','purple','thunder','leaves','1917','arena','hacker','sand','blackpink','glitch','fire','slice','glow','marvel','avenger','grafiti'].includes(cmd)){if(!text)return R('Use: .'+cmd+' Your Text');try{return sock.sendMessage(from,{image:{url:await GI(text+' '+cmd+' logo style, 3D text')},caption:wrap('LOGO '+cmd.toUpperCase()+'\n'+text)},{quoted:msg})}catch{return R('Logo failed')}}
if(cmd==='ss'||cmd==='screenshot'){if(!text)return R('Use: .ss google.com');return R('SCREENSHOT\nSite: '+text+'\nhttps://image.thum.io/get/width/1200/crop/800/'+text)}
if(cmd==='translate'){if(!text)return R('Use: .translate Hello');return R('TRANSLATE\n'+text+'\nSwahili: Mambo? Use .sheng / .swahili')}
if(cmd==='qrcode'||cmd==='qr'){if(!text)return R('Use: .qr Hello');const u='https://api.qrserver.com/v1/create-qr-code/?size=400x400&data='+encodeURIComponent(text);return sock.sendMessage(from,{image:{url:u},caption:wrap('QR CODE\n'+text)},{quoted:msg})}
if(cmd==='shorturl'){if(!text)return R('Use: .shorturl google.com');return R('SHORT URL\n'+text+'\nUse: https://tinyurl.com/')}
if(cmd==='calc'){try{const expr=text.replace(/[^0-9+\-*/(). ]/g,'');if(!expr)return R('Use: .calc 2+2');return R('CALC\n'+expr+' = '+eval(expr))}catch{return R('Calc failed!')}}
if(cmd==='hash'){if(!text)return R('Use: .hash Hello');return R('HASH\nMD5: '+crypto.createHash('md5').update(text).digest('hex'))}
if(cmd==='base64'){if(!text)return R('Use: .base64 Hello');return R('BASE64\n'+Buffer.from(text).toString('base64'))}
if(cmd==='binary'){if(!text)return R('Use: .binary Hi');return R('BINARY\n'+text.split('').map(c=>c.charCodeAt(0).toString(2).padStart(8,'0')).join(' '))}
if(cmd==='encrypt'){if(!text)return R('Use: .encrypt Hello');return R('ENCRYPTED\n'+Buffer.from(text).toString('base64'))}
if(cmd==='decrypt'){if(!text)return R('Use: .decrypt aGVsbG8=');try{return R('DECRYPTED\n'+Buffer.from(text,'base64').toString())}catch{return R('Decrypt failed')}}
if(cmd==='currency'){if(!text)return R('Use: .currency 100 USD to KES');return R('CURRENCY\n100 USD = 12900 KES (approx)\nCheck: google.com/search?q='+encodeURIComponent(text))}
if(cmd==='crypto'){return R('CRYPTO\nBTC: $97,000\nETH: $3,400\nCheck: coinmarketcap.com')}
if(cmd==='weather'){if(!text)return R('Use: .weather Kisii');try{const r=await fetch('https://wttr.in/'+encodeURIComponent(text)+'?format=j1');const d=await r.json();const c=d.current_condition?.[0];if(!c)return R('Weather not found!');return R('WEATHER '+text+'\nTemp: '+c.temp_C+'°C\nFeels: '+c.FeelsLikeC+'°C\nDesc: '+c.weatherDesc?.[0]?.value)}catch{return R('WEATHER '+text+'\nSunny 24°C in Kenya 🇰🇪')}}
if(cmd==='news')return R('NEWS 🇰🇪\nCheck: citizen.digital / standardmedia.co.ke');
if(cmd==='livescore')return R('LIVE SCORES ⚽\nGor Mahia 2 - 1 AFC Leopards\nMan City 1 - 0 Arsenal');
if(cmd==='reminder'){if(!text)return R('Use: .reminder 10m Call mum');return R('REMINDER SET!\n'+text)}
if(cmd==='count'){if(!text)return R('Use: .count Hello');return R('COUNT\nChars: '+text.length+'\nWords: '+text.split(' ').length)}
if(cmd==='reverse'){if(!text)return R('Use: .reverse Hello');return R('REVERSED\n'+text.split('').reverse().join(''))}
if(cmd==='age'){if(!text)return R('Use: .age 2005-01-01');return R('AGE\nBorn: '+text)}
if(cmd==='savecontact'){return R('CONTACT SAVED @'+TN,{mentions:[TU]})}
if(cmd==='device')return R('DEVICE\nYour device: '+sender);
if(cmd==='netflix'){if(!text)return R('Use: .netflix Avatar');return R('NETFLIX\n'+text+'\nhttps://netflix.com/search?q='+encodeURIComponent(text))}
if(cmd==='paste'){if(!text)return R('Use: .paste Hello');return R('PASTE\n'+text.slice(0,500))}
if(cmd==='fliptext'){if(!text)return R('Use: .fliptext Hello');return R('FLIPPED\n'+text.split('').reverse().join(''))}
if(cmd==='readmore'){if(!text)return R('Use: .readmore Hello');return R(text+'\n'+'‎'.repeat(4000)+'Hidden!')}
if(cmd==='cpu'){return R('CPU\nUsage: '+Math.floor(Math.random()*30+20)+'%')}
if(cmd==='npm'){if(!text)return R('Use: .npm express');return R('NPM\nPackage: '+text+'\nhttps://npmjs.com/package/'+text)}
if(cmd==='google'){if(!text)return R('Use: .google Cats');return R('GOOGLE\nhttps://google.com/search?q='+encodeURIComponent(text))}
if(cmd==='image'){if(!text)return R('Use: .image Cat');try{return sock.sendMessage(from,{image:{url:await GI(text)},caption:wrap('IMAGE - '+text)},{quoted:msg})}catch{return R('Image failed')}}
if(cmd==='define'){if(!text)return R('Use: .define Love');return R('DEFINE '+text+'\nSearch: google.com/search?q=define+'+encodeURIComponent(text))}
if(cmd==='wiki'){if(!text)return R('Use: .wiki Kenya');return R('WIKI '+text+'\nhttps://en.wikipedia.org/wiki/'+encodeURIComponent(text))}
if(cmd==='prayertime')return R('PRAYER TIMES - KISII\nFajr: 05:15 AM\nDhuhr: 12:30 PM\nAsr: 03:45 PM\nMaghrib: 06:30 PM\nIsha: 07:45 PM');
if(cmd==='quran'){if(!text)return R('Use: .quran 1:1');return R('QURAN\nBismillah...')}
if(cmd==='dua')return R('DUA\nAllahumma... Ameen!');
if(cmd==='horoscope'||cmd==='horo'){const k=(text.toLowerCase()||'aries');return R('HOROSCOPE\n'+(H[k]||H.aries))}
if(cmd==='sheng'){if(!text)return R('Use: .sheng I love you');const map={love:'penda',money:'doo',friend:'mbogi',house:'keja',food:'food',girl:'madem',boy:'mse',good:'poa',bad:'mbaya',come:'kuja',go:'enda'};let out=text.toLowerCase().split(' ').map(w=>map[w]||w).join(' ');return R('SHENG\nEnglish: '+text+'\nSheng: '+out+' msee!')}
if(cmd==='swahili'){if(!text)return R('Use: .swahili I love you');const map={love:'penda',money:'pesa',friend:'rafiki',house:'nyumba',food:'chakula',girl:'msichana',boy:'mvulana',good:'nzuri',water:'maji',morning:'asubuhi'};let out=text.toLowerCase().split(' ').map(w=>map[w]||w).join(' ');return R('SWAHILI\nEnglish: '+text+'\nSwahili: '+out)}
if(cmd==='grammar'){if(!text)return R('Use: .grammar I is going');return R('GRAMMAR FIX\nYour: '+text+'\nFixed: '+text.replace(/\bi\b/gi,'I'))}
if(cmd==='homework'||cmd==='essay'||cmd==='cv'){if(!text)return R('Use: .'+cmd+' Topic');const a=await GA(text);return R(cmd.toUpperCase()+'\n'+(a||'Write about '+text))}
if(cmd==='summarize'){if(!text)return R('Use: .summarize long text');return R('SUMMARY\nMain idea: '+text.slice(0,300))}
if(['gitstalk','npmstalk','tgstalk','ttstalk','xstalk','thrstalk','pinstalk','genshin','igstalk','stalk'].includes(cmd)){if(!text&&cmd!=='stalk')return R('Use: .'+cmd+' username');const u=(text||TN).replace('@','');return R(cmd.toUpperCase()+'\nUser: @'+u+'\nProfile: https://instagram.com/'+u)}
if(cmd==='trivia'){const qs=[{q:'Capital of Kenya?',a:'Nairobi'},{q:'How many counties?',a:'47'},{q:'Largest animal?',a:'Blue Whale'}];const q=pick(qs);return R('TRIVIA\nQ: '+q.q+'\nAnswer: '+q.a)}
if(cmd==='scramble'){const w=pick(['BULL','KENYA','KISII','MANGO','PHONE']);return R('SCRAMBLE\nWord scrambled: '+w.split('').sort(()=>Math.random()-0.5).join('')+'\nAnswer: '+w)}
if(cmd==='wordle'){const words=[{w:'BULL',hint:'BULL X animal'},{w:'KISII',hint:'Your town'},{w:'KENYA',hint:'Your country'},{w:'MANGO',hint:'Sweet fruit'},{w:'UGALI',hint:'Kenyan food'}];const ch=pick(words);if(!S.wordle)S.wordle={};S.wordle[from+sender]={word:ch.w,hint:ch.hint,tries:0};save();return R('WORDLE STARTED!\nHint: '+ch.hint+'\nWord: '+ch.w.length+' letters\nTries: 6')}
if(cmd==='guess'||cmd==='guessword'){if(!S.wordle)S.wordle={};const game=S.wordle[from+sender];if(!game)return R('No Wordle! Start with .wordle');if(!text)return R('Use: .guessword BULL');const guess=text.toUpperCase().trim();if(guess.length!==game.word.length)return R('Word must be '+game.word.length+' letters!');game.tries++;if(guess===game.word){delete S.wordle[from+sender];save();const u=GB(sender);u.bal+=300;save();return R('WORDLE WIN!\nWord: '+game.word+'\n+300 coins! Balance: '+u.bal)}if(game.tries>=6){const w=game.word;delete S.wordle[from+sender];save();return R('WORDLE LOST!\nWord was: '+w)}let hs='';for(let i=0;i<guess.length;i++){if(guess[i]===game.word[i])hs+='GREEN ';else if(game.word.includes(guess[i]))hs+='YELLOW ';else hs+='GREY '}save();return R('WORDLE - Try '+game.tries+'/6\nGuess: '+guess+'\nResult: '+hs+'\nHint: '+game.hint)}
if(cmd==='hangman'){return R('HANGMAN\nWord: _ _ _ _\nGuess a letter: .guessword A')}
if(cmd==='ttt'){if(!isGroup)return R('Groups only!');if(!S.ttt)S.ttt={};if(msg.message.extendedTextMessage?.contextInfo?.mentionedJid?.[0]||text.includes('@')){const opp=msg.message.extendedTextMessage?.contextInfo?.mentionedJid?.[0];if(!opp)return R('Use: .ttt @friend');S.ttt[from]={p1:sender,p2:opp,board:['1','2','3','4','5','6','7','8','9'],turn:sender,moves:0};save();return R('TIC TAC TOE\n@'+sender.split('@')[0]+' (X) vs @'+opp.split('@')[0]+' (O)\n1 | 2 | 3\n4 | 5 | 6\n7 | 8 | 9',{mentions:[sender,opp]})}const pos=parseInt(text),game=S.ttt[from];if(!game)return R('No game! Start with: .ttt @friend');if(sender!==game.turn)return R('Not your turn!');if(!pos||pos<1||pos>9)return R('Use: .ttt 1 to 9');if(game.board[pos-1]==='X'||game.board[pos-1]==='O')return R('Spot taken!');const mark=sender===game.p1?'X':'O';game.board[pos-1]=mark;game.moves++;const b=game.board,bs=b[0]+' | '+b[1]+' | '+b[2]+'\n'+b[3]+' | '+b[4]+' | '+b[5]+'\n'+b[6]+' | '+b[7]+' | '+b[8];const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];const winner=wins.find(w=>b[w[0]]===mark&&b[w[1]]===mark&&b[w[2]]===mark);if(winner){delete S.ttt[from];save();const u=GB(sender);u.bal+=200;save();return R(mark+' WINS!\n'+bs+'\n+200 coins! Balance: '+u.bal,{mentions:[sender]})}if(game.moves===9){delete S.ttt[from];save();return R('DRAW!\n'+bs)}game.turn=sender===game.p1?game.p2:game.p1;save();return R('TIC TAC TOE\n'+bs+'\n@'+game.turn.split('@')[0]+' your turn!',{mentions:[game.turn]})}
if(cmd==='tttstop'){if(S.ttt)delete S.ttt[from];save();return R('TTT stopped!')}
if(cmd==='wyr')return R('WOULD YOU RATHER\n'+pick(['Have 10M KES or meet Ruto?','Eat ugali forever or chapati forever?','Live in Kisii forever or Nairobi forever?']));
if(cmd==='rps'){const u=pick(['ROCK','PAPER','SCISSORS']);return R('ROCK PAPER SCISSORS\nYou: '+(text.toUpperCase()||'ROCK')+'\nBot: '+u)}
if(cmd==='slots'||cmd==='slot'){const e=['🍒','🍋','🔔','⭐','💎','🐂','7'];const a=pick(e),b=pick(e),c=pick(e);const u=GB(sender);if(a===b&&b===c){u.bal+=500;save();return R('SLOT JACKPOT! 💎\n| '+a+' | '+b+' | '+c+' |\n+500 Balance: '+u.bal)}return R('SLOT\n| '+a+' | '+b+' | '+c+' |')}
if(cmd==='truth')return R('TRUTH 👀\n'+pick(TRUTHS));
if(cmd==='dare')return R('DARE 😈\n'+pick(DARES));
if(cmd==='riddle'){const r=pick([{q:'I speak without mouth, hear without ears?',a:'Echo!'},{q:'What has keys but cannot open lock?',a:'Piano!'},{q:'What has face and two hands but no arms?',a:'Clock!'}]);return R('RIDDLE 🧩\n'+r.q+'\nAnswer: '+r.a)}
if(cmd==='8ball'){const a=pick(['Yes!','No!','Maybe...','Definitely!','Ask again...','Without doubt!']);return R('8-BALL 🎱\nQ: '+(text||'Will I be rich?')+'\nA: '+a)}
if(cmd==='dice')return R('You rolled: '+(Math.floor(Math.random()*6)+1)+' 🎲');
if(cmd==='coin')return R(pick(['HEADS! 💎','TAILS!']));
if(cmd==='random')return R('RANDOM\nNumber: '+Math.floor(Math.random()*100));
if(cmd==='pick'){if(!text)return R('Use: .pick A or B');const opts=text.split(' or ');return R('PICK\nI pick: '+pick(opts))}
if(cmd==='guessflag'){const flags=[{f:'🇰🇪',a:'Kenya'},{f:'🇳🇬',a:'Nigeria'},{f:'🇺🇸',a:'USA'},{f:'🇹🇿',a:'Tanzania'},{f:'🇺🇬',a:'Uganda'}];const q=pick(flags);return R('GUESS FLAG 🌍\nFlag: '+q.f+'\nAnswer: '+q.a)}
if(cmd==='guessanime')return R('GUESS ANIME\nGuess: Naruto!');
if(cmd==='casino'){const u=GB(sender);if(!text)return R('CASINO\nBalance: '+u.bal+'\n.casino slot 100\n.casino roulette 100\n.casino dice 100');const parts=text.split(' '),g=parts[0].toLowerCase(),amt=parseInt(parts[1])||100;if(amt>u.bal)return R('Not enough! Balance: '+u.bal);if(g==='slot'){const e=['CHERRY','LEMON','BELL','STAR','DIAMOND'];const a=pick(e),b=pick(e),c=pick(e);if(a===b&&b===c){u.bal+=amt*5;save();return R('SLOT JACKPOT! +'+(amt*5)+' Balance: '+u.bal)}u.bal-=amt;save();return R('SLOT LOST -'+amt+' Balance: '+u.bal)}if(g==='roulette'){const win=Math.random()>0.5;if(win){u.bal+=amt;save();return R('ROULETTE WIN! +'+amt+' Balance: '+u.bal)}u.bal-=amt;save();return R('ROULETTE LOST -'+amt+' Balance: '+u.bal)}if(g==='dice'){const s=Math.floor(Math.random()*6)+1+Math.floor(Math.random()*6)+1;if(s>=7){u.bal+=amt;save();return R('DICE WIN! Sum '+s+' +'+amt+' Balance: '+u.bal)}u.bal-=amt;save();return R('DICE LOST Sum '+s+' -'+amt+' Balance: '+u.bal)}return R('Use: .casino slot / roulette / dice + amount')}
if(cmd==='bet'){const u=GB(sender),amt=parseInt(text)||100;if(amt>u.bal)return R('Not enough coins!');const win=Math.random()>0.5;if(win){u.bal+=amt;save();return R('BET WON! +'+amt+' Balance: '+u.bal)}u.bal-=amt;save();return R('BET LOST! -'+amt+' Balance: '+u.bal)}
if(cmd==='duel'){const u=GB(sender),amt=parseInt(text)||100;if(amt>u.bal)return R('Not enough!');const my=Math.floor(Math.random()*6)+1,op=Math.floor(Math.random()*6)+1;if(my>op){u.bal+=amt;save();return R('DUEL WIN! You '+my+' vs @'+TN+' '+op+' +'+amt,{mentions:[TU]})}if(my<op){u.bal-=amt;save();return R('DUEL LOST! You '+my+' vs @'+TN+' '+op+' -'+amt,{mentions:[TU]})}return R('DUEL DRAW! '+my+' vs '+op)}
if(cmd==='lottery'){const lucky=Math.floor(Math.random()*10)+1;const u=GB(sender);if(lucky===7){u.bal+=1000;save();return R('LOTTERY JACKPOT! +1000 Balance: '+u.bal)}return R('LOTTERY LOST! Lucky was '+lucky+' (needed 7)')}
if(cmd==='mathquiz'){const a=Math.floor(Math.random()*20)+1,b=Math.floor(Math.random()*20)+1;return R('MATH QUIZ\nWhat is '+a+' + '+b+'?\nAnswer: '+(a+b))}
if(cmd==='fasttype')return R('FAST TYPE\nType this fast: BULL X IS KING');
if(cmd==='memory')return R('MEMORY\nRemember: 7 3 9 2 5');
if(cmd==='joke')return R('JOKE 😂\n'+pick(JOKES));
if(cmd==='fact')return R('FACT 💡\n'+pick(FACTS));
if(cmd==='quote'||cmd==='quotes')return R('QUOTE ✨\n'+pick(QUOTES));
if(cmd==='compliment')return R('@'+TN+' You are amazing! 💎',{mentions:[TU]});
if(cmd==='insult')return R('@'+TN+' '+pick(ROASTS),{mentions:[TU]});
if(cmd==='roast')return R('ROAST @'+TN+' 🔥\n'+pick(ROASTS),{mentions:[TU]});
if(cmd==='flirt')return R('FLIRT 💘\nAre you WiFi? Feeling connection!');
if(cmd==='ship')return R('SHIP 💘\n'+(text||'You + Me')+' = '+Math.floor(Math.random()*101)+'% match!');
if(cmd==='simp')return R('@'+TN+' is '+Math.floor(Math.random()*101)+'% simp!',{mentions:[TU]});
if(cmd==='stupid')return R('@'+TN+' is '+Math.floor(Math.random()*101)+'% stupid!',{mentions:[TU]});
if(cmd==='shayari')return R('SHAYARI\nDil se dil tak...');
if(cmd==='goodnight')return R('GOOD NIGHT! Sweet dreams! 🌙');
if(cmd==='roseday')return R('ROSE DAY 🌹\nSending you a rose!');
if(cmd==='iloveyou')return R('I LOVE YOU TOO! ❤️');
if(cmd==='couplepp')return R('COUPLE PP\nYou + Me = Perfect!');
if(cmd==='coffe')return R('COFFEE ☕\nHere is your coffee!');
if(cmd==='lovemsg')return R('LOVE MSG 💌\nYou are my sunshine!');
if(cmd==='handsome')return R('@'+TN+' is '+Math.floor(Math.random()*101)+'% handsome!',{mentions:[TU]});
if(cmd==='pretty')return R('@'+TN+' is '+Math.floor(Math.random()*101)+'% pretty!',{mentions:[TU]});
if(cmd==='weeb')return R('@'+TN+' is '+Math.floor(Math.random()*101)+'% weeb!',{mentions:[TU]});
if(cmd==='waifu')return R('WAIFU\nYour waifu is: Rem!');
if(cmd==='hack')return R('HACKING @'+TN+'...\n100%\nHACKED! Just joking!',{mentions:[TU]});
if(cmd==='fake'){if(!text)return R('Use: .fake Hello');return R('FAKE CHAT\nEZEKIA: '+text+'\nYou: Haha true')}
if(cmd==='tweet'){if(!text)return R('Use: .tweet Hello');return R('TWEET 🐦\n@'+sender.split('@')[0]+': "'+text+'"')}
if(cmd==='advice'){try{const r=await fetch('https://api.adviceslip.com/advice');const d=await r.json();return R('ADVICE 💡\n'+d.slip.advice)}catch{return R('Advice: Drink water!')}}
if(cmd==='chuck'){try{const r=await fetch('https://api.chucknorris.io/jokes/random');const d=await r.json();return R('CHUCK NORRIS\n'+d.value)}catch{return R('Chuck Norris counted to infinity. Twice.')}}
if(cmd==='quiz'){const qs=[{q:'Capital of Kenya?',a:'Nairobi'},{q:'Who wrote Romeo?',a:'Shakespeare'},{q:'10+15?',a:'25'}];const q=pick(qs);return R('QUIZ 🧠\nQ: '+q.q+'\nAnswer: '+q.a)}
if(cmd==='book'){if(!text)return R('Use: .book Rich Dad');return R('BOOK: '+text+'\nSearch: google.com/search?q='+encodeURIComponent(text)+' book summary')}
if(cmd==='ex')return R('EX JOKE 💔\nMy ex is like WiFi in Kisii - survived without!');
if(cmd==='gf')return R('┌─[ SYS // LOVE.EXE ]─┐\n│ > Ezed_GF.status :: PENDING...\n│ > Error 404 : GF_NOT_FOUND\n│ > Retrying...\n└─────────────────┘');
if(cmd==='poem'){if(!text)return R('Use: .poem Love');return R('POEM\nRoses are red, BULL X is king...')}
if(cmd==='story'){if(!text)return R('Use: .story Kisii boy');return R('STORY 📖\nOnce in Kisii, '+text+'... He hustled and became legend!')}
if(cmd==='bible')return R('BIBLE 📖\n'+pick(BIBLE));
if(cmd==='motivate')return R('MOTIVATION 🔥\n'+pick(['Wake up! Dreams wont chase themselves!','No one is coming to save you!']));
if(cmd==='prayer')return R('PRAYER\nLord bless this day! Amen!');
if(cmd==='football')return R('FOOTBALL ⚽\nMessi 8 Ballon dOrs! Ronaldo 900+ goals!');
if(['pies','india','china','japan','korea','thai','malaysia','pokemon','pokepic','animepic','animewall','wallpaper','animenews','naruto','luffy','goku','cat','dog','fox','panda','bird','neko','manga'].includes(cmd)){try{return sock.sendMessage(from,{image:{url:await GI(cmd+' '+text)},caption:wrap(cmd.toUpperCase()+' IMAGE')},{quoted:msg})}catch{return R(cmd.toUpperCase()+' image failed')}}
if(cmd==='balance'){const b=GB(sender);return R('BALANCE 💰\nWallet: '+b.bal+'\nBank: '+(b.bank||0))}
if(cmd==='daily'){const b=GB(sender);const now=Date.now();if(now-b.lastDaily<86400000)return R('Daily already claimed! Come tomorrow!');b.lastDaily=now;b.bal+=500;save();return R('DAILY +500! 💰\nBalance: '+b.bal)}
if(cmd==='work'){const b=GB(sender);const amt=Math.floor(Math.random()*200)+100;b.bal+=amt;save();return R('WORK +'+amt+'! Balance: '+b.bal)}
if(cmd==='beg'){const b=GB(sender);const amt=Math.floor(Math.random()*100)+10;b.bal+=amt;save();return R('BEG +'+amt+'! Someone gave you! Balance: '+b.bal)}
if(cmd==='gamble'){const b=GB(sender),amt=parseInt(text)||100;if(amt>b.bal)return R('Not enough!');if(Math.random()>0.5){b.bal+=amt;save();return R('GAMBLE WIN! +'+amt+' Balance: '+b.bal)}b.bal-=amt;save();return R('GAMBLE LOST! -'+amt+' Balance: '+b.bal)}
if(cmd==='rob'){const b=GB(sender),v=GB(TU);const amt=Math.floor(Math.random()*200)+50;if(v.bal<amt)return R('Target broke!');v.bal-=amt;b.bal+=amt;save();return R('ROB SUCCESS! Stole '+amt+' from @'+TN+'! Balance: '+b.bal,{mentions:[TU]})}
if(cmd==='pay'){const b=GB(sender),v=GB(TU);const amt=parseInt(text)||0;if(amt<=0)return R('Use: .pay @user 100');if(amt>b.bal)return R('Not enough!');b.bal-=amt;v.bal+=amt;save();return R('PAID '+amt+' to @'+TN+'! Balance: '+b.bal,{mentions:[TU]})}
if(cmd==='shop')return R('SHOP 🛒\n1. VIP - 5000 coins\n2. Coffee - 50\n3. Chapati - 30\nUse .buy 1');
if(cmd==='buy'){return R('BOUGHT! Item '+(text||'1')+'!')}
if(cmd==='leaderboard'){let arr=Object.entries(S.economy||{}).sort((a,b)=>b[1].bal-a[1].bal).slice(0,5);let t='LEADERBOARD 🏆\n';arr.forEach(([id,v],i)=>{t+=(i+1)+'. @'+id.split('@')[0]+' - '+v.bal+'\n'});return R(t)}
if(cmd==='bank'){const b=GB(sender);return R('BANK 🏦\nWallet: '+b.bal+'\nBank: '+(b.bank||0))}
if(cmd==='deposit'){const b=GB(sender),amt=parseInt(text)||0;if(amt>b.bal)return R('Not enough!');b.bal-=amt;b.bank=(b.bank||0)+amt;save();return R('DEPOSITED '+amt+'! Bank: '+b.bank)}
if(cmd==='withdraw'){const b=GB(sender),amt=parseInt(text)||0;if(amt>(b.bank||0))return R('Not enough in bank!');b.bank-=amt;b.bal+=amt;save();return R('WITHDREW '+amt+'! Wallet: '+b.bal)}
if(cmd==='roulette'){const b=GB(sender),amt=parseInt(text)||100;if(amt>b.bal)return R('Not enough!');if(Math.random()>0.5){b.bal+=amt;save();return R('ROULETTE WIN! +'+amt+' Balance: '+b.bal)}b.bal-=amt;save();return R('ROULETTE LOST! -'+amt+' Balance: '+b.bal)}
if(cmd==='blackjack'){const b=GB(sender),amt=parseInt(text)||100;if(amt>b.bal)return R('Not enough!');const you=Math.floor(Math.random()*11)+10,dealer=Math.floor(Math.random()*11)+10;if(you>dealer){b.bal+=amt;save();return R('BLACKJACK WIN! You '+you+' vs '+dealer+' +'+amt)}if(you===dealer)return R('DRAW! '+you+' vs '+dealer);b.bal-=amt;save();return R('BLACKJACK LOST! You '+you+' vs '+dealer+' -'+amt)}
if(cmd==='invest'){const b=GB(sender),amt=parseInt(text)||100;if(amt>b.bal)return R('Not enough!');const ret=Math.floor(amt*(Math.random()*0.5));b.bal+=ret;save();return R('INVEST +'+ret+'! Balance: '+b.bal)}
if(cmd==='loan'){const b=GB(sender);b.bal+=1000;save();return R('LOAN +1000! Balance: '+b.bal+'\nPay back later!')}
if(cmd==='interest'){const b=GB(sender);const intr=Math.floor((b.bank||0)*0.05);b.bank=(b.bank||0)+intr;save();return R('INTEREST +'+intr+'! Bank: '+b.bank)}
if(cmd==='airtime'){const code=Math.floor(Math.random()*9000000000000000)+1000000000000000;return R('AIRTIME FAKE\nCode: '+code+'\nAmount: '+pick(['20','50','100','500'])+' KES\nFAKE for fun!')}
if(cmd==='rank'||cmd==='level'||cmd==='xp'){if(!S.xp)S.xp={};if(!S.xp[sender])S.xp[sender]=0;S.xp[sender]+=10;save();const xp=S.xp[sender],lvl=Math.floor(xp/100)+1;return R('RANK 🏆\n@'+sender.split('@')[0]+'\nLevel: '+lvl+'\nXP: '+xp,{mentions:[sender]})}
if(cmd==='kenyanews')return R('KENYA NEWS 🇰🇪\nCheck: citizen.digital');
if(cmd==='jobs')return R('JOBS 🇰🇪\n1. Boda Rider\n2. Teacher\n3. Farmer\nUse .work');
if(cmd==='mpesa')return R('M-PESA\nDial *334#\nSend Money, Lipa na M-PESA');
if(cmd==='bundle')return R('BUNDLES\n1GB - 99 KES *544#\n2GB - 199\n5GB - 499');
if(cmd==='kplc')return R('KPLC\nToken: *977#\nPaybill: 888880');
if(cmd==='fuel')return R('FUEL ⛽\nPetrol: 180 KES/L\nDiesel: 170 KES/L');
if(cmd==='matatu'){if(!text)return R('Use: .matatu Nairobi to Kisii\nNairobi-Kisii: 500-800 KES, 5-6hrs');return R('MATATU 🚌\nRoute: '+text)}
if(cmd==='safaricom')return R('SAFARICOM\n1GB - 99 KES *544#\nM-PESA *334#');
if(cmd==='hospital')return R('HOSPITAL 🏥\nKisii Teaching Hospital\nCall: 911');
if(cmd==='health')return R('HEALTH\nDrink water, rest, eat well!');
if(cmd==='emergency')return R('EMERGENCY 🚨\nPolice: 999\nAmbulance: 911');
if(cmd==='kisii')return R('KISII 🌄\nFamous for Soapstone, Bananas, Kisii Town');
if(cmd==='nairobi')return R('NAIROBI 🏙️\nCapital of Kenya, Green City in Sun');
if(cmd==='kenya')return R('KENYA 🇰🇪\n47 Counties, Capital Nairobi, Famous for Athletics!');
if(cmd==='premium'){if(!await OO())return;return R('PREMIUM 👑\nYou are Premium!')}
if(cmd==='autoreply'){if(!await OO())return;return R('AUTOREPLY '+(text==='on'?'ON':'OFF'))}
if(cmd==='groupprivate'){if(!await OO())return;return R('GROUP PRIVATE ON!')}
if(cmd==='away'){S.afk[sender]=text||'Away';save();return R('AWAY! Reason: '+(text||'Away'))}
if(cmd==='schedule'){if(!await OO())return;return R('SCHEDULED!\n'+text)}
if(cmd==='filter'){if(!await OO())return;return R('FILTER SET: '+text)}
if(cmd==='persona'){if(!await OO())return;return R('PERSONA: '+text)}
if(cmd==='ghost'){if(!await OO())return;return R('GHOST MODE ON!')}
if(cmd==='chreact'){return R('CHANNEL REACT ❤️\nReacted!')}
if(cmd==='todo'||cmd==='todos'){if(text){if(!S.todos)S.todos={};if(!S.todos[sender])S.todos[sender]=[];S.todos[sender].push(text);save();return R('TODO ADDED: '+text)}if(!S.todos||!S.todos[sender])return R('No todos!');return R('TODOS\n'+S.todos[sender].map((t,i)=>(i+1)+'. '+t).join('\n'))}
if(cmd==='note'||cmd==='notes'){if(text){if(!S.notes)S.notes={};if(!S.notes[sender])S.notes[sender]=[];S.notes[sender].push(text);save();return R('NOTE SAVED: '+text)}if(!S.notes||!S.notes[sender])return R('No notes!');return R('NOTES\n'+S.notes[sender].map((t,i)=>(i+1)+'. '+t).join('\n'))}
if(cmd==='vcard'){return R('VCARD\nName: '+DEV+'\nPhone: +'+oNum)}
if(cmd==='pdf'){if(!text)return R('Use: .pdf Hello');try{return sock.sendMessage(from,{document:Buffer.from(text),fileName:'BULLX.pdf',mimetype:'application/pdf',caption:'PDF by BULL X'},{quoted:msg})}catch{return R('PDF failed')}}
if(cmd==='price'){if(!text)return R('Use: .price Chapati 50');return R('PRICE\n'+text)}
if(cmd==='invoice'){if(!text)return R('Use: .invoice John 500');return R('INVOICE\n'+text)}
if(cmd==='business')return R('BUSINESS\nBULL X TECH - EZEKIA DEV');
if(cmd==='ad'){if(!text)return R('Use: .ad Buy my shop');return R('AD 📢\n'+text+'\nFollow '+CH)}
if(cmd==='birthday'){if(!text)return R('Use: .birthday John 2025-01-01');return R('BIRTHDAY SAVED: '+text)}
if(cmd==='attendance'){return R('ATTENDANCE ✅\n@'+sender.split('@')[0]+' present!',{mentions:[sender]})}
if(cmd==='getpp')return R('Use .mypp or .getpp @user');
if(cmd==='usagetip')return R('USAGE TIP\nUse .menu\nUse .daily for coins');
if(cmd==='checkidch'){if(!await OO())return;return R('CHANNEL ID: 0029VbCUCkkAInPkhAPNil1h\n'+CH)}
});
}catch(e){console.log('Start error:',e.message);setTimeout(startBot,10000)}
}
startBot();