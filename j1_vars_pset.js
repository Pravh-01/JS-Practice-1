str = "3"; // or let str = "3";
s = 3;

console.log("str + s = " +(str + s)); // concatination

console.log("\nstr - s = " +(str - s)); // actual operation

console.log(`\nTypes : \nstr: ${typeof str}, \ts: ${typeof s}`)

console.log(`\nparseInt(str) + s = ${parseInt(str) + s}\n`); //type converted to int

const pi = {
    value : 3.14,
    fraction : "22/7"
}
console.log(pi);

pi.symbol= "π";
console.log("\npi.symbol: "+ pi.symbol +"\n")

const dict= {
    word: "A meaningful combination of alphabets",
    number: "A numerical value, Positive, negative, Decimal, Zero",
    laptop: "A Portable Computer",
    mouse: "A device used to interact with OS",
    display: "a sub-part of computer for visual outputs"
}

console.log(dict)
