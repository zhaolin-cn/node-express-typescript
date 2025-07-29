import { Request,Response } from "express"

export const DemoList = (req:Request,res:Response)=>{
    res.json({
        code:200
    })
}
