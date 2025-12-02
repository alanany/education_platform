const express = require("express");
const userController = require("../controllers/users_controller ");
const userRouter = express.Router();

userRouter
  .route("user/add.html").post(userController.createUser);

module.exports = userRouter;