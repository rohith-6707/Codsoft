
const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
}

function answer(){
    try{
        display.value = eval(display.value);
    } catch {
        display.value = "Error!...";
    }
}

document.getElementById("clear").onclick = function() {
    display.value = ' ';
}