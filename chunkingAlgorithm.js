function chunkArrayInGroups(arr, elementNum) {
    const mainArr = [];
    let subArr = [];

    for (let elm of arr) {
        subArr.push(elm);
        if (subArr.length == elementNum || elm == arr[arr.length - 1]) {
            mainArr.push(subArr);
            subArr = [];
        }
    }
    return mainArr;
}
console.log(chunkArrayInGroups([0, 1, 2, 3, 4, 5, 6, 7, 8], 4));
console.log(chunkArrayInGroups([0, 1, 2, 3, 4, 5, 6], 3));
