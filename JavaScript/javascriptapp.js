//function one() {
    //return 1;
//}

//function two() {
    //return one() + one();
//}

//function three() {
    //let ans = two() + one();
    //console.log(ans);
//}

//three();


//let a=25;
//console.log(a);
//let b=10;
//console.log(b);
//console.log(a+b);

//synchronus nature
//but js is also asynchronous because it can handle events and casllbacks 

//setTimeout(() =>{
    //console.log("Hello World");
//}, 2000);
//setTimeout(() =>{
    //console.log(" World");
//}, 2000);
//console.log("This is a message after 2 seconds delay");


//h1 = document.querySelector("h1");

//function changeColor(color, delay, nextColorChange) {
    //setTimeout(() => {
        //h1.style.color = color;
        //if (nextColorChange) nextColorChange();
    //}, delay);
//}

//changeColor("red", 1000, () => {
    //changeColor("orange", 1000, () => {
        //changeColor("green", 1000, () => {
            //changeColor("yellow", 1000, () => {
                //changeColor("blue", 1000);
            //});
        //});
    //});
//});

// function saveToDb(data, success, failure) {
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if (internetSpeed > 4) {
//         success();
//     } else {
//         failure();
//     }
// }

// saveToDb(
//     "apna college",
//     () => {
//         console.log("success1: your data was saved");
//         saveToDb(
//             "hello world",
//             () => {
//                 console.log("success2: data2 saved");
//                 saveToDb(
//                     "shraddha",
//                     () => {
//                         console.log("success3: data3 saved");
//                     },
//                     () => {
//                         console.log("failure3: weak connection");
//                     }
//                 );
//             },
//             () => {
//                 console.log("failure2: weak connection");
//             }
//         );
//     },
//     () => {
//         console.log("failure1: weak connection");
//     }
// );


//the promise (("object")) represents the eventual Completion (or failure) of an asynchronus operation and its resulting value.
//it has resolve(success) & reject(failure)


// function saveToDb(data) {
//     return new Promise((resolve, reject) => {
//         let internetSpeed = Math.floor(Math.random() * 10) + 1;
//         if (internetSpeed > 4) {
//             resolve("success : data was saved");
//         } else {
//             reject("failure : weak connection");
//         }
//     });
// }

// saveToDb("apna college");

//promise chaining

// saveToDb("apna college")
//     .then(() => {
//         console.log("data1 saved");
//         return saveToDb("helloworld");
//     })
//     .then(() => {
//         console.log("data2 saved");
//         return saveToDb("shradha");
//     })
//     .then(() => {
//         console.log("data3 saved");
//     })
//     .catch(() => {
//         console.log("promise was rejected");
//     });

//then&catch
// savetoDb("apna college")
//     .then( () => {
//         console.log("promise was resolved");

//     })
//     .catch(() => {
//         console.log("promise was rejected");

//     });


// saveToDb("apna college")
//     .then((result) => {
//         console.log("data1 saved");
//         console.log("result of promise: ", result);
//         return saveToDb("helloworld");
//     })
//     .then((result) => {
//         console.log("data2 saved");
//         console.log("result of promise: ", result);
//         return saveToDb("shradha");
//     })
//     .then((result) => {
//         console.log("data3 saved");
//         console.log("result of promise: ", result);
//     })
//     .catch((error) => {
//         console.log("promise was rejected");
//         console.log("error of promise: ", error);
//     });


//applying promises on call back hell
h1 = document.querySelector("h1");

function changeColor(color, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            h1.style.color = color;
            resolve("color changed!");
        }, delay);
    });
}

async function demo() {
    await changeColor("red", 1000);
    await changeColor("orange", 1000);
    await changeColor("green", 1000);
    changeColor("blue", 1000);
}







// changeColor("red", 1000)
//     .then(() => {
//         console.log("red color was completed");
//         return changeColor("orange", 1000);
//     })
//     .then(() => {
//         console.log("orange color was completed");
//         return changeColor("green", 1000);
//     })
//     .then(() => {
//         console.log("green color was completed");
//         return changeColor("blue", 1000);
//     })
//     .then(() => {
//         console.log("blue color was completed");
//     });


