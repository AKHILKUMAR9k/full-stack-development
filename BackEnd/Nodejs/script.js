// let n=5;
//for (let i=0; i<n;i++) {
//console.log("hello,",i);
//}
//console.log("bye!");

//Process : this object provides information about, and control over, the current Node.js process.
//Process.argv:returns an array containing the command-line arguments passed when the Node.js process was launched.

// let args=process.argv;

// for(let i=2; i<args.length;i++){
//     console.log("hello to", args[i]);
// }


// const info = require("./Fruits");

// console.log(info);


import { sum, PI} from "./math.js";

console.log(sum(1,2));