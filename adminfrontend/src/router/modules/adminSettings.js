/** When your routing table is too long, you can split it into small modules**/

import Layout from "@/views/layout/Layout";
//import {getToken} from
const adminSettingsRouter = {
  path: "/superadminset",
  component: Layout,
  redirect: "/superadminset",
  name: "adminsetting",
  meta: {
    title: "Admin Setting",
    icon: "table",
    roles: ["super_admin"]
  },
  children: [
    // {
    //   path: "product-type",
    //   component: () => import("@/views/adminsettings/ProductType"),
    //   name: "ProductType",
    //   meta: { title: "Product Type-Cancel" }
    // },
    // {
    //   path: "/deafultattributes",
    //   component: () => import("@/views/adminsettings/DefaultAttributes"),
    //   name: "deafultattributes",
    //   meta: { title: "Deafult Attributes-Cancel" }
    // },
    // {
    //   path: "/deafultfilterattributes",
    //   component: () => import("@/views/adminsettings/DefaultFilterAttributes"),
    //   name: "deafultfilterattributes",
    //   meta: { title: "Deafult Filters-Cancel" }
    // },

    {
      path: "/product-type",
      component: () => import("@/views/adminsettings/ProductType"),
      name: "ProductType",
      meta: { title: "Product Type" }
    },

    {
      path: "productcategory",
      component: () => import("@/views/inventory/Category"), //component: () => import('@/views/inventory/Category'),
      name: "Category",
      meta: { title: "ProductCategory" }
    },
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
    // {
    //   path: "/users",
    //   component: () => import("@/views/userRole/User"),
    //   name: "User",
    //   meta: { title: "User", roles: ["super_admin"] }
    // },
    {
      path: "/users",
      component: () => import("@/views/userRole/admin/User"),
      name: "User",
      meta: { title: "User", roles: ["super_admin"] }
    },
    {
      path: "/roles",
      component: () => import("@/views/userRole/admin/Role"),
      name: "Role",
      meta: { title: "Roles", roles: ["super_admin"] }
    },
    {
      path: "/merchan/access/list",
      component: () => import("@/views/userRole/admin/accesslist"),
      name: "Merchant User Access Settings",
      meta: { title: "Merchant' User Access", roles: ["super_admin"] }
    },
    {
      path: "/merchan/access/settings",
      component: () => import("@/views/userRole/admin/merchantSettings"),
      name: "Merchant Access Settings",
      meta: { title: "Merchant Access", roles: ["super_admin"] }
    },
    {
      path: "/change-password",
      component: () => import("@/views/userRole/admin/ChangePassword"),
      name: "Change Password",
      meta: { title: "Change Password", roles: ["super_admin"] }
    }
  ]
};
export default adminSettingsRouter;
