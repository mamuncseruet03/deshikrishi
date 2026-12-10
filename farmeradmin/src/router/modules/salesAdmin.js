/** When your routing table is too long, you can split it into small modules**/

import Layout from "@/views/layout/Layout";

const salesAdminRouter = {
  path: "/sales",
  component: Layout,
  redirect: "/sales",
  name: "Sales",
  meta: {
    title: "Sales",
    icon: "table",
    roles: ["super_admin"],
    noAdmin: true
  },
  children: [
    {
      path: "Admin/all-invoices/:status",
      component: () => import("@/views/sales/AllInvoice"),
      name: "AdminSalesListFilterByStatus",
      hidden: true,
      meta: { title: "SalesListFilterByStatus" }
    },
    {
      path: "DeliveredProduct",
      component: () => import("@/views/sales/DeliveredProduct"),
      name: "AdminDeliveredProduct",
      hidden: true,
      meta: { title: "DeliveredListND" }
    },
    {
      path: "Admin/all-invoices",
      component: () => import("@/views/admin/AllInvoices"), //component: () => import('@/views/sales/AllInvoice'),
      name: "AdminAllInvoice",
      meta: { title: "Invoices" }
    },
    {
      path: "sales-list/view/:id(\\d+)",
      component: () => import("@/views/sales/SalesView"),
      name: "AdminSalesView",
      hidden: true,
      meta: { title: "SalesView", noCache: true }
    },
    // {
    //   path: 'product',
    //   component: () => import('@/views/shopowner/Products'),//component: () => import('@/views/sales/Product'),
    //   name: 'shopProduct',
    //   meta: { title: 'Product' }
    // },

    {
      path: "Admin/customer",
      component: () => import("@/views/admin/Customer"), //component: () => import('@/views/sales/Customer'),
      name: "Customer",
      meta: { title: "Customer" }
    }
  ]
};
export default salesAdminRouter;
