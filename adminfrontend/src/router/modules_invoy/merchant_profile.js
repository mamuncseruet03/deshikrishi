/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const invoy_merchant_profile = {
  path: '/plan',
  component: Layout,
  redirect: '/plan',
  name: 'profile',
  meta: {
    title: 'Profile',
    icon: 'user',
    roles: ['shopowner', 'salse']
  },
  children: [
    // {
    //   path: 'plan',
    //   component: () => import('@/views/invoy_profile/contractPlan'),
    //   name: 'contract_plan',
    //   meta: { title: 'ContractPlan' }
    // },
    // {
    //   path: 'charge/plan',
    //   component: () => import('@/views/invoy_profile/usageHistory'),
    //   name: 'usagehistory',
    //   meta: { title: 'UsageHistory' }
    // },
    {
      path: 'charge/postal_mail',
      component: () => import('@/views/accounting/JournalList'),
      name: 'maling_history',
      meta: { title: 'mailling history' },
      hidden:true
    },
    {
      path: 'mypage',
      component: () => import('@/views/invoy_profile/account'),
      name: 'account_basic',
      meta: { title: 'Account' },      
    },
    // {
    //   path: 'mypage',
    //   //component: () => import('@/views/invoy_profile/account''),
    //   name: 'account_basic',
    //   redirect: '/mypage/',
    //   meta: { title: 'account' },
    //   children: [
    //     {
    //       path: '/',
    //       component: () => import('@/views/invoy_profile/account'),
    //       name: 'account_email',
    //       meta: { title: 'account' },
    //       hidden:true
    //     },
    //     {
    //       path: 'email',
    //       component: () => import('@/views/accounting/JournalEntryEdit'),
    //       name: 'account_email',
    //       meta: { title: 'Email' },
    //       hidden:true
    //     },
    //     {
    //       path: 'password',
    //       component: () => import('@/views/accounting/JournalEntryEdit'),
    //       name: 'account_email',
    //       meta: { title: 'Email' },
    //       hidden:true
    //     },
    //     {
    //       path: 'withdrawl',
    //       component: () => import('@/views/accounting/JournalEntryEdit'),
    //       name: 'account_email',
    //       meta: { title: 'Email' },
    //       hidden:true
    //     },
    //   ]
    // },    
    {
      path: 'mypage/notification/',
      component: () => import('@/views/invoy_profile/notification'),
      name: 'my_notification',
      meta: { title: 'Notify' }
    },
    {
      path: 'faq',
      component: () => import('@/views/invoy_profile/other'),
      name: 'faq',
      meta: { title: 'FAQ' }
    },
    {
      path: 'optionrequest',
      component: () => import('@/views/invoy_profile/other'),
      name: 'OptionRequest',
      meta: { title: 'OptionRequest', noCache: true }
    },
    {
      path: 'logout',
      component: () => import('@/views/invoy_profile/logout'),
      name: 'logout',
      meta: { title: 'Logout' }
    }    
  ]
}
export default invoy_merchant_profile