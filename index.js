 let playname = prompt("Enter your name")
let player = {
    name: playname,
    chips: 100
}
let sum = 0
let cards = []
let hasBlackJack = false
let isAlive = false
let message;


document.querySelector("#player").textContent = player.name + " : $"+player.chips

function startGame(){
    let firstcard = getRandomCard()
    let secondcard = getRandomCard()
    sum = firstcard + secondcard 
    cards = [firstcard, secondcard]
    isAlive = true
    renderGame();
}

function renderGame() {
    document.querySelector("#cards").textContent = " "
    for(i = 0; i < cards.length; i++){
        document.querySelector("#cards").textContent += cards[i] + " "
    }
    document.getElementById("tough").textContent = sum
    if (sum <= 20){
        message = "do you want to draw a new card?";
    } else if (sum === 21) {
        message = " wohoo! you've got BlackJack!";
        hasBlackJack = true
    } else {
        message = "you're out of the game";
        isAlive = false
    }
    document.getElementById("message").textContent = message
    console.log(hasBlackJack)
    console.log(isAlive);
}
function getRandomCard(){
       let rand = Math.floor(Math.random() * 13) + 1
       if (rand > 10){
        return 10
       }else if (rand === 1 ){
        return 11
       } else {
        return rand
       }
}

function newCard(){
    if (hasBlackJack === false && isAlive){
     let newcred = getRandomCard()
    sum += newcred
    cards.push(newcred)
    
    renderGame()
}   
}

