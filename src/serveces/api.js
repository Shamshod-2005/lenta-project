import axiosInstance from "@/config/axios";

export const categoryApi = {
  getCategories: async () => {
    const res = await axiosInstance.get(`/category`);
    return res.data;
  },
};

export const productApi = {
  getProducts: async (filters) => {
    const params = {};

    if (filters.productName) {
      params.productName = filters.productName;
    }

    if (filters.categoryId && filters.categoryId != "all") {
      params.categoryId = filters.categoryId;
    }

    if (filters.sort && filters.sort != "default") {
      params.sort = filters.sort;
    }

    const res = await axiosInstance.get(`/product`, {
      params: params,
    });

    return res.data;
  },

  getProductById: async (id) => {
    const res = await axiosInstance.get(`/product/${id}`);
    return res.data;
  },
};
