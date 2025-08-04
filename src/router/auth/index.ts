// register
import { Router } from 'express';

const router = Router();

const prefix = "/auth"

import { register, login, info, codes } from "../../controllers/auth"

router.post(`${prefix}/register`, register);

router.post(`${prefix}/login`, login);

router.get(`/user/info`, info);

router.get(`${prefix}/codes`, codes);


export default router;