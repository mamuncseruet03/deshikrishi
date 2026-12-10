/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const rewardRouter = {
  path: '/reward',
  component: Layout,
  redirect: '/reward',
  name: 'reward',
  meta: {
    title: 'Reward',
    icon: 'table',
    roles: ['shopowner']
  },
  children: [
    {
      path: 'reward',
      component: () => import('@/views/shopowner/reward'),
      name: 'reward',
      meta: { title: 'Reward' }
    },
    {
      path: 'visiting_reward_approval',
      component: () => import('@/views/shopowner/Visitingrewardapproval'),
      name: 'VisitingRewardApproval',
      meta: { title: 'VisitingRewardApproval' }
    },
    {
      path: 'reward_settings',
      component: () => import('@/views/shopowner/Rewardconfig'),
      name: 'reward_settings',
      meta: { title: 'RewardSetting' }
    },
    
  ]
}
export default rewardRouter
