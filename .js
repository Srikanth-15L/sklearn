function square(num){
   return num*num;
}
let arr= [ {id:1,name:"sri",age:18,profession:"developer"},
   {id:2,name:"kanth",age:20,profession:"developer"},
   {id:3,name:"ravi",age:38,profession:"developer"} ];

   //prewritten javascript methods - map,filter,reduce
function printDeveloperByMap(){
         let arrnum = arr.map((element) => {
            if(element.profession === "developer"){
               return element;
            }
         })
         console.log(arrnum);
}
printDeveloperByMap();

var sq = square(2);
var sq1 = square(3);
 
console.log(sq);
//memory allocation and code execution


