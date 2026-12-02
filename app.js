import express from "express";
import path from "node:path";
import { usersRouter } from "./routes/usersRouter.js";

const app = express();

app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use("/", usersRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, (error) => {
  if (error) throw new Error(error.message);
  console.log(`Express app lisetning on port: ${PORT}`);
});
