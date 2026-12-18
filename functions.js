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

const pedals = [
    { foto: "../../../images/pedal-auto.jpeg", texto: "Auto-wah Synth" },
    { foto: "../../../images/pedal-danelectro.jpeg", texto: "Danelectro Free Speech" },
    { foto: "../../../images/pedal-delay.jpeg", texto: "Tape Delay" },
    { foto: "../../../images/pedal-dyna.jpeg", texto: "MXR Dyna Comp" },
    { foto: "../../../images/pedal-factory.jpeg", texto: "ZVEX Fuzz Factory" },
    { foto: "../../../images/pedal-fuente.jpeg", texto: "9v Power Brick" },
    { foto: "../../../images/pedal-fuzz.jpeg", texto: "Fuzz/Distortion" },
    { foto: "../../../images/pedal-noiser.jpeg", texto: "Noise Generator" },
    { foto: "../../../images/pedal-octave.jpeg", texto: "MXR Bass Octave Deluxe" },
    { foto: "../../../images/pedal-phaser.jpeg", texto: "MXR EVH Phase 90" },
    { foto: "../../../images/pedal-whammy.jpeg", texto: "Digitech Whammy V4" },
];
let indicePedals = 1;

function nextPedal() {
    const img = document.getElementById("pedals-random");
    const texto = document.getElementById("pedals-texto");
    img.style.opacity = 0;
    texto.style.opacity = 0;
    setTimeout(() => {
        img.src = pedals[indicePedals].foto;
        texto.textContent = pedals[indicePedals].texto;
        img.style.opacity = 1;
        texto.style.opacity = 1;
        indicePedals = (indicePedals + 1) % pedals.length;
    }, 300);
}

const videos = [
  { id: "kTJlDX6eNIk", titulo: "Exile on Main St.: El Caos, las Drogas y el Mejor Disco de los Rolling Stones", fecha: "4-Dec-2026", descripcion: "descripcion" },
  { id: "e0e8DZ2VglU", titulo: "TOP 10 ÁLBUMES DE GLAM METAL DE LOS 80s | Los mejores del Sunset Strip", fecha: "21-Oct-2026"},
  { id: "44cK4QjGkKM", titulo: "KID A: el disco que Radiohead NO tenía que hacer (y por qué CAMBIO el rock PARA SIEMPRE)", fecha: "12-Oct-2026"},
  { id: "XHDhP1reHMA", titulo: "🎸Los 10 Guitarristas de los 70 Que Nadie Menciona (y Deberían)", fecha: "8-Oct-2026"},
  { id: "wmyIBxG3eUg", titulo: "🎸💥El RANKING DEFINITIVO de los ALBUMES de GRUNGE", fecha: "3-Oct-2026"},
  { id: "wQYDw6-bgLc", titulo: "RADIOHEAD: La Historia de OK COMPUTER | El Disco que PREDIJO el FUTURO", fecha: "27-Sep-2026"},
  { id: "2Dk7UsW3Ca4", titulo: "The Downward Spiral: La HISTORIA del Disco MAS OSCURO de NINE INCH NAILS", fecha: "19-Sep-2026"},
  { id: "FO38aVy7XFE", titulo: "I Am Sitting in a Room | La obra que convirtió el ESPACIO en instrumento y el TIEMPO en MUSICA", fecha: "18-Sep-2026"},
  { id: "ZBShcojbR08", titulo: "AC/DC: La Historia de BACK IN BLACK | El Disco que Nació de una Tragedia", fecha: "16-Sep-2026"},
  { id: "2zR86IUqgrM", titulo: "El ROCKSTAR que INVENTO INTERNET antes de que internet EXISTIERA", fecha: "5-Sep-2026"},
  { id: "f69dCIPA5J4", titulo: "🎸 ¿Los OLVIDAMOS? Guitarristas de los 2000s que MERECEN Mucho Más RECONOCIMIENTO", fecha: "14-Aug-2026"},
  { id: "KfYZuJNg-Gk", titulo: "🎸 Los GUITARRISTAS que DEFINIERON los 2000", fecha: "22-Jul-2026"},
  { id: "IXwzJNvRfGk", titulo: "🎸 Los MEJORES Shredders de los 2000 (2000-2009)", fecha: "11-Jul-2026"},
  { id: "FhuqjbywG-M", titulo: "🎸TOP 10 HÉROES OCULTOS de los 90s", fecha: "16-Jun-2026"},
  { id: "kR2u6z_-eeY", titulo: "Los 10 GUITARRISTAS Más SOBREVALORADOS de los 90s", fecha: "12-Jun-2026"},
  { id: "2MvkGXFohBg", titulo: "🎸 Los MEJORES GUITARRISTAS de los 80s - RANKING DEFINITIVO", fecha: "8-Jun-2026"},
  { id: "cBGCqHGziok", titulo: "🎸🇦🇷 Los 10 Mejores Álbumes del ROCK PROGRESIVO Argentino de los 70s", fecha: "26-May-2026"},
  { id: "WvWRtNjzngk", titulo: "🇬🇧 Los 10 Álbumes que DEFINIERON el BRITPOP", fecha: "16-May-2026"},
  { id: "0kTHhW9-mgw", titulo: "🎸 Los GUITARRISTAS que DEFINIERON los Años 70", fecha: "30-Apr-2026"},
  { id: "oqPdHN3Btms", titulo: "🎸 TOP 10 Guitarristas MÁS SOBREVALORADOS de los 80s | Técnica vs Fama", fecha: "19-Apr-2026"},
  { id: "QVKmh4aQMM4", titulo: "🎸TOP 10 HÉROES OCULTOS de los 80s", fecha: "15-Apr-2026"},
  { id: "RouCp-JZtQc", titulo: "🎸 El Ranking DEFINITIVO del Shred en los 90s", fecha: "31-Mar-2026"},
  { id: "xAMht0qRS0E", titulo: "📀El Ranking DEFINITIVO del POP de los 80s", fecha: "25-Mar-2026"},
  { id: "EjXxzTx4hTk", titulo: "🎸Los 10 Álbumes de GUITARRA que DEFINIERON los 90s", fecha: "16-Mar-2026"},
  { id: "3cZggiuZDh4", titulo: "🎸Los 10 Álbumes de GUITARRA que DEFINIERON los 80s", fecha: "9-Mar-2026"},
  { id: "mceEGwoUvQU", titulo: "👁️ EL LADO OSCURO DE LA PSICODELIA", fecha: "3-Mar-2026"},
  { id: "VtRAXn1oMxs", titulo: "💊 LSD y ROCK: La Historia Secreta de la Psicodelia", fecha: "25-Feb-2026"},
  { id: "OxR0Si3cpo0", titulo: "🎸 El Ranking DEFINITIVO del Shred en los 80s", fecha: "14-Feb-2026"},
  { id: "PyrTW38FOuU", titulo: "🇬🇧 ¿CÓMO LA DECADENCIA DEL MADCHESTER DIO ORIGEN AL BRITPOP?", fecha: "9-Feb-2026"},
  { id: "UIPPWAbsFOw", titulo: "¿Cómo KILL 'EM ALL de METALLICA Creó un Género?", fecha: "6-Feb-2026"},
  { id: "hzIUtlADfT0", titulo: "JASON BECKER: EL PRODIGIO QUE VENCIO A LA MUERTE Y SIGUE CREANDO", fecha: "30-Jan-2026"},
  { id: "W-QgmnWoa08", titulo: "COMO LA DECADENCIA DEL GRUNGE PREPARO EL CAMINO AL NU METAL", fecha: "22-Jan-2026"},
  { id: "ev-uw25SsM8", titulo: "DAVID BOWIE -  LA TRANSFORMACION INFINITA", fecha: "11-Jan-2026"},
  { id: "XztPyTufabs", titulo: "EL GENIO QUE INVENTO UN SONIDO...Y SE CONVIRTIO EN UN MONSTRUO", fecha: "7-Jan-2026"},
  { id: "znN8v-SKNuY", titulo: "¿POR QUE H1TLER QUISO BORRAR LA MUSICA DE WEIMAR?", fecha: "30-Dec-2025"},
  { id: "R1cYOes1PuM", titulo: "COMO LA DECADENCIA DEL GLAM METAL PREPARO EL CAMINO AL GRUNGE", fecha: "27-Dec-2025"},
  { id: "TSDihWk7uRo", titulo: "NECROPHAGIST -  LA OBSESION, EL SILENCIO Y LA LEYENDA DEL DEATH METAL PERFECTO", fecha: "17-Dec-2025"},
  { id: "Y-i0NWf0XTg", titulo: "OASIS: LA HISTORIA COMPLETA (1991-2024) | De Manchester a la Reunión Mundial", fecha: "15-Nov-2025"},
  { id: "Low6pmYJafQ", titulo: "JOE MEEK: ENTRE OVNIS, FANTASMAS Y MÚSICA POP", fecha: "22-Oct-2025"},
  { id: "thodd4L4HWU", titulo: "HISTORIA DE LA MUSICA URUGUAYA 1960 - 2025", fecha: "11-Oct-2025"},
  { id: "ecp5BFoOoYc", titulo: "MADCHESTER | BEAT Y CAOS", fecha: "4-Oct-2025"},
  { id: "gcIXL7XmxNg", titulo: "LA RADIO PIRATA QUE CASI ARRUINO EL MUNDIAL 1966", fecha: "2-Oct-2025"},
  { id: "RYomRuYxMBM", titulo: "SEX PISTOLS - EL EXPERIMENTO SOCIAL MAS EXPLOSIVO DEL PUNK", fecha: "1-Oct-2025"},
  { id: "CyAMMh7xXjc", titulo: "EL DISEÑO SONORO MAS ENFERMO DE LA HISTORIA DE PLAYSTATION", fecha: "12-Aug-2025"},
  { id: "xNeK7cdWaFc", titulo: "LA MUSICA PROHIBIDA DE COREA DEL NORTE", fecha: "8-Aug-2025"},
  { id: "5C3elDv212w", titulo: "KRAFTWERK - LOS ARQUITECTOS DEL SONIDO MODERNO", fecha: "30-Jul-2025"},
  { id: "AYx5RTWGN6s", titulo: "FACTORY RECORDS - HISTORIA, ARTISTAS Y CAIDA DE UN SELLO LEGENDARIO", fecha: "6-Jul-2025"},
  { id: "GzyAix_tnjc", titulo: "SUB POP - LA CUNA DEL GRUNGE", fecha: "29-Jun-2025"},
  { id: "aBspkDpNZ9k", titulo: "NIRVANA - LA FRAGILIDAD QUE CAMBIO EL ROCK (Y QUE EL MUNDO NO PUDO CONTENER)", fecha: "20-Jun-2025"},
  { id: "ucEycc7hkc8", titulo: "JOHN PEEL | LA VOZ DE LA CONTRACULTURA", fecha: "8-Jun-2025"},
  { id: "IkMI668uZ50", titulo: "MUSICA PROHIBIDA EN LA URSS - EL LADO OCULTO DEL ARTE SOVIETICO", fecha: "22-May-2025"},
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