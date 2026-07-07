let currMoleTile //冚 毛 太Yo
let currPlantTile//冚 怕 太Yo
let score = 0 //s call
let gameOver = false

window.onload = function(){ //分唇
    setGame()
}
//分唇
function setGame(){
    for(let i = 0; i <9; i++){
        let tile = document.createElement("div")
        //叻  太Yo dog Q 民   (創造) At甩文  跌
        tile.id = i.toString() //to s 精
        tile.addEventListener("click", selectTile)
        //太Yo   R  E Van 列神拿       C叻 太Yo
        document.getElementById("board").appendChild(tile)
        //dog Q民  gat at甩文 by id  波    a plan 茶Yo
    }

    setInterval(setMole,1000)
// set in 他埠
    setInterval(setPlant,1000)
}
//分唇
function setMole(){
    if(gameOver){
        return
    }
        //冚 毛 太Yo
    if(currMoleTile){
        currMoleTile.innerHTML = ""
    }
    let mole = document.createElement("img")
    //叻  毛    dog Q 民   (創造) At甩文  
    mole.src = "./img/monty.png"
    let num = getRandomTile()//gat (隨機) 太Yo
    currMoleTile = document.getElementById(num)//gat at甩文 by id
    currMoleTile.appendChild(mole)//a plan 茶Yo
}
//分唇
function getRandomTile(){//gat (隨機) 太Yo
    let num = Math.floor(Math.random()*9)
                    //for
    return num.toString()//to s 精
}

function setPlant(){// set 怕
    if(gameOver){
        return
    }

    if(currPlantTile){
        currPlantTile.innerHTML = ""
    }
    let plant = document.createElement("img")
    //叻  怕    dog Q 民   (創造) At甩文 
    plant.src = "./img/plant.png"
    let num = getRandomTile()
    if(currMoleTile && currMoleTile.id == num){
        return
    }
    currPlantTile = document.getElementById(num)
    currPlantTile.appendChild(plant)
}

function selectTile(){
    if(gameOver){
        return
    }

    if(this == currMoleTile){
        score ++
        document.getElementById("score").innerText = score.toString()

        currMoleTile.innerHTML = "";  //++
        currMoleTile = null;    //++
    }
    else if(this == currPlantTile){
        gameOver = true
        document.getElementById("score").innerText = "Game Over: " + score.toString()
    }
}