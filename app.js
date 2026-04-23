/*
    BLACKJACK GAME

    INACCURACIES:
        1. When a card is dealt, it stays in the deck and can be drawn again
        2. Aces are always low
        3. You can see the dealer's hand

    by BRODY MCALLISTER
*/

const readline = require("readline-sync");

const cards = {
    "AC": 1, "2C": 2, "3C": 3, "4C": 4, "5C": 5, "6C": 6, "7C": 7, "8C": 8, "9C": 9, "10C": 10, "JC": 10, "QC": 10, "KC": 10,
    "AH": 1, "2H": 2, "3H": 3, "4H": 4, "5H": 5, "6H": 6, "7H": 7, "8H": 8, "9H": 9, "10H": 10, "JH": 10, "QH": 10, "KH": 10,
    "AD": 1, "2D": 2, "3D": 3, "4D": 4, "5D": 5, "6D": 6, "7D": 7, "8D": 8, "9D": 9, "10D": 10, "JD": 10, "QD": 10, "KD": 10,
    "AS": 1, "2S": 2, "3S": 3, "4S": 4, "5S": 5, "6S": 6, "7S": 7, "8S": 8, "9S": 9, "10S": 10, "JS": 10, "QS": 10, "KS": 10
};

playerHand = [], dealerHand = [];
dealerStay = false, playerStay = false;
dealerBust = false, playerBust = false;

function playerWantsToPlay() {
    while (true) {
        console.log("do you want to play blackjack?");
        let playerChoice = String(readline.question('> '));
        if (playerChoice == "yes") return true;
        if (playerChoice == "no") return false;
    }
}

function playGame() {
    console.log("------------- new game -------------")
    dealCards();

    while (true){
        if (!playerStay) {
            playerHit = getPlayerInput();

            if (playerHit) {
                card = dealCard(playerHand);
                // console.log("player was dealt a: " + card);
                handValue = calculateHand(playerHand);
                if (handValue > 21) {
                    console.log("player busts");
                    playerBust = true;
                    playerStay = true;
                }
            }
            else playerStay = true;
        }
        else console.log("player stays");
        
        if (!dealerMustHit()) {
            console.log("dealer stays")
            dealerStay = true;
        }
        if (!dealerStay) {
            console.log("dealer hits")
            card = dealCard(dealerHand);
            // console.log("dealer was dealt a: " + card);
            handValue = calculateHand(dealerHand);
            if (handValue > 21) {
                console.log("dealer busts");
                dealerBust = true;
                dealerStay = true;
            }
        }

        // console.log("player hand: " + playerHand + ". value: " + calculateHand(playerHand));
        // console.log("dealer hand: " + dealerHand + ". value: " + calculateHand(dealerHand));

        displayCards(playerHand, "player");
        displayCards(dealerHand, "dealer");

        if (dealerStay && playerStay) {
            break;
        }
    }

    scoreGame();

    return;
}

function dealCards() {
    dealCard(playerHand);
    dealCard(playerHand);
    dealCard(dealerHand);
    dealCard(dealerHand);

    // console.log("player starting hand: " + playerHand + ". value: " + calculateHand(playerHand));
    // console.log("dealer starting hand: " + dealerHand + ". value: " + calculateHand(dealerHand));

    displayCards(playerHand, "player");
    displayCards(dealerHand, "dealer");

    return;
}

function dealCard(hand) {
    cardArray = Object.keys(cards);
    randomIndex = Math.floor(Math.random() * cardArray.length);
    randomCard = cardArray[randomIndex];
    hand.push(randomCard);

    return randomCard;
}

function calculateHand(hand) {
    handValue = 0;

    for (let card of hand) {
        handValue += cards[card];
    }

    return handValue;
}

function getPlayerInput() {
    while (true) {
        console.log("hit or stay?");
        let playerChoice = String(readline.question('> '));
        if (playerChoice == "hit") return true;
        if (playerChoice == "stay") return false;
    }
}

function dealerMustHit() {
    dealerHandValue = calculateHand(dealerHand, "dealer hand");

    if (dealerHandValue < 17) return true;
    else return false;
}

function displayCards(hand, name) {
    process.stdout.write('             ');
    for (let card in hand) process.stdout.write('┌──────┐ ');
    process.stdout.write('\n');
    process.stdout.write('             ');
    for (let card in hand) process.stdout.write('│      │ ');
    process.stdout.write('\n');
    process.stdout.write(`${name} hand: `);
    for (let card in hand) process.stdout.write(`│  ${hand[card].slice(0, 2)}  │ `);
    process.stdout.write(` = ${calculateHand(hand)}`);
    process.stdout.write('\n');
    process.stdout.write('             ');
    for (let card in hand) process.stdout.write('│      │ ');
    process.stdout.write('\n');
    process.stdout.write('             ');
    for (let card in hand) process.stdout.write('│      │ ');
    process.stdout.write('\n');
    process.stdout.write('             ');
    for (let card in hand) process.stdout.write('└──────┘ ');
    process.stdout.write('\n');
}

function scoreGame() {
    if (dealerBust && playerBust) {
        console.log("it's a draw");
    }
    else if (dealerBust) {
        console.log("player wins!");
    }
    else if (playerBust) {
        console.log("dealer wins!");
    }
    else {
        playerScore = calculateHand(playerHand);
        dealerScore = calculateHand(dealerHand);
        if (playerScore == dealerScore) {
            console.log("it's a draw");
        }
        else if (playerScore < dealerScore) {
            console.log("dealer wins!");
        }
        else {
            console.log("player wins!");
        }
    }

    resetGame();

    return;
}

function resetGame() {
    playerHand = [], dealerHand = [];
    dealerStay = false, playerStay = false;
    dealerBust = false, playerBust = false;

    return;
}

while (true) {
    if (playerWantsToPlay()) playGame();
    else return;
}
