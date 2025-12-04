import axios from '../utils/axios'

/**
 * 获取交易记录列表
 * @param {Object} params - 查询参数
 * @param {string} params.month - 交易月份（YYYY-MM）
 * @param {string} params.category - 交易分类
 * @param {string} params.tags - 标签（多个用逗号分隔）
 * @param {string} params.transaction_type - 交易类型（income/expense）
 * @param {number} params.page - 页码
 * @param {number} params.size - 每页大小
 * @returns {Promise}
 */
export const getTransactions = (params = {}) => {
  return axios.get('/transactions', { params })
}

/**
 * 获取单个交易记录
 * @param {number} id - 交易记录 ID
 * @returns {Promise}
 */
export const getTransactionById = (id) => {
  return axios.get(`/transactions/${id}`)
}

/**
 * 创建交易记录
 * @param {Object} data - 交易记录数据
 * @param {number} data.amount - 交易金额（正数为收入，负数为支出）
 * @param {string} data.category - 交易分类
 * @param {string} data.tags - 交易标签
 * @param {string} data.notes - 交易备注
 * @param {string} data.created_at - 交易时间（ISO 8601 格式）
 * @returns {Promise}
 */
export const createTransaction = (data) => {
  return axios.post('/transactions', data)
}

/**
 * 更新交易记录
 * @param {number} id - 交易记录 ID
 * @param {Object} data - 交易记录数据
 * @returns {Promise}
 */
export const updateTransaction = (id, data) => {
  return axios.put(`/transactions/${id}`, data)
}

/**
 * 删除交易记录
 * @param {number} id - 交易记录 ID
 * @returns {Promise}
 */
export const deleteTransaction = (id) => {
  return axios.delete(`/transactions/${id}`)
}