import express from "express"
import dotenv from "dotenv"
import rootRouter from "./routes/index.js";
import { setUpSwagger } from "./swagger.js";
dotenv.config();

const app = express();

app.use(express.json());

const PORT= process.env.PORT;

setUpSwagger(app)

app.use('/api',rootRouter)

app.listen(PORT,()=>{
    console.log(`Server running on PORT no ${PORT}`)
})