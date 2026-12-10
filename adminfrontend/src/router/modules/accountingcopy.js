/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const accountingRouter = {
  path: '/accounting',
  component: Layout,
  redirect: '/accounting',
  name: 'Accounting',
  meta: {
    title: 'Accounting',
    icon: 'table',
    roles: ['shopowner', 'admin']
  },
  children: [
    {
      path: 'chart-of-account',
      component: () => import('@/views/accounting/ChartOfAccount'),
      name: 'chart-of-account',
      meta: { title: 'ChartOfAccount' }
    },
    {
      path: 'JournalEntry',
      component: () => import('@/views/accounting/JournalEntry'),
      name: 'JournalEntry',
      meta: { title: 'JournalEntry' }
    },
    {
      path: 'JournalList',
      component: () => import('@/views/accounting/JournalList'),
      name: 'JournalList',
      meta: { title: 'JournalList' }
    },
    {
      path: 'JournalEntryEdit/:id',
      component: () => import('@/views/accounting/JournalEntryEdit'),
      name: 'JournalEntryEdit',
      hidden: true,
      meta: { title: 'JournalEntryEdit' }
    },
    {
      path: 'BalanceSheet',
      component: () => import('@/views/accounting/BalanceSheet'),
      name: 'BalanceSheet',
      meta: { title: 'BalanceSheet' }
    },
    {
      path: 'GeneralLedger',
      component: () => import('@/views/accounting/GeneralLedger'),
      name: 'GeneralLedger',
      meta: { title: 'GeneralLedger' }
    },
    {
      path: 'GeneralLedger/show/:id(\\d+)',
      component: () => import('@/views/accounting/GeneralLedger'),
      name: 'GeneralLedgerShow',
      hidden: true,
      meta: { title: 'GeneralLedgerShow', noCache: true }
    },
    {
      path: 'check-clear',
      component: () => import('@/views/accounting/CheckClear'),
      name: 'check-clear',
      meta: { title: 'CheckClearing' }
    },
    {
      path: 'account-config',
      component: () => import('@/views/accounting/Config'),
      name: 'account-config',
      meta: { title: 'Config' }
    }
  ]
}
export default accountingRouter
