/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const shopgiftRouter = {
  path: '/shopgift',
  component: Layout,
  redirect: '/shopgift',
  name: 'shopgift',
  meta: {
    title: 'Gift',
    icon: 'table',
    roles: ['shopowner']
  },
  children: [
    {
      path: 'shopgift',
      component: () => import('@/views/gift/gift'),
      name: 'shopgift',
      meta: { title: 'Gifts' }
    },
    
  ]
}
export default shopgiftRouter
