age = 18;

// if( 10 <= age && age <= 16){
//     console.log("Have Fun")
// }

console.log(`${ age >= 18 ? "Yes" : "No"}`)

switch (age) {
    case 17 : console.log("Focus Until u Learn to Drive");
        break;
    case 18 :console.log("U can Drive But with Focus");
        break;
    case 19 : console.log("BE SERIOUS, It is the Hard TIME");
        break;
    default: console.log("Do what is Right,not Enjoying");
        break;
}

let x = 22;

if(x % 2 == 0 || x % 3 == 0){
    console.log("It is Either Multiple of 2 or 3");
}

if(x % 2 == 0 && x % 3 == 0){
    console.log("It is multiple of 6");
}
