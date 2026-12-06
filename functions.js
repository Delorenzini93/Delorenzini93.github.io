function randomSandro() {
    const fotos = [
        "../images/sandro1.jpeg",
        "../images/sandro2.jpeg",
        "../images/sandro3.jpeg",
        "../images/sandro4.jpeg",
        "../images/sandro5.jpeg",
        "../images/sandro6.jpeg",
        "../images/sandro7.jpeg",
        "../images/sandro8.jpeg",
        "../images/sandro9.jpeg",
        "../images/sandro10.jpeg",
        "../images/sandro11.jpeg",
        "../images/sandro12.jpeg",
        "../images/sandro13.jpeg",
    ];
    const img = document.getElementById("sandro-random");
    img.style.opacity = 0;
    setTimeout(() => {
        const random = Math.floor(Math.random() * fotos.length);
        img.src = fotos[random];
        img.style.opacity = 1;
    }, 300);
}