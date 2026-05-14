const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/product.model");
const productRoute = require("./routes/product.route");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

// routes
app.use("/api/products", productRoute);

mongoose
  .connect(
    "mongodb+srv://rganesh777_db_user:OpQMN5FPIHVey8Fq@crudappdb.43t8kyl.mongodb.net/?appName=CrudAppDB",
  )
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => console.log(err));
