let myFruit = "watermelon";

switch (myFruit) {
    case "orange":

    case "lemon":
        console.log("Citric");
        break;
    case "banana":
        console.log("Tropical");
        break;
    case "watermelon":
        console.log("Big Fruit");
        break;
}

let fruit = "grape";
let availableFruits = new Set(["lemon", "banana", "watermelon"]);
let isAvailable = (availableFruits.has(fruit)) ? "available" : "not available";

console.log(isAvailable);

let myFavoriteFruit = "orange";
let myAvailableFruits = {lemon: "Citric", watermelon: "Big Fruit", banana: "Tropical"};

console.log(myFavoriteFruit in myAvailableFruits);

let myAvailableFruits2 = ["lemon", "watermelon",  "banana"];
console.log(1 in myAvailableFruits2);
