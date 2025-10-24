const arr=[1,2,3];
const obj={a:1,b:2,c:3};

console.log(arr[1]);
console.log(obj.a);

//array
arr.forEach((i,v) => console.log(i,v));
//object
Object.keys(obj).forEach(key=>console.log(key,obj[key]));

//array
console.log(arr.push(4)); //add end 
console.log(arr.splice(1,2));//remove at index 1

//object
console.log(obj.d=4); //add property
console.log(delete(obj.a)); //remove property
console.log(obj);