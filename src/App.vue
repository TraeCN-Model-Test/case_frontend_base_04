<script setup>
import { ref } from 'vue'
import {
  Wallet,
  Document,
  DataBoard
} from '@element-plus/icons-vue'
import TabNavigation from './components/TabNavigation.vue'
import FilterPanel from './components/FilterPanel.vue'
import TodoList from './components/TodoList.vue'
import TransactionList from './components/TransactionList.vue'
import ReportView from './components/ReportView.vue'
import './styles/global.scss'

// 活跃标签页
const activeTab = ref('todos')

/**
 * 处理标签页切换
 * @param {string} tabName - 标签页名称
 */
const handleTabChange = (tabName) => {
  activeTab.value = tabName
}
</script>

<template>
  <div class="cash-log-app">
    <!-- 顶部导航 -->
    <header class="app-header">
      <div class="header-content">
        <h1 class="app-title">
          <el-icon><Wallet /></el-icon>
          CashLog
        </h1>
        <p class="app-subtitle">简单易用的个人财务管理工具</p>
      </div>
    </header>

    <!-- 主内容区域 -->
    <main class="app-main">
      <div class="container">
        <!-- 标签页导航 -->
        <TabNavigation
          v-model="activeTab"
          @tab-click="handleTabChange"
        />

        <!-- 筛选面板 -->
        <FilterPanel :active-tab="activeTab" />

        <!-- 内容区域 -->
        <div class="content-area">
          <div class="card">
            <!-- 待办事项页面 -->
            <div v-if="activeTab === 'todos'">
              <h2 class="page-title">
                <el-icon><Document /></el-icon>
                待办事项
              </h2>
              <TodoList />
            </div>

            <!-- 交易记录页面 -->
            <div v-else-if="activeTab === 'transactions'">
              <h2 class="page-title">
                <el-icon><Wallet /></el-icon>
                交易记录
              </h2>
              <TransactionList />
            </div>

            <!-- 报表统计页面 -->
            <div v-else-if="activeTab === 'reports'">
              <h2 class="page-title">
                <el-icon><DataBoard /></el-icon>
                报表统计
              </h2>
              <ReportView />
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- 页脚 -->
    <footer class="app-footer">
      <div class="container">
        <p class="footer-text">© 2025 CashLog. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.cash-log-app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--el-fill-color-light);
}

.app-header {
  background-color: var(--el-color-primary);
  color: white;
  padding: 24px 0;
  box-shadow: var(--el-shadow-sm);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

.app-title {
  font-size: 28px;
  font-weight: 600;
  margin: 0 0 8px 0;
  display: flex;
  align-items: center;
  gap: 12px;
}

.app-subtitle {
  font-size: 14px;
  opacity: 0.9;
  margin: 0;
}

.app-main {
  flex: 1;
  padding: 24px 0;
}

.content-area {
  width: 100%;
}

.app-footer {
  background-color: var(--el-bg-color);
  color: var(--el-text-color-secondary);
  padding: 16px 0;
  text-align: center;
  border-top: 1px solid var(--el-border-color);
}

.footer-text {
  font-size: 12px;
  margin: 0;
}

@media (max-width: 768px) {
  .app-header {
    padding: 16px 0;
  }

  .header-content {
    padding: 0 16px;
  }

  .app-title {
    font-size: 24px;
  }

  .app-main {
    padding: 16px 0;
  }
}
</style>
