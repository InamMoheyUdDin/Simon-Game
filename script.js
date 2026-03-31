const sequence = ["red", "green", "blue", "yellow"]
let randomSequence = []
let level = 1
let userSequence = []
let gameStarted = false
let acceptingInput = false

$(document).keydown(function(){
    if(!gameStarted){
        gameStarted = true
        startLevel()
    }
    
})

function randomNumber(){
    return Math.floor(Math.random()*4)
}

function startLevel(){
    userSequence = []
    $("h1").text("Level "+ level)
    let random = randomNumber()
    randomSequence.push(sequence[random])
    displaySequence()
}

function displaySequence(){
    acceptingInput = false
    for (let i = 0; i<randomSequence.length; i++){
        let colour = randomSequence[i]
        setTimeout(function(){
            makeSound(colour)
            showAnimation(colour)
        }, 300*i)
    }
    setTimeout(function(){

        acceptingInput = true;

    }, 300 * randomSequence.length);
}

function makeSound(colour){
    let sound = new Audio("./sounds/" + colour +".mp3")
    sound.play()
}

$(".btn").click(function(){
    if (gameStarted && acceptingInput){
        let buttonClicked = $(this).attr("id")
        makeSound(buttonClicked)
        showAnimation(buttonClicked)
        userSequence.push(buttonClicked)
        compareResults(userSequence.length-1)
    }
})


function compareResults(index){
    if (userSequence[index] === randomSequence[index]){
        if (userSequence.length === randomSequence.length){
            $("body").addClass("success")
            setTimeout(function(){
                $("body").removeClass("success")
                level += 1
                startLevel()
            }, 500)
        }
    }else{
        $("body").addClass("game-over")
        let sound = new Audio("./sounds/wrong.mp3")
        sound.play()
        $("h1").text("Game Over, Press Any Key To Restart")
        gameStarted = false
        acceptingInput = false
        level = 1
        randomSequence = []
        userSequence = []
        setTimeout(function(){
            $("body").removeClass("game-over")
        }, 500)
    }
}

function showAnimation(btn){
    $("#" + btn).addClass("pressed")
    setTimeout(function(){
        $("#" + btn).removeClass("pressed")
    }, 100)
}

