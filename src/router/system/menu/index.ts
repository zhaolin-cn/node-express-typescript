import { Router } from 'express';

const router = Router();

const prefix = "/system/menu"

import { list } from "../../../controllers/system/menu"

router.get(`${prefix}/list`, list);


export default router;