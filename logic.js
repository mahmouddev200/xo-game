let gridItems = document.getElementsByClassName("square")
let currentTurn = "x"
let gameIsFinsh = false

let boardArray = [
    "0", "1", "2", 
    "3", "4", "5",
    "6", "7", "8"
]
for(const item of gridItems){
    item.addEventListener("click", function(){
        if(gameIsFinsh)
        {
            return
        }

        let value = item.getAttribute("value")
        let index = value - 1

        if(boardArray[index] == "x" || boardArray[index] == "o")
        {
            return
        }


        // filling the value visually
        let squareContent = document.querySelector(`.square[value="${value}"]`)
        squareContent.innerHTML = currentTurn
        
        // filling the value logically
        boardArray[index] = currentTurn

        
        evaluateBoard()
        
        if(currentTurn == "x"){
            currentTurn = "o"
        }else{
            currentTurn = "x"
        }
        document.getElementById("instruction").textContent = `${currentTurn} turn`
    })

    function evaluateBoard(){
        if(
            // ROWS
            (boardArray[0] == boardArray[1] && boardArray[1] == boardArray[2]) ||
            (boardArray[3] == boardArray[4] && boardArray[4] == boardArray[5]) ||
            (boardArray[6] == boardArray[7] && boardArray[7] == boardArray[8]) ||
            // COLUMNS
            (boardArray[0] == boardArray[3] && boardArray[3] == boardArray[6]) ||
            (boardArray[1] == boardArray[4] && boardArray[4] == boardArray[7]) ||
            (boardArray[2] == boardArray[5] && boardArray[5] == boardArray[8]) ||
            // DIAGONAL
            (boardArray[0] == boardArray[4] && boardArray[4] == boardArray[8]) ||
            (boardArray[2] == boardArray[4] && boardArray[4] == boardArray[6]) 


        ){
            var winner = currentTurn == "o" ? "o" : "x" 
            gameIsFinsh = true
            // alert(`${winner} Won!`)
            alertify.alert(`${winner} Won!`)
        }
        var isDraw = true
        for (square of boardArray)
        {
            if(square != "x" && square != "o")
            {
                isDraw = false
            }
        }
        if(isDraw)
        {
            gameIsFinsh = true
            alert("draw")
        }

    }
}

document.getElementById("reset-btn").addEventListener("click", function(){
    reset()
})

function reset(){
    // reseting the visual part
    for (item of gridItems){
        let value = item.getAttribute("value")
        let squareContent = document.querySelector(`.square[value="${value}"]`)
        squareContent.innerHTML = ""
        boardArray = [
            "0", "1", "2", 
            "3", "4", "5",
            "6", "7", "8"
        ]

    }
    gameIsFinsh = false
    currentTurn = "x"
    document.getElementById("instruction").innerText = `${currentTurn} turn`
}
