/** When your routing table is too long, you can split it into small modules**/

import Layout from "@/views/layout/Layout";
//import {getToken} from
const userRoleRouter = {
  path: "/user",
  component: Layout,
  redirect: "/user",
  name: "setting",
  meta: {
    title: "Setting",
    icon: "table",
    roles: ["super_admin"],
    noAdmin: false
  },
  children: [
    {
      path: "/ShopTypes",
      component: () => import("@/views/adminsettings/ShopType"),
      name: "ShopTypes",
      meta: { title: "Shop Types", roles: ["super_admin"] }
    },
    {
      path: "/ProductAttributes",
      component: () => import("@/views/shopowner/Productattributes"),
      name: "ProductAttributes",
      roles: ["shopowner"],
      meta: { title: "ProductAttributes", roles: ["super_admin"] }
    },
    {
      path: "/ProductFilterAttributes",
      component: () => import("@/views/shopowner/Productfilterattributes"),
      name: "ProductFilterAttributes",
      roles: ["shopowner"],
      meta: { title: "ProductFilterAttributes", roles: ["super_admin"] }
    },
    {
      path: "/company",
      component: () => import("@/views/userRole/Company"),
      name: "Company",
      meta: { title: "Company", roles: ["super_admin"] }
    },
    {
      path: "/users",
      component: () => import("@/views/userRole/User"),
      name: "User",
      meta: { title: "User", roles: ["super_admin"] }
    }
    // {
    //   path: '/roles',
    //   component: () => import('@/views/userRole/Role'),
    //   name: 'Role',
    //   meta: { title: 'Roles' }
    // },
    // {
    //   path: '/change-password',
    //   component: () => import('@/views/userRole/ChangePassword'),
    //   name: 'Change Password',
    //   meta: { title: 'ChangePassword', roles: ['super_admin']}
    // },
  ]
};
export default userRoleRouter;
