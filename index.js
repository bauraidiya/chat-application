const express = require("express");
const app= express();

const mongoose= require("mongoose");

const path= require("path");

const Chat= require("./models/chat.js");

const ExpressError= require("./ExpressError.js");

const methodOverride = require("method-override");
app.use(express.urlencoded({extended:true}));

app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views"));

app.use(methodOverride("_method"));

app.use(express.static(path.join(__dirname, "public")));
main().then((res)=>{
    console.log("Connection successfull");
})
.catch(err=>console.log(err));
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/ChatApp');
}

function asyncWrap(fn){
    return function(req,res,next){
        fn(req, res, next).catch((err)=> next(err));
    };
}
//View Route
app.get("/", (req,res)=>{
    res.send("ROOT ROUTE");
});

//
app.get("/chats", asyncWrap (async(req,res)=>{
let chats= await Chat.find();
   res.render("index.ejs",{chats});
})
);

app.get("/chats/new", (req,res)=>{
    res.render("new.ejs");
});
app.post("/chats",asyncWrap( async (req,res)=>{
    let {from, to ,msg}=  req.body;

    if (!from || !to || !msg) {
        throw new ExpressError(400, "All fields are required");
    }

   let newChat= new Chat({
    from: from,
    to:to,
    msg:msg,
    created_at: new Date()
   });

   await newChat.save();
   
   res.redirect("/chats");
})
);


app.get("/chats/:id/edit", asyncWrap(async(req,res)=>{
     let {id}= req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", {chat});
})
);

app.get("/chats/:id",asyncWrap(async(req,res, next)=>{
        let {id}= req.params;
    let chat = await Chat.findById(id);
    if(!chat){
        next(new ExpressError(500, "chat not found"));
    }
    res.render("edit.ejs", {chat});
    
})
);
//UPDATE ROUTE
app.put("/chats/:id",asyncWrap( async (req,res)=>{
        let {id}= req.params;
    let {msg :newMsg}= req.body;
    let updatedChat= await Chat.findByIdAndUpdate(id, {msg: newMsg}, {runValidators:true, new: true});
    console.log(updatedChat);
    res.redirect("/chats");
    
})
);

//DESTROY ROUTE
app.delete("/chats/:id", asyncWrap( async (req,res)=>{
    let {id} = req.params;
    let deletedChat= await Chat.findByIdAndDelete(id);
    console.log(deletedChat);
    res.redirect("/chats");
})
);

app.use((err,req,res,next)=>{
    let {status=500, message="Some error occured"}= err;
    res.status(status).send(message);
});

app.listen(8080, ()=>{
    console.log("App is listening for 8080");
});