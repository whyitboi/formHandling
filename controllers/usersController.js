import { usersStorage } from "../storages/usersStorage.js";
import { body, validationResult, matchedData } from "express-validator";

const alphaErr = "must be only letters";
const lengthErr = "must be between 3 and 10 characters";

const validateUser = [
  body("firstName")
    .trim()
    .isAlpha()
    .withMessage(`First name ${alphaErr}`)
    .isLength({ min: 3, max: 10 })
    .withMessage(`First name ${lengthErr}`),
  body("lastName")
    .trim()
    .isAlpha()
    .withMessage(`Last name ${alphaErr}`)
    .isLength({ min: 3, max: 10 })
    .withMessage(`Last name ${lengthErr}`),
];

export const usersListGet = (req, res) => {
  res.render("index", {
    title: "Users List",
    users: usersStorage.getUsers(),
  });
};

//Controllers for creating the user
export const usersCreateGet = (req, res) => {
  res.render("createUser", { title: "Create user" });
};

// export const usersCreatePost = (req, res) => {
//   const { firstName, lastName } = req.body;
//   usersStorage.addUser({ firstName, lastName });
//   res.redirect("/");
// };

export const usersCreatePost = [
  validateUser,
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .render("createUser", { title: "Create user", errors: errors.array() });
    }
    const { firstName, lastName } = matchedData(req);
    usersStorage.addUser({ firstName, lastName });
    res.redirect("/");
  },
];

//Controllers for updating the user
export const usersUpdateGet = (req, res) => {
  const user = usersStorage.getUser(req.params.id);
  res.render("updateUser", { title: "Update user", user: user });
};

export const usersUpdatePost = [
  validateUser,
  (req, res) => {
    const user = usersStorage.getUser(req.params.id);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("updateUser", {
        title: "Update user",
        user: user,
        errors: errors.array(),
      });
    }
    const { firstName, lastName } = matchedData(req);
    usersStorage.updateUser(req.params.id, { firstName, lastName });
    res.redirect("/");
  },
];
