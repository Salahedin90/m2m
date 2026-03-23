

document.addEventListener('DOMContentLoaded', function() {
   
    const thumbnails = document.querySelectorAll('.photoBox img');
    const gameImgs = document.querySelectorAll('.photoBox img[data-series]'); 
    const gamePopup = document.getElementById('gamePopup');
    const popupVideo = document.getElementById('popupVideo');
    const popupTitle = document.getElementById('popupTitle');
    const closeButton = document.querySelector('.close-button');
    const popupMain = document.getElementById('popupMain');

    
    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', () => {
           
            const videoSrc = thumbnail.getAttribute('data-video');
            const videoTitle = thumbnail.getAttribute('alt');

            if (videoSrc) {
                
                popupVideo.src = videoSrc;
                popupTitle.textContent = videoTitle;

                gamePopup.style.display = 'flex';
                
                popupVideo.load();
            } else {
                console.error('Geen video pad gevonden voor:', videoTitle);
            }
        });
    });

    // Event listeners voor series afbeeldingen
    gameImgs.forEach((img) => {
        img.addEventListener('click', () => {
            // Verkrijg de titel van de serie
            const seriesTitle = img.getAttribute('data-series');
            // Zoek het pad naar de video
            const videoFile = seriesTrailers[seriesTitle];

            if (!videoFile) {
                console.error('Geen video gevonden voor serie:', seriesTitle);
                return;
            }

            // Maak de popup zichtbaar
            gamePopup.style.display = 'flex';

            // Reset video source en titel
            popupVideo.src = videoFile;
            popupTitle.textContent = seriesTitle;

            // Start het laden van de video
            popupVideo.load();
        });
    });

    // Functie om de popup te sluiten en video te stoppen
    function closePopup() {
        gamePopup.style.display = 'none';
        if (popupVideo) {
            popupVideo.pause();
            popupVideo.currentTime = 0;
            popupVideo.src = '';
        }
    }

    // Sluit popup wanneer op de sluitknop wordt geklikt
    closeButton.addEventListener('click', closePopup);

    // Sluit popup wanneer er buiten de inhoud wordt geklikt
    gamePopup.addEventListener('click', (event) => {
        if (event.target === gamePopup) {
            closePopup();
        }
    });

    // Error handling voor video laden
    popupVideo.addEventListener('error', function() {
        console.error('Fout bij het laden van de video:', popupVideo.src);
        popupTitle.textContent = 'Error: Video kon niet worden geladen';
    });

    // Toetsenbord toegankelijkheid
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && gamePopup.style.display === 'flex') {
            closePopup();
        }
    });

    // Video controls
    popupVideo.addEventListener('ended', () => {
        popupVideo.currentTime = 0;
    });

    // Voorkom dat de video buiten de popup speelt
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && popupVideo.played.length > 0) {
            popupVideo.pause();
        }
    });
});