export const role = 
`CREATE TABLE if not EXISTS roles(
  id int PRIMARY key auto_increment,
  name varchar(32) NOT NULL UNIQUE,
  code varchar(32) NOT NULL UNIQUE,
  description varchar(255),
  status tinyint DEFAULT 1,
  create_time datetime DEFAULT CURRENT_TIMESTAMP,
  update_time datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)
`;

export const permission = 
`CREATE TABLE if not EXISTS permissions(
  id int PRIMARY key auto_increment,
  name varchar(32) NOT NULL,
  code varchar(32) NOT NULL UNIQUE,
  type tinyint,
  parent_id int DEFAULT 0,
  path varchar(255),
  component varchar(255),
  icon varchar(64),
  sort int DEFAULT 0,
  status tinyint DEFAULT 1,
  create_time datetime DEFAULT CURRENT_TIMESTAMP,
  update_time datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)
`;