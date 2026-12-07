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

const videos = [
  { id: "kTJlDX6eNIk", titulo: "Exile on Main St.: El Caos, las Drogas y el Mejor Disco de los Rolling Stones", fecha: "4-Dec-2026", descripcion: "descripcion" },
  { id: "e0e8DZ2VglU", titulo: "TOP 10 ÁLBUMES DE GLAM METAL DE LOS 80s | Los mejores del Sunset Strip", fecha: "21-Oct-2026"},
  { id: "44cK4QjGkKM", titulo: "KID A: el disco que Radiohead NO tenía que hacer (y por qué CAMBIO el rock PARA SIEMPRE)", fecha: "12-Oct-2026"},
  { id: "XHDhP1reHMA", titulo: "🎸Los 10 Guitarristas de los 70 Que Nadie Menciona (y Deberían)", fecha: "8-Oct-2026"},
  { id: "wmyIBxG3eUg", titulo: "", fecha: ""},
  { id: "wQYDw6-bgLc", titulo: "", fecha: ""},
  { id: "2Dk7UsW3Ca4", titulo: "", fecha: ""},
  { id: "FO38aVy7XFE", titulo: "", fecha: ""},
  { id: "ZBShcojbR08", titulo: "", fecha: ""},
  { id: "2zR86IUqgrM", titulo: "", fecha: ""},
  { id: "f69dCIPA5J4", titulo: "", fecha: ""},
  { id: "KfYZuJNg-Gk", titulo: "", fecha: ""},
  { id: "IXwzJNvRfGk", titulo: "", fecha: ""},
  { id: "FhuqjbywG-M", titulo: "", fecha: ""},
  { id: "kR2u6z_-eeY", titulo: "", fecha: ""},
  { id: "2MvkGXFohBg", titulo: "", fecha: ""},
  { id: "cBGCqHGziok", titulo: "", fecha: ""},
  { id: "WvWRtNjzngk", titulo: "", fecha: ""},
  { id: "0kTHhW9-mgw", titulo: "", fecha: ""},
  { id: "oqPdHN3Btms", titulo: "", fecha: ""},
  { id: "QVKmh4aQMM4", titulo: "", fecha: ""},
  { id: "RouCp-JZtQc", titulo: "", fecha: ""},
  { id: "xAMht0qRS0E", titulo: "", fecha: ""},
  { id: "EjXxzTx4hTk", titulo: "", fecha: ""},
  { id: "3cZggiuZDh4", titulo: "", fecha: ""},
  { id: "mceEGwoUvQU", titulo: "", fecha: ""},
  { id: "VtRAXn1oMxs", titulo: "", fecha: ""},
  { id: "dT2rKF4XQ0c", titulo: "", fecha: ""},
  { id: "OxR0Si3cpo0", titulo: "", fecha: ""},
  { id: "PyrTW38FOuU", titulo: "", fecha: ""},
  { id: "UIPPWAbsFOw", titulo: "", fecha: ""},
  { id: "hzIUtlADfT0", titulo: "", fecha: ""},
  { id: "W-QgmnWoa08", titulo: "", fecha: ""},
  { id: "ev-uw25SsM8", titulo: "", fecha: ""},
  { id: "XztPyTufabs", titulo: "", fecha: ""},
  { id: "znN8v-SKNuY", titulo: "", fecha: ""},
  { id: "R1cYOes1PuM", titulo: "", fecha: ""},
  { id: "TSDihWk7uRo", titulo: "", fecha: ""},
  { id: "Y-i0NWf0XTg", titulo: "", fecha: ""},
  { id: "Low6pmYJafQ", titulo: "", fecha: ""},
  { id: "thodd4L4HWU", titulo: "", fecha: ""},
  { id: "ecp5BFoOoYc", titulo: "", fecha: ""},
  { id: "gcIXL7XmxNg", titulo: "", fecha: ""},
  { id: "RYomRuYxMBM", titulo: "", fecha: ""},
  { id: "CyAMMh7xXjc", titulo: "", fecha: ""},
  { id: "xNeK7cdWaFc", titulo: "", fecha: ""},
  { id: "5C3elDv212w", titulo: "", fecha: ""},
  { id: "AYx5RTWGN6s", titulo: "", fecha: ""},
  { id: "GzyAix_tnjc", titulo: "", fecha: ""},
  { id: "aBspkDpNZ9k", titulo: "", fecha: ""},
  { id: "ucEycc7hkc8", titulo: "", fecha: ""},
  { id: "IkMI668uZ50", titulo: "", fecha: ""},
];

const POR_PAGINA = 5;
let paginaActual = 0;

function renderVideos() {
    const container = document.getElementById("video-container");
    const inicio = paginaActual * POR_PAGINA;
    const fin = inicio + POR_PAGINA;
    const pagina = videos.slice(inicio, fin);

    container.innerHTML = pagina.map(video => `
        <div class="video-card" style="display: flex; gap: 1rem; align-items: flex-start;">
            <iframe src="https://www.youtube.com/embed/${video.id}"
                title="Video" allowfullscreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin">
            </iframe>
            <div style="display: flex; flex-direction: column; height: 100%;">
                <p class="video-titulo">${video.titulo}</p>
                <p class="video-fecha">${video.fecha}</p>
            </div>
        </div>
    `).join("");

    const total = Math.ceil(videos.length / POR_PAGINA);
    document.getElementById("pagina-info").textContent = `${paginaActual + 1} / ${total}`;
    document.getElementById("btn-prev").disabled = paginaActual === 0;
    document.getElementById("btn-next").disabled = paginaActual >= total - 1;
}

function cambiarPagina(dir) {
    paginaActual += dir;
    window.scrollTo(0, 0);
    renderVideos();
}

renderVideos();