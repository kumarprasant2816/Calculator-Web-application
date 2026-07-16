// Display
const display = document.getElementById("display");

// Select all buttons
const buttons = document.querySelectorAll("button");

// Add click event to every button
buttons.forEach(button=>{

button.addEventListener("click",()=>{

let value = button.innerText;

// Clear
if(value==="C"){

display.value="";

}

// Delete last character
else if(value==="DEL"){

display.value = display.value.slice(0,-1);

}

// Equal button
else if(value==="="){

calculate();

}

// Numbers and operators
else{

display.value += value;

}

});

});

// Function to calculate result
function calculate(){

try{

// Prevent division by zero
if(display.value.includes("/0")){

display.value="Error";

return;

}

// Evaluate expression
display.value = eval(display.value);

}

catch{

display.value="Error";

}

}

// Keyboard Support
document.addEventListener("keydown",(event)=>{

const key = event.key;

// Numbers and operators
if(

"0123456789+-*/.".includes(key)

){

display.value += key;

}

// Enter key
else if(key==="Enter"){

event.preventDefault();

calculate();

}

// Backspace
else if(key==="Backspace"){

display.value = display.value.slice(0,-1);

}

// Escape
else if(key==="Escape"){

display.value="";

}

});