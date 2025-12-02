const { Router } = require('express');
const userController = require("../controllers/users_controller .js");
const { requireAuth } = require('../middleware/authMiddleware');
const userRouter = Router();
userRouter.get("/" ,requireAuth,userController.getAllUsers);

userRouter.get("/user/add.html",requireAuth, (req, res) => {
  res.render("user/add",{ user : req.user}); });

userRouter.get("/edit/:id",requireAuth, userController.getupdateUser);
userRouter.post("/user/addNew",requireAuth, userController.createUser);


userRouter.post("/search",requireAuth, userController.searchUser);



userRouter.get("/user/:id");
userRouter.get("/user/:id",requireAuth, userController.getSingleUser);
userRouter.delete("/delete/:id",requireAuth, userController.deleteUser);
// put method
userRouter.post("/user/edit/:id",requireAuth, userController.updateUser);

module.exports = userRouter;