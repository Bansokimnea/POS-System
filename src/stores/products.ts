
import { defineStore } from "pinia";
import type { Product } from "../types/productType";
import { BASE_URL } from "../services/api";
import axios from "axios";


export const productStore = defineStore('products',
    {
        state :()=>({
            products :[] as Product[]
        }),
        getters : {

        },
        actions: {
            async fetchProduct(){
                const response = await axios.get<Product[]>(BASE_URL);
                this.products = response.data
            }

        }


    }
)