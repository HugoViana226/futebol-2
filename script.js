document.addEventListener('DOMContentLoaded', () => {
    const topicCards = document.querySelectorAll('.topic-card');
    const modal = document.getElementById('detail-modal');
    const closeButton = document.querySelector('.close-button');
    const modalTitle = document.getElementById('modal-title');
    const modalText = document.getElementById('modal-text');
    const modalImage = document.getElementById('modal-image');
    const body = document.body;
    const footballBall = document.getElementById('football-ball');

    const topicDetails = {
        origem: {
            title: 'Origens Antigas do Futebol',
            text: 'A história dos jogos com bola remonta a civilizações antigas na China (Cuju), Grécia (Episkyros) e Roma (Harpastum). Embora não fossem o futebol que conhecemos, eles compartilhavam a ideia de chutar uma bola e competir em equipe.',
            image: 'https://via.placeholder.com/600x400?text=Cuju+Antigo'
        },
        inglaterra: {
            title: 'O Nascimento do Futebol Moderno',
            text: 'O futebol como o conhecemos começou a tomar forma na Inglaterra do século XIX. As diferentes regras praticadas em escolas e universidades levaram à criação da Football Association (FA) em 1863, padronizando o esporte e separando-o do rugby.',
            image: 'https://via.placeholder.com/600x400?text=Regras+Inglesas'
        },
        copa: {
            title: 'As Primeiras Copas do Mundo',
            text: 'A ideia de um torneio internacional de futebol foi impulsionada por Jules Rimet, e a primeira Copa do Mundo FIFA foi realizada no Uruguai em 1930, com 13 seleções participantes. O Uruguai se tornou o primeiro campeão mundial.',
            image: 'https://via.placeholder.com/600x400?text=Copa+Uruguai+1930'
        },
        brasil: {
            title: 'O Futebol no Brasil: Paixão Nacional',
            text: 'O futebol chegou ao Brasil no final do século XIX, trazido por Charles Miller. Rapidamente, conquistou o país e se tornou uma paixão nacional, revelando craques como Pelé, Garrincha, Zico, Ronaldo e muitos outros que marcaram a história do esporte.',
            image: 'https://via.placeholder.com/600x400?text=Charles+Miller'
        },
        evolucao: {
            title: 'Evolução, Táticas e Inovações',
            text: 'Ao longo do tempo, o futebol evoluiu taticamente, com a criação de sistemas de jogo como o 4-4-2, 4-3-3, entre outros. A tecnologia (VAR, linha do gol) e a globalização transformaram o esporte, que hoje é jogado e seguido em todos os cantos do planeta.',
            image: 'https://via.placeholder.com/600x400?text=Evolucao+Tatica'
        }
    };

    function showModal(topic) {
        const details = topicDetails[topic];
        if (details) {
            modalTitle.textContent = details.title;
            modalText.textContent = details.text;
            modalImage.src = details.image;
            modalImage.alt = details.title;
            modal.style.display = 'flex';
            body.style.overflow = 'hidden';
        }
    }

    function closeModal() {
        modal.style.display = 'none';
        body.style.overflow = 'auto';
    }

    topicCards.forEach(card => {
        card.addEventListener('click', () => {
            const topic = card.dataset.topic;
            showModal(topic);
        });
    });

    closeButton.addEventListener('click', closeModal);
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Efeito Parallax no fundo e bola de futebol seguindo o mouse
    document.addEventListener('mousemove', (event) => {
        // Parallax no fundo
        const mouseX = (window.innerWidth / 2 - event.clientX) / 50;
        const mouseY = (window.innerHeight / 2 - event.clientY) / 50;
        body.style.backgroundPosition = `calc(50% + ${mouseX}px) calc(50% + ${mouseY}px)`;

        // Bola de futebol seguindo o cursor
        footballBall.style.left = `${event.clientX}px`;
        footballBall.style.top = `${event.clientY}px`;
        footballBall.style.display = 'block'; // Mostra a bola ao mover o mouse
    });

    // Esconde a bola quando o mouse sai da janela
    document.addEventListener('mouseleave', () => {
        footballBall.style.display = 'none';
    });

    // Efeito para os cartões seguirem o mouse (mantido do exemplo anterior)
    topicCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;

            const xRotation = (0.5 - y) * 20;
            const yRotation = (x - 0.5) * 20;

            card.style.transform = `perspective(1000px) rotateX(${xRotation}deg) rotateY(${yRotation}deg) scale(1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
    });

    // Opcional: Tentar reproduzir áudio com interação inicial do usuário
    // const backgroundAudio = document.getElementById('background-audio');
    // if (backgroundAudio) {
    //     document.body.addEventListener('click', () => {
    //         if (backgroundAudio.paused) {
    //             backgroundAudio.play().catch(e => console.log("Erro ao tocar áudio:", e));
    //         }
    //     }, { once: true }); // Executa apenas uma vez
    // }
});
