// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
  ENDPOINTS: {
    AUTH: {
      REGISTER: '/api/auth/register',
      LOGIN: '/api/auth/login',
      FORGOT_PASSWORD: '/api/auth/forgot-password',
      RESET_PASSWORD: '/api/auth/reset-password',
      PROFILE: '/api/auth/profile',
      CHANGE_PASSWORD: '/api/auth/change-password'
    },
    PRODUCTS: {
      GET_ALL: '/api/products',
      SEARCH: '/api/products/search',
      SEARCH_BY_NAME: '/api/products/search-by-name',
      BEST_SELLING: '/api/products/best-selling',
      PREMIUM: '/api/products/premium',
      GET_BY_CODE: '/api/products/code/:productCode',
      GET_BY_CATEGORY: '/api/products/category/:categorySlug',
      GET_REVIEWS: '/api/products/:id/reviews',
      ADD_REVIEW: '/api/products/:id/reviews',
      GET_BY_ID: (id) => `/api/products/${id}`,
    },
    CATEGORIES: {
      GET_ALL: '/api/categories',
      GET_BY_SLUG: (slug) => `/api/categories/${slug}`,
      GET_SUBCATEGORIES: (categorySlug) => `/api/categories/${categorySlug}/subcategories`,
    },
    PRODUCTS_BY_CATEGORY: {
      MAIN_CATEGORY: (categorySlug) => `/api/products/category/${categorySlug}`,
      SUBCATEGORY: (categorySlug, subCategorySlug) => `/api/products/category/${categorySlug}/${subCategorySlug}`,
    }
  }
}

// Helper function to build full API URL
export const buildApiUrl = (endpoint) => {
  return `${API_CONFIG.BASE_URL}${endpoint}`
}
