let POSSIBLE_WORDS= ["obdurate", "verisimilitude", "defenestrate",
    "obsequious", "dissonant", "toady", "imdempotent"];
let guesses = "";
let word="";
let MAX_GUESSES=6;
let guessCount = MAX_GUESSES;
let gameFinished = false;
function newGame(){
    guesses="";
    guessCount = MAX_GUESSES;
    gameFinished = false;
    let randomIndex = parseInt(
        Math.random()* POSSIBLE_WORDS.length);
    word = POSSIBLE_WORDS[randomIndex];
    updateScreen();
}
function guess() {
    let input = document.getElementById("guess");
    let letter = input.value.toLowerCase();

    // Don't allow guesses before starting a game
    if (word === "") {
        alert("Please start a New Game first!");
        input.value = "";
        return;
    }

    // Don't allow guesses after winning or losing
    if (gameFinished) {
        return;
    }

    // Don't allow empty guesses
    if (letter === "") {
        return;
    }

    // Don't allow previously guessed letters
    if (guesses.indexOf(letter) >= 0) {
        alert("You already guessed that letter!");
        input.value = "";
        return;
    }

    // Check if the guess is incorrect
    if (word.indexOf(letter) < 0) {
        guessCount--;
    }

    guesses += letter;

    // Clear the input field after guessing
    input.value = "";

    updateScreen();

    // Check for winning
    let won = true;

    for (let i = 0; i < word.length; i++) {
        if (guesses.indexOf(word.charAt(i)) < 0) {
            won = false;
            break;
        }
    }

    if (won) {
        document.getElementById("guesses").textContent =
            "Congratulations! You won! The word was: " + word;

        gameFinished = true;
    }

    // Check for losing
    else if (guessCount <= 0) {
        document.getElementById("guesses").textContent =
            "Game Over! You lost! The word was: " + word;

        gameFinished = true;
    }
}
function updateScreen(){
    let clueString ="";
    for(let i = 0;i<word.length;i++){
        let letter = word.charAt(i);
        if(guesses.indexOf(letter) >=0){
            clueString+=letter+" ";
        }
        else{  clueString+=" "; }
    }
    let clue = document.getElementById("clue");
    clue.textContent = clueString;

    let guessArea = 
    document.getElementById("guesses");
    guessArea.textContent = 
    "Guessed Letters: "+guesses;

    let image = document.getElementById("hangmanpic");
    image.src = `images/hangman${guessCount}.gif`;
}