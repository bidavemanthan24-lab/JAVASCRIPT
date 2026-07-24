let str="hello akshy";

console.log(str.length);
console.log(str.toUpperCase());
console.log(str.toLocaleLowerCase());
console.log(str.charAt(3));
console.log(str.at(-5));
console.log(str.includes("hello"));


let st="banana";
console.log(st.lastIndexOf("a"));

let asss="This is Good";
console.log(asss.startsWith("This  e"));//false 
console.log(asss.endsWith("Good"));//true
console.log(asss.slice(5,12));
console.log(asss.substring(0,4));
console.log(asss.replace("is","programing"));
console.log(asss);

let p="apple ,apple ,apple";
console.log(p.replaceAll("apple","banana"));
console.log(p.split(","));//convert string into array

let z= "hello";
console.log(p.concat(" ",z));//attach infront 
console.log(z.repeat(3)); 