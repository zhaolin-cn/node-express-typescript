import { Request, Response } from "express";
import secret from "../../../config";
import { connection } from "../../../utils/mysql";
import * as bcrypt from "bcryptjs";
import Logger from "../../../loaders/logger";
import * as jwt from "jsonwebtoken";
import { Console } from "console";



/**
 * @typedef SearchPage
 * @property {integer} page.required - 第几页 - eg: 1
 * @property {integer} size.required - 数据量（条）- eg: 10
 */
/**
 * @route GET /api/system/menu/list
 * @summary 菜单列表
 * @group 系统管理 - 菜单管理相关
 * @returns {object} 200
 */
export const list = async (req: Request, res: Response) => {
    const { page = 1, size = 10 } = req.body;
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
    // let sql: string =
    //     "select * from users limit " + size + " offset " + size * (page - 1);
    // connection.query(sql, async function (err, data) {
    //     if (err) {
    //         Logger.error(err);
    //     } else {
    //         await res.json({
    //             success: true,
    //             data,
    //         });
    //     }
    // });
    await res.json(
        {
            "code": 0,
            "data": [
                {
                    "id": 1,
                    "name": "Workspace",
                    "status": 1,
                    "type": "menu",
                    "icon": "mdi:dashboard",
                    "path": "/workspace",
                    "component": "/dashboard/workspace/index",
                    "meta": {
                        "icon": "carbon:workspace",
                        "title": "page.dashboard.workspace",
                        "affixTab": true,
                        "order": 0
                    }
                },
                {
                    "id": 2,
                    "meta": {
                        "icon": "carbon:settings",
                        "order": 9997,
                        "title": "system.title",
                        "badge": "new",
                        "badgeType": "normal",
                        "badgeVariants": "primary"
                    },
                    "status": 1,
                    "type": "catalog",
                    "name": "System",
                    "path": "/system",
                    "children": [
                        {
                            "id": 201,
                            "pid": 2,
                            "path": "/system/menu",
                            "name": "SystemMenu",
                            "authCode": "System:Menu:List",
                            "status": 1,
                            "type": "menu",
                            "meta": {
                                "icon": "carbon:menu",
                                "title": "system.menu.title"
                            },
                            "component": "/system/menu/list",
                            "children": [
                                {
                                    "id": 20101,
                                    "pid": 201,
                                    "name": "SystemMenuCreate",
                                    "status": 1,
                                    "type": "button",
                                    "authCode": "System:Menu:Create",
                                    "meta": {
                                        "title": "common.create"
                                    }
                                },
                                {
                                    "id": 20102,
                                    "pid": 201,
                                    "name": "SystemMenuEdit",
                                    "status": 1,
                                    "type": "button",
                                    "authCode": "System:Menu:Edit",
                                    "meta": {
                                        "title": "common.edit"
                                    }
                                },
                                {
                                    "id": 20103,
                                    "pid": 201,
                                    "name": "SystemMenuDelete",
                                    "status": 1,
                                    "type": "button",
                                    "authCode": "System:Menu:Delete",
                                    "meta": {
                                        "title": "common.delete"
                                    }
                                }
                            ]
                        },
                        {
                            "id": 202,
                            "pid": 2,
                            "path": "/system/dept",
                            "name": "SystemDept",
                            "status": 1,
                            "type": "menu",
                            "authCode": "System:Dept:List",
                            "meta": {
                                "icon": "carbon:container-services",
                                "title": "system.dept.title"
                            },
                            "component": "/system/dept/list",
                            "children": [
                                {
                                    "id": 20401,
                                    "pid": 201,
                                    "name": "SystemDeptCreate",
                                    "status": 1,
                                    "type": "button",
                                    "authCode": "System:Dept:Create",
                                    "meta": {
                                        "title": "common.create"
                                    }
                                },
                                {
                                    "id": 20402,
                                    "pid": 201,
                                    "name": "SystemDeptEdit",
                                    "status": 1,
                                    "type": "button",
                                    "authCode": "System:Dept:Edit",
                                    "meta": {
                                        "title": "common.edit"
                                    }
                                },
                                {
                                    "id": 20403,
                                    "pid": 201,
                                    "name": "SystemDeptDelete",
                                    "status": 1,
                                    "type": "button",
                                    "authCode": "System:Dept:Delete",
                                    "meta": {
                                        "title": "common.delete"
                                    }
                                }
                            ]
                        },
                                   {
                            "id": 2024,
                            "pid": 2,
                            "path": "/system/user",
                            "name": "SystemUser",
                            "status": 1,
                            "type": "menu",
                            "authCode": "System:Dept:List",
                            "meta": {
                                "icon": "carbon:container-services",
                                "title": "system.dept.title"
                            },
                            "component": "/system/user/list",
                            "children": [
                                {
                                    "id": 20401,
                                    "pid": 201,
                                    "name": "SystemUserCreate",
                                    "status": 1,
                                    "type": "button",
                                    "authCode": "System:Dept:Create",
                                    "meta": {
                                        "title": "common.create"
                                    }
                                },
                                {
                                    "id": 20402,
                                    "pid": 201,
                                    "name": "SystemUserEdit",
                                    "status": 1,
                                    "type": "button",
                                    "authCode": "System:Dept:Edit",
                                    "meta": {
                                        "title": "common.edit"
                                    }
                                },
                                {
                                    "id": 20403,
                                    "pid": 201,
                                    "name": "SystemUserDelete",
                                    "status": 1,
                                    "type": "button",
                                    "authCode": "System:Dept:Delete",
                                    "meta": {
                                        "title": "common.delete"
                                    }
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": 9,
                    "meta": {
                        "badgeType": "dot",
                        "order": 9998,
                        "title": "demos.vben.title",
                        "icon": "carbon:data-center"
                    },
                    "name": "Project",
                    "path": "/vben-admin",
                    "type": "catalog",
                    "status": 1,
                    "children": [
                        {
                            "id": 901,
                            "pid": 9,
                            "name": "VbenDocument",
                            "path": "/vben-admin/document",
                            "component": "IFrameView",
                            "type": "embedded",
                            "status": 1,
                            "meta": {
                                "icon": "carbon:book",
                                "iframeSrc": "https://doc.vben.pro",
                                "title": "demos.vben.document"
                            }
                        },
                        {
                            "id": 902,
                            "pid": 9,
                            "name": "VbenGithub",
                            "path": "/vben-admin/github",
                            "component": "IFrameView",
                            "type": "link",
                            "status": 1,
                            "meta": {
                                "icon": "carbon:logo-github",
                                "link": "https://github.com/vbenjs/vue-vben-admin",
                                "title": "Github"
                            }
                        },
                        {
                            "id": 903,
                            "pid": 9,
                            "name": "VbenAntdv",
                            "path": "/vben-admin/antdv",
                            "component": "IFrameView",
                            "type": "link",
                            "status": 0,
                            "meta": {
                                "icon": "carbon:hexagon-vertical-solid",
                                "badgeType": "dot",
                                "link": "https://ant.vben.pro",
                                "title": "demos.vben.antdv"
                            }
                        }
                    ]
                },
                {
                    "id": 10,
                    "component": "_core/about/index",
                    "type": "menu",
                    "status": 1,
                    "meta": {
                        "icon": "lucide:copyright",
                        "order": 9999,
                        "title": "demos.vben.about"
                    },
                    "name": "About",
                    "path": "/about"
                }
            ],
            "error": null,
            "message": "ok"
        }
    )
}