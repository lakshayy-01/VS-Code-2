let addElem = document.getElementById("add")
let subElem = document.getElementById("sub")
let mulElem = document.getElementById("mul")
let divElem = document.getElementById("div");
let calculate = document.getElementById("calculate")
let output = document.getElementById("output")
output.textContent=0;

let selectedOperator ='';
let selectedElem = null;
let ans;

function selectOperator(btn){
    if(selectedElem != null){
        selectedElem.style.backgroundColor = "";
    }

    selectedElem = btn;
    selectedElem.style.backgroundColor = "blue";
}
addElem.addEventListener("click", function(){
    selectedOperator = "+";
    selectOperator(addElem);
});

subElem.addEventListener("click", function(){
    selectedOperator = "-";
    selectOperator(subElem);
});

mulElem.addEventListener("click", function(){
    selectedOperator = "*";
    selectOperator(mulElem);
});

divElem.addEventListener("click", function(){
    selectedOperator = "/";
    selectOperator(divElem);
});
let inputOneElem = document.getElementById("inputOne");
let inputTwoElem = document.getElementById("inputTwo");

calculate.addEventListener("click", function(){
    let numOne = Number(inputOneElem.value);
    let numTwo = Number(inputTwoElem.value);
    switch(selectedOperator){
    case "+":
        ans = numOne + numTwo;
        break;
}
switch(selectedOperator){
    case"-":
    ans= numOne-numTwo;
    break;
}
switch(selectedOperator){
    case"*":ii
    ans= numOne*numTwo;
    break;
}
switch(selectedOperator){
    case"/":
    ans = numOne/numTwo;
    break;
}
output.textContent = ans;
});