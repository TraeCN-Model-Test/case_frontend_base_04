import axios from '../utils/axios'

/**
 * 获取待办事项列表
 * @param {Object} params - 查询参数
 * @param {string} params.status - 待办状态（todo/doing/done）
 * @param {string} params.category - 待办分类
 * @param {string} params.deadline_before - 截止时间之前（YYYY-MM-DD）
 * @param {string} params.deadline_after - 截止时间之后（YYYY-MM-DD）
 * @param {string} params.tags - 标签（多个用逗号分隔）
 * @param {number} params.page - 页码
 * @param {number} params.size - 每页大小
 * @returns {Promise}
 */
export const getTodos = (params = {}) => {
  return axios.get('/todos', { params })
}

/**
 * 获取单个待办事项
 * @param {number} id - 待办事项 ID
 * @returns {Promise}
 */
export const getTodoById = (id) => {
  return axios.get(`/todos/${id}`)
}

/**
 * 创建待办事项
 * @param {Object} data - 待办事项数据
 * @param {string} data.content - 待办内容
 * @param {string} data.category - 待办分类
 * @param {string} data.tags - 待办标签
 * @param {string} data.deadline - 截止时间（ISO 8601 格式）
 * @param {number} data.transaction_id - 关联交易 ID
 * @param {string} data.status - 待办状态（todo/doing/done）
 * @returns {Promise}
 */
export const createTodo = (data) => {
  return axios.post('/todos', data)
}

/**
 * 更新待办事项
 * @param {number} id - 待办事项 ID
 * @param {Object} data - 待办事项数据
 * @returns {Promise}
 */
export const updateTodo = (id, data) => {
  return axios.put(`/todos/${id}`, data)
}

/**
 * 删除待办事项
 * @param {number} id - 待办事项 ID
 * @returns {Promise}
 */
export const deleteTodo = (id) => {
  return axios.delete(`/todos/${id}`)
}