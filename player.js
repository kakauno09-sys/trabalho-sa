console.log("PLAYER CARREGADO");


let player;

function onYouTubeIframeAPIReady() {

    player = new YT.Player('youtube-player', {
        width: '1',
        height: '1',
        videoId: '',
        playerVars: {
            autoplay: 0,
            controls: 0,
            rel: 0
        }
    });

    console.log("PLAYER YOUTUBE CRIADO");
}

function tocarMusica(
    videoId,
    titulo,
    artista,
    thumbnail
){

    player.loadVideoById(videoId);

    setTimeout(() => {
        player.playVideo();
    }, 500);

    document.getElementById(
        "player-titulo"
    ).innerText = titulo;

    document.getElementById(
        "player-artista"
    ).innerText = artista;

    document.getElementById(
        "player-capa"
    ).src = thumbnail;

    // Atualizar estado do botão
    atualizarIconePlayPause();

}

function atualizarIconePlayPause() {
    const iconElement = document.getElementById("icone-play-pause");
    if (!iconElement || !player) return;

    const playerState = player.getPlayerState();
    // YT.PlayerState.PLAYING = 1
    // YT.PlayerState.PAUSED = 2
    
    if (playerState === 1) {
        // Está tocando
        iconElement.innerText = "pause";
        iconElement.parentElement.classList.add('animate-pulse-slow');
    } else {
        // Pausado ou parado
        iconElement.innerText = "play_arrow";
        iconElement.parentElement.classList.remove('animate-pulse-slow');
    }
}

function playPauseMusica() {
    console.log("playPauseMusica chamado");
    console.log("player:", player);
    
    if (!player) {
        console.error("Player não inicializado");
        return;
    }

    const playerState = player.getPlayerState();
    console.log("playerState:", playerState);
    console.log("Estados: -1=unstarted, 0=ended, 1=playing, 2=paused, 3=buffering, 5=video cued");
    
    const iconElement = document.getElementById("icone-play-pause");
    console.log("iconElement:", iconElement);

    // YT.PlayerState.PLAYING = 1
    if (playerState === 1) {
        // Está tocando, então pausa
        console.log("Pausando...");
        player.pauseVideo();
        setTimeout(() => {
            iconElement.innerText = "play_arrow";
            iconElement.parentElement.classList.remove('animate-pulse-slow');
        }, 100);
    } else {
        // Pausado, parado ou não inicializado - toca
        console.log("Tocando...");
        player.playVideo();
        setTimeout(() => {
            iconElement.innerText = "pause";
            iconElement.parentElement.classList.add('animate-pulse-slow');
        }, 100);
    }
}