<template>
  <div class="layout">
    <SideMenu />
    <div class="main-content">
      <div class="header">
        <h1>商品首页</h1>
      </div>
      <div class="content">
        <el-row :gutter="20" v-loading="productStore.loading">
          <el-col
            v-for="product in productStore.products"
            :key="product.id"
            :xs="24"
            :sm="12"
            :md="8"
            :lg="6"
          >
            <ProductCard :product="product" />
          </el-col>
        </el-row>
        <el-empty v-if="!productStore.loading && productStore.products.length === 0" description="暂无商品" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import SideMenu from '../components/SideMenu.vue'
import ProductCard from '../components/ProductCard.vue'
import { useProductStore } from '../stores/product'

const productStore = useProductStore()

onMounted(() => {
  productStore.fetchProducts()
})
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