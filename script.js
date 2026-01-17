let data;
let usedQuestions = {};
fetch('data.json').then(r=>r.json()).then(d=>data=d);

function login(){
  const u=document.getElementById('username').value;
  if(!u) return;
  localStorage.setItem('user',u);
  document.getElementById('login').style.display='none';
  document.getElementById('profile').style.display='block';
  document.getElementById('userDisplay').innerText='مرحبا '+u;
}

function startGame(){
  document.getElementById('profile').style.display='none';
  document.getElementById('game').style.display='block';
  nextRound();
}

function nextRound(){
  const roundDiv=document.getElementById('round');
  roundDiv.innerHTML='';
  const cats = shuffle(data.categories).slice(0,6);
  cats.forEach(cat=>{
    const qs = shuffle(data.questions[cat]).filter(q=>!usedQuestions[q]).slice(0,6);
    qs.forEach(q=>usedQuestions[q]=true);
    const div=document.createElement('div');
    div.innerHTML='<h3>'+cat+'</h3><ul>'+qs.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
    roundDiv.appendChild(div);
  });
}

function shuffle(a){
  return a.sort(()=>Math.random()-0.5);
}
