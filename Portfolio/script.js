// LUMIERE SOURIS

const light = document.querySelector(".cursor-light");

document.addEventListener("mousemove", (e)=>{

    light.style.left = e.clientX + "px";
    light.style.top = e.clientY + "px";

});


// EFFET 3D SUR LES CARTES

const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener("mousemove", (e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = -(y - centerY) / 20;
        const rotateY = (x - centerX) / 20;

        card.style.transform =
        `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.03)
        `;

    });

    card.addEventListener("mouseleave", ()=>{

        card.style.transform =
        `
        perspective(1000px)
        rotateX(0)
        rotateY(0)
        scale(1)
        `;

    });

});