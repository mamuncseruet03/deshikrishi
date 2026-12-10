/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const configRouter = {
  path: '/config',
  component: Layout,
  redirect: '/config',
  name: 'Config',
  meta: {
    title: 'Config',
    icon: 'table'
  },
  children: [
    {
      path: 'currency',
      component: () => import('@/views/config/currency'),
      name: 'Currency',
      meta: { title: 'Currency' }
    },
    {
      path: 'branch',
      component: () => import('@/views/config/Branch'),
      name: 'Branch',
      meta: { title: 'Branch' }
    },
    {
      path: 'warehouse',
      component: () => import('@/views/config/Warehouse'),
      name: 'wareHouse',
      meta: { title: 'Warehouse' }
    },
    {
      path: 'CashBank',
      component: () => import('@/views/config/CashBank'),
      name: 'CashBank',
      meta: { title: 'CashBank' }
    },
    {
      path: 'PaymentType',
      component: () => import('@/views/config/PaymentType'),
      name: 'PaymentType',
      meta: { title: 'PaymentType' }
    },
    {
      path: 'ShipmentType',
      component: () => import('@/views/config/ShipmentType'),
      name: 'ShipmentType',
      meta: { title: 'ShipmentType' }
    },
    {
      path: 'InvoiceType',
      component: () => import('@/views/config/InvoiceType'),
      name: 'InvoiceType',
      meta: { title: 'InvoiceType' }
    },
    {
      path: 'BillType',
      component: () => import('@/views/config/BillType'),
      name: 'BillType',
      meta: { title: 'BillType' }
    }
  ]
}
export default configRouter
