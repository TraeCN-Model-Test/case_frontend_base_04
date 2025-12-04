<template>
  <div class="tab-navigation">
    <el-tabs
      v-model:activeName="activeTab"
      @tab-click="handleTabClick"
      type="card"
    >
      <el-tab-pane
        v-for="tab in tabs"
        :key="tab.name"
        :label="tab.label"
        :name="tab.name"
      >
        <template #icon>
          <el-icon :size="20"><component :is="tab.icon" /></el-icon>
        </template>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import {
  Document,
  Wallet,
  DataBoard
} from '@element-plus/icons-vue'

// Props
const props = defineProps({
  modelValue: {
    type: String,
    default: 'todos'
  }
})

// Emits
const emit = defineEmits(['update:modelValue', 'tab-click'])

// 响应式数据
const activeTab = ref(props.modelValue)

// 标签页配置
const tabs = [
  {
    name: 'todos',
    label: '待办事项',
    icon: Document
  },
  {
    name: 'transactions',
    label: '交易记录',
    icon: Wallet
  },
  {
    name: 'reports',
    label: '报表统计',
    icon: DataBoard
  }
]

/**
 * 处理标签页点击
 * @param {Object} tab - 标签页对象
 */
const handleTabClick = (tab) => {
  emit('update:modelValue', tab.name)
  emit('tab-click', tab.name)
}

// 监听 props 变化
watch(() => props.modelValue, (newValue) => {
  activeTab.value = newValue
})
</script>

<style scoped>
.tab-navigation {
  width: 100%;
}

:deep(.el-tabs__header) {
  margin: 0;
}

:deep(.el-tabs__nav-wrap::after) {
  display: none;
}

:deep(.el-tabs__item) {
  font-size: 16px;
  font-weight: 500;
  padding: 12px 20px;
  margin-right: 8px;
  border-radius: 8px 8px 0 0;
  transition: all 0.3s ease;

  &:hover {
    color: var(--el-color-primary);
    background-color: var(--el-fill-color-light);
  }

  &.is-active {
    color: var(--el-color-primary);
    background-color: var(--el-bg-color);
    border-bottom-color: var(--el-bg-color);
  }
}

:deep(.el-tabs__content) {
  padding: 20px;
  background-color: var(--el-bg-color);
  border-radius: 0 0 8px 8px;
}

@media (max-width: 768px) {
  :deep(.el-tabs__item) {
    font-size: 14px;
    padding: 10px 16px;
  }

  :deep(.el-tabs__content) {
    padding: 16px;
  }
}
</style>