function playGame(userChoice) {

    let colours = ['Red', 'Green'];
    let randomChoice = colours[Math.floor(Math.random() * colours.length)];

    if (userChoice === randomChoice) {
        document.getElementById("result").innerHTML =
            "Result: " + randomChoice + " ✅ You Win!";
    } else {
        document.getElementById("result").innerHTML =
            "Result: " + randomChoice + " ❌ You Lose!";
    }
}