/* =========================================================
   BAKISH <3
========================================================= */

const backgroundCanvas = document.getElementById("background");
const heartCanvas = document.getElementById("heart");

const bg = backgroundCanvas.getContext("2d");
const ctx = heartCanvas.getContext("2d");

let width;
let height;
let dpr;

function resizeCanvas() {

    dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    backgroundCanvas.width = width * dpr;
    backgroundCanvas.height = height * dpr;

    heartCanvas.width = width * dpr;
    heartCanvas.height = height * dpr;

    backgroundCanvas.style.width = width + "px";
    backgroundCanvas.style.height = height + "px";

    heartCanvas.style.width = width + "px";
    heartCanvas.style.height = height + "px";

    bg.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createHeartTargets();
}


/* =========================================================
   TIEMPOS
========================================================= */

const startTime = performance.now();

const HEART_DELAY = 2000;

const FORMATION_TIME = 5000;

let heartFormation = 0;

let heartFinished = false;

let rotation = 0;


/* =========================================================
   CÓDIGO DEL FONDO
========================================================= */

const codeCharacters = [
    "0",
    "1",
    "0x",
    "{ }",
    "[ ]",
    "< />",
    "=>",
    "const",
    "let",
    "MUAK",
    "function",
    "return",
    "if",
    "else",
    "true",
    "false",
    "null",
    "FOFOFOFOO",
    "LOVE",
    "LOVE YOU",
    "BAKISH",
    "1010",
    "::",
    "&&",
    "||",
    "++",
    "==",
    "!="
];

let columns = [];


function createColumns() {

    columns = [];

    const fontSize =
        width < 600
            ? 13
            : 16;

    const columnCount =
        Math.floor(width / fontSize);

    for (let i = 0; i < columnCount; i++) {

        columns.push({

            x: i * fontSize,

            y:
                Math.random() *
                height,

            speed:
                Math.random() * 1.8 + 0.8,

            length:
                Math.floor(
                    Math.random() * 12
                ) + 4,

            opacity:
                Math.random() * 0.55 + 0.15
        });
    }
}


/* =========================================================
   DIBUJAR CÓDIGO
========================================================= */

function drawBackground() {

    bg.fillStyle =
        "rgba(5, 0, 8, 0.16)";

    bg.fillRect(
        0,
        0,
        width,
        height
    );

    const fontSize =
        width < 600
            ? 13
            : 16;

    bg.font =
        `${fontSize}px monospace`;

    for (const column of columns) {

        for (
            let i = 0;
            i < column.length;
            i++
        ) {

            const y =
                column.y -
                i * fontSize;

            if (
                y < 0 ||
                y > height
            ) {
                continue;
            }

            const character =
                codeCharacters[
                    Math.floor(
                        Math.random() *
                        codeCharacters.length
                    )
                ];

            const brightness =
                column.opacity *
                (
                    1 -
                    i / column.length
                );

            bg.fillStyle =
                `rgba(174, 0, 255, ${brightness})`;

            bg.fillText(
                character,
                column.x,
                y
            );
        }

        column.y += column.speed;

        if (
            column.y -
            column.length *
            fontSize >
            height
        ) {

            column.y =
                -Math.random() *
                height;

            column.speed =
                Math.random() * 1.8 + 0.8;
        }
    }
}


/* =========================================================
   EASTER EGGS
========================================================= */

const easterEggWords = [
    "Bashtah",
    "Muaak",
    "Lov You Bakish",
    "<3Mi Panchocha"
];

let easterEggs = [];


function createEasterEgg() {

    /*
        Muy poco frecuentes.
    */

    if (Math.random() > 0.003) {
        return;
    }

    const text =
        easterEggWords[
            Math.floor(
                Math.random() *
                easterEggWords.length
            )
        ];

    easterEggs.push({

        text,

        x:
            Math.random() *
            width,

        y:
            Math.random() *
            height,

        life: 0,

        maxLife:
            180 +
            Math.random() * 250,

        alpha: 0
    });
}


function drawEasterEggs() {

    ctx.save();

    ctx.font =
        `${width < 600 ? 11 : 15}px monospace`;

    for (
        let i = easterEggs.length - 1;
        i >= 0;
        i--
    ) {

        const egg =
            easterEggs[i];

        egg.life++;

        const progress =
            egg.life /
            egg.maxLife;

        if (progress < 0.2) {

            egg.alpha =
                progress / 0.2;

        } else if (progress > 0.75) {

            egg.alpha =
                1 -
                (
                    (progress - 0.75) /
                    0.25
                );

        } else {

            egg.alpha = 1;
        }

        ctx.fillStyle =
            `rgba(214, 0, 255, ${egg.alpha * 0.65})`;

        ctx.shadowColor =
            "#b000ff";

        ctx.shadowBlur = 10;

        ctx.fillText(
            egg.text,
            egg.x,
            egg.y
        );

        if (
            egg.life >=
            egg.maxLife
        ) {

            easterEggs.splice(i, 1);
        }
    }

    ctx.restore();
}


/* =========================================================
   CORAZÓN MATEMÁTICO
========================================================= */

let heartTargets = [];

let heartParticles = [];


function heartFunction(t) {

    const x =
        16 *
        Math.pow(
            Math.sin(t),
            3
        );

    const y =
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t);

    return {
        x,
        y
    };
}


/* =========================================================
   CREAR CORAZÓN
========================================================= */

function createHeartTargets() {

    heartTargets = [];

    const particleCount =
        width < 600
            ? 280
            : 520;

    const scale =
        Math.min(
            width,
            height
        ) *
        (
            width < 600
                ? 0.017
                : 0.022
        );

    for (
        let i = 0;
        i < particleCount;
        i++
    ) {

        const t =
            (
                i /
                particleCount
            ) *
            Math.PI *
            2;

        const heart =
            heartFunction(t);

        const targetX =
            width / 2 +
            heart.x *
            scale;

        const targetY =
            height / 2 -
            heart.y *
            scale;

        heartTargets.push({

            x: targetX,

            y: targetY
        });
    }

    createHeartParticles();
}


/* =========================================================
   CREAR PARTÍCULAS
========================================================= */

function createHeartParticles() {

    heartParticles = [];

    for (
        let i = 0;
        i < heartTargets.length;
        i++
    ) {

        const target =
            heartTargets[i];

        heartParticles.push({

            x:
                Math.random() *
                width,

            y:
                Math.random() *
                height,

            targetX:
                target.x,

            targetY:
                target.y,

            size:
                width < 600
                    ? 8
                    : 10,

            delay:
                Math.random() *
                0.8
        });
    }
}


/* =========================================================
   EASING
========================================================= */

function easeInOutCubic(t) {

    return t < 0.5

        ? 4 * t * t * t

        : 1 -
          Math.pow(
              -2 * t + 2,
              3
          ) / 2;
}


/* =========================================================
   DIBUJAR CORAZÓN
========================================================= */

function drawHeart(now) {

    ctx.clearRect(
        0,
        0,
        width,
        height
    );

    const elapsed =
        now -
        startTime;

    /*
        Los primeros 2 segundos
        solamente vemos código.
    */

    if (
        elapsed <
        HEART_DELAY
    ) {

        return;
    }

    const formationElapsed =
        elapsed -
        HEART_DELAY;

    heartFormation =
        Math.min(
            formationElapsed /
            FORMATION_TIME,
            1
        );

    const eased =
        easeInOutCubic(
            heartFormation
        );


    /* =========================
       CORAZÓN TERMINADO
    ========================= */

    if (
        heartFormation >= 1 &&
        !heartFinished
    ) {

        heartFinished = true;

        document
            .getElementById("message")
            .classList.add("show");
    }


    /*
        Giro continuo.
        Sin latido.
        Sin rebote.
        Sin zoom.
    */

    if (heartFinished) {

        rotation += 0.006;
    }


    ctx.save();

    ctx.translate(
        width / 2,
        height / 2
    );


    /*
        Simulación de giro 3D.
    */

    const spin =
        Math.cos(rotation);

    ctx.scale(
        spin,
        1
    );


    /* =========================
       PARTÍCULAS
    ========================= */

    for (
        let i = 0;
        i < heartParticles.length;
        i++
    ) {

        const particle =
            heartParticles[i];

        const target =
            heartTargets[i];


        /*
            Formación progresiva
        */

        let progress =
            Math.max(
                0,
                Math.min(
                    1,
                    (
                        eased -
                        particle.delay *
                        0.25
                    ) /
                    0.75
                )
            );


        /*
            Posición inicial
        */

        const startX =
            particle.x -
            width / 2;

        const startY =
            particle.y -
            height / 2;


        /*
            Posición final
        */

        const finalX =
            target.x -
            width / 2;

        const finalY =
            target.y -
            height / 2;


        /*
            Movimiento
        */

        const x =
            startX +
            (
                finalX -
                startX
            ) *
            progress;

        const y =
            startY +
            (
                finalY -
                startY
            ) *
            progress;


        /*
            Una vez formado,
            queda completamente fijo
            respecto al corazón.
        */

        const drawX =
            heartFinished
                ? finalX
                : x;

        const drawY =
            heartFinished
                ? finalY
                : y;


        ctx.save();

        ctx.translate(
            drawX,
            drawY
        );


        /*
            BAKISH DEL CORAZÓN
        */

        ctx.font =
            `bold ${
                particle.size
            }px monospace`;

        ctx.textAlign =
            "center";

        ctx.textBaseline =
            "middle";


        /*
            MORADO
        */

       ctx.fillStyle =
    "#ff1744";

      ctx.shadowColor =
    "#ff1744";

        ctx.shadowBlur =
            heartFinished
                ? 7
                : 5;


        ctx.fillText(
            "BAKISH",
            0,
            0
        );

        ctx.restore();
    }

    ctx.restore();
}


/* =========================================================
   ANIMACIÓN PRINCIPAL
========================================================= */

function animate(now) {

    drawBackground();

    createEasterEgg();

    drawEasterEggs();

    drawHeart(now);

    requestAnimationFrame(
        animate
    );
}


/* =========================================================
   INICIO
========================================================= */

resizeCanvas();

createColumns();

window.addEventListener(
    "resize",
    createColumns
);

requestAnimationFrame(
    animate
);
