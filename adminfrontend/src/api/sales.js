import request from '@/utils/request'
import erpRequest from '@/utils/RTCSales'
export function getSale(id) {
  return request({
    url: '/sale/' + id,
    method: 'get'
  })
}

export function getSalesData(query) {
  return request({
    url: '/sale?' + query,
    method: 'get'
  })
}

export function getSales(page) {
  return request({
    url: '/sale?page=' + page,
    method: 'get'
  })
}
export function getAllSales() {
  return request({
    url: '/all-sales',
    method: 'get'
  })
}
export function GetTaxCode() {
  return request({
    url: '/tax-code',
    method: 'get'
  })
}
export function getSaleDetails(data) {
  return request({
    url: '/sale/' + data,
    method: 'get'
  })
}
export function dueSales(data) {
  return request({
    url: '/due-sales',
    method: 'get'
  })
}

export function billedSales(data) {
  return request({
    url: '/billed-sales',
    method: 'get'
  })
}

export function getDeliveredProduct(page) {
  return request({
    url: '/delivered-product?page=' + page,
    method: 'get'
  })
}

export function getSalesType(page) {
  return request({
    url: '/SalesType?page=' + page,
    method: 'get'
  })
}

export function getSalesOrder(page) {
  return request({
    url: '/SalesOrder?page=' + page,
    method: 'get'
  })
}
export function deleteSale(id) {
  return request({
    url: '/sales/delete/' + id,
    method: 'get'
  })
}
export function getCustomers(page, search,merchantid=null) {
  if(merchantid!=null) {
    search = search + '&merchant_id='+merchantid
  }  
  return request({
    url: '/customer?page=' + page + '&search=' + search,
    method: 'get'
  })
}
export function getShopCustomers(data) {
  return request({
    url: '/shop/customer',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function getProducts(stock = null) {
  return request({
    url: '/product?stock=' + stock,
    method: 'get'
  })
}
export function getWarehouseByBranch(branch) {
  return request({
    url: '/branch/warehouse/' + branch,
    method: 'get'
  })
}
export function searchSalesByDate(page, from, to, isDue, token=null) {
  return request({
    url: '/sales/filter-by-date/' + from + '/' + to + '/' + isDue + '?page=' + page+'&token='+token,
    method: 'get'
  })
}
export function searchProductLedgerByDate(page, from, to) {
  return request({
    url: '/product-ledger/filter-by-date/' + from + '/' + to,
    method: 'get'
  })
}
export function searchSalesByDateDue(from, to) {
  return request({
    url: '/sales/filter-by-date-due/' + from + '/' + to,
    method: 'get'
  })
}

export function getFilterBy(page, data) {
  return request({
    url: '/sales/filter?page=' + page,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function getFilterByBranch(branch) {
  return request({
    url: '/sales/filter/' + branch,
    method: 'get'
  })
}
export function createCustomer(data) {
  return request({
    url: '/customer',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function generateReport(data) {
  return request({
    url: '/salesman-report/generate',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function receivePayment(data) {
  return request({
    url: '/receive-payment',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function ChangeAction(data) {
  return request({
    url: '/change-action',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function deliverProducts(data) {
  return request({
    url: '/deliver-product',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function getShipment() {
  return request({
    url: '/Shipment',
    method: 'get'
  })
}
export function getInvoice() {
  return request({
    url: '/Invoice',
    method: 'get'
  })
}

export function getMerchants(querystring=null) {
  var url = '/merchant'
  if(querystring != null){
    url=url+'?'+querystring
  }
  return request({
    url: url,
    method: 'get'
  })
}
export function getAllMerchant() {
  return request({
    url: '/all-merchant',
    method: 'get'
  })
}
export function updateSalesInvoiceConfig(data, id) {
  return request({
    url: '/sales-invoice-config/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function getSalesInvoiceConfig() {
  return request({
    url: '/sales-invoice-config',
    method: 'get',
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function getPaymentReceive() {
  return request({
    url: '/PaymentReceive',
    method: 'get'
  })
}

export function fetchArticle(id) {
  return request({
    url: '/article/detail',
    method: 'get',
    params: { id }
  })
}

export function fetchPv(pv) {
  return request({
    url: '/article/pv',
    method: 'get',
    params: { pv }
  })
}

export function createArticle(data) {
  return request({
    url: '/article/create',
    method: 'post',
    data
  })
}

export function updateArticle(data) {
  return request({
    url: '/article/update',
    method: 'post',
    data
  })
}

export function updateCustomer(data, id) {
  return request({
    url: '/customer/' + id,
    method: 'put',
    data
  })
}

export function deleteCustomer(id) {
  return request({
    url: '/customer/' + id,
    method: 'delete'
  })
}

export function createInvoiceOrder(data) {
  return request({
    url: '/sale',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateInvoiceOrder(id,data) {
  return request({
    url: '/sale/'+id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function convertSale(data) {
  return request({
    url: '/sales/convert',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function updateSalesOrder(data) {
  return request({
    url: '/SalesOrder/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function createShipment(data) {
  return request({
    url: '/Shipment/Insert',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateShipment(data) {
  return request({
    url: '/Shipment/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function createInvoice(data) {
  return request({
    url: '/Invoice/Insert',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateInvoice(data) {
  return request({
    url: '/Invoice/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function createPaymentReceive(data) {
  return request({
    url: '/PaymentReceive/Insert',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updatePaymentReceive(data) {
  return request({
    url: '/PaymentReceive/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function createSalesType(data) {
  return request({
    url: '/SalesType/Insert',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateSalesType(data) {
  return request({
    url: '/SalesType/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function getProductCategories(page, search) {
  return request({
    url: '/product-category?page=' + page + '&search=' + search,
    method: 'get'
  })
}
export function getshopProductCategories(data) {
  return request({
    url: '/shop/product-category',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function getProductCategoriesForDialog() {
  return request({
    url: '/product-category-dialog',
    method: 'get'
  })
}
export function createProductCategory(data) {
  return request({
    url: '/product-category',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateProductCategory(data, id) {
  return request({
    url: '/product-category/' + id,
    method: 'put',
    data
  })
}

export function deleteProductCategory(id) {
  return request({
    url: '/product-category/' + id,
    method: 'delete'
  })
}
