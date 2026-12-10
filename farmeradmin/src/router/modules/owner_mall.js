/** When your routing table is too long, you can split it into small modules**/

import Layout from "@/views/layout/Layout";

const owner_mallRouter = {
  path: "/mallz",
  component: Layout,
  redirect: "/mallz",
  name: "Mals",
  meta: {
    title: "MallOwner",
    icon: "table",
    roles: ["super_admin"],
    noAdmin: false
  },
  children: [
    {
      path: "setup",
      component: () => import("@/views/mallowner/otherinmall"),
      name: "Mallsetup ",
      meta: { title: "Setup" }
    },
    {
      path: "IOTdevices",
      component: () => import("@/views/mallowner/iotdevices"),
      name: "IOTDevices",
      meta: { title: "IOT Devices" }
    },
    {
      path: "shops",
      component: () => import("@/views/mallowner/AddMerchantBymallowner"),
      name: "Shoplist",
      meta: { title: "Shops" }
    },
    {
      path: "shop/details",
      component: () => import("@/views/mallowner/detailshop"),
      name: "Shopdetail",
      hidden: "true",
      meta: { title: "Shop Detail" }
    },
    {
      path: "setup/details",
      component: () => import("@/views/mallowner/detailsetup"),
      name: "Setupdetail",
      props: true,
      hidden: "true",
      meta: { title: "Setup Detail" }
    }
  ]
};
export default owner_mallRouter;
