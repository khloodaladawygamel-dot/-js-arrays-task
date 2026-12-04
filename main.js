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
 
// Sentence Tools
sentenceInfo("I love learning JavaScript");
function sentenceInfo(sentence){
    let word = sentence.split(" ");
    let Longest = word[0];
    for(let i = 0; i < word.length; i++){
        if (word[i].length > Longest.length){
            Longest = word[i];
        }
    }
    console.log(`Words: ${word.length} 
First: ${word[0]} | Last: ${word[word.length -1]} \n Longest word: ${Longest} \n Reversed: ${word.reverse().join(" ")}`);
    
}

console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");

// Palindrome Checker
console.log(isPalindrome("level"));
console.log(isPalindrome("Racecar"));
console.log(isPalindrome("hello"));

function isPalindrome(word){
    let letter = word.split("").reverse().join("").toLowerCase();
   if(letter === word.toLowerCase()){
    return true;
   }
   return false;
}

console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");

// Two Classes
let classA = ["Ali", "Mona", "Omar", "Sara"];
let classB = ["Sara", "Hassan", "Ali", "Nour"];

function commonStudents(a , b){
  let Common = [];
  for(let i = 0; i < a.length ; i++){
    if(b.includes(a[i])){
        Common.push(a[i]); 
    }
  }
  return Common;
}
console.log(`Common (${commonStudents(classA , classB).length} ): ${commonStudents(classA , classB).join(",")}`);

function onlyIn(a , b){
    let Only_in_A = [];
    for(let i = 0; i < a.length; i++){
        if(!b.includes(a[i])){
           Only_in_A.push(a[i]);
        }
    }
    return Only_in_A;
}
console.log(`Only in A (${onlyIn(classA , classB).length}) : ${onlyIn(classA , classB).join(",")}`);
console.log(`Only in B (${onlyIn(classA , classB).length}) : ${onlyIn(classB , classA).join(",")}`);


function allStudents(a , b){
    let all = a.concat(b);
    let All_students = [];
    for(let i = 0; i < all.length; i++){
        if (!All_students.includes(all[i])){
             All_students.push(all[i]);
        }
    }
    return All_students;
}
console.log(`All students (${allStudents(classA , classB).length}) : ${allStudents(classA , classB).join(",")}`);


console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");

// Sort Names
let students = ["Omar", "Ahmed", "Sara", "Mona", "Karim"];
let names = students.slice();
console.log(`A to Z: ${names.sort()}`);
console.log(`Z to A: ${names.reverse()}`);
console.log(`Original: ${students.slice()}`);
console.log(`First: ${names.sort()[0]} | Last: ${names.sort()[names.length - 1]}`);
let count = 0;
for(let i = 0; i < names.length; i++){
    if(names[i].length > 4){
       count ++;
    }
}
console.log(`Names longer than 4 letters: ${count}`);


