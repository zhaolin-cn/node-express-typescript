import { Request, Response } from "express";
import secret from "../../../config";
import { connection } from "../../../utils/mysql";
import Logger from "../../../loaders/logger";
import * as jwt from "jsonwebtoken";
import { PaginationParams } from '@params/pagination';

export interface UserQueryParams extends PaginationParams {
  username?: string;      // 模糊查询用户名
    status?: number;        // 精确匹配状态（假设是数字）
    startDate?: string;     // 格式: YYYY-MM-DD
    endDate?: string;       // 格式: YYYY-MM-DD
}

/**
 * @typedef SearchPage
 * @property {integer} page.required - 第几页 - eg: 1
 * @property {integer} size.required - 数据量（条）- eg: 10
 */
/**
 * @route GET /api/system/user/list
 * @summary 用户列表
 * @group 系统管理 - 用户管理相关
 * @returns {object} 200
 */
export const list = (req: Request, res: Response) => {
    const { username, status, startDate, endDate }: UserQueryParams = req.query;
    let payload = null;
    try {
        const authorizationHeader = req.get("Authorization") as string;
        const accessToken = authorizationHeader.substring("Bearer ".length);
        payload = jwt.verify(accessToken, secret.jwtSecret);
    } catch (error) {
        return res.status(401).json({
            code: 401,
            message: "",
            error: "无效的访问令牌"
        });
    }
    const page = Number(req.query.page) || 1;       // 默认第1页
    const pageSize = Number(req.query.pageSize) || 10; // 默认每页10条
    const offset = pageSize * (page - 1);
    // 基础SQL（带分页）
    let sql = `
  SELECT 
    id, username, email, status, remark,
    DATE_FORMAT(create_time, '%Y/%m/%d %H:%i:%s') AS createTime
  FROM 
    users
  WHERE 
    1=1
    ${username ? " AND username LIKE ?" : ""}
    ${status ? " AND status = ?" : ""}
    ${startDate ? " AND create_time >= ?" : ""}
    ${endDate ? " AND create_time <= ?" : ""}
  LIMIT ? OFFSET ?
`;

    // 计算参数值
    const params = [];
    if (username) params.push(`%${username}%`);  // 模糊查询
    if (status) params.push(status);
    if (startDate) params.push(new Date(startDate));
    if (endDate) params.push(new Date(endDate));
    params.push(pageSize, offset);

    // 执行查询
    connection.query(sql, params, async (err, result) => {
        if (err) {
            Logger.error(err);
            return res.status(500).json({ code: 1, error: "Database error" });
        }

        // 查询总数（考虑筛选条件）
        let countSql = `
    SELECT COUNT(*) AS total 
    FROM users
    WHERE 1=1
      ${username ? " AND username LIKE ?" : ""}
      ${status ? " AND status = ?" : ""}
      ${startDate ? " AND create_time >= ?" : ""}
      ${endDate ? " AND create_time <= ?" : ""}
  `;

        const countParams = params.slice(0, -2); // 移除LIMIT和OFFSET参数

        connection.query(countSql, countParams, (countErr, countResult) => {
            if (countErr) {
                Logger.error(countErr);
                return res.status(500).json({ code: 1, error: "Database error" });
            }

            res.status(200).json({
                code: 0,
                data: {
                    items: result,
                    total: countResult[0].total
                }
            });
        });
    });
}