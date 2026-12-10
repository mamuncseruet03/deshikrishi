/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const purchaseRouter = {
  path: '/shopoffer',
  component: Layout,
  redirect: '/shopoffer',
  name: 'shopoffer',
  meta: {
    title: 'Shopoffer',
    icon: 'table',
    roles: ['shopowner']
  },
  children: [
    {
      path: 'shopoffer',
      component: () => import('@/views/shopoffer/ShopOffer'),
      name: 'Shopoffer',
      meta: { title: 'Shopoffer' }
    },
    
  ]
}
export default purchaseRouter
