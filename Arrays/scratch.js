let nums = [3, 7, 2, 9];

function arraySum(x){
    let counter = 0;

    for (let i = 0; i < x.length; i++){
        if (x[i] > 5){
            counter += x[i];
            }
    }
    return counter;
}

console.log(arraySum(nums));

