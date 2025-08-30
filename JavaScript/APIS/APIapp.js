//Accessing Data from JSON
//JSON.parse(data): Method to convert a string data into a js object
//JSON.stringify(json):Method to convert a JS object data into JSON


// let jsonRes =
//  '{"fact":"The Maine Coone is the only native American long haired breed.","length":62}';


//  let validRes=JSON.parse(jsonRes);
//  console.log(validRes.fact);

//  let student = {
//     name:"Akhil",
//     marks:98,
//  };

//our first api request

// let url="https://catfact.ninja/fact";
// let url2="https://dog.ceo/api/breeds/image/random";

// // fetch(url)
//    .then((res)=> {
//     return res.json();
//    })
//    .then((data) => {
//     console.log("data1=", data.fact);
//     return fetch(url);
//    })
//    .then((res)=>{
//     return res.json();
//    })
//    .then((data2) => {
//     console.log("data2 =",data2.fact);
//    })
   
//    .catch((err) => {
//     console.log("ERROR -", err);

//    });

//using async and await
// async function getFacts() {
//     try{
//         let res=await fetch(url);
//         let data =await res.json();
//         console.log(data.fact);
        

//         let res2=await fetch(url);
//         let data2 =await res2.json();
//         console.log(data2.fact);


//     }catch (e){
//         console.log("error - ", e);
//     }

//     console.log("bye");
// }
// let btn=document.querySelector("button");

// btn.addEventListener("click", async () => {
//     let fact = await getFacts();
//     //console.log(fact);
//     let p= document.querySelector("#result");
//     p.innerText=fact;
// });

// async function getFacts() {
//     try{
//         let res=await axios.get(url);
//         return  res.data.fact;
//     }catch (e) {
//         console.log("error - ", e);
//         return "No fact found";
//     }
// }


// btn.addEventListener("click", async () => {
//     let link = await getImage();
//     //console.log(fact);

//     let img= document.querySelector("#result");
//     img.setAttribute("src",link);

//     console.log(link);
// });

// async function getFacts() {
//     try{
//         let res=await axios.get(url2);
//         return  res.data.message;
//     }catch (e) {
//         console.log("error - ", e);
//         return "/";
//     }
// }

// const url="https://icanhazdadjoke.com/";

// async function getJokes() {
//     try{
//         const config= {headers: { Accept:"application/json"}};
//         let res =await axiox.get(url, config);
//         console.log(res.data);
//     } catch(err){
//         console.log(err);

//     }
// }




let url ="http://universities.hipolabs.com/search?name=";
let btn =document.querySelector("button");

btn.addEventListener("click", async () => {
    let country=document.querySelector("input").value;
    console.log(country);

    let colArr=await getColleges(country);
    show(colArr);
});

function show(colArr) {
    let list=document.querySelector("#list");
    list.innerText="";
    for (col of colArr){
        console.log(col.name);

        let li=document.createElement("li");
        li.innerText=col.name;
        list.appendChild(li);
    }
}

async function getColleges(country){
    try{
        let res= await axios.get(url + country);
         return res.data;
    }catch (e) {
        console.log("error : ", e);
        return [];
    }
}