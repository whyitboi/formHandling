import { Router } from "express";
import * as usersController from "../controllers/usersController.js";

export const usersRouter = Router();

//List users
usersRouter.get("/", usersController.usersListGet);

//Add new user
usersRouter.get("/create", usersController.usersCreateGet);
usersRouter.post("/create", usersController.usersCreatePost);

//Search users
usersRouter.get("/search", usersController.searchUserGet);

//Update users
usersRouter.get("/:id/update", usersController.usersUpdateGet);
usersRouter.post("/:id/update", usersController.usersUpdatePost);

//Delete users
usersRouter.post("/:id/delete", usersController.userDeletePost);
