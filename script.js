document.addEventListener("DOMContentLoaded",()=>{
  const opening=document.getElementById("opening"),site=document.getElementById("site"),openBtn=document.getElementById("openBtn");
  openBtn.addEventListener("click",()=>{opening.style.transition="opacity .8s ease,transform .8s ease";opening.style.opacity="0";opening.style.transform="scale(1.03)";setTimeout(()=>{opening.remove();site.classList.remove("hidden");initSite();window.scrollTo(0,0)},800)});
  function initSite(){createParticles();observeReveals();createStars();startCountdown();initReasons();initLetter();initCursor();initNav()}
  function observeReveals(){if(!("IntersectionObserver" in window)){document.querySelectorAll(".reveal").forEach(e=>e.classList.add("visible"));return}const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll(".reveal").forEach((el,i)=>{el.style.transitionDelay=(Math.min(i%4,3)*65)+"ms";observer.observe(el)})}
  function createParticles(){const wrap=document.getElementById("particles");for(let i=0;i<25;i++){const p=document.createElement("i");p.className="particle";p.style.left=Math.random()*100+"%";p.style.setProperty("--t",(12+Math.random()*18)+"s");p.style.animationDelay=(-Math.random()*20)+"s";wrap.appendChild(p)}}
  function initCursor(){if(matchMedia("(pointer:fine)").matches){const glow=document.getElementById("cursorGlow");glow.style.display="block";window.addEventListener("pointermove",e=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px"})}}
  function initNav(){document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>{document.querySelectorAll(".nav-links a").forEach(x=>x.classList.remove("active"));a.classList.add("active")}))}
  const toast=document.getElementById("toast");function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>toast.classList.remove("show"),5200)}
  function initReasons(){document.querySelectorAll(".reason-card").forEach(card=>card.addEventListener("click",()=>{document.querySelectorAll(".reason-card.active").forEach(x=>x.classList.remove("active"));card.classList.add("active");showToast(card.dataset.title+" — "+card.dataset.message)}))}
  function initLetter(){const modal=document.getElementById("letterModal"),btn=document.getElementById("letterBtn"),close=document.getElementById("closeLetter"),textEl=document.getElementById("letterText");
    const letter=`শুভ জন্মদিন, আমার মিষ্টি Ayami! ❤️

প্রিয় ম্যাডাম,

আজ ২২ ডিসেম্বর—তোমার দিন। তাই আজকের দিনে সবার আগে বলতে চাই, তোমার পৃথিবীটা যেন তোমার হাসির মতোই সুন্দর হয়। তোমার প্রতিটি সকাল শুরু হোক নতুন আনন্দে, আর প্রতিটি রাত শেষ হোক একটুখানি শান্তি নিয়ে।

জানো, তোমাকে নিয়ে লিখতে বসলে কথাগুলো কেমন এলোমেলো হয়ে যায়। কারণ কিছু অনুভূতি আছে, যেগুলো গুছিয়ে বলা যায় না। শুধু এটুকু জানি—তোমার সঙ্গে কথা হলে ভালো লাগে, তোমার হাসি দেখলে মন ভালো হয়ে যায়, আর কখনো কখনো কোনো কারণ ছাড়াই তোমার কথা মনে পড়ে। তুমি হয়তো বুঝতেও পারো না, তোমার ছোট্ট একটা হাসি কারও দিনের কতটা সুন্দর অংশ হয়ে উঠতে পারে।

আর শাড়ির কথা না বললেই নয়! ম্যাডাম, শাড়িতে তোমাকে অসম্ভব সুন্দর লাগে। তোমার সেই সাজ, তার সঙ্গে মিষ্টি হাসি—দুটো মিলিয়ে এমন একটা মায়া তৈরি হয়, যেখান থেকে চোখ সরাতে ইচ্ছে করে না। তোমাকে শাড়িতে দেখলে মনে হয়, সৌন্দর্যকে খুব বেশি কিছু দিয়ে সাজাতে হয় না; তোমার মতো করে থাকলেই যথেষ্ট।

তোমার কাছে আমার ছোট্ট একটা আবদার—সবসময় হাসিমুখে থেকো। মন খারাপ হলে নিজেকে একটু সময় দিও, ক্লান্ত হলে বিশ্রাম নিও, আর কখনো নিজের সৌন্দর্য বা মূল্য নিয়ে সন্দেহ কোরো না। তুমি শুধু দেখতে সুন্দর নও, তোমার নিজের মতো থাকার ভেতরেও একটা আলাদা মায়া আছে। সেই মায়াটা যেন কখনো হারিয়ে না যায়।

তোমার সব স্বপ্ন পূরণ হোক। জীবনে এমন মানুষ আসুক, যারা তোমার হাসির কারণ হবে, তোমার মন খারাপের দিনে পাশে থাকবে, আর তোমাকে ঠিক তোমার মতো করেই মূল্য দেবে। তুমি যতটা ভালোবাসা আর যত্ন পাওয়ার যোগ্য, জীবন তোমাকে তার চেয়েও বেশি দিক।

আর একটা কথা—তোমাকে যে একটু বেশিই ভালো লাগে, সেটা হয়তো আমার কথার ফাঁকে, তোমাকে নিয়ে করা প্রশংসায়, কিংবা এই ছোট্ট ওয়েবসাইটের প্রতিটি খুঁটিনাটিতে ধরা পড়ে গেছে। সব কথা সরাসরি বলা হয়তো সহজ নয়, তাই কিছু অনুভূতি এখানে রেখে দিলাম। কোনো প্রত্যাশা নয়—শুধু চাই, তুমি জানো যে তুমি কারও কাছে ভীষণ বিশেষ।

ভালো থেকো, সুন্দর থেকো, আর হাসতে ভুলো না, ম্যাডাম। তোমার হাসিটা সত্যিই খুব প্রিয়।

শুভ জন্মদিন, Arobi Akter Ayami. তোমার আগামী দিনগুলো হোক স্বপ্নের মতো সুন্দর। ❤️

ইতি,
তোমার মায়ায় একটু বেশিই মুগ্ধ একজন। ♡`;
    let typingTimer;
    function stopTyping(){clearTimeout(typingTimer);textEl.classList.remove("is-typing")}
    function renderLetter(animate){
      stopTyping();
      textEl.replaceChildren();
      const paragraphs=letter.split("\n\n");
      if(!animate){paragraphs.forEach(paragraph=>{const p=document.createElement("p");p.textContent=paragraph;textEl.appendChild(p)});return}
      const segmenter=typeof Intl.Segmenter==="function"?new Intl.Segmenter("bn",{granularity:"grapheme"}):null;
      const characters=paragraphs.map(paragraph=>segmenter?Array.from(segmenter.segment(paragraph),part=>part.segment):Array.from(paragraph));
      let paragraphIndex=0,characterIndex=0,currentParagraph=document.createElement("p");
      textEl.classList.add("is-typing");
      textEl.appendChild(currentParagraph);
      function typeNext(){
        const character=characters[paragraphIndex][characterIndex];
        if(character===undefined){
          paragraphIndex++;
          if(paragraphIndex===paragraphs.length){textEl.classList.remove("is-typing");return}
          currentParagraph=document.createElement("p");
          textEl.appendChild(currentParagraph);
          characterIndex=0;
          typingTimer=setTimeout(typeNext,220);
          return;
        }
        currentParagraph.textContent+=character;
        characterIndex++;
        typingTimer=setTimeout(typeNext,16);
      }
      typeNext();
    }
    function closeModal(){stopTyping();modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow=""}
    btn.addEventListener("click",()=>{modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";renderLetter(!matchMedia("(prefers-reduced-motion: reduce)").matches)});close.addEventListener("click",closeModal);modal.querySelector(".modal-backdrop").addEventListener("click",closeModal);document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()})}
  function createStars(){const sky=document.getElementById("sky"),wishes=["ম্যাডাম, তোমার হাসিটা আমার ভীষণ প্রিয়—এমন করেই সারাজীবন হেসো। ❤️","শাড়িতে তোমাকে দেখলে মনে হয়, মুগ্ধ হওয়ারও একটা সুন্দর কারণ আছে। 🌹","তোমার দিকে তাকালে কখনো কখনো সময়টা একটু থেমে যাক মনে হয়। ♡","তোমার মন খারাপের দিনগুলোও যেন খুব তাড়াতাড়ি হাসিতে ভরে যায়। 🌷","তোমার জীবনে এমন ভালোবাসা আসুক, যেখানে তুমি প্রতিদিন নিজেকে বিশেষ মনে করবে। ❤️","তুমি জানো না, তোমার ছোট্ট একটা হাসি কতটা সুন্দর অনুভূতি এনে দেয়। ✨","কোনো কারণ ছাড়াই তোমার কথা মনে পড়ে—এটাও কি একধরনের মুগ্ধতা নয়? 💫","তোমার শাড়ির আঁচল আর সেই চেনা হাসি—দুটোই ভীষণ মায়াবী। ♡"];
    for(let i=0;i<85;i++){const s=document.createElement("button");s.type="button";s.className="star"+(Math.random()>.88?" big":"");s.setAttribute("aria-label","একটি শুভকামনা দেখুন");s.style.left=(Math.random()*98+1)+"%";s.style.top=(Math.random()*90+2)+"%";s.style.setProperty("--d",(1.2+Math.random()*3.5)+"s");s.style.animationDelay=(-Math.random()*3)+"s";s.addEventListener("click",()=>{document.getElementById("wishBox").textContent=wishes[Math.floor(Math.random()*wishes.length)];s.style.boxShadow="0 0 25px 7px rgba(255,180,210,.9)";setTimeout(()=>s.style.boxShadow="",800)});sky.appendChild(s)}}
  function startCountdown(){function update(){const now=new Date();let target=new Date(now.getFullYear(),11,22,0,0,0);if(now>=new Date(now.getFullYear(),11,23,0,0,0))target=new Date(now.getFullYear()+1,11,22,0,0,0);const isBirthday=now.getMonth()===11&&now.getDate()===22;const diff=isBirthday?0:target-now;const day=Math.floor(diff/86400000),hour=Math.floor(diff/3600000)%24,min=Math.floor(diff/60000)%60,sec=Math.floor(diff/1000)%60;document.getElementById("days").textContent=String(day).padStart(2,"0");document.getElementById("hours").textContent=String(hour).padStart(2,"0");document.getElementById("minutes").textContent=String(min).padStart(2,"0");document.getElementById("seconds").textContent=String(sec).padStart(2,"0");document.getElementById("countdownTitle").textContent=isBirthday?"আজ তোমার বিশেষ দিন ❤️":"তোমার পরের জন্মদিন আসতে বাকি"}update();setInterval(update,1000)}
  const musicBtn=document.getElementById("musicBtn");let audio=null,playing=false;musicBtn.addEventListener("click",()=>{if(!audio)audio=new Audio("assets/music.mp3");if(!playing){audio.play().then(()=>{playing=true;musicBtn.textContent="Ⅱ"}).catch(()=>showToast("গান চালাতে assets/music.mp3 ফাইলে একটি MP3 গান যোগ করো।"))}else{audio.pause();playing=false;musicBtn.textContent="♪"}});
});