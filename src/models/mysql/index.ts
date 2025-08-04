/** 创建用户表 */
// const user =
//   "CREATE TABLE if not EXISTS users(id int PRIMARY key auto_increment,username varchar(32),password varchar(32),time DATETIME)";
// const demo =
//   "CREATE TABLE if not EXISTS demo(id int PRIMARY key auto_increment,title varchar(32),time DATETIME)";

// export {demo, user };

import { user } from "./system/user"
import { role } from "./system/role"
import {carousel } from './setting/carousel '
export { user, role ,carousel }