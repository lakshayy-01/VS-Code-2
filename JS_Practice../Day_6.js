// // // // Task 1--

// // // // // let  student ={
// // // // //     name : "Riya",
// // // // //     age : 20,
// // // // //     course :"CS",
// // // // //     marks : { html:80, css: 75 , js: 90}
// // // // }

// // // // console.log(student.name)
// // // // console.log(student.marks.js)
// // // // console.log(student["course"])


// // // // Task 2--
//   let marks ={ html :50 ,css:50,js:50};
//    let total =0
//   for(let key in marks){
//     console.log(key,marks[key]);
//     total+= marks[key]
//   }
//   console,length(total)
// // // // Task 3--

// // // // let user ={
// // // //     name :"Riya",
// // // //     age :21,
// // // //     introduce(){
// // // //         return `Hi, I am ${user.name} and I am ${user.age} years old`
// // // //     }
// // // // }


// // // // Task 4--



// // // // Task 5--

// // // // let text ="   Hello JavaScript      "

// // // // console.log(text.trim())
// // // // console.log(text.toUpperCase())
// // // // console.log(text.trim().length)
// // // // console.log(text.trim().replace("JavaScript","World"))
// // // // console.log(text.includes("Script"))
// // // // console.log(text.slice(0,6))

// // // // Task 6--

// // // // let text = "I am learning JavaScript"
// // // // let arr=text.split(" ")

// // // // console.log(arr.length)

// // // let str ="hello"

// // // // let word = str.split(" ")
// // // // let rev = word.reverse();
// // // // let ss = rev.join(" ");
// // // // console.log(ss)

// // // for(let i= str.length-1;i>=0;i--){
// // //     console.log(str[i])
// // // }

// // // Task 7--

// // let str ="Madam"
// // let rev="";
// // for(let i=str.length-1;i>=0;i--){
// //     rev+=str[i]
// // }
// // if(str.toUpperCase==rev.toUpperCase){
// //     console.log("true")
// // }
// // else{
// //     console.log("false")
// // }

// // Task 8--


let result = str
    .split(" ")
    .map(word => word[0].toUpperCase() + word.slice(1))
    .join(" ");

console.log(result);