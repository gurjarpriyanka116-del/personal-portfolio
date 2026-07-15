/*=========================================
        TYPING ANIMATION
=========================================*/

var typed = new Typed(".typing", {

    strings: [

        "Frontend Developer",

        "Graphic Designer",

        "UI Designer",

        "Python Programmer"

    ],

    typeSpeed:100,

    backSpeed:60,

    backDelay:1500,

    loop:true

});

/*=========================================
        AOS ANIMATION
=========================================*/

AOS.init({

    duration:1000,

    once:false,

    offset:120

});

/*=========================================
        SCROLL TO TOP
=========================================*/

const scrollBtn = document.getElementById("scrollTop");

window.addEventListener("scroll",function(){

    if(window.scrollY>300){

        scrollBtn.style.display="block";

    }

    else{

        scrollBtn.style.display="none";

    }

});

scrollBtn.onclick=function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

/*=========================================
        STICKY NAVBAR
=========================================*/

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

header.style.background="rgba(15,23,42,.92)";

}

else{

header.style.background="rgba(15,23,42,.55)";

}

});

/*=========================================
        ACTIVE NAVIGATION
=========================================*/

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

/*=========================================
        MOBILE MENU
=========================================*/

const menuBtn=document.querySelector(".menu-btn");

const navMenu=document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{

navMenu.classList.toggle("active");

});

/*=========================================
      CLOSE MENU AFTER CLICK
=========================================*/

document.querySelectorAll(".nav-links a").forEach(link=>{

link.addEventListener("click",()=>{

navMenu.classList.remove("active");

});

});

/*=========================================
        PAGE LOADER
=========================================*/

window.addEventListener("load",()=>{

const loader=document.getElementById("loader");

loader.style.opacity="0";

setTimeout(()=>{

loader.style.display="none";

},800);

});

/*=========================================
      SCROLL PROGRESS BAR
=========================================*/

window.addEventListener("scroll",()=>{

const scrollTop=

document.documentElement.scrollTop;

const scrollHeight=

document.documentElement.scrollHeight-

document.documentElement.clientHeight;

const progress=

(scrollTop/scrollHeight)*100;

document.getElementById("progressBar").style.width=

progress+"%";

});

/*=========================================
        SKILL BAR ANIMATION
=========================================*/

const progressBars=document.querySelectorAll(".progress-bar");

const skillObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.animation="fillBar 2s forwards";

}

});

});

progressBars.forEach(bar=>{

skillObserver.observe(bar);

});

/*=========================================
        REVEAL ANIMATION
=========================================*/

const revealElements = document.querySelectorAll(
".project-card, .certificate-card, .timeline-item, .skill-card, .contact-card"
);

const revealObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

},{
threshold:0.2
});

revealElements.forEach(item=>{

item.style.opacity="0";
item.style.transform="translateY(50px)";
item.style.transition="all .8s ease";

revealObserver.observe(item);

});

/*=========================================
        BUTTON RIPPLE
=========================================*/

document.querySelectorAll(".btn").forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const diameter=Math.max(
this.clientWidth,
this.clientHeight
);

circle.style.width=diameter+"px";
circle.style.height=diameter+"px";

circle.style.left=e.offsetX-diameter/2+"px";
circle.style.top=e.offsetY-diameter/2+"px";

circle.classList.add("ripple");

const ripple=this.querySelector(".ripple");

if(ripple){

ripple.remove();

}

this.appendChild(circle);

});

});

/*=========================================
        BUTTON RIPPLE EFFECT
=========================================*/

.btn{

position:relative;

overflow:hidden;

}

.ripple{

position:absolute;

border-radius:50%;

transform:scale(0);

background:rgba(255,255,255,.45);

animation:ripple .6s linear;

pointer-events:none;

}

@keyframes ripple{

to{

transform:scale(4);

opacity:0;

}

}

/*=========================================
        PAGE FADE IN
=========================================*/

document.body.style.opacity="0";

window.addEventListener("load",()=>{

document.body.style.transition="opacity .8s ease";

document.body.style.opacity="1";

});

/*=========================================
      EXTERNAL LINKS
=========================================*/

document.querySelectorAll("a[target='_blank']").forEach(link=>{

link.setAttribute("rel","noopener noreferrer");

});
