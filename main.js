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

//  Reverse
let numbers = [1, 2, 3, 4, 5];
function reverseArray(arr){
    let MyReverse = [];
    for(let i = arr.length - 1; i >= 0 ; i--){
        MyReverse.push(arr[i]) 
    }
  return `My reverse: ${MyReverse}`;
}
console.log(reverseArray(numbers));
console.log(`Original after my function: ${numbers}`);
console.log(numbers.reverse());
console.log(`Original after reverse(): ${numbers}`);

console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");

// Remove Duplicates
let number = [1, 2, 2, 3, 4, 4, 4, 5, 1];
function removeDuplicates(arr){
  let Unique = [];
  for(let i = 0; i < arr.length; i++){
    if(!Unique.includes(arr[i])){
        Unique.push(arr[i]);
    }
  }
  return `Unique: ${Unique} \n Removed: ${number.length - Unique.length} items`;
}
console.log(removeDuplicates(number));

console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");

// Playlist
let playlist = [" Song A ", " Song B ", " Song C ", " Song D ", " Song E "];
let newSongs = [" Song Y ", " Song Z "];
let topThree = playlist.slice(0 , 3);
console.log(`Top three: ${topThree.join( "| ")}`);
let removed = playlist.indexOf(" Song C ");
if(removed !== -1){
    playlist.splice(removed , 1);
}
playlist.splice(1 , 0 , "Song x")
let SongsCount = playlist.concat(newSongs.join(" | ")) ;
console.log(`Final playlist: ${SongsCount.join(" | ")} \n Songs count: ${SongsCount.length}`);

 console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
 