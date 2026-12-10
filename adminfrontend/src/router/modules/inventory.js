/** When your routing table is too long, you can split it into small modules**/

import Layout from "@/views/layout/Layout";

const inventoryRouter = {
  path: "/inventory",
  component: Layout,
  redirect: "/inventory",
  name: "Inventory",
  meta: {
    title: "Inventory",
    icon: "inventory",
    roles: ["shopowner"],
    noAdmin: true
  },
  children: [
    {
      path: "productcategory",
      component: () => import("@/views/inventory/ProductCatagories"), //component: () => import('@/views/inventory/Category'),
      name: "Category",
      meta: { title: "ProductCategory" }
    },
    {
      path: "product",
      component: () => import("@/views/inventory/Products"), //component: () => import('@/views/inventory/Product'),
      name: "shopProduct",
      meta: { title: "Product" }
    },
    {
      path: "product-ledger",
      component: () => import("@/views/inventory/ProductLedger"),
      name: "ProductLedger",
      meta: { title: "ProductLedger" }
    },
    {
      path: "branch",
      component: () => import("@/views/inventory/Branch"),
      name: "Branch",
      meta: { title: "Branches" }
    },
    {
      path: "warehouse",
      component: () => import("@/views/inventory/warehouses"),
      name: "Warehouse",
      meta: { title: "Warehouses" }
    },
    {
      path: "StockTransfer",
      component: () => import("@/views/inventory/Stocktransfer"),
      name: "StockTransfer",
      meta: { title: "StockTransfer" }
    }

    // {
    //   path: 'warehouse',
    //   component: () => import('@/views/inventory/Warehouse'),
    //   name: 'warehouse',
    //   meta: { title: 'Warehouse-ND' }
    // },

    // {
    //   path: 'StockTransfer',
    //   component: () => import('@/views/inventory/StockTransfer'),
    //   name: 'StockTransfer',
    //   meta: { title: 'Stock Transfer' }
    // },

    // {
    //   path: 'unit-of-measure',
    //   component: () => import('@/views/inventory/UnitOfMeasure'),
    //   name: 'UnitOfMeasure',
    //   meta: { title: 'UnitOfMeasure' }
    // },

    // {
    //   path: 'Delivery-Receive',
    //   component: () => import('@/views/inventory/deliveryReceived'),
    //   name: 'Delivery Receive',
    //   meta: { title: 'DeliveryReceived' }
    // },
  ]
};
export default inventoryRouter;
