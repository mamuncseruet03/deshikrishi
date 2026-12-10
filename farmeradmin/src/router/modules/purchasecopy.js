/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const purchaseRouter = {
  path: '/purchase',
  component: Layout,
  redirect: '/purchase',
  name: 'Purchase',
  meta: {
    title: 'Purchase',
    icon: 'table',
    roles: ['shopowner'],
    noAdmin:true,
  },
  children: [
    {
      path: 'new-purchase',
      component: () => import('@/views/purchase/NewPurchase'),
      name: 'PurchaseNew',
      meta: { title: 'NewPurchase' }
    },
    {
      path: 'Purchase-List',
      component: () => import('@/views/purchase/PurchaseList'),
      name: 'PurchaseList',
      meta: { title: 'PurchaseList' }
    },
    // {
    //   path: 'Receive',
    //   component: () => import('@/views/purchase/Receive-New'),
    //   name: 'Receive',
    //   props: true,
    //   meta: { title: 'Receive-New' }
    // },
    {
      path: 'Purchase-List/view/:id(\\d+)',
      component: () => import('@/views/purchase/PurchaseView'),
      name: 'PurchaseView',
      hidden: true,
      meta: { title: 'PurchaseView', noCache: true }
    },
    // {
    //   path: 'Received-Products',
    //   component: () => import('@/views/purchase/ReceivedProduct'),
    //   name: 'Received Products',
    //   meta: { title: 'Received Products' }
    // },
    {
      path: 'supplier-type',
      component: () => import('@/views/purchase/VendorType'),
      name: 'VendorType',
      meta: { title: 'SupplierType' }
    },
    {
      path: 'supplier',
      component: () => import('@/views/purchase/Vendor'),
      name: 'Supplier',
      meta: { title: 'Supplier' }
    },
    {
      path: 'purchase-config',
      component: () => import('@/views/purchase/Config'),
      name: 'purchase-config',
      meta: { title: 'PurchaseConfigND' }
    }
  ]
}
export default purchaseRouter
