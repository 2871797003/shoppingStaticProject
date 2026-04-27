<template>
  <div class="layout">
    <SideMenu />
    <div class="main-content">
      <div class="header">
        <h1>我的订单</h1>
      </div>
      <div class="content">
        <el-table :data="orders" stripe>
          <el-table-column prop="orderNo" label="订单号" width="180" />
          <el-table-column prop="productName" label="商品名称" />
          <el-table-column prop="price" label="价格" width="120">
            <template #default="{ row }">
              ¥{{ row.price.toLocaleString() }}
            </template>
          </el-table-column>
          <el-table-column prop="quantity" label="数量" width="80" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="下单时间" width="180" />
        </el-table>
        <el-empty v-if="orders.length === 0" description="暂无订单" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SideMenu from '../components/SideMenu.vue'
import { ref } from 'vue'

const orders = ref([
  {
    orderNo: 'ORDER202401001',
    productName: 'iPhone 15 Pro',
    price: 7999,
    quantity: 1,
    status: '已完成',
    createTime: '2024-01-15 10:30:00'
  },
  {
    orderNo: 'ORDER202401002',
    productName: 'MacBook Pro 14',
    price: 14999,
    quantity: 1,
    status: '配送中',
    createTime: '2024-01-18 14:20:00'
  },
  {
    orderNo: 'ORDER202401003',
    productName: 'AirPods Pro 2',
    price: 1899,
    quantity: 2,
    status: '待付款',
    createTime: '2024-01-20 09:15:00'
  }
])

function getStatusType(status: string) {
  const statusMap: Record<string, any> = {
    '已完成': 'success',
    '配送中': 'warning',
    '待付款': 'info',
    '已取消': 'danger'
  }
  return statusMap[status] || 'info'
}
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
</style>