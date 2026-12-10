import request from '@/utils/request'
import acRequest from '@/utils/RTCaccounting'


export function getDataNominalRecordMerchant(merchant_id) {
  return acRequest({
    url: '/nominal-record-merchant/'+merchant_id,
    method: 'get'
  })
}
export function getDataNominalRecord() {
  return acRequest({
    url: '/nominal-record',
    method: 'get'
  })
}
export function getAllPaymentMethod() {
  return acRequest({
    url: '/all-payment-method',
    method: 'get'
  })
}
export function getNominalRecordByType(typeInNumber) {
  return acRequest({
    url: '/nominal-record-by-type/' + typeInNumber,
    method: 'get'
  })
}
export function getBalanceSheets() {
  return acRequest({
    url: '/balance-sheet',
    method: 'get'
  })
}
export function getBalanceSheetReports(start_date, end_date) {
  return acRequest({
    url: '/balance-sheet-report/' + start_date + '/' + end_date,
    method: 'get'
  })
}
export function getNominalLedgerReports(start_date, end_date) {
  return acRequest({
    url: '/general-ledger-report/' + start_date + '/' + end_date,
    method: 'get'
  })
}
export function getTrialBalanceReports(start_date, end_date) {
  return acRequest({
    url: '/trial-sheet-report/' + start_date + '/' + end_date,
    method: 'get'
  })
}

export function overviewReport(data) {
  return acRequest({
    url: '/overview-report',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function getJournalList(page) {
  return acRequest({
    url: '/JournalList?page=' + page,
    method: 'get'
  })
}
export function getJournalProcess(id) {
  return acRequest({
    url: '/JournalEntry/process/' + id,
    method: 'get'
  })
}
export function getSalaryProcess(id) {
  return acRequest({
    url: '/salary/process/' + id,
    method: 'get'
  })
}
export function getNominalAccounts() {
  return acRequest({
    url: '/nominal-account',
    method: 'get'
  })
}
export function getNominalAccount(id) {
  return acRequest({
    url: '/nominal-account/' + id,
    method: 'get'
  })
}

export function getAssetNominalAccounts() {
  return acRequest({
    url: '/asset/nominal-accounts',
    method: 'get'
  })
}
export function getTransactionType() {
  return acRequest({
    url: '/transaction-type',
    method: 'get'
  })
}
export function getTransactionPostingMatrix() {
  return acRequest({
    url: '/transaction-posting-matrices',
    method: 'get'
  })
}

// export function getTransactionPostingMatrix(merchantselected_id) {
//   return acRequest({
//     url: '/transaction-posting-matrices'+merchantselected_id,
//     method: 'get'
//   })
// }

export function CreateNominalRecord(data) {
  return acRequest({
    url: '/nominal-record',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function changeNominalAccountsData(data, id) {
  return acRequest({
    url: '/nominal-record/' + id,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
// export function changeCaption(data, id) {
//   return acRequest({
//     url: '/nominal-record/' + id,
//     method: 'post',
//     data,
//     headers: {
//       'Content-Type': 'application/json;charset=UTF-8'
//     }
//   })
// }
export function getDataNominalAccountType() {
  return acRequest({
    url: '/nominal-account-type',
    method: 'get'
  })
}
export function getSingleRecord(id) {
  return acRequest({
    url: '/nominal-record/' + id,
    method: 'get'
  })
}

export function getSalesOrder() {
  return request({
    url: '/SalesOrder',
    method: 'get'
  })
}
export function getCheckClearLists() {
  return acRequest({
    url: '/check-clear/lists',
    method: 'get'
  })
}

export function createJournalEntry(data) {
  return acRequest({
    url: '/JournalEntry',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateJournalEntry(data, id) {
  return acRequest({
    url: '/journal-details/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function getJournalEntry(id) {
  return acRequest({
    url: '/journal-details/' + id,
    method: 'get',
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function transactionHeadLine(data) {
  return acRequest({
    url: '/transaction-head-line',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function transactionHeadLinePurchase(data) {
  return acRequest({
    url: '/transaction-head-line-purchase',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function transactionHeadLineForNewPurchase(data) {
  return acRequest({
    url: '/transaction-head-line-for-new-purchase',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function transactionHeadLineSales(data) {
  return acRequest({
    url: '/transaction-head-line-sales',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function transactionHeadLineForCreateInvoice(data) {
  return acRequest({
    url: '/transaction-head-line-for-create-invoice',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function transactionHeadLineForSpendMoney(data) {
  return acRequest({
    url: '/transaction-head-line-for-spend-money',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function transactionHeadLineForReceiveMoney(data) {
  return acRequest({
    url: '/transaction-head-line-for-receive-money',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function transactionHeadLineForTransferFund(data) {
  return acRequest({
    url: '/transaction-head-line-for-transfer-fund',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function searchJournalByDate(page, from, to) {
  return acRequest({
    url: '/journal/filter-by-date/' + from + '/' + to + '?page=' + page,
    method: 'get'
  })
}
export function searchTransactionByDate(page, from, to) {
  return acRequest({
    url: '/transaction/filter-by-date/' + from + '/' + to + '?page=' + page,
    method: 'get'
  })
}
export function searchTransactionLineByDate(page, from, to) {
  return acRequest({
    url: '/transactionLine/filter-by-date/' + from + '/' + to + '?page=' + page,
    method: 'get'
  })
}
export function searchSalaryByDate(page, from, to) {
  return acRequest({
    url: '/salary/filter-by-date/' + from + '/' + to + '?page=' + page,
    method: 'get'
  })
}
export function getFilterBy(page, data) {
  return acRequest({
    url: '/journal/filter?page=' + page,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function getSalaryFilterBy(page, data) {
  return acRequest({
    url: '/salary/filter?page=' + page,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function transactionHeadLineSalary(data) {
  return acRequest({
    url: '/transaction-head-line-salary',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function checkClear(data) {
  return acRequest({
    url: '/check-clear',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function updateArticle(data) {
  return request({
    url: '/article/update',
    method: 'post',
    data
  })
}

export function updateCustomerType(data) {
  return request({
    url: '/CustomerType/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function updateCustomer(data) {
  return request({
    url: '/Customer/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function searchLedger(data, page) {
  return acRequest({
    url: '/search-ledger?page=' + page,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function createTransactionPostingMatrix(data) {
  return acRequest({
    url: '/transaction-posting-matrices',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateTransactionPostingMatrix(data, id) {
  return acRequest({
    url: '/transaction-posting-matrices/' + id,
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
