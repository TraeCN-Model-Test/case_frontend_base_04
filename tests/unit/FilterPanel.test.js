import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import FilterPanel from '../../src/components/FilterPanel.vue'
import { useTodosStore } from '../../src/store/todos'
import { useTransactionsStore } from '../../src/store/transactions'
import { useReportsStore } from '../../src/store/reports'
import { createPinia } from 'pinia'

describe('FilterPanel Component', () => {
  let pinia
  let todoStore
  let transactionStore
  let reportStore

  beforeEach(() => {
    pinia = createPinia()
    todoStore = useTodosStore(pinia)
    transactionStore = useTransactionsStore(pinia)
    reportStore = useReportsStore(pinia)
  })

  it('renders todo filters when activeTab is todos', () => {
    const wrapper = mount(FilterPanel, {
      props: { activeTab: 'todos' },
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.filter-panel').exists()).toBe(true)
    
    // 检查待办事项筛选字段
    expect(wrapper.find('#todo-status').exists()).toBe(true)
    expect(wrapper.find('#todo-category').exists()).toBe(true)
    expect(wrapper.find('#todo-deadline-after').exists()).toBe(true)
    expect(wrapper.find('#todo-deadline-before').exists()).toBe(true)
    expect(wrapper.find('#todo-tags').exists()).toBe(true)
  })

  it('renders transaction filters when activeTab is transactions', () => {
    const wrapper = mount(FilterPanel, {
      props: { activeTab: 'transactions' },
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.filter-panel').exists()).toBe(true)
    
    // 检查交易记录筛选字段
    expect(wrapper.find('#transaction-month').exists()).toBe(true)
    expect(wrapper.find('#transaction-category').exists()).toBe(true)
    expect(wrapper.find('#transaction-type').exists()).toBe(true)
    expect(wrapper.find('#transaction-tags').exists()).toBe(true)
  })

  it('renders report filters when activeTab is reports', () => {
    const wrapper = mount(FilterPanel, {
      props: { activeTab: 'reports' },
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.filter-panel').exists()).toBe(true)
    
    // 检查报表筛选字段
    expect(wrapper.find('#report-time-dimension').exists()).toBe(true)
    expect(wrapper.find('#report-categories').exists()).toBe(true)
  })

  it('renders nothing when activeTab is invalid', () => {
    const wrapper = mount(FilterPanel, {
      props: { activeTab: 'invalid' },
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.filter-panel').exists()).toBe(false)
  })

  it('handles todo filter submission correctly', async () => {
    const fetchTodosSpy = vi.spyOn(todoStore, 'fetchTodos')
    
    const wrapper = mount(FilterPanel, {
      props: { activeTab: 'todos' },
      global: { plugins: [pinia] }
    })

    // 填写筛选表单
    await wrapper.find('#todo-status').setValue('todo')
    await wrapper.find('#todo-category').setValue('工作')
    await wrapper.find('#todo-deadline-after').setValue('2025-12-01')
    await wrapper.find('#todo-deadline-before').setValue('2025-12-31')
    await wrapper.find('#todo-tags').setValue('重要')
    
    // 提交表单
    const buttons = wrapper.findAll('.el-button')
    if (buttons.length > 0) {
      await buttons[0].trigger('click')
    }
    
    // 检查筛选条件是否设置正确
    expect(todoStore.filters.status).toBe('todo')
    expect(todoStore.filters.category).toBe('工作')
    expect(todoStore.filters.deadline_after).toBe('2025-12-01')
    expect(todoStore.filters.deadline_before).toBe('2025-12-31')
    expect(todoStore.filters.tags).toBe('重要')
    
    // 检查是否调用了fetchTodos方法
    expect(fetchTodosSpy).toHaveBeenCalled()
  })

  it('handles transaction filter submission correctly', async () => {
    const fetchTransactionsSpy = vi.spyOn(transactionStore, 'fetchTransactions')
    
    const wrapper = mount(FilterPanel, {
      props: { activeTab: 'transactions' },
      global: { plugins: [pinia] }
    })

    // 填写筛选表单
    await wrapper.find('#transaction-type').setValue('income')
    await wrapper.find('#transaction-category').setValue('工资')
    await wrapper.find('#transaction-tags').setValue('收入')
    
    // 提交表单
    const buttons = wrapper.findAll('.el-button')
    if (buttons.length > 0) {
      await buttons[0].trigger('click')
    }
    
    // 检查筛选条件是否设置正确
    expect(transactionStore.filters.transaction_type).toBe('income')
    expect(transactionStore.filters.category).toBe('工资')
    expect(transactionStore.filters.tags).toBe('收入')
    
    // 检查是否调用了fetchTransactions方法
    expect(fetchTransactionsSpy).toHaveBeenCalled()
  })

  it('handles report filter submission correctly', async () => {
    const fetchReportSpy = vi.spyOn(reportStore, 'fetchReport')
    
    const wrapper = mount(FilterPanel, {
      props: { activeTab: 'reports' },
      global: { plugins: [pinia] }
    })

    // 填写筛选表单
    await wrapper.find('#report-time-dimension').setValue('custom')
    await wrapper.find('#report-start-date').setValue('2025-01-01')
    await wrapper.find('#report-end-date').setValue('2025-12-31')
    await wrapper.find('#report-categories').setValue('餐饮,交通')
    
    // 提交表单
    const buttons = wrapper.findAll('.el-button')
    if (buttons.length > 0) {
      await buttons[0].trigger('click')
    }
    
    // 检查筛选条件是否设置正确
    expect(reportStore.filters.time_dimension).toBe('custom')
    expect(reportStore.filters.start).toBe('2025-01-01')
    expect(reportStore.filters.end).toBe('2025-12-31')
    expect(reportStore.filters.categories).toBe('餐饮,交通')
    
    // 检查是否调用了查询方法
    expect(fetchReportSpy).toHaveBeenCalled()
  })

  it('handles reset button click correctly for todos', async () => {
    const resetFiltersSpy = vi.spyOn(todoStore, 'resetFilters')
    const fetchTodosSpy = vi.spyOn(todoStore, 'fetchTodos')
    
    // 设置初始筛选条件
    todoStore.filters = {
      status: 'todo',
      category: '工作',
      deadline_before: '2025-12-31',
      deadline_after: '2025-12-01',
      tags: '重要'
    }
    
    const wrapper = mount(FilterPanel, {
      props: { activeTab: 'todos' },
      global: { plugins: [pinia] }
    })

    // 点击重置按钮
    const buttons = wrapper.findAll('.el-button')
    if (buttons.length > 1) {
      await buttons[1].trigger('click')
    }
    
    // 检查是否调用了重置方法
    expect(resetFiltersSpy).toHaveBeenCalled()
    expect(fetchTodosSpy).toHaveBeenCalled()
    
    // 检查筛选条件是否重置
    expect(todoStore.filters).toEqual({
      status: '',
      category: '',
      deadline_before: '',
      deadline_after: '',
      tags: ''
    })
  })

  it('handles reset button click correctly for transactions', async () => {
    const resetFiltersSpy = vi.spyOn(transactionStore, 'resetFilters')
    const fetchTransactionsSpy = vi.spyOn(transactionStore, 'fetchTransactions')
    
    // 设置初始筛选条件
    transactionStore.filters = {
      transaction_type: 'expense',
      category: '餐饮',
      tags: '支出'
    }
    
    const wrapper = mount(FilterPanel, {
      props: { activeTab: 'transactions' },
      global: { plugins: [pinia] }
    })

    // 点击重置按钮
    const buttons = wrapper.findAll('.el-button')
    if (buttons.length > 1) {
      await buttons[1].trigger('click')
    }
    
    // 检查是否调用了重置方法
    expect(resetFiltersSpy).toHaveBeenCalled()
    expect(fetchTransactionsSpy).toHaveBeenCalled()
    
    // 检查筛选条件是否重置
    expect(transactionStore.filters).toEqual({
      transaction_type: '',
      category: '',
      tags: ''
    })
  })

  it('handles reset button click correctly for reports', async () => {
    const resetFiltersSpy = vi.spyOn(reportStore, 'resetFilters')
    const fetchReportSpy = vi.spyOn(reportStore, 'fetchReport')
    
    // 设置初始筛选条件
    reportStore.filters = {
      time_dimension: 'custom',
      categories: '餐饮,交通',
      start: '2025-12-01',
      end: '2025-12-31'
    }
    
    const wrapper = mount(FilterPanel, {
      props: { activeTab: 'reports' },
      global: { plugins: [pinia] }
    })

    // 点击重置按钮
    const buttons = wrapper.findAll('.el-button')
    if (buttons.length > 1) {
      await buttons[1].trigger('click')
    }
    
    // 检查是否调用了重置方法
    expect(resetFiltersSpy).toHaveBeenCalled()
    expect(fetchReportSpy).toHaveBeenCalled()
    
    // 检查筛选条件是否重置
    expect(reportStore.filters).toEqual({
      time_dimension: '',
      categories: '',
      start: '',
      end: ''
    })
  })
})