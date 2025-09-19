const Mongoose = require("mongoose")
const Schema= Mongoose.Schema


const userSchema = new Schema ({
    name: String,
    email: String,
    password:String
})

module.exports = Mongoose.model("user", userSchema)