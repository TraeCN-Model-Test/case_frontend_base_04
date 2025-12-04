import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import TodoList from '../../src/components/TodoList.vue'
import { useTodoStore } from '../../src/store/todos'
import { createPinia } from 'pinia'

// Mock API
vi.mock('../../src/api/todos', () => ({
  getTodos: vi.fn()
}))

describe('TodoList Component', () => {
  let pinia
  let todoStore

  beforeEach(() => {
    pinia = createPinia()
    todoStore = useTodoStore(pinia)
  })

  it('renders loading state correctly', () => {
    todoStore.loading = true
    
    const wrapper = mount(TodoList, {
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.loading-container').exists()).toBe(true)
    expect(wrapper.find('.el-loading-spinner').exists()).toBe(true)
  })

  it('renders error state correctly', () => {
    todoStore.error = '加载失败'
    
    const wrapper = mount(TodoList, {
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.error-container').exists()).toBe(true)
    expect(wrapper.find('.error-message').text()).toBe('加载失败')
  })

  it('renders empty state correctly', () => {
    todoStore.todos = []
    todoStore.loading = false
    todoStore.error = null
    
    const wrapper = mount(TodoList, {
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.empty-container').exists()).toBe(true)
    expect(wrapper.find('.empty-text').text()).toBe('暂无待办事项')
  })

  it('renders todo list correctly with data', () => {
    const mockTodos = [
      {
        id: 1,
        content: '测试待办1',
        category: '工作',
        tags: ['重要'],
        due_date: '2025-12-31T00:00:00Z',
        status: 'pending',
        created_at: '2025-12-01T00:00:00Z'
      },
      {
        id: 2,
        content: '测试待办2',
        category: '生活',
        tags: ['紧急'],
        due_date: null,
        status: 'completed',
        created_at: '2025-12-02T00:00:00Z'
      }
    ]
    
    todoStore.todos = mockTodos
    todoStore.loading = false
    todoStore.error = null
    todoStore.pagination = {
      total: 2,
      page: 1,
      page_size: 10
    }
    
    const wrapper = mount(TodoList, {
      global: { plugins: [pinia] }
    })

    // 检查表格是否渲染
    expect(wrapper.find('.el-table').exists()).toBe(true)
    
    // 检查表格行数
    const rows = wrapper.findAll('.el-table__row')
    expect(rows.length).toBe(2)
    
    // 检查第一行数据
    const firstRowCells = rows[0].findAll('.el-table__cell')
    expect(firstRowCells[1].text()).toBe('测试待办1')
    expect(firstRowCells[2].text()).toBe('工作')
    expect(firstRowCells[3].text()).toContain('重要')
    expect(firstRowCells[5].text()).toBe('进行中')
    
    // 检查第二行数据
    const secondRowCells = rows[1].findAll('.el-table__cell')
    expect(secondRowCells[1].text()).toBe('测试待办2')
    expect(secondRowCells[2].text()).toBe('生活')
    expect(secondRowCells[3].text()).toContain('紧急')
    expect(secondRowCells[5].text()).toBe('已完成')
  })

  it('renders pagination correctly', () => {
    todoStore.todos = Array(15).fill({})
    todoStore.loading = false
    todoStore.error = null
    todoStore.pagination = {
      total: 15,
      page: 1,
      page_size: 10
    }
    
    const wrapper = mount(TodoList, {
      global: { plugins: [pinia] }
    })

    expect(wrapper.find('.el-pagination').exists()).toBe(true)
    expect(wrapper.find('.el-pagination__total').text()).toBe('共 15 条')
  })

  it('calls fetchTodos on mount', () => {
    const fetchTodosSpy = vi.spyOn(todoStore, 'fetchTodos')
    
    mount(TodoList, {
      global: { plugins: [pinia] }
    })

    expect(fetchTodosSpy).toHaveBeenCalled()
  })

  it('handles pagination change correctly', () => {
    const fetchTodosSpy = vi.spyOn(todoStore, 'fetchTodos')
    todoStore.todos = Array(15).fill({})
    todoStore.loading = false
    todoStore.error = null
    todoStore.pagination = {
      total: 15,
      page: 1,
      page_size: 10
    }
    
    const wrapper = mount(TodoList, {
      global: { plugins: [pinia] }
    })

    // 点击第二页
    wrapper.find('.el-pagination__btn--next').trigger('click')
    
    expect(todoStore.pagination.page).toBe(2)
    expect(fetchTodosSpy).toHaveBeenCalledTimes(2) // 初始调用 + 分页调用
  })
})