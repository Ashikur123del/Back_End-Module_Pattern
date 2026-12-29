
import cookieParser from "cookie-parser"
import cors from "cors"
import express, { type Request, type Response } from "express"
import userRouter from "./module/users/user.route"
import { globalErrorHandler } from "./error/globalErrorHandler"




export const app = express()

const corsOption = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200
}


app.use(cors(corsOption))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({ success: true, message: "This is root route", author: "PH" })
})

app.use("/api/users", userRouter)

// not found middlewares 
app.use((_req: Request, res: Response) => {
	res.status(404).json({
		success: false,
		message: "Route Not Found"
	})
})



// Global Error Handler 
app.use(globalErrorHandler)