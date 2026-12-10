/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const inventoryAdminRouter = {
  path: '/inventory',
  component: Layout,
  redirect: '/inventory',
  name: 'Inventory',
  meta: {
    title: 'Inventory',
    icon: 'table',
    roles: ['admin'],
  },
  children: [
    // {
    //   path: 'branch',
    //   component: () => import('@/views/inventory/foradmin/Branch'),
    //   name: 'Branch',
    //   meta: { title: 'Branches' }
    // },
    // {
    //   path: 'warehouse',
    //   component: () => import('@/views/inventory/foradmin/warehouses'),
    //   name: 'Warehouse',
    //   meta: { title: 'Warehouses' }
    // },
    {
      path: 'product',
      component: () => import('@/views/inventory/foradmin/Products'),//component: () => import('@/views/inventory/Product'),
      name: 'shopProduct',
      meta: { title: 'Product' }
    },
    {
      path: 'product-ledger',
      component: () => import('@/views/inventory/foradmin/ProductLedger'),
      name: 'ProductLedger',
      meta: { title: 'ProductLedger' }
    },
    {
      path: 'unit-of-measure',
      component: () => import('@/views/inventory/foradmin/UnitOfMeasure'),
      name: 'UnitOfMeasure',
      meta: { title: 'UnitOfMeasure' }
    },
    // {
    //   path: 'Delivery-Receive',
    //   component: () => import('@/views/inventory/foradmin/ReceivedProduct'),
    //   name: 'Delivery Receive',
    //   meta: { title: 'DeliveryReceived' }
    // },
  ]
}
export default inventoryAdminRouter
