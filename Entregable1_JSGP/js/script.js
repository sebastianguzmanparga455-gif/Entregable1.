document.querySelectorAll('a.nav-link').forEach(enlace => {
    enlace.addEventListener('click', function(e) {
        e.preventDefault();

        const seccion = document.querySelector(this.getAttribute('href'));

        seccion.scrollIntoView({
            behavior: 'smooth'
        });
    });
});


const formulario = document.querySelector("form");

formulario.addEventListener("submit", function(e){
    e.preventDefault();

    alert("Mensaje enviado correctamente. ¡Gracias por contactarnos!");

    formulario.reset();
});


window.addEventListener("scroll", function(){
    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){
        navbar.style.backgroundColor = "#000";
    } else {
        navbar.style.backgroundColor = "#212529";
    }
});