/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const bankingRouter = {
  path: '/banking',
  component: Layout,
  redirect: '/banking',
  name: 'Banking',
  meta: {
    title: 'Banking',
    icon: 'table',
    roles: ['accountant']
  },
  children: [
    {
      path: 'bank-accounts',
      component: () => import('@/views/banking/BankAccounts'),
      name: 'bankAccounts',
      meta: { title: 'Bank Accounts' }
    },
    {
      path: 'spend-money',
      component: () => import('@/views/banking/SpendMoney'),
      name: 'spendMoney',
      meta: { title: 'Spend Money' }
    },
    {
      path: 'receive-money',
      component: () => import('@/views/banking/ReceiveMoney'),
      name: 'receiveMoney',
      meta: { title: 'Receive Money' }
    },
    {
      path: 'transfer-funds',
      component: () => import('@/views/banking/TransferFund'),
      name: 'transferFunds',
      meta: { title: 'Fund Transfer' }
    },
    {
      path: 'bank-reconciliation',
      component: () => import('@/views/banking/BankReconciliation'),
      name: 'BankReconciliation',
      meta: { title: 'Bank Reconciliation' }
    },
    {
      path: 'transactions',
      component: () => import('@/views/banking/Transactions'),
      name: 'transactions',
      meta: { title: 'Transactions' }
    },
    {
      path: 'banking-config',
      component: () => import('@/views/banking/Config'),
      name: 'banking-config',
      meta: { title: 'Config' }
    }
  ]
}
export default bankingRouter
