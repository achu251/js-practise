let menu=["idly","dosa","parotta","pongal","poori","vada"]
//adding items in an array
console.log(menu.push("ombelete"));
//removing item in an array
console.log(menu.pop());
//iteration through for loop
for(let i=0;i<menu.length;i++){
    console.log(menu[i]);
}
//object
let person={
    name:"achu",
    orderitem:"dosa",
    quantity:"1",
    table:1
};
delete person.quantity;
console.log(person);

//function
function add(a, b) {
  let sum = 0;
  for (let i = a; i <= b; i++) {
    sum += i;
  }
  console.log("The total from", a, "to", b, "is:", sum);
}

add(1, 5); 



