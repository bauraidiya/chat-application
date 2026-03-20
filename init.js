const mongoose= require("mongoose");
const Chat= require("./models/chat.js");

main().then((res)=>{
    console.log("Connection successfull");
})
.catch(err=>console.log(err));
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/ChatApp');
}

let allChats=[
    {
    from: "aman",
    to:"Sahil",
    msg: "Nice to meet you",
    created_at:new Date()   
    },
    {
    from: "Kalpana",
    to:"Diya",
    msg: "Teach me JS callbacks",
    created_at:new Date()   
    },
    {
    from: "Gaurav",
    to:"Shiwank",
    msg: "I love coding!",
    created_at:new Date()   
    },
    {
    from: "Suhani",
    to:"Simran",
    msg: "Please send me JS notes",
    created_at:new Date()   
    },
    {
    from: "Abhijeet",
    to:"Diya",
    msg: "All the Best",
    created_at:new Date()   
    }
];

Chat.insertMany(allChats);

