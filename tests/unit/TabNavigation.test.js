import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import TabNavigation from '../../src/components/TabNavigation.vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

describe('TabNavigation Component', () => {
  let pinia

  beforeEach(() => {
    pinia = createPinia()
  })

  it('renders all tabs correctly', () => {
    const wrapper = mount(TabNavigation, {
      global: { plugins: [pinia, ElementPlus] }
    })

    // 检查标签页数量
    const tabs = wrapper.findAll('.el-tabs__item')
    expect(tabs.length).toBe(3)
  })

  it('renders correct active tab based on modelValue', () => {
    const wrapper = mount(TabNavigation, {
      props: { modelValue: 'transactions' },
      global: { plugins: [pinia, ElementPlus] }
    })

    // 使用组件内部的activeTab值来检查，而不是依赖DOM类名
    expect(wrapper.vm.activeTab).toBe('transactions')
  })

  it('emits update:modelValue and tab-click events when tab is clicked', async () => {
    const wrapper = mount(TabNavigation, {
      global: { plugins: [pinia, ElementPlus] }
    })

    // 直接调用handleTabClick方法来测试事件触发
    await wrapper.vm.handleTabClick({ name: 'transactions' })
    
    // 检查事件是否触发
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')[0]).toEqual(['transactions'])
    
    expect(wrapper.emitted('tab-click')).toBeTruthy()
    expect(wrapper.emitted('tab-click')[0]).toEqual(['transactions'])
  })

  it('updates active tab when modelValue prop changes', async () => {
    const wrapper = mount(TabNavigation, {
      props: { modelValue: 'todos' },
      global: { plugins: [pinia, ElementPlus] }
    })

    // 检查初始活跃标签
    expect(wrapper.vm.activeTab).toBe('todos')
    
    // 更新 prop
    await wrapper.setProps({ modelValue: 'reports' })
    
    // 检查活跃标签是否更新
    expect(wrapper.vm.activeTab).toBe('reports')
  })

  it('renders tab icons correctly', () => {
    const wrapper = mount(TabNavigation, {
      global: { plugins: [pinia, ElementPlus] }
    })

    // 检查图标组件是否被正确引用
    expect(wrapper.vm.tabs[0].icon).toBeDefined()
    expect(wrapper.vm.tabs[1].icon).toBeDefined()
    expect(wrapper.vm.tabs[2].icon).toBeDefined()
  })
})