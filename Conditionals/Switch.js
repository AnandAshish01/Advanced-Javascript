/*
Jab bhi koi value hai usko multiple onditions se check karna ho 
to hum switch use karte hain::
switch --> Ek key ko multiple values se check karte hain::
 */

// switch case
// switch (key) {
//     case value:

//         break;

//     default:
//         break;
// }

let month = 4;
switch (month) {
  case 1:
    console.log("Jan");
    break;
  case 2:
    console.log("Feb");
    break;
  case 3:
    console.log("March");
    break;
  case 4:
    console.log("Apr");
    break;
  case 5:
    console.log("May");
    break;
  case 6:
    console.log("Jun");
    break;

  default:
    console.log("Default case match");
    
    break;
}

/*
break: --> agar break statement na ho to vo agle saare values ko print karwa dega 
bina condition match karaye except default::: 
break control flow se bahar nikal deta hai ::
*/
//continue :to escape the current iteration and it doesnot break the flow of the program::