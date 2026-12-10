<template>
  <div class="app-container">
    <h1 class="contents-header__title">{{ $t('salesInvoice.title') }}</h1>
    <p class="contents-header__tag">{{ $t('salesInvoice.tag') }}</p>

    <div style=" display: flex;">
      <div class="balance-management-dashboard__summary">
        <div class="balance-summary">
          <div class="balance-summary__header balance-summary-header">
            <div class="balance-summary-header__label">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">total income</font>
              </font>
            </div>
            <div class="balance-summary-header__amount">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  26,196 </font>
              </font><span class="balance-summary-header__unit">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">yen</font>
                </font>
              </span>
            </div>
          </div>
          <div class="balance-summary__list balance-summary-list"><br>
            <div class="chart__legend"><svg width="9" height="9" viewBox="0 0 9 9" fill="none"
                xmlns="http://www.w3.org/2000/svg" class="chart__legend-icon">
                <rect width="9" height="9" rx="4.5" fill="#00B12C"></rect>
              </svg>
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  Paid
                </font>
              </font>
            </div>
            <div class="chart-value">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  26,196
                </font>
              </font><span class="chart-value-unit">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">yen</font>
                </font>
              </span>
            </div>
            <div class="chart__legend"><svg width="9" height="9" viewBox="0 0 9 9" fill="none"
                xmlns="http://www.w3.org/2000/svg" class="chart__legend-icon">
                <rect width="9" height="9" rx="4.5" fill="#fbad2d"></rect>
              </svg>
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  Billed mm
                </font>
              </font>
            </div>
            <div class="chart-value">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  0
                </font>
              </font><span class="chart-value-unit">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">yen</font>
                </font>
              </span>
            </div>
            <div class="chart__legend"><svg width="9" height="9" viewBox="0 0 9 9" fill="none"
                xmlns="http://www.w3.org/2000/svg" class="chart__legend-icon">
                <rect width="9" height="9" rx="4.5" fill="#bdbdbd"></rect>
              </svg>
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  Overdue mm
                </font>
              </font>
            </div>
            <div class="chart-value">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  0
                </font>
              </font><span class="chart-value-unit">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">yen</font>
                </font>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div class="balance-management-dashboard__chart">
        <div class="chart balance-management-dashboard__balance-chart">
          <div class="chart__header">
            <div>
              <div class="chart__description">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">
                    The graph is displayed based on the publication date.
                  </font>
                </font>
              </div>
              <ul class="chart-legends"><!---->
                <li><svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg"
                    class="chart__legend-icon">
                    <rect width="9" height="9" rx="4.5" fill="#00b12c"></rect>
                  </svg>
                  <font style="vertical-align: inherit;">
                    <font style="vertical-align: inherit;">
                      Paid
                    </font>
                  </font>
                </li>
                <li><svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg"
                    class="chart__legend-icon">
                    <rect width="9" height="9" rx="4.5" fill="#fbad2d"></rect>
                  </svg>
                  <font style="vertical-align: inherit;">
                    <font style="vertical-align: inherit;">
                      Billed
                    </font>
                  </font>
                </li>
                <li><svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg"
                    class="chart__legend-icon">
                    <rect width="9" height="9" rx="4.5" fill="#bdbdbd"></rect>
                  </svg>
                  <font style="vertical-align: inherit;">
                    <font style="vertical-align: inherit;">
                      Overdue
                    </font>
                  </font>
                </li>
              </ul>
            </div>
            <div class="chart__actions">
              <div class="button-group segmented-control"> <el-button type="button"
                  class="button segmented-control__select button--color-default button--variant-outlined  button--size-md segmented-control__select--selected">
                  <font style="vertical-align: inherit;">
                    <font style="vertical-align: inherit;">
                      date of issue
                    </font>
                  </font>
                </el-button><el-button type="button"
                  class="button segmented-control__select button--color-default button--variant-outlined button--size-md">
                  <font style="vertical-align: inherit;">
                    <font style="vertical-align: inherit;">
                      due date
                    </font>
                  </font>
                </el-button></div> <span class="select-box"><select class="select-box__pulldown">
                  <option value="">
                    <font style="vertical-align: inherit;">
                      <font style="vertical-align: inherit;">6 months before and after</font>
                    </font>
                  </option>
                  <option value="latest">
                    <font style="vertical-align: inherit;">
                      <font style="vertical-align: inherit;">last 12 months</font>
                    </font>
                  </option>
                  <option value="2023">
                    <font style="vertical-align: inherit;">
                      <font style="vertical-align: inherit;">
                        2023
                      </font>
                    </font>
                  </option>
                </select></span>
            </div>
          </div>
          <div style="position: relative; height: 380px;">
            <div class="component-spinner" style="position: absolute; width: 100%; height: 380px; display: none;"><svg
                viewBox="25 25 50 50" fill="none" xmlns="http://www.w3.org/2000/svg"
                class="icon-spinner component-spinner__icon"
                style="display: inline-flex; fill: currentcolor; width: 48px; height: 48px; vertical-align: bottom;">
                <circle cx="50" cy="50" r="20" fill="none" class="icon-spinner__path"></circle>
              </svg></div>
            <div class="" style="position: relative; height: 380px;"><canvas id="bar-chart" width="1269" height="380"
                style="display: block; box-sizing: border-box; height: 380px; width: 1269px; cursor: default;"></canvas>
            </div>
          </div>
        </div>
      </div>






    </div>



    <div class="grid grid--container grid--spacing-2">
      <div class="grid grid--item grid--xs-12 grid--md-6 ">
        <div class="summary-block backgroundHober">
          <div class="summary-block__head"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style="display: inline-flex; fill: rgb(104, 104, 104); width: 20px; height: 20px; vertical-align: bottom;">
              <path
                d="M16 13H13C12.45 13 12 13.45 12 14V17C12 17.55 12.45 18 13 18H16C16.55 18 17 17.55 17 17V14C17 13.45 16.55 13 16 13ZM16 3V4H8V3C8 2.45 7.55 2 7 2C6.45 2 6 2.45 6 3V4H5C3.89 4 3.01 4.9 3.01 6L3 20C3 21.1 3.89 22 5 22H19C20.1 22 21 21.1 21 20V6C21 4.9 20.1 4 19 4H18V3C18 2.45 17.55 2 17 2C16.45 2 16 2.45 16 3ZM18 20H6C5.45 20 5 19.55 5 19V9H19V19C19 19.55 18.55 20 18 20Z">
              </path>
            </svg> <span class="summary-block__title">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">Overdue</font>
              </font>
            </span> <a href="/invoice/list?status=2&amp;date_field=due_date&amp;date_end=2023-05-06"
              class="summary-block__link stretched-link">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">see more</font>
              </font><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
                style="display: inline-flex; fill: currentcolor; width: 20px; height: 20px; vertical-align: bottom;">
                <path
                  d="M11.71 15.29L14.3 12.7C14.69 12.31 14.69 11.68 14.3 11.29L11.71 8.69997C11.08 8.07997 10 8.51997 10 9.40997V14.58C10 15.48 11.08 15.92 11.71 15.29Z">
                </path>
              </svg>
            </a></div> <span class="summary-block__count summary-block__count--attention">
            <font style="vertical-align: inherit;">
              <font style="vertical-align: inherit;">
                0 </font>
            </font><span class="summary-block__count-unit">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">pieces</font>
              </font>
            </span>
          </span> <!----> <!----> <!----> <!---->
        </div>
      </div>
      <div class="grid grid--item grid--xs-12 grid--md-6">
        <div class="summary-block backgroundHober">
          <div class="summary-block__head"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style="display: inline-flex; fill: rgb(104, 104, 104); width: 20px; height: 20px; vertical-align: bottom;">
              <path
                d="M8.1 17C7.7 17 7.3 16.7 7.3 16.2C7.3 15.7 7.7 15.4 8.1 15.4C8.8 15.4 9.5 15.4 10.2 15.4C10.3 14.8 10.6 14.2 10.8 13.7C9.9 13.7 9 13.7 8.1 13.7C7.7 13.7 7.3 13.4 7.3 12.9C7.3 12.5 7.7 12.1 8.1 12.1C9.5 12.1 10.7 12.1 12 12.1C13.3 10.8 15 10 17 10C18.1 10 19.1 10.3 20 10.7C20 8.5 20 6.3 20 4C20 2.9 19.1 2 18 2C13.9 2 10 2 6 2C4.9 2 4 2.9 4 4C4 9.4 4 14.6 4 20C4 21.1 4.9 22 6 22C8.1 22 10.1 22 12.1 22C10.8 20.7 10 19 10 17C9.4 17 8.7 17 8.1 17ZM8.1 7.1C10.8 7.1 13.1 7.1 15.8 7.1C16.2 7.1 16.6 7.4 16.6 7.9C16.6 8.4 16.2 8.7 15.8 8.7C13.1 8.7 10.9 8.7 8.1 8.7C7.7 8.7 7.3 8.4 7.3 7.9C7.3 7.4 7.6 7.1 8.1 7.1Z">
              </path>
              <path
                d="M20 13C19.2 12.4 18.1 12 17 12C16.7 12 16.4 12 16.1 12.1C15.5 12.2 15 12.4 14.5 12.7C13.4 13.3 12.6 14.3 12.2 15.5C12 16 11.9 16.5 11.9 17.1C11.9 19.9 14.1 22.1 16.9 22.1C17.8 22.1 18.7 21.8 19.4 21.4C21 20.4 22 18.8 22 17C22 15.4 21.2 13.9 20 13ZM20.1 15.8L16.6 19.3C16.5 19.4 16.3 19.5 16.1 19.5C15.9 19.5 15.8 19.4 15.6 19.3L14 17.6C13.7 17.3 13.7 16.9 14 16.7C14.1 16.6 14.3 16.5 14.5 16.5C14.5 16.5 14.5 16.5 14.6 16.5C14.7 16.5 14.9 16.6 15 16.7L15.3 17L16.2 17.9L19.2 14.9C19.3 14.8 19.5 14.7 19.7 14.7C19.8 14.7 20 14.8 20.1 14.8H20.2C20.3 15.1 20.3 15.5 20.1 15.8Z">
              </path>
            </svg> <span class="summary-block__title">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">Billed</font>
              </font>
            </span> <a href="/invoice/list/?status=2" class="summary-block__link stretched-link">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">see more</font>
              </font><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
                style="display: inline-flex; fill: currentcolor; width: 20px; height: 20px; vertical-align: bottom;">
                <path
                  d="M11.71 15.29L14.3 12.7C14.69 12.31 14.69 11.68 14.3 11.29L11.71 8.69997C11.08 8.07997 10 8.51997 10 9.40997V14.58C10 15.48 11.08 15.92 11.71 15.29Z">
                </path>
              </svg>
            </a></div> <span class="summary-block__count summary-block__count--default">
            <font style="vertical-align: inherit;">
              <font style="vertical-align: inherit;">
                0 </font>
            </font><span class="summary-block__count-unit">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">pieces</font>
              </font>
            </span>
          </span>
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
import { getShopCustomers, getCustomers, getMerchants, fetchPv, createCustomer, updateCustomer, deleteCustomer } from '@/api/sales'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import { getToken } from '@/utils/auth'
import { postJson } from '@/api/general'

export default {
  name: 'Customer',
  components: { pagination },
  directives: { waves },
  filters: {
    statusFilter(status) {
      const statusMap = {
        published: 'success',
        draft: 'info',
        deleted: 'danger'
      }
      return statusMap[status]
    }
  },
  data() {
    return {

      options: [{
        value: 'salesInvoice.duration1',
        label: 'salesInvoice.duration1'
      }, {
        value: 'salesInvoice.duration2',
        label: 'salesInvoice.duration2'
      }, {
        value: 'salesInvoice.duration3',
        label: 'salesInvoice.duration3'
      }],
      value: '',

      mobilesearched: false,
      tableKey: 0,
      search: '',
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
        sort: '+id'
      },
      urls: {
        customerbyphone: '/get/customer/phone',
        customertomerchant: '/set/customer/merchant',
      },
      importanceOptions: [1, 2, 3],
      sortOptions: [{ label: 'ID Ascending', key: '+id' }, { label: 'ID Descending', key: '-id' }],
      statusOptions: ['published', 'draft', 'deleted'],
      showReviewer: false,
      temp: {
        id: undefined,
        discountAmount: 0
      },
      customer_query: {
        token: getToken(),
        search: '',
        page: null,
      },
      merchant: {
        id: null,
        name: null,
      },
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit Customer',
        create: 'Create Customer'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        address: [{ required: true, message: 'Address is required', trigger: 'blur' }],
        //merchant_id: [{ required: true, message: 'Type is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  computed: {
    // filterCustomers: function() {
    //   return this.list.data.filter((item) => {
    //     return item.name.toLowerCase().match(this.search.toLowerCase())
    //   })
    // }
  },
  created() {
    this.getCustomers()
    //this.getMerchants()
  },
  methods: {
    getMerchants() {
      this.loading = true
      getMerchants().then(response => {
        this.merchants = response.data.data
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getCustomers(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.customer_query.page = page
      this.customer_query.search = this.search
      this.listLoading = true
      getShopCustomers(this.customer_query).then(response => {
        //console.log('customer=>',response.data)
        this.list = response.data.data.customer
        this.merchant = response.data.data.merchant
        console.log('list=>', this.list, this.merchant)
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    ClearSearch() {
      this.search = ''
      this.getCustomers()
    },
    handleFilter(name) {
      var filter = []
      this.list.customer.map(function (customer) {
        if (customer.name.toLowerCase().includes(name.toLowerCase())) {
          filter.push(customer)
          return customer
        }
      })
      this.list.customer = filter
      console.log(filter)
      // console.log('this.list.customer[0].name.includes(\'Lazz Pharma ( Counter 1)\')',this.list.customer[0].name.includes('Laz'))
    },
    sortChange(data) {
      const { prop, order } = data
      if (prop === 'id') {
        this.sortByID(order)
      }
    },
    sortByID(order) {
      if (order === 'ascending') {
        this.listQuery.sort = '+CustomerTypeId'
      } else {
        this.listQuery.sort = '-CustomerTypeId'
      }
      this.handleFilter()
    },
    resetTemp() {
      this.temp = {
        id: undefined,
        discountAmount: 0,
        merchant_id: this.merchant.id
      }
    },
    customertomerchant(customer_id, merchant_id, customer_name) {
      this.dialogFormVisible = false
      var datan = { token: getToken(), customer_id: customer_id };
      postJson(this.urls.customertomerchant, datan).then(response => {
        this.$notify({
          title: 'Customer Added',
          message: 'Customer ' + customer_name + ' Added in your table',
          type: 'warning',
          duration: 2000
        })
        updateCustomer(this.temp, this.temp.id).then(() => {
          this.getCustomers()
          this.dialogFormVisible = false
          this.$notify({
            title: 'Success',
            message: 'Successfully Saved ',
            type: 'success',
            duration: 2000
          })
        })
      });
      console.log('data=', datan)
      this.getCustomers()
    },
    search_mobile() {
      var phone = this.temp.phone
      this.temp = {}
      this.temp.phone = phone
      postJson(this.urls.customerbyphone, this.temp).then(response => {
        if (response.data.code == 200) {
          if (response.data.own) {
            this.dialogFormVisible = false
            this.$notify({
              title: 'Customer Exist',
              message: 'This Customer Existed in your table',
              type: 'warning',
              duration: 2000
            })
          }
          else if (!response.data.customer) {
            this.mobilesearched = true
          }
          else {
            this.temp = response.data.customer
            this.mobilesearched = true
            this.dialogStatus = 'update'
          }
          // console.log(response)
        }
      })

    },
    handleCreate() {
      this.mobilesearched = false
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createData() {
      console.log('before validate', this.temp)
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.merchant_id = this.merchant.id
          console.log('After validate', this.temp)
          createCustomer(this.temp).then(() => {
            this.getCustomers()
            this.dialogFormVisible = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved ',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },

    handleUpdate(row) {
      this.mobilesearched = true
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateData() {

      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.customertomerchant(this.temp.id, this.merchant.id, this.temp.id.name)

        }
      })
    },
    handleDelete(row) {
      deleteCustomer(row.id).then(() => {
        this.getCustomers()
        this.$notify({
          title: 'Delete',
          message: 'Successfully Deleted',
          type: 'success',
          duration: 2000
        })
      })
      // const index = this.list.indexOf(row)
      // this.list.splice(index, 1)
    },
    handleFetchPv(pv) {
      fetchPv(pv).then(response => {
        this.pvData = response.data.pvData
        this.dialogPvVisible = true
      })
    },
    handleDownload() {
      this.downloadLoading = true
      import('@/vendor/Export2Excel').then(excel => {
        const tHeader = ['timestamp', 'title', 'type', 'importance', 'status']
        const filterVal = ['timestamp', 'title', 'type', 'importance', 'status']
        const data = this.formatJson(filterVal, this.list)
        excel.export_json_to_excel({
          header: tHeader,
          data,
          filename: 'table-list'
        })
        this.downloadLoading = false
      })
    },
    formatJson(filterVal, jsonData) {
      return jsonData.map(v => filterVal.map(j => {
        if (j === 'timestamp') {
          return parseTime(v[j])
        } else {
          return v[j]
        }
      }))
    }
  }
}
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
  transition: all .3s cubic-bezier(0, 0, .5, 1);

}

.wrapper-customer:hover {
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01, 1.01, 1.01);
  /* transition: all .3s cubic-bezier(0,0,.5,1); */
}

.el-dropdown-link {
  cursor: pointer;
  color: #409EFF;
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
  clear: both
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

.balance-summary-header {
  padding: 22px 20px;
  background: #00b12c;
  color: #fff;
}

.balance-summary-header .balance-summary-header__label {
  margin-bottom: 7px;
  opacity: .7;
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

.grid.grid--container.grid--spacing-2>.grid--item {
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
  transition: background-color .25s cubic-bezier(.215, .61, .355, 1);
}

.backgroundHober:hover {
  background: #e5e5e5;
  /* border-color: #e5e5e5; */
}
</style>
  