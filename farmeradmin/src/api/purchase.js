import request from '@/utils/request'
import erpRequest from '@/utils/RTCSales'

export function getVendorType(page) {
  return erpRequest({
    url: '/vendor-type?page=' + page,
    method: 'get'
  })
}
export function getAllVendorType() {
  return erpRequest({
    url: '/all-vendor-type',
    method: 'get'
  })
}

export function getProducts(stock) {
  return erpRequest({
    url: '/product?stock=' + stock,
    method: 'get'
  })
}
export function getListsNByQty() {
  return erpRequest({
    url: '/get-list-n-by-qty',
    method: 'get'
  })
}
export function getListsNByDate() {
  return erpRequest({
    url: '/get-list-n-by-date',
    method: 'get'
  })
}
export function getPurchaseType() {
  return request({
    url: '/PurchaseType',
    method: 'get'
  })
}

export function getPurchase(page) {
  return erpRequest({
    url: '/purchase?page=' + page,
    method: 'get'
  })
}

export function getPurchaseOrder() {
  return request({
    url: '/PurchaseOrder',
    method: 'get'
  })
}

export function getReceivedProduct(page) {
  return erpRequest({
    url: '/received-product?page=' + page,
    method: 'get'
  })
}

export function getVendor(page) {
  return erpRequest({
    url: '/vendor?page=' + page,
    method: 'get'
  })
}

export function getAllVendor() {
  return erpRequest({
    url: '/all-vendor',
    method: 'get'
  })
}

export function getGoodsReceivedNote() {
  return request({
    url: '/GoodsReceivedNote',
    method: 'get'
  })
}
export function receiveProducts(data) {
  return erpRequest({
    url: '/receive-product',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function lotReceive(data) {
  return erpRequest({
    url: '/lot-receive',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function getFilterBy(page, column, data) {
  return erpRequest({
    url: '/purchase/filter/' + column + '/' + data + '?page=' + page,
    method: 'get'
  })
}
export function getFilterByBranch(branch) {
  return erpRequest({
    url: '/purchase/filter/' + branch,
    method: 'get'
  })
}
export function createVendorType(data) {
  return erpRequest({
    url: '/vendor-type',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateVendorType(data, id) {
  return erpRequest({
    url: '/vendor-type/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function createPurchaseType(data) {
  return request({
    url: '/PurchaseType/Insert',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function updatePurchaseType(data) {
  return request({
    url: '/PurchaseType/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function getPurchaseDetails(data) {
  return erpRequest({
    url: '/purchase/' + data,
    method: 'get'
  })
}
export function downloadfile(data) {
  return erpRequest({
    url: '/downloadfile',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function createVendor(data) {
  return erpRequest({
    url: '/vendor',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateVendor(data, id) {
  return erpRequest({
    url: '/vendor/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function createPurchaseOrder(data) {
  return erpRequest({
    url: '/purchase',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function makePayment(data) {
  return erpRequest({
    url: '/make-payment',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function updatePurchaseOrder(data) {
  return request({
    url: '/PurchaseOrder/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function CreateGoodsReceivedNote(data) {
  return request({
    url: '/GoodsReceivedNote/Insert',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function updateGoodsReceivedNote(data) {
  return request({
    url: '/GoodsReceivedNote/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function createBill(data) {
  return request({
    url: '/Bill/Insert',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function updateBill(data) {
  return request({
    url: '/Bill/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function updatePaymentVoucher(data) {
  return request({
    url: '/PaymentVoucher/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function createPaymentVoucher(data) {
  return request({
    url: '/PaymentVoucher/Insert',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updatePurchaseConfig(data, id) {
  return erpRequest({
    url: '/purchase-config/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function getPurchaseConfig() {
  return erpRequest({
    url: '/purchase-config',
    method: 'get',
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
