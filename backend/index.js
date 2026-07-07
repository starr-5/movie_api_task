// .map() = this method accepts a callback and applies that function
//          to each element of an Array, then returns a new array

const numbers = [1,2,3,4,5]
const squares = numbers.map(square);

function square(element){
    return Math.pow(element,2)
}

const students=["Spongebob", "Patrick","Squidward","Sandy"]
const studentsUpper=students.map(upperCase);

function upperCase(element){
    return element.toUpperCase();
}

const dates=["2024-1-10", "2025-2-20", "2026-3-30"];
constformattedDates = dates.map(formatDates);

function formatDates(element){
    const parts = element.split("-")
    return `${parts[2]}/${parts[1]}/${parts[0]}}`;
}

// .filter() = creates a new array by filtering
//             out elements

let numberss = [1,2,3,4,5,6,7];
let evenNums = numberss.filter(isEven);
let oddNums = numberss.filter(isOdd);

function isEven(element){
    return element %2 === 0;
}
function isOdd(element){
    return element %2 !==0;
}

