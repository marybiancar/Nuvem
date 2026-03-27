const cloud = document.querySelector('.cloud');
const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';

function createFallingLetter() {
    const letter = document.createElement('div');
    letter.classList.add('letter');
    
    // Escolhe uma letra aleatória
    letter.innerText = characters.charAt(Math.floor(Math.random() * characters.length));

    // Define a área de surgimento (dentro dos limites da nuvem)
    const rect = cloud.getBoundingClientRect();
    const posX = rect.left + Math.random() * rect.width;
    const posY = rect.bottom - 10;

    letter.style.left = `${posX}px`;
    letter.style.top = `${posY}px`;

    document.body.appendChild(letter);

    // Lógica de queda
    let currentY = posY;
    const targetY = window.innerHeight - 40; // Para um pouco antes do fim da tela
    const speed = 1.5 + Math.random() * 3.5;

    function fall() {
        if (currentY < targetY) {
            currentY += speed;
            letter.style.top = `${currentY}px`;
            requestAnimationFrame(fall);
        } else {
            // Quando toca o chão
            letter.style.top = `${targetY}px`;
            
            // Efeito opcional: a letra desaparece após 1 segundo no chão
            setTimeout(() => {
                letter.style.opacity = '0';
                setTimeout(() => letter.remove(), 500);
            }, 1000);
        }
    }

    requestAnimationFrame(fall);
}

// Cria uma nova letra a cada 100 milissegundos
setInterval(createFallingLetter, 100);