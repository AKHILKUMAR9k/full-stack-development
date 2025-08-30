const { render } = require("ejs");
const express = require("express");
const app=express();

const port=8080;


//Serving Static Files
app.use(express.static( "public"));
app.set("view engine", "ejs");
app.get("/", (req, res) => {
    res.render("home.ejs");
})


//render is to render an EJS template file into HTML and send it to the browser.
//Views Directory:
//const path=require("path");
//app.set("views", path.join(__dirname,"/views"));
//this will gives the exact path, when we run the index.js from outside.

app.get("/rolldice", (req, res) => {
    //now assume that we are getting the data from outside
    let diceVal=Math.floor(Math.random() * 6) +1;

    
    res.render("rolldice.ejs", { num : diceVal});
})

//Activity: Instagram EJS
//Create a basic template for instagarm page based on following route:
// /ig/:username

//Instagram page with EJS
//const instaData= require("./data.json");


app.get("/ig/:username", (req, res) => {
    // const followers=["adam","akhil","anish"];
    // let{username} = req.params;
    // res.render("instagram.ejs", {username,followers});
    let {username}= req.params;
    const instaData = require("./data.json");
    const data= instaData[username];
    if(data){
    res.render("instagram.ejs", {data});
    }else{
        res.render("error.ejs");
    }
});


app.listen(port, () => {
    console.log(`listening on port ${port}`);
});