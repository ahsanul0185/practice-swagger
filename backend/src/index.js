import express from "express"
import dotenv from "dotenv"
import rootRouter from "./routes/index.js";
import swaggerUi from "swagger-ui-express";
import { readFileSync } from "fs"
import connectDB from "./config/db.js";

dotenv.config();
connectDB();

const swaggerDocument = JSON.parse(readFileSync("./src/swagger/swagger.json", "utf-8"));

const app = express();
app.use(express.json());

const PORT = process.env.PORT;

app.get('/', (req, res) => {
    res.send(`Hello World ${process.env.NODE_ENV} from port ${PORT}`)
})

app.use('/api', rootRouter)

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.listen(PORT, () => {
    console.log(`Server running on PORT no ${PORT} on ${process.env.NODE_ENV}`);
})