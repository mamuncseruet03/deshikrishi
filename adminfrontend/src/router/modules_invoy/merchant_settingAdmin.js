/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const invoy_merchant_setting = {
  path: '/setting/',
  component: Layout,
  redirect: '/setting/companyinfo',
  name: 'invoy_setting',
  meta: {
    title: 'Settings',
    icon: 'settings2',
    // roles: ['shopowner', 'salse']
    roles: ['admin'],
  },
  children: [
    {
      path: 'companyinfo',
      component: () => import('@/views/invoy_setting/invoySettingForAdmin/companyinfo'),
      name: 'company_info',
      meta: { title: 'company_information' }
    },
    // {
    //   path: 'suppliers',
    //   component: () => import('@/views/invoy_setting/suppliers'),
    //   name: 'settting_suppliers',
    //   meta: { title: 'suppliers' }
    // },

    {
      path: 'business-partner-type',
      component: () => import('@/views/invoy_setting/invoySettingForAdmin/BusinessPartnerType'),
      // component: () => import('@/views/purchase/BusinessPartnerType'),
      name: 'VendorType',
      meta: { title: 'BusinessPartnerType' }
    },
    
    // @/views/purchase/BusinessPartnerType

    // {
    //   path: 'business-partner-type',
    //   component: () => import('@/views/purchase/BusinessPartnerType'),
    //   name: 'VendorType',
    //   meta: { title: 'BusinessPartnerType' }
    // },


    // {
    //   path: 'supplier',
    //   component: () => import('@/views/purchase/Vendor'),
    //   name: 'Supplier',
    //   meta: { title: 'Supplier' }
    // },

    {
      path: 'business-partner',
      component: () => import('@/views/invoy_setting/invoySettingForAdmin/BusinessPartner'),
      name: 'BusinessPartner',
      meta: { title: 'BusinessPartner' }
    },
    
    // {
    //   path: 'issue',
    //   component: () => import('@/views/invoy_setting/issue'),
    //   name: 'setting_issue',
    //   meta: { title: 'issue' },
    // },
    // {
    //   path: 'payment',
    //   component: () => import('@/views/invoy_setting/payment'),
    //   name: 'setting_payment',
    //   meta: { title: 'payment' },      
    // },  
    
    {
      path: 'unit-of-measure',
      component: () => import('@/views/invoy_setting/invoySettingForAdmin/UnitOfMeasure'),
      name: 'UnitOfMeasure',
      meta: { title: 'UnitOfMeasure' }
    },

    // {
    //   path: 'extservicelink',
    //   component: () => import('@/views/invoy_setting/linkage'),
    //   name: 'setting_external_service_linkage',
    //   meta: { title: 'External Service Linkage' }
    // },
  ]
}
export default invoy_merchant_setting