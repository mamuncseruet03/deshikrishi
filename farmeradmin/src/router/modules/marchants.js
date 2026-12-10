/** When your routing table is too long, you can split it into small modules**/

import Layout from "@/views/layout/Layout";

const merchantRouter = {
  path: "/mall",
  component: Layout,
  redirect: "/mall/list",
  name: "Mall",
  meta: {
    title: "User",
    icon: "table",
    roles: ["super_admin"]
    // roles: ['admin']
  },
  children: [
    // {
    //   path: 'list',
    //   component: () => import('@/views/merchant/ShoppingMall'),
    //   name: 'MallList',
    //   meta: { title: 'List' }
    // },
    {
      path: "Users",
      component: () => import("@/views/merchant/AddMerchant"),
      name: "Shoplist",
      meta: { title: "AdminUsers" }

      // meta: { title: 'Merchants' }
    }
    // {
    //   path: 'business-type',
    //   // component: () => import('@/views/purchase/BusinessPartnerType'),
    //   component: () => import('@/views/merchant/BusinessPartnerType'),
    //   name: 'Mallsetup ',
    //   meta: { title: 'AdminBusinessType' }
    // }

    // {
    //   path: 'edit-merchant',
    //   component: () => import('@/views/merchant/EditMerchant'),
    //   name: 'editMerchant',
    //   meta: { title: 'Edit Merchant' }
    // }
  ]
};
export default merchantRouter;
