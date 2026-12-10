var moment = require('moment')
const sales = {
  state: {
    filterDate: {
      start_date: moment().format('YYYY-MM-DD'),
      end_date: moment().format('YYYY-MM-DD')
    },
    createInvoiceDate: moment().format('YYYY-MM-DD'),
    orderNumber: null,
    salesman: null,
    selectedBranch: null,
    status: null,
    customer: null
  },

  mutations: {
    SET_FILTER_DATE: (state, filterDate) => {
      state.filterDate = filterDate
    },
    SET_ORDER_NUMBER: (state, orderNumber) => {
      state.orderNumber = orderNumber
      state.salesman = null
      state.selectedBranch = null
      state.status = null
      state.customer = null
    },
    SET_SALESMAN: (state, salesman) => {
      state.salesman = salesman
      state.orderNumber = null
      state.selectedBranch = null
      state.status = null
      state.customer = null
    },
    SET_SELECTED_BRANCH: (state, selectedBranch) => {
      state.selectedBranch = selectedBranch
      state.orderNumber = null
      state.salesman = null
      state.status = null
      state.customer = null
    },
    SET_STATUS: (state, status) => {
      state.status = status
      state.orderNumber = null
      state.salesman = null
      state.selectedBranch = null
      state.customer = null
    },
    SET_CUSTOMER: (state, customer) => {
      state.customer = customer
      state.orderNumber = null
      state.salesman = null
      state.selectedBranch = null
      state.status = null
    },
    CLEAR_FILTER: (state) => {
      state.customer = null
      state.orderNumber = null
      state.salesman = null
      state.selectedBranch = null
      state.status = null
    }
  },

  actions: {
    clearFilter({ commit }) {
      commit('CLEAR_FILTER')
    },
    setFilterDate({ commit }, filterDate) {
      commit('SET_FILTER_DATE', filterDate)
    },
    setOrderNumber({ commit }, orderNumber) {
      commit('SET_ORDER_NUMBER', orderNumber)
    },
    setSalesman({ commit }, salesman) {
      commit('SET_SALESMAN', salesman)
    },
    setSelectedBranch({ commit }, selectedBranch) {
      commit('SET_SELECTED_BRANCH', selectedBranch)
    },
    setStatus({ commit }, status) {
      commit('SET_STATUS', status)
    },
    setCustomer({ commit }, customer) {
      commit('SET_CUSTOMER', customer)
    }
  }
}

export default sales
