import axios from "axios";

const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
});

export async function getProducts({ search = "", category = "", signal } = {}) {
  const query = search.trim();
  let response;

  if (query) {
    response = await api.get("/products/search", {
      params: { q: query },
      signal,
    });
  } else if (category) {
    response = await api.get(
      `/products/category/${encodeURIComponent(category)}`,
      { signal },
    );
  } else {
    response = await api.get("/products", { signal });
  }

  const products = response.data.products;
  return category && query
    ? products.filter((product) => product.category === category)
    : products;
}

export async function getCategories({ signal } = {}) {
  const response = await api.get("/products/categories", { signal });
  return response.data.map((category) =>
    typeof category === "string" ? { slug: category, name: category } : category,
  );
}

export async function getProductById(id, { signal } = {}) {
  const response = await api.get(`/products/${encodeURIComponent(id)}`, {
    signal,
  });
  return response.data;
}
