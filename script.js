let userscore = 0;
let computerscore = 0;

const message = document.querySelector(".msg");
const images = document.querySelectorAll(".choice");
const userscores=document.querySelector("#user-score");
const computerscores=document.querySelector("#computer-score");
const computerchoice = () => {
    const options = ["rock", "paper", "scissors"];
    let rdmidx = Math.floor(Math.random() * 3);
    return options[rdmidx];
};

const playgame = (userChoice) => {
    console.log("user choice is", userChoice);

    const compchoice = computerchoice();
    console.log("computer choice is", compchoice);

    if (userChoice === compchoice) {
        message.innerText = "Game was Draw. Try Again!";
        message.style.backgroundColor="#0813b1";
    } else {
        if (
            (userChoice === "rock" && compchoice === "scissors") ||
            (userChoice === "paper" && compchoice === "rock") ||
            (userChoice === "scissors" && compchoice === "paper")
        ) {
            userscore++;
            message.innerText = `You won! ${userChoice} beats ${compchoice}`;
            userscores.innerText=userscore;
            message.style.backgroundColor="green";
        } else {
            computerscore++;
            message.innerText = `You lost! ${compchoice} beats ${userChoice}`;
            computerscores.innerText=computerscore;
            message.style.backgroundColor="red";
        }
    }
};

images.forEach((choice) => {
    choice.addEventListener("click", (evt) => {
        const userChoice = evt.target.id;
        playgame(userChoice);
    });
});