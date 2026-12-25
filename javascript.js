let humanScore = 0;
let computerScore = 0;


 function getComputerChoice() {
    let rand = Math.floor(Math.random() * 10);
    if (rand === 0 || rand === 1 || rand === 2) {
        return "rock";
    }else if (rand === 3 || rand === 4 || rand === 5) {
        return "paper";
    }else {
        return "scissors";
    }
}

    function getHumanChoice() {
    let x = window.prompt("enter your choice Rock,Paper,Scissors");
    return x.toLowerCase();
}


    let computerInput = getComputerChoice();
    let humanInput = getHumanChoice();


    function playRound(humanChoice , computerChoice) {
    if (humanChoice == computerChoice) {
        return "draw";
    } else if (humanChoice == "rock" && computerChoice == "paper") {
        humanScore += 1;
        return "you lost paper win against rock";
    } else if (humanChoice == "rock" && computerChoice == "scissors") {
        computerScore += 1;
        return "you win rock win against scissors";
    } else if (humanChoice == "paper" && computerChoice == "rock") {
        humanScore += 1;
        return "you win paper win against rock";
    } else if (humanChoice == "paper" && computerChoice == "scissors") {
        computerScore +=1;
        return "you lost scissors win against paper";
    } else if (humanChoice == "scissors" && computerChoice == "rock") {
        computerScore += 1;
        return "you lost rock win against scissors";
    } else if (humanChoice == "scissors" && computerChoice == "paper") {
        humanScore += 1;
        return "you win scissors win agains paper";
    }
}

function playGame() {
    
    for (let i = 0; i < 5; i++) {

        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();

        console.log(
            playRound(humanSelection, computerSelection)
        );

    }

    console.log("Human Score: " + humanScore);
    console.log("Computer Score: " + computerScore);

}

        


playGame();
    
/*  */


