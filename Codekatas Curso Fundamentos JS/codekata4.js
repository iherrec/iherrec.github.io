function getCopyright(name, year){
    let copyright = name + " - " + year;
    return copyright;
}

// let result = getCopyright("OpenWebinars", 2026);
// console.log(result);

let result = function (name, year, formatter) {
    let copyright = formatter(name, year);
    return copyright;
};

let formatter = function(name, year) {
    return name + " | " + year;
}
console.log(result("Iván", 2026, formatter));

(function(name, year) {
    console.log(name, year);
})("Iván", 2027);