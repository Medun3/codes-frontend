// alert("welcome the world")
// console.log('hi');
// console.table('medun');
// console.log([1,2,3,4]);
// console.log({myname:'medun', age:30});
// console.table({name:"medun", age:30});
// console.error('sample error')
// console.warn('sample error')
// console.clear()
// console.time('timer');
//     for(i=0;i<20; i++)
//         {
//             console.log(i);
//         }

// console.timeEnd('timer');
// var age = 85;
// var result= age>=18?"done":"cancel";
// console.log(result)


// function welcome (name){
//     const result= name?name:"no name"
//     console.log("welcome",result)
// }
// welcome('medun')

// user ={'name':'medun'}

// const greeting=(user)=>
//     {
//         const name= user?user.name:"no name";
//    return "hi"+" "+ name;
// }
// console.log(greeting(user));

 var a= 12;
 var b= 20;
 console.log(a&=b)


 const num=[2,4,6,8,10];

let sq= num.map((value)=>{
  // console.log(num);
  
  return Math.sqrt(value).toFixed(2);
});

console.table(sq);
