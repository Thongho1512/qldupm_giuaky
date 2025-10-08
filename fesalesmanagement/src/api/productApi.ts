import axiosInstance from './axiosConfig';
import { ProductResponse, ProductRequest } from '@/types/product.types';
import { ApiResponse, PageResponse, PaginationParams, SearchParams } from '@/types/api.types';

export const productApi = {
  // Get all active products (public)
  getAllActiveProducts: async (params?: SearchParams): Promise<ApiResponse<PageResponse<ProductResponse>>> => {
    const response = await axiosInstance.get('/products', { params });
    return response.data;
  },

  // Get product by ID
  getProductById: async (id: number): Promise<ApiResponse<ProductResponse>> => {
    const response = await axiosInstance.get(`/products/${id}`);
    return response.data;
  },

  // Get products by category
  getProductsByCategory: async (
    categoryId: number,
    params?: PaginationParams
  ): Promise<ApiResponse<PageResponse<ProductResponse>>> => {
    const response = await axiosInstance.get(`/products/category/${categoryId}`, { params });
    return response.data;
  },

  // Get latest products
  getLatestProducts: async (limit: number = 8): Promise<ApiResponse<ProductResponse[]>> => {
    const response = await axiosInstance.get('/products/latest', {
      params: { limit },
    });
    return response.data;
  },

  // Upload product image
  uploadImage: async (file: File): Promise<ApiResponse<string>> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await axiosInstance.post('/products/upload-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Admin: Get all products
  getAllProducts: async (params?: PaginationParams): Promise<ApiResponse<PageResponse<ProductResponse>>> => {
    const response = await axiosInstance.get('/products/admin/all', { params });
    return response.data;
  },

  // Admin: Create product (with file)
  createProduct: async (data: ProductRequest, file?: File): Promise<ApiResponse<ProductResponse>> => {
    if (file) {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('product', JSON.stringify(data));

      const response = await axiosInstance.post('/products', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } else {
      const response = await axiosInstance.post('/products', data);
      return response.data;
    }
  },

  // Admin: Update product (with file)
  updateProduct: async (id: number, data: ProductRequest, file?: File): Promise<ApiResponse<ProductResponse>> => {
    if (file) {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('product', JSON.stringify(data));

      const response = await axiosInstance.put(`/products/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } else {
      const response = await axiosInstance.put(`/products/${id}`, data);
      return response.data;
    }
  },

  // Admin: Delete product
  deleteProduct: async (id: number): Promise<ApiResponse<string>> => {
    const response = await axiosInstance.delete(`/products/${id}`);
    return response.data;
  },
};