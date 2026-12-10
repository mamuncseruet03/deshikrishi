/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const reportRouter = {
  path: '/report',
  component: Layout,
  redirect: '/report',
  name: 'Reports',
  meta: {
    title: 'Reports',
    icon: 'table',
    roles: ['report', 'sales_admin']
  },
  children: [
    {
      path: '/report/business-reports',
      component: () => import('@/views/reports/index'), // Parent router-view
      name: 'Business Reports',
      meta: { title: 'Business' },
      redirect: '/report/business-reports',
      children: [
        {
          path: '/report/business-reports/balance-sheet-report',
          component: () => import('@/views/reports/business-report/BalanceSheetReport'),
          name: 'Balance Sheet Report',
          meta: { title: 'Balance Sheet' }
        },
        {
          path: '/report/business-reports/trial-balance-report',
          component: () => import('@/views/reports/business-report/TrialBalanceReport'),
          name: 'Trial Balance Report',
          meta: { title: 'Trial Balance' }
        },
        {
          path: '/report/business-reports/general-ledger-report',
          component: () => import('@/views/reports/business-report/GeneralLedgerReport'),
          name: 'General Ledger Report',
          meta: { title: 'General Ledger' }
        }
      ]
    },
    {
      path: '/report/banking-reports',
      component: () => import('@/views/reports/index'), // Parent router-view
      name: 'Banking Reports',
      meta: { title: 'Banking' },
      redirect: '/report/business-reports',
      children: [
        {
          path: '/report/business-reports/balance-sheet-report',
          component: () => import('@/views/reports/business-report/BalanceSheetReport'),
          name: 'Balance Sheet Report',
          meta: { title: 'Balance Sheet' }
        },
        {
          path: '/report/business-reports/general-ledger-report',
          component: () => import('@/views/reports/business-report/GeneralLedgerReport'),
          name: 'General Ledger Report',
          meta: { title: 'General Ledger' }
        }
      ]
    },
    {
      path: '/report/sales-reports',
      component: () => import('@/views/reports/index'), // Parent router-view
      name: 'Sales  Reports',
      meta: { title: 'Sales' },
      redirect: '/report/business-reports',
      children: [
        {
          path: '/report/business-reports/balance-sheet-report',
          component: () => import('@/views/reports/business-report/BalanceSheetReport'),
          name: 'Balance Sheet Report',
          meta: { title: 'Balance Sheet' }
        },
        {
          path: '/report/business-reports/general-ledger-report',
          component: () => import('@/views/reports/business-report/GeneralLedgerReport'),
          name: 'General Ledger Report',
          meta: { title: 'General Ledger' }
        }
      ]
    },
    {
      path: '/report/sales-reports',
      component: () => import('@/views/reports/index'), // Parent router-view
      name: 'Purchases Reports',
      meta: { title: 'Purchases' },
      redirect: '/report/business-reports',
      children: [
        {
          path: '/report/business-reports/balance-sheet-report',
          component: () => import('@/views/reports/business-report/BalanceSheetReport'),
          name: 'Balance Sheet Report',
          meta: { title: 'Balance Sheet' }
        },
        {
          path: '/report/business-reports/general-ledger-report',
          component: () => import('@/views/reports/business-report/GeneralLedgerReport'),
          name: 'General Ledger Report',
          meta: { title: 'General Ledger' }
        }
      ]
    }
  ]
}
export default reportRouter
