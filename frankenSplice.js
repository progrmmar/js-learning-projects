/*
    Project Name: First Element Finder
    description: 
    Date: 17 January, 2026
    Author: Arjun Roy
*/

function frankenSplice(firstArray, secondArray, startIndex) {
  const newArray = [...secondArray]
    newArray.splice(startIndex, 0, ...firstArray);
    return newArray;
}
console.log(frankenSplice([1, 2, 3], [4, 5], 1));
