const choices=["ROCK","PAPER","SCISSORS"];


const playerDisplay=document.getElementById("playerDisplay");
const computerDisplay=document.getElementById("computerDisplay");
const result=document.getElementById("result");
const playerScore=document.getElementById("playerScore");
const computerScore=document.getElementById("computerScore");

let player=0;
let computer=0;

function startGame(choicess){
   const computerchoice=choices[Math.floor(Math.random() * 3)];
   let res="";
   if(choicess===computerchoice){
    res="IT'S A TIE🤝!"
   }
   else{
    switch(choicess){
        case "ROCK":
            res=(computerchoice==="SCISSORS")?"YOU WIN😍":"YOU LOSE😢";
            break;
        case "PAPER":
            res=(computerchoice==="ROCK")?"YOU WIN😍":"YOU LOSE😢";
            break;
        case "SCISSORS":
            res=(computerchoice==="PAPER")?"YOU WIN😍":"YOU LOSE😢";
            break;
    }
   }
   playerDisplay.textContent=`PLAYER: ${choicess}`;
   computerDisplay.textContent=`COMPUTER: ${computerchoice}`;
   result.textContent=res;
   result.classList.remove("green","red");
   switch(res){
    case "YOU WIN😍":
        result.classList.add("green");
        player++;
        playerScore.textContent=player;
        break;
    case "YOU LOSE😢":
        result.classList.add("red");
        computer++;
        computerScore.textContent=computer;
        break;

   }


}
