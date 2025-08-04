import { Router } from 'express';

const router = Router();

const prefix = "/system/dept"

import { list } from "../../../controllers/system/dept"

router.get(`${prefix}/list`, list);


export default router;