<template>
    <ul v-for= "product in useProduct.products" :key="product.id">
        <li>{{ product.id }}</li>
        <li>{{ product.name }}</li>
        <li>{{ product.price }}</li>
        <li>{{ product.qty }}$</li>
        <li>
            <img :src="product.image" 
                 :alt="product.name">
        </li>
        <li>{{ product.description }}</li>
         
    </ul>
</template>
<script setup lang="ts">

import { productStore } from '../stores/products';
import { onMounted } from 'vue';
const useProduct= productStore()
onMounted(async () => {

    await useProduct.fetchProduct();
    console.log('Fetched products:', useProduct.products)
});


</script>

<style scoped>
:global(body) {
  margin: 0;
  padding: 40px;
  background: #f5f7fb;
  font-family: Arial, sans-serif;
}

/* Product Card */
ul {
  width: 100%;
  max-width: 350px;

  display: inline-flex;
  flex-direction: column;
  vertical-align: top;

  margin: 15px;
  padding: 0;

  background: white;

  border-radius: 18px;
  overflow: hidden;

  border: 1px solid #e5e7eb;

  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);

  transition: 0.3s;
}

ul:hover {
  transform: translateY(-6px);

  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.13);
}

/* Remove bullet */
li {
  list-style: none;
  padding: 5px 20px;
  color: #475569;
}

/* Product ID */
li:nth-child(1) {
  width: fit-content;

  margin: 18px 0 5px 20px;
  padding: 6px 12px;

  background: #eef2ff;
  color: #4f46e5;

  font-size: 13px;
  font-weight: bold;

  border-radius: 20px;
}

/* Product Name */
li:nth-child(2) {
  font-size: 22px;
  font-weight: 700;

  color: #0f172a;

  margin-top: 5px;
}

/* Price */
li:nth-child(3) {
  font-size: 24px;
  font-weight: bold;

  color: #16a34a;
}

li:nth-child(3)::before {
  content: "$";
}

/* Quantity */
li:nth-child(4) {
  font-size: 14px;
  color: #64748b;
}

li:nth-child(4)::before {
  content: "Stock: ";
  font-weight: 600;
  color: #334155;
}

/* Image container */
li:nth-child(5) {
  padding: 15px 20px;
}

/* Product Image */
li:nth-child(5) img {
  width: 100%;
  height: 210px;

  object-fit: cover;

  border-radius: 14px;

  background: #f1f5f9;
}

/* Description */
li:nth-child(6) {
  padding: 5px 20px 22px;

  font-size: 14px;
  line-height: 1.6;

  color: #64748b;
}

/* Responsive */
@media (max-width: 768px) {
  :global(body) {
    padding: 20px;
  }

  ul {
    display: flex;
    max-width: 100%;
    margin: 10px 0;
  }
}
</style>