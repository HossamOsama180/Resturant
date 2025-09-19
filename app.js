const express = require("express");
const { default: mongoose } = require("mongoose");
const userRoutee = require("./Routes/user");
const app = express()

app.use(express.json());

const url = "mongodb+srv://hossamosamaz180_db_user:123res@resturant.mgi5svq.mongodb.net/"

const connectDB = async () => {
    try {
        await mongoose.connect(url)
        console.log("connect done");

    } catch (err) {
        console.log(err)
    }
}
connectDB()

app.use("/", userRoutee)



app.listen(5000)