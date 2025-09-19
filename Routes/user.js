const express = require("express")
const Router = express.Router()
const userController = require("../Controllers/user")






// REGESTER
Router.post("/api/user", userController.createuser)
Router.get("/api/user", userController.getall)

//login

Router.post("/api/user/login", userController.Login)    
module.exports = Router 