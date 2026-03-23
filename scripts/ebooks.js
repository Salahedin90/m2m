// Selecteer pop-up-elementen
const popupBackground = document.getElementById("popupBackground1");
const popupText = document.getElementById("popupText");
const popupClose = document.getElementById("popupClose1");

// Array met informatie
const books = [
    { title: "Het leven van een loser", info: "Greg Heffley is een typische tiener die niet veel beter weet dan hoe hij zijn weg kan vinden door het dagelijkse middelbare schoolleven. Maar het wordt allemaal erger wanneer hij in de 'grote mensenwereld' terechtkomt, een plek die Greg absoluut niet kan begrijpen. Hij probeert zich te navigeren door middel van humor, maar zijn acties leiden vaak tot chaotische situaties. Het leven van een loser is een grappig en herkenbaar verhaal over volwassen worden, vriendschappen, en de strijd om je eigen plaats te vinden in de wereld." },
    { title: "Het dagboek van een muts", info: "Nikki Maxwell is een 14-jarig meisje dat probeert haar weg te vinden op de middelbare school. Als de dochter van een eigenaar van een chique hotel krijgt ze al snel te maken met pesterijen en haar eigen onzekerheden. Het boek volgt haar avonturen, de ups en downs van haar leven als tiener, en haar pogingen om haar liefde voor een jongen genaamd Brandon te begrijpen. Het dagboek van een muts is een humoristische kijk op de middelbare schoolervaring en de worstelingen van een jong meisje." },
    { title: "Harry Potter", info: "Harry Potter, een jongen die opgroeit bij zijn gemene tante en oom, ontdekt op zijn elfde verjaardag dat hij een tovenaar is. Hij krijgt een uitnodiging om naar de toverschool Zweinstein te gaan, waar hij leert over magie, vriendschappen en vijanden. Samen met zijn nieuwe vrienden Ron en Hermelien beleeft Harry spannende avonturen, waaronder de zoektocht naar de magische Steen der Wijzen. Dit boek is het begin van een epische reis in de magische wereld van Harry Potter, waarin hij het moet opnemen tegen de duistere tovenaar Voldemort." },
    {title: "The lord of the rings", info:"the lord of the rings gaat over frodo een hobbit die een gevaarlijke ring moet vernietigen die de duistere heerser sauron wil gebruiken om de wereld te veroveren samen met zijn vrienden en bondgenoten gaat hij op reis naar mount doom waar de ring vernietigd kan worden onderweg komen ze vijanden en obstakels tegen zoals orks nazgûl en verleiding maar ook vriendschap en moed helpen ze om door te gaan"},
    { title: "De waanzinnige boomhut", info:  "Andy en Terry wonen in een boomhut met 13 verdiepingen, maar dat is lang niet genoeg voor hen. Ze willen meer, dus bouwen ze gewoon 13 extra verdiepingen om een nog grotere boomhut te creëren. Het resultaat is een waanzinnige wereld waarin de jongens allerlei avonturen beleven, van het vechten tegen monsters tot het creëren van de gekste uitvindingen. Dit boek is een humoristische en fantasierijke reis door de verbeelding van twee grappige jongens."     },
    {title: "Sjake en de chocoladefabriek", info: "Sjakie woont in een arm gezin, maar zijn geluk verandert wanneer hij een gouden ticket vindt voor een rondleiding door de beroemde chocoladefabriek van Willy Wonka. Sjakie en de andere kinderen worden verwelkomd in een wereld van magische snoepjes, bijzondere uitvindingen en gevaarlijke verleidingen. Maar de kinderen moeten oppassen, want wie niet goed gedraagt, komt in de problemen. Sjakie en de chocoladefabriek is een spannend en humoristisch verhaal dat kinderen leert over de gevolgen van hebzucht en egoïsme, terwijl ze genieten van de wonderen van de chocoladefabriek"}
    
];

// Voeg klik-eventlisteners toe aan afbeeldingen
document.querySelectorAll(".photoBox1").forEach((photoBox, index) => {
    photoBox.addEventListener("click", () => {
        // Toon alleen de tekst in de pop-up
        popupText.textContent = books[index].info;

        // Pop-up weergeven
        popupBackground.style.display = "flex";
    });
});

// Sluit de pop-up bij klikken op de sluitknop
popupClose.addEventListener("click", () => {
    popupBackground.style.display = "none";
});

// Sluit de pop-up bij klikken buiten de inhoud
popupBackground.addEventListener("click", (event) => {
    if (event.target === popupBackground) {
        popupBackground.style.display = "none";
    }
});
