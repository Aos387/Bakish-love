/* =========================================================
   BAKISH <3
   Código romántico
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

window.addEventListener("resize", resizeCanvas);


/* =========================================================
   CONFIGURACIÓN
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
    "function",
    "return",
    "if",
    "else",
    "true",
    "false",
    "null",
    "LOVE",
    "BAKISH",
    "Para El Amor No Existe Distancia",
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

    const fontSize = width < 600 ? 13 : 16;

    const columnCount = Math.floor(width / fontSize);

    for (let i = 0; i < columnCount; i++) {

        columns.push({
            x: i * fontSize,

            y: Math.random() * height,

            speed:
                (Math.random() * 1.8) +
                (width < 600 ? 0.5 : 0.8),

            length:
                Math.floor(Math.random() * 12) + 4,

            opacity:
                Math.random() * 0.55 + 0.15,

            delay:
                Math.random() * 3000
        });
    }
}

function drawBackground() {

    /*
        Dejamos una pequeña estela para que
        el código parezca realmente caer.
    */

    bg.fillStyle = "rgba(5, 0, 8, 0.16)";

    bg.fillRect(0, 0, width, height);

    const fontSize = width < 600 ? 13 : 16;

    bg.font = `${fontSize}px monospace`;

    for (const column of columns) {

        for (let i = 0; i < column.length; i++) {

            const y =
                column.y -
                i * fontSize;

            if (y < 0 || y > height) continue;

            const character =
                codeCharacters[
                    Math.floor(
                        Math.random() *
                        codeCharacters.length
                    )
                ];

            const brightness =
                column.opacity *
                (1 - i / column.length);

            /*
                Color morado del código
            */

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
            column.length * fontSize >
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

    for (let i = easterEggs.length - 1; i >= 0; i--) {

        const egg = easterEggs[i];

        egg.life++;

        const progress =
            egg.life / egg.maxLife;

        /*
            Fade in / fade out
        */

        if (progress < 0.2) {

            egg.alpha =
                progress / 0.2;

        } else if (progress > 0.75) {

            egg.alpha =
                1 -
                ((progress - 0.75) / 0.25);

        } else {

            egg.alpha = 1;
        }

        ctx.fillStyle =
            `rgba(214, 0, 255, ${egg.alpha * 0.65})`;

        ctx.shadowColor = "#b000ff";

        ctx.shadowBlur = 10;

        ctx.fillText(
            egg.text,
            egg.x,
            egg.y
        );

        if (egg.life >= egg.maxLife) {

            easterEggs.splice(i, 1);
        }
    }

    ctx.restore();
}


/* =========================================================
   CORAZÓN
========================================================= */

let heartTargets = [];
let heartParticles = [];


/*
    Ecuación matemática del corazón.

    x = 16 sin³(t)
    y = 13 cos(t)
        - 5 cos(2t)
        - 2 cos(3t)
        - cos(4t)
*/

function heartFunction(t) {

    const x =
        16 *
        Math.pow(Math.sin(t), 3);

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


function createHeartTargets() {

    heartTargets = [];

    /*
        Más partículas en ordenador,
        menos en móvil para mantener fluidez.
    */

    const particleCount =
        width < 600
            ? 280
            : 520;

    /*
        Escala adaptativa
    */

    const scale =
        Math.min(width, height) *
        (width < 600 ? 0.017 : 0.022);

    for (let i = 0; i < particleCount; i++) {

        const t =
            (i / particleCount) *
            Math.PI *
            2;

        /*
            Un poco de variación para que
            no parezca una línea perfecta.
        */

        const heart =
            heartFunction(t);

        /*
            Posición final
        */

        const targetX =
            width / 2 +
            heart.x * scale;

        const targetY =
            height / 2 -
            heart.y * scale;

        heartTargets.push({

            x: targetX,

            y: targetY,

            rotationOffset:
                Math.random() *
                Math.PI *
                2
        });
    }

    createHeartParticles();
}


/* =========================================================
   PARTÍCULAS DEL CORAZÓN
========================================================= */

function createHeartParticles() {

    heartParticles = [];

    for (let i = 0; i < heartTargets.length; i++) {

        const target =
            heartTargets[i];

        heartParticles.push({

            x:
                width / 2 +
                (Math.random() - 0.5) *
                width,

            y:
                height / 2 +
                (Math.random() - 0.5) *
                height,

            targetX: target.x,

            targetY: target.y,

            size:
                width < 600
                    ? 9
                    : 11,

            rotation:
                Math.random() *
                Math.PI *
                2,

            delay:
                Math.random() *
                0.8,

            random:
                Math.random()
        });
    }
}


/* =========================================================
   INTERPOLACIÓN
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
        now - startTime;

    /*
        Antes de los 2 segundos
        no aparece el corazón.
    */

    if (elapsed < HEART_DELAY) {

        return;
    }

    /*
        Progreso de formación
    */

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

    /*
        Cuando termina:
        empieza la rotación.
    */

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
        Rotación lenta y continua.
    */

    if (heartFinished) {

        rotation += 0.006;
    }

    ctx.save();

    /*
        Centro del corazón
    */

    ctx.translate(
        width / 2,
        height / 2
    );

    /*
        Rotación 3D simulada.

        Usamos escala horizontal para
        crear sensación de giro.
    */

    const spin =
        Math.cos(rotation);

    const perspective =
        0.25 +
        Math.abs(spin) * 0.75;

    ctx.scale(
        spin,
        1
    );

    /*
        Volvemos a trasladar
        las partículas respecto al centro.
    */

    for (let i = 0; i < heartParticles.length; i++) {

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
                    (eased -
                        particle.delay *
                        0.25)
                    /
                    0.75
                )
            );

        /*
            Movimiento hacia el corazón
        */

        const x =
            particle.x +
            (
                target.x -
                width / 2 -
                particle.x +
                width / 2
            ) *
            progress;

        const y =
            particle.y +
            (
                target.y -
                height / 2 -
                particle.y +
                height / 2
            ) *
            progress;

        /*
            Cuando ya está formado,
            usamos su posición final.
        */

        const finalX =
            target.x -
            width / 2;

        const finalY =
            target.y -
            height / 2;

        let drawX =
            heartFinished
                ? finalX
                : x - width / 2;

        let drawY =
            heartFinished
                ? finalY
                : y - height / 2;

        /*
            Pequeña profundidad falsa.
        */

        const depth =
            heartFinished
                ? 0.8 +
                  0.2 *
                  Math.abs(spin)
                : 1;

        ctx.save();

        ctx.translate(
            drawX,
            drawY
        );

        ctx.scale(
            depth,
            depth
        );

        /*
            Texto BAKISH
        */

        ctx.font =
            `bold ${particle.size}px monospace`;

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillStyle =
            "#ff1744";

        ctx.shadowColor =
            "#ff003c";

        ctx.shadowBlur =
            heartFinished
                ? 8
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
   LOOP PRINCIPAL
========================================================= */

function animate(now) {

    /*
        Fondo
    */

    drawBackground();

    /*
        Easter eggs
    */

    createEasterEgg();

    drawEasterEggs();

    /*
        Corazón
    */

    drawHeart(now);

    requestAnimationFrame(
        animate
    );
}


/* =========================================================
   INICIALIZACIÓN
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
