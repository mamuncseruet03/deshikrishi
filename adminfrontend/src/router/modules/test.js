/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const testRouter = {
  path: '/mall',
  component: Layout,
  redirect: '/mall/list',
  name: 'Mall',
  meta: {
    title: 'Shopping Mall',
    icon: 'table',
    roles: ['mallowner']
  },
  children: [
    {
      path: 'test-Mqtt',
      component: () => import('@/views/mallowner/testmqtt'),
      name: 'MQTT',
      meta: { title: 'Test Mqtt' }
    },
    // {
    //   path: 'edit-merchant',
    //   component: () => import('@/views/merchant/EditMerchant'),
    //   name: 'editMerchant',
    //   meta: { title: 'Edit Merchant' }
    // }
  ]
}
export default testRouter
