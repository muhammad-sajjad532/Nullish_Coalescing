//Nullish Coalescing
let user = "";
console.log(user ?? "Guest"); //nullish coalescing operator

let userAge = 0;
console.log(userAge || 18); //18 (wrong, 0 is valid age) to handle this use nullish
console.log(userAge ?? 18); //it will print 0