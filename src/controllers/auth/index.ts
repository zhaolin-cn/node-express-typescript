import * as fs from "fs";
import * as bcrypt from "bcryptjs";
import * as jwt from "jsonwebtoken";
import { createHash } from "crypto";
import secret from "../../config";
import Logger from "../../loaders/logger";
import { Message } from "../../utils/enums";
import getFormatDate from "../../utils/date";
import { connection } from "../../utils/mysql";
import { Request, Response } from "express";
import { createMathExpr } from "svg-captcha";



const utils = require("@pureadmin/utils");

/** 保存验证码 */
let generateVerify: number;
/** 过期时间 单位：毫秒 默认 1分钟过期，方便演示 */
let expiresIn = 60000;

/**
 * @typedef Register
 * @property {string} username.required - 用户名 
 * @property {string} password.required - 密码
 */

/**
 * @route POST /api/auth/register
 * @param {Register.model} point.body.required - the new point
 * @produces application/json application/xml
 * @consumes application/json application/xml
 * @summary 注册
 * @group 用户登录、注册相关
 * @returns {Response.model} 200
 * @returns {Array.<Register>} Register
 * @headers {integer} 200.X-Rate-Limit
 * @headers {string} 200.X-Expires-After
 * @security JWT
 */

export const register = async (req: Request, res: Response) => {
  // const { username, password, verify } = req.body;
  const { username, password } = req.body;
  // if (generateVerify !== verify)
  //   return res.json({
  //     success: false,
  //     data: { message: Message[0] },
  //   });
  if (password.length < 6)
    return res.json({
      success: false,
      data: { message: Message[4] },
    });
  let sql: string =
    "select * from users where username=" + "'" + username + "'";
  connection.query(sql, async (err, data: any) => {
    if (data.length > 0) {
      await res.json({
        success: false,
        data: { message: Message[5] },
      });
    } else {
      let time = await getFormatDate();
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      let sql: string =
        "insert into users (username,password,salt,createTime) value(" +
        "'" +
        username +
        "'" +
        "," +
        "'" +
        hashedPassword +
        "'" +
        "," +
        "'" +
        salt +
        "'" +
        "," +
        "'" +
        time +
        "'" +
        ")";
      connection.query(sql, async function (err) {
        if (err) {
          Logger.error(err);
        } else {
          await res.json({
            success: true,
            data: { message: Message[6] },
          });
        }
      });
    }
  });
};



// /**
//  * @typedef Login
//  * @property {string} username.required - 用户名 - eg: admin
//  * @property {string} password.required - 密码 - eg: admin123
//  * @property {integer} verify.required - 验证码
//  */

/**
 * @typedef Login
 * @property {string} username.required - 用户名 - eg: admin
 * @property {string} password.required - 密码 - eg: admin123
 */

/**
 * @route POST /api/auth/login
 * @param {Login.model} point.body.required - the new point
 * @produces application/json application/xml
 * @consumes application/json application/xml
 * @summary 登录
 * @group 用户登录、注册相关
 * @returns {Response.model} 200
 * @returns {Array.<Login>} Login
 * @headers {integer} 200.X-Rate-Limit
 * @headers {string} 200.X-Expires-After
 * @security JWT
 */

export const login = async (req: Request, res: Response) => {
  // const { username, password, verify } = req.body;
  // if (generateVerify !== verify) return res.json({
  //   success: false,
  // data: {
  //   message: Message[0];
  // }
  // })
  const { username, password } = req.body;
  let sql: string =
    "select * from users where username=" + "'" + username + "'";
  connection.query(sql, async function (err, data: any) {
    if (data.length == 0) {
      return res.status(403).json({
        error: Message[1],
        message: '缺少访问权限'
      });
      // await res.json({
      //   success: false,
      //   code:-1,
      //   data: { message: Message[1] },
      // });
    } else {
      if (
        // createHash("md5").update(password).digest("hex") == data[0].password
        await bcrypt.compare(password, data[0].password)
      ) {
        const accessToken = jwt.sign(
          {
            accountId: data[0].id,
          },
          secret.jwtSecret,
          { expiresIn }
        );
        await res.json({
          message: "ok",
          error: "",
          code: 0,
          data: {
            username,
            realName: data[0].reql_name,
            // 这里模拟角色，根据自己需求修改
            roles: ["super"],
            accessToken,
            // 这里模拟刷新token，根据自己需求修改
            refreshToken: "eyJhbGciOiJIUzUxMiJ9.adminRefresh",
            expires: new Date(new Date()).getTime() + expiresIn
          },
        });
      } else {
        await res.json({
          success: false,
          code: -1,
          data: { message: Message[3] },
        });
      }
    }
  });
};



export const info = async (req: Request, res: Response) => {
  let payload = null;

  // 1. Token 验证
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

  // 2. 从Token中获取用户ID
  const userId = payload.accountId; // 假设payload中包含userId
  // 3. 查询数据库
  const sql = "SELECT id, username, email FROM users WHERE id = ?";

  connection.query(sql, [userId], (err, results: any) => {
    if (err) {
      Logger.error("数据库查询错误:", err);
      return res.status(500).json({
        success: false,
        error: "获取用户信息失败"
      });
    }

    // 4. 检查用户是否存在
    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        error: "用户不存在"
      });
    }

    // 5. 返回用户信息（过滤敏感字段）
    const userInfo = results[0];
    res.json({
      code: 0,
      error: "",
      message: "ok",
      data: {
        id: userInfo.id,
        username: userInfo.username,
        realName: userInfo.real_name,
        roles: ["super"]
      }
    });
  });
};

export const codes = (req: Request, res: Response) => {
  let payload = null;

  // 1. Token 验证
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
  res.json({
    code: 0,
    data: [
      "AC_100100",
      "AC_100110",
      "AC_100120",
      "AC_100010"
    ],
    error: null,
    message: "ok"
  })
}

// express-swagger-generator中没有文件上传文档写法，所以请使用postman调试
export const upload = async (req: Request, res: Response) => {
  // 文件存放地址
  const des_file: any = (index: number) =>
    "./public/files/" + req.files[index].originalname;
  let filesLength = req.files.length as number;
  let result = [];

  function asyncUpload() {
    return new Promise((resolve, rejects) => {
      (req.files as Array<any>).forEach((ev, index) => {
        fs.readFile(req.files[index].path, function (err, data) {
          fs.writeFile(des_file(index), data, function (err) {
            if (err) {
              rejects(err);
            } else {
              while (filesLength > 0) {
                result.push({
                  filename: req.files[filesLength - 1].originalname,
                  filepath: utils.getAbsolutePath(des_file(filesLength - 1)),
                });
                filesLength--;
              }
              if (filesLength === 0) resolve(result);
            }
          });
        });
      });
    });
  }

  asyncUpload()
    .then((fileList) => {
      res.json({
        success: true,
        data: {
          message: Message[11],
          fileList,
        },
      });
    })
    .catch(() => {
      res.json({
        success: false,
        data: {
          message: Message[10],
          fileList: [],
        },
      });
    });
};

/**
 * @route GET /captcha
 * @summary 图形验证码
 * @group captcha - 图形验证码
 * @returns {object} 200
 */

export const captcha = async (req: Request, res: Response) => {
  const create = createMathExpr({
    mathMin: 1,
    mathMax: 4,
    mathOperator: "+",
  });
  generateVerify = Number(create.text);
  res.type("svg"); // 响应的类型
  res.json({ success: true, data: { text: create.text, svg: create.data } });
};

