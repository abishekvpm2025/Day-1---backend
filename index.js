import dotenv from "dotenv";
import express from "express";
import cors from "cors"
import  userRouters  from "./route/userRoutes.js";



dotenv.config();

const app = express();

app.use(express.json())

app.use(cors())

const PORT = process.env.PORT || 5000;


app.use("/api/users",userRouters)





app.listen(PORT, () => {
  console.log(`creted server ${PORT}`);
});


