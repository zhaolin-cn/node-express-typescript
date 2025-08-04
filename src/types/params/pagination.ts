
/**
 * 基础分页参数（所有分页查询继承此接口）
 */
export interface PaginationParams {
  /**
   * 当前页码（从1开始）
   * @default 1
   */
  page?: number;
  
  /**
   * 每页记录数
   * @default 10
   * @max 100
   */
  pageSize?: number;
}