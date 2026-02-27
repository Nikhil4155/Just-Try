let num1 = document.getElementById("input1");
let num2 = document.getElementById("input2");
let operation = document.getElementById("Operations");
let resultButton = document.getElementById("button");
let outputbox = document.getElementById("textbox");


resultButton.addEventListener("click",function() {
    let a = Number(num1.value);
    let b = Number(num2.value);
    let c = a;
    let choice = operation.value;
    let result;

    if(num1.value == "" || num2.value == ""){
        outputbox.value = "Please Enter both the number";
        return;
    }

    if(choice == "add"){
        result = a + b;
    }
    else if(choice == "sub"){
        result = a - b;
    }
    else if(choice =="mul"){
        result = a*b;
    }
    else if(choice == "div"){
        if(b == 0){
            outputbox.value = "Division by 0 is not possible";
            return;
        }
        result = a/b;
    }
    outputbox.value = "The required result: "+result;
});