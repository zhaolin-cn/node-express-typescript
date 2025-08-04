export const carousel =
    `CREATE TABLE IF NOT EXISTS carousel (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(100) COMMENT '轮播图标题',
  image_url VARCHAR(255) NOT NULL COMMENT '图片URL',
  link_url VARCHAR(255) COMMENT '点击跳转链接',
  sort_order INT DEFAULT 0 COMMENT '排序权重，数字越大越靠前',
  description VARCHAR(255) COMMENT '描述信息',
  start_time DATETIME COMMENT '展示开始时间',
  end_time DATETIME COMMENT '展示结束时间',
  status TINYINT DEFAULT 1 COMMENT '状态：0-禁用，1-启用',
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  created_by VARCHAR(50) COMMENT '创建人',
  updated_by VARCHAR(50) COMMENT '更新人')
  `;

