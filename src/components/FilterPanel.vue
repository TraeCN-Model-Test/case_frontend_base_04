<template>
  <div class="filter-panel">
    <div class="filter-row">
      <!-- 待办事项筛选 -->
      <div v-if="activeTab === 'todos'" class="filter-content">
        <div class="filter-group">
          <label for="todo-status">状态</label>
          <el-select
            v-model="todoFilters.status"
            id="todo-status"
            placeholder="选择状态"
            style="width: 120px"
            @change="handleFilterChange"
          >
            <el-option label="全部" value="" />
            <el-option label="待办" value="todo" />
            <el-option label="进行中" value="doing" />
            <el-option label="已完成" value="done" />
          </el-select>
        </div>

        <div class="filter-group">
          <label for="todo-category">分类</label>
          <el-input
            v-model="todoFilters.category"
            id="todo-category"
            placeholder="输入分类"
            style="width: 150px"
            @input="handleFilterChange"
          />
        </div>

        <div class="filter-group">
          <label for="todo-deadline-after">截止时间从</label>
          <el-date-picker
            v-model="todoFilters.deadline_after"
            id="todo-deadline-after"
            type="date"
            placeholder="选择开始日期"
            style="width: 150px"
            @change="handleFilterChange"
          />
        </div>

        <div class="filter-group">
          <label for="todo-deadline-before">到</label>
          <el-date-picker
            v-model="todoFilters.deadline_before"
            id="todo-deadline-before"
            type="date"
            placeholder="选择结束日期"
            style="width: 150px"
            @change="handleFilterChange"
          />
        </div>

        <div class="filter-group">
          <label for="todo-tags">标签</label>
          <el-input
            v-model="todoFilters.tags"
            id="todo-tags"
            placeholder="输入标签（多个用逗号分隔）"
            style="width: 200px"
            @input="handleFilterChange"
          />
        </div>
      </div>

      <!-- 交易记录筛选 -->
      <div v-else-if="activeTab === 'transactions'" class="filter-content">
        <div class="filter-group">
          <label for="transaction-month">月份</label>
          <el-date-picker
            v-model="transactionFilters.month"
            id="transaction-month"
            type="month"
            placeholder="选择月份"
            style="width: 150px"
            @change="handleFilterChange"
          />
        </div>

        <div class="filter-group">
          <label for="transaction-category">分类</label>
          <el-input
            v-model="transactionFilters.category"
            id="transaction-category"
            placeholder="输入分类"
            style="width: 150px"
            @input="handleFilterChange"
          />
        </div>

        <div class="filter-group">
          <label for="transaction-type">类型</label>
          <el-select
            v-model="transactionFilters.transaction_type"
            id="transaction-type"
            placeholder="选择类型"
            style="width: 120px"
            @change="handleFilterChange"
          >
            <el-option label="全部" value="" />
            <el-option label="收入" value="income" />
            <el-option label="支出" value="expense" />
          </el-select>
        </div>

        <div class="filter-group">
          <label for="transaction-tags">标签</label>
          <el-input
            v-model="transactionFilters.tags"
            id="transaction-tags"
            placeholder="输入标签（多个用逗号分隔）"
            style="width: 200px"
            @input="handleFilterChange"
          />
        </div>
      </div>

      <!-- 报表筛选 -->
      <div v-else-if="activeTab === 'reports'" class="filter-content">
        <div class="filter-group">
          <label for="report-time-dimension">时间维度</label>
          <el-select
            v-model="reportFilters.time_dimension"
            id="report-time-dimension"
            placeholder="选择时间维度"
            style="width: 150px"
            @change="handleFilterChange"
          >
            <el-option label="月度" value="monthly" />
            <el-option label="季度" value="quarterly" />
            <el-option label="年度" value="yearly" />
            <el-option label="自定义" value="custom" />
          </el-select>
        </div>

        <div v-if="reportFilters.time_dimension === 'custom'" class="filter-group">
          <label for="report-start-date">开始日期</label>
          <el-date-picker
            v-model="reportFilters.start"
            id="report-start-date"
            type="date"
            placeholder="选择开始日期"
            style="width: 150px"
            @change="handleFilterChange"
          />
        </div>

        <div v-if="reportFilters.time_dimension === 'custom'" class="filter-group">
          <label for="report-end-date">结束日期</label>
          <el-date-picker
            v-model="reportFilters.end"
            id="report-end-date"
            type="date"
            placeholder="选择结束日期"
            style="width: 150px"
            @change="handleFilterChange"
          />
        </div>

        <div class="filter-group">
          <label for="report-categories">分类</label>
          <el-input
            v-model="reportFilters.categories"
            id="report-categories"
            placeholder="输入分类（多个用逗号分隔）"
            style="width: 200px"
            @input="handleFilterChange"
          />
        </div>
      </div>
    </div>

    <!-- 筛选操作按钮 -->
    <div class="filter-actions">
      <el-button type="primary" @click="handleSearch">
        <el-icon><Search /></el-icon>
        查询
      </el-button>
      <el-button @click="handleReset">
        <el-icon><Refresh /></el-icon>
        重置
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useTodosStore } from '../store/todos'
import { useTransactionsStore } from '../store/transactions'
import { useReportsStore } from '../store/reports'
import {
  Search,
  Refresh
} from '@element-plus/icons-vue'

// Props
const props = defineProps({
  activeTab: {
    type: String,
    required: true,
    default: 'todos'
  }
})

// 状态管理
const todosStore = useTodosStore()
const transactionsStore = useTransactionsStore()
const reportsStore = useReportsStore()

// 筛选条件
const todoFilters = ref({
  status: '',
  category: '',
  deadline_before: '',
  deadline_after: '',
  tags: ''
})

const transactionFilters = ref({
  month: '',
  category: '',
  tags: '',
  transaction_type: ''
})

const reportFilters = ref({
  time_dimension: 'monthly',
  start: '',
  end: '',
  categories: ''
})

/**
 * 处理筛选条件变化
 */
const handleFilterChange = () => {
  // 可以在这里添加防抖逻辑
}

/**
 * 处理查询
 */
const handleSearch = () => {
  switch (props.activeTab) {
    case 'todos':
      todosStore.setFilters(todoFilters.value)
      todosStore.fetchTodos(true)
      break
    case 'transactions':
      // 格式化月份
      const formattedFilters = {
        ...transactionFilters.value,
        month: transactionFilters.value.month
          ? transactionFilters.value.month.format('YYYY-MM')
          : ''
      }
      transactionsStore.setFilters(formattedFilters)
      transactionsStore.fetchTransactions(true)
      break
    case 'reports':
      // 格式化日期
      const reportFormattedFilters = {
        ...reportFilters.value,
        start: reportFilters.value.start
          ? reportFilters.value.start.format('YYYY-MM-DD')
          : '',
        end: reportFilters.value.end
          ? reportFilters.value.end.format('YYYY-MM-DD')
          : ''
      }
      reportsStore.setFilters(reportFormattedFilters)
      reportsStore.fetchReport()
      break
    default:
      break
  }
}

/**
 * 处理重置
 */
const handleReset = () => {
  switch (props.activeTab) {
    case 'todos':
      todoFilters.value = {
        status: '',
        category: '',
        deadline_before: '',
        deadline_after: '',
        tags: ''
      }
      todosStore.resetFilters()
      todosStore.fetchTodos(true)
      break
    case 'transactions':
      transactionFilters.value = {
        month: '',
        category: '',
        tags: '',
        transaction_type: ''
      }
      transactionsStore.resetFilters()
      transactionsStore.fetchTransactions(true)
      break
    case 'reports':
      reportFilters.value = {
        time_dimension: 'monthly',
        start: '',
        end: '',
        categories: ''
      }
      reportsStore.resetFilters()
      reportsStore.fetchReport()
      break
    default:
      break
  }
}

/**
 * 监听活跃标签变化，重置筛选条件并获取数据
 */
watch(() => props.activeTab, (newTab, oldTab) => {
  if (newTab !== oldTab) {
    handleReset()
  }
})
</script>

<style scoped>
.filter-panel {
  width: 100%;
}

.filter-row {
  width: 100%;
}

.filter-content {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-group label {
  font-size: 14px;
  font-weight: 500;
  color: var(--el-text-color-secondary);
  white-space: nowrap;
}

.filter-actions {
  display: flex;
  gap: 8px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--el-border-color);
}

@media (max-width: 768px) {
  .filter-content {
    flex-direction: column;
    align-items: stretch;
  }

  .filter-group {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>