
import express from "express"
import userControl from "../controller/usercontrol.js";

const router = express.Router();

router.post("/datas",userControl)


export default router;