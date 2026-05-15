export const step1 = () => `
    <div class="pentagon">
        <button class="icon-box icon-scissors" data-selection="scissors">
            <span class="game-icon">
                <img src="./images/icon-scissors.svg" alt="scissors">
            </span>
        </button>
        <button class="icon-box icon-paper" data-selection="paper">
            <span class="game-icon">
                <img src="./images/icon-paper.svg" alt="paper">
            </span>
        </button>
        <button class="icon-box icon-rock" data-selection="rock">
            <span class="game-icon">
                <img src="./images/icon-rock.svg" alt="rock">
            </span>
        </button>
        <button class="icon-box icon-lizard" data-selection="lizard">
            <span class="game-icon">
                <img src="./images/icon-lizard.svg" alt="lizard">
            </span>
        </button>
        <button class="icon-box icon-spock" data-selection="spock">
            <span class="game-icon">
                <img src="./images/icon-spock.svg" alt="spock">
            </span>
        </button>
    </div>
`;

export const step2 = (choice) => `
    <div class="step2">
        <div class="picked">
            <button class="box2 icon-box icon-${choice}">
                <span class="game-icon">
                    <img src="./images/icon-${choice}.svg" alt=${choice}>
                </span>
            </button>
            <span class="pick-text">you picked</span>
        </div>

        <div class="picked">
            <div class="icon-placeholder"></div>
            <span class="pick-text">house picked</span>
        </div>
    </div>
`;

export const step3 = (choice1, choice2) => `
    <div class="step2 step3">
        <div class="picked">
            <button class="box2 icon-box icon-${choice1}">
                <span class="game-icon">
                    <img src="./images/icon-${choice1}.svg" alt=${choice1}>
                </span>
            </button>
            <span class="pick-text">you picked</span>
        </div>

        <div class="picked">
            <button class="box2 icon-box icon-${choice2}">
                <span class="game-icon">
                    <img src="./images/icon-${choice2}.svg" alt=${choice2}>
                </span>
            </button>
            <span class="pick-text">house picked</span>
        </div>
    </div>
`;


export const step4 = (choice1, choice2, winner) => {
    let picked1, picked2, msg
    if(choice1 === winner) {
        picked1 = `
            <div class="picked">
                <div class="ripple">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <button class="box2 icon-box icon-${choice1}">
                <span class="game-icon">
                    <img src="./images/icon-${choice1}.svg" alt=${choice1} />
                </span>
                </button>
                <span class="pick-text">you picked</span>
            </div>
        `;

        picked2 = `
            <div class="picked">
                <button class="box2 icon-box icon-${choice2}">
                <span class="game-icon">
                    <img src="./images/icon-${choice2}.svg" alt=${choice2} />
                </span>
                </button>
                <span class="pick-text">house picked</span>
            </div>
        `
        msg = `
            <div class="message">
                <span>you win</span>
                <button class="play">play again</button>
            </div>
        `
    } else if(choice2 === winner) {
        picked1 = `
            <div class="picked">
                <button class="box2 icon-box icon-${choice1}">
                <span class="game-icon">
                    <img src="./images/icon-${choice1}.svg" alt=${choice1} />
                </span>
                </button>
                <span class="pick-text">you picked</span>
            </div>
        `;

        picked2 = `
            <div class="picked">
                <div class="ripple">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <button class="box2 icon-box icon-${choice2}">
                <span class="game-icon">
                    <img src="./images/icon-${choice2}.svg" alt=${choice2} />
                </span>
                </button>
                <span class="pick-text">house picked</span>
            </div>
        `

        msg = `
            <div class="message">
                <span>you lose</span>
                <button class="play">play again</button>
            </div>
        `
    } else {
        picked1 = `
            <div class="picked">
                <button class="box2 icon-box icon-${choice1}">
                <span class="game-icon">
                    <img src="./images/icon-${choice1}.svg" alt=${choice1} />
                </span>
                </button>
                <span class="pick-text">you picked</span>
            </div>
        `;

        picked2 = `
            <div class="picked">
                <button class="box2 icon-box icon-${choice2}">
                <span class="game-icon">
                    <img src="./images/icon-${choice2}.svg" alt=${choice2} />
                </span>
                </button>
                <span class="pick-text">house picked</span>
            </div>
        `

        msg = `
            <div class="message">
                <span>result: draw</span>
                <button class="play">play again</button>
            </div>
        `
    }

    return `
        <div class="step2 step4">
            ${picked1}
            ${picked2}
            ${msg}
        </div>
    `;
}