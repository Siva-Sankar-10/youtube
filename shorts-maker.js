(() => {
  const $ = (id) => document.getElementById(id);
  const studio = $("shortsStudio");
  if (!studio) return;
  let videoUrl = "";
  let scenes = [];
  $("openShorts").addEventListener("click", () => { studio.hidden = false; $("shortsStudio").scrollIntoView({behavior:"smooth"}); });
  $("closeShorts").addEventListener("click", () => { studio.hidden = true; document.querySelector(".workspace").scrollIntoView({behavior:"smooth"}); });
  const clean = s => (s || "").trim().replace(/\s+/g," ");
  const escapeTopic = s => clean(s).replace(/[.!?]+$/,"");
  function makeScript(topic, type, style, details, seconds) {
    const t = escapeTopic(topic);
    const extra = clean(details);
    const opener = style.includes("Funny") ? "Okay, quick question:" :
      style.includes("Calm") ? "Take a moment to think about this:" :
      style.includes("Story") ? "Imagine this:" :
      style.includes("Inspirational") ? "Here's a reminder worth keeping:" :
      "Stop scrolling—here's something worth knowing:";
    const typeLine = type.includes("Christian") ? "Let's look at this with care and keep the meaning true to the passage." :
      type.includes("News") ? "Let's separate what is confirmed from what still needs checking." :
      type.includes("Facts") || type.includes("Science") || type.includes("History") ? "The interesting part is not just the claim, but the context behind it." :
      type.includes("Comedy") ? "And yes, this gets more interesting than expected." :
      "Let's break it down simply, with a practical takeaway.";
    const detailsLine = extra ? "Keep this in mind: " + extra + "." : "Start with the basic idea, then look at one useful example.";
    const secondsLine = seconds <= 30 ? "Keep each sentence short and move quickly." : "Give each point a little breathing room so viewers can follow along.";
    const lines = [
      opener + " " + t + ".",
      typeLine,
      detailsLine,
      "Here's the key idea: understand the main point before jumping to conclusions.",
      "Try this: take one small action today, or look up a reliable source to learn more.",
      secondsLine,
      "If this helped, save this Short and follow for more."
    ];
    return lines.join("\n\n");
  }
  function splitScenes(script) {
    const parts = script.split(/\n\s*\n/).map(clean).filter(Boolean);
    return parts.length ? parts : [clean(script)];
  }
  $("generateShort").addEventListener("click", () => {
    const topic = clean($("shortTopic").value);
    if (!topic) { $("shortStatus").textContent = "Please enter a topic first."; $("shortTopic").focus(); return; }
    const seconds = Number($("shortDuration").value);
    const type = $("shortType").value;
    const style = $("shortStyle").value;
    const details = $("shortDetails").value;
    const language = $("shortLanguage").value;
    let script = makeScript(topic,type,style,details,seconds);
    if (language !== "English" && language !== "Use simple English") {
      script += "\n\nLANGUAGE NOTE: Translate and adapt this draft into " + language + " before publishing. Check names, quotations and factual claims.";
    }
    $("shortScript").value = script;
    scenes = splitScenes(script);
    $("speakShort").disabled = false;
    $("renderShort").disabled = false;
    $("shortStatus").textContent = "Draft created in " + scenes.length + " scenes. Edit it before rendering. This is a template-based draft, not AI-generated research.";
    $("shortVideo").hidden = true;
    $("downloadShort").hidden = true;
  });
  $("shortScript").addEventListener("input", () => {
    scenes = splitScenes($("shortScript").value);
    $("speakShort").disabled = !clean($("shortScript").value);
    $("renderShort").disabled = !clean($("shortScript").value);
  });
  $("speakShort").addEventListener("click", () => {
    if (!("speechSynthesis" in window)) { $("shortStatus").textContent = "Speech preview is not supported in this browser."; return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance($("shortScript").value);
    utterance.rate = 1;
    const lang = $("shortLanguage").value;
    utterance.lang = lang === "Tamil" ? "ta-IN" : lang === "Telugu" ? "te-IN" : lang === "Hindi" ? "hi-IN" : "en-IN";
    window.speechSynthesis.speak(utterance);
    $("shortStatus").textContent = "Playing a preview using an installed browser voice. This audio is not included in the exported file.";
  });
  function wrapText(ctx, text, maxWidth) {
    const words = text.split(/\s+/); const lines=[]; let line="";
    for (const word of words) {
      const test = line ? line + " " + word : word;
      if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line=word; } else line=test;
    }
    if (line) lines.push(line);
    return lines;
  }
  function drawFrame(ctx, scene, index, total, progress, topic) {
    const w=720,h=1280;
    const hue=(index*47+progress*18)%360;
    const grad=ctx.createLinearGradient(0,0,w,h);
    grad.addColorStop(0, "hsl("+hue+", 48%, 16%)");
    grad.addColorStop(1, "hsl("+(hue+55)+", 55%, 8%)");
    ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
    ctx.fillStyle="rgba(255,255,255,.045)";
    for(let i=0;i<8;i++){ctx.beginPath();ctx.arc((i*137+progress*40)%800,(i*191+progress*25)%1400,55+i*9,0,Math.PI*2);ctx.fill();}
    ctx.fillStyle="#ff7a87";ctx.font="700 23px Arial";ctx.textAlign="center";ctx.fillText("YOUTUBE SHORTS",w/2,115);
    ctx.fillStyle="rgba(255,255,255,.65)";ctx.font="600 17px Arial";ctx.fillText(topic.slice(0,54),w/2,160);
    ctx.fillStyle="#fff";ctx.font="700 48px Arial";
    const lines=wrapText(ctx,scene,590);const lineHeight=65;let y=(h-lines.length*lineHeight)/2;
    lines.forEach(line=>{ctx.fillText(line,w/2,y);y+=lineHeight;});
    ctx.fillStyle="rgba(255,255,255,.22)";ctx.fillRect(50,1180,620,8);
    ctx.fillStyle="#ff6b7b";ctx.fillRect(50,1180,620*Math.min(1,progress/total),8);
    ctx.fillStyle="rgba(255,255,255,.7)";ctx.font="600 17px Arial";ctx.fillText((index+1)+" / "+total,w/2,1230);
  }
  $("renderShort").addEventListener("click", async () => {
    const text=$("shortScript").value.trim();
    if (!text) return;
    const canvas=document.createElement("canvas");canvas.width=720;canvas.height=1280;
    const ctx=canvas.getContext("2d");
    const stream=canvas.captureStream(30);
    const mime=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(t=>MediaRecorder.isTypeSupported(t)) || "";
    let recorder;
    try { recorder = new MediaRecorder(stream,mime?{mimeType:mime}:undefined); }
    catch(e){ $("renderStatus").textContent="Video recording is not supported in this browser."; return; }
    const chunks=[];
    recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    recorder.onstop=()=>{
      const blob=new Blob(chunks,{type:recorder.mimeType||"video/webm"});
      if(videoUrl)URL.revokeObjectURL(videoUrl);
      videoUrl=URL.createObjectURL(blob);
      const video=$("shortVideo");video.src=videoUrl;video.hidden=false;
      const link=$("downloadShort");link.href=videoUrl;link.download="youtube-short.webm";link.hidden=false;
      $("renderStatus").textContent="Video ready · "+Math.round(blob.size/1024)+" KB · WebM 720×1280";
      stream.getTracks().forEach(track=>track.stop());
    };
    const frames=splitScenes(text);
    const total=Number($("shortDuration").value);
    const perScene=total/frames.length;
    const topic=clean($("shortTopic").value)||"Your Short";
    $("renderShort").disabled=true;$("renderStatus").textContent="Rendering… keep this tab open.";
    recorder.start();
    const start=performance.now();
    const render=now=>{
      const elapsed=(now-start)/1000;
      const index=Math.min(frames.length-1,Math.floor(elapsed/perScene));
      drawFrame(ctx,frames[index],index,frames.length,elapsed,total,topic);
      if(elapsed<total){requestAnimationFrame(render);}else{recorder.stop();$("renderShort").disabled=false;}
    };
    requestAnimationFrame(render);
  });
})();