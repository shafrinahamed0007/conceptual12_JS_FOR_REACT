/**
 * falsy value => false, 0, "", null, undefiend, NaN
 * truthy value => falsy value gula baad diye baki sob truthy value
 *
 */

// console.log(5*"test");

if ("Hello") {
  console.log("If block Triggered");
} else {
  console.log("Else Block Triggered");
}

let arr = [1, 2, 3, 5, 6, 300];
let isThreeExits = arr.find(elem=> elem === 3);
console.log(isThreeExits)


let isTrheeHundredExist = arr.find(elem => elem === 300)
if(isTrheeHundredExist){
    console.log("Yes, 300 exist")
}else{
    console.log("No, 300 does not exits")
}