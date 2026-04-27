<template>
  <el-card :body-style="{ padding: '0px' }" class="product-card">
    <img :src="product.image" class="image" />
    <div class="card-content">
      <h3 class="name">{{ product.name }}</h3>
      <p class="description">{{ product.description }}</p>
      <div class="price-row">
        <span class="price">¥{{ product.price.toLocaleString() }}</span>
        <span class="category">{{ product.category }}</span>
      </div>
      <el-button type="primary" class="buy-btn">立即购买</el-button>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import type { Product } from '../stores/product'

defineProps<{
  product: Product
}>()
</script>

<style scoped>
.product-card {
  width: 100%;
  max-width: 280px;
  margin-bottom: 20px;
}

.image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}

.card-content {
  padding: 14px;
}

.name {
  margin: 0 0 8px 0;
  font-size: 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.description {
  margin: 0 0 12px 0;
  font-size: 12px;
  color: #999;
  height: 36px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.price {
  color: #f56c6c;
  font-size: 20px;
  font-weight: bold;
}

.category {
  font-size: 12px;
  color: #909399;
}

.buy-btn {
  width: 100%;
}
</style>