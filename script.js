const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const toast = (message) => { const el=$("#toast"); el.textContent=message; el.classList.add("show"); clearTimeout(window.toastTimer); window.toastTimer=setTimeout(()=>el.classList.remove("show"),2300); };
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$$("nav a").forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("open")));

let activeFilter="All";
function filterFilms(){
  const term=$("#filmSearch").value.trim().toLowerCase();
  let visible=0;
  $$(".film-card").forEach(card=>{
    const matchesType=activeFilter==="All"||card.dataset.type===activeFilter;
    const matchesText=card.textContent.toLowerCase().includes(term);
    card.hidden=!(matchesType&&matchesText); if(!card.hidden) visible++;
  });
  $("#emptyState").hidden=visible!==0;
}
$$(".filter-tabs button").forEach(btn=>btn.addEventListener("click",()=>{
  $$(".filter-tabs button").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active"); activeFilter=btn.dataset.filter; filterFilms();
}));
$("#filmSearch").addEventListener("input",filterFilms);

async function copyText(text){
  try{await navigator.clipboard.writeText(text);toast("Copied to clipboard!");}
  catch(e){toast("Copy is not available in this browser.");}
}
$("#copyHandle").addEventListener("click",()=>copyText("@marathi_hit_12"));
$$(".copy-caption").forEach(btn=>btn.addEventListener("click",()=>copyText(btn.dataset.caption)));
$$(".like-button").forEach(btn=>btn.addEventListener("click",()=>{
  const liked=btn.classList.toggle("liked");
  const count=btn.querySelector("span"); count.textContent=Number(count.textContent)+(liked?1:-1);
  btn.firstChild.textContent=liked?"♥ ":"♡ ";
}));

function addTributeCard(data){
  const card=document.createElement("article"); card.className="tribute-card";
  const initial=(data.name.trim().replace(/^@/,"")[0]||"F").toUpperCase();
  const top=document.createElement("div"); top.className="tribute-top";
  const avatar=document.createElement("span"); avatar.className="avatar"; avatar.textContent=initial;
  const identity=document.createElement("div"); const name=document.createElement("b"); name.textContent=data.name;
  const city=document.createElement("small"); city.textContent=data.city||"Fan tribute";
  identity.append(name,city);
  const role=document.createElement("label"); role.textContent=data.role;
  top.append(avatar,identity,role);
  const message=document.createElement("p"); message.textContent="“"+data.message+"”";
  const like=document.createElement("button"); like.className="like-button"; like.innerHTML='♡ <span>0</span> Likes';
  like.addEventListener("click",()=>{const liked=like.classList.toggle("liked");const n=like.querySelector("span");n.textContent=Number(n.textContent)+(liked?1:-1);like.firstChild.textContent=liked?"♥ ":"♡ ";});
  card.append(top,message,like); $("#tributeItems").prepend(card);
}
let saved=[];
try{saved=JSON.parse(localStorage.getItem("prajuVerseTributes")||"[]");}catch(e){saved=[];}
saved.forEach(addTributeCard);
function updateCount(){ $("#tributeCount").textContent=`SHOWING ${$("#tributeItems").children.length} FAN TRIBUTES`; }
updateCount();
$("#tributeForm").addEventListener("submit",e=>{
  e.preventDefault();
  const data={name:$("#fanName").value.trim(),city:$("#fanCity").value.trim(),role:$("#fanRole").value,message:$("#fanMessage").value.trim()};
  if(!data.name||!data.message)return;
  saved.push(data); try{localStorage.setItem("prajuVerseTributes",JSON.stringify(saved));}catch(err){}
  addTributeCard(data); updateCount(); e.target.reset(); toast("Your tribute was added to this browser preview.");
});
// Daily quiz: one question per calendar day (visitor's local date).
const quizBank = [
 {q:"Which classical dance form is closely associated with Prajakta Mali's training?",o:["Bharatanatyam","Kathakali","Odissi","Kuchipudi"],a:0},
 {q:"What is the title of Prajakta Mali's Marathi poetry collection?",o:["ManPakharu","Prajakta Prabha","Rangrekha","Swaranjali"],a:1},
 {q:"In which Marathi film did Prajakta Mali play the title role and also serve as producer?",o:["Hampi","Pandu","Phullwanti","Y"],a:2},
 {q:"Which television comedy show is she widely known for hosting?",o:["Chala Hawa Yeu Dya","Maharashtrachi Hasyajatra"," चला हवा येऊ द्या","Comedy Express"],a:1},
 {q:"Which film features her role as Girija?",o:["Hampi","Chandramukhi","Pawankhind","Kho-Kho"],a:0},
 {q:"Which profession is also part of her public creative work?",o:["Poet","Cricketer","Chef","Architect"],a:0},
 {q:"Which Marathi film includes the celebrated 'Sawaal Jawaab' dance sequence?",o:["Phullwanti","Chandramukhi","Pandu","Hampi"],a:1}
];
const dayNumber=Math.floor(Date.now()/86400000);
const todayQuiz=quizBank[((dayNumber%quizBank.length)+quizBank.length)%quizBank.length];
const qDate=new Date();
if($("#quizDate")){
  $("#quizDate").textContent="DAILY QUIZ • "+qDate.toLocaleDateString(undefined,{day:"numeric",month:"long",year:"numeric"}).toUpperCase();
  $("#quizQuestion").textContent=todayQuiz.q;
  todayQuiz.o.forEach((option,i)=>{const label=document.createElement("label");const radio=document.createElement("input");radio.type="radio";radio.name="dailyQuizAnswer";radio.value=String(i);const span=document.createElement("span");span.textContent=option;label.append(radio,span);$("#quizOptions").append(label);});
  $("#quizSubmit").addEventListener("click",()=>{const selected=$("input[name='dailyQuizAnswer']:checked");if(!selected){$("#quizFeedback").textContent="Please select an answer first.";return;}$("#quizFeedback").textContent=Number(selected.value)===todayQuiz.a?"Correct! Great fan knowledge. ✨":"Not quite—try again tomorrow!";});
}

// Demo poll only stores a choice on this device; it is not a public vote tally.
if($("#awardPoll")) $("#awardPoll").addEventListener("submit",e=>{e.preventDefault();const choice=$("input[name='awardChoice']:checked");if(!choice){$("#pollNote").textContent="Please choose one option first.";return;}localStorage.setItem("prajuVerseAwardPoll",choice.value);$("#pollNote").textContent="Your local preview choice is saved: "+choice.value+". For a shared public poll, connect a Google Form.";});
