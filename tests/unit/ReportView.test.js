import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import ReportView from '../../src/components/ReportView.vue'
import { useReportStore } from '../../src/store/reports'
import { createPinia } from 'pinia'

// Mock API
vi.mock('../../src/api/reports', () => ({
  getReports: vi.fn()
}))

describe('ReportView Component', () => {
  let pinia
  let reportStore

  beforeEach(() => {
    pinia = createPinia()
    reportStore = useReportStore(pinia)
  })

  it('renders loading state correctly', () => {
    reportStore.loading = true
    
    const wrapper = mount(ReportView, {
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.loading-container').exists()).toBe(true)
    expect(wrapper.find('.el-loading-spinner').exists()).toBe(true)
  })

  it('renders error state correctly', () => {
    reportStore.error = '加载失败'
    
    const wrapper = mount(ReportView, {
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.error-container').exists()).toBe(true)
    expect(wrapper.find('.error-message').text()).toBe('加载失败')
  })

  it('renders empty state correctly', () => {
    reportStore.reportData = null
    reportStore.loading = false
    reportStore.error = null
    
    const wrapper = mount(ReportView, {
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.empty-container').exists()).toBe(true)
    expect(wrapper.find('.empty-text').text()).toBe('暂无报表数据')
  })

  it('renders report data correctly with summary and category stats', () => {
    const mockReportData = {
      summary: {
        total_income: 15000.00,
        total_expense: 8500.50,
        net_income: 6499.50,
        transaction_count: 25
      },
      category_stats: [
        {
          category: '餐饮',
          amount: 3000.00,
          percentage: 35.29,
          type: 'expense'
        },
        {
          category: '交通',
          amount: 1500.50,
          percentage: 17.65,
          type: 'expense'
        },
        {
          category: '工资',
          amount: 15000.00,
          percentage: 100.00,
          type: 'income'
        }
      ],
      transactions: [
        {
          id: 1,
          amount: 100.50,
          category: '餐饮',
          tags: ['午餐'],
          type: 'expense',
          description: '午餐消费',
          transaction_date: '2025-12-01T00:00:00Z'
        },
        {
          id: 2,
          amount: 5000.00,
          category: '工资',
          tags: ['月度工资'],
          type: 'income',
          description: '12月工资',
          transaction_date: '2025-12-01T00:00:00Z'
        }
      ]
    }
    
    reportStore.reportData = mockReportData
    reportStore.loading = false
    reportStore.error = null
    
    const wrapper = mount(ReportView, {
      global: { plugins: [pinia] }
    })

    // 检查报表摘要统计卡片
    expect(wrapper.find('.total-income .stat-value').text()).toBe('¥15,000.00')
    expect(wrapper.find('.total-expense .stat-value').text()).toBe('¥8,500.50')
    expect(wrapper.find('.net-income .stat-value').text()).toBe('¥6,499.50')
    expect(wrapper.find('.transaction-count .stat-value').text()).toBe('25')
    
    // 检查分类统计表格
    expect(wrapper.find('.category-stats-table .el-table').exists()).toBe(true)
    const categoryRows = wrapper.findAll('.category-stats-table .el-table__row')
    expect(categoryRows.length).toBe(3)
    
    // 检查第一行分类数据
    const firstCategoryRow = categoryRows[0].findAll('.el-table__cell')
    expect(firstCategoryRow[0].text()).toBe('餐饮')
    expect(firstCategoryRow[1].text()).toBe('-¥3,000.00')
    expect(firstCategoryRow[2].text()).toBe('35.29%')
    expect(firstCategoryRow[3].find('.el-progress-bar__inner').exists()).toBe(true)
    
    // 检查交易明细表格
    expect(wrapper.find('.transaction-details .el-table').exists()).toBe(true)
    const transactionRows = wrapper.findAll('.transaction-details .el-table__row')
    expect(transactionRows.length).toBe(2)
    
    // 检查第一行交易明细
    const firstTransactionRow = transactionRows[0].findAll('.el-table__cell')
    expect(firstTransactionRow[0].text()).toBe('-¥100.50')
    expect(firstTransactionRow[0].classes()).toContain('expense-amount')
    expect(firstTransactionRow[1].text()).toBe('餐饮')
    expect(firstTransactionRow[2].text()).toContain('午餐')
    expect(firstTransactionRow[3].text()).toBe('午餐消费')
  })

  it('calls fetchReports on mount', () => {
    const fetchReportsSpy = vi.spyOn(reportStore, 'fetchReports')
    
    mount(ReportView, {
      global: { plugins: [pinia] }
    })

    expect(fetchReportsSpy).toHaveBeenCalled()
  })

  it('renders only summary when no category stats or transactions', () => {
    const mockReportData = {
      summary: {
        total_income: 15000.00,
        total_expense: 8500.50,
        net_income: 6499.50,
        transaction_count: 25
      },
      category_stats: [],
      transactions: []
    }
    
    reportStore.reportData = mockReportData
    reportStore.loading = false
    reportStore.error = null
    
    const wrapper = mount(ReportView, {
      global: { plugins: [pinia] }
    })

    // 检查摘要是否显示
    expect(wrapper.find('.report-summary').exists()).toBe(true)
    
    // 检查分类统计表格是否不显示
    expect(wrapper.find('.category-stats-table').exists()).toBe(false)
    
    // 检查交易明细表格是否不显示
    expect(wrapper.find('.transaction-details').exists()).toBe(false)
    
    // 检查空状态提示
    expect(wrapper.find('.empty-category-stats').exists()).toBe(true)
    expect(wrapper.find('.empty-transactions').exists()).toBe(true)
  })
})