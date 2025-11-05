//scope: Function-speed (available throughout the function in which it is declared)
//can be redeclared and reassignment in  the same scope.

var x=10;
varx=20;
console.log(x);


//scope:block-scoped(only available inside the { } where it is declared).
//cannot be redeclared in the same block,but can be reassigned.

let y=10;
//let y=20;
y=20; //reassignment is fine..
console.log(y);


//Block-scoped ( like let )
//Cannot be redeclared and cannot reassign 

const z=10;
//z=20; not allowed
const arr=[1,2,3];
arr.push(4); //allowed modification
console.log(arr);
//arr=[5,6]; //not allowed reassignment

