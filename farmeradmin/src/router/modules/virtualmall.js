/** When your routing table is too long, you can split it into small modules**/

import Layout from "@/views/layout/Layout";

const virtualmallRouter = {
  path: "/virtualmall",
  component: Layout,
  redirect: "/virtualmall/list",
  name: "Mall",
  meta: {
    title: "Virtual Mall",
    icon: "table",
    roles: ["super_admin"],
    noAdmin: false
  },
  children: [
    {
      path: "list",
      component: () => import("@/views/virtualmall/ShoppingMall"),
      name: "VirtualMallList",
      meta: { title: "List" }
    },
    {
      path: "shops",
      component: () => import("@/views/virtualmall/AddMerchant"),
      name: "VirtualShoplist",
      meta: { title: "Shops" }
    }
    // {
    //   path: 'setup',
    //   component: () => import('@/views/virtualmall/otherinmall'),
    //   name: 'VirtualMallsetup ',
    //   meta: { title: 'Setup' }
    // },
    // {
    //   path: 'edit-merchant',
    //   component: () => import('@/views/merchant/EditMerchant'),
    //   name: 'editMerchant',
    //   meta: { title: 'Edit Merchant' }
    // }
  ]
};
export default virtualmallRouter;
