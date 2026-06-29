/*========================================================

                ABELLGYN
                CURSOR.JS

Cursor Premium

Responsável por:

✔ Cursor Suave
✔ Efeito Fluido
✔ Hover
✔ Clique
✔ requestAnimationFrame

========================================================*/


/*========================================================
                ELEMENTO
========================================================*/

const cursor = document.querySelector(".cursor");

if(cursor){

    let mouseX = 0;
    let mouseY = 0;

    let currentX = 0;
    let currentY = 0;

    const speed = 0.15;

    /*==============================================
            POSIÇÃO DO MOUSE
    ==============================================*/

    window.addEventListener("mousemove",(event)=>{

        mouseX = event.clientX;
        mouseY = event.clientY;

    });


    /*==============================================
            ANIMAÇÃO FLUIDA
    ==============================================*/

    function animateCursor(){

        currentX += (mouseX-currentX)*speed;
        currentY += (mouseY-currentY)*speed;

        cursor.style.left = currentX+"px";
        cursor.style.top = currentY+"px";

        requestAnimationFrame(animateCursor);

    }

    animateCursor();


    /*==============================================
            CLIQUE
    ==============================================*/

    window.addEventListener("mousedown",()=>{

        cursor.style.transform =
        "translate(-50%,-50%) scale(.75)";

    });

    window.addEventListener("mouseup",()=>{

        cursor.style.transform =
        "translate(-50%,-50%) scale(1)";

    });


}


/*========================================================
            HOVER LINKS
========================================================*/

const links = document.querySelectorAll("a");

links.forEach(link=>{

    link.addEventListener("mouseenter",()=>{

        cursor.style.width="55px";

        cursor.style.height="55px";

        cursor.style.background=
        "rgba(108,76,255,.20)";

        cursor.style.border=
        "2px solid rgb(108,76,255)";

        cursor.style.boxShadow=
        "0 0 25px rgba(108,76,255,.50)";

    });

    link.addEventListener("mouseleave",()=>{

        cursor.style.width="22px";

        cursor.style.height="22px";

        cursor.style.background="transparent";

        cursor.style.border=
        "2px solid white";

        cursor.style.boxShadow="none";

    });

});


/*========================================================
            HOVER CARDS
========================================================*/

const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        cursor.style.width="70px";

        cursor.style.height="70px";

        cursor.style.background=
        "rgba(108,76,255,.25)";

        cursor.style.boxShadow=
        "0 0 35px rgba(108,76,255,.6)";

    });

    card.addEventListener("mouseleave",()=>{

        cursor.style.width="22px";

        cursor.style.height="22px";

        cursor.style.background="transparent";

        cursor.style.border="2px solid white";

        cursor.style.boxShadow="none";

    });

});


/*========================================================
        ESCONDER AO SAIR DA JANELA
========================================================*/

window.addEventListener("mouseout",()=>{

    cursor.style.opacity="0";

});

window.addEventListener("mouseover",()=>{

    cursor.style.opacity="1";

});


/*========================================================
        CURSOR PRONTO
========================================================*/

console.log("Cursor Premium carregado.");