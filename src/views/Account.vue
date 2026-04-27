<template>
  <div class="layout">
    <SideMenu />
    <div class="main-content">
      <div class="header">
        <h1>个人账号</h1>
      </div>
      <div class="content">
        <el-card>
          <el-descriptions title="用户信息" :column="2" border>
            <el-descriptions-item label="用户名">{{ authStore.user?.username }}</el-descriptions-item>
            <el-descriptions-item label="邮箱">{{ authStore.user?.email }}</el-descriptions-item>
            <el-descriptions-item label="手机号">{{ authStore.user?.phone || '未绑定' }}</el-descriptions-item>
            <el-descriptions-item label="用户ID">{{ authStore.user?.id }}</el-descriptions-item>
          </el-descriptions>
        </el-card>

        <el-card style="margin-top: 20px">
          <template #header>
            <span>账号安全</span>
          </template>
          <el-space direction="vertical" :size="16" style="width: 100%">
            <div class="security-item">
              <span>登录密码</span>
              <el-button size="small">修改密码</el-button>
            </div>
            <div class="security-item">
              <span>绑定邮箱</span>
              <el-button size="small">{{ authStore.user?.email }}</el-button>
            </div>
            <div class="security-item">
              <span>手机绑定</span>
              <el-button size="small">{{ authStore.user?.phone || '未绑定' }}</el-button>
            </div>
          </el-space>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SideMenu from '../components/SideMenu.vue'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
</script>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  margin-left: 220px;
  padding: 20px;
  background: #f5f7fa;
}

.header {
  margin-bottom: 20px;
}

.header h1 {
  margin: 0;
  font-size: 24px;
  color: #303133;
}

.content {
  padding: 20px;
  background: #fff;
  border-radius: 8px;
  min-height: calc(100vh - 100px);
}

.security-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #ebeef5;
}

.security-item:last-child {
  border-bottom: none;
}
</style>