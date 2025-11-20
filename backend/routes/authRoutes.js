import express from "express";
import {
  getUserInfoController,
  LoginController,
  RegisterController,
} from "../controllers/authController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const authRouter = express.Router();

/**
 * @swagger
 * tags:
 *   name : Auth
 *   description : Authentication APIs
 */

/**
 * @swagger
 * /auth/register:
 *  post:
 *   summary: Register a new user
 *   tags: [Auth]
 *   requestBody:
 *     required: true
 *     content:
 *       application/json:
 *         schema:
 *           type: object
 *           required:
 *             - name
 *             - email
 *             - password
 *           properties:
 *             name:
 *               type: string
 *               example: John Doe
 *             email:
 *               type: string
 *               format: email
 *               example: john@example.com
 *             password:
 *               type: string
 *               example: 1233456
 *   responses:
 *      200:
 *        description: User created successfully
 */

/**
 * @swagger
 * /auth/login:
 *  post:
 *   summary: Login and get jwt token
 *   tags: [Auth]
 *   requestBody:
 *     required: true
 *     content:
 *       application/json:
 *         schema:
 *           type: object
 *           required:
 *             - email
 *             - password
 *           properties:
 *             email:
 *               type: string
 *               format: email
 *               example: john@example.com
 *             password:
 *               type: string
 *               example: 1233456
 *   responses:
 *      200:
 *        description: User LoggedIn successfully
 */

/**
 * @swagger
 * /auth/getUser:
 *  get:
 *   summary: get logged in user details
 *   tags: [Auth]
 *   security:
 *     - AuthToken: []
 *   responses:
 *      200:
 *        description: User retreived successfully
 */

authRouter.post("/register", RegisterController);
authRouter.post("/login", LoginController);
authRouter.get("/getUser", authMiddleware, getUserInfoController);

export default authRouter;
