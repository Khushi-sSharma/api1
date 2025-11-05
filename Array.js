const arr=[1,8,9,45,76,43,2,0,87,98];
//const arr=new Array()

//accessing all the element of arr
console.log("The elements of array are :");
for(let i=0;i<arr.length;i++)
{
    console.log(arr[i]);
    
}

//to find the length
let  n=arr.length;
console.log("Length of array is : "+n);


//sorting the array.
 const arr1=arr.sort((a,b)=>a-b);//ascending order; 
 console.log(arr1);
 // const arr1=arr.sort((a,b)=>b-a); descending order.


//for searching the element from arr
 let x=arr.indexOf(43)
 console.log("The element present in array at index : "+x);

 //To find if element exist in arr or not
 let y=arr.includes(4)
 console.log("The element present in array : "+y)