function largestOfAll(array) {
    const arrOfLargestNumber = [];

    for (let i = 0; i < array.length; i++) {
        let largestNumOfI = array[i][0];
        // searching the leargest number from each sub array
        for (let j = 0; j < array[i].length; j++) {
            if (array[i][j] > largestNumOfI) {
                largestNumOfI = array[i][j];
            }
        }
        arrOfLargestNumber.push(largestNumOfI);
        largestNumOfI = 0;
    }

    return arrOfLargestNumber;
}

console.log(
    largestOfAll([
        [13, 27, 18, 26],
        [4, 5, 1, 3],
        [32, 35, 37, 39],
        [1000, 1001, 857, 1]
    ])
);
