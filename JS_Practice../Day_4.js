// // // // // Task 1--

// // // // // function greet(name){
// // // // //     console.log("Hello,",name,"!")
// // // // // }
// // // // // greet("Aman");
// // // // // greet("Riya");

// // // // // Task 2--

// // // // // function add(a,b){
// // // // //     console.log(a+b)
// // // // // }
// // // // // add(5,3);


// // // // // function mul(a,b){
// // // // //     console.log(a*b)
// // // // // }
// // // // // mul(5,3);


// // // // // Task 3--

// // // // function isEven(n){
// // // //  if(n%2==0){
// // // //     console.log("Even")
// // // //  }
// // // //  else{
// // // //     console.log("Odd")
// // // //  }
// // // // }
// // // // isEven(56)
// // // // isEven(5)

// // // // Task 4--


// // // let isEvenArrow = (n) => {
// // //     if(n%2==0){
// // //     console.log("Even")
// // //     }
    
// // //     else{
// // //         console.log("Odd")
// // //     }
// // // }
// // // isEvenArrow(8)

// // // Task 5--

// // function big(a,b,c){
// //     if(a>=b&&a>=c){
// //         return a;
        
// //     }
// //     else if(b>=a&&b>=c){
// //         return b;
// //     }
// //     else{
// //         return c;
// //     }
// // }

// // big(56,7,345);

// // Task 6--

// function area(h,w){
//     return(h*w)
// }
// let result =area(5,6)
// console.log(result)


// Task 7--

function leap(n){
    for(let i=2000;i<=n;i++){
        if(i%4==0&&i%100!=0||i%400==0){
            console.log(i)
        }
    }
   
}
let result = leap(2024)
console.log(result)



// Task 8--
// function factorial(s){
//     let n =1;
//     for(let i=1;i<=s;i++){
//            n= n*i;
//     }
//     return n;
// }
// let result = factorial(5)


// console.log(result)

// function summ(n){
//     let sum =0;
//     while(n>0){
//         let dig =n%10;
//         sum = sum+dig;
//         n= Math.floor(n/10);
//     }
//     return sum;
// } 
// let result = summ(2345)
// console.log(result);

// // Task 9--

// Orally Completed

// Bonus--

// function calculstor(a,operator,b){

//     switch(operator){
//         case '+':
//             console.log(a+b)
//             break;
//         case '-':
//             console.log(a-b)
//             break;
//         case '*':
//             console.log(a*b)
//             break;
//         case '/':
//         console.log(a/b)
//         break;
//         default:
//             console.log("Invail Operator")
//             break;
//     }
//     calculstor(3,"*",7)
// }