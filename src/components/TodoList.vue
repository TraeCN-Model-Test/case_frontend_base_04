<template>
  <div class="todo-list">
    <!-- 加载状态 -->
    <div v-if="loading" class="loading-state">
      <el-icon class="loading-icon"><Loading /></el-icon>
      <p class="loading-text">加载中...</p>
    </div>

    <!-- 错误状态 -->
    <div v-else-if="error" class="error-state">
      <el-icon class="error-icon"><Warning /></el-icon>
      <p class="error-text">加载失败</p>
      <p class="error-description">{{ error }}</p>
      <el-button type="primary" @click="fetchData" style="margin-top: 16px">
        重新加载
      </el-button>
    </div>

    <!-- 空状态 -->
    <div v-else-if="todos.length === 0" class="empty-state">
      <el-icon class="empty-icon"><Document /></el-icon>
      <p class="empty-text">暂无待办事项</p>
      <p class="empty-description">添加您的第一个待办事项开始管理您的任务</p>
    </div>

    <!-- 待办事项表格 -->
    <div v-else class="data-table">
      <el-table
        :data="todos"
        stripe
        border
        style="width: 100%"
        max-height="600"
      >
        <el-table-column
          prop="id"
          label="ID"
          width="80"
          align="center"
          type="index"
        />
        <el-table-column
          prop="content"
          label="待办内容"
          min-width="200"
        >
          <template #default="{ row }">
            <div class="todo-content">
              <span :class="{ 'todo-completed': row.status === 'done' }">
                {{ row.content }}
              </span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="category"
          label="分类"
          width="120"
        >
          <template #default="{ row }">
            <el-tag size="small">{{ row.category }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="tags"
          label="标签"
          min-width="150"
        >
          <template #default="{ row }">
            <div class="tag-group">
              <el-tag
                v-for="tag in row.tags?.split(',') || []"
                :key="tag"
                size="small"
                type="info"
              >
                {{ tag.trim() }}
              </el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="deadline"
          label="截止时间"
          width="160"
        >
          <template #default="{ row }">
            <span v-if="row.deadline">
              {{ formatDate(row.deadline) }}
            </span>
            <span v-else class="text-tertiary">-</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="status"
          label="状态"
          width="100"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              :type="getStatusType(row.status)"
              size="small"
            >
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="created_at"
          label="创建时间"
          width="160"
        >
          <template #default="{ row }">
            {{ formatDate(row.created_at) }}
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div v-if="total > size" class="pagination">
        <el-pagination
          v-model:current-page="page"
          v-model:page-size="size"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useTodosStore } from '../store/todos'
import { format } from 'date-fns'
import {
  Loading,
  Warning,
  Document
} from '@element-plus/icons-vue'

// 状态管理
const store = useTodosStore()

// 响应式数据
const loading = computed(() => store.loading)
const error = computed(() => store.error)
const todos = computed(() => store.currentTodos)
const total = computed(() => store.total)
const page = computed({ get: () => store.page, set: (val) => store.setPage(val) })
const size = computed({ get: () => store.size, set: (val) => store.setSize(val) })

/**
 * 获取状态类型
 * @param {string} status - 状态
 * @returns {string} 状态类型
 */
const getStatusType = (status) => {
  const statusMap = {
    todo: 'warning',
    doing: 'primary',
    done: 'success'
  }
  return statusMap[status] || 'info'
}

/**
 * 获取状态文本
 * @param {string} status - 状态
 * @returns {string} 状态文本
 */
const getStatusText = (status) => {
  const statusMap = {
    todo: '待办',
    doing: '进行中',
    done: '已完成'
  }
  return statusMap[status] || status
}

/**
 * 格式化日期
 * @param {string} dateString - 日期字符串
 * @returns {string} 格式化后的日期
 */
const formatDate = (dateString) => {
  if (!dateString) return ''
  try {
    return format(new Date(dateString), 'yyyy-MM-dd HH:mm')
  } catch (e) {
    return dateString
  }
}

/**
 * 处理每页大小变化
 * @param {number} val - 每页大小
 */
const handleSizeChange = (val) => {
  store.setSize(val)
  fetchData()
}

/**
 * 处理当前页变化
 * @param {number} val - 当前页
 */
const handleCurrentChange = (val) => {
  store.setPage(val)
  fetchData()
}

/**
 * 获取数据
 */
const fetchData = () => {
  store.fetchTodos()
}

// 组件挂载时获取数据
onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.todo-list {
  width: 100%;
}

.todo-content {
  line-height: 1.4;
}

.todo-completed {
  text-decoration: line-through;
  color: var(--el-text-color-secondary);
}

.tag-group {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.text-tertiary {
  color: var(--el-text-color-tertiary);
}
</style>