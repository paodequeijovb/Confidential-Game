// SENHA

const CORRECT_PASSWORD = "09012010";

// LOGIN

function createAccount() {

    const password =
        document.getElementById("password").value;

    const error =
        document.getElementById("error");

    if(password !== CORRECT_PASSWORD){

        error.textContent =
        "Senha incorreta.";

        return;
    }

    document
        .getElementById("login-screen")
        .classList.add("hidden");

    document
        .getElementById("game-screen")
        .classList.remove("hidden");
}

// BOTÃO VERMELHO

function startGame(){

    document
        .getElementById("game-screen")
        .classList.add("hidden");

    document
        .getElementById("loading-screen")
        .classList.remove("hidden");

    const messages = [
        "Carregando memórias...",
        "Reunindo momentos especiais...",
        "Buscando lembranças...",
        "Preparando surpresa...",
        "Quase pronto..."
    ];

    let progress = 0;
    let msgIndex = 0;

    const progressBar =
        document.getElementById("progress");

    const loadingText =
        document.getElementById("loadingText");

    const interval = setInterval(() => {

        progress += 2;

        progressBar.style.width =
        progress + "%";

        if(progress % 20 === 0 &&
           msgIndex < messages.length){

            loadingText.textContent =
            messages[msgIndex];

            msgIndex++;
        }

        if(progress >= 100){

            clearInterval(interval);

            document
                .getElementById("loading-screen")
                .classList.add("hidden");

            document
                .getElementById("surprise-screen")
                .classList.remove("hidden");

            startLoveEffects();
            calculateDaysTogether();
            playMusic();
        }

    }, 80);
}

// CONTADOR

function calculateDaysTogether(){

    const startDate =
        new Date("2025-09-02");

    const today =
        new Date();

    const diff =
        today - startDate;

    const days =
        Math.floor(
            diff /
            (1000 * 60 * 60 * 24)
        );

    document
        .getElementById("daysCounter")
        .innerHTML =
        `❤️ ${days} dias juntos ❤️`;
}

// MENSAGEM SECRETA

function showSecret(){

    const message =
    document.getElementById(
        "secretMessage"
    );

    message.innerHTML =
    `
    Clara Vitória ❤️<br><br>

    Se você chegou até aqui,
    significa que encontrou
    todas as memórias que eu
    queria guardar para você.

    Obrigado por cada sorriso,
    cada conversa e cada momento.

    Eu te amo.
    `;
}

// MÚSICA

function playMusic(){

    const music =
    document.getElementById(
        "bgMusic"
    );

    if(music){

        music.volume = 0.4;

        music.play()
        .catch(() => {
            console.log(
                "Aguardando interação do usuário."
            );
        });
    }
}

// CHUVA DE CORAÇÕES

function createHeart(){

    const heart =
    document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left =
    Math.random() * 100 + "vw";

    heart.style.fontSize =
    (20 + Math.random() * 25)
    + "px";

    heart.style.animationDuration =
    (4 + Math.random() * 4)
    + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);
}

function startLoveEffects(){

    setInterval(() => {

        createHeart();

    }, 600);
}

// EFEITO NAS FOTOS

document.addEventListener(
"click",
function(e){

    if(
        e.target.tagName === "IMG"
    ){

        const phrases = [

            "Uma das minhas fotos favoritas ❤️",

            "Esse momento foi especial ✨",

            "Sempre vou lembrar disso ❤️",

            "Você estava linda aqui 🌹",

            "Mais uma memória incrível ❤️"
        ];

        const randomPhrase =

        phrases[
            Math.floor(
                Math.random()
                * phrases.length
            )
        ];

        alert(randomPhrase);
    }
});

// ESTRELAS EXTRA

window.addEventListener(
"load",
() => {

    for(let i = 0; i < 100; i++){

        const star =
        document.createElement("div");

        star.style.position =
        "fixed";

        star.style.width =
        "2px";

        star.style.height =
        "2px";

        star.style.background =
        "white";

        star.style.left =
        Math.random() * 100
        + "vw";

        star.style.top =
        Math.random() * 100
        + "vh";

        star.style.opacity =
        Math.random();

        star.style.pointerEvents =
        "none";

        document.body.appendChild(
            star
        );
    }
});