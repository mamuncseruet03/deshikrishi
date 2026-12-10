<template>
  <div class="app-container">
    <h1 class="contents-header__title">{{ $t("salesInvoice.title") }}</h1>
    <p class="contents-header__tag">{{ $t("salesInvoice.tag") }}</p>

    <div class="desktopView">
      <div class="balance-management-dashboard__summary">
        <div class="balance-summary">
          <div
            class="balance-summary__header background_color_button balance-summary-header"
          >
            <div class="balance-summary-header__label">
              <font style="vertical-align: inherit">
                <font style="vertical-align: inherit">{{
                  $t("salesInvoice.totalIncome")
                }}</font>
              </font>
            </div>
            <div class="balance-summary-header__amount">
              <font style="vertical-align: inherit">
                <font style="vertical-align: inherit">
                  {{ totalIncome_formattedNumber | money }}
                </font>
              </font>
            </div>
          </div>
          <div class="balance-summary__list balance-summary-list">
            <br />
            <div class="chart__legend">
              <svg
                width="9"
                height="9"
                viewBox="0 0 9 9"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="chart__legend-icon"
              >
                <rect width="9" height="9" rx="4.5" fill="#00B12C"></rect>
              </svg>
              <font style="vertical-align: inherit">
                <font style="vertical-align: inherit">
                  {{ $t("salesInvoice.paid") }}
                </font>
              </font>
            </div>
            <div class="chart-value">
              <font style="vertical-align: inherit">
                <font style="vertical-align: inherit">
                  {{ paid_formattedNumber | money }}
                </font>
              </font>
            </div>
            <div class="chart__legend">
              <svg
                width="9"
                height="9"
                viewBox="0 0 9 9"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="chart__legend-icon"
              >
                <rect width="9" height="9" rx="4.5" fill="#fbad2d"></rect>
              </svg>
              <font style="vertical-align: inherit">
                <font style="vertical-align: inherit">
                  {{ $t("salesInvoice.billed") }}
                </font>
              </font>
            </div>
            <div class="chart-value">
              <font style="vertical-align: inherit">
                <font style="vertical-align: inherit">
                  {{ billed_formattedNumber | money }}
                </font>
              </font>
            </div>
            <div class="chart__legend">
              <svg
                width="9"
                height="9"
                viewBox="0 0 9 9"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="chart__legend-icon"
              >
                <rect width="9" height="9" rx="4.5" fill="#bdbdbd"></rect>
              </svg>
              <font style="vertical-align: inherit">
                <font style="vertical-align: inherit">
                  {{ $t("salesInvoice.overdue") }}
                </font>
              </font>
            </div>
            <div class="chart-value">
              <font style="vertical-align: inherit">
                <font style="vertical-align: inherit">
                  {{ overdue_formattedNumber | money }}
                </font>
              </font>
            </div>
          </div>
        </div>
      </div>

      <div class="balance-management-dashboard__chart" style="margin-top: 20px">
        <div class="chart balance-management-dashboard__balance-chart">
          <div class="chart__header">
            <div>
              <div class="chart__description">
                <font style="vertical-align: inherit">
                  <font style="vertical-align: inherit; color: black">
                    {{ $t("salesInvoice.graphTitle") }}
                  </font>
                </font>
              </div>
              <ul class="chart-legends">
                <li>
                  <svg
                    width="9"
                    height="9"
                    viewBox="0 0 9 9"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="chart__legend-icon"
                  >
                    <rect width="9" height="9" rx="4.5" fill="#00b12c"></rect>
                  </svg>
                  <font style="vertical-align: inherit">
                    <font style="vertical-align: inherit">
                      {{ $t("salesInvoice.paid") }}
                    </font>
                  </font>
                </li>
                <li>
                  <svg
                    width="9"
                    height="9"
                    viewBox="0 0 9 9"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="chart__legend-icon"
                  >
                    <rect width="9" height="9" rx="4.5" fill="#fbad2d"></rect>
                  </svg>
                  <font style="vertical-align: inherit">
                    <font style="vertical-align: inherit">
                      {{ $t("salesInvoice.billed") }}
                    </font>
                  </font>
                </li>
                <li>
                  <svg
                    width="9"
                    height="9"
                    viewBox="0 0 9 9"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="chart__legend-icon"
                  >
                    <rect width="9" height="9" rx="4.5" fill="#bdbdbd"></rect>
                  </svg>
                  <font style="vertical-align: inherit">
                    <font style="vertical-align: inherit">
                      {{ $t("salesInvoice.overdue") }}
                    </font>
                  </font>
                </li>
              </ul>
            </div>
            <div class="chart__actions">
              <div class="button-group segmented-control">
                <el-button
                  type="button"
                  @click="
                    datetype = 'issue';
                    init();
                  "
                  v-model="datetype"
                  class="button segmented-control__select button--color-default button--variant-outlined button--size-md segmented-control__select--selected"
                >
                  <font style="vertical-align: inherit">
                    <font style="vertical-align: inherit">
                      {{ $t("salesInvoice.issueDate") }}
                    </font>
                  </font>
                </el-button>
                <el-button
                  type="button"
                  @click="
                    datetype = 'due';
                    init();
                  "
                  v-model="datetype"
                  class="button segmented-control__select button--color-default button--variant-outlined button--size-md"
                >
                  <font style="vertical-align: inherit">
                    <font style="vertical-align: inherit">
                      {{ $t("salesInvoice.dueDate") }}
                    </font>
                  </font>
                </el-button>
              </div>
              <span class="select-box"
                ><select
                  v-model="duration"
                  class="select-box__pulldown"
                  @change="init()"
                >
                  <option value="month">
                    <font style="vertical-align: inherit">
                      <font style="vertical-align: inherit">{{
                        $t("salesInvoice.duration1")
                      }}</font>
                    </font>
                  </option>
                  <option value="last">
                    <font style="vertical-align: inherit">
                      <font style="vertical-align: inherit">{{
                        $t("salesInvoice.duration2")
                      }}</font>
                    </font>
                  </option>
                  <option value="2023">
                    <font style="vertical-align: inherit">
                      <font style="vertical-align: inherit">
                        {{ $t("salesInvoice.duration3") }}
                      </font>
                    </font>
                  </option>
                </select></span
              >
            </div>
          </div>
          <div>
            <div
              :class="className"
              :id="id"
              :style="{ height: height, width: width }"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid--container grid--spacing-2">
      <!-- overdue -->
      <div class="grid grid--item grid--xs-12 grid--md-6" style="width: 100%">
        <div class="summary-block backgroundHober">
          <div class="summary-block__head">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style="
                display: inline-flex;
                fill: rgb(104, 104, 104);
                width: 20px;
                height: 20px;
                vertical-align: bottom;
              "
            >
              <path
                d="M16 13H13C12.45 13 12 13.45 12 14V17C12 17.55 12.45 18 13 18H16C16.55 18 17 17.55 17 17V14C17 13.45 16.55 13 16 13ZM16 3V4H8V3C8 2.45 7.55 2 7 2C6.45 2 6 2.45 6 3V4H5C3.89 4 3.01 4.9 3.01 6L3 20C3 21.1 3.89 22 5 22H19C20.1 22 21 21.1 21 20V6C21 4.9 20.1 4 19 4H18V3C18 2.45 17.55 2 17 2C16.45 2 16 2.45 16 3ZM18 20H6C5.45 20 5 19.55 5 19V9H19V19C19 19.55 18.55 20 18 20Z"
              ></path>
            </svg>
            <span class="summary-block__title">
              <font style="vertical-align: inherit">
                <font style="vertical-align: inherit">{{
                  $t("salesInvoice.overdue")
                }}</font>
              </font>
            </span>
            <!-- <a href="/invoice/list?status=2&amp;date_field=due_date&amp;date_end=2023-05-06"
              class="summary-block__link stretched-link">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">{{ $t('salesInvoice.seeMore') }}</font>
              </font><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
                style="display: inline-flex; fill: currentcolor; width: 20px; height: 20px; vertical-align: bottom;">
                <path
                  d="M11.71 15.29L14.3 12.7C14.69 12.31 14.69 11.68 14.3 11.29L11.71 8.69997C11.08 8.07997 10 8.51997 10 9.40997V14.58C10 15.48 11.08 15.92 11.71 15.29Z">
                </path>
              </svg>
            </a> -->

            <!-- href="/invoice/list/?status=2#/sales/purchase-order" -->

            <router-link
              to="/sales/overdue"
              class="summary-block__link stretched-link"
            >
              <font style="vertical-align: inherit">
                <font style="vertical-align: inherit">{{
                  $t("salesInvoice.seeMore")
                }}</font> </font
              ><svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style="
                  display: inline-flex;
                  fill: currentcolor;
                  width: 20px;
                  height: 20px;
                  vertical-align: bottom;
                "
              >
                <path
                  d="M11.71 15.29L14.3 12.7C14.69 12.31 14.69 11.68 14.3 11.29L11.71 8.69997C11.08 8.07997 10 8.51997 10 9.40997V14.58C10 15.48 11.08 15.92 11.71 15.29Z"
                ></path>
              </svg>
            </router-link>
          </div>
          <span class="summary-block__count summary-block__count--attention">
            <font style="vertical-align: inherit">
              <font style="vertical-align: inherit">
                {{ total.overdue_quantity }}
              </font> </font
            ><span class="summary-block__count-unit">
              <font style="vertical-align: inherit">
                <font style="vertical-align: inherit">{{
                  $t("salesInvoice.items")
                }}</font>
              </font>
              <span style="margin-left: 20px" class="summary-block__amount">{{
                overdue_formattedNumber | money
              }}</span>
            </span>
          </span>
        </div>
      </div>

      <!-- billed -->
      <div class="grid grid--item grid--xs-12 grid--md-6" style="width: 100%">
        <div class="summary-block backgroundHober">
          <div class="summary-block__head">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style="
                display: inline-flex;
                fill: rgb(104, 104, 104);
                width: 20px;
                height: 20px;
                vertical-align: bottom;
              "
            >
              <path
                d="M8.1 17C7.7 17 7.3 16.7 7.3 16.2C7.3 15.7 7.7 15.4 8.1 15.4C8.8 15.4 9.5 15.4 10.2 15.4C10.3 14.8 10.6 14.2 10.8 13.7C9.9 13.7 9 13.7 8.1 13.7C7.7 13.7 7.3 13.4 7.3 12.9C7.3 12.5 7.7 12.1 8.1 12.1C9.5 12.1 10.7 12.1 12 12.1C13.3 10.8 15 10 17 10C18.1 10 19.1 10.3 20 10.7C20 8.5 20 6.3 20 4C20 2.9 19.1 2 18 2C13.9 2 10 2 6 2C4.9 2 4 2.9 4 4C4 9.4 4 14.6 4 20C4 21.1 4.9 22 6 22C8.1 22 10.1 22 12.1 22C10.8 20.7 10 19 10 17C9.4 17 8.7 17 8.1 17ZM8.1 7.1C10.8 7.1 13.1 7.1 15.8 7.1C16.2 7.1 16.6 7.4 16.6 7.9C16.6 8.4 16.2 8.7 15.8 8.7C13.1 8.7 10.9 8.7 8.1 8.7C7.7 8.7 7.3 8.4 7.3 7.9C7.3 7.4 7.6 7.1 8.1 7.1Z"
              ></path>
              <path
                d="M20 13C19.2 12.4 18.1 12 17 12C16.7 12 16.4 12 16.1 12.1C15.5 12.2 15 12.4 14.5 12.7C13.4 13.3 12.6 14.3 12.2 15.5C12 16 11.9 16.5 11.9 17.1C11.9 19.9 14.1 22.1 16.9 22.1C17.8 22.1 18.7 21.8 19.4 21.4C21 20.4 22 18.8 22 17C22 15.4 21.2 13.9 20 13ZM20.1 15.8L16.6 19.3C16.5 19.4 16.3 19.5 16.1 19.5C15.9 19.5 15.8 19.4 15.6 19.3L14 17.6C13.7 17.3 13.7 16.9 14 16.7C14.1 16.6 14.3 16.5 14.5 16.5C14.5 16.5 14.5 16.5 14.6 16.5C14.7 16.5 14.9 16.6 15 16.7L15.3 17L16.2 17.9L19.2 14.9C19.3 14.8 19.5 14.7 19.7 14.7C19.8 14.7 20 14.8 20.1 14.8H20.2C20.3 15.1 20.3 15.5 20.1 15.8Z"
              ></path>
            </svg>
            <span class="summary-block__title">
              <font style="vertical-align: inherit">
                <font style="vertical-align: inherit">{{
                  $t("salesInvoice.billed")
                }}</font>
              </font>
            </span>
            <!-- <a href="/invoice/list/?status=2" class="summary-block__link stretched-link">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">{{ $t('salesInvoice.seeMore') }}</font>
              </font><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
                style="display: inline-flex; fill: currentcolor; width: 20px; height: 20px; vertical-align: bottom;">
                <path
                  d="M11.71 15.29L14.3 12.7C14.69 12.31 14.69 11.68 14.3 11.29L11.71 8.69997C11.08 8.07997 10 8.51997 10 9.40997V14.58C10 15.48 11.08 15.92 11.71 15.29Z">
                </path>
              </svg>
            </a> -->
            <router-link
              to="/sales/billed"
              class="summary-block__link stretched-link"
            >
              <font style="vertical-align: inherit">
                <font style="vertical-align: inherit">{{
                  $t("salesInvoice.seeMore")
                }}</font> </font
              ><svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style="
                  display: inline-flex;
                  fill: currentcolor;
                  width: 20px;
                  height: 20px;
                  vertical-align: bottom;
                "
              >
                <path
                  d="M11.71 15.29L14.3 12.7C14.69 12.31 14.69 11.68 14.3 11.29L11.71 8.69997C11.08 8.07997 10 8.51997 10 9.40997V14.58C10 15.48 11.08 15.92 11.71 15.29Z"
                ></path>
              </svg>
            </router-link>
          </div>
          <span class="summary-block__count summary-block__count--default">
            <font style="vertical-align: inherit">
              <font style="vertical-align: inherit">
                {{ total.billed_quantity }}
              </font> </font
            ><span class="summary-block__count-unit">
              <font style="vertical-align: inherit">
                <font style="vertical-align: inherit">{{
                  $t("salesInvoice.items")
                }}</font>
              </font>
              <span style="margin-left: 20px" class="summary-block__amount"
                >{{ billed_formattedNumber | money }}
              </span>
            </span>
          </span>
        </div>
      </div>
    </div>

    <!-- Copyright Section -->
    <div class="row" style="margin-top: 15px">
      <div class="col-md-9 col-lg-12 col-xl-12 stretch-card grid-margin">
        <div class="card wrapper-dashboard-home">
          <div class="card-body" style="height: 100px">
            <h6 class="font-weight-normal mb-3" style="padding-top: 18px">
              {{ $t("Copyright") }} ©
              <span class="button_tex_color">{{
                $t("Antares_corporation_LTD")
              }}</span
              >. 2023 <i class="mdi mdi-chart-line mdi-24px float-right"></i>
            </h6>
            <h2 class="mb-5"></h2>
            <h6 class="card-text"></h6>
          </div>
        </div>
      </div>
    </div>

    <!-- <pagination :data="list" :limit="10" style="float:right;margin-top: 15px;" @pagination-change-page="getCustomers" /> -->
    <!-- <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="160px"
        style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id" />
        </el-form-item>
        <el-form-item :label="$t('Merchant')" prop="merchant_id" hidden>
          <el-input v-model="temp.merchant_id" />
        </el-form-item>
        
        <el-form-item v-if="mobilesearched" :label="$t('Customer Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Customer Name" />
        </el-form-item>
        <el-form-item v-if="mobilesearched" :label="$t('Address')" prop="address">
          <el-input v-model="temp.address" placeholder="Address" />
        </el-form-item>
        <el-form-item v-if="mobilesearched" :label="$t('City')" prop="city">
          <el-input v-model="temp.city" placeholder="City" />
        </el-form-item>
        <el-form-item v-if="mobilesearched" :label="$t('State')" prop="State">
          <el-input v-model="temp.state" placeholder="State" />
        </el-form-item>
        <el-form-item v-if="mobilesearched" :label="$t('ZipCode')" prop="ZipCode">
          <el-input v-model="temp.zipcode" placeholder="ZipCode" />
        </el-form-item>
        <el-form-item :label="$t('Phone')" prop="phone">
          <el-input :disabled="mobilesearched" v-model="temp.phone" placeholder="Phone" />
        </el-form-item>
        
        <el-form-item v-if="mobilesearched" :label="$t('Email')" prop="email">
          <el-input v-model="temp.email" placeholder="Email" />
        </el-form-item>
        <el-form-item v-if="mobilesearched" :label="$t('Contact Person')" prop="ContactPerson">
          <el-input v-model="temp.contact_person" placeholder="Contact Person" />
        </el-form-item>
        <el-form-item v-if="mobilesearched" :label="$t('Discount Amount')" prop="discountAmount">
          <el-input v-model="temp.discountAmount" type="number" placeholder="Discount Amount" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button v-if="dialogStatus === 'create' && !mobilesearched" type="primary" @click="search_mobile()">{{
          $t('table.Next') }}</el-button>
        <el-button v-if="mobilesearched" type="primary"
          @click="dialogStatus === 'create' ? createData() : updateData()">{{
            $t('table.confirm') }}</el-button>
      </div>
    </el-dialog> -->
  </div>
</template>

<script>
import echarts from "echarts";
import resize from "./mixins/resize";
import { mapGetters } from "vuex";
// import { dueSales, getAllSales, receivePayment, getWarehouseByBranch, deliverProducts, getFilterByBranch, getFilterBy, ChangeAction, searchSalesByDateDue } from '@/api/sales'

import {
  getShopCustomers,
  dueSales,
  billedSales,
  getCustomers,
  getMerchants,
  fetchPv,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "@/api/sales";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, money } from "@/utils";
import pagination from "laravel-vue-pagination";
import { getToken } from "@/utils/auth";
import { postJson } from "@/api/general";
// import { billedSales } from '../../api/sales'

export default {
  mixins: [resize],
  props: {
    className: {
      type: String,
      default: "chart",
    },
    id: {
      type: String,
      default: "chart",
    },
    width: {
      type: String,
      default: "100%",
    },
    height: {
      type: String,
      default: "600px",
    },
  },

  name: "Customer",
  components: { pagination },

  directives: { waves },
  filters: {
    statusFilter(status) {
      const statusMap = {
        published: "success",
        draft: "info",
        deleted: "danger",
      };
      return statusMap[status];
    },
    money,
  },
  data() {
    return {
      duration: "month",
      datetype: "issue",
      chart: null,
      options: [
        {
          value: "salesInvoice.duration1",
          label: "salesInvoice.duration1",
        },
        {
          value: "salesInvoice.duration2",
          label: "salesInvoice.duration2",
        },
        {
          value: "salesInvoice.duration3",
          label: "salesInvoice.duration3",
        },
      ],
      value: "",

      mobilesearched: false,
      tableKey: 0,
      search: "",
      list: {},
      merchants: [],
      total: 0,
      listLoading: true,
      listQuery: {
        page: 1,
        limit: 20,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: "+id",
      },
      urls: {
        customerbyphone: "/get/customer/phone",
        customertomerchant: "/set/customer/merchant",
      },
      importanceOptions: [1, 2, 3],
      sortOptions: [
        { label: "ID Ascending", key: "+id" },
        { label: "ID Descending", key: "-id" },
      ],
      statusOptions: ["published", "draft", "deleted"],
      showReviewer: false,
      temp: {
        id: undefined,
        discountAmount: 0,
      },
      customer_query: {
        token: getToken(),
        search: "",
        page: null,
      },
      merchant: {
        id: null,
        name: null,
      },
      dialogFormVisible: false,
      dialogStatus: "",
      textMap: {
        update: "Edit Customer",
        create: "Create Customer",
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        timestamp: [
          {
            type: "date",
            required: true,
            message: "timestamp is required",
            trigger: "change",
          },
        ],
        name: [
          { required: true, message: "Name is required", trigger: "blur" },
        ],
        address: [
          { required: true, message: "Address is required", trigger: "blur" },
        ],
        //merchant_id: [{ required: true, message: 'Type is required', trigger: 'blur' }]
      },
      downloadLoading: false,
      xaxis: [],
      yaxis_b: [],
      yaxis_p: [],
      yaxis_d: [],
      total: {},

      paid: [],
      billed: [],
      overdue: [],
      totalIncome: [],
    };
  },

  mounted() {
    this.init();
    // this.getSales()
    // this.getbilledSales()
  },
  beforeDestroy() {
    if (!this.chart) {
      return;
    }
    this.chart.dispose();
    this.chart = null;
  },

  computed: {
    ...mapGetters(["language", "name", "avatar", "device"]),
    language() {
      console.log("lang changed");
    },
    totalIncome_formattedNumber() {
      return this.totalIncome;
    },

    billed_formattedNumber() {
      return this.billed;
    },

    paid_formattedNumber() {
      return this.paid;
    },
    overdue_formattedNumber() {
      return this.overdue;
    },
    // filterCustomers: function() {
    //   return this.list.data.filter((item) => {
    //     return item.name.toLowerCase().match(this.search.toLowerCase())
    //   })
    // }
  },
  created() {
    this.$store.watch(
      (state) => {
        return this.$store.getters.language;
      },
      (newValue, oldValue) => {
        //something changed do something
        this.reinitchart(newValue);
      }
    );
    this.getCustomers();
    //this.getMerchants()
  },
  methods: {
    getSales(page) {
      if (typeof page === "undefined") {
        page = 1;
      }

      // this.$http.get('/categories?page=' + page)
      //   .then(response => {
      //     return response.json();
      //   }).then(data => {
      //   this.laravelData = data;
      // })
      this.listLoading = true;
      dueSales(page).then((response) => {
        console.log("DueSales-------->", response.data);
        this.list = response.data.data.sales;
        this.statistic = response.data.data.total;
        this.branches = response.data.data.branches;
        // this.links = response.data.links
        // this.meta = response.data.meta
        setTimeout(() => {
          this.listLoading = false;
        }, 1.5 * 1000);
      });
    },

    getbilledSales(page) {
      if (typeof page === "undefined") {
        page = 1;
      }
      this.listLoading = true;
      billedSales(page).then((response) => {
        console.log("billedSales-------->", response.data);
        this.list = response.data.data.sales;
        this.statistic = response.data.data.total;
        this.branches = response.data.data.branches;
        // this.links = response.data.links
        // this.meta = response.data.meta
        setTimeout(() => {
          this.listLoading = false;
        }, 1.5 * 1000);
      });
    },

    testFunction() {
      console.log("Function ok");
    },
    reinitchart(newValue) {
      this.chart.dispose();
      this.chart = null;
      this.initChart();
    },
    init() {
      var a = parseInt(this.duration);
      a > 1900 ? 1 : (a = this.duration);
      var data = { datetype: this.datetype, duration: a };
      postJson("invoice/summery", data).then((res) => {
        console.log("Total========>", res.data);
        this.paid = res.data.data.total.paid;
        this.billed = res.data.data.total.billed;
        this.overdue = res.data.data.total.overdue;
        this.totalIncome = res.data.data.total.total_income;

        console.log(res.data.data);
        this.total = res.data.data.total;
        this.xaxis = res.data.data.xaxis;
        this.yaxis_b = res.data.data.yaxis.billed;
        this.yaxis_p = res.data.data.yaxis.paid;
        this.yaxis_d = res.data.data.yaxis.overdue;
        this.initChart();
      });
    },
    chart_head_data() {
      //console.log(this.$t('paid'))
      return [
        this.$t("salesInvoice.paid"),
        this.$t("salesInvoice.billed"),
        this.$t("salesInvoice.overdue"),
      ];
      //return [this.$i18n.t('Paid'), this.$i18n.t('Billed'), this.$i18n.t('Overdue')]
    },
    getxaxis() {
      var result = [];
      for (var k in this.xaxis) {
        result[k] = this.$t(this.xaxis[k]);
      }
      return result;
    },
    initChart() {
      this.chart = echarts.init(document.getElementById(this.id));
      const xData = (function () {
        const data = []; //this.xaxis//[]
        // for (let i = 1; i < 13; i++) {
        //   data.push(i + '月')
        // }
        return data;
      })();
      this.chart.setOption({
        // backgroundColor: '#344b58',
        backgroundColor: "#f5f5f7",
        title: {
          // text: 'statistics',
          x: "20",
          top: "20",
          textStyle: {
            color: "#fff",
            fontSize: "22",
          },
          subtextStyle: {
            color: "#90979c",
            fontSize: "16",
          },
        },
        tooltip: {
          show: true,
          trigger: "axis",
          axisPointer: {
            textStyle: {
              color: "#fff",
            },
          },
        },
        grid: {
          left: "19%",
          right: "1%",
          borderWidth: 0,
          top: 150,
          bottom: 95,
          textStyle: {
            color: "#fff",
          },
        },
        legend: {
          x: "5%",
          top: "10%",
          textStyle: {
            color: "#90979c",
          },

          data: this.chart_head_data(), //['Paid', 'Billed', 'Overdue']
        },
        calculable: true,
        xAxis: [
          {
            type: "category",
            axisLine: {
              lineStyle: {
                color: "#90979c",
              },
            },
            splitLine: {
              show: false,
            },
            axisTick: {
              show: false,
            },
            splitArea: {
              show: false,
            },
            axisLabel: {
              interval: 0,
            },
            data: this.getxaxis(), //xData
          },
        ],
        yAxis: [
          {
            type: "value",
            splitLine: {
              show: false,
            },
            axisLine: {
              lineStyle: {
                // color: '#90979c'
              },
            },
            axisTick: {
              show: false,
            },
            axisLabel: {
              interval: 0,
            },
            splitArea: {
              show: false,
            },
          },
        ],
        // dataZoom: [{
        //   show: true,
        //   height: 30,
        //   xAxisIndex: [
        //     0
        //   ],
        //   bottom: 30,
        //   start: 10,
        //   end: 80,
        //   handleIcon: 'path://M306.1,413c0,2.2-1.8,4-4,4h-59.8c-2.2,0-4-1.8-4-4V200.8c0-2.2,1.8-4,4-4h59.8c2.2,0,4,1.8,4,4V413z',
        //   handleSize: '110%',
        //   handleStyle: {
        //     color: '#d3dee5'

        //   },
        //   textStyle: {
        //     color: '#fff' },
        //   borderColor: '#90979c'

        // },

        // {
        //   type: 'inside',
        //   show: true,
        //   height: 15,
        //   start: 1,
        //   end: 35
        // }],

        series: [
          {
            name: this.chart_head_data()[0], //'Paid',
            type: "bar",
            stack: "total",
            barMaxWidth: 15,
            barGap: "10%",
            itemStyle: {
              normal: {
                color: "rgb(0, 177, 44)",
                label: {
                  show: false,
                  // textStyle: {
                  //   color: 'rgb(0, 177, 44)'
                  // },
                  position: "insideTop",
                  formatter(p) {
                    return p.value > 0 ? p.value.toLocaleString() : "";
                    // var paidView = p.value > 0 ? p.value.toLocaleString() : ''
                    // return (p.value | money)
                  },
                },
              },
            },
            data: this.yaxis_p,
            // [
            //   709,
            //   1917,
            //   2455,
            //   2610,
            //   1719,
            //   1433,
            //   1544,
            //   3285,
            //   5208,
            //   3372,
            //   2484,
            //   4078
            // ]
          },

          {
            name: this.chart_head_data()[1], //'Billed',
            type: "bar",
            stack: "total",
            itemStyle: {
              normal: {
                color: "rgb(251, 173, 45)",
                barBorderRadius: 0,
                label: {
                  show: false,
                  // position: 'top',
                  position: "inside",
                  formatter(p) {
                    return p.value > 0 ? p.value.toLocaleString() : "";
                  },
                },
              },
            },
            data: this.yaxis_b,
            // [
            //   327,
            //   1776,
            //   507,
            //   1200,
            //   800,
            //   482,
            //   204,
            //   1390,
            //   1001,
            //   951,
            //   381,
            //   220
            // ]
          },

          {
            name: this.chart_head_data()[2], //'Overdue',
            type: "bar",
            stack: "total",
            symbolSize: 10,
            symbol: "circle",
            itemStyle: {
              normal: {
                color: "rgb(189, 189, 189)",
                barBorderRadius: 0,
                label: {
                  textStyle: {
                    // fontSize:'16',
                  },
                  show: false,
                  // position: 'top',
                  position: "insideTop",
                  formatter(p) {
                    return p.value > 0 ? p.value : "";
                  },
                },
              },
            },
            data: this.yaxis_d,
            // [
            //   1036,
            //   3693,
            //   2962,
            //   3810,
            //   2519,
            //   1915,
            //   1748,
            //   4675,
            //   6209,
            //   4323,
            //   2865,
            //   4298
            // ]
          },
        ],
      });
    },

    getMerchants() {
      this.loading = true;
      getMerchants().then((response) => {
        this.merchants = response.data.data;
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000);
      });
    },
    getCustomers(page) {
      if (typeof page === "undefined") {
        page = 1;
      }
      this.customer_query.page = page;
      this.customer_query.search = this.search;
      this.listLoading = true;
      getShopCustomers(this.customer_query).then((response) => {
        //console.log('customer=>',response.data)
        this.list = response.data.data.customer;
        this.merchant = response.data.data.merchant;
        console.log("list=>", this.list, this.merchant);
        setTimeout(() => {
          this.listLoading = false;
        }, 1.5 * 1000);
      });
    },
    ClearSearch() {
      this.search = "";
      this.getCustomers();
    },
    handleFilter(name) {
      var filter = [];
      this.list.customer.map(function (customer) {
        if (customer.name.toLowerCase().includes(name.toLowerCase())) {
          filter.push(customer);
          return customer;
        }
      });
      this.list.customer = filter;
      console.log(filter);
      // console.log('this.list.customer[0].name.includes(\'Lazz Pharma ( Counter 1)\')',this.list.customer[0].name.includes('Laz'))
    },
    sortChange(data) {
      const { prop, order } = data;
      if (prop === "id") {
        this.sortByID(order);
      }
    },
    sortByID(order) {
      if (order === "ascending") {
        this.listQuery.sort = "+CustomerTypeId";
      } else {
        this.listQuery.sort = "-CustomerTypeId";
      }
      this.handleFilter();
    },
    resetTemp() {
      this.temp = {
        id: undefined,
        discountAmount: 0,
        merchant_id: this.merchant.id,
      };
    },
    customertomerchant(customer_id, merchant_id, customer_name) {
      this.dialogFormVisible = false;
      var datan = { token: getToken(), customer_id: customer_id };
      postJson(this.urls.customertomerchant, datan).then((response) => {
        this.$notify({
          title: "Customer Added",
          message: "Customer " + customer_name + " Added in your table",
          type: "warning",
          duration: 2000,
        });
        updateCustomer(this.temp, this.temp.id).then(() => {
          this.getCustomers();
          this.dialogFormVisible = false;
          this.$notify({
            title: "Success",
            message: "Successfully Saved ",
            type: "success",
            duration: 2000,
          });
        });
      });
      console.log("data=", datan);
      this.getCustomers();
    },
    search_mobile() {
      var phone = this.temp.phone;
      this.temp = {};
      this.temp.phone = phone;
      postJson(this.urls.customerbyphone, this.temp).then((response) => {
        if (response.data.code == 200) {
          if (response.data.own) {
            this.dialogFormVisible = false;
            this.$notify({
              title: "Customer Exist",
              message: "This Customer Existed in your table",
              type: "warning",
              duration: 2000,
            });
          } else if (!response.data.customer) {
            this.mobilesearched = true;
          } else {
            this.temp = response.data.customer;
            this.mobilesearched = true;
            this.dialogStatus = "update";
          }
          // console.log(response)
        }
      });
    },
    handleCreate() {
      this.mobilesearched = false;
      this.resetTemp();
      this.dialogStatus = "create";
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },
    createData() {
      console.log("before validate", this.temp);
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          this.temp.merchant_id = this.merchant.id;
          console.log("After validate", this.temp);
          createCustomer(this.temp).then(() => {
            this.getCustomers();
            this.dialogFormVisible = false;
            this.$notify({
              title: "Success",
              message: "Successfully Saved ",
              type: "success",
              duration: 2000,
            });
          });
        }
      });
    },

    handleUpdate(row) {
      this.mobilesearched = true;
      this.temp = Object.assign({}, row); // copy obj
      this.dialogStatus = "update";
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },
    updateData() {
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          this.customertomerchant(
            this.temp.id,
            this.merchant.id,
            this.temp.id.name
          );
        }
      });
    },
    handleDelete(row) {
      deleteCustomer(row.id).then(() => {
        this.getCustomers();
        this.$notify({
          title: "Delete",
          message: "Successfully Deleted",
          type: "success",
          duration: 2000,
        });
      });
      // const index = this.list.indexOf(row)
      // this.list.splice(index, 1)
    },
    handleFetchPv(pv) {
      fetchPv(pv).then((response) => {
        this.pvData = response.data.pvData;
        this.dialogPvVisible = true;
      });
    },
    handleDownload() {
      this.downloadLoading = true;
      import("@/vendor/Export2Excel").then((excel) => {
        const tHeader = ["timestamp", "title", "type", "importance", "status"];
        const filterVal = [
          "timestamp",
          "title",
          "type",
          "importance",
          "status",
        ];
        const data = this.formatJson(filterVal, this.list);
        excel.export_json_to_excel({
          header: tHeader,
          data,
          filename: "table-list",
        });
        this.downloadLoading = false;
      });
    },
    formatJson(filterVal, jsonData) {
      return jsonData.map((v) =>
        filterVal.map((j) => {
          if (j === "timestamp") {
            return parseTime(v[j]);
          } else {
            return v[j];
          }
        })
      );
    },
  },
};
</script>

<style scoped>
.wrapper-customer {
  /* margin: 220px auto; */
  padding: 30px 30px 30px 30px;
  background-color: #fff;
  border-radius: 15px;
  /* box-shadow: 1px 1px 5px #cbced1, -1px -1px 5px rgb(231, 229, 229); */
  /* box-shadow: 1px 1px 5px #cbced1, -1px -1px 5px rgb(231, 229, 229); */
  box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
  transition: all 0.3s cubic-bezier(0, 0, 0.5, 1);
}

.wrapper-customer:hover {
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01, 1.01, 1.01);
  /* transition: all .3s cubic-bezier(0,0,.5,1); */
}

.el-dropdown-link {
  cursor: pointer;
  color: #409eff;
}

.el-icon-arrow-down {
  font-size: 12px;
}

.demonstration {
  display: block;
  color: #8492a6;
  font-size: 14px;
  margin-bottom: 20px;
}

.contents-header__title {
  color: #000;
  font-size: 20px;
  font-weight: 700;
  line-height: 1;
}

.contents-header__tag {
  color: #000;
  font-size: 14px;
  font-weight: 400;
  line-height: 1;
}

.text {
  font-size: 14px;
}

.item {
  margin-bottom: 18px;
}

.clearfix:before,
.clearfix:after {
  display: table;
  content: "";
}

.clearfix:after {
  clear: both;
}

.box-card {
  width: 300px;
  /* background: #00b12c; */
}

.box-card-2 {
  width: 100%;
  margin-right: 50px;
  margin-left: 50px;
}

.chart-legends {
  display: flex;
  gap: 12px;
  color: #666;
  font-size: 12px;
  font-weight: 700;
}

ol,
ul,
menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

.chart__legend {
  color: #666;
  font-size: 12px;
  font-weight: 700;
}

.chart-value {
  margin-top: 4px;
  margin-bottom: 24px;
  color: #686868;
  font-size: 20px;
  font-weight: 700;
  line-height: 23px;
}

.balance-management-dashboard__summary {
  flex: 1 0 20%;
  min-width: 252px;
  margin: 0 12px;
}

.balance-summary {
  overflow: hidden;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
}

/* .balance-summary-header {
  padding: 22px 20px;
  background: #00b12c;
  color: #fff;
} */

.balance-summary-header {
  padding: 22px 20px;
  /* background: #feac01; */
  color: #fff;
}

.balance-summary-header .balance-summary-header__label {
  margin-bottom: 7px;
  opacity: 0.7;
  font-size: 12px;
  font-weight: 700;
}

.balance-summary-header__amount {
  font-size: 24px;
  font-weight: 700;
}

.balance-summary__list {
  height: 296px;
  overflow-y: auto;
}

.balance-summary-list {
  padding: 17px 19px;
}

.balance-management-dashboard__chart {
  flex: 2 1 100%;
  margin: 0 12px;
}

@media screen and (min-width: 681px) {
  .chart__header {
    align-items: center;
  }
}

.chart__header {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}

.chart__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 16px;
  margin-left: auto;
  margin-bottom: auto;
}

.button-group {
  display: inline-flex;
  flex-direction: row;
}

.select-box {
  vertical-align: top;
}

.button--variant-outlined {
  box-shadow: inset 0 0 0 1px #e5e5e5;
  color: #686868;
}

/* .button--variant-outlined[data-v-3d125562] {
    box-shadow: inset 0 0 0 1px #e5e5e5;
    color: #686868;
}
.segmented-control__select--selected[data-v-10cbaa73] {
    background-color: rgba(0,0,0,.05);
    color: #000;
    font-weight: 700;
}
.button--size-md[data-v-3d125562] {
    height: 40px;
    min-height: 40px;
    padding: 0 16px;
    font-size: 12px;
    line-height: 20px;
} */

.grid.grid--container.grid--spacing-2 {
  width: calc(100% + 16px);
  margin: -8px;
}

.grid.grid--container {
  display: flex;
  flex-wrap: wrap;
}

.grid.grid--container.grid--spacing-2 > .grid--item {
  padding: 8px;
}

.summary-block {
  display: block;
  position: relative;
  padding: 24px 24px 20px;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
}

.summary-block .summary-block__head {
  display: flex;
  margin-bottom: 8px;
}

@media screen and (min-width: 681px) {
  .grid.grid--item.grid--md-6 {
    flex-basis: 50%;
    flex-grow: 0;
    max-width: 50%;
  }
}

@media screen and (min-width: 681px) {
  .grid.grid--item.grid--md-6 {
    flex-basis: 50%;
    flex-grow: 0;
    max-width: 50%;
  }
}

/* @media screen and (min-width: 0px){
.grid.grid--item.grid--xs-12[data-v-e27b4bfc] {
    flex-basis: 100%;
    flex-grow: 0;
    max-width: 100%;
}} */

.summary-block .summary-block__title {
  flex: 1;
  margin-left: 8px;
  color: #686868;
  font-size: 14px;
  font-weight: 700;
}

.summary-block .summary-block__link {
  color: #00b12c;
  font-size: 12px;
  text-decoration: none;
  transition: background-color 0.25s cubic-bezier(0.215, 0.61, 0.355, 1);
}

.backgroundHober:hover {
  background: #e5e5e5;
  /* border-color: #e5e5e5; */
}
.summary-block .summary-block__count {
  margin-left: 28px;
  margin-right: 8px;
  font-size: 20px;
  font-weight: 700;
  line-height: 20px;
}
.summary-block__amount {
  color: #686868;
  font-size: 14px;
}

@media only screen and (max-width: 800px) {
  .desktopView {
    display: block;
  }
}
/* @media only screen and (min-width:500px) {
  .mobileView{
    display: block;
  }
  .desktopView{
    display: none;
  }
  
} */

@media only screen and (min-width: 801px) {
  .desktopView {
    display: flex;
  }
}

.wrapper-dashboard-home {
  background-color: #f5f5f7;
  /* border-radius: 15px; */
  box-shadow: 1px 1px 10px rgb(229, 227, 227), -1px -1px 10px #fff;
  text-align: center;
}
</style>
