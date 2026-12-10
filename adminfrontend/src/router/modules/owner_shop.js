/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const owner_shopRouter = {
  path: '/shop',
  component: Layout,
  redirect: '/shop',
  meta: {
    title: 'ShopOwner',
    icon: 'table',
    roles: ['shopowner']
  },
  children: [
    {
      path: '/shopinvoice',
      component: () => import('@/views/shopowner/AllInvoices'),
      name: 'myinvoices',
      hidden: false,
      meta: { title: 'My Invoices' }
    },
    {
      path: '/shopnewinvoice',
      component: () => import('@/views/shopowner/Newinvoice'),
      name: 'createnewinvoice',
      hidden: false,
      meta: { title: 'Create My Invoice' }
    },
    {
      path: '/shopprodcat',
      component: () => import('@/views/shopowner/ProductCatagories'),
      name: 'myProductCatagory',
      hidden: false,
      meta: { title: 'Product Catagory-Cancel' }
    },
    {
      path: '/shopcustomer',
      component: () => import('@/views/shopowner/Customer'),
      name: 'myCustomer',
      hidden: false,
      meta: { title: 'My Customers' }
    },
    {
      path: '/shopprod',
      component: () => import('@/views/shopowner/Products'),
      name: 'myProduct',
      hidden: false,
      meta: { title: 'My Products' }
    },
  ]
}
export default owner_shopRouter
