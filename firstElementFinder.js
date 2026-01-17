/*
    Project Name: First Element Finder
    description: An user give an array and a callback function as an argument in our 'findElemnt' function.
                  Then, the findElemnt function will iterate each elemnt of array by using the given callback function.
                  if the callback function return true, findElemnt function will return that element.
    Date: 17 January, 2026
    Author: Arjun Roy
*/

function findElement(array, func) {
  let i = 0;
    while(i < array.length) {
      if(func(array[i])) {
        return array[i];
      }
      i ++;
    }
}
console.log(
    findElement([1, 3, 5, 8, 9, 10], function (num) {
        return num % 2 === 0;
    })
);
