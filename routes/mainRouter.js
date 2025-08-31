const Router = require("express");
const mainRouter = Router();
const usersController = require("../controllers/usersController");

// attach root controller
mainRouter.get("/", usersController.rootGet);
mainRouter.get("/new", usersController.newGet);
mainRouter.post("/new", usersController.addUserPost);

module.exports = mainRouter;
