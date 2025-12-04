<template>
  <div class="report-view">
    <!-- 报表摘要 -->
    <div v-if="reportSummary" class="report-summary">
      <h3 class="summary-title">报表摘要</h3>
      <div class="stat-cards">
        <div class="stat-card">
          <div class="stat-icon income">
            <el-icon><ArrowUp /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-label">总收入</div>
            <div class="stat-value">¥{{ formatAmount(reportSummary.total_income) }}</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon expense">
            <el-icon><ArrowDown /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-label">总支出</div>
            <div class="stat-value">¥{{ formatAmount(Math.abs(reportSummary.total_expense)) }}</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon net">
            <el-icon><Wallet /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-label">净收入</div>
            <div class="stat-value" :class="{ 'income': reportSummary.net_amount > 0, 'expense': reportSummary.net_amount < 0 }">
              ¥{{ formatAmount(Math.abs(reportSummary.net_amount)) }}
            </div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon count">
            <el-icon><Document /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-label">交易笔数</div>
            <div class="stat-value">{{ reportSummary.transaction_count }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 分类统计 -->
    <div v-if="categoryStatistics.length > 0" class="category-stats">
      <h3 class="section-title">分类统计</h3>
      <div class="data-table">
        <el-table
          :data="categoryStatistics"
          stripe
          border
          style="width: 100%"
        >
          <el-table-column
            prop="name"
            label="分类"
            width="150"
          >
            <template #default="{ row }">
              <el-tag size="small">{{ row.name }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column
            prop="total_amount"
            label="总金额"
            width="150"
            align="right"
          >
            <template #default="{ row }">
              <span :class="{ 'income': row.total_amount > 0, 'expense': row.total_amount < 0 }">
                {{ row.total_amount > 0 ? '+' : '' }}¥{{ formatAmount(Math.abs(row.total_amount)) }}
              </span>
            </template>
          </el-table-column>
          <el-table-column
            prop="transaction_count"
            label="交易笔数"
            width="120"
            align="center"
          />
          <el-table-column
            prop="percentage"
            label="占比"
            width="120"
            align="center"
          >
            <template #default="{ row }">
              <el-progress
                :percentage="row.percentage"
                :stroke-width="8"
                :show-text="true"
                text-inside
              />
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>

    <!-- 交易明细 -->
    <div v-if="transactionDetails.length > 0" class="transaction-details">
      <h3 class="section-title">交易明细</h3>
      <div class="data-table">
        <el-table
          :data="transactionDetails"
          stripe
          border
          style="width: 100%"
          max-height="500"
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
    <div v-else-if="!reportSummary && !loading && !error" class="empty-state">
      <el-icon class="empty-icon"><Document /></el-icon>
      <p class="empty-text">暂无报表数据</p>
      <p class="empty-description">选择筛选条件生成您的财务报表</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useReportsStore } from '../store/reports'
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
const store = useReportsStore()

// 响应式数据
const loading = computed(() => store.loading)
const error = computed(() => store.error)
const reportSummary = computed(() => store.reportSummary)
const categoryStatistics = computed(() => store.categoryStatistics)
const transactionDetails = computed(() => store.transactionDetails)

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
 * 获取数据
 */
const fetchData = () => {
  store.fetchReport()
}

// 组件挂载时获取数据
onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.report-view {
  width: 100%;
}

.report-summary {
  margin-bottom: 24px;
}

.summary-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  margin-bottom: 16px;
}

.stat-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
}

.category-stats {
  margin-bottom: 24px;
}

.transaction-details {
  margin-bottom: 24px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  margin-bottom: 16px;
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