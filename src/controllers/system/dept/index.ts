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
 * @route GET /api/system/dept/list
 * @summary 部门列表
 * @group 系统管理 - 部门管理相关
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
    await res.json({
        "code": 0,
        "data": [
            {
                "id": "ebb1cdb2-a3ea-4a24-84a1-8258f4f06bdd",
                "pid": 0,
                "name": "Music",
                "status": 1,
                "createTime": "2022/07/19 17:07:59",
                "remark": "Pel tricesimus taceo libero."
            },
            {
                "id": "0dfc3f4f-4918-4ed4-9382-cb87b4283d57",
                "pid": 0,
                "name": "Baby",
                "status": 1,
                "createTime": "2022/12/09 09:35:04",
                "remark": "Tamisium carus modi valetudo."
            },
            {
                "id": "263aca1e-b557-4022-bb92-1d690a20a0af",
                "pid": 0,
                "name": "Music",
                "status": 0,
                "createTime": "2021/05/25 01:14:24",
                "remark": "Cervus candidus verto antepono voveo collum cumque exercitationem numquam."
            },
            {
                "id": "6de3e5fb-35ed-40b4-9543-44980da7dbb4",
                "pid": 0,
                "name": "Shoes",
                "status": 1,
                "createTime": "2022/04/07 13:31:55",
                "remark": "Thorax dignissimos viriliter adfectus cohibeo aeger videlicet."
            },
            {
                "id": "f8dcba9c-1357-497a-be84-bfc9f81d0f17",
                "pid": 0,
                "name": "Movies",
                "status": 1,
                "createTime": "2021/10/05 17:35:49",
                "remark": "Voco atrox aetas asporto vere aperte doloribus vado.",
                "children": [
                    {
                        "id": "b620f1fe-15e1-4705-94fd-ed5573185eaf",
                        "pid": "f8dcba9c-1357-497a-be84-bfc9f81d0f17",
                        "name": "Games",
                        "status": 1,
                        "createTime": "2023/10/14 08:26:18",
                        "remark": "Verbera administratio acies id vae."
                    },
                    {
                        "id": "1e030185-4eea-4e4d-9cf2-87c3e97274fe",
                        "pid": "f8dcba9c-1357-497a-be84-bfc9f81d0f17",
                        "name": "Beauty",
                        "status": 0,
                        "createTime": "2023/08/29 07:47:48",
                        "remark": "Titulus absconditus audacia convoco sperno sapiente suffragium."
                    },
                    {
                        "id": "889cb0f9-b83d-4e4b-af4c-5293aa89ac52",
                        "pid": "f8dcba9c-1357-497a-be84-bfc9f81d0f17",
                        "name": "Baby",
                        "status": 1,
                        "createTime": "2023/05/01 08:07:50",
                        "remark": "Praesentium valens claustrum agnitio cernuus."
                    },
                    {
                        "id": "52231fa1-4b98-4296-895f-306d21d371f7",
                        "pid": "f8dcba9c-1357-497a-be84-bfc9f81d0f17",
                        "name": "Beauty",
                        "status": 1,
                        "createTime": "2023/09/19 12:41:15",
                        "remark": "Vito deficio deduco conatus testimonium vilis coniecto perspiciatis solus tres."
                    },
                    {
                        "id": "300a0906-301c-46d3-97fd-268ba7840233",
                        "pid": "f8dcba9c-1357-497a-be84-bfc9f81d0f17",
                        "name": "Beauty",
                        "status": 0,
                        "createTime": "2023/05/30 05:14:39",
                        "remark": "Totus ea vetus aliqua subiungo defero cruciamentum derideo."
                    }
                ]
            },
            {
                "id": "0cbf1358-2ea9-448a-aa88-854448af63cd",
                "pid": 0,
                "name": "Music",
                "status": 1,
                "createTime": "2021/04/07 11:07:47",
                "remark": "Cupiditate turbo alter tubineus cui creta despecto tametsi viridis."
            },
            {
                "id": "72fbbe2a-1874-41b2-92fe-bcaf6db83a41",
                "pid": 0,
                "name": "Industrial",
                "status": 1,
                "createTime": "2022/11/11 14:08:13",
                "remark": "Tabernus tabula copiose adimpleo barba sustineo trans derelinquo amplus auxilium.",
                "children": [
                    {
                        "id": "d3fc8253-a2ca-487a-9233-bf53f331cecb",
                        "pid": "72fbbe2a-1874-41b2-92fe-bcaf6db83a41",
                        "name": "Books",
                        "status": 0,
                        "createTime": "2023/12/24 10:21:05",
                        "remark": "Commodi confugo vicinus talus creta volup vir catena arca."
                    },
                    {
                        "id": "af519357-e9b8-479f-b53a-39669aa14d69",
                        "pid": "72fbbe2a-1874-41b2-92fe-bcaf6db83a41",
                        "name": "Clothing",
                        "status": 0,
                        "createTime": "2023/05/10 12:50:11",
                        "remark": "Tunc damno atqui temeritas canto pauper custodia adsuesco ut virga."
                    },
                    {
                        "id": "bc6e68fd-eba1-4f12-a12f-4b6fed7cb8ce",
                        "pid": "72fbbe2a-1874-41b2-92fe-bcaf6db83a41",
                        "name": "Music",
                        "status": 0,
                        "createTime": "2023/04/04 01:18:46",
                        "remark": "Crebro aperiam id argumentum perferendis acer tutamen."
                    }
                ]
            },
            {
                "id": "b2b35eb2-cc41-425d-8758-e5530a75b3ac",
                "pid": 0,
                "name": "Tools",
                "status": 1,
                "createTime": "2021/04/16 17:07:40",
                "remark": "Depopulo adhaero vinculum tabgo turpis baiulus vinco deprecator.",
                "children": [
                    {
                        "id": "6790cf87-f0d9-484d-a776-4da316e1fc24",
                        "pid": "b2b35eb2-cc41-425d-8758-e5530a75b3ac",
                        "name": "Automotive",
                        "status": 1,
                        "createTime": "2023/05/23 15:35:04",
                        "remark": "Crux capio occaecati comes vigor alienus alioqui civitas carcer cunabula."
                    },
                    {
                        "id": "4a8f2e1f-a167-4aed-abc5-2251db033ed6",
                        "pid": "b2b35eb2-cc41-425d-8758-e5530a75b3ac",
                        "name": "Electronics",
                        "status": 1,
                        "createTime": "2023/11/11 12:55:21",
                        "remark": "Absens basium cilicium termes color."
                    }
                ]
            },
            {
                "id": "bd984a76-bf1b-4aab-8848-d502af9f0587",
                "pid": 0,
                "name": "Sports",
                "status": 1,
                "createTime": "2022/07/23 07:15:02",
                "remark": "Capitulus compello conventus.",
                "children": [
                    {
                        "id": "45a23d30-f064-4161-a791-1d9e78bcf02c",
                        "pid": "bd984a76-bf1b-4aab-8848-d502af9f0587",
                        "name": "Toys",
                        "status": 0,
                        "createTime": "2023/04/30 20:47:05",
                        "remark": "Venustas succedo vitae fuga."
                    },
                    {
                        "id": "dd3cd4e5-3f87-4e42-95b6-40b23f6560b0",
                        "pid": "bd984a76-bf1b-4aab-8848-d502af9f0587",
                        "name": "Health",
                        "status": 1,
                        "createTime": "2023/07/01 06:30:33",
                        "remark": "Architecto tutamen amiculum arx attero."
                    },
                    {
                        "id": "d2b2e4ce-a603-418f-829b-0f2520efb913",
                        "pid": "bd984a76-bf1b-4aab-8848-d502af9f0587",
                        "name": "Outdoors",
                        "status": 0,
                        "createTime": "2023/05/31 13:20:06",
                        "remark": "Victus provident correptius testimonium victus cumque vinitor carbo."
                    },
                    {
                        "id": "5ee24a93-d9cc-4509-ac55-eeca214701ec",
                        "pid": "bd984a76-bf1b-4aab-8848-d502af9f0587",
                        "name": "Health",
                        "status": 0,
                        "createTime": "2023/05/12 11:11:19",
                        "remark": "Abstergo accommodo auctus cribro copiose coaegresco coepi apto creber antea."
                    },
                    {
                        "id": "f7e98095-ec33-40d2-bd62-ec40db7ce9f9",
                        "pid": "bd984a76-bf1b-4aab-8848-d502af9f0587",
                        "name": "Outdoors",
                        "status": 1,
                        "createTime": "2023/01/30 20:16:58",
                        "remark": "Celo defendo cohaero."
                    }
                ]
            },
            {
                "id": "fc50c069-e41e-471f-b321-85d1ca91ca2c",
                "pid": 0,
                "name": "Health",
                "status": 1,
                "createTime": "2022/12/29 04:58:44",
                "remark": "Rem vulnus ullam contego possimus suasoria callide vinum corporis."
            }
        ],
        "error": null,
        "message": "ok"
    });
}