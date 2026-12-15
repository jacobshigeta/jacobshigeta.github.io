const main = document.querySelector("main");
const scene = '<div class="scene"><img src="island.svg" alt="A palm tree and a red crab on a sandy island"></div>';
const course = "Applied Computing Industry Seminar";
const groups = [
  {id:"talks", label:"Reflections",course:"601", items:notes.filter(n=>!n.title.startsWith("Workshop"))},
  {id:"workshops", label:"Workshops",course:"601", items:notes.filter(n=>n.title.startsWith("Workshop"))}
];
const assignmentGroup={id:"assignments",label:"Assignments",course:"603",items:assignments};
const allGroups=[...groups,assignmentGroup,{id:"workshops-603",label:"Workshops",course:"603",items:workshops603}];
const home = () => `<section class="hero"><div>
<div class="welcome">
<div class="greeting"><img class="captain" src="captain.svg" alt="The captain">
<svg viewBox="0 0 58 80" aria-hidden="true">
 <g stroke="#103e49" stroke-width="3" stroke-linejoin="round">
 <path fill="#ce7849" d="M20 55Q9 49 5 31Q4 23 11 27L17 34 11 12Q11 4 18 8L24 24 23 5Q27 0 31 6L32 23 37 9Q44 5 45 14L41 28 48 21Q56 20 53 29L46 46 39 55Z"/>
 <path fill="#fff9df" d="M16 52L44 50 49 74Q30 82 12 75Z"/>
 <path d="M16 59L45 57" stroke="#188d90" stroke-width="5"/>
 </g></svg></div>
<p>Ahoy! Welcome to Jacob Shigeta's Course Map. Come along for the ride and see how close he is to the treasure.</p>
</div>
<h1>Charting<br>My Course</h1>

<a class="button" href="#map">To the course map →</a>
</div>${scene}</section>`;

// Each leg ends at the next island. The final leg leads to the X.
const islands = [
  [28,76,"ICS 601"], [53,79,"ICS 603"], [77,73,"ICS 604"],
  [84,46,"ICS 605"], [63,48], [39,44], [14,49],
  [24,19], [48,15], [72,22]
];
const start="M8 71";
const legs=[
  "Q16 63 28 76","Q36 85 45 80","Q63 73 77 73",
  "Q97 73 84 46","Q77 38 63 48","Q51 55 39 44","Q27 34 14 49",
  "Q3 29 24 19","Q35 10 48 15","Q60 23 72 22","Q82 22 90 14"
];
const completed=2;
function mapView(){
  const stops=islands.map(([x,y,name],i)=>{
    const label=name||String(i+1);
    const code=name?.slice(4);
    const tag=courses[code]?"a":"span";
    const attrs=courses[code]?`href="#${code}" aria-label="${name} · ${courses[code]}, completed"`:
      `aria-label="Island ${i+1}, ${name||'future course'}, upcoming" role="img"`;
    return `<${tag} class="stop ${i>=completed?'future':'completed'}" style="left:${x}%;top:${y}%" ${attrs}>
      <img src="island.svg" alt=""><b>${label}</b></${tag}>`;
  }).join("");
  return `<section class="chart">
  <small>Fall 2026 · University of Hawaiʻi at Mānoa</small>
  <h1>Course map</h1>
  <div class="guide"><img class="captain" src="captain.svg" alt="Captain"><p id="hint" aria-live="polite">Aloha! Visit ICS 601 for reflections or ICS 603 for Pokémon Card Finder.</p></div>
  <div class="ocean">
  <svg class="route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke-linecap="round">
    <path d="${start+legs.join("")}" stroke="#175a62" stroke-width="3" stroke-dasharray="2 9" vector-effect="non-scaling-stroke"/>
    <path id="sailed" d="${start+legs.slice(0,completed).join("")}" stroke="#a33f21" stroke-width="3" stroke-dasharray="2 9" vector-effect="non-scaling-stroke"/>
  </svg>
  ${["rose","dolphin","seal","turtle","ship"].map(name=>
    `<svg class="art ${name}" aria-hidden="true"><use href="#${name}"/></svg>`).join("")}
  ${stops}<span class="treasure" aria-label="Journey’s end" role="img">X</span>
  <button class="motion" type="button">Pause motion</button>
  </div></section>`;
}
const courses={"601":course,"603":"Applied Computing Fundamentals"};
function project(){
  return `<article class="journal forward">
  <div class="bookmarks"><a href="#603">← ICS 603 island</a></div>
  <small>ICS 603 · Final Project</small>
  <h1>Pokémon Card Finder</h1>
  <p>Looking for a particular printing of a Pokémon card? Describe the card or upload a photo. With a photo, you can correct the suggested name and card type before searching the catalog.</p>
  <a class="button" href="https://ics603-final-project-305727557186.us-central1.run.app" target="_blank" rel="noopener noreferrer">Open Card Finder ↗</a>
  <h2>Try it out</h2>
  <p>Search for Pikachu, then pick a printing you’d like to collect. Save it to Chase Cards to revisit it in the same browser and see its recorded price history.</p>
  </article>`;
}
function island(code){
  const is603=code==="603";
  return `<section class="hero"><div><small>ICS ${code} · Fall 2026</small>
  <h1 style="font-size:clamp(2rem,4vw,3.5rem)">${courses[code]}</h1>
  <p>Choose a coconut to explore my work.</p>
  <a class="wood" href="#map">← Course map</a></div>
  <div class="beach"><div class="scene">
  <img src="island.svg" alt="A coconut palm on a sandy island">
  <svg class="stems" viewBox="0 0 500 400" aria-hidden="true">
    <path d="M220 113Q145 96 103 153M220 113Q303 95 377 153M220 113L241 172"/>
  </svg>
  <div class="harvest">
  ${is603?`<a class="nut assignments" href="#assignments"><span>Assignments</span></a>
  <a class="nut" href="#workshops-603"><span>Workshops</span></a>
  <a class="nut final" href="#card-finder"><span>Final Project</span></a>`: `
  ${groups.map(g=>`<a class="nut" href="#${g.id}"><span>${g.label}</span></a>`).join("")}
  <a class="nut final" href="ICS601-Reflections-and-Workshops/ICS601 Final Scribe.pdf" target="_blank" rel="noopener"><span>Final Scribe<em>PDF ↗</em></span></a>`}</div>
  </div>

    <button class="bottle" aria-haspopup="dialog" aria-controls="message">
      <img src="bottle.svg" alt="">Message in a bottle
    </button>
  </div>
  <dialog id="message" aria-labelledby="message-title">
    <small>ICS ${code} · Fall 2026</small>
    <h2 id="message-title">Message in a bottle</h2>
    <h3>Course Description</h3>
    <p>${bottleMessages[code].description}</p>
    <h3>${is603?"My Key Takeaways":"Key Takeaways"}</h3>
    <ul>${bottleMessages[code].takeaways.map(item=>`<li>${item}</li>`).join("")}</ul>
    <form method="dialog"><button class="button" autofocus>Back to the island</button></form>
  </dialog></section>`;
}
function reader(group){
  return `<article><a href="#${group.course}">← ICS ${group.course} island</a>
  <h1>${group.label}</h1>
  ${group.items.map(n=>`<a class="entry" href="#${n.id}">${n.date?n.date.slice(5).replace("-","/"):n.title.split(" — ")[0]} · ${n.title.split(" — ").pop()}</a>`).join("")}
  </article>`;
}
const workshopImages={
  s05:["Front desk demo showing visitor and host lookups and arrival instructions."],
  s10:[
    "Local router showing two turns processed locally and two sent to the gateway.",
    "Agent response explaining how fetch_delays retries a failed network request.",
    "Routing configuration with a load_stops question in the explain examples.",
    "Router dashboard classifying a missing-file question as off_topic."
  ]
};
function gallery(note){
  const viewer=`<dialog class="viewer" aria-label="Enlarged screenshot">
      <form method="dialog"><button autofocus>Close ×</button></form>
      <img alt="">
    </dialog>`;
  if(note.content) return `<section class="workshop">${note.content}</section>`+viewer;
  const descriptions=note.image?[note.alt]:workshopImages[note.id];
  if(!descriptions) return "";
  const folder=note.image
    ?`ICS603-Assignments-and-Workshops/Assignments/${note.title.split(" — ")[0]}`
    :`ICS601-Reflections-and-Workshops/${note.id} ${note.date} workshop files`;
  const sketch=note.sketch?`<p><a href="${folder}/${note.sketch}" target="_blank" rel="noopener">Open the original chatbot sketch (PDF) ↗</a></p>`:"";
  return sketch+descriptions.map((alt,i)=>`    <button type="button" class="photo" aria-haspopup="dialog" aria-label="Enlarge screenshot ${i+1}. ${alt}">
      <img src="${folder}/${note.image||`image${i?"-"+(i+1):""}.png`}" alt="${alt}">
    </button>`).join("")+viewer;
}
function readNote(n){
  const group=allGroups.find(g=>g.items.includes(n));
  const [speaker,title]=n.title.split(" — ");

  const index=group.items.indexOf(n);
  const previous=group.items[index-1];
  const next=group.items[index+1];
  const turnLinks=`<div class="turns">
    ${previous?`<a rel="prev" href="#${previous.id}">← Previous</a>`:"<span></span>"}
    <span>Page ${index+1} of ${group.items.length}</span>
    ${next?`<a rel="next" href="#${next.id}">Next →</a>`:`<a href="#${group.id}">Contents</a>`}
  </div>`;
  const oldIndex=Number(main.querySelector(".journal")?.dataset.page);
  return `<article class="journal ${oldIndex>index?"backward":"forward"}" data-page="${index}">
  <div class="bookmarks"><a href="#${group.id}">← ${group.label}</a><a href="#${group.course}">ICS ${group.course} island</a></div>
  ${turnLinks}
  <h1>${title}</h1><strong>${speaker} · ${n.date||"ICS 603"}</strong>
  ${n.image&&n.body?"<h2>Reflection</h2>":""}
  ${n.image?"":gallery(n)}
  ${n.body.split(/\r?\n+/).filter(Boolean).map(line=>{
    const p=document.createElement("p");
    p.textContent=line.replace(/^\*|\*$/g,"");
    return p.outerHTML;
  }).join("")}
  ${n.image?gallery(n):""}
  ${turnLinks}</article>`;
}
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
let stoppedByUser=reduced.matches;
function render(){
  const id=location.hash.slice(1);
  const group=allGroups.find(g=>g.id===id);
  const note=allGroups.flatMap(g=>g.items).find(n=>n.id===id);
  main.innerHTML=note?readNote(note):group?reader(group):id==="card-finder"?project():Object.hasOwn(courses,id)?island(id):id==="map"?mapView():home();
  const landscape=main.querySelector(".scene > img");
  if(landscape){
    const toggle=document.createElement("button");
    toggle.className="motion";
    landscape.closest(".hero").append(toggle);
    function updateScene(){
      landscape.src=stoppedByUser?"island.svg#still":"island.svg#live";
      main.classList.toggle("quiet",stoppedByUser);
      toggle.textContent=stoppedByUser?"Play motion":"Pause motion";
    }
    toggle.onclick=()=>{stoppedByUser=!stoppedByUser;updateScene()};
    updateScene();
  }
  const viewer=main.querySelector(".viewer");
  if(viewer){
    for(const button of main.querySelectorAll(".photo")){
      button.onclick=()=>{
        viewer.querySelector("img").replaceWith(button.querySelector("img").cloneNode());
        viewer.showModal();
      };
    }
  }
  const bottle=main.querySelector(".bottle");
  if(bottle) bottle.onclick=()=>document.querySelector("#message").showModal();
  const heading=main.querySelector("h1").innerText.replaceAll("\n"," ");
  document.title=heading==="Charting My Course"?heading:heading+" · Charting My Course";
  const ocean=main.querySelector(".ocean");
  if(ocean){
    const hint=document.querySelector("#hint");
    const welcome=hint.textContent;
    const update=()=>{hint.textContent=ocean.querySelector("a:hover, a:focus")?.getAttribute("aria-label")||welcome};
    for(const marker of ocean.querySelectorAll("a")) for(const event of ["mouseenter","mouseleave","focus","blur"]) marker.addEventListener(event,update);

    const path=ocean.querySelector("#sailed");
    const length=path.getTotalLength();
    const frames=Array.from({length:81},(_,i)=>{
      const point=path.getPointAtLength(length*i/80);
      return {left:point.x+"%",top:point.y+"%"};
    });
    const sailing=ocean.querySelector(".ship").animate(frames,{duration:5200,fill:"forwards",easing:"ease-in-out"});
    const motion=ocean.querySelector(".motion");
    function pause(stopped){
      stoppedByUser=stopped;
      ocean.classList.toggle("still",stopped);
      if(sailing.playState!=="finished"){
        if(stopped) sailing.pause();
        else sailing.play();
      }
      motion.textContent=stopped?"Play motion":"Pause motion";
    }

    if(reduced.matches) sailing.finish();
    pause(stoppedByUser);
    motion.onclick=()=>pause(!ocean.classList.contains("still"));
    for(const marker of ocean.querySelectorAll("a")) marker.onclick=event=>{
      if(reduced.matches||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button) return;
      event.preventDefault();
      if(ocean.classList.contains("entering")) return;
      marker.classList.add("selected");
      ocean.classList.add("entering");
      setTimeout(()=>{if(marker.isConnected) location.hash=marker.hash},440);
    };
  }
  main.focus({preventScroll:true});
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",render);
render();













