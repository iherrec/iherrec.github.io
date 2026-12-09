// -----BUCLE FOR----
// let enumeration = [];

// for (let i = 0; i < 10; i++) {
//     enumeration[i] = i + 1;
// }

// console.log(enumeration);

//----BUCLE DO WHILE---
// let limit = 3;

// do {
//     limit--;
// } while(limit > 0);

// console.log("He acabado el bucle");

// --- BUCLE FOR IN ---
// let fruits = {a:"orange", b:"lemon", c:"grape"};

// for (let elem in fruits) {
//     console.log(fruits[elem]);
// }

// ---- BUCLE FOR OF ---
// let fruits = ["orange", "lemon", "grape"];

// for (let elem of fruits) {
//     console.log(elem);
// }


// let fruits = ["orange", "lemon", "grape"];

// for (let i = 0; i < fruits.length; i++) {
//     if (fruits[i] == "lemon") {
//     console.log(fruits[i]);
//     break;
//     }

//     console.log(fruits[i]);
// }

let fruits = ["orange", "lemon", "grape"];
let myOptions = new Set (["orange", "watermelon", "banana"]);

for ( let elem of fruits) {
    if (myOptions.has(elem)) {
        break;
    } else {
        continue;
    }
}