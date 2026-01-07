const mongoose = require('mongoose');
const Chat =require("./models/chat.js")


main().then(()=>{
    console.log("connected")
})
.catch(()=>{
    console.log("error in connecting")
})

async function main() {
    mongoose.connect('mongodb://127.0.0.1:27017/whatsapp')
    
}

let allNotes=[


];
Chat.insertMany(allNotes)