import { Router } from 'express';

const router = Router();

const prefix = "/system/role"

import { list } from "../../../controllers/system/role"

router.get(`${prefix}/list`, list);


export default router;