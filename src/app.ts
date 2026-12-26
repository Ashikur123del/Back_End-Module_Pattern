import cookieParser from "cookie-parser"
import cors from "cors"
import express, { type Request, type Response } from "express"
import userRouter from "./module/users/route"



export const app = express()

app.use(
	cors({
		origin: "http://localhost:3000",
		credentials: true,
	})
)
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({ success: true, message: "This is root route", author: "PH" })
})

app.use("/api/users", userRouter)

