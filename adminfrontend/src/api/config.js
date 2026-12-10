import request from '@/utils/request'

export function getCurrency() {
  return request({
    url: '/Currency',
    method: 'get'
  })
}

export function getBranch() {
  return request({
    url: '/Branch',
    method: 'get'
  })
}

export function getWarehouse() {
  return request({
    url: '/Warehouse',
    method: 'get'
  })
}
export function getCashBank() {
  return request({
    url: '/CashBank',
    method: 'get'
  })
}

export function getPaymentType() {
  return request({
    url: '/PaymentType',
    method: 'get'
  })
}
export function getShipmentType() {
  return request({
    url: '/ShipmentType',
    method: 'get'
  })
}
export function getInvoiceType() {
  return request({
    url: '/InvoiceType',
    method: 'get'
  })
}
export function getBillType() {
  return request({
    url: '/BillType',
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

export function createCurrency(data) {
  return request({
    url: '/Currency/Insert',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateCurrency(data) {
  return request({
    url: '/Currency/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function createBranch(data) {
  return request({
    url: '/Branch/Insert',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateBranch(data) {
  return request({
    url: '/Branch/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function createWarehouse(data) {
  return request({
    url: '/Warehouse/Insert',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateWarehouse(data) {
  return request({
    url: '/Warehouse/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function createCashBank(data) {
  return request({
    url: '/CashBank/Insert',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateCashBank(data) {
  return request({
    url: '/CashBank/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function createPaymentType(data) {
  return request({
    url: '/PaymentType/Insert',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updatePaymentType(data) {
  return request({
    url: '/PaymentType/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateShipmentType(data) {
  return request({
    url: '/ShipmentType/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function createShipmentType(data) {
  return request({
    url: '/ShipmentType/Insert',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function createInvoiceType(data) {
  return request({
    url: '/InvoiceType/Insert',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateInvoiceType(data) {
  return request({
    url: '/InvoiceType/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function createBillType(data) {
  return request({
    url: '/BillType/Insert',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateBillType(data) {
  return request({
    url: '/BillType/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
