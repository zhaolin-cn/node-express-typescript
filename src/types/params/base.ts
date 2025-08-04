/**
 * 时间范围查询参数
 */
export interface TimeRangeParams {
  startTime?: string;  // ISO8601格式
  endTime?: string;
}

/**
 * 排序参数
 */
export interface SortParams<T extends string = string> {
  sortBy?: T;         // 排序字段
  sortOrder?: 'asc' | 'desc'; // 排序方向
}