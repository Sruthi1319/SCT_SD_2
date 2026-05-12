let randomNumber = Math.floor(Math.random() * 100) + 1;

let attempts = 0;

function checkGuess() {

    const userGuess = Number(
        document.getElementById("guessInput").value
    );

    const message = document.getElementById("message");

    const attemptsText = document.getElementById("attempts");

    if (!userGuess || userGuess < 1 || userGuess > 100) {

        message.innerHTML =
            "Please enter a number between 1 and 100";

        message.style.color = "red";

        return;
    }

    attempts++;

    if (userGuess === randomNumber) {

        message.innerHTML =
            `Correct! The number was ${randomNumber}`;

        message.style.color = "green";
    }

    else if (userGuess > randomNumber) {

        message.innerHTML =
            "Too High! Try Again.";

        message.style.color = "orange";
    }

    else {

        message.innerHTML =
            "Too Low! Try Again.";

        message.style.color = "blue";
    }

    attemptsText.innerHTML =
        `Attempts: ${attempts}`;
}

function restartGame() {

    randomNumber =
        Math.floor(Math.random() * 100) + 1;

    attempts = 0;

    document.getElementById("guessInput").value = "";

    document.getElementById("message").innerHTML =
        "Start guessing...";

    document.getElementById("message").style.color =
        "black";

    document.getElementById("attempts").innerHTML =
        "Attempts: 0";
}