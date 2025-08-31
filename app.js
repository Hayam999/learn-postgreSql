const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const mainRouter = require("./routes/mainRouter");

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use("/", mainRouter);

app.listen(PORT, (err) => {
  if (err) {
    throw err;
  }
  console.log(`App is Listening ON ${PORT}`);
});
