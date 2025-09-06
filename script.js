const navLinks = document.querySelectorAll(".nav-list li a");
const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".nav");

hamburger.addEventListener("click",()=>{
    nav.classList.toggle("active");
    hamburger.classList.toggle("active");
});

navLinks.forEach(navLink => {
    navLink.addEventListener("click", ()=>{
        navList.classList.remove("active");
        hamburger.classList.remove("active");
    })
});