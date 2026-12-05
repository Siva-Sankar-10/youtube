(() => {
const $=id=>document.getElementById(id), studio=$("shortsStudio"); if(!studio)return;
let videoUrl="",imageObjects=[];
$("openShorts").addEventListener("click",()=>{studio.hidden=false;studio.scrollIntoView({behavior:"smooth"});});
$("closeShorts").addEventListener("click",()=>{studio.hidden=true;document.querySelector(".workspace").scrollIntoView({behavior:"smooth"});});
const clean=s=>(s||"").trim().replace(/\s+/g," ");
function makeScript(topic,type,style,details,seconds){
const opener=style.includes("Funny")?"Wait—did you know this?":style.includes("Calm")?"Take a moment to imagine this:":style.includes("Story")?"It started with one surprising question:":style.includes("Inspirational")?"Here's a reminder worth keeping:":"Stop scrolling—here's something worth knowing:";
const category=type.includes("Christian")?"Explore the message thoughtfully, and check the passage in its full context.":type.includes("News")?"Separate confirmed information from claims that still need verification.":type.includes("Gaming")?"Let's break down the strategy, the challenge and the big moment.":type.includes("History")?"The background matters just as much as the event itself.":type.includes("Science")?"Look at the evidence, the explanation and what remains uncertain.":type.includes("Comedy")?"And the twist is what makes this interesting.":"Let's break it down into simple, useful points.";
return [opener+" "+topic+".",category,details.trim()?"Key details to include: "+details.trim()+".":"Start with the core idea, then give one memorable example.","Here's the key takeaway: understand the idea before jumping to conclusions.","Try one small action: explore a reliable source, practise it, or share what you learned.",seconds<=30?"Keep it quick, clear and memorable.":"Give every point enough space for viewers to follow.","Save this Short and follow for more."].join("\n\n");
}
function split(s){const p=s.split(/\n\s*\n/).map(clean).filter(Boolean);return p.length?p:[clean(s)];}
$("generateShort").addEventListener("click",()=>{
const topic=clean($("shortTopic").value);if(!topic){$("shortStatus").textContent="Enter a topic first.";return;}
let script=makeScript(topic,$("shortType").value,$("shortStyle").value,$("shortDetails").value,Number($("shortDuration").value));
const lang=$("shortLanguage").value;if(lang!=="English"&&lang!=="Use simple English")script+="\n\nLANGUAGE NOTE: Translate and adapt this draft into "+lang+" before publishing. Check facts and quotations.";
$("shortScript").value=script;$("speakShort").disabled=false;$("renderShort").disabled=false;
$("shortStatus").textContent="Editable template draft created. Add accurate facts and images; this is not AI research or automatic translation.";
$("shortVideo").hidden=true;$("downloadShort").hidden=true;
});
$("shortScript").addEventListener("input",()=>{$("speakShort").disabled=!clean($("shortScript").value);$("renderShort").disabled=!clean($("shortScript").value);});
$("visualImages").addEventListener("change",e=>{
imageObjects=[];const files=Array.from(e.target.files||[]);if(!files.length)return;
let loaded=0;files.forEach(file=>{const img=new Image();img.onload=()=>{imageObjects.push(img);loaded++;if(loaded===files.length)$("shortStatus").textContent=loaded+" image(s) ready for video backgrounds.";};img.onerror=()=>loaded++;img.src=URL.createObjectURL(file);});
});
$("speakShort").addEventListener("click",()=>{
if(!("speechSynthesis"in window)){$("shortStatus").textContent="Speech preview is unavailable.";return;}
speechSynthesis.cancel();const u=new SpeechSynthesisUtterance($("shortScript").value);u.rate=1;
const l=$("shortLanguage").value;u.lang=l==="Tamil"?"ta-IN":l==="Telugu"?"te-IN":l==="Hindi"?"hi-IN":"en-IN";speechSynthesis.speak(u);
$("shortStatus").textContent="Browser voice preview only. Upload a recording below to include narration in the exported video.";
});
function wrap(ctx,text,max){const words=text.split(/\s+/),lines=[];let line="";for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>max&&line){lines.push(line);line=word;}else line=test;}if(line)lines.push(line);return lines;}
function drawImage(ctx,img){const scale=Math.max(720/img.width,1280/img.height)*1.08,sw=720/scale,sh=1280/scale;ctx.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,0,0,720,1280);}
function draw(ctx,scene,index,count,progress,topic,format){
const w=720,h=1280,p=Math.max(0,Math.min(1,progress)),g=ctx.createLinearGradient(0,0,w,h);
g.addColorStop(0,index%2?"#111827":"#071827");g.addColorStop(1,index%2?"#312e81":"#164e63");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
const img=imageObjects.length?imageObjects[index%imageObjects.length]:null;
if(img&&(format==="images"||format==="documentary"||format==="auto")){ctx.save();ctx.globalAlpha=.58;drawImage(ctx,img);ctx.restore();ctx.fillStyle="rgba(3,8,18,.62)";ctx.fillRect(0,0,w,h);}
if(format==="gaming"){ctx.strokeStyle="rgba(34,211,238,.32)";ctx.lineWidth=3;for(let x=35;x<w;x+=65){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke();}for(let y=30;y<h;y+=65){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}ctx.fillStyle="#22d3ee";ctx.fillRect(35,210,650,5);}
if(format==="motion"||format==="auto"){ctx.fillStyle="rgba(255,255,255,.06)";for(let i=0;i<9;i++){ctx.beginPath();ctx.arc((i*113+p*65)%800,(i*167+p*35)%1400,42+i*8,0,Math.PI*2);ctx.fill();}}
ctx.textAlign="center";ctx.fillStyle=format==="gaming"?"#67e8f9":"#ff9ba4";ctx.font="800 22px Arial";ctx.fillText(format==="gaming"?"LEVEL UP / QUICK GUIDE":"YOUTUBE SHORTS",w/2,105);
ctx.fillStyle="rgba(255,255,255,.75)";ctx.font="600 18px Arial";ctx.fillText(topic.slice(0,52),w/2,155);
const size=scene.length>105?39:scene.length>65?44:50;ctx.font="800 "+size+"px Arial";const lines=wrap(ctx,scene,570),lh=size*1.32,y=(h-lines.length*lh)/2;
ctx.save();ctx.shadowColor="#000";ctx.shadowBlur=18;ctx.fillStyle="#fff";ctx.globalAlpha=Math.min(1,p*3+.1);lines.forEach((line,i)=>ctx.fillText(line,w/2,y+i*lh+(1-p)*18));ctx.restore();
ctx.fillStyle="rgba(255,255,255,.25)";ctx.fillRect(48,1160,624,9);ctx.fillStyle=format==="gaming"?"#22d3ee":"#ff6577";ctx.fillRect(48,1160,624*Math.min(1,(index+p)/count),9);
ctx.fillStyle="rgba(255,255,255,.8)";ctx.font="600 17px Arial";ctx.fillText("SCENE "+(index+1)+" / "+count,w/2,1210);ctx.font="500 15px Arial";ctx.fillText("Made with YouTube Agent",w/2,1248);
}
$("renderShort").addEventListener("click",async()=>{
const script=$("shortScript").value.trim();if(!script)return;
if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){$("renderStatus").textContent="Use a recent Chrome or Edge browser for rendering.";return;}
const canvas=document.createElement("canvas");canvas.width=720;canvas.height=1280;const ctx=canvas.getContext("2d"),vstream=canvas.captureStream(30);let stream=vstream,audioEl=null,audioCtx=null;
const file=$("voiceAudio").files[0];
if(file){try{audioEl=new Audio();audioEl.src=URL.createObjectURL(file);audioCtx=new(window.AudioContext||window.webkitAudioContext)();await audioCtx.resume();const source=audioCtx.createMediaElementSource(audioEl),dest=audioCtx.createMediaStreamDestination();source.connect(dest);source.connect(audioCtx.destination);stream=new MediaStream([...vstream.getVideoTracks(),...dest.stream.getAudioTracks()]);}catch(e){$("renderStatus").textContent="Audio could not be loaded. Try MP3 or WAV.";vstream.getTracks().forEach(t=>t.stop());return;}}
const mime=["video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(t=>MediaRecorder.isTypeSupported(t));
if(!mime){$("renderStatus").textContent="WebM recording is unsupported in this browser.";stream.getTracks().forEach(t=>t.stop());return;}
let recorder;try{recorder=new MediaRecorder(stream,{mimeType:mime});}catch(e){$("renderStatus").textContent="Could not start video recording.";stream.getTracks().forEach(t=>t.stop());return;}
const chunks=[];recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
recorder.onstop=()=>{
const blob=new Blob(chunks,{type:recorder.mimeType||"video/webm"});if(videoUrl)URL.revokeObjectURL(videoUrl);videoUrl=URL.createObjectURL(blob);
const video=$("shortVideo");video.src=videoUrl;video.hidden=false;const link=$("downloadShort");link.href=videoUrl;link.download="youtube-short.webm";link.hidden=false;
$("renderStatus").textContent="Ready · "+Math.round(blob.size/1024)+" KB · WebM · 720×1280";$("renderShort").disabled=false;
stream.getTracks().forEach(t=>t.stop());if(audioEl){audioEl.pause();URL.revokeObjectURL(audioEl.src);}if(audioCtx)audioCtx.close();video.scrollIntoView({behavior:"smooth",block:"center"});
};
let frames=split(script),duration=Number($("shortDuration").value),per=duration/frames.length,topic=clean($("shortTopic").value)||"Your Short",format=$("videoFormat").value;
if(format==="auto"){const type=$("shortType").value;format=type==="Gaming"?"gaming":["Storytelling","History","News-style explainer"].includes(type)?"documentary":"motion";}
$("renderShort").disabled=true;$("renderStatus").textContent="Rendering on this device… keep this tab open.";
if(audioEl)audioEl.play().catch(()=>{});recorder.start(250);const start=performance.now();
const tick=now=>{const elapsed=(now-start)/1000,index=Math.min(frames.length-1,Math.floor(elapsed/per)),local=(elapsed-index*per)/per;draw(ctx,frames[index],index,frames.length,local,topic,format);if(elapsed<duration)requestAnimationFrame(tick);else recorder.stop();};requestAnimationFrame(tick);
});
})();