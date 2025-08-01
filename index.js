const express = require("express");
const mongoose = require("mongoose");
const { data } = require("react-router-dom");

const app = express();

app.use(express.json());

async function connectToDB() {
  try {
    await mongoose.connect("mongodb://localhost:27017/sailchat");
    console.log("DB connected successfully");
  } catch (err) {
    console.log(err);
  }
}

const UserSchema = new mongoose.Schema({
  firstNames: String,
  lastName: String,
  emailAddress: String,
  password: String,
  isAdmin: Boolean,
});
const UserModel = mongoose.model("User", UserSchema);
connectToDB();

app.get("/", async (request, response) => {
  response.send("This is the home route");
});

app.post("/signup", async (request, response) => {
  // CREATING NEW ENTRY
  let newUser = new UserModel({
    firstNames: request.body.firstNames,
    lastName: request.body.lastName,
    emailAddress: request.body.emailAddress,
    password: request.body.password,
    isAdmin: request.body.isAdmin,
  });
  newUser.save();
  response.json({
    message: "User Created",
    data: newUser,
  });
});

app.get("/alluser", async (req, res) => {
  const myUser = await UserModel.find();
  res.status(200).json({
    message: "User gotten successfully",
    data: myUser,
  });
});

app.listen(8500, () => console.log("I am listening on port 8500"));
