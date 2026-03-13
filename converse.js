// Inch to feet

function InchToFeet(inch){
    const Feet = inch/12;
    return Feet;
}
const shuvoHight = InchToFeet(75);
console.log(shuvoHight)

function mileToKilo (mile){
    const kilo = mile * 1.60934;
    return kilo
}
const Result = mileToKilo(2)
console.log(Result)

function kiloToMile(kilo){
    const mile = kilo * 0.621371;
    return mile
}

const result = kiloToMile(2);
console.log(result)

function gramToKilogram (gram){
    const kilogram = gram * 0.001;
    return kilogram;
}

const ReSult = gramToKilogram(2);
console.log(ReSult)