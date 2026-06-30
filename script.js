const screens = document.querySelectorAll(".screen");

const welcome = document.getElementById("welcome");
const heartGame = document.getElementById("heartGame");
const miniGame = document.getElementById("miniGame");
const doors = document.getElementById("doors");
const future = document.getElementById("future");
const gift = document.getElementById("gift");
const finalScreen = document.getElementById("final");

const typingText = document.getElementById("typingText");
const futureTyping = document.getElementById("futureTyping");

const popup = document.getElementById("popup");
const popupContent = document.getElementById("popupContent");
const closePopup = document.getElementById("closePopup");

const gallery = document.getElementById("galleryModal");

const scoreText = document.getElementById("score");
const timerText = document.getElementById("timer");

const gameArea = document.getElementById("gameArea");

const giftBox = document.getElementById("giftBox");

const ending = document.getElementById("endingText");

const music = document.getElementById("bgMusic");

function showScreen(screen){

screens.forEach(s=>s.classList.remove("active"));

screen.classList.add("active");

}

const introText="Привет! 💖\n\nЯ приготовила для тебя небольшое приключение.\n\nВ конце тебя ждёт секретный подарок.\n\nГотова? 🌸";

let i=0;

function typeIntro(){

if(i<introText.length){

typingText.innerHTML+=introText.charAt(i);

i++;

setTimeout(typeIntro,40);

}

}

typeIntro();

document.getElementById("startJourney").onclick=()=>{

music.play().catch(()=>{});

showScreen(heartGame);

};

const heartMessages=[

"❤️ Ты замечательная!",

'<img src="photos/photo1.jpg">',

"😂 Помнишь тот день, когда мы бегали от люлишек? 😂",

"❤️ Спасибо, что ты рядом.",

"✨ Ты уже почти у цели!"

];

const hearts=document.querySelectorAll(".magicHeart");

let found=0;

hearts.forEach(h=>{

h.style.left=Math.random()*80+10+"%";

h.style.top=Math.random()*70+10+"%";

h.onclick=()=>{

popup.style.display="flex";

popupContent.innerHTML=heartMessages[h.dataset.id-1];

h.style.display="none";

found++;

if(found===5){

setTimeout(()=>{

popup.style.display="none";

showScreen(miniGame);

},1200);

}

};

});

closePopup.onclick=()=>popup.style.display="none";

let score=0;

let time=30;

let timer;

let rain;

document.getElementById("playGame").onclick=()=>{

score=0;

time=30;

scoreText.innerHTML="❤️ 0 / 15";

timerText.innerHTML="30";

rain=setInterval(createHeart,500);

timer=setInterval(()=>{

time--;

timerText.innerHTML=time;

if(time<=0){

clearInterval(timer);

clearInterval(rain);

}

},1000);

};

function createHeart(){

const heart=document.createElement("div");

heart.className="fallingHeart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*95+"%";

heart.style.animationDuration=(2+Math.random()*2)+"s";

gameArea.appendChild(heart);

heart.onclick=()=>{

score++;

scoreText.innerHTML=`❤️ ${score} / 15`;

heart.remove();

if(score>=15){

clearInterval(timer);

clearInterval(rain);

confetti({

particleCount:250,

spread:180,

origin:{y:.6}

});

setTimeout(()=>{

showScreen(doors);

},1800);

}

};

setTimeout(()=>{

heart.remove();

},4500);

}

document.getElementById("pinkDoor").onclick=()=>{

popup.style.display="flex";

popupContent.innerHTML=`
<h2>🌸</h2>

<p>

Помнишь, как мы смеялись так сильно,
что у нас заболел живот? 😂

Это воспоминание я никогда
не забуду.

</p>
`;

};

document.getElementById("whiteDoor").onclick=()=>{

gallery.style.display="flex";

};

document.querySelector(".closeGallery").onclick=()=>{

gallery.style.display="none";

};

document.getElementById("goldDoor").onclick=()=>{

document.body.style.transition="2s";

document.body.style.filter="brightness(.45)";

setTimeout(()=>{

document.body.style.filter="brightness(1)";

showScreen(future);

typeFuture();

},1800);

};

const futureText=

`Привет! 🌸

Это сообщение пришло к тебе из будущего.

Я просто хотела напомнить,
что ты очень важный человек.

Спасибо за все моменты,
которые мы пережили вместе.

Надеюсь, спустя много лет
мы будем вспоминать эти дни
с улыбкой.

💖 Береги себя.

И никогда не забывай,
что ты замечательная.`;

let futureIndex=0;

function typeFuture(){

futureTyping.innerHTML="";

futureIndex=0;

function write(){

if(futureIndex<futureText.length){

futureTyping.innerHTML+=futureText.charAt(futureIndex);

futureIndex++;

setTimeout(write,35);

}

}

write();

}

document.getElementById("openGift").onclick=()=>{

showScreen(gift);

};

document.getElementById("ribbon").onclick=()=>{

giftBox.classList.add("open");

confetti({

particleCount:350,

spread:200,

origin:{y:.65}

});

for(let i=0;i<40;i++){

createFloatingHeart();

}

setTimeout(()=>{

showScreen(finalScreen);

},2200);

};

document.getElementById("hugButton").onclick=()=>{

confetti({

particleCount:500,

spread:360,

origin:{y:.5}

});

ending.classList.add("showEnding");

for(let i=0;i<120;i++){

createFloatingHeart();

}

fireworks();

};

function createFloatingHeart(){

const h=document.createElement("div");

h.className="bgHeart";

h.innerHTML="❤️";

h.style.left=Math.random()*100+"vw";

h.style.animationDuration=(4+Math.random()*5)+"s";

document.getElementById("hearts-background").appendChild(h);

setTimeout(()=>{

h.remove();

},9000);

}

function fireworks(){

let count=0;

const fx=setInterval(()=>{

confetti({

particleCount:180,

spread:120,

origin:{

x:Math.random(),

y:Math.random()*.5

}

});

count++;

if(count>8){

clearInterval(fx);

}

},500);

}

function createPetal(){

const p=document.createElement("div");

p.className="petal";

p.innerHTML="🌸";

p.style.left=Math.random()*100+"vw";

p.style.animationDuration=(6+Math.random()*6)+"s";

p.style.fontSize=(16+Math.random()*18)+"px";

document.getElementById("petals").appendChild(p);

setTimeout(()=>{

p.remove();

},12000);

}

setInterval(createPetal,250);

for(let i=0;i<25;i++){

setTimeout(createPetal,i*150);

}

for(let i=0;i<20;i++){

setTimeout(createFloatingHeart,i*300);

}