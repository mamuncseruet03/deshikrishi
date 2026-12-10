/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const dueReportRouter = {
  path: '/due',
  component: Layout,
  redirect: '/due',
  name: 'duereport',
  meta: {
    title: 'DueReport',
    icon: 'table',
    roles: ['duereport']
  },
  children: [
    {
      path: 'duereport',
      component: () => import('@/views/duereport/DueReport'),
      name: 'DueReport',
      meta: { title: 'Due Report' }
    }
  ]
};
export default dueReportRouter
