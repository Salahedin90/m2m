// Het object met de video paden voor de series
const seriesTrailers = {
    'Dragon Ball z': '../../media/seriestrailers/1737549148.6468046_ytshorts.savetube.me.mp4', 
    'Prison break': '../../media/seriestrailers/1737548360.8329523_ytshorts.savetube.me.mp4',
    'South park': '../../media/seriestrailers/1737549317.2314582_ytshorts.savetube.me.mp4',
    'Stranger things': '../../media/seriestrailers/1737549385.3539255_ytshorts.savetube.me.mp4',
    'Squid Game': '../../media/seriestrailers/1737549453.69707_ytshorts.savetube.me.mp4',
    'Family guy': '../../media/seriestrailers/1737549524.7275977_ytshorts.savetube.me.mp4'
};

// Selecteer de afbeeldingen van de series in de grid
const gameImgs = document.querySelectorAll('.photoBox img');
// Het pop-up element
const gamePopup = document.getElementById('gamePopup');
// De sluitknop
const closeButton = document.querySelector('.close-button');
// Het hoofd inhoudselement van de pop-up
const popupMain = document.getElementById('popupMain');

// Voeg een click-event toe aan elke afbeelding
gameImgs.forEach((img) => {
    img.addEventListener('click', () => {
        // Verkrijg de titel van de afbeelding (alt-tekst)
        const imgTitle = img.alt;
        // Zoek het pad naar de video in het object seriesTrailers
        const videoFile = seriesTrailers[imgTitle];

        
        if (!videoFile) {
            console.error('Geen video gevonden voor:', imgTitle);
         
            return;
        }

        // Maak de pop-up zichtbaar
        gamePopup.style.display = 'flex';

        // Maak het video-element aan
        const videoElement = document.createElement('video');
        videoElement.setAttribute('controls', 'true'); // Voeg de video controls toe
        videoElement.setAttribute('src', videoFile);  // Zet de video source naar het juiste bestand

        // Event listener voor wanneer er een fout is met het laden van de video
        videoElement.onerror = function () {
            console.error('Er is een fout met het video-bestand:', videoFile);
        };

        // Maak de titel voor de pop-up
        const titleElement = document.createElement('h2');
        titleElement.innerText = imgTitle;
        titleElement.style.color = '#fff';

        // Maak de pop-up inhoud leeg en voeg de video en titel toe
        popupMain.innerHTML = '';  // Verwijder alles wat er al in de pop-up staat
        popupMain.appendChild(videoElement);
        popupMain.appendChild(titleElement);
    });
});

// Sluit de pop-up wanneer de sluitknop wordt ingedrukt
closeButton.addEventListener('click', () => {
    gamePopup.style.display = 'none';
});

// Sluit de pop-up als er buiten de inhoud wordt geklikt
gamePopup.addEventListener('click', (event) => {
    if (event.target.id === 'gamePopup') {
        gamePopup.style.display = 'none';
    }
});
