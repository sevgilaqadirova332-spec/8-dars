const express = require("express");
require("dotenv").config();
const cors = require("cors");
const authRouter = require("./router/auth.routes");
const prodactRouter = require("./router/prodact.routes");
const adminRouter = require("./router/admin.routes");

const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 3000;


app.use(authRouter);
app.use(prodactRouter);
app.use(adminRouter)

app.listen(PORT, () => console.log("Server is running at:", PORT));