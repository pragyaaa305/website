const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  signupTab.classList.remove("active");
  loginForm.classList.add("active");
  signupForm.classList.remove("active");
});

signupTab.addEventListener("click", () => {
  signupTab.classList.add("active");
  loginTab.classList.remove("active");
  signupForm.classList.add("active");
  loginForm.classList.remove("active");
});
// ---------- Progress bar (on load animated) ----------
document.querySelectorAll('.bar-fill').forEach(el=>{
  const w = getComputedStyle(el).getPropertyValue('--w') || '50%';
  el.style.width = '0%';
  setTimeout(()=> el.style.width = w, 120);
});

// ---------- AI Recommendations carousel ----------
const recs = Array.from(document.querySelectorAll('.rec'));
let idx = 0;
const showRec = (i)=>{
  recs.forEach((r, j)=> r.classList.toggle('active', j===i));
};
document.getElementById('nextRec').addEventListener('click', ()=>{
  idx = (idx+1) % recs.length;
  showRec(idx);
});
document.getElementById('prevRec').addEventListener('click', ()=>{
  idx = (idx-1 + recs.length) % recs.length;
  showRec(idx);
});
showRec(0);

// ---------- Bottom nav active state ----------
document.querySelectorAll('.nav-item').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// ---------- Charts (Chart.js) ----------
function createLine(){
  const ctx = document.getElementById('lineChart').getContext('2d');
  new Chart(ctx, {
    type:'line',
    data:{
      labels:['Tue','Wed','Thu','Fri','Sat','Sun'],
      datasets:[{
        label:'Steps (scaled)',
        data:[45,55,50,60,62,70],
        fill:true,
        borderWidth:2,
        tension:0.3,
        borderColor:'#00b7ff',
        backgroundColor:'rgba(0,183,255,0.06)',
        pointRadius:0
      }]
    },
    options:{
      maintainAspectRatio:false,
      plugins:{legend:{display:false}},
      scales:{
        x:{grid:{display:false}, ticks:{color:'rgba(255,255,255,0.6)'}},
        y:{display:false}
      }
    }
  });
}

function createDonut(){
  const ctx = document.getElementById('donutChart').getContext('2d');
  new Chart(ctx, {
    type:'doughnut',
    data:{
      labels:['Used','Remaining'],
      datasets:[{
        data:[88,12],
        backgroundColor:['#00f0d1','#08333a'],
        borderWidth:0
      }]
    },
    options:{
      cutout: '70%',
      plugins:{legend:{display:false}},
      maintainAspectRatio:false
    }
  });
}

createLine();
createDonut();
// Update details panel when clicking on a card
document.querySelectorAll(".policy-card").forEach(card => {
  card.addEventListener("click", () => {
    document.getElementById("detail-name").textContent = card.dataset.name;
    document.getElementById("detail-premium").textContent = "Premium: " + card.dataset.premium;
    document.getElementById("detail-coverage").textContent = "Coverage: " + card.dataset.coverage;

    let benefitsList = document.getElementById("detail-benefits");
    benefitsList.innerHTML = "";
    card.dataset.benefits.split(",").forEach(b => {
      let li = document.createElement("li");
      li.textContent = b.trim();
      benefitsList.appendChild(li);
    });
  });
});
/* style.css - Claims Center styling (neon dark + teal) */
