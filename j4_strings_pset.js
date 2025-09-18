console.log("har\"")
// considers har"
console.log('length: ' + "har\"".length);
// => 4

a = "String".includes("S")
console.log(`String.include(S) : ${a}`);

a = "String".endsWith("g")
console.log(`String.endsWith("g"): ${a}`);

a = "String".startsWith("g")
console.log(`String.startsWith("g"): ${a}`);

let str = "Chk Chk Lo Hoje";
a = str.toLowerCase();
console.log(a);

let str1 = "PLease give me Rs 1000"
let temp = parseInt(str1.slice(18, 22))
console.log(temp);

a1= str1.replace("1000","1k")
console.log(a1);
// String can't be changed in itself, changes can be stored in the new one.