// =========================
// CYBORG LANDING PAGE JS
// =========================

// Welcome Message
window.addEventListener("load", () => {
    console.log("🚀 Cyborg Landing Page Loaded Successfully");
});

// =========================
// Navbar Scroll Effect
// =========================

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        nav.style.background = "rgba(0,0,0,0.85)";
        nav.style.transition = ".4s";

    } else {

        nav.style.background = "rgba(255,255,255,.05)";

    }

});

// =========================
// Active Navigation
// =========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// =========================
// Contact Form
// =========================

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("✅ Thank you! Your message has been sent.");

    form.reset();

});

// =========================
// Scroll Reveal
// =========================

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(60px)";
card.style.transition=".8s";

observer.observe(card);

});

// =========================
// Hero Animation
// =========================

const heroTitle = document.querySelector(".hero-text h1");

let scale = 1;

setInterval(()=>{

scale = scale===1 ? 1.03 : 1;

heroTitle.style.transform=`scale(${scale})`;

heroTitle.style.transition=".8s";

},1000);

// =========================
// Button Hover Glow
// =========================

const buttons = document.querySelectorAll(".btn,.btn-nav");

buttons.forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.boxShadow="0 0 30px cyan";

});

btn.addEventListener("mouseleave",()=>{

btn.style.boxShadow="";

});

});

// =========================
// Back To Top Button
// =========================

const topBtn = document.createElement("button");

topBtn.innerHTML="⬆";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.right="25px";
topBtn.style.bottom="25px";
topBtn.style.padding="15px";
topBtn.style.borderRadius="50%";
topBtn.style.border="none";
topBtn.style.cursor="pointer";
topBtn.style.background="#00e5ff";
topBtn.style.display="none";
topBtn.style.fontSize="18px";
topBtn.style.zIndex="999";

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// =========================
// Console Credits
// =========================

console.log("%cDesigned by You 🚀","font-size:18px;color:cyan;font-weight:bold;");