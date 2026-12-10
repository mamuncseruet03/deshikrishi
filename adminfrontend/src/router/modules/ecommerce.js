/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const ecommerceRouter = {
  path: '/ecommerce',
  component: Layout,
  redirect: '',
  name: 'Ecommerce',
  meta: {
    title: 'Ecommerce',
    icon: 'ecommerce',
    roles: ['shopowner'],
    noAdmin:true,
  },
  children: [
    {
      path: 'listing',
      component: () => import('@/views/ecommerce/listing'),
      name: 'ProductList',
      meta: { title: 'ProductListing' }
    },
    {
      path: 'Order',
      component: () => import('@/views/ecommerce/listorder'),
      name: 'OrderList',
      meta: { title: 'ListOrder' }
    },
    // {
    //   path: 'setup',
    //   component: () => import('@/views/merchant/otherinmall'),
    //   name: 'Mallsetup ',
    //   meta: { title: 'Setup' }
    // },

  ]
}
export default ecommerceRouter
