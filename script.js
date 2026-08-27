/* =========================================
   BARBEARIA REAL
   SCRIPT.JS
========================================= */


/* =========================================
   ANIMAÇÃO AO ROLAR A PÁGINA
========================================= */

const elementos = document.querySelectorAll(
    ".sobre, .card-servico, .barbeiro, .titulo-secao, .contato-conteudo, .chamada > div"
);


// Adiciona a classe de animação
elementos.forEach((elemento) => {

    elemento.classList.add("revelar");

});


const observador = new IntersectionObserver(

    (entradas) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {

                entrada.target.classList.add("visivel");

                observador.unobserve(entrada.target);

            }

        });

    },

    {
        threshold: 0.15
    }

);


elementos.forEach((elemento) => {

    observador.observe(elemento);

});


/* =========================================
   ANO AUTOMÁTICO
========================================= */

const ano = document.getElementById("ano");

if (ano) {

    ano.textContent = new Date().getFullYear();

}


/* =========================================
   EFEITO NO TOPO AO ROLAR
========================================= */

const topo = document.querySelector(".topo");


window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        topo.style.background = "rgba(9, 8, 7, 0.92)";
        topo.style.backdropFilter = "blur(12px)";
        topo.style.borderRadius = "0 0 12px 12px";

    } else {

        topo.style.background = "transparent";
        topo.style.backdropFilter = "none";
        topo.style.borderRadius = "0";

    }

});


/* =========================================
   EFEITO DE HOVER NOS CARDS
========================================= */

const cards = document.querySelectorAll(".card-servico");


cards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-8px)";

    });


    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});


/* =========================================
   CONFIRMAÇÃO DE CLIQUE NO WHATSAPP
========================================= */

const botoesWhatsApp = document.querySelectorAll(
    'a[href*="wa.me"]'
);


botoesWhatsApp.forEach((botao) => {

    botao.addEventListener("click", () => {

        console.log(
            "Cliente clicou em um botão de contato da Barbearia Real."
        );

    });

});


/* =========================================
   ANIMAÇÃO SUAVE DOS BOTÕES
========================================= */

const botoes = document.querySelectorAll(".botao");


botoes.forEach((botao) => {

    botao.addEventListener("mouseenter", () => {

        botao.style.transition = "0.3s";

    });

});