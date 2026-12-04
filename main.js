// Shopping List
let shoppingList = [" Milk " , " Bread " , " Eggs "];
shoppingList.push (" Cheese ");
shoppingList.unshift (" Water ");

console.log(`After adding: ${shoppingList}`);
console.log(`Items count: ${shoppingList.length}`);
 
let last = shoppingList.pop();
console.log(`Removed:  ${last}`);
// console.log(shoppingList);

let first = shoppingList.shift();
console.log(`Removed: ${first}`);
// console.log(shoppingList);

console.log(`Final list: ${shoppingList}`);
console.log(`Items count: ${shoppingList.length}`);

console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");

// Search
let drinks = ["Water", "Juice", "Cola", "Tea"];
function findItem(arr, item){
    if(arr.includes(item)){
        let place = arr.indexOf(item);
        return (`${item} found at index ${place}`);
    }
    else{ return (`${item} is not found`);
    }
}

console.log(findItem(drinks , "Coffee"));
console.log(findItem(drinks , "Cola"));

console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");

// Grades Report
let grades = [85, 42, 90, 67, 30, 78, 55];
function gradesReport(grades){
    // sum , average
    let sum = 0;
    for(let i = 0 ; i < grades.length ; i++){
        sum += grades[i];
    }
    let Average = (sum / grades.length).toFixed(2);
     
    // max , min
    let highest = grades[0];
    let Lowest = grades[0];
    let Passed = 0;
    let Failed = 0;
    for (const grade of grades) {
        if(grade > highest ) 
            {highest = grade;}
        if(grade < Lowest)
            {Lowest = grade}
        //Passed , Failed
        if(grade >= 50)
            { Passed ++ ;}
        else{Failed ++ ;}
    }
let Report = `
    Sum : ${sum}
    Average : ${Average}
    Highest : ${highest}
    Lowest : ${Lowest}
    Passed : ${Passed}
    Failed : ${Failed}
`;
console.log(Report);
}
gradesReport(grades);

console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
