const questions=[
['What does HTML stand for?',['Hyper Text Markup Language','High Text Machine Language','Hyperlink Text Management Language','Home Tool Markup Language'],0],
['Which language is used to style a web page?',['HTML','CSS','Python','SQL'],1],
['Which language adds interactivity to websites?',['CSS','HTML','JavaScript','SQL'],2],
['Which tag creates a hyperlink?',['<p>','<a>','<img>','<h1>'],1],
['Which symbol is used for an ID selector in CSS?',['.','#','*','@'],1],
['Which HTML tag is used for the largest heading?',['<h6>','<head>','<h1>','<header>'],2],
['Which method selects an element by its ID in JavaScript?',['getElementById()','getElement()','queryId()','selectId()'],0],
['Which CSS property changes text color?',['font-style','color','text-size','background'],1],
['Which tag is used to insert an image?',['<image>','<pic>','<img>','<src>'],2],
['Which keyword declares a constant in JavaScript?',['var','let','const','static'],2]
].map(x=>({q:x[0],options:x[1],answer:x[2]}));
let current=0,answers=Array(10).fill(null),skipped=Array(10).fill(false),time=120,timer,name='';
const $=id=>document.getElementById(id);
function showQuestion(){
 const q=questions[current];$('current').textContent=current+1;$('question').textContent=q.q;$('total').textContent=questions.length;$('options').innerHTML='';
 q.options.forEach((o,i)=>{const d=document.createElement('div');d.className='option'+(answers[current]===i?' selected':'');d.textContent=o;d.onclick=()=>{answers[current]=i;skipped[current]=false;showQuestion()};$('options').appendChild(d)});
 $('progressBar').style.width=((current+1)/10*100)+'%';$('prev').disabled=current===0;$('next').textContent=current===9?'Submit ✓':'Next →';$('skip').textContent=skipped[current]?'Unskip':'Skip';updateSide();
}
function updateSide(){
 const answered=answers.filter(x=>x!==null).length,skip=skipped.filter(Boolean).length,remaining=10-answered-skip;
 $('answered').textContent=answered;$('skipped').textContent=skip;$('remaining').textContent=remaining;
 $('nav').innerHTML='';answers.forEach((x,i)=>{let b=document.createElement('button');b.textContent=i+1;b.className=x!==null?'answered':(skipped[i]?'skipped':'');if(i===current)b.classList.add('current');b.onclick=()=>{current=i;showQuestion()};$('nav').appendChild(b)})
}
function goNext(){if(current<9){current++;showQuestion()}else finishQuiz()}
$('next').onclick=goNext;$('prev').onclick=()=>{if(current>0){current--;showQuestion()}};
$('skip').onclick=()=>{if(answers[current]!==null){answers[current]=null;skipped[current]=true}else skipped[current]=!skipped[current];if(current<9)current++;showQuestion()};
function finishQuiz(){
 clearInterval(timer);let score=answers.reduce((s,a,i)=>s+(a===questions[i].answer?1:0),0),skip=skipped.filter(Boolean).length,incorrect=10-score-skip;
 $('score').textContent=`${score} / 10`;$('percentage').textContent=Math.round(score/10*100)+'%';$('correct').textContent=score;$('incorrect').textContent=incorrect;$('resultSkipped').textContent=skip;$('resultName').textContent=`Well done, ${name}!`;$('summary').textContent=`You answered ${score} correctly, ${incorrect} incorrectly, and skipped ${skip}.`;
 $('test').classList.add('hidden');$('result').style.display='block';
}
function startTimer(){timer=setInterval(()=>{time--;if(time<=0){time=0;$('time').textContent=time;finishQuiz();return}$('time').textContent=time},1000)}
function startQuiz(){name=$('name').value.trim()||'Candidate';$('welcome').textContent=`Good luck, ${name}!`;$('start').classList.add('hidden');$('test').classList.remove('hidden');showQuestion();startTimer()}
$('startBtn').onclick=startQuiz;$('name').addEventListener('keydown',e=>{if(e.key==='Enter')startQuiz()});
function restart(){current=0;answers=Array(10).fill(null);skipped=Array(10).fill(false);time=120;$('time').textContent=time;$('result').style.display='none';$('start').classList.remove('hidden');$('test').classList.add('hidden');$('name').value='';}
