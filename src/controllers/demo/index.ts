import { Request,Response } from "express"


/**
 * @route GET /dmeo/list
 * @summary Demo示例
 * @group captcha - Demo 列表
 * @returns {object} 200
 */

export const DemoList =async (req:Request,res:Response)=>{
    res.json({
        code:200
    })
}
