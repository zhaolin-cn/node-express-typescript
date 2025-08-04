import { Request, Response } from "express";
import secret from "../../../config";
import { connection } from "../../../utils/mysql";
import * as bcrypt from "bcryptjs";
import Logger from "../../../loaders/logger";
import * as jwt from "jsonwebtoken";



/**
 * @typedef SearchPage
 * @property {integer} page.required - 第几页 - eg: 1
 * @property {integer} size.required - 数据量（条）- eg: 10
 */
/**
 * @route GET /api/setting/carousel/list
 * @summary 轮播图列表
 * @group 基础设置管理 - 轮播图管理相关
 * @returns {object} 200
 */
export const list = async (req: Request, res: Response) => {
    const { page = 1, pageSize = 10 }: any = req.query
    let payload = null;
    try {
        const authorizationHeader = req.get("Authorization") as string;
        const accessToken = authorizationHeader.substr("Bearer ".length);
        payload = jwt.verify(accessToken, secret.jwtSecret);
    } catch (error) {
        return res.status(401).json({
            success: false,
            error: "无效的访问令牌"
        });
    }
    let sql: string =
        "select * from carousel limit " + pageSize + " offset " + pageSize * (page - 1);
    connection.query(sql, async function (err, data) {
        if (err) {
            Logger.error(err);
        } else {
            await res.json({
                success: true,
                data,
            });
        }
    });
}