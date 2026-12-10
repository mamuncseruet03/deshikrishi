/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const accountingRouter = {
  path: '/financial_account',
  component: Layout,
  redirect: '/accounting',
  name: 'Accounting',
  meta: {
    title: 'Accounting',
    icon: 'building',
    roles: ['accountant'],

    // noAdmin:true,
  },
  children: [
    {
      path: 'chart-of-account',
      component: () => import('@/views/accounting/accountingForAdmin/ChartOfAccount'),
      name: 'chart-of-account',
      meta: { title: 'ChartOfAccount' }
    },

    // {
    //   path: 'account_transfer',
    //   component: () => import('@/views/accounting/accountingForAdmin/account_transfer'),
    //   name: 'account_transfer',
    //   meta: { title: 'Accounttransfer' }
    // },

    // {
    //   path: 'wallet_txns',
    //   component: () => import('@/views/accounting/receiptPayment'),
    //   name: 'summary',
    //   meta: { title: 'ReceiptPayment' }
    // },
    
    // {
    //   path: 'list',
    //   component: () => import('@/views/accounting/accountingForAdmin/bankAccounts'),
    //   name: 'list',
    //   meta: { title: 'BankAccounts' }
    // },

    // {
    //   path: 'JournalEntry',
    //   component: () => import('@/views/accounting/accountingForAdmin/JournalEntry'),
    //   name: 'JournalEntry',
    //   meta: { title: 'JournalEntry' }
    // },

    // bankAccountsAdmin
    // {
    //   path: 'JournalList',
    //   component: () => import('@/views/accounting/accountingForAdmin/JournalList'),
    //   name: 'JournalList',
    //   meta: { title: 'JournalList' }
    // },

    // {
    //   path: 'JournalEntryEdit/:id',
    //   component: () => import('@/views/accounting/JournalEntryEdit'),
    //   name: 'JournalEntryEdit',
    //   hidden: true,
    //   meta: { title: 'JournalEntryEdit' }
    // },

    // {
    //   path: 'BalanceSheet',
    //   component: () => import('@/views/accounting/accountingForAdmin/BalanceSheetNewUi'),
    //   name: 'BalanceSheet',
    //   meta: { title: 'BalanceSheet' }
    // },

    // GeneralLedgerNewUi
    // {
    //   path: 'BalanceSheet',
    //   component: () => import('@/views/accountingForAdmin/GeneralLedgerNewUi'),
    //   name: 'BalanceSheet',
    //   meta: { title: 'BalanceSheet' }
    // },

    // {
    //   path: 'trial-balance',
    //   component: () => import('@/views/inventory/TrialBalance'),
    //   name: 'TrialBalance',
    //   meta: { title: 'TrialBalance' }
    // },

    // {
    //   path: 'trial-balance',
    //   component: () => import('@/views/inventory/TrialBalanceNewUi'),
    //   name: 'TrialBalance',
    //   meta: { title: 'TrialBalance' }
    // },

    // {
    //   path: 'GeneralLedger',
    //   component: () => import('@/views/accounting/accountingForAdmin/GeneralLedgerNewUi'),
    //   name: 'GeneralLedger',
    //   meta: { title: 'GeneralLedger' }
    // },

    // {
    //   path: 'GeneralLedger',
    //   component: () => import('@/views/accounting/GeneralLedgerNewUi'),
    //   name: 'GeneralLedger',
    //   meta: { title: 'GeneralLedger' }
    // },

    // {
    //   path: 'product-ledger',
    //   component: () => import('@/views/inventory/ProductLedger'),
    //   name: 'ProductLedger',
    //   meta: { title: 'ProductLedger' }
    // },

    // {
    //   path: 'GeneralLedger/show/:id(\\d+)',
    //   component: () => import('@/views/accounting/GeneralLedger'),
    //   name: 'GeneralLedgerShow',
    //   hidden: true,
    //   meta: { title: 'GeneralLedgerShow', noCache: true }
    // },

    // {
    //   path: 'reports/income_expenses/income_expense',
    //   component: () => import('@/views/accounting/profit_loss_report'),
    //   name: 'profit_loss_report',
    //   meta: { title: 'profit_and_loss_report' }
    // },

    // {
    //   path: 'reports/cash_balance',
    //   component: () => import('@/views/accounting/cash_report'),
    //   name: 'cash_report',
    //   meta: { title: 'cash_report' }
    // },

    // {
    //   path: 'check-clear',
    //   component: () => import('@/views/accounting/CheckClear'),
    //   name: 'check-clear',
    //   meta: { title: 'CheckClearing' }
    // },

    // {
    //   path: 'cheque-clear',
    //   component: () => import('@/views/accounting/CheckClear'),
    //   name: 'cheque-clear',
    //   meta: { title: 'ChequeClearing' }
    // },

    {
      path: 'account-config',
      component: () => import('@/views/accounting/accountingForAdmin/Config'),
      name: 'account-config',
      meta: { title: 'Config' }
    }

  ]
}
export default accountingRouter
