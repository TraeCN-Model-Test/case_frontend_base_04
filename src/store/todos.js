import { defineStore } from 'pinia'
import { getTodos } from '../api/todos'

export const useTodosStore = defineStore('todos', {
  state: () => ({
    todos: [], // 待办事项列表
    total: 0, // 总记录数
    page: 1, // 当前页码
    size: 10, // 每页大小
    pages: 0, // 总页数
    loading: false, // 加载状态
    error: null, // 错误信息
    filters: {
      status: '',
      category: '',
      deadline_before: '',
      deadline_after: '',
      tags: ''
    } // 筛选条件
  }),

  actions: {
    /**
     * 设置筛选条件
     * @param {Object} filters - 筛选条件
     */
    setFilters(filters) {
      this.filters = { ...this.filters, ...filters }
      this.page = 1 // 筛选条件变化时回到第一页
    },

    /**
     * 重置筛选条件
     */
    resetFilters() {
      this.filters = {
        status: '',
        category: '',
        deadline_before: '',
        deadline_after: '',
        tags: ''
      }
      this.page = 1
    },

    /**
     * 设置当前页码
     * @param {number} page - 页码
     */
    setPage(page) {
      this.page = page
    },

    /**
     * 设置每页大小
     * @param {number} size - 每页大小
     */
    setSize(size) {
      this.size = size
      this.page = 1 // 每页大小变化时回到第一页
    },

    /**
     * 获取待办事项列表
     * @param {boolean} resetPage - 是否重置页码
     */
    async fetchTodos(resetPage = false) {
      if (resetPage) {
        this.page = 1
      }

      this.loading = true
      this.error = null

      try {
        const params = {
          ...this.filters,
          page: this.page,
          size: this.size
        }

        // 移除空值参数
        Object.keys(params).forEach(key => {
          if (params[key] === '') {
            delete params[key]
          }
        })

        const response = await getTodos(params)
        this.todos = response.items || []
        this.total = response.total || 0
        this.pages = response.pages || 0
      } catch (error) {
        this.error = error.message || '获取待办事项失败'
        console.error('获取待办事项失败:', error)
      } finally {
        this.loading = false
      }
    }
  },

  getters: {
    /**
     * 获取当前页的待办事项
     * @returns {Array} 待办事项列表
     */
    currentTodos() {
      return this.todos
    },

    /**
     * 检查是否有筛选条件
     * @returns {boolean} 是否有筛选条件
     */
    hasFilters() {
      return Object.values(this.filters).some(value => value !== '')
    }
  }
})