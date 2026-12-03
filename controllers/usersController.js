import { usersStorage } from "../storages/usersStorage.js";
import { body, validationResult, matchedData } from "express-validator";

const alphaErr = "must be only letters";
const lengthErr = "must be between 3 and 10 characters";
const emailErr = "must be an email address";
const ageErr = "must be between 18 and 120";
const bioLengthErr = "must be a maximum of 200 characters";

const validateUser = [
  body("firstName")
    .trim()
    .isAlpha()
    .withMessage(`First name ${alphaErr}`)
    .isLength({ min: 3, max: 10 })
    .withMessage(`First name ${lengthErr}`)
    .escape(),
  body("lastName")
    .trim()
    .isAlpha()
    .withMessage(`Last name ${alphaErr}`)
    .isLength({ min: 3, max: 10 })
    .withMessage(`Last name ${lengthErr}`)
    .escape(),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage(`Email ${emailErr}`),
  body("age")
    .optional({ values: "falsy" })
    .isInt({ min: 18, max: 120 })
    .withMessage(`Age ${ageErr}`)
    .toInt(),
  body("bio")
    .trim()
    .optional({ values: "falsy" })
    .isLength({ max: 200 })
    .withMessage(`Bio ${bioLengthErr}`)
    .escape(),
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

// POST WITHOUT VALIDATION
//  export const usersCreatePost = (req, res) => {
//   const { firstName, lastName } = req.body;
//   usersStorage.addUser({ firstName, lastName });
//   res.redirect("/");
// };

export const usersCreatePost = [
  validateUser,
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("createUser", {
        title: "Create user",
        errors: errors.array(),
        user: { ...req.body },
      });
    }
    const { firstName, lastName, email, age, bio } = matchedData(req);
    usersStorage.addUser({ firstName, lastName, email, age, bio });
    res.redirect("/");
  },
];

//Controllers for updating the user
export const usersUpdateGet = (req, res) => {
  const user = usersStorage.getUser(req.params.id);
  if (!user) {
    return res.status(404).send("User not found");
  }
  res.render("updateUser", { title: "Update user", user: user });
};

export const usersUpdatePost = [
  validateUser,
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("updateUser", {
        title: "Update user",
        user: { ...req.body, id: req.params.id },
        errors: errors.array(),
      });
    }
    const { firstName, lastName, email, age, bio } = matchedData(req);
    usersStorage.updateUser(req.params.id, {
      firstName,
      lastName,
      email,
      age,
      bio,
    });
    res.redirect("/");
  },
];

//Controller for deleting users
export const userDeletePost = (req, res) => {
  usersStorage.deleteUser(req.params.id);
  res.redirect("/");
};

//Controller for searching for users
export const searchUserGet = (req, res) => {
  const query = (req.query.search ?? "").toLowerCase();
  const allUsers = usersStorage.getUsers();

  const users = allUsers.filter((user) => {
    const name = `${user.firstName} ${user.lastName}`;
    return (
      name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query)
    );
  });
  res.render("search", { title: "Search Results", users: users });
};
