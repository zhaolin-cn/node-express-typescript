import { Router } from 'express';
import demoRouter from './demo'; // 确保路径正确

const router = Router();

router.use(demoRouter); // 二级路径设置

export default router;