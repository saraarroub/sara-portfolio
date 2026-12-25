"use strict";
const projects = [
  {
    id:"podcast", category:"ai", kind:"podcast", title:"AI Futures Podcast",
    label:"GENERATIVE AI / MULTIMODAL", tags:["Mistral","Bark","SDXL","SadTalker","Whisper"],
    description:"A multimodal pipeline that turns generated dialogue into a subtitled, lip-synced video podcast.",
    detail:"The pipeline combines LLM dialogue generation, synthetic voices, character portraits, audio-driven facial animation and subtitle alignment. MoviePy assembles the segments into a final video.",
    images:["podcast-adam","podcast-yahya","podcast-sara"],
    alts:["Adam, virtual podcast host","Yahya, virtual guest","Sara, virtual guest"],
    link:"https://github.com/saraarroub/ai_podcast"
  },
  {
    id:"sentiment", category:"ai", kind:"sentiment", title:"YouTube Sentiment Analysis",
    label:"DEEP LEARNING / NLP", tags:["Python","BERT","LSTM","CNN","Streamlit"],
    description:"An interactive dashboard for comparing sentiment models and analyzing YouTube comments.",
    detail:"The app compares saved test metrics and runs live text or YouTube-comment predictions. It displays positive, neutral and negative distributions for each selected model. BERT achieved 74.83% test accuracy on the project’s automatically labeled dataset.",
    images:["sentiment-models","sentiment-breakdown","sentiment-test","sentiment-predictions"],
    alts:["Model test accuracy dashboard","Sentiment distribution chart","YouTube sentiment testing form","Comment predictions and confidence scores"],
    link:"https://github.com/saraarroub/Youtube_Sentiment_Analysis"
  },
  {
    id:"news", category:"ai", kind:"single", title:"Fake / Real News Detection",
    label:"MACHINE LEARNING / BIG DATA", tags:["PySpark","TF-IDF","Doc2Vec","Random Forest"],
    description:"A comparative text-classification study on the ISOT dataset with feature selection and source-cue analysis.",
    detail:"The notebook evaluates Passive Aggressive and Random Forest classifiers with TF-IDF and Doc2Vec. Passive Aggressive with all TF-IDF features reached 98.68% test accuracy on ISOT. Source differences can affect this result and limit generalization.",
    images:["news-f1","news-matrices","news-distribution"],
    alts:["F1 comparison across models","Confusion matrices for the classifiers","ISOT class distribution"],
    link:"https://github.com/saraarroub/Fake_Real_News_Detection"
  },
  {
    id:"grading", category:"web", kind:"dashboard", title:"Academic Grading Platform",
    label:"DATABASE / WEB APPLICATION", tags:["Python","Streamlit","Oracle Database","SQL","PL/SQL","Pandas","Plotly"],
    description:"A role-based platform for managing grades and tracking academic performance through interactive dashboards.",
    detail:"Students can review grades and performance, teachers can manage course grades, and administrators can oversee records, analytics and the audit trail. The application uses Oracle Database with SQL and PL/SQL.",
    images:["grading-student","grading-teacher","grading-overview","grading-analytics","grading-audit","grading-login"],
    alts:["Student dashboard","Teacher dashboard","Administrator system overview","Grade analytics and reports","Grade change audit trail","Role selection and login"],
    link:"https://github.com/saraarroub/Grading_Platform"
  },
  {
    id:"ugc", category:"web", kind:"web", title:"UGC Agency Website",
    label:"WEB DEVELOPMENT", tags:["PHP","MySQL","HTML","CSS","JavaScript"],
    description:"A responsive French-language agency website with a video gallery, case studies and a contact workflow.",
    detail:"Built during a web development internship at 2Perfect. The site presents agency services and content examples, with a contact form connected to the backend.",
    images:["ugc-gallery","ugc-services","ugc-stats","ugc-testimonials","ugc-contact"],
    alts:["UGC video gallery","UGC services","Agency statistics","Client testimonials","UGC contact form"],
    link:"https://github.com/saraarroub/UGC_Website"
  },
  {
    id:"travel", category:"web", kind:"web", title:"WanderLust",
    label:"FULL-STACK WEB APPLICATION", tags:["PHP","MySQL","HTML","CSS","JavaScript"],
    description:"A travel agency platform for exploring Moroccan circuits, activities and bookings.",
    detail:"WanderLust presents destinations and outdoor activities with booking forms, account registration, login and contact pages. The PHP and MySQL application organizes the travel experience around circuits and activities.",
    images:["travel-home","travel-circuits","travel-activity","travel-booking","travel-login","travel-contact","travel-footer"],
    alts:["WanderLust travel homepage","Moroccan travel circuit cards","Activity gallery","Booking form","Login page","Contact form","Contact section and footer"],
    link:"https://github.com/saraarroub/Travel_agency_WanderLust"
  }
];
const grid = document.querySelector("#project-grid");
const dialog = document.querySelector("#project-dialog");
const dialogBody = document.querySelector("#dialog-body");
let lastTrigger = null;
function asset(name){return "assets/" + name + ".webp";}
function tags(items){return '<div class="tags">' + items.map(t=>'<span class="tag">'+t+'</span>').join("") + '</div>';}
function renderProjects(filter){
  const visible = projects.filter(p=>filter==="all" || p.category===filter);
  grid.innerHTML = visible.map(p=>{
    const visualImages = (p.kind==="podcast" ? p.images : p.images.slice(0,1)).map((name,i)=>
      '<img loading="lazy" src="'+asset(name)+'" alt="'+p.alts[i]+'">').join("");
    return '<article class="project-card '+(p.id==="podcast"?"featured":"")+'">'+
      '<div class="project-visual '+p.kind+'">'+visualImages+'</div>'+
      '<div class="project-info"><span class="project-kicker">'+p.label+'</span>'+
      '<h3>'+p.title+'</h3><p>'+p.description+'</p>'+tags(p.tags)+
      '<div class="card-actions"><button class="detail-button" data-project="'+p.id+'">View project <span aria-hidden="true">↗</span></button>'+
      '<a class="github-link" href="'+p.link+'" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div></article>';
  }).join("");
}
document.querySelectorAll(".filter").forEach(button=>{
  button.addEventListener("click",()=>{
    document.querySelectorAll(".filter").forEach(b=>{
      b.classList.toggle("active",b===button);
      b.setAttribute("aria-pressed",String(b===button));
    });
    renderProjects(button.dataset.filter);
  });
});
grid.addEventListener("click",event=>{
  const button=event.target.closest("[data-project]");
  if(!button)return;
  const p=projects.find(item=>item.id===button.dataset.project);
  if(!p)return;
  lastTrigger=button;
  const gallery=p.images.map((name,i)=>'<figure><a href="'+asset(name)+'" target="_blank" rel="noopener"><img loading="lazy" src="'+asset(name)+'" alt="'+p.alts[i]+'"></a><figcaption>'+p.alts[i]+'</figcaption></figure>').join("");
  dialogBody.innerHTML='<div class="eyebrow"><span class="line"></span>'+p.label+'</div>'+
    '<h2 id="dialog-title">'+p.title+'</h2><p>'+p.detail+'</p>'+tags(p.tags)+
    '<div class="gallery '+(p.kind==='web'||p.kind==='sentiment'||p.kind==='dashboard'?'gallery-wide':'')+'">'+gallery+'</div>'+
    '<a class="button primary" href="'+p.link+'" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>';
  dialog.showModal();
});
document.querySelector(".dialog-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
dialog.addEventListener("close",()=>{if(lastTrigger && lastTrigger.isConnected)lastTrigger.focus();});
const menu=document.querySelector(".menu-toggle");
const nav=document.querySelector("#navigation");
function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}
menu.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menu.setAttribute("aria-expanded",String(open));
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
document.querySelector("#year").textContent=new Date().getFullYear();
renderProjects("all");
