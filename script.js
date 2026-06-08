let secretNumber = 7;

let guess = prompt("Guess a number between 1 and 10");

if (guess == secretNumber) {
    alert("Correct! You guessed it.");
} else {
    alert("Wrong guess. The answer was " + secretNumber);
}