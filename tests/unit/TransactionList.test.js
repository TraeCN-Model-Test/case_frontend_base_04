import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import TransactionList from '../../src/components/TransactionList.vue'
import { useTransactionStore } from '../../src/store/transactions'
import { createPinia } from 'pinia'

// Mock API
vi.mock('../../src/api/transactions', () => ({
  getTransactions: vi.fn()
}))

describe('TransactionList Component', () => {
  let pinia
  let transactionStore

  beforeEach(() => {
    pinia = createPinia()
    transactionStore = useTransactionStore(pinia)
  })

  it('renders loading state correctly', () => {
    transactionStore.loading = true
    
    const wrapper = mount(TransactionList, {
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.loading-container').exists()).toBe(true)
    expect(wrapper.find('.el-loading-spinner').exists()).toBe(true)
  })

  it('renders error state correctly', () => {
    transactionStore.error = '加载失败'
    
    const wrapper = mount(TransactionList, {
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.error-container').exists()).toBe(true)
    expect(wrapper.find('.error-message').text()).toBe('加载失败')
  })

  it('renders empty state correctly', () => {
    transactionStore.transactions = []
    transactionStore.loading = false
    transactionStore.error = null
    
    const wrapper = mount(TransactionList, {
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.empty-container').exists()).toBe(true)
    expect(wrapper.find('.empty-text').text()).toBe('暂无交易记录')
  })

  it('renders transaction list correctly with data', () => {
    const mockTransactions = [
      {
        id: 1,
        amount: 100.50,
        category: '餐饮',
        tags: ['午餐'],
        type: 'expense',
        description: '午餐消费',
        transaction_date: '2025-12-01T00:00:00Z',
        created_at: '2025-12-01T00:00:00Z'
      },
      {
        id: 2,
        amount: 5000.00,
        category: '工资',
        tags: ['月度工资'],
        type: 'income',
        description: '12月工资',
        transaction_date: '2025-12-01T00:00:00Z',
        created_at: '2025-12-01T00:00:00Z'
      }
    ]
    
    transactionStore.transactions = mockTransactions
    transactionStore.loading = false
    transactionStore.error = null
    transactionStore.pagination = {
      total: 2,
      page: 1,
      page_size: 10
    }
    
    const wrapper = mount(TransactionList, {
      global: { plugins: [pinia] }
    })

    // 检查统计卡片
    expect(wrapper.find('.total-income .stat-value').text()).toBe('¥5,000.00')
    expect(wrapper.find('.total-expense .stat-value').text()).toBe('¥100.50')
    expect(wrapper.find('.net-income .stat-value').text()).toBe('¥4,899.50')
    expect(wrapper.find('.transaction-count .stat-value').text()).toBe('2')
    
    // 检查表格是否渲染
    expect(wrapper.find('.el-table').exists()).toBe(true)
    
    // 检查表格行数
    const rows = wrapper.findAll('.el-table__row')
    expect(rows.length).toBe(2)
    
    // 检查第一行数据（支出）
    const firstRowCells = rows[0].findAll('.el-table__cell')
    expect(firstRowCells[1].text()).toBe('-¥100.50')
    expect(firstRowCells[1].classes()).toContain('expense-amount')
    expect(firstRowCells[2].text()).toBe('餐饮')
    expect(firstRowCells[3].text()).toContain('午餐')
    expect(firstRowCells[4].text()).toBe('午餐消费')
    
    // 检查第二行数据（收入）
    const secondRowCells = rows[1].findAll('.el-table__cell')
    expect(secondRowCells[1].text()).toBe('+¥5,000.00')
    expect(secondRowCells[1].classes()).toContain('income-amount')
    expect(secondRowCells[2].text()).toBe('工资')
    expect(secondRowCells[3].text()).toContain('月度工资')
    expect(secondRowCells[4].text()).toBe('12月工资')
  })

  it('renders pagination correctly', () => {
    transactionStore.transactions = Array(15).fill({})
    transactionStore.loading = false
    transactionStore.error = null
    transactionStore.pagination = {
      total: 15,
      page: 1,
      page_size: 10
    }
    
    const wrapper = mount(TransactionList, {
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.el-pagination').exists()).toBe(true)
    expect(wrapper.find('.el-pagination__total').text()).toBe('共 15 条')
  })

  it('calls fetchTransactions on mount', () => {
    const fetchTransactionsSpy = vi.spyOn(transactionStore, 'fetchTransactions')
    
    mount(TransactionList, {
      global: { plugins: [pinia] }
    })

    expect(fetchTransactionsSpy).toHaveBeenCalled()
  })

  it('handles pagination change correctly', () => {
    const fetchTransactionsSpy = vi.spyOn(transactionStore, 'fetchTransactions')
    transactionStore.transactions = Array(15).fill({})
    transactionStore.loading = false
    transactionStore.error = null
    transactionStore.pagination = {
      total: 15,
      page: 1,
      page_size: 10
    }
    
    const wrapper = mount(TransactionList, {
      global: { plugins: [pinia] }
    })

    // 点击第二页
    wrapper.find('.el-pagination__btn--next').trigger('click')
    
    expect(transactionStore.pagination.page).toBe(2)
    expect(fetchTransactionsSpy).toHaveBeenCalledTimes(2) // 初始调用 + 分页调用
  })
})