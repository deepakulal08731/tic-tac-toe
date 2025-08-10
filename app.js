let boxes=document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let msgContainer = document.querySelector(".msg-container");
let newGameBtn = document.querySelector("#new-btn");
let msg = document.querySelector("#msg");
let count =0;
let turno =true; 
const winpatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

const resetGame = ()=>{
    turno=true;
    enableBoxes();
    msgContainer.classList.add("hide");
    count = 0;
}



boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        count++;
        if(turno){//playero
        box.innerText='O';
        box.style.color="blue";
        turno=false;
        }else{//playerx
            box.innerText='X';
             box.style.color="red";
            turno=true;
        }
        box.disabled=true;
        checkwinner();
    })

});

const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText=""
    }
}

const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled = true;
    }
}

const showWinner=(winner)=>{
     msg.innerText=`Congratulation , Winner is ${winner}`
    msgContainer.classList.remove("hide");
    disableBoxes();
  
}



const checkwinner=()=>{
    for(let pattern of winpatterns){
        let posval1=boxes[pattern[0]].innerText;
        let posval2=boxes[pattern[1]].innerText;
        let posval3=boxes[pattern[2]].innerText;

        if(posval1 !="" && posval2 !="" && posval3 !=""){
            if(posval1=== posval2 && posval2===posval3){
             showWinner(posval1);
             return;
            }
        }
    }
    if(count==9){
     msg.innerText="the game is draw ! play it again";
     msgContainer.classList.remove("hide");
    }

};

newGameBtn.addEventListener("click" ,resetGame);
resetBtn.addEventListener("click" ,resetGame);





