/** When your routing table is too long, you can split it into small modules**/

import Layout from "@/views/layout/Layout";

const mallownermerchantRouter = {
  path: "/mall",
  component: Layout,
  redirect: "/mall/list",
  name: "Mall",
  meta: {
    title: "Districts",
    icon: "table",
    roles: ["super_admin"],
    noAdmin: false
  },
  children: [
    {
      path: "list",
      component: () => import("@/views/shoppingmall/ShoppingMall"),
      name: "MallList",
      meta: { title: "List" }
    },
    {
      path: "shops",
      component: () => import("@/views/shoppingmall/AddMerchant"),
      name: "Shoplist",
      meta: { title: "Farmers" }
    }
    // {
    //   path: 'edit-merchant',
    //   component: () => import('@/views/merchant/EditMerchant'),
    //   name: 'editMerchant',
    //   meta: { title: 'Edit Merchant' }
    // }
  ]
};
export default mallownermerchantRouter;
