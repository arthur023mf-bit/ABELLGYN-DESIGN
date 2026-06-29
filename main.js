/*========================================================

                ABELLGYN
                MAIN.JS

Arquivo principal do site.

Responsável por:

✔ Loader
✔ Menu
✔ Scroll
✔ Reveal
✔ Inicialização

========================================================*/


/*========================================================
                LOADING SCREEN
========================================================*/

window.addEventListener("load", function(){

    const loader = document.getElementById("loading-screen");

    setTimeout(function(){

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    },1000);

});


/*========================================================
                MENU GLASS
========================================================*/

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 40){

        header.classList.add("scrolled");

    }else{

        header.classList.remove("scrolled");

    }

});


/*========================================================
            SCROLL REVEAL
========================================================*/

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll(){

    revealElements.forEach((element)=>{

        const windowHeight = window.innerHeight;

        const elementTop = element.getBoundingClientRect().top;

        if(elementTop < windowHeight - 120){

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll",revealOnScroll);

revealOnScroll();


/*========================================================
            SCROLL DA SETA
========================================================*/

const scrollButton = document.querySelector(".scroll-down");

if(scrollButton){

    scrollButton.addEventListener("click",(event)=>{

        event.preventDefault();

        const section = document.querySelector("#portfolio");

        section.scrollIntoView({

            behavior:"smooth"

        });

    });

}


/*========================================================
        VOLTAR AO TOPO (PREPARADO)
========================================================*/

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll",()=>{

    if(!backToTop) return;

    if(window.scrollY > 600){

        backToTop.classList.add("show");

    }else{

        backToTop.classList.remove("show");

    }

});

if(backToTop){

    backToTop.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}


/*========================================================
        DESABILITAR ARRASTAR IMAGENS
========================================================*/

document.querySelectorAll("img").forEach((img)=>{

    img.setAttribute("draggable","false");

});


/*========================================================
        ANO AUTOMÁTICO NO RODAPÉ
========================================================*/

const year = document.getElementById("year");

if(year){

    year.textContent = new Date().getFullYear();

}


/*========================================================
            SITE INICIADO
========================================================*/

console.log("ABELLGYN iniciado com sucesso.");