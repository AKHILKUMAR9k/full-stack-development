const express=require("express");
const app=express();

let port=8080;

app.listen(port, ()=> {
    console.log(`app is listening on port ${port}`);
});

//Ports: are the logical endpoints of a network connection that is used to exchange information between a web server and a web client.

// app.use((req, res) => {
//     //console.log(req);
//     console.log("request received");
//     res.send("this is a basic response");
// });

app.get("/", (req, res) => {
    res.send("hello, i am root");
});

app.get("/username/:id", (req, res) => {
    let { username}=req.params;
    let htmlStr=`<h1>Welcome to the page of @${username}!</h1>`
    res.send(htmlStr);
});


//QueryStrings

app.get("/search", (req, res) => {
    let{q} =req.query;
    if(!q){
        res.send("<h1>nothing searched</h1>");
    }
    res.send(`<h1>search results for query: ${q}</h1>`);
});

// app.get("/apple", (req, res) => {
//     res.send("you contacted apple path");
// });
// app.get("/orange", (req, res) => {
//     res.send("you contacted orange path");
// });

// app.get("*", (req, res) => {
//     res.send("this path does not exists");
// });

// app.post("/", (req, res) => {
//     res.send("you sent a post request to root");
// });

//Sending a Response: there mainly two things 
//request(http->text based)object, the express will convert the text based content into code or particular object called parsing, it is happening because it should be understandable by the javascript
//because many people will written in different languages or uses,but express will convert it to understandable by js

//Routing:it is process of selecting a path for tarffic in a network or netween or across multiple networks.

//Nodemon: To automatically restart server with code changes

