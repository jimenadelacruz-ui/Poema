gsap.registerPlugin(ScrollTrigger);

//VARIABLE DE LA SECCION
//VARIABLE DE LA MASCARA

let section = document.getElementById("poem-section");
let mask = document.querySelectorAll(".poem-mask");

let timeline; //VARIABLE VACIA

timeline = gsap.timeline({
    scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=2500", //UNA VEZ QUE TERMINEDE SUMAR HASTA 2500 SE ACABA EL TRIGGER
        scrub: 1,
        pin: true,
        markers: true,
    }
});

timeline.to(mask, {
    xPercent:100,
    stagger: 0.6, //MARCA UN DELAY PARA NO REVELAR O MOSTRAR AS LINEAS AL MISMO TIEMPO
    ease: "none",
});