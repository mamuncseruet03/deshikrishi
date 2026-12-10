/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'
//import {getToken} from 
const adminSettingsRouter = {
  path: '/superadminset',
  component: Layout,
  redirect: '/superadminset',
  name: 'adminsetting',
  meta: {
    title: 'Admin Setting',
    icon: 'table',
    roles: ['super_admin']
  },
  children: [    
    {
      path: '/ShopTypes',
      component: () => import('@/views/adminsettings/ShopType'),
      name: 'ShopTypes',
      meta: { title: 'Shop Types' }
    },
    // {
    //   path: 'product-type',
    //   component: () => import('@/views/adminsettings/ProductType'),
    //   name: 'ProductType',
    //   meta: { title: 'Product Type-Cancel' }
    // },
    // {
    //   path: '/deafultattributes',
    //   component: () => import('@/views/adminsettings/DefaultAttributes'),
    //   name: 'deafultattributes',
    //   meta: { title: 'Deafult Attributes-Cancel' }
    // },
    // {
    //   path: '/deafultfilterattributes',
    //   component: () => import('@/views/adminsettings/DefaultFilterAttributes'),
    //   name: 'deafultfilterattributes',
    //   meta: { title: 'Deafult Filters-Cancel' }
    // },
    {
      path: '/users',
      component: () => import('@/views/userRole/admin/User'),
      name: 'User',
      meta: { title: 'User' }
    },
    {
      path: '/roles',
      component: () => import('@/views/userRole/admin/Role'),
      name: 'Role',
      meta: { title: 'Roles' }
    },
    {
      path: '/merchan/access/list',
      component: () => import('@/views/userRole/admin/accesslist'),
      name: 'Merchant User Access Settings',
      meta: { title: 'Merchant\' User Access' }
    },{
      path: '/merchan/access/settings',
      component: () => import('@/views/userRole/admin/merchantSettings'),
      name: 'Merchant Access Settings',
      meta: { title: 'Merchant Access' }
    },
    {
      path: '/change-password',
      component: () => import('@/views/userRole/admin/ChangePassword'),
      name: 'Change Password',
      meta: { title: 'Change Password' }
    },    
  ]
}
export default adminSettingsRouter
