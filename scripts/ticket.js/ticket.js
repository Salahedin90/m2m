function orderTickets() {
    document.getElementById('ticketPopup').style.display = 'block';
}

function closePopup() {
    document.getElementById('ticketPopup').style.display = 'none';
}
document.getElementById('ticketForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Verkrijg het aantal tickets voor volwassenen en kinderen
    const adultTicketsCount = parseInt(document.getElementById('adultTicketsCount').value, 10);
    const childTicketsCount = parseInt(document.getElementById('childTicketsCount').value, 10);
    const extrasChecked = document.getElementById('extras').checked;
    
    // Definieer de prijzen
    const adultPrice = 60000;  // Prijs voor volwassenen (60k)
    const childPrice = 30000;  // Prijs voor kinderen (30k)
    const extrasPrice = 20000; // Extra kosten voor helm en ruimte spullen (20k)
    
    // Bereken de totale prijs voor volwassenen en kinderen
    let totalPrice = (adultTicketsCount * adultPrice) + (childTicketsCount * childPrice);
    
    // Voeg extra kosten toe als de extra spullen (helm) geselecteerd zijn
    if (extrasChecked) {
        totalPrice += (adultTicketsCount + childTicketsCount) * extrasPrice;
    }
    
    // Toon een bericht met de totale prijs
    alert(`Je totale prijs is ${totalPrice.toLocaleString()} euro.`);
    
    // Sluit de pop-up na de bestelling
    closePopup();
});
