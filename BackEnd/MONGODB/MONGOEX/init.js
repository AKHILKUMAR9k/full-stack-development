const mongoose=require("mongoose");
const Chat=require("./modelsex/chat.js");




main()
.then(()=>{
    console.log("connection successfull");
})

.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allChats = [
    {
        from: "neha",
        to: "prreti",
        msg: "Send me notes for the exam",
        created_at: new Date(),
    },
    {
        from: "prreti",
        to: "neha",
        msg: "Sure, I’ll send them in 10 mins",
        created_at: new Date(),
    },
    {
        from: "arjun",
        to: "neha",
        msg: "Are we meeting after class?",
        created_at: new Date(),
    },
    {
        from: "neha",
        to: "arjun",
        msg: "Yes, let’s meet at the library",
        created_at: new Date(),
    },
    {
        from: "ravi",
        to: "prreti",
        msg: "Did you complete the project?",
        created_at: new Date(),
    },
    {
        from: "prreti",
        to: "ravi",
        msg: "Almost done, I’ll finish by tonight",
        created_at: new Date(),
    }
];


Chat.insertMany(allChats);