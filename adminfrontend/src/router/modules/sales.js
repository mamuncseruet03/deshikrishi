/** When your routing table is too long, you can split it into small modules**/

import Layout from "@/views/layout/Layout";

const salesRouter = {
  path: "/sales",
  component: Layout,
  redirect: "/sales",
  name: "Sales",
  meta: {
    title: "Sales",
    icon: "sales",
    roles: ["sales", "shopowner"],
    noAdmin: true
  },
  children: [
    // {
    //   path: 'all-invoices',
    //   component: () => import('@/views/shopowner/AllInvoices'),//component: () => import('@/views/sales/AllInvoice'),
    //   name: 'AllInvoice',
    //   meta: { title: 'Invoices' }
    // },

    // {
    //   path: 'invoice/summary',
    //   component: () => import('@/views/invoy_issue/invoice'),//component: () => import('@/views/sales/AllInvoice'),
    //   name: 'AllInvoice',
    //   meta: { title: 'Invoices' }
    // },

    {
      path: "invoice/summary",
      component: () => import("@/views/invoy_issue/InvoiceSummary.vue"), //component: () => import('@/views/sales/AllInvoice'),
      name: "AllInvoice",
      meta: { title: "Invoices" }
    },

    {
      path: "quotation",
      component: () => import("@/views/invoy_issue/quotationNew_r"), //component: () => import('@/views/sales/CreateInvoice'),
      name: "Quotation2",
      meta: { title: "Quotation", noAdmin: true }
    },

    {
      path: "purchase-order",
      component: () => import("@/views/purchase/PurchaseOrderNew"),
      name: "PurchaseOrder",
      meta: { title: "order_form" }
    },
    // {
    //   path: 'request',
    //   component: () => import('@/views/invoy_issue/request'),//component: () => import('@/views/sales/CreateInvoice'),
    //   name: 'CreateInvoice',
    //   meta: { title: 'Request', noAdmin:true, }
    // },

    {
      path: "delivery-slip",
      component: () => import("@/views/invoy_issue/deliverySlipNew"), //component: () => import('@/views/sales/Customer'),
      name: "Delivery-slip",
      meta: { title: "DeliverySlip" }
    },

    {
      path: "request",
      component: () => import("@/views/invoy_issue/requestNew"),
      name: "CreateInvoice",
      meta: { title: "Request", noAdmin: true }
    },

    {
      path: "overdue",
      component: () => import("@/views/invoy_issue/overdueView"),
      name: "",
      hidden: true,
      meta: { title: "", noAdmin: true }
    },

    {
      path: "billed",
      component: () => import("@/views/invoy_issue/billedView"),
      name: "",
      hidden: true,
      meta: { title: "", noAdmin: true }
    },

    // {
    //   path: 'createInvoice',
    //   component: () => import('@/views/invoy_issue/CreateInvoice'),
    //   name: 'CreateInvoice',
    //   meta: { title: 'CreateInvoice', noAdmin:true, }
    // },

    // {
    //   path: 'quotation',
    //   component: () => import('@/views/invoy_issue/quotation'),//component: () => import('@/views/sales/CreateInvoice'),
    //   name: 'CreateInvoice',
    //   meta: { title: 'Quotation', noAdmin:true, }
    // },

    {
      path: "all-invoices/:status",
      component: () => import("@/views/sales/AllInvoice"),
      name: "SalesListFilterByStatus",
      hidden: true,
      meta: { title: "SalesListFilterByStatus" }
    },
    {
      path: "DeliveredProduct",
      component: () => import("@/views/sales/DeliveredProduct"),
      name: "DeliveredProduct",
      hidden: true,
      meta: { title: "DeliveredListND" }
    },

    {
      path: "sales-list/view/:id(\\d+)",
      component: () => import("@/views/sales/SalesView"),
      name: "SalesView",
      hidden: true,
      meta: { title: "SalesView", noCache: true }
    },
    // {
    //   path: 'product',
    //   component: () => import('@/views/shopowner/Products'),//component: () => import('@/views/sales/Product'),
    //   name: 'shopProduct',
    //   meta: { title: 'Product' }
    // },

    // {
    //   path: 'customer',
    //   component: () => import('@/views/shopowner/Customer'),//component: () => import('@/views/sales/Customer'),
    //   name: 'Customer',
    //   meta: { title: 'Customer' }
    // },

    // {
    //   path: 'delivery-slip',
    //   component: () => import('@/views/invoy_issue/deliverySlip'),//component: () => import('@/views/sales/Customer'),
    //   name: 'Delivery-slip',
    //   meta: { title: 'DeliverySlip' }
    // },

    // {
    //   path: 'receipt',
    //   component: () => import('@/views/invoy_issue/receipt'),//component: () => import('@/views/sales/Customer'),
    //   name: 'Receipt',
    //   meta: { title: 'Receipt' }
    // },
    {
      path: "receipt",
      component: () => import("@/views/invoy_issue/receiptNew"), //component: () => import('@/views/sales/Customer'),
      name: "Receipt",
      meta: { title: "Receipt" }
    }

    // {
    //   path: 'salse-config',
    //   component: () => import('@/views/invoy_issue/Config'),
    //   name: 'sales-invoice-config',
    //   meta: { title: 'Config', noAdmin:true }
    // }
  ]
};
export default salesRouter;
