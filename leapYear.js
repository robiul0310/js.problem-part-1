function isLeapYear(year){
    if(year % 4 ===0){
        return true;
    }
    else{
        return false;
    }
}
const lipi = isLeapYear(2024);
// console.log(lipi)

function isLeapYear2(Year){
    if(Year % 100 !== 0 && Year % 4 === 0){
        return true;
    }
    else if(Year % 100 === 0 && Year % 400 === 0){
        return true;
    }
    else{
        return false;
    }
}
const result = isLeapYear2(2100);
const result2 = isLeapYear2(2024);
const result3 = isLeapYear2(2053);
console.log(result, result2, result3);