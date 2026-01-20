let noClickCount = 0;
let noScale = 1;
let neverMadCount = 0;

const noSteps = [
    { text: "ama amaaa ben sensizzz😔", gif: "https://media.giphy.com/media/OPU6wzx8JrHna/giphy.gif" },
    { text: "hala kırgınmısın🥺", gif: "https://scontent.cdninstagram.com/v/t51.82787-15/514444068_17883487008329045_7899930084695890727_n.png?_nc_cat=100&ccb=7-5&oh=00_AfoQk57BVLKI2nF1X9FE1oh9s0cCaBVHqNaw9qYP4F2BBg&oe=6975282D" },
    { text: "Tekrar düşün 🤔", gif: "https://scontent.cdninstagram.com/v/t51.82787-15/525136425_17845344663538050_5892529528312202474_n.png?_nc_cat=102&ccb=7-5&oh=00_Afqts4P2vspRap4Po-UHvoXjJhJBE7BnLiF8GKDDo70ifg&oe=69752C51" },
    { text: "Bi’ daha düşün!!!!!", gif: "https://scontent.cdninstagram.com/v/t51.82787-15/551563890_17916359508188285_9086142779251124768_n.png?_nc_cat=101&ccb=7-5&oh=00_AfpenYr6Z39qxzXa3LPPBKtvgf6CdCfmxcoRb2HKBmobHg&oe=697538B7" },
    { text: "Son kararın mı? 😶", gif: "https://media.giphy.com/media/ROF8OQvDmxytW/giphy.gif" }
];

const initialGif = "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExNmF1ZnFkNDRxbTdoa3BjNmIyZ2NscXU1d3J3aGwwbmdmZzV3cGw3NiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ZYVRi2NaY5WUdhRMTx/giphy.gif";

window.onload = function() {
    document.getElementById("gifArea").innerHTML = `<img src="${initialGif}" alt="romantic gif">`;
};

// Çiçek Yağmuru Fonksiyonu
function startRain() {
    const emojis = ['💖', '🌹', '✨', '🌸', '💘', '🌷', '❤️'];
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'emoji-particle';
            particle.innerText = emojis[Math.floor(Math.random() * emojis.length)];
            particle.style.left = Math.random() * 100 + 'vw';
            particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
            particle.style.opacity = Math.random();
            document.body.appendChild(particle);
            setTimeout(() => particle.remove(), 5000);
        }, i * 100);
    }
}

// Evet Butonuna Basınca
function yesClicked() {
    startRain();
    document.getElementById("title").innerText = "Benimle barışacağını biliyordum 💖🥰";
    document.getElementById("subtitle").innerText = "İyi ki varsın, her şeyim 😘";
    document.getElementById("gifArea").innerHTML = `<img src="https://media.tenor.com/V3_Cfq_RhrMAAAAM/hunter-x-hunter.gif" alt="love gif" style="width: 350px;">`;
    document.querySelector(".buttons").style.display = "none";
}

// Hiç Küsmedik Butonuna Basınca
function neverMadClicked() {
    neverMadCount++;
    const neverBtn = document.getElementById("neverMadBtn");

    if (neverMadCount === 1) {
        neverBtn.innerText = "Gerçekten mi? 🥺";
    } else {
        startRain();
        document.getElementById("title").innerText = "Seni çok seviyorum! ❤️";
        document.getElementById("subtitle").innerText = "Dünyanın en tatlı sevgilisi... 🥰";
        document.querySelector(".buttons").style.display = "none";
        document.getElementById("gifArea").innerHTML = `<img src="https://media.tenor.com/V3_Cfq_RhrMAAAAM/hunter-x-hunter.gif" alt="love gif" style="width: 450px;">`;
    }
}

// Hayır Butonuna Basınca
function noClicked() {
    noClickCount++;
    if (noClickCount <= noSteps.length) {
        document.getElementById("subtitle").innerText = noSteps[noClickCount - 1].text;
        document.getElementById("gifArea").innerHTML = `<img src="${noSteps[noClickCount - 1].gif}" alt="gif">`;
    }
    noScale -= 0.12;
    if (noScale < 0.4) noScale = 0.4;

    if (noClickCount >= 3 && noClickCount < 6) {
        const x = Math.random() * 400 - 200;
        const y = Math.random() * 400 - 200;
        document.getElementById("noBtn").style.transform = `translate(${x}px, ${y}px) scale(${noScale})`;
    } else {
        document.getElementById("noBtn").style.transform = `scale(${noScale})`;
    }

    if (noClickCount >= 6) {
        document.getElementById("noBtn").style.display = "none";
        document.getElementById("yesBtn").innerText = "BAŞKA ÇAREN KALMADI BASS ARTIKK😤😤";
    }
}