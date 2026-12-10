import request from '@/utils/RTCSales'
export default {
  Store(data) {
    return request({
      url: '/url',
      method: 'post',
      data
    })
  },
  GetList() {
    return request({
      url: '/get-url',
      method: 'get'
    })
  },
  BankTypes() {
    return request({
      url: '/bank-types',
      method: 'get'
    })
  },
  AccountTypes() {
    return request({
      url: '/account-types',
      method: 'get'
    })
  },
  StoreBankAccount(data) {
    return request({
      url: '/bank-account',
      method: 'post',
      data: data
    })
  },
  UpdateBankAccount(data) {
    return request({
      url: '/bank-account',
      method: 'put',
      data: data
    })
  },
  DeleteBankAccount(id) {
    return request({
      url: '/bank-account/'+id,
      method: 'delete',
    })
  },
  TransferFund(data) {
    return request({
      url: '/transfer-fund',
      method: 'post',
      data: data
    })
  },
  BankAccounts() {
    return request({
      url: '/bank-accounts',
      method: 'get'
    })
  },
  GetTaxCode() {
    return request({
      url: '/tax-code',
      method: 'get'
    })
  },
  SpendMoney(data) {
    return request({
      url: '/spend-money',
      method: 'post',
      data: data
    })
  },
  ReceiveMoney(data) {
    return request({
      url: '/receive-money',
      method: 'post',
      data: data
    })
  },
  UpdateBankingConfig(data, id) {
    return request({
      url: '/banking-config/' + id,
      method: 'put',
      data
    })
  },
  GetBankingConfig() {
    return request({
      url: '/banking-config',
      method: 'get'
    })
  }
}

