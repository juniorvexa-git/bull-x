// BULL X V75 - QR IMMEDIATE + 405 FIX
const fs=require('fs');
const path=require('path');
const pino=require('pino');
const express=require('express');
const QRCode=require('qrcode');
const {default:makeWASocket,useMultiFileAuthState,DisconnectReason,fetchLatestBaileysVersion}=require('@whiskeysockets/baileys');

// === GLOBAL COUNTER - MUST BE OUTSIDE startBot() ===
let fail405=0;
let latestQR=null;
let sock=null;
let isConnected=false;

// === DELETE OLD SESSION ON STARTUP FOR FRESH QR ===
try{
  if(fs.existsSync('./session')){
    fs.rmSync('./session',{recursive:true,force:true});
    console.log('DELETING OLD SESSION FOR FRESH QR...');
  }
}catch(e){console.log('Session clean:',e.message)}

// === SETTINGS / ECONOMY ===
let settings={};
const SETTINGS_FILE='./settings.json';
try{
  if(fs.existsSync(SETTINGS_FILE)) settings=JSON.parse(fs.readFileSync(SETTINGS_FILE,'utf8'));
}catch(e){settings={}}
function saveSettings(){try{fs.writeFileSync(SETTINGS_FILE,JSON.stringify(settings,null,2))}catch(e){}}
function getUser(jid){
  if(!settings[jid]) settings[jid]={balance:0,lastDaily:0,xp:0};
  return settings[jid];
}

// === EXPRESS SERVER ===
const app=express();
app.use(express.json());
const PORT=process.env.PORT||3000;

app.get('/',(req,res)=>{
  res.send(`<h1>🐂 BULL X ONLINE</h1><p>Status: ${isConnected?'✅ CONNECTED':'⏳ WAITING QR'}</p><a href="/qr">SCAN QR</a>`);
});

app.get('/qr',async(req,res)=>{
  if(isConnected) return res.send('<h1>✅ ALREADY CONNECTED</h1><p>Bot is online, no QR needed.</p>');
  if(!latestQR) return res.send('<h1>⏳ GENERATING QR...</h1><p>Wait 5 sec and refresh. Check Render Logs for NEW QR.</p><script>setTimeout(()=>location.reload(),5000)</script>');
  try{
    const qrImg=await QRCode.toDataURL(latestQR);
    res.send(`<h1>🐂 BULL X - SCAN QR</h1><img src="${qrImg}" style="width:300px"><p>WhatsApp > Linked Devices > Link Device > Scan</p><script>setTimeout(()=>location.reload(),15000)</script>`);
  }catch(e){res.send('QR Error: '+e.message)}
});

app.get('/status',(req,res)=>res.json({connected:isConnected,hasQR:!!latestQR,fail405}));
app.listen(PORT,()=>console.log('Server on '+PORT));

// === BOT ===
async function startBot(){
  try{
    const {state,saveCreds}=await useMultiFileAuthState('session');
    const {version}=await fetchLatestBaileysVersion();
    console.log('Using Baileys v',version.join('.'));

    sock=makeWASocket({
      logger:pino({level:'silent'}),
      auth:state,
      version,
      browser:['BULL X','Chrome','1.0'],
      syncFullHistory:false,
      markOnlineOnConnect:false
    });

    sock.ev.on('creds.update',saveCreds);

    sock.ev.on('connection.update',async(update)=>{
      const {connection,lastDisconnect,qr}=update;
      if(qr){
        latestQR=qr;
        fail405=0;
        console.log('=== NEW QR GENERATED ===');
        console.log('Open https://bull-x.onrender.com/qr to scan');
      }
      if(connection==='close'){
        const code=lastDisconnect?.error?.output?.statusCode;
        const reason=lastDisconnect?.error?.output?.payload?.message||lastDisconnect?.error?.message||'unknown';
        console.log('CLOSED:',code,reason);
        isConnected=false;
        latestQR=null;

        if(code===405||String(reason).includes('405')||String(reason).includes('conflict')){
          fail405++;
          console.log(`405 COUNT: ${fail405}/3`);
          if(fail405>=3){
            console.log('DEAD SESSION - DELETING FOR NEW QR');
            try{fs.rmSync('./session',{recursive:true,force:true})}catch(e){}
            fail405=0;
            setTimeout(startBot,2000);
          }else{
            setTimeout(startBot,3000);
          }
          return;
        }
        if(code===DisconnectReason.loggedOut){
          console.log('LOGGED OUT - DELETING SESSION');
          try{fs.rmSync('./session',{recursive:true,force:true})}catch(e){}
          fail405=0;
          setTimeout(startBot,2000);
          return;
        }
        // Normal reconnect
        setTimeout(startBot,3000);
      }
      if(connection==='open'){
        console.log('✅ BULL X CONNECTED!');
        isConnected=true;
        latestQR=null;
        fail405=0;
      }
    });

    sock.ev.on('messages.upsert',async({messages})=>{
      try{
        const m=messages[0];
        if(!m.message||m.key.fromMe) return;
        const jid=m.key.remoteJid;
        const isGroup=jid.endsWith('@g.us');
        const text=(m.message.conversation||m.message.extendedTextMessage?.text||m.message.imageMessage?.caption||'').trim();
        if(!text.startsWith('.')) return;
        const [cmd,...args]=text.slice(1).toLowerCase().split(' ');
        const sender=m.key.participant||m.key.remoteJid;
        const user=getUser(sender);
        const reply=(t)=>sock.sendMessage(jid,{text:t},{quoted:m});

        if(cmd==='ping') return reply('🏓 PONG! BULL X ONLINE ✅');
        if(cmd==='menu'||cmd==='help') return reply(`🐂 *BULL X MENU*\n\n💰 ECONOMY\n.balance - Check balance\n.daily - Claim 1000 daily\n.coinflip 100 heads - Bet\n.slots 100 - Spin slots\n\n🎮 GAMES\n.dice 100 - Roll dice\n\n⚙️ OTHER\n.ping - Check bot\n.qr - Get QR link`);
        if(cmd==='balance'||cmd==='bal') return reply(`💰 Balance: ${user.balance}\n⭐ XP: ${user.xp}`);
        if(cmd==='daily'){
          const now=Date.now();
          if(now-user.lastDaily<86400000) return reply('⏳ Daily already claimed! Come back tomorrow.');
          user.lastDaily=now; user.balance+=1000; user.xp+=10; saveSettings();
          return reply('🎁 Daily claimed! +1000 coins\n💰 New Balance: '+user.balance);
        }
        if(cmd==='coinflip'||cmd==='cf'){
          const amount=parseInt(args[0])||0;
          const choice=(args[1]||'heads').toLowerCase();
          if(amount<=0) return reply('Usage: .coinflip 100 heads/tails');
          if(user.balance<amount) return reply('❌ Not enough coins! Balance: '+user.balance);
          const result=Math.random()<0.5?'heads':'tails';
          if(result===choice){user.balance+=amount; user.xp+=5; saveSettings(); return reply(`🎉 YOU WON! It was ${result}\n+${amount} coins\n💰 Balance: ${user.balance}`)}
          else{user.balance-=amount; saveSettings(); return reply(`💔 LOST! It was ${result}\n-${amount} coins\n💰 Balance: ${user.balance}`)}
        }
        if(cmd==='slots'){
          const amount=parseInt(args[0])||0;
          if(amount<=0) return reply('Usage: .slots 100');
          if(user.balance<amount) return reply('❌ Not enough coins!');
          const emojis=['🐂','💰','🍒','⭐','🔥','💎'];
          const r1=emojis[Math.floor(Math.random()*6)],r2=emojis[Math.floor(Math.random()*6)],r3=emojis[Math.floor(Math.random()*6)];
          if(r1===r2&&r2===r3){user.balance+=amount*5; saveSettings(); return reply(`🎰 ${r1} | ${r2} | ${r3}\n🎉 JACKPOT! +${amount*5}\n💰 Balance: ${user.balance}`)}
          if(r1===r2||r2===r3||r1===r3){user.balance+=amount; saveSettings(); return reply(`🎰 ${r1} | ${r2} | ${r3}\n✨ Small win! +${amount}\n💰 Balance: ${user.balance}`)}
          user.balance-=amount; saveSettings(); return reply(`🎰 ${r1} | ${r2} | ${r3}\n💔 Lost -${amount}\n💰 Balance: ${user.balance}`);
        }
        if(cmd==='dice'){
          const amount=parseInt(args[0])||0;
          if(amount<=0) return reply('Usage: .dice 100');
          if(user.balance<amount) return reply('❌ Not enough coins!');
          const roll=Math.floor(Math.random()*6)+1;
          if(roll>=4){user.balance+=amount; saveSettings(); return reply(`🎲 Rolled ${roll} - YOU WIN! +${amount}\n💰 Balance: ${user.balance}`)}
          user.balance-=amount; saveSettings(); return reply(`🎲 Rolled ${roll} - LOST -${amount}\n💰 Balance: ${user.balance}`);
        }
        if(cmd==='qr') return reply('Scan QR here: https://bull-x.onrender.com/qr');
      }catch(e){console.log('Message error:',e.message)}
    });
  }catch(e){
    console.log('Start error:',e.message);
    setTimeout(startBot,5000);
  }
}
startBot();
