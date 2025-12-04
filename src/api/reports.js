import axios from '../utils/axios'

/**
 * 生成多维度收支报表
 * @param {Object} params - 查询参数
 * @param {string} params.time_dimension - 时间维度（daily/weekly/monthly/quarterly/custom）
 * @param {string} params.start - 自定义开始日期（YYYY-MM-DD）
 * @param {string} params.end - 自定义结束日期（YYYY-MM-DD）
 * @param {string} params.categories - 分类筛选（多个用逗号分隔）
 * @returns {Promise}
 */
export const getReports = (params = {}) => {
  return axios.get('/reports', { params })
}

/**
 * 生成月度收支报表
 * @param {Object} params - 查询参数
 * @param {string} params.month - 月份（YYYY-MM）
 * @returns {Promise}
 */
export const getMonthlyReport = (params = {}) => {
  return axios.get('/reports/monthly', { params })
}