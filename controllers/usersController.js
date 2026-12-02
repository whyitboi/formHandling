import { UsersStorage } from "../storages/usersStorage.js";

export function usersController() {
  const usersLisGet = (req, res) => {
    res.render("index", {
      title: "Users List",
      users: usersStorage.getUsers(),
    });
  };

  const usersCreateGet = (req, res) => {
    res.render("createUser", { title: "Create user" });
  };
  const usersCreatePost = (req, res) => {
    const { firstName, lastName } = req.body;
    usersStorage.addUser({ firstName, lastName });
    res.redirect("/");
  };
}
