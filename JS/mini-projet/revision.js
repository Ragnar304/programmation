const menuBtn = document.getElementById("menuBtn");
const menuOptions = document.getElementById("menuOptions");

const hamburger = document.getElementById('hamburger');
const menuMobile = document.getElementById('menuMobile');
const cards = document.querySelectorAll('.card')
menuBtn.addEventListener('click' , () => {
    menuOptions.classList.toggle("active")
})

hamburger.addEventListener('click' , () => {
    menuMobile.classList.toggle("active")
})

document.addEventListener('click' , (e) => {
    if (!menuBtn.contains(e.target) && !menuOptions.contains(e.target)) {
        menuOptions.classList.remove('active');
    }

    if(!hamburger.contains(e.target) && !menuMobile.contains(e.target)) {
        menuMobile.classList.remove('active');
    }
}) 


