export const user =
    `CREATE TABLE if not EXISTS users(
  id int PRIMARY key auto_increment,
  username varchar(32) NOT NULL UNIQUE,
  password varchar(255) NOT NULL,
  salt varchar(64),
  real_name varchar(32),
  email varchar(64) UNIQUE,
  phone varchar(20) UNIQUE,
  avatar varchar(255),
  gender tinyint DEFAULT 0,
  status tinyint DEFAULT 1,
  role_id int,
  department_id int,
  last_login_time datetime,
  last_login_ip varchar(50),
  login_count int DEFAULT 0,
  create_time datetime DEFAULT CURRENT_TIMESTAMP,
  update_time datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  create_by int,
  update_by int,
  remark varchar(255)
)`;
