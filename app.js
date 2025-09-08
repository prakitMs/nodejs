var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
var cors = require("cors");
require("dotenv").config();
require("./db.js");

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
var registerRouter = require("./routes/register");
var loginRouter = require("./routes/login");
var productRouter = require("./routes/products");
var orderRouter = require("./routes/orders");

var app = express();
const prefixAPI = "/api/v1";

function getPath(path) {
  return [prefixAPI, path].join("");
}

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "jade");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);
app.use(cors());
app.use(getPath("/users"), usersRouter);
app.use(getPath("/register"), registerRouter);
app.use(getPath("/login"), loginRouter);
app.use(getPath("/products"), productRouter);
app.use(getPath("/orders"), orderRouter);

app.use(function (req, res, next) {
  next(createError(404));
});

app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
