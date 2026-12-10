<template>
  <div class="app-container">
    <el-row :gutter="40" class="panel-group">
      <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper">
            <img src="./../../assets/total_amount.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">Total Amount</div>
            <count-to :start-val="0" :end-val="statistic.amount" :duration="1600" :decimals="2" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper ">
            <img src="./../../assets/total_vat.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">Total Vat</div>
            <count-to :start-val="0" :end-val="statistic.vat" :duration="1200" :decimals="2" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper">
            <img src="./../../assets/total_discount.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text"> Discount</div>
            <count-to :start-val="0" :end-val="statistic.discount" :duration="3200" :decimals="2" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper">
            <img src="./../../assets/total.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">Total</div>
            <count-to :start-val="0" :end-val="statistic.total" :duration="3600" :decimals="2" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
    </el-row>
    <div class="card-panel" style="float: right; margin-bottom: 20px;">
      <!--{{orderNumbers}}-->
      <!--<el-select-->
      <!--v-model="orderNumber"-->
      <!--:loading="loading"-->
      <!--:remote-method="remoteMethod"-->
      <!--filterable-->
      <!--remote-->
      <!--reserve-keyword-->
      <!--placeholder="Search Orders"-->
      <!--class="remove-dot"-->
      <!--@change="filterBy('OurReference',orderNumber)">-->
      <!--<el-option-->
      <!--v-for="item in orderNumbers"-->
      <!--:key="item.id"-->
      <!--:label="item.OurReference"-->
      <!--:value="item.OurReference">-->
      <!--</el-option>-->
      <!--</el-select>-->
      <!--{{salesmanLists}}-->
      <el-select v-model="vendor" placeholder="Select Vendor" class="statistic-select" @change="filterBy(1, 'vendor_id',vendor)">
        <el-option
          v-for="item in vendors"
          :key="item.id"
          :label="item.name"
          :value="item.id"/>
      </el-select>
      <el-button size="medium" @click="clearFilter">Clear Filter</el-button>
    </div>
    <!--{{list}}-->
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('ID')" min-width="50px">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Date')" min-width="120px">
        <template slot-scope="scope">
          <span>{{ scope.row.date }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Invoice ID')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.OurReference }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Vendor')" min-width="130px">
        <template slot-scope="scope">
          <span>{{ scope.row.vendor.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Sub Total')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.cart_total }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Type')" min-width="80px">
        <template slot-scope="scope">
          <span>{{ scope.row.amount_are }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('VAT/TAX')" min-width="80px">
        <template slot-scope="scope">
          <span>{{ scope.row.tax_type_total }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Discount')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.discount_total }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Grand Total')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.grand_total }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('status')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.status }}</span>
        </template>
      </el-table-column>

      <el-table-column :label="$t('table.actions')" align="center" width="125" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-dropdown>
            <el-button type="primary"> Action <i class="el-icon-arrow-down el-icon--right"/>
            </el-button>
            <el-dropdown-menu slot="dropdown">
              <router-link :to="'Purchase-List/view/'+scope.row.id" >
                <el-dropdown-item>View</el-dropdown-item>
              </router-link>
              <el-dropdown-item>
                <span @click="handleAddPayment(scope.row)">Make Payment</span>
              </el-dropdown-item>
              <el-dropdown-item>
                <span @click="handleCreateDeliver(scope.row)">Receive Product</span>
              </el-dropdown-item>
              <!--<el-dropdown-item><span @click="handleCreateReturn(scope.row)">Return Product</span></el-dropdown-item>-->
            </el-dropdown-menu>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>

    <pagination :data="list" style="float:right;margin-top: 15px;" @pagination-change-page="getPurchase"/>
    <!--{{assetNominalAccounts}}-->
    <el-dialog :visible.sync="dialogPaymentFormVisible" title="Make Payment" width="80%">
      <el-form ref="dataForm" :inline="true" :rules="rules" :model="temp" label-position="top" class="demo-form-inline" label-width="100px" style="width: 400px;display: inline;">
<!--        {{nominalConfigAccountHead}}-->
        <el-form-item label="Payment date">
          <el-date-picker type="date" placeholder="Payment date" v-model="temp.date" ></el-date-picker>
        </el-form-item>
        <el-form-item label="Amount" prop="amount">
          <el-input v-model="temp.amount" :placeholder="temp.grand_total-temp.paid_amount" class="remove-dot"/>
        </el-form-item>
        <el-form-item label="Remarks" prop="Remarks">
          <el-input v-model="temp.Remarks" placeholder="Remarks" class="remove-dot"/>
          <el-input v-model="temp.OurReference" type="hidden" style="display: none;"/>
          <el-input v-model="temp.YourReference" type="hidden" style="display: none;"/>
        </el-form-item>
        <!--        <el-form-item :label="$t('Select Nominal Account')" prop="BankCreditControl">-->
        <!--          <el-select v-model="temp.BankCreditControl" placeholder="Select Nominal Account">-->
        <!--            <el-option-->
        <!--              v-for="item in assetNominalAccounts"-->
        <!--              :key="item.id"-->
        <!--              :label="item.Caption"-->
        <!--              :value="item.NomAccount">-->
        <!--            </el-option>-->
        <!--          </el-select>-->
        <!--        </el-form-item>-->
        <!--{{temp.payment_method}}-->
<!--        <el-form-item label="Payment Method" prop="payment_method" >-->
<!--          <el-select v-model="temp.payment_method" placeholder="Select Payment Method">-->
<!--            <el-option-->
<!--              v-for="item in methods"-->
<!--              :key="item.id"-->
<!--              :label="item.name"-->
<!--              :value="item.name"/>-->
<!--          </el-select>-->
<!--        </el-form-item>-->
        <el-form-item label="Payment Type" prop="payment_type">
          <el-select v-model="temp.payment_type" placeholder="Select Payment Type">
            <el-option
              v-for="item in paymentMethods"
              :key="item.id"
              :label="item.title"
              :value="item.title"/>
          </el-select>
        </el-form-item>
        <el-form-item label="Account From" prop="NomAccount" >
          <el-select v-model="temp.NomAccount" filterable placeholder="Chart of Accounts" >
            <RecursiveNominalRecord :node="{...chartOfAccount}"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogPaymentFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="CreatePayment()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

    <el-dialog :visible.sync="dialogFormVisibleReturn" title="Return Product">
      <el-table
        v-loading="listLoading"
        :key="tableKey"
        :data="temp"
        border
        fit
        highlight-current-row
        style="width: 100%;"
        @sort-change="sortChange">
        <el-table-column :label="$t('Product')" min-width="150px">
          <template slot-scope="scope">
            <el-input v-model="scope.row.product.name" disabled/>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Ordered Quantity')" min-width="100px" class="remove-dot">
          <template slot-scope="scope">
            <span>{{ scope.row.qty }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Return Quantity')" min-width="100px" class="remove-dot">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.receive"/>
            <!--<span>{{ scope.row.qty }}</span>-->
          </template>
        </el-table-column>
        <el-table-column :label="$t('Amount')" min-width="100px" class="remove-dot">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.unit_price"/>
            <!--<span>{{ scope.row.qty }}</span>-->
          </template>
        </el-table-column>
        <el-table-column :label="$t('Received')" min-width="100px" class="remove-dot">
          <template slot-scope="scope">
            <span>{{ scope.row.total_received }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleReturn = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="createData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogFormVisibleDeliver" title="Receive" class="big-modal" width="80%">
      <!--<el-select v-model="myWarehouse" filterable placeholder="Select Warehouse" style="width: 220px;float: right;margin-bottom: 20px;">-->
      <!--<el-option-->
      <!--v-for="item in warehouses"-->
      <!--:key="item.id"-->
      <!--:label="item.name"-->
      <!--:value="item.id">-->
      <!--</el-option>-->
      <!--</el-select>-->
      <!--{{temp}}-->
      <el-table
        v-loading="listLoading"
        :key="tableKey"
        :data="temp"
        border
        fit
        highlight-current-row
        style="width: 100%;"
        @sort-change="sortChange">
        <el-table-column :label="$t('Product')" min-width="150px">
          <template slot-scope="scope">
            <el-input v-model="scope.row.product.name" disabled/>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Ordered Quantity')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.qty }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Receive Quantity')" min-width="150px" prop="receive">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.receive" :disabled="scope.row.qty==scope.row.total_received" @input="validQty(scope.row)"/>
            <!--<span>{{ scope.row.qty }}</span>-->
          </template>
        </el-table-column>
        <el-table-column :label="$t('Received')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.total_received }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('MRP')" min-width="150px" prop="mrp">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.product.mrp" />
          </template>
        </el-table-column>
        <el-table-column :label="$t('Target Price')" min-width="150px" prop="mrp">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.product.selling_price" readonly />
          </template>
        </el-table-column>
        <el-table-column :label="$t('Expired date')" min-width="250px" prop="expired_date">
          <template slot-scope="scope">
            <el-date-picker
              v-model="scope.row.product.expired_date"
              class="remove-dot"
              type="date"
              aria-required="true"
              value-format="yyyy-MM-dd"
              placeholder="Expired Date"/>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Select Warehouse')" min-width="150px" prop="warehouse_id">
          <template slot-scope="scope">
            <el-select v-model="temp.warehouse_id" placeholder="Select Warehouse" style="width: 100%" @change="getFilteredBranch">
              <el-option
                v-for="item in warehouses"
                :key="item.id"
                :label="item.name"
                :value="item.id"/>
            </el-select>
          </template>
        </el-table-column>
        <!--<el-table-column :label="$t('Select Branch')" min-width="150px" prop="branch_id">-->
        <!--<template slot-scope="scope">-->
        <!--<el-select v-model="temp.branch_id" placeholder="Select Branch" style="width: 100%">-->
        <!--<el-option-->
        <!--v-for="item in branches"-->
        <!--:key="item.branches.id"-->
        <!--:label="item.branches.name"-->
        <!--:value="item.branches.id"/>-->
        <!--</el-select>-->
        <!--</template>-->
        <!--</el-table-column>-->
        <el-table-column :label="$t('Select Branch')" min-width="150px" prop="branch_id">
          <template slot-scope="scope">
            <!--{{ branches }}-->
            <el-select v-model="temp.branch_id" placeholder="Select Branch" style="width: 100%">
              <el-option
                v-for="item in branches"
                :key="item.branches.id"
                :label="item.branches.name"
                :value="item.branches.id"/>
            </el-select>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleDeliver = false">{{ $t('table.cancel') }}</el-button>
        <el-button :disabled="create_data" type="primary" @click="createData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>
import { getPurchase, getVendor, getPurchaseConfig, makePayment, receiveProducts, getFilterByBranch, getFilterBy, lotReceive, getListsN } from '@/api/purchase'
import { getWarehouseByBranch } from '@/api/sales'
import { getShopProduct, getWarehouse, getFilteredBranch, getBranches } from '@/api/inventory'
import { getEmployees } from '@/api/hr'
import { transactionHeadLinePurchase, getAssetNominalAccounts, getAllPaymentMethod, getNominalRecordByType } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import CountTo from 'vue-count-to'
import pagination from 'laravel-vue-pagination'
import RecursiveNominalRecord from '../components/RecursiveNominalRecord';
import {getToken} from '@/utils/auth'
export default {
  name: 'Shipment',
  components: { pagination, CountTo, RecursiveNominalRecord },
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
      token:null,
      productlists:[],
      merchant:{},

      assetNominalAccounts: null,
      tableKey: 0,
      list: {},
      purchaseConfigList: [],
      create_data: true,
      statistic: {},
      vendors: null,
      vendor: null,
      myWarehouse: null,
      warehouses: [],
      branches: [],
      salesmanLists: null,
      salesman: null,
      orderNumbers: null,
      loading: false,
      orderNumber: null,
      results: null,
      selectedBranch: null,
      total: 0,
      chartOfAccount: {},
      paymentMethods: [],
      listLoading: true,
      notifications: null,
      listQuery: {
        page: 1,
        limit: 20,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: '+id'
      },
      methods: [{
        name: 'Cash',
        id: '1'
      }, {
        name: 'Check',
        id: '2'
      }
      ],
      tableData: [{
        product: 'iphone 8',
        PQty: '3',
        RQty: '0',
        received: '0'
      }, {
        product: 'iphone 10',
        PQty: '5',
        RQty: '0',
        received: '0'
      }
      ],
      importanceOptions: [1, 2, 3],
      sortOptions: [{ label: 'ID Ascending', key: '+id' }, { label: 'ID Descending', key: '-id' }],
      statusOptions: ['published', 'draft', 'deleted'],
      showReviewer: false,
      temp: {
        date: null,
        id: undefined,
        importance: 1,
        remark: '',
        timestamp: new Date(),
        title: '',
        type: '',
        status: 'published'
      },
      dialogPaymentFormVisible: false,
      dialogFormVisible: false,
      dialogFormVisibleReturn: false,
      dialogFormVisibleDeliver: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        addPayment: 'Add Payment',
        create: 'Create'
      },
      nominalConfigAccountHead: {
        payableAccount: null
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        Remarks: [{ required: true, message: 'Remarks is required', trigger: 'blur' }],
        payment_method: [{ required: true, message: 'Method is required', trigger: 'blur' }],
        amount: [{ required: true, message: 'Amount is required', trigger: 'blur' }],
        BankCreditControl: [{ required: true, message: 'BankCreditControl is required', trigger: 'blur' }],
        BankName: [{ required: true, message: 'BankName is required', trigger: 'blur' }],
        BankAccountName: [{ required: true, message: 'BankAccountName is required', trigger: 'blur' }],
        BankAccountNumber: [{ required: true, message: 'BankAccountNumber is required', trigger: 'blur' }],
        receive: [{ required: true, message: 'Receive Quantity is required', trigger: 'blur' }],
        CheckNumber: [{ required: true, message: 'CheckNumber is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  computed: {
  },
  created() {
    this.token=getToken()
    this.order=this.$route.params.order
    console.log('token-router',this.token, this.$route,this.$route.params)
    this.getProducts()
    /*
    this.getPurchaseConfigList()
    this.getPurchase()
    this.getVendors()
    this.getWarehouse()
    this.getAllPaymentMethod()
    this.getNominalRecordByType()
    // this.getEmployees()
    this.getAssetNominalAccounts()
    this.getListsN()
    */
  },
  methods: {
    getProducts() {
      var product_query = {}
      product_query.token = this.token
      product_query.page = 'all'
      product_query.search=''      
      console.log('Quarrey inside this.getProducts',product_query)
      getShopProduct(product_query).then(response => {
        var prods = response.data.data.product
        for(var k in prods)        
          this.productlists[prods[k].id]={...prods[k]}
        this.merchant = response.data.data.merchant
       // this.catagories = response.data.data.catagories
        console.log('Merchant=>productlists',this.merchant, this.productlists)
      })
    },
    getPurchaseConfigList() {
      this.listLoading = true
      getPurchaseConfig().then(response => {
        // console.log('saldsfdes config list', response.data.data)
        this.purchaseConfigList = response.data.data
        const accountPayable = this.purchaseConfigList.find(element => element.item_name_value === 'payableAccount')
        // console.log('Vat and Tax sfsdf',vatAndTaxObject)
        this.nominalConfigAccountHead.payableAccount = accountPayable.nominal_account_value
        this.listLoading = false
      })
    },
    getListsN() {
      this.listLoading = false
      getListsN().then(response => {
        this.notifications = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getAllPaymentMethod() {
      getAllPaymentMethod().then((res) => {
        if (res.data.code === 200) {
          this.paymentMethods = res.data.data.payment_methods
        }
      })
    },
    getNominalRecordByType() {
      this.listLoading = true
      getNominalRecordByType(2).then(response => {
        this.chartOfAccount = Array.isArray( response.data.data ) ? response.data.data[0] : []
        // console.log( ' now --------> ', response.data.data[0] )
        this.listLoading = false
      })
    },
    getAssetNominalAccounts() {
      setTimeout(() => {
        this.loading = false
        getAssetNominalAccounts().then(response => {
          this.assetNominalAccounts = response.data.data
        })
        this.listLoading = false
      }, 2 * 1000)
    },
    remoteMethod(query) {
      if (query !== '') {
        this.listLoading = true
        setTimeout(() => {
          this.loading = false
          getPurchase().then(response => {
            this.results = response.data.data
          })
          console.log('results ' + this.results)
          this.orderNumbers = this.results.filter(item => {
            return item.OurReference.toLowerCase()
              .indexOf(query.toLowerCase()) > -1
          })
        }, 200)
      } else {
        this.orderNumbers = []
      }
    },
    maxMin(min, max, data) {
      if (data < min || data > max) {
        data = data.slice(0, 2)
        console.log('splice')
      } else {
        console.log('okk' + data)
      }
    },
    filterByBranch(branch) {
      getFilterByBranch(branch).then(response => {
        this.list = response.data.data
        this.statistic = response.data.total
        this.branches = response.data.branches
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
      console.log(branch)
    },
    clearFilter() {
      this.vendor = null
      this.getPurchase()
    },
    filterBy(page, column, data) {
      getFilterBy(page+'&token='+this.token, column, data).then(response => {
        this.list = response.data
        this.statistic = response.data.total
        this.branches = response.data.branches
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
      // console.log(branch)
    },
    getVendors() {
      this.loading = false
      getVendor('all&token='+this.token).then(response => {
        this.vendors = response.data//.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getPurchase(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.loading = false
      if (this.vendor !== null) {
        this.filterBy(page, 'vendor_id', this.vendor)
      } else {
        getPurchase(page+'&token='+this.token).then(response => {
          this.list = response.data
          this.statistic = response.data.total
          this.branches = response.data.branches
          setTimeout(() => {
            this.listLoading = false
          }, 1.5 * 1000)
        })
      }
    },
    getEmployees() {
      setTimeout(() => {
        this.loading = false
        getEmployees().then(response => {
          this.salesmanLists = response.data.data
        })
      }, 1.5 * 1000)
    },
    getWarehouse() {
      this.loading = true
      getWarehouse().then(response => {
        this.warehouses = response.data.data
        console.log('wwwwwwwwwwwwwwwwwwwwwwwwwwwwwww===========', this.warehouses)
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getBranch() {
      getBranches().then(response => {
        this.branches = response.data.data
      })
    },
    // getSelectedBranch() {
    //   this.loading = true
    //   var data = '{"warehouse_id":"' + this.temp.warehouse_id + '"}'
    //   getFilteredBranch(data).then(response => {
    //     this.temp.test = response.data.data;
    //     this.branches = response.data.data;
    //     // this.temp.branch_id = this.branches[0].branch_id;
    //     setTimeout(() => {
    //       // this.listLoading = false
    //     }, 1.5 * 1000)
    //   })
    // },
    getFilteredBranch() {
      this.loading = true
      var data = '{"warehouse_id":"' + this.temp.warehouse_id + '"}'
      getFilteredBranch(data).then(response => {
        this.temp.test = response.data.data
        this.branches = response.data.data
        this.temp.branch_id = this.branches[0].branch_id
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getWarehouseByBranch(branch) {
      this.loading = false
      getWarehouseByBranch(branch).then(response => {
        this.warehouses = response.data.data
        this.myWarehouse = this.warehouses[0].id
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    handleFilter() {
      this.listQuery.page = 1
      this.getCustomerType()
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
        importance: 1,
        remark: '',
        timestamp: new Date(),
        title: '',
        status: 'published',
        type: ''
      }
    },
    handleCreate() {
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleCreateDeliver(row) {
      // this.temp.warehouse_id = null
      this.getFilteredBranch()
      this.getWarehouseByBranch(row.branch_id)
      this.temp = row.details
      this.temp = row.details
      this.dialogStatus = 'Deliver'
      this.dialogFormVisibleDeliver = true
    },
    handleCreateReturn(row) {
      // this.getWarehouseByBranch(row.branch_id)
      this.temp = row.details
      this.dialogFormVisibleReturn = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createData() {
      lotReceive(this.temp).then(() => {
        this.getPurchase()
        // this.getSelectedBranch();
        this.dialogFormVisibleDeliver = false
        this.$notify({
          title: 'Completed',
          message: 'Success',
          type: 'success',
          duration: 2000
        })
      })
    },
    validQty(row) {
      var receiveable = row.qty - row.total_received
      console.log(receiveable)
      if (row.receive <= receiveable) {
        this.create_data = false
      } else {
        // row.receive = row.receive - row.receive
        this.create_data = true
      }
    },
    createData1() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
          var data1 = '{"value":{"GoodsReceivedNoteName":null,"IsFullReceive":true,"PurchaseOrderId":"1","GRNDate":"2018-11-05T18:00:00.000Z","VendorDONumber":"343","VendorInvoiceNumber":"453","WarehouseId":"1"},"table":null,"action":"insert","antiForgery":"","params":{}}'
          var data = '{"value":{"GoodsReceivedNoteName":' + null + ',"IsFullReceive":' + true + ',"PurchaseOrderId":"' + this.temp.PurchaseOrderId + '","GRNDate":"' + this.temp.GRNDate + '","VendorDONumber":"' + this.temp.VendorDONumber + '","VendorInvoiceNumber":"' + this.temp.VendorInvoiceNumber + '","WarehouseId":"' + this.temp.WarehouseId + '"},"table":null,"action":"insert","antiForgery":"","params":{}}'
          CreateGoodsReceivedNote(data).then(() => {
            this.list.unshift(this.temp)
            this.dialogFormVisible = false
            this.$notify({
              title: '成功',
              message: '创建成功',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleAddPayment(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.temp.amount = this.temp.grand_total - this.temp.paid_amount
      this.dialogStatus = 'addPayment'
      this.dialogPaymentFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },

    CreatePayment() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          // var data = '{' +
          //   '"id":"' + this.temp.id + '",' +
          //   '"method":"' + this.temp.payment_method + '",' +
          //   '"BankCreditControl":"' + this.temp.BankCreditControl + '",' +
          //   '"is_manual":"' + true + '",' +
          //   '"TransactionType":"5",' +
          //   '"OurReference":"' + this.temp.OurReference + '",' +
          //   '"YourReference":"' + this.temp.YourReference + '",' +
          //   '"date":"' + this.temp.date + '",' +
          //   '"BankName":"' + this.temp.BankName + '",' +
          //   '"BankAccountName":"' + this.temp.BankAccountName + '",' +
          //   '"BankAccountNumber":"' + this.temp.BankAccountNumber + '",' +
          //   '"CheckNumber":"' + this.temp.CheckNumber + '",' +
          //   '"Remarks":"' + this.temp.Remarks + '",' +
          //   '"Description":"' + this.temp.payment_method + '",' +
          //   '"amount":"' + this.temp.amount + '"}'
          const payload = this.temp
          payload.PayableAccount = this.nominalConfigAccountHead.payableAccount
          transactionHeadLinePurchase(payload).then(response => {
            if (response.data.code === 200) {
              makePayment(this.temp).then(() => {
                this.getPurchase()
                this.dialogPaymentFormVisible = false
                this.$notify({
                  title: 'Completed',
                  message: 'Success',
                  type: 'success',
                  duration: 2000
                })
              })
              // console.log('resp' + response.data.success)
              // setTimeout(() => {
              //   this.listLoading = false
              //   // this.dialogPaymentFormVisible = true
              // }, 1.5 * 1000)
            }
          })
        }
      })
    },
    handleViewPayment() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const tempData = Object.assign({}, this.temp)
          var data1 = '{"value":{"GoodsReceivedNoteId":1,"GoodsReceivedNoteName":"00001#GRN","IsFullReceive":true,"PurchaseOrderId":1,"GRNDate":"2018-10-30T18:00:00.000Z","VendorDONumber":"2","VendorInvoiceNumber":"3222","WarehouseId":1},"action":"update","keyColumn":"GoodsReceivedNoteId","key":1,"table":null,"antiForgery":"","params":{}}'
          var data = '{"value":{"GoodsReceivedNoteId":' + tempData.GoodsReceivedNoteId + ',"GoodsReceivedNoteName":"' + tempData.GoodsReceivedNoteName + '","IsFullReceive":"' + tempData.IsFullReceive + '","PurchaseOrderId":"' + tempData.PurchaseOrderId + '","GRNDate":"' + tempData.GRNDate + '","VendorDONumber":"' + tempData.VendorDONumber + '","VendorInvoiceNumber":"' + tempData.VendorInvoiceNumber + '","WarehouseId":"' + tempData.WarehouseId + '"},"action":"update","keyColumn":"GoodsReceivedNoteId","key":' + tempData.GoodsReceivedNoteId + ',"table":null,"antiForgery":"","params":{}}'
          console.log(data1)
          console.log(data)
          updateGoodsReceivedNote(data).then(() => {
            for (const v of this.list) {
              if (v.GoodsReceivedNoteId === this.temp.GoodsReceivedNoteId) {
                const index = this.list.indexOf(v)
                this.list.splice(index, 1, this.temp)
                break
              }
            }
            this.dialogFormVisible = false
            this.$notify({
              title: '成功',
              message: '更新成功',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleUpdate(row) {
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
          const tempData = Object.assign({}, this.temp)
          var data1 = '{"value":{"GoodsReceivedNoteId":1,"GoodsReceivedNoteName":"00001#GRN","IsFullReceive":true,"PurchaseOrderId":1,"GRNDate":"2018-10-30T18:00:00.000Z","VendorDONumber":"2","VendorInvoiceNumber":"3222","WarehouseId":1},"action":"update","keyColumn":"GoodsReceivedNoteId","key":1,"table":null,"antiForgery":"","params":{}}'
          var data = '{"value":{"GoodsReceivedNoteId":' + tempData.GoodsReceivedNoteId + ',"GoodsReceivedNoteName":"' + tempData.GoodsReceivedNoteName + '","IsFullReceive":"' + tempData.IsFullReceive + '","PurchaseOrderId":"' + tempData.PurchaseOrderId + '","GRNDate":"' + tempData.GRNDate + '","VendorDONumber":"' + tempData.VendorDONumber + '","VendorInvoiceNumber":"' + tempData.VendorInvoiceNumber + '","WarehouseId":"' + tempData.WarehouseId + '"},"action":"update","keyColumn":"GoodsReceivedNoteId","key":' + tempData.GoodsReceivedNoteId + ',"table":null,"antiForgery":"","params":{}}'
          console.log(data1)
          console.log(data)
          updateGoodsReceivedNote(data).then(() => {
            for (const v of this.list) {
              if (v.GoodsReceivedNoteId === this.temp.GoodsReceivedNoteId) {
                const index = this.list.indexOf(v)
                this.list.splice(index, 1, this.temp)
                break
              }
            }
            this.dialogFormVisible = false
            this.$notify({
              title: '成功',
              message: '更新成功',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleDelete(row) {
      this.$notify({
        title: '成功',
        message: '删除成功',
        type: 'success',
        duration: 2000
      })
      const index = this.list.indexOf(row)
      this.list.splice(index, 1)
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
<style slot="scoped">
  .remove-dot{
    width: auto!important;
  }
  .big-modal>.el-dialog {
    width: 75%;
  }
</style>
<style rel="stylesheet/scss" lang="scss" scoped>
  .panel-group {
    margin-top: 18px;
    .card-panel-col{
      margin-bottom: 32px;
    }
    .card-panel {
      height: 108px;
      cursor: pointer;
      font-size: 12px;
      position: relative;
      overflow: hidden;
      color: #666;
      background: #fff;
      box-shadow: 4px 4px 40px rgba(100, 139, 212, 0.27);
      border-color: rgba(41, 41, 41, 0.97);
      &:hover {
        .card-panel-icon-wrapper {
          color: #fff;
        }
        .icon-people {
          background: #40c9c6;
        }
        .icon-message {
          background: #36a3f7;
        }
        .icon-money {
          background: #f4516c;
        }
        .icon-shopping {
          background: #34bfa3
        }
      }
      .icon-people {
        color: #40c9c6;
      }
      .icon-message {
        color: #36a3f7;
      }
      .icon-money {
        color: #f4516c;
      }
      .icon-shopping {
        color: #34bfa3
      }
      .card-panel-icon-wrapper {
        float: left;
        margin: 14px 0 0 14px;
        padding: 16px;
        transition: all 0.38s ease-out;
        border-radius: 6px;
      }
      .card-panel-icon {
        float: left;
        font-size: 48px;
      }
      .card-panel-description {
        float: right;
        font-weight: bold;
        margin: 26px;
        margin-left: 0px;
        .card-panel-text {
          line-height: 18px;
          color: rgba(0, 0, 0, 0.45);
          font-size: 16px;
          margin-bottom: 12px;
        }
        .card-panel-num {
          font-size: 20px;
        }
      }
    }
  }
</style>

