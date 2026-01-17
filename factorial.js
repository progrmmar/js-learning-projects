/*
    Project Name: Getting factorial of a number
    Description: Returning the factorial of given number 
    Date: 17 January, 2026
    Author: Arjun Roy
*/

// factorial number
function factorial(number) {
    let factorialNumber = number;

    let i = number;
    while (i > 1) {
        factorialNumber *= i - 1;
        i--;
    }
    return factorialNumber;
}

console.log(factorial(6));
