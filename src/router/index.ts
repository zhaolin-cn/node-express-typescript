import { Router } from 'express';
import demoRouter from './demo';
import authRouter from './auth';
import userRouter from './system/user';
import deptRouter from './system/dept';
import menuRouter from './system/menu';
import roleRouter from './system/role';
import carouselRouter from './setting/carousel';

const router = Router();

router.use(demoRouter);
router.use(authRouter);
router.use(userRouter)
router.use(deptRouter)
router.use(menuRouter)
router.use(roleRouter)
router.use(carouselRouter)

export default router;