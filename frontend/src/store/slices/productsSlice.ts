import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import {
  fetchProductsService,
  fetchProductDetailService,
  fetchProductCategoryService,
} from "../../services/productService";
import type { Product, ProductDetail, ProductCategory } from "../../types";

export interface ProductsState {
  loading: boolean;
  searchResults: Product[];
  selectedProduct: ProductDetail | null;
  categories: ProductCategory[];
  error: string | null;
}

const initialState: ProductsState = {
  loading: false,
  searchResults: [],
  selectedProduct: null,
  categories: [],
  error: null,
};

interface FetchProductsParams {
  query?: string;
  category?: string;
}

interface FetchProductsResult {
  items: Product[];
  categories: ProductCategory[];
}

const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }
  return "Error desconocido";
};

export const fetchProducts = createAsyncThunk<
  FetchProductsResult,
  FetchProductsParams,
  { rejectValue: string }
>("products/fetchProducts", async ({ query, category }, { rejectWithValue }) => {
  try {
    return await fetchProductsService(query, category);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const fetchProductDetail = createAsyncThunk<
  ProductDetail,
  string,
  { rejectValue: string }
>("products/fetchProductDetail", async (id, { rejectWithValue }) => {
  try {
    return await fetchProductDetailService(id);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const fetchProductCategory = createAsyncThunk<
  string[],
  string,
  { rejectValue: string }
>("products/fetchProductCategory", async (categoryId, { rejectWithValue }) => {
  try {
    return await fetchProductCategoryService(categoryId);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
      state.categories = [];
    },
    clearError: (state) => {
      state.error = null;
    },
    setSearchResults: (state, action: PayloadAction<Product[]>) => {
      state.searchResults = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload.items;
        state.categories = action.payload.categories;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Error al buscar productos";
      })
      .addCase(fetchProductDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedProduct = action.payload;
      })
      .addCase(fetchProductDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Error al obtener el producto";
      })
      .addCase(fetchProductCategory.fulfilled, (state, action) => {
        state.categories = action.payload.map((name, index) => ({
          id: `cat-${index}`,
          name,
        }));
      });
  },
});

export const { clearSelectedProduct, clearError, setSearchResults } =
  productsSlice.actions;

export default productsSlice.reducer;