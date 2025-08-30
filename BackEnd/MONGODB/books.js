//this topic is about schema validations , now we are creating the books schema

const mongoose= require('mongoose');

// mongoose.connect('mongodb://127.0.0.1:27017/test');

main()
.then(() =>{
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');

}

const bookSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,//if you miss providing title it raises an error,because it is required field
        //or else apart from the above stmnt if you enter wrong datatype it will also raises an error

    },
    author: {
        type:String,
    },
    price:{
        type:Number,
        min: [1, "Price is too low for amazon selling"],
    },
    discount: {
        type:Number,
        default:0,
    },
});

const Book=mongoose.model("Book",bookSchema);

// let book1=new Book({
//     title:"English",
//     author:"RD",
//     price:1200
// });
// let book1=new Book({
//     title:"Stories",
//     author:"akhil",
//     price:30
// });

// book1.save().then(res=>{
//     console.log(res);
// }).catch(err =>{
//     console.log(err);
// });


//Schema validations during updations
//Book.findByIdAndUpdate(here provide particular id)
//{price:-100},
//{runValidators:true}
//.then((res)=>{
//console.log(res);
// })
//.catch((err)=>{
    //console.log(err);
//})





//schema validations
// Schema with Validations
// const bookSchema = new mongoose.Schema({
//   title: {
//     type: String,
//     required: true, // title must be provided
//   },
//   author: {
//     type: String,
//   },
//   price: {
//     type: Number,
//     min: [1, "Please enter a valid price"], // validation with message
//   },
//   discount: {
//     type: Number,
//     default: 0, // if discount not given, it will take 0
//   },
//   genre: [String], // array of strings
//   category: {
//     type: String,
//     enum: ["fiction", "non-fiction"], // category can only be one of these
//   },
// });

// // Model
// const Book = mongoose.model("Book", bookSchema);

// // Creating a new document
// let book1 = new Book({
//   title: "Stories",
//   author: "akhil",
//   price: 30,
//   genre: ["drama", "adventure"],
//   category: "fiction",
// });

// // Save document
// book1
//   .save()
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

