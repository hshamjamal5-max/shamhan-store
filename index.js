const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const bars = hamburger.querySelectorAll('div');


hamburger.addEventListener('click', () => {
   
    navLinks.classList.toggle('active');

   
    bars[0].classList.toggle('rotate1');
    bars[1].classList.toggle('fade');
    bars[2].classList.toggle('rotate2');

  
    if(navLinks.classList.contains('active')){
        hamburger.style.backgroundColor = "rgba(0,0,0,0.1)";
    } else {
        hamburger.style.backgroundColor = "transparent";
    }
});