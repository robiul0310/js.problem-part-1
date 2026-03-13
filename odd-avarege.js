// / *
function evenAverage(numbers){
    let even = [];
    for (const number of numbers){
        if(number % 2 === 0){
            // console.log(number)
            even.push(number)
        }
    }
    let sum = 0;
    for (const number of even){
        sum = sum + number;
    }
    const count = even.length;
    console.log(sum, count);
    const avg = sum / count;
    return avg;

    // console.log(even)

}
const number = [22, 41, 30, 51, 40, 10, 5, 7 ]
console.log(evenAverage(number))