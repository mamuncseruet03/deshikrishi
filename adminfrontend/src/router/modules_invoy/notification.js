/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const notificationRouter = {
  path: '/notification',
  component: Layout,
  redirect: '/notification',
  name: 'Notification',
  meta: {
    title: 'Notification',
    icon: 'table',
    roles: ['notification']
  },
  children: [
    {
      path: 'notificationByQty',
      component: () => import('@/views/Notification/index'),
      name: 'notificationByQty',
      meta: { title: 'By Qty' }
    },
    {
      path: 'notificationByDate',
      component: () => import('@/views/Notification/byDate'),
      name: 'notificationByDate',
      meta: { title: 'By Date' }
    }
  ]
}
export default notificationRouter
