import { Router } from 'express';

const router = Router();

const prefix = "/demo"

import { DemoList } from "../../controllers/demo/list"

router.get(`${prefix}/list`, DemoList);


export default router;