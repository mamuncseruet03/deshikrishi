/** When your routing table is too long, you can split it into small modules**/

import Layout from "@/views/layout/Layout";

const locationshopsRouter = {
  path: "/location",
  component: Layout,
  redirect: "/location/list",
  name: "Mall",
  meta: {
    title: "Location Shops",
    icon: "table",
    roles: ["super_admin"],
    noAdmin: false
  },
  children: [
    {
      path: "list",
      component: () => import("@/views/locationmall/ShoppingMall"),
      name: "LocationList",
      meta: { title: "List" }
    },
    {
      path: "shops",
      component: () => import("@/views/locationmall/AddMerchant"),
      name: "LocationShoplist",
      meta: { title: "Shops" }
    }
    // {
    //   path: 'setup',
    //   component: () => import('@/views/locationmall/otherinmall'),
    //   name: 'LocationMallsetup ',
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
export default locationshopsRouter;
