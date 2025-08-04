import { Router } from 'express';

const router = Router();

const prefix = "/system/user"

import { list } from "../../../controllers/system/user"

router.get(`${prefix}/list`, list);


export default router;