/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const homeRoute = {
  path: '',
  component: Layout,
  redirect: 'dashboard',
  name: 'Home',
  meta: {
    title: 'Dashboard',
    icon: 'building',
    roles: ['shopowner'],
    noAdmin:true,
  },
  children: [

    {
      path: 'dashboard',
      component: () => import('@/views/invoy_issue/InvoiceSummary.vue'),
      name: 'Dashboard',
      meta: { title: 'Home', icon: 'house-solid'}
    },

  ]
}
export default homeRoute
