
//sum,sub.,mul.,div.,modules,Exponentiation


// let a = 5;
// let   b =2;

// console.log('a=',a ,"& b=",b);

// console.log("a+b =", a+b );

// console.log("a-b =", a-b );

// console.log("a*b =", a*b );

// console.log("a/b =", a/b );

// console.log("a%b =", a%b );

// console.log("a**b =", a**b );  //5^2

//unary operator (increment & decrement)

// let a = 5;
// let   b =2;
//  console.log('a=',a ,"& b=",b);
//  a = a+1; //6
//  console.log("a=",a );
//short cut avabee kaj koreee unary operator diya



// let a = 5;
// let   b =2;

//   console.log('a=',a ,"& b=",b);
// //  a++; //6
// //  console.log("a=",a );


// // a--; //5
// //  console.log("a=",a );


// console.log("a--=",a-- );

// console.log("a =",a );



// let a = 5;
// let   b =2;

// a += 4; 
// console.log("a = ", a );  //9

// a -= 4; 
// console.log("a = ", a );  

// a *= 4; 
// console.log("a = ", a );  


// a /= 4; 
// console.log("a = ", a );  

// a **= 4; 
// console.log("a = ", a );  



//comparison operators

// let a = 5;
// let   b =2;

// console.log("a == b", a==b);  //  true or false 

// console.log("a === b", a===b);

// console.log("a != b", a!=b);

// console.log("a !== b", a!==b);


// let a = 6;
// let   b =5;

// // let cond1 = a > b;
// // let cond2 = a === 6;
// // console.log("cond1 && cond2 =", cond1 && cond2);

// // shortcut
// console.log("cond1 && cond2 =", a > b && a === 6);

// console.log("cond1 || cond2 =", a > b || a === 6);

// console.log("!(a<b) =",!(a<b ) );





//conditional statements

//if statement

// let age = 14;
// if (age >=18){

// console.log("you can vote");

// };

// if (age <18){

// console.log("you can't vote");

// };



// let mode ="dark";
// let color ;
// if (mode === "dark"){

//     color = 'black';
// }

// if (mode === "light"){

//     color = 'white';


// console.log(color);

//if-else statement



// let mode ="dark";
// let color ;
// if (mode === "dark"){

//     color = 'black';
// }
// else
// {

//     color = 'white';

// }
// console.log(color);

//same as for age example

//odd or even

// let num =9;
// if(num%2 === 0){
//     console.log(num,"is even");
// }
// else{

//     console.log(num,"is odd")
// }

// let age = 14 ;
// if(age<18){

//     console.log("junior");
// }
// else if(age> 60) {

//   console.log("senior");

// }

// else{

// console.log("middle");

// }

// //Ternary Operators


// let age = 25;
// let result = age >= 18 ? "adult" : "not adult";

// console.log(result);

// //it is alternative of if else
// alert('hello'); //it will display on website as a popup

// let name = prompt('whats your name?');
// console.log('my name is', name );


// let num = prompt("enter a number");    
// if(num % 5 === 0){

//     console.log(num, "is a multiple of 5");

// }else{

//      console.log(num, "is not multiple of 5");
// }
//another example




// let score = prompt("enter your score (0-100):");
// let grade;


//  if(score >= 80 && score <=100){
//     console.log(score," IS A+");

// } else if (score >= 70 && score <=79){


//        console.log(score," IS B");

// } else if  (score >= 60 && score <=69){

//  console.log(score," IS B");


// }


// //or another vabeee o koraa jayy


// let score = prompt("enter your score (0-100):");
// let grade;


//  if(score >= 80 && score <=100){
// grade = "a+";

// } else if (score >= 70 && score <=79){

// grade = "b";

// } else if  (score >= 60 && score <=69){

// grade = "c";
// }
//  console.log("your grade is", grade);





//loops and strings

// for (let i = 1; i <=1000; i++){

// console.log("Rakib");

// }
// //i++ or i=i+1 o lekhaaa jayy



//calculate sum  to sum of 1 to n
// let sum =0;
// for (let i=1; i<=5; i++){

// sum =  sum+i

// }

// console.log("sum =",sum);
// let sum =0;

// let n=5;
// for (let i=1; i<=n ; i++){

// sum =  sum+i

// }

// console.log("sum =",sum);


//ex:

// for (let i = 1; i <=100; i++){

// console.log("i=", i );

// }
//infinite loops

// for (let i = 1; i>= 0; i++){

// console.log("i=", i );

// }

//WHILE LOOPS

// let i = 1;
// while (i <= 10) {
//   console.log("Number:", i);
//   i++;
// }

//example

// let gameNum = 25;
// let userNum = prompt("Guess the game number = ");
// while (userNum != gameNum){

// userNum =prompt ("You entered wrong number,guess again");


// }

// console.log("congratulations!");


// function

// function mySchool() {


// console.log("we are learning js");
// console.log("we complete it");

// }
// mySchool();