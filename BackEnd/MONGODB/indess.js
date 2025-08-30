const mongoose= require('mongoose');

// mongoose.connect('mongodb://127.0.0.1:27017/test');

main()
.then(() =>{
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

//Schema

const userSchema= new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
})

//models
const User=mongoose.model("User", userSchema);

// const user1=new User({
//     name: "Adam",
//     email:"adam@yahoo.in",
//     age:48,
// });

// user1.save();

// User.insertMany([
//     {name:"Tony", email:"tony@gmail.com", age:50},
//     {name:"Peter", email:"peter@gmail.com", age:50},
//     {name:"Bruce", email:"bruce@gmail.com", age:50},
// ]).then((res) =>{
//     console.log(res);
// });

//User.find({age: {$gt:47} })
// User.findOne({age: {$gt:47}})
// .then((res) =>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// });

//User.updateOne({name:"Bruce"},{age:49})
// User.updateMany({age:{$gt:48}},{age:55})
// .then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// });


User.deleteOne({age:48})
//User.deleteMany({age:48})
//same as above replace with findIdAndDelete
//findOneAndDelete
.then((res)=>{
    console.log(res);
});


