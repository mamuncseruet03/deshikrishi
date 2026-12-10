/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const salesRouter = {
  path: '/sales',
  component: Layout,
  redirect: '/sales',
  name: 'Sales',
  meta: {
    title: 'Sales',
    icon: 'table',
    roles: ['sales', 'shopowner'],
    noAdmin:true,
  },
  children: [
    {
      path: 'create-invoice',
      component: () => import('@/views/shopowner/Newinvoice'),//component: () => import('@/views/sales/CreateInvoice'),
      name: 'CreateInvoice',
      meta: { title: 'CreateInvoice', noAdmin:true, }
    },
    {
      path: 'all-invoices/:status',
      component: () => import('@/views/sales/AllInvoice'),
      name: 'SalesListFilterByStatus',
      hidden: true,
      meta: { title: 'SalesListFilterByStatus' }
    },
    {
      path: 'DeliveredProduct',
      component: () => import('@/views/sales/DeliveredProduct'),
      name: 'DeliveredProduct',
      hidden: true,
      meta: { title: 'DeliveredListND' }
    },
    {
      path: 'all-invoices',
      component: () => import('@/views/shopowner/AllInvoices'),//component: () => import('@/views/sales/AllInvoice'),
      name: 'AllInvoice',
      meta: { title: 'Invoices' }
    },
    {
      path: 'sales-list/view/:id(\\d+)',
      component: () => import('@/views/sales/SalesView'),
      name: 'SalesView',
      hidden: true,
      meta: { title: 'SalesView', noCache: true }
    },
    // {
    //   path: 'product',
    //   component: () => import('@/views/shopowner/Products'),//component: () => import('@/views/sales/Product'),
    //   name: 'shopProduct',
    //   meta: { title: 'Product' }
    // },
    
    {
      path: 'customer',
      component: () => import('@/views/shopowner/Customer'),//component: () => import('@/views/sales/Customer'),
      name: 'Customer',
      meta: { title: 'Customer' }
    },
    {
      path: 'salse-config',
      component: () => import('@/views/sales/Config'),
      name: 'sales-invoice-config',
      meta: { title: 'SalesConfigND', noAdmin:true }
    }
  ]
}
export default salesRouter
