const cards = document.querySelectorAll(".card");
let cardOrder = Array.from(cards);

cards.forEach((card) => {
    card.addEventListener("click", () => {
        const clickedIndex = cardOrder.indexOf(card);
        cardOrder.splice(clickedIndex, 1);
        cardOrder.push(card);
        updateCards();
        console.log(cardOrder);
    });

});

function updateCards() {
    cardOrder.forEach((card, index) => {
        card.style.zIndex = index + 1;
        if (index === 0) {
            card.style.transform = "translate(-20%, -20%)";
        }
        else if (index === 1) {
            card.style.transform = "translate(-15%, -15%)";
        }
        else if (index === 2) {
            card.style.transform = "translate(-10%, -10%)";
        }
        else if (index === 3) {
            card.style.transform = "translate(-5%, -5%)";
        }
        else if (index === 4) {
            card.style.transform = "translate(0%, 0%)";
        }
    });
}