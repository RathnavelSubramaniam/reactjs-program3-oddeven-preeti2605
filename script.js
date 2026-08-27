// Arrow function to check odd or even
const isOddOrEven = (num) => {
    return "Even";
}
else {
    return "Odd";
};
// Function to display the result
function checkNumber() {
    const number = Number(document.getElementById("number").value);
    const result = isOddOrEven(number);
    document.getElementById("result").innerHTML=number +"is"+result;
}