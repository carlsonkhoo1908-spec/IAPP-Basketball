
// Get all committee flash cards
const cards = document.querySelectorAll(".flip-card");

// Flip the card when someone clicks it
cards.forEach(function(card) {

    card.addEventListener("click", function() {

        // Add or remove the flipped class
        card.classList.toggle("flipped");

        // Update accessibility information
        const isFlipped = card.classList.contains("flipped");

        card.setAttribute("aria-pressed", isFlipped);

    });


    // Allow users to flip cards using their keyboard
    card.addEventListener("keydown", function(event) {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            card.classList.toggle("flipped");

            const isFlipped = card.classList.contains("flipped");

            card.setAttribute("aria-pressed", isFlipped);

        }

    });

});
