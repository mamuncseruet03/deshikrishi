import Vue from "vue";
import Router from "vue-router";
import axios from "axios";
import BASEURL from "@/utils/baseUrl";
Vue.use(Router);

/* Layout */
import Layout from "@/views/layout/Layout";
//For INVOY Style MERCHANT only -Start
import invoy_merchant_profile from "./modules_invoy/merchant_profile";
import invoy_merchant_setting from "./modules_invoy/merchant_setting";
import invoy_merchant_setting_admin from "./modules_invoy/merchant_settingAdmin";

// import invoy_merchant_home from './modules_invoy/merchant_home'
// import invoy_merchant_issue from './modules_invoy/merchant_issue'
// import invoy_merchant_bank_accounts from './modules_invoy/merchant_bankaccounts'
// import invoy_merchant_setting from './modules_invoy/merchant_settings'
//For INVOY Style MERCHANT only -End

import owner_shopRouter from "./modules/owner_shop";
import owner_mallRouter from "./modules/owner_mall";
import mallownermerchantRouter from "./modules/mall_owner_shops";
import testRouter from "./modules/test";
/* Router Modules */
import purchaseRouter from "./modules/purchase";
import purchaseAdminRouter from "./modules/purchaseAdmin";
import inventoryRouter from "./modules/inventory";
import inventoryAdminRouter from "./modules/inventoryAdmin";
import merchantRouter from "./modules/marchants";
import salesRouter from "./modules/sales";
import rewardRouter from "./modules/reward";
// import bankingRouter from './modules/banking'
import accountingRouter from "./modules/accounting";
import accountingRouterAdmin from "./modules/accountingAdmin";

import homeRouteAdmin from "./modules/homeRoute_admin";
import homeRoute from "./modules/homeRoute";

// // import configRouter from './modules/config'
import userRoleRouter from "./modules/userRole";
import hrRouter from "./modules/hr";
// import reportRouter from './modules/report'
// import notificationRouter from './modules/notification'
import adminSettings from "./modules/adminSettings";
import shopOffer from "./modules/shopOffer";
import locationshopsRouter from "./modules/locationshops";
import virtualmallRouter from "./modules/virtualmall";
import shopgiftRouter from "./modules/shopgift";
import ecommerceRouter from "./modules/ecommerce";
import salesAdminRouter from "./modules/salesAdmin";

/** note: Submenu only appear when children.length>=1
 *  detail see  https://panjiachen.github.io/vue-element-admin-site/guide/essentials/router-and-nav.html
 **/

/**
* hidden: true                   if `hidden:true` will not show in the sidebar(default is false)
* alwaysShow: true               if set true, will always show the root menu, whatever its child routes length
*                                if not set alwaysShow, only more than one route under the children
*                                it will becomes nested mode, otherwise not show the root menu
* redirect: noredirect           if `redirect:noredirect` will no redirect in the breadcrumb
* name:'router-name'             the name is used by <keep-alive> (must set!!!)
* meta : {
    roles: ['admin','editor']     will control the page roles (you can set multiple roles)
    title: 'title'               the name show in submenu and breadcrumb (recommend set)
    icon: 'svg-name'             the icon show in the sidebar,
    noCache: true                if true ,the page will no be cached(default is false)
  }
**/

export const constantRouterMap = [
  {
    path: "/redirect",
    component: Layout,
    hidden: true,
    children: [
      {
        path: "/redirect/:path*",
        component: () => import("@/views/redirect/index"),
      },
    ],
  },
  {
    path: "/login",
    component: () => import("@/views/login/index"),
    hidden: true,
  },
  {
    path: "/auth-redirect",
    component: () => import("@/views/login/authredirect"),
    hidden: true,
  },
  {
    path: "/404",
    component: () => import("@/views/errorPage/404"),
    hidden: true,
  },
  {
    path: "/401",
    component: () => import("@/views/errorPage/401"),
    hidden: true,
  },
  // {
  //   path: '',
  //   component: Layout,
  //   redirect: 'dashboard',
  //   children: [
  //     {
  //       path: '/JournalEntryEdit/:id',
  //       component: () => import('@/views/accounting/JournalEntryEdit'),
  //       name: 'JournalEntryEdit',
  //       meta: { title: 'JournalEntryEdit' }
  //     }
  //   ]
  // },
  invoy_merchant_profile,
  // {
  //   path: '',
  //   component: Layout,
  //   redirect: 'dashboard',
  //   children: [
  //     {
  //       path: 'dashboard',
  //       component: () => import('@/views/dashboard/index'),
  //       name: 'Dashboard',
  //       meta: { title: 'Home', icon: 'house-solid', noCache: true }
  //     }
  //   ]
  // }

  // {
  //   path: '',
  //   component: Layout,
  //   redirect: 'dashboard',

  //   children: [
  //     {
  //       path: 'dashboard',
  //       component: () => import('@/views/invoy_issue/InvoiceSummary.vue'),
  //       name: 'Dashboard',
  //       meta: { title: 'Home', icon: 'house-solid', noCache: true }
  //     }
  //   ]
  // },

  // {
  //   path: '',
  //   component: Layout,
  //   redirect: 'dashboard',
  //   meta: {
  //     title: 'Inventory',
  //     icon: 'inventory',
  //     roles: ['shopowner'],
  //     noAdmin:true,
  //   },

  //   children: [
  //     {
  //       path: 'dashboard',
  //       component: () => import('@/views/invoy_issue/InvoiceSummary.vue'),
  //       name: 'Dashboard',
  //       meta: { title: 'Home', icon: 'house-solid'}
  //     },
  //     {
  //       path: 'dashboard',
  //       component: () => import('@/views/invoy_issue/InvoiceSummary.vue'),
  //       name: 'Dashboard',
  //       meta: { title: 'Ho', icon: 'house-solid',roles: ['admin'],}
  //     }
  //   ]
  // }
];

const router = new Router({
  base: "/",
  mode: "hash", //'history',
  scrollBehavior: () => ({ y: 0 }),
  routes: constantRouterMap,
});

router.beforeEach((to, from, next) => {
  var domain = "1010";
  var adminpath = "admin";
  var subdir = window.location.host.split(":");
  console.log("domain split:", subdir, to);
  if (subdir[1]) {
    if (subdir[1] == domain) {
      var shops = [];
      var malls = [];
      axios
        .get(BASEURL + "/api/mallitems/shop?page=1")
        .then((response) => {
          console.log("data to get route:", response.data.data.data);
          shops = ["localhost", "a"];
          malls = ["b", "127"];
          var callfor = null;
          var callroute = null;
          for (var key in shops) {
            if (shops[key] == subdir[0]) {
              callfor = "shop";
              callroute = "/shop/";
            }
          }
          for (var key in malls) {
            if (malls[key] == subdir[0]) {
              callfor = "mall";
              callroute = "/mall/";
            }
          }
          console.log("call for", callfor);
          console.log("to now", to.path);
          var toroute = "";
          if (to.path.includes(adminpath)) {
            if (callfor == "shop") {
              toroute = "shopname";
            } else if (callfor == "mall") {
              toroute = "gomall";
            }
          } else if (to.path.includes(callroute)) {
            callfor = null;
          } else {
            if (callfor == "shop") {
              toroute = "owner_shop";
            } else if (callfor == "mall") {
              toroute = "owner_mall";
            }
          }
          console.log("to now", toroute);
          if (callfor) {
            next();
          } //next({name:toroute})
          else {
            next();
          }
        })
        .catch((err) => {
          next();
        });
    } else {
      next();
    }
  } else {
    next();
  }
});

export const asyncRouterMap = [
  /*
  Only For Merchant user New
   */
  // invoy_merchant_profile,
  // invoy_merchant_home,
  // invoy_merchant_issue,
  // invoy_merchant_bank_accounts,
  // invoy_merchant_setting,

  /** When your routing table is too long, you can split it into small modules**/
  homeRoute,
  homeRouteAdmin,

  //merchantRouter,

  //wner_mallRouter,

  mallownermerchantRouter,
  locationshopsRouter,
  // virtualmallRouter,

  salesRouter,
  salesAdminRouter,

  purchaseRouter,
  purchaseAdminRouter,

  inventoryRouter,
  inventoryAdminRouter,

  //accountingRouter,
  //accountingRouterAdmin,

  ecommerceRouter,

  invoy_merchant_setting,
  //invoy_merchant_setting_admin,

  // purchaseRouter,
  // purchaseAdminRouter,

  //  purchaseRouter,
  //  purchaseAdminRouter,
  //  inventoryRouter,
  //inventoryAdminRouter,
  // bankingRouter,
  //hrRouter,

  // configRouter,
  // notificationRouter,
  // reportRouter,

  // userRoleRouter,

  // { path: '*', redirect: '/404', hidden: true }
  //owner_shopRouter,

  ecommerceRouter,
  //testRouter,

  shopgiftRouter,
  shopOffer,
  rewardRouter,
  //adminSettings
];
export default router;
