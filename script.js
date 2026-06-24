const words = [
    "APPLE",
    "MANGO",
    "ORANGE",
    "BANANA",
    "GRAPES",
    "CHERRY"
];

let selectedWord;
let guessedWord;
let currentPlayer;
let score1;
let score2;

startGame();

function startGame(){

    selectedWord =
        words[Math.floor(Math.random()*words.length)];

    guessedWord =
        Array(selectedWord.length).fill("_");

    currentPlayer = 1;

    document.getElementById("turn").innerText =
        "Player 1 Turn";

    displayWord();
}

function displayWord(){

    document.getElementById("wordDisplay").innerText =
        guessedWord.join(" ");
}

score1 = 0;
score2 = 0;

function guessLetter(){

    const input =
        document.getElementById("letterInput");

    const letter =
        input.value.toUpperCase();

    if(letter === ""){
        return;
    }

    let found = false;

    for(let i=0;i<selectedWord.length;i++){

        if(selectedWord[i] === letter){

            guessedWord[i] = letter;
            found = true;
        }
    }

    if(found){

        document.getElementById("message").innerText =
            "Correct Guess!";

        if(currentPlayer === 1){
            score1++;
            document.getElementById("score1").innerText =
                score1;
        }
        else{
            score2++;
            document.getElementById("score2").innerText =
                score2;
        }

    }else{

        document.getElementById("message").innerText =
            "Wrong Guess!";

        currentPlayer =
            currentPlayer === 1 ? 2 : 1;

        document.getElementById("turn").innerText =
            `Player ${currentPlayer} Turn`;
    }

    displayWord();

    if(!guessedWord.includes("_")){

        document.getElementById("message").innerText =
            `🎉 Player ${currentPlayer} Wins! Word: ${selectedWord}`;
    }

    input.value = "";
}

function restartGame(){

    score1 = 0;
    score2 = 0;

    document.getElementById("score1").innerText = 0;
    document.getElementById("score2").innerText = 0;

    document.getElementById("message").innerText = "";

    startGame();
}