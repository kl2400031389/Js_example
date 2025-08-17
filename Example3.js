let today=new Date()
console.log("Date:",today);
let student=["venky","mama","rahul"];
// //student.push("sita");
// //console.log(student);
// //student.unshift("amit");
// console.log(student);
// student.splice(2,1,"raj");
// console.log(student);
// student.pop("venky");
// console.log(student);
// student.pop("sita");
// console.log(student);
// for(let student of students)
// {
//     console.log(student);
// }
// let a=101;
// while(a<=103)
// {
//     console.log(a);
//     a++;
// }
// let f=1;
// do{
//     console.log("hostal floor:",f);
//     f++;
// }while(f<=3);
// console.log("Round 4.7:", Math.round(4.7));    // 5
// console.log("Round 4.3:", Math.round(4.3));    // 4
// console.log("Ceil 4.1:", Math.ceil(4.1));      // 5
// console.log("Floor 4.9:", Math.floor(4.9));    // 4
// console.log("Truncate 4.9:", Math.trunc(4.9)); // 4
// console.log("Absolute of -25:", Math.abs(-25)); // 25
// console.log("2^3:", Math.pow(2, 3));           // 8
// console.log("Square root of 49:", Math.sqrt(49)); // 7
let studentMap = new Map();
studentMap.set("101", {name:"Aditya",dept:"CSE"});
studentMap.set("102", {name:"Anjali",dept:"ECE"});
studentMap.set("103", {name:"Rahul",dept:"MECH"});
console.log("Student 101:", studentMap.get("101"));