const milestones = [
  {date:"2026 / THE CLOSE",title:"Closing the campus chapter",body:"After an engineering journey that began in 2021, I reached the end of my Thapar chapter. The shift from student life to professional life became real."},
  {date:"SEP 2026",title:"Joining Infosys",body:"Started a new professional chapter as a Digital Specialist Engineer at Infosys."},
  {date:"2026 / LEARNING",title:"Moving into AI Engineering",body:"Joined the AI Engineering stream and began strengthening Python, NumPy, Pandas, Matplotlib, machine learning, deep learning and Generative AI foundations."},
  {date:"2026 / THE NEXT STEP",title:"Learning to build with AI",body:"Started exploring how AI agents and intelligent applications can move beyond demos and solve practical problems."}
];
const root = document.querySelector("#timelineList");
root.innerHTML = milestones.map(m=>`<article class="timeline-item"><div class="timeline-date">${m.date}</div><h3>${m.title}</h3><p>${m.body}</p></article>`).join("");
document.querySelector("#printBtn").addEventListener("click",()=>window.print());