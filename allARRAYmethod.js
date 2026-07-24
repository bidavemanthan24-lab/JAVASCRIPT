let toppers =["google","amazon","microsoft","Nvida"];
let loosers =["Zebpay","Stayzilla","Tapzo"];
console.log(toppers.length);
console.log(toppers.push("apple"));
console.log(toppers.pop("Nvida"));
console.log(toppers.unshift("IT TOPPERS = "));
console.log(toppers.shift);
console.log(toppers.includes("amazon"));
console.log(toppers.indexOf("microsoft"));
console.log(toppers.join("-"));//convert array into string.
console.log(toppers.slice());//Returns a copy. 
console.log(toppers.reverse());
console.log(toppers.concat(loosers));
 
let num = [10,20,30];
let results = num.map(num => num*2);//creat new array with arithmetc op.
console.log(results);

let nums=[10,20,30,40]; 
let result=nums.filter(num=>num>9); //returns the first grater element.
 console.log(result);   
 console.log(nums.find(num=>num>15)); //Returns the first grater element. 