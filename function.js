for( let i = 3; i <= 15; i++){
    if ( i % 3 === 0  && i % 2 === 0){
console.log("yes")
    }else{
        console.log(i);
    }
}

//3 !(false || false )&& true  = true 
// 4  true || (false && !true ) = true 
// 5 !(true && false )&& (false || true) = false 
// 6 ( false && true) || (!false && false)= false 
// 7 !(true || false ) && true =true 
//8 (true && false ) || (false && true )= true 
//9 = false 
//10 
for (let i = 1; i <= 45; i++){
    if ( i % 3 ===0  && i % 5 ===0){
        console.log
    }else
        if ( i % 3 === 0  ){
        console.log("fizz")
    }
    if (i % 5 === 0){
        console.log("buzz")
    }else{
        console.log(i)
    }
    }

    const number = [2, 7, 6 ,8 ,6]

for (let i = 0; i <= 4; i++){
    console.log(number[i])
}

 age = 20; {
    if ( age >= 18){
        console.log("Насанд хүрсэн")
    }else{
        console.log("Насанд хүрээгүй")
    }
}


let number = -7;

if (number > 0) {
    console.log("Эерэг тоо");
} else if (number < 0) {
    console.log("Сөрөг тоо");
} else {
    console.log("Тэг");
}

let score = 75;

if (score >= 90 && score <= 100) {
    console.log("A");
} else if (score >= 80 && score <= 89) {
    console.log("B");
} else if (score >= 70 && score <= 79) {
    console.log("C");
} else if (score >= 60 && score <= 69) {
    console.log("D");
} else if (score < 60) {
    console.log("F");
}

for (let i = 1; i <= 10; i++){
    console.log(i)
}

for ( let  i = 0; i <= 20; i = i + 2){
    console.log(i)
}


const numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let total = 0;

for (let i = 1; i <= 10; i++) {
    total += i;
}

console.log( total);


for (let i = 1; i <= 30; i++){
        if ( i % 3 === 0  ){
        console.log(i)
    }
}


for (let i = 1; i <= 30; i++){
        if ( i % 3 === 0  ){
        console.log("fizz")
    }else{
        console.log(i)
    }
}
let numbers = [12, 5, 27, 8, 19, 34, 6];
for ( let i = 5; i <= 5; i++){
    console.log(numbers[i])
}
const scores = [45, 80, 67, 30, 90, 55, 72];
let total = 0;

for (let i = 0; i < scores; i++) {
  if (scores[i] >= 60) {
  total += 1;
  console.log("Тэнцсэн")
  }else{
    console.log("Тэнцээгүй")
  }
}
