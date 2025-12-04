import { defineStore } from 'pinia'
import { getTransactions } from '../api/transactions'

export const useTransactionsStore = defineStore('transactions', {
  state: () => ({
    transactions: [], // 交易记录列表
    total: 0, // 总记录数
    page: 1, // 当前页码
    size: 10, // 每页大小
    pages: 0, // 总页数
    loading: false, // 加载状态
    error: null, // 错误信息
    filters: {
      month: '',
      category: '',
      tags: '',
      transaction_type: ''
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
        month: '',
        category: '',
        tags: '',
        transaction_type: ''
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
     * 获取交易记录列表
     * @param {boolean} resetPage - 是否重置页码
     */
    async fetchTransactions(resetPage = false) {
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

        const response = await getTransactions(params)
        this.transactions = response.items || []
        this.total = response.total || 0
        this.pages = response.pages || 0
      } catch (error) {
        this.error = error.message || '获取交易记录失败'
        console.error('获取交易记录失败:', error)
      } finally {
        this.loading = false
      }
    }
  },

  getters: {
    /**
     * 获取当前页的交易记录
     * @returns {Array} 交易记录列表
     */
    currentTransactions() {
      return this.transactions
    },

    /**
     * 检查是否有筛选条件
     * @returns {boolean} 是否有筛选条件
     */
    hasFilters() {
      return Object.values(this.filters).some(value => value !== '')
    },

    /**
     * 获取收入总和
     * @returns {number} 收入总和
     */
    totalIncome() {
      return this.transactions
        .filter(transaction => transaction.amount > 0)
        .reduce((sum, transaction) => sum + transaction.amount, 0)
    },

    /**
     * 获取支出总和
     * @returns {number} 支出总和
     */
    totalExpense() {
      return this.transactions
        .filter(transaction => transaction.amount < 0)
        .reduce((sum, transaction) => sum + Math.abs(transaction.amount), 0)
    },

    /**
     * 获取净收入
     * @returns {number} 净收入
     */
    netIncome() {
      return this.totalIncome - this.totalExpense
    }
  }
})