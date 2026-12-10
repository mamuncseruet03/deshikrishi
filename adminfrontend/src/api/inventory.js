import request from "@/utils/request";
import erpRequest from "@/utils/RTCSales";

export function getCategory(page) {
  return erpRequest({
    url: "/category?page=" + page,
    method: "get"
  });
}

export function getProductType(page) {
  return erpRequest({
    url: "/product-type?page=" + page,
    method: "get"
  });
}

export function getProduct(page, search) {
  return erpRequest({
    url: "/product?page=" + page + "&search=" + search,
    method: "get"
  });
}
export function getShopProduct(data) {
  return erpRequest({
    url: "shop/products",
    method: "post",
    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8"
    }
  });
}

export function getLots(product_id) {
  return erpRequest({
    url: "/getLots/" + product_id,
    method: "get"
  });
}
export function getUnitOfMeasure(page) {
  return erpRequest({
    url: "/unit-of-measure?page=" + page,
    method: "get"
  });
}

export function getBranch(page) {
  return erpRequest({
    url: "/branch?page=" + page,
    method: "get"
  });
}
export function getBranches() {
  return erpRequest({
    url: "/branches",
    method: "get"
  });
}
export function getCurrency() {
  return erpRequest({
    url: "/currency",
    method: "get"
  });
}
export function getBill() {
  return request({
    url: "/Bill",
    method: "get"
  });
}

export function getPaymentVoucher() {
  return request({
    url: "/PaymentVoucher",
    method: "get"
  });
}

export function fetchArticle(id) {
  return request({
    url: "/article/detail",
    method: "get",
    params: { id }
  });
}

export function fetchPv(pv) {
  return request({
    url: "/article/pv",
    method: "get",
    params: { pv }
  });
}

export function createArticle(data) {
  return request({
    url: "/article/create",
    method: "post",
    data
  });
}

export function getFilteredBranch(data) {
  return erpRequest({
    url: "/branch/filtered",
    method: "post",
    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8"
    }
  });
}
export function createCategory(data) {
  return erpRequest({
    url: "/category",
    method: "post",
    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8"
    }
  });
}
export function createBranch(data) {
  return erpRequest({
    url: "/branch",
    method: "post",
    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8"
    }
  });
}
export function getWarehouse(page) {
  return erpRequest({
    url: "/warehouse?page=" + page,
    method: "get"
  });
}
export function createWarehouse(data) {
  return erpRequest({
    url: "/warehouse",
    method: "post",
    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8"
    }
  });
}
export function updateWarehouse(data, id) {
  return erpRequest({
    url: "/warehouse/" + id,
    method: "put",
    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8"
    }
  });
}
export function createProduct(data) {
  return erpRequest({
    url: "/product",
    method: "post",
    data
  });
}
export function openingStock(data) {
  return erpRequest({
    url: "/openingStock",
    method: "post",
    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8"
    }
  });
}
export function updateBranch(data, id) {
  return erpRequest({
    url: "/branch/" + id,
    method: "put",
    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8"
    }
  });
}
export function updateProduct(data, id) {
  return erpRequest({
    url: "/product-update/" + id,
    method: "post",
    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8"
    }
  });
}

export function ecommerceUpdate(data, id) {
  return erpRequest({
    url: "/ecommerce_update/" + id,
    method: "post",
    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8"
    }
  });
}
export function deleteProduct(id) {
  return erpRequest({
    url: "/product/" + id,
    method: "delete"
  });
}
export function updateLot(data, id) {
  return erpRequest({
    url: "/lot/" + id,
    method: "put",
    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8"
    }
  });
}
export function updateCategory(data, id) {
  return erpRequest({
    url: "/category/" + id,
    method: "put",
    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8"
    }
  });
}
export function createProductType(data) {
  return erpRequest({
    url: "/product-type",
    method: "post",
    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8"
    }
  });
}
export function updateProductType(data, id) {
  return erpRequest({
    url: "/product-type/" + id,
    method: "put",
    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8"
    }
  });
}
export function createUnitOfMeasure(data) {
  return erpRequest({
    url: "/unit-of-measure",
    method: "post",
    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8"
    }
  });
}

export function updateUnitOfMeasure(data, id) {
  return erpRequest({
    url: "/unit-of-measure/" + id,
    method: "put",
    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8"
    }
  });
}

export function deleteUnitOfMeasure(data, id) {
  return erpRequest({
    url: "/unit-of-measure-delete/" + id,
    method: "post",
    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8"
    }
  });
}
