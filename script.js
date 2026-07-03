/* ==========================
   PASSWORD LOGIN
========================== */

function checkPassword(){

    let password =
    document.getElementById("password").value;

    if(password.toLowerCase() === "boy"){

        nextScreen(2);

        let music =
        document.getElementById("bgMusic");

        music.play().catch(()=>{});

    }

    else{

        alert(
        "Wrong Password ❤️");
    }
}

/* ==========================
   SCREEN NAVIGATION
========================== */

function nextScreen(screenNo){

    document
    .querySelectorAll(".screen")
    .forEach(screen=>{

        screen.classList.remove(
        "active");

    });

    document
    .getElementById(
    `screen${screenNo}`)
    .classList.add("active");

    if(screenNo===8){

        startLetter();
    }

    if(screenNo===9){

        calculateDays();
    }
}

/* ==========================
   MEMORY VAULT
========================== */

function openMemory(
title,
message){

    document
    .getElementById(
    "popupTitle")
    .innerText=title;

    document
    .getElementById(
    "popupText")
    .innerText=message;

    document
    .getElementById(
    "memoryPopup")
    .style.display="flex";
}

function closePopup(){

    document
    .getElementById(
    "memoryPopup")
    .style.display="none";
}

/* ==========================
   QUIZ
========================== */

function correctAnswer(){

    alert(
    "Correct ❤️");

    nextScreen(5);
}

function wrongAnswer(){

    alert(
    "Oops 😅 Try Again");
}

/* ==========================
   GIFT ROOM
========================== */

function giftMessage(id){

    const gifts={

        1:
        "You are my favorite person ❤️",

        2:
        "Thank you for every memory ❤️",

        3:
        "Happy Birthday My Boy ❤️",

        4:
        "Forever My Thangapilai ❤️",

        5:
        "I Love You More Every Day ❤️"
    };

    document
    .getElementById(
    "giftMessage")
    .innerText=
    gifts[id];
}

/* ==========================
   STAR WISHES
========================== */

function showWish(text){

    document
    .getElementById(
    "wishBox")
    .innerText=text;
}

/* ==========================
   LOVE LETTER
========================== */

const letterText=

`Dear Achuthan ❤️,

Happy Birthday to my Boy,
my Venna,
my Thangapilai.

Thank you for being one of
the most beautiful parts
of my life.

Every smile,
every laugh,
every temple visit,
every memory,
has become something
I treasure deeply.

You make ordinary moments
feel special.

You make difficult days
feel easier.

And you make my heart
feel safe.

I hope this birthday
brings you happiness,
success,
good health,
and everything
you dream of.

No matter how many
birthdays pass,
you will always remain
my Boy ❤️

Happy Birthday,
Achuthan ❤️

Forever Yours,
Bhuvaneshwari ❤️`;

function startLetter(){

    let i=0;

    let letter=
    document.getElementById(
    "letter");

    letter.innerHTML="";

    function type(){

        if(i<letterText.length){

            letter.innerHTML+=
            letterText.charAt(i);

            i++;

            setTimeout(
            type,
            35);

        }
    }

    type();
}

/* ==========================
   DAYS COUNTER
========================== */

function calculateDays(){

    const startDate =
    new Date(
    "2026-01-25");

    const today =
    new Date();

    const difference =
    today-startDate;

    const days =
    Math.floor(
    difference/
    (1000*60*60*24));

    document
    .getElementById(
    "daysCounter")
    .innerHTML=

    `${days}
    Beautiful Days Together ❤️`;
}

/* ==========================
   FLOATING HEARTS
========================== */

function createHeart(){

    const heart =
    document.createElement(
    "div");

    heart.classList.add(
    "heart");

    heart.innerHTML="❤️";

    heart.style.left=
    Math.random()*100+
    "vw";

    heart.style.fontSize=

    Math.random()*20+
    15+
    "px";

    document
    .getElementById(
    "hearts-container")
    .appendChild(
    heart);

    setTimeout(()=>{

        heart.remove();

    },8000);
}

setInterval(
createHeart,
400);

/* ==========================
   SIMPLE CONFETTI
========================== */

function launchConfetti(){

    for(let i=0;
        i<120;
        i++){

        createConfetti();
    }
}

function createConfetti(){

    const confetti=
    document.createElement(
    "div");

    confetti.style.position=
    "fixed";

    confetti.style.left=
    Math.random()*100+
    "vw";

    confetti.style.top=
    "-20px";

    confetti.style.width=
    "10px";

    confetti.style.height=
    "10px";

    confetti.style.borderRadius=
    "50%";

    confetti.style.background=

    `hsl(
    ${Math.random()*360},
    100%,
    50%)`;

    confetti.style.zIndex=
    "9999";

    document.body
    .appendChild(
    confetti);

    let fall=
    setInterval(()=>{

        let current=
        parseInt(
        confetti.style.top);

        confetti.style.top=
        current+5+"px";

        if(current>
        window.innerHeight){

            clearInterval(
            fall);

            confetti.remove();
        }

    },20);
}

/* ==========================
   AUTO START
========================== */

window.onload=()=>{

    createHeart();
};