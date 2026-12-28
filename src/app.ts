
import cookieParser from "cookie-parser"
import cors from "cors"
import express, { type Request, type Response } from "express"
import userRouter from "./module/users/user.route"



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


// import express, { Request, Response } from "express"
// import cors from "cors"
// import cookieParser from "cookie-parser"


// const app = express()

// app.use(cors({
// 	origin: "http://localhost:3000",
// 	credentials: true
// }))

// app.use(express.json())
// app.use(cookieParser())
// app.use(express.urlencoded({ extended: true }))


// app.get("/", (req: Request, res: Response) => {
// 	res.status(200).json({
// 		success: true,
// 		message: "This is root route",
// 		author: "PH"
// 	})
// })