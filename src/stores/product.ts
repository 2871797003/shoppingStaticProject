import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Product {
  id: number
  name: string
  price: number
  image: string
  description: string
  category: string
}

export const useProductStore = defineStore('product', () => {
  const products = ref<Product[]>([])
  const loading = ref(false)

  function fetchProducts(): Promise<void> {
    return new Promise((resolve) => {
      loading.value = true
      setTimeout(() => {
        products.value = [
          {
            id: 1,
            name: 'iPhone 15 Pro',
            price: 7999,
            image: 'https://via.placeholder.com/200x200?text=iPhone',
            description: '最新款iPhone，配备A17 Pro芯片',
            category: '手机'
          },
          {
            id: 2,
            name: 'MacBook Pro 14',
            price: 14999,
            image: 'https://via.placeholder.com/200x200?text=MacBook',
            description: 'M3 Pro芯片，专业级笔记本',
            category: '电脑'
          },
          {
            id: 3,
            name: 'AirPods Pro 2',
            price: 1899,
            image: 'https://via.placeholder.com/200x200?text=AirPods',
            description: '主动降噪，个性化空间音频',
            category: '耳机'
          },
          {
            id: 4,
            name: 'iPad Pro',
            price: 7999,
            image: 'https://via.placeholder.com/200x200?text=iPad',
            description: 'M2芯片，全面屏设计',
            category: '平板'
          },
          {
            id: 5,
            name: 'Apple Watch Ultra 2',
            price: 6499,
            image: 'https://via.placeholder.com/200x200?text=Watch',
            description: '专业运动手表，钛金属表壳',
            category: '手表'
          },
          {
            id: 6,
            name: 'Sony WH-1000XM5',
            price: 2699,
            image: 'https://via.placeholder.com/200x200?text=Sony',
            description: '顶级降噪耳机',
            category: '耳机'
          }
        ]
        loading.value = false
        resolve()
      }, 300)
    })
  }

  return {
    products,
    loading,
    fetchProducts
  }
})