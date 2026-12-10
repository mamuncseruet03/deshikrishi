/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const merchantRouter = {
  path: '/mall',
  component: Layout,
  redirect: '/mall/list',
  name: 'Mall',
  meta: {
    title: 'Shopping Mall',
    icon: 'table',
    roles: ['accountant']
  },
  children: [
    {
      path: 'list',
      component: () => import('@/views/merchant/ShoppingMall'),
      name: 'MallList',
      meta: { title: 'List' }
    },

    {
      path: 'shops',
      component: () => import('@/views/merchant/AddMerchant'),
      name: 'Shoplist',
      meta: { title: 'Shops' }
    },

    {
      path: 'setup',
      component: () => import('@/views/merchant/otherinmall'),
      name: 'Mallsetup ',
      meta: { title: 'Setup' }
    },
    // {
    //   path: 'edit-merchant',
    //   component: () => import('@/views/merchant/EditMerchant'),
    //   name: 'editMerchant',
    //   meta: { title: 'Edit Merchant' }
    // }
  ]
}
export default merchantRouter
