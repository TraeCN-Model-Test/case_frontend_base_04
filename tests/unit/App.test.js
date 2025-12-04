import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../../src/App.vue'
import { createPinia } from 'pinia'

// Mock child components
vi.mock('../../src/components/TabNavigation.vue', () => ({
  default: { template: '<div class="tab-navigation"></div>' }
}))

vi.mock('../../src/components/FilterPanel.vue', () => ({
  default: { template: '<div class="filter-panel"></div>' }
}))

vi.mock('../../src/components/TodoList.vue', () => ({
  default: { template: '<div class="todo-list"></div>' }
}))

vi.mock('../../src/components/TransactionList.vue', () => ({
  default: { template: '<div class="transaction-list"></div>' }
}))

vi.mock('../../src/components/ReportView.vue', () => ({
  default: { template: '<div class="report-view"></div>' }
}))

describe('App Component', () => {
  let pinia

  beforeEach(() => {
    pinia = createPinia()
  })

  it('renders app title correctly', () => {
    const wrapper = mount(App, {
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.app-title').text()).toContain('CashLog')
    expect(wrapper.find('.app-subtitle').text()).toBe('简单易用的个人财务管理工具')
  })

  it('renders all main components', () => {
    const wrapper = mount(App, {
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.tab-navigation').exists()).toBe(true)
    expect(wrapper.find('.filter-panel').exists()).toBe(true)
    expect(wrapper.find('.todo-list').exists()).toBe(true)
  })

  it('renders correct content based on active tab', async () => {
    const wrapper = mount(App, {
      global: { plugins: [pinia] }
    })

    // 初始应该显示待办事项
    expect(wrapper.find('.todo-list').exists()).toBe(true)
    expect(wrapper.find('.transaction-list').exists()).toBe(false)
    expect(wrapper.find('.report-view').exists()).toBe(false)
    
    // 模拟切换到交易记录标签
    const tabNavigation = wrapper.findComponent({ name: 'TabNavigation' })
    await tabNavigation.vm.$emit('update:modelValue', 'transactions')
    await tabNavigation.vm.$emit('tab-click', 'transactions')
    
    // 检查是否显示交易记录
    expect(wrapper.find('.todo-list').exists()).toBe(false)
    expect(wrapper.find('.transaction-list').exists()).toBe(true)
    expect(wrapper.find('.report-view').exists()).toBe(false)
    
    // 模拟切换到报表统计标签
    await tabNavigation.vm.$emit('update:modelValue', 'reports')
    await tabNavigation.vm.$emit('tab-click', 'reports')
    
    // 检查是否显示报表统计
    expect(wrapper.find('.todo-list').exists()).toBe(false)
    expect(wrapper.find('.transaction-list').exists()).toBe(false)
    expect(wrapper.find('.report-view').exists()).toBe(true)
  })

  it('passes activeTab to FilterPanel', async () => {
    const wrapper = mount(App, {
      global: { plugins: [pinia] }
    })

    const filterPanel = wrapper.findComponent({ name: 'FilterPanel' })
    expect(filterPanel.props('activeTab')).toBe('todos')
    
    // 模拟切换标签
    const tabNavigation = wrapper.findComponent({ name: 'TabNavigation' })
    await tabNavigation.vm.$emit('update:modelValue', 'transactions')
    await tabNavigation.vm.$emit('tab-click', 'transactions')
    
    // 检查 FilterPanel 的 activeTab 是否更新
    expect(filterPanel.props('activeTab')).toBe('transactions')
  })

  it('renders footer correctly', () => {
    const wrapper = mount(App, {
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.app-footer').exists()).toBe(true)
    expect(wrapper.find('.footer-text').text()).toBe('© 2025 CashLog. All rights reserved.')
  })

  it('has correct layout structure', () => {
    const wrapper = mount(App, {
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.cash-log-app').exists()).toBe(true)
    expect(wrapper.find('.app-header').exists()).toBe(true)
    expect(wrapper.find('.app-main').exists()).toBe(true)
    expect(wrapper.find('.app-footer').exists()).toBe(true)
  })
})