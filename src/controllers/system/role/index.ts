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
 * @route GET /api/system/role/list
 * @summary 角色列表
 * @group 系统管理 - 角色管理相关
 * @returns {object} 200
 */
export const list = async (req: Request, res: Response) => {
    const { page = 1, size = 10 } = req.body;
    let payload = null;
    try {
        const authorizationHeader = req.get("Authorization") as string;
        const accessToken = authorizationHeader.substring("Bearer ".length);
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
    "data": {
        "items": [
            {
                "id": "26bb3311-0d01-4b43-8fc3-b8b4af2d67a1",
                "name": "Fish",
                "status": 0,
                "createTime": "2024/08/21 01:37:24",
                "permissions": [
                    9,
                    20402,
                    1,
                    201,
                    20401,
                    20102,
                    2,
                    902
                ],
                "remark": "Derideo pecus desparatus tergum debitis."
            },
            {
                "id": "301b18f5-3001-4c2f-9af0-e19f5037cfec",
                "name": "Towels",
                "status": 1,
                "createTime": "2022/10/06 15:47:31",
                "permissions": [
                    902,
                    901,
                    201,
                    10,
                    2,
                    20102,
                    9,
                    903,
                    20101,
                    202,
                    20103,
                    20403,
                    1,
                    20401
                ],
                "remark": "Adicio terminatio bardus vesper."
            },
            {
                "id": "90bc13dd-2b73-4120-a0ee-a71158439d28",
                "name": "Shirt",
                "status": 1,
                "createTime": "2023/06/19 08:09:48",
                "permissions": [
                    9,
                    20101,
                    10,
                    202,
                    2,
                    903,
                    20402,
                    20102,
                    20403,
                    1
                ],
                "remark": "Amita angustus argentum absque repudiandae tonsor super spiculum arceo."
            },
            {
                "id": "1ffe3991-9d08-481d-a232-86c593057b12",
                "name": "Chair",
                "status": 0,
                "createTime": "2023/04/26 08:23:39",
                "permissions": [
                    20102,
                    901,
                    10,
                    903,
                    20402,
                    20401,
                    1,
                    902,
                    20103,
                    20101
                ],
                "remark": "Claudeo derideo vilitas suscipit amiculum usque iure textilis bestia."
            },
            {
                "id": "7cde9e5c-b3a4-46f5-9043-33cb8e5563dc",
                "name": "Keyboard",
                "status": 1,
                "createTime": "2024/09/28 01:42:39",
                "permissions": [
                    2,
                    1,
                    20401,
                    20102,
                    10,
                    9,
                    20402,
                    902,
                    903,
                    202
                ],
                "remark": "Via adversus patior ubi tenus talis utpote verecundia terga vesica."
            },
            {
                "id": "9015e574-b47b-4d74-94bb-09f1f0e22a04",
                "name": "Bacon",
                "status": 1,
                "createTime": "2023/10/13 00:37:13",
                "permissions": [
                    20102,
                    10,
                    903,
                    2,
                    20101,
                    20401,
                    20103,
                    201
                ],
                "remark": "Patria amissio cras claustrum confido arbitro."
            },
            {
                "id": "b2d6f869-7728-4d1a-91fc-8f15e4458485",
                "name": "Fish",
                "status": 0,
                "createTime": "2024/01/31 10:56:22",
                "permissions": [
                    20403,
                    20102,
                    9,
                    902,
                    20401,
                    202,
                    20103,
                    20402,
                    10,
                    201,
                    2,
                    20101,
                    1,
                    901,
                    903
                ],
                "remark": "Advoco arbitro alveus delectatio officia tabella ceno uredo contra."
            },
            {
                "id": "d571a72b-42d7-43cd-acc1-8048df636d99",
                "name": "Bacon",
                "status": 0,
                "createTime": "2023/04/06 19:43:23",
                "permissions": [
                    10,
                    20103,
                    20403,
                    20102,
                    903,
                    202,
                    201,
                    20101,
                    9,
                    901
                ],
                "remark": "Vinitor adsidue textor tumultus adulatio auctor."
            },
            {
                "id": "8d0b5c0d-7058-471b-9802-1ca560eb50f3",
                "name": "Chips",
                "status": 1,
                "createTime": "2022/09/29 05:29:27",
                "permissions": [
                    202,
                    20103,
                    9,
                    20403,
                    903,
                    20401,
                    20402,
                    1,
                    20101,
                    902,
                    10,
                    2,
                    901,
                    201,
                    20102
                ],
                "remark": "Capto tenus confido attero."
            },
            {
                "id": "b403d695-b169-4fdf-aabe-e397e5b981d8",
                "name": "Salad",
                "status": 0,
                "createTime": "2024/03/18 05:13:24",
                "permissions": [
                    901,
                    9,
                    2,
                    903,
                    20402,
                    20103,
                    20102,
                    20101,
                    201,
                    202,
                    20401,
                    10,
                    902,
                    20403,
                    1
                ],
                "remark": "Una cilicium deinde sumo sublime decipio impedit auctor nostrum derelinquo."
            },
            {
                "id": "b1b1feae-1284-4d6c-ad79-6550eea2d530",
                "name": "Cheese",
                "status": 0,
                "createTime": "2023/05/13 18:24:50",
                "permissions": [
                    901,
                    9,
                    20103,
                    20402
                ],
                "remark": "Attollo non molestiae spiritus compello."
            },
            {
                "id": "0189dd95-669a-46db-ba94-6a2f1defa5dc",
                "name": "Tuna",
                "status": 0,
                "createTime": "2024/08/15 09:08:10",
                "permissions": [
                    20401,
                    903,
                    10,
                    1,
                    20402,
                    20101,
                    902,
                    901,
                    20403,
                    201,
                    9,
                    202,
                    2,
                    20102,
                    20103
                ],
                "remark": "Numquam causa enim defero succurro cohibeo torrens."
            },
            {
                "id": "feea1d6e-7a34-42db-8d47-93d9667b3e24",
                "name": "Soap",
                "status": 0,
                "createTime": "2022/12/15 06:08:09",
                "permissions": [
                    20103,
                    902,
                    202,
                    2
                ],
                "remark": "Decumbo amiculum creber arguo auctor tabgo debitis vigilo."
            },
            {
                "id": "2aa64e3d-7c76-4b21-9e22-fbe2492d0204",
                "name": "Mouse",
                "status": 1,
                "createTime": "2023/12/06 23:05:17",
                "permissions": [
                    9,
                    1,
                    901,
                    20402,
                    20101,
                    20103,
                    20401
                ],
                "remark": "Aegre virgo damnatio cedo unus patior quasi defluo defluo."
            },
            {
                "id": "03f95f4d-0f3f-4e57-a070-c24a3b9fb990",
                "name": "Pizza",
                "status": 1,
                "createTime": "2024/03/09 02:35:46",
                "permissions": [
                    10,
                    20403
                ],
                "remark": "Reiciendis argumentum sono quia caries tamisium depromo tertius."
            },
            {
                "id": "9d47dd4d-ce6b-4f2d-b782-7db8cac00dce",
                "name": "Chips",
                "status": 1,
                "createTime": "2024/06/15 21:34:45",
                "permissions": [
                    902,
                    201,
                    20401,
                    9,
                    20403,
                    20402,
                    2,
                    903,
                    1,
                    20101,
                    202,
                    20102,
                    20103,
                    10
                ],
                "remark": "Ulterius advenio comes trans aestus sol timidus cubicularis timidus."
            },
            {
                "id": "4c049c96-03cd-4601-9a64-39fa7ae9cbe8",
                "name": "Bacon",
                "status": 0,
                "createTime": "2023/05/30 01:18:32",
                "permissions": [
                    902,
                    1,
                    20402,
                    201,
                    901,
                    202,
                    2,
                    903,
                    20103,
                    20101,
                    20403,
                    9,
                    20102,
                    10,
                    20401
                ],
                "remark": "Strues vilis absconditus curriculum tego voco adaugeo demergo voluptate thema."
            },
            {
                "id": "9cd7d1a5-d7e4-44f1-9cce-010f43542a9a",
                "name": "Ball",
                "status": 0,
                "createTime": "2022/11/16 07:50:42",
                "permissions": [
                    20103,
                    2,
                    20401,
                    202,
                    1,
                    901,
                    20403,
                    20402,
                    9
                ],
                "remark": "Aspicio molestias alveus."
            },
            {
                "id": "747472e7-56c2-4d28-9909-eaf2b84dd26a",
                "name": "Gloves",
                "status": 0,
                "createTime": "2024/08/08 08:03:42",
                "permissions": [
                    20402,
                    20102,
                    20103,
                    202,
                    902,
                    903,
                    10,
                    9,
                    20403,
                    901
                ],
                "remark": "Vitiosus abutor tempus basium curto sordeo aeger sperno cruentus."
            },
            {
                "id": "f59c1532-82c5-42a3-8de1-f7d1b86452b1",
                "name": "Pants",
                "status": 0,
                "createTime": "2023/04/29 19:47:11",
                "permissions": [
                    1,
                    201,
                    903,
                    20403,
                    20402,
                    9,
                    902,
                    10,
                    202,
                    20401,
                    901,
                    20103,
                    20101
                ],
                "remark": "Debeo culpa mollitia est cetera ipsam spoliatio."
            }
        ],
        "total": 100
    },
    "error": null,
    "message": "ok"
}
    );
}