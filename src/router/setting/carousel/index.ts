import { Router } from 'express';

const router = Router();

const prefix = "/setting/carousel"

import { list } from "../../../controllers/setting/carousel"

router.get(`${prefix}/list`, list);


export default router;