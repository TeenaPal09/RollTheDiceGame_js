let personCollection = document.querySelectorAll("input");
let btn = document.querySelectorAll("button");
let spanTags = document.querySelectorAll("span");
let winMessage = document.querySelectorAll("#winMessage");



//addEventListener()
// btn[0].addEventListener();
// btn[1].addEventListener();
// btn[2].addEventListener();
// btn[3].addEventListener();
// btn[4].addEventListener();
// btn[5].addEventListener();

for (let t of btn) {
    t.addEventListener("click", rollTheDice)  //click the button and rollTheDice
}

function rollTheDice(eventDetails) {
    //console.log(eventDetails.target);
    //console.log("Rolling the dice");
    let clickedbutton = eventDetails.target;   //<button id="btn2">Roll the Dice</button>
   // clickedButton.disabled=true;
    let clickBtnId = clickedbutton.id[3]-1;

    //dice=1,2,3,4,5,6
    let diceArray = [1, 2, 3, 4, 5, 6];
    let randomIndex = parseInt(Math.random() * diceArray.length);  //0-5
    let diceValue = diceArray[randomIndex]
    console.log(diceValue)
    spanTags[clickBtnId].innerText=diceValue

}



// for (let t of btn) {
//     t.addEventListener("click", rollTheDice)
// }
















