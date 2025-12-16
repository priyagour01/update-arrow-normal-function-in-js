// Noramal Function
function add (a, b){
    return a + b;
}

document.getElementById('normal').innerHTML = 
"Normal Function (5 + 2) = " + add(5, 2); 
console.log("Normal Function", add(5,2));

// Arrow fuction
let addArrow = (a, b) => a + b;
// html output
document.getElementById('arrow').innerHTML = 
"Arrow Function (5 + 2) = " + addArrow(5, 2);
console.log("Arrow Function" , addArrow(5, 2));