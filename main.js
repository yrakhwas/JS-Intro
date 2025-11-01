console.log("Hello, World!");
// alert("This is a simple JavaScript file.");
// // let age = prompt("How old are you?");

// // let newAge = +age + 10

// // alert("You are " + newAge + " years old.");

// if(confirm("Do you want to continue?")){
//     console.log("User wants to continue.");
// }
// else{
//     console.log("User does not want to continue.");
// }

// let x = 32

// x%2 === 0 ? console.log("Even") : console.log("Odd");

// console.log(false===0);
let choice = +prompt("Enter a number between 1 and 3:");

switch(choice){
    case 1:
        console.log("One");
        break;
    case 2:
        console.log("Two");
        break;
    case 3:
        console.log("Three");
        break;
    default:
        console.log("Invalid choice");
        break;
}
