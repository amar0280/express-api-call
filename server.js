const express = require("express");
const app = express();

app.use(express.json());

// routes
const productRoutes = require("./routes/products");
app.use("/products", productRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});