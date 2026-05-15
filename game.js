import { step1, step2, step3, step4 } from "./templates.js"

const modalContainer = document.querySelector(".modal-container")
const closeModalBtn = document.querySelector(".modal-close")
const showRulesBtn = document.querySelector(".game-foot button")
const gameContainer = document.querySelector(".game")
const choices = ['rock', 'paper', 'scissors', 'lizard', 'spock']
const scoreBox = document.querySelector("#score")


const winnersTable = {
    "rock": ["scissors", "lizard"],
    "paper": ["spock", "rock"],
    "scissors": ["paper", "lizard"],
    "lizard": ["spock", "paper"],
    "spock": ["scissors", "rock"]
}

const result = JSON.parse(localStorage.getItem("result")) || { "score": 0 }

scoreBox.textContent = result["score"]

// Modals
showRulesBtn.addEventListener("click", () => {
    modalContainer.classList.add("active")
})

closeModalBtn.addEventListener("click", () => {
    modalContainer.classList.remove("active")
})

modalContainer.addEventListener("click", (e) => {
    const target = e.target.closest(".rules")
    if(!target) modalContainer.classList.remove("active")
})


// Game
// start with step1
gameContainer.innerHTML = step1()

// pick user option
const pentagon = gameContainer.querySelector(".pentagon")
if(pentagon) {
    pentagon.addEventListener("click", (e) => {
        const target = e.target.closest(".icon-box")
        if(!target) return
        let userChoice = target.dataset.selection
        gameContainer.innerHTML = step2(userChoice)
        let houseChoice = choices[getComputerChoice()]
        
        setTimeout(() => {
            gameContainer.innerHTML = step3(userChoice, houseChoice)
        }, 2000)

        setTimeout(() => {
            // scoring
            gameContainer.innerHTML = step4(userChoice, houseChoice, selectWinner(userChoice, houseChoice))

            // Record score
            calculateScore(userChoice, houseChoice, selectWinner(userChoice, houseChoice))

            const startBtn = gameContainer.querySelector('.play')
            
            if(startBtn) {
                startBtn.addEventListener("click", () => location.reload())
            }
        }, 3000)

                
    })
    
}


// Helpers
function getComputerChoice() {
    return Math.floor(Math.random() * 5);
}

function selectWinner(choice1, choice2) {
    if(winnersTable[choice1].includes(choice2)) {
        return choice1
    } else if(choice1 === choice2){
        return "draw"
    } else {
        return choice2
    }
}

function calculateScore(choice1, choice2, winner) {
    if(choice1 === winner) {
        result["score"] += 1
        localStorage.setItem("result", JSON.stringify(result))
        scoreBox.textContent = result["score"]
        
    } else if(choice2 === winner) {
        result["score"] = result["score"] === 0 ? 0 : result["score"] - 1 
        localStorage.setItem("result", JSON.stringify(result))
        scoreBox.textContent = result["score"]
    } 
}