/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const mallownermerchantRouter = {
  path: '/mall',
  component: Layout,
  redirect: '/mall/list',
  name: 'Mall',
  meta: {
    title: 'Shopping Mall',
    icon: 'table',
    roles: ['mallowner'],
    noAdmin:true,
  },
  children: [
    {
      path: 'shops',
      component: () => import('@/views/mallowner/AddMerchantBymallowner'),
      name: 'Shoplist',
      meta: { title: 'Shops' }
    },
    // {
    //   path: 'edit-merchant',
    //   component: () => import('@/views/merchant/EditMerchant'),
    //   name: 'editMerchant',
    //   meta: { title: 'Edit Merchant' }
    // }
  ]
}
export default mallownermerchantRouter
