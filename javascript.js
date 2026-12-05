// function add7(a){
//     return a + 7;
// }

let add7 = (a) => a + 7;

console.log(`Add = ${add7(10)}`);

// function multiply(a, b){
//     return a * b;
// }

let multiply = (a,b) => a * b;

console.log(`Multiply = ${multiply(10,7)}`);

// function capitalize(userString){
//     userString = userString.toLowerCase();
//     userString = userString.charAt(0).toUpperCase() + userString.slice(1);
//     return userString;
// }

let capitalize = (string) => {
    string = string.toLowerCase();
    return string.charAt(0).toUpperCase() + string.slice(1);
};

console.log(capitalize("AVdC"));

// function lastLetter(string){
//     return string.slice(-1);
// }

let lastLetter = (string) => string.slice(-1);

console.log(lastLetter("asdfsdf"));