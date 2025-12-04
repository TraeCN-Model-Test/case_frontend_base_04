import { defineStore } from 'pinia'
import { getReports } from '../api/reports'

export const useReportsStore = defineStore('reports', {
  state: () => ({
    reportData: null, // 报表数据
    loading: false, // 加载状态
    error: null, // 错误信息
    filters: {
      time_dimension: 'monthly',
      start: '',
      end: '',
      categories: ''
    } // 筛选条件
  }),

  actions: {
    /**
     * 设置筛选条件
     * @param {Object} filters - 筛选条件
     */
    setFilters(filters) {
      this.filters = { ...this.filters, ...filters }
    },

    /**
     * 重置筛选条件
     */
    resetFilters() {
      this.filters = {
        time_dimension: 'monthly',
        start: '',
        end: '',
        categories: ''
      }
    },

    /**
     * 获取报表数据
     */
    async fetchReport() {
      this.loading = true
      this.error = null

      try {
        const params = { ...this.filters }

        // 移除空值参数
        Object.keys(params).forEach(key => {
          if (params[key] === '') {
            delete params[key]
          }
        })

        const response = await getReports(params)
        this.reportData = response
      } catch (error) {
        this.error = error.message || '获取报表数据失败'
        console.error('获取报表数据失败:', error)
      } finally {
        this.loading = false
      }
    }
  },

  getters: {
    /**
     * 获取报表摘要信息
     * @returns {Object|null} 报表摘要
     */
    reportSummary() {
      return this.reportData?.summary || null
    },

    /**
     * 获取分类统计信息
     * @returns {Array} 分类统计列表
     */
    categoryStatistics() {
      return this.reportData?.categories || []
    },

    /**
     * 获取交易明细
     * @returns {Array} 交易明细列表
     */
    transactionDetails() {
      return this.reportData?.transactions || []
    },

    /**
     * 检查是否有筛选条件
     * @returns {boolean} 是否有筛选条件
     */
    hasFilters() {
      return Object.values(this.filters).some(value => value !== '' && value !== 'monthly')
    }
  }
})