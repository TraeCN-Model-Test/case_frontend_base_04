<template>
  <div class="transaction-list">
    <!-- 统计卡片 -->
    <div class="stat-cards">
      <div class="stat-card">
        <div class="stat-icon income">
          <el-icon><ArrowUp /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-label">总收入</div>
          <div class="stat-value">¥{{ formatAmount(totalIncome) }}</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon expense">
          <el-icon><ArrowDown /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-label">总支出</div>
          <div class="stat-value">¥{{ formatAmount(totalExpense) }}</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon net">
          <el-icon><Wallet /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-label">净收入</div>
          <div class="stat-value" :class="{ 'income': netIncome > 0, 'expense': netIncome < 0 }">
            ¥{{ formatAmount(Math.abs(netIncome)) }}
          </div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon count">
          <el-icon><Document /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-label">交易笔数</div>
          <div class="stat-value">{{ totalCount }}</div>
        </div>
      </div>
    </div>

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
    <div v-else-if="transactions.length === 0" class="empty-state">
      <el-icon class="empty-icon"><Wallet /></el-icon>
      <p class="empty-text">暂无交易记录</p>
      <p class="empty-description">添加您的第一笔交易记录开始管理您的财务</p>
    </div>

    <!-- 交易记录表格 -->
    <div v-else class="data-table">
      <el-table
        :data="transactions"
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
          prop="amount"
          label="金额"
          width="120"
          align="right"
        >
          <template #default="{ row }">
            <span :class="{ 'income': row.amount > 0, 'expense': row.amount < 0 }">
              {{ row.amount > 0 ? '+' : '' }}¥{{ formatAmount(Math.abs(row.amount)) }}
            </span>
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
          prop="notes"
          label="备注"
          min-width="200"
          show-overflow-tooltip
        />
        <el-table-column
          prop="transaction_type"
          label="类型"
          width="100"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              :type="row.transaction_type === '收入' ? 'success' : 'danger'"
              size="small"
            >
              {{ row.transaction_type }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="created_at"
          label="交易时间"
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
import { useTransactionsStore } from '../store/transactions'
import { format } from 'date-fns'
import {
  Loading,
  Warning,
  Wallet,
  ArrowUp,
  ArrowDown,
  Document
} from '@element-plus/icons-vue'

// 状态管理
const store = useTransactionsStore()

// 响应式数据
const loading = computed(() => store.loading)
const error = computed(() => store.error)
const transactions = computed(() => store.currentTransactions)
const total = computed(() => store.total)
const page = computed({ get: () => store.page, set: (val) => store.setPage(val) })
const size = computed({ get: () => store.size, set: (val) => store.setSize(val) })
const totalIncome = computed(() => store.totalIncome)
const totalExpense = computed(() => store.totalExpense)
const netIncome = computed(() => store.netIncome)
const totalCount = computed(() => transactions.value.length)

/**
 * 格式化金额
 * @param {number} amount - 金额
 * @returns {string} 格式化后的金额
 */
const formatAmount = (amount) => {
  return amount.toFixed(2)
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
  store.fetchTransactions()
}

// 组件挂载时获取数据
onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.transaction-list {
  width: 100%;
}

.stat-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.income {
  color: var(--el-color-success);
}

.expense {
  color: var(--el-color-danger);
}

.tag-group {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.text-tertiary {
  color: var(--el-text-color-tertiary);
}

@media (max-width: 768px) {
  .stat-cards {
    grid-template-columns: 1fr;
  }
}
</style>