let number = "";
let sum = "";
function add(val){
    number += val ;
    document.getElementById("input-text").value = number;

}
function calNum(opperator){
    number +=` ${opperator}`;
    document.getElementById("input-text").value = number;
}

function equal(){
    try{
        number = eval(number);
        document.getElementById("input-text").value = number;

    }
    catch{
        document.getElementById('input-text').value = 'Error';
    }
}

function clearinput(){
    number = "";
     document.getElementById('input-text').value = '';
}