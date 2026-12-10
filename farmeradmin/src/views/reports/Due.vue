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
            <count-to :start-val="0" :end-val="statistic.amount" :duration="1600" class="card-panel-num"/>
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
            <count-to :start-val="0" :end-val="statistic.vat" :duration="1200" class="card-panel-num"/>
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
            <count-to :start-val="0" :end-val="statistic.discount" :duration="3200" class="card-panel-num"/>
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
            <count-to :start-val="0" :end-val="statistic.total" :duration="3600" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
    </el-row>
    <div class="filter-container" style="display: grid;text-align: right">
      <div class="card-panel" style="float: right; margin-bottom: 20px;">
        <el-date-picker
          v-model="filterDate.start_date"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="Start Date"/>
        <el-date-picker
          v-model="filterDate.end_date"
          type="date"
          aria-required="true"
          value-format="yyyy-MM-dd"
          placeholder="End Date"/>
        <el-button size="medium" @click="searchSalesByDate">Search</el-button>
      </div>
      <div class="card-panel" style="float: right; margin-bottom: 20px;">
        <el-select
          v-model="orderNumber"
          :loading="loading"
          :remote-method="remoteMethod"
          filterable
          remote
          reserve-keyword
          placeholder="Search Orders"
          class="remove-dot"
          @change="filterBy('OurReference',orderNumber)">
          <el-option
            v-for="item in orderNumbers"
            :key="item.id"
            :label="item.OurReference"
            :value="item.OurReference"/>
        </el-select>
        <!--{{salesmanLists}}-->
        <el-select v-model="salesman" filterable placeholder="Select Salesman" class="statistic-select" @change="filterBy('salesman_id',salesman)">
          <el-option
            v-for="item in salesmanLists"
            :key="item.id"
            :label="item.first_name"
            :value="item.id"/>
        </el-select>
        <el-select v-model="customer" filterable placeholder="Select Customer" class="statistic-select" @change="filterBy('customer_id',customer)">
          <el-option
            v-for="item in customerLists"
            :key="item.id"
            :label="item.name"
            :value="item.id"/>
        </el-select>
        <!--        <el-select v-model="status" placeholder="Select Status" class="statistic-select" @change="filterBy('status',status)">-->
        <!--          <el-option-->
        <!--            v-for="status in statuses"-->
        <!--            :key="status.id"-->
        <!--            :label="status.title"-->
        <!--            :value="status.val"/>-->
        <!--        </el-select>-->
        <el-select v-model="selectedBranch" filterable placeholder="Select Branch" class="statistic-select" @change="filterBy('branch_id',selectedBranch)">
          <el-option
            v-for="item in branches"
            :key="item.id"
            :label="item.name"
            :value="item.id"/>
        </el-select>
        <!--      <el-select v-model="selectedBranch" placeholder="Select Branch" class="statistic-select" @change="filterByBranch(selectedBranch)">-->
        <!--        <el-option-->
        <!--          v-for="item in branches"-->
        <!--          :key="item.id"-->
        <!--          :label="item.name"-->
        <!--          :value="item.id"/>-->
        <!--      </el-select>-->
        <el-button size="medium" @click="clearFilter">Clear Filter</el-button>
      </div>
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
      <el-table-column :label="$t('Customer')" min-width="130px">
        <template slot-scope="scope">
          <span>{{ scope.row.customer.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Amount')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.cart_total }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('vat')" min-width="80px">
        <template slot-scope="scope">
          <span>{{ scope.row.tax }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Discount')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.discount_amount }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Grand Total')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.grand_total }}</span>
        </template>
      </el-table-column>
      <!--<el-table-column :label="$t('MRP')" min-width="100px">-->
      <!--<template slot-scope="scope">-->
      <!--<span>{{ scope.row.branch.name }}</span>-->
      <!--</template>-->
      <!--</el-table-column>-->
      <el-table-column :label="$t('status')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.status }}</span>
        </template>
      </el-table-column>

      <el-table-column :label="$t('table.actions')" align="center" width="160" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-dropdown>
            <el-button type="primary"> Action <i class="el-icon-arrow-down el-icon--right"/>
            </el-button>
            <el-dropdown-menu slot="dropdown">
              <router-link :to="'sales-list/view/'+scope.row.id" style="text-decoration: none">
                <el-dropdown-item>View</el-dropdown-item>
              </router-link>
              <el-dropdown-item>
                <span @click="handleAddPayment(scope.row)">Receive Payment</span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>
    <pagination :data="list" style="float:right;margin-top: 15px;" @pagination-change-page="getSales"/>
    <el-dialog :visible.sync="centerDialogVisible" title="Warning" width="30%" center>
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="top" label-width="150px">
        <el-form-item :label="$t('Delivery date')" prop="accepted_date">
          <el-date-picker
            v-model="temp.accepted_date"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="Accepted date"
            style="width: 100%"/>
        </el-form-item>
        <center><span>Do you want to Accept this order ?</span></center>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="centerDialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="ChangeAction('Accepted')">Accept</el-button>
      </div>
      <!--{{ temp.id }}-->
    </el-dialog>
    <el-dialog
      :visible.sync="centerDialogVisibleReject"
      title="Warning"
      width="30%"
      center>
      <center><span>Do you want to Reject this order ?</span></center>
      <!--{{ temp.id }}-->
      <span slot="footer" class="dialog-footer">
        <el-button @click="centerDialogVisibleReject = false">Cancel</el-button>
        <el-button type="primary" @click="ChangeAction('Rejected')">Confirm</el-button>
      </span>
    </el-dialog>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogPaymentFormVisible">
      <el-form ref="dataForm" :inline="true" :rules="rules" :model="temp" label-position="top" class="demo-form-inline" label-width="100px" style="width: 400px;display: inline;">
        <!--{{temp}}-->
        <!--<el-form-item label="Payment date">-->
        <!--<el-date-picker type="date" placeholder="Payment date" v-model="temp.date" ></el-date-picker>-->
        <!--        </el-form-item>-->
        <!--        <el-form-item label="Total Buying Price">-->
        <!--          <el-input v-model="temp.buying_total" class="remove-dot"/>-->
        <!--        </el-form-item>-->
        <el-form-item label="Amount">
          <el-input v-model="temp.amount=temp.grand_total-temp.paid_amount" :placeholder="temp.grand_total-temp.paid_amount" readonly="" class="remove-dot"/>
        </el-form-item>
        <el-form-item label="Remarks">
          <el-input v-model="temp.Remarks" placeholder="Remarks" class="remove-dot"/>
          <el-input v-model="temp.OurReference" type="hidden"/>
          <el-input v-model="temp.YourReference" type="hidden"/>
        </el-form-item>
        <!--{{temp.payment_method}}-->
        <el-form-item label="Payment Method" >
          <el-select v-model="temp.payment_method" placeholder="Select Payment Method">
            <el-option
              v-for="item in methods"
              :key="item.id"
              :label="item.name"
              :value="item.name"/>
          </el-select>
        </el-form-item>

        <template v-if="temp.payment_method=='Check'">
          <el-form-item label="Bank Name">
            <el-input v-model="temp.BankName" placeholder="Bank Name"/>
          </el-form-item>
          <el-form-item label="Account Name" >
            <el-input v-model="temp.BankAccountName" placeholder="Account Name"/>
          </el-form-item>
          <el-form-item label="Account Number">
            <el-input v-model="temp.BankAccountNumber" placeholder="Account Number"/>
          </el-form-item>
          <el-form-item label="Check Number" prop="CheckNumber">
            <el-input v-model="temp.CheckNumber" placeholder="Account Number"/>
          </el-form-item>
        </template>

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
    <el-dialog :visible.sync="dialogFormVisibleDeliver" title="Delivery">
      <el-select v-model="myWarehouse" filterable placeholder="Select Warehouse" style="width: 220px;float: right;margin-bottom: 20px;">
        <el-option
          v-for="item in warehouses"
          :key="item.id"
          :label="item.name"
          :value="item.id"/>
      </el-select>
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
        <el-table-column :label="$t('Sales Quantity')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.qty }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Delivery Quantity')" min-width="150px">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.receive" :disabled="scope.row.qty==scope.row.total_received"/>
            <!--<span>{{ scope.row.qty }}</span>-->
          </template>
        </el-table-column>
        <el-table-column :label="$t('Delivered')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.total_received }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleDeliver = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="createData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>
import { dueSales, getAllSales, receivePayment, getWarehouseByBranch, deliverProducts, getFilterByBranch, getFilterBy, ChangeAction, searchSalesByDateDue } from '@/api/sales'
import { getEmployees } from '@/api/hr'
import { transactionHeadLineSales } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import CountTo from 'vue-count-to'
import pagination from 'laravel-vue-pagination'
import { getCustomers } from '../../api/sales'
var moment = require('moment')
export default {
  name: 'Shipment',
  components: { CountTo, pagination },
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
      tableKey: 0,
      list: {},
      currentPage: null,
      statistic: {
        amount: 0,
        vat: 0,
        total: 0,
        discount: 0
      },
      meta: {},
      links: {},
      myWarehouse: null,
      warehouses: null,
      branches: null,
      salesmanLists: null,
      customerLists: null,
      status: null,
      statuses: [
        {
          id: 1,
          title: 'Paid',
          val: 'Paid'
        },
        {
          id: 1,
          title: 'Partial Paid',
          val: 'Partial Paid'
        },
        {
          id: 2,
          title: 'Pending',
          val: 'Pending'
        },
        {
          id: 3,
          title: 'Accepted',
          val: 'Accepted'
        },
        {
          id: 4,
          title: 'Rejected',
          val: 'Rejected'
        }
      ],
      customer: null,
      salesman: null,
      orderNumbers: null,
      loading: false,
      orderNumber: null,
      results: null,
      selectedBranch: null,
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
        id: undefined,
        importance: 1,
        remark: '',
        timestamp: new Date(),
        title: '',
        type: '',
        accepted_date: null,
        status: 'published'
      },
      filterDate: {
        start_date: moment().startOf('month').format('YYYY-MM-DD'),
        end_date: moment().endOf('month').format('YYYY-MM-DD')
      },
      dialogPaymentFormVisible: false,
      dialogFormVisible: false,
      dialogFormVisibleReturn: false,
      dialogFormVisibleDeliver: false,
      centerDialogVisible: false,
      centerDialogVisibleReject: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        addPayment: 'Add Payment',
        create: 'Create'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        accepted_date: [{ required: true, message: 'Accepted date is required', trigger: 'blur' }],
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        title: [{ required: true, message: 'title is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  created() {
    this.searchSalesByDate()
    this.getEmployees()
    this.getCustomerLists()
  },
  methods: {
    handleCurrentChange(val) {
      console.log('next page ' + this.meta.path + '?page=' + val)
    },
    remoteMethod(query) {
      if (query !== '') {
        // this.listLoading = true
        setTimeout(() => {
          // this.loading = false
          getAllSales().then(response => {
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
    searchSalesByDate() {
      this.listLoading = true
      searchSalesByDateDue(this.filterDate.start_date, this.filterDate.end_date, true).then(response => {
        this.list = response.data.data.sales
        this.statistic = response.data.data.total
        this.branches = response.data.data.branches
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    filterByBranch(branch) {
      this.salesman = null
      this.orderNumber = null
      this.salesman = null
      this.status = null
      this.customer = null

      this.listLoading = true
      getFilterByBranch(branch).then(response => {
        this.list = response.data
        this.statistic = response.data.total
        this.branches = response.data.branches
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
      console.log(branch)
    },
    clearFilter() {
      this.orderNumber = null
      this.salesman = null
      this.selectedBranch = null
      this.status = null
      this.customer = null
      this.getSales()
    },
    filterBy(column, data) {
      if (column === 'OurReference') {
        this.selectedBranch = null
        this.salesman = null
        this.status = null
        this.customer = null
      }
      if (column === 'salesman_id') {
        this.selectedBranch = null
        this.orderNumber = null
        this.status = null
        this.customer = null
      }
      if (column === 'branch_id') {
        this.orderNumber = null
        this.salesman = null
        this.customer = null
        this.status = null
      }
      if (column === 'customer_id') {
        this.selectedBranch = null
        this.orderNumber = null
        this.salesman = null
        this.status = null
      }
      this.listLoading = true
      const responce = {
        column,
        data,
        filterDate: this.filterDate,
        isDue: true
      }
      getFilterBy(responce).then(response => {
        console.log(response.data.data)
        this.list = response.data.data.sales
        this.statistic = response.data.data.total
        this.branches = response.data.data.branches
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
      // console.log(branch)
    },
    getSales(page) {
      if (typeof page === 'undefined') {
        page = 1
      }

      // this.$http.get('/categories?page=' + page)
      //   .then(response => {
      //     return response.json();
      //   }).then(data => {
      //   this.laravelData = data;
      // })
      this.listLoading = true
      dueSales(page).then(response => {
        this.list = response.data.data.sales
        this.statistic = response.data.data.total
        this.branches = response.data.data.branches
        // this.links = response.data.links
        // this.meta = response.data.meta
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getEmployees() {
      getEmployees().then(response => {
        this.salesmanLists = response.data.data
      })
    },
    getCustomerLists() {
      getCustomers().then(response => {
        this.customerLists = response.data.data.customer
      })
    },
    getWarehouseByBranch(branch) {
      this.listLoading = true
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
      console.log('row.branch_id ' + row.branch_id)
      if (row.branch_id) {
        this.getWarehouseByBranch(row.branch_id)
      }
      this.temp = row.details
      this.dialogStatus = 'Deliver'
      this.dialogFormVisibleDeliver = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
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
      deliverProducts(this.temp).then(() => {
        this.getSales()
        this.dialogFormVisibleDeliver = false
        this.$notify({
          title: 'Completed',
          message: 'Success',
          type: 'success',
          duration: 2000
        })
      })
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
              title: 'Completed',
              message: 'Success',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleAddPayment(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'addPayment'
      this.dialogPaymentFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleAccept(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'addPayment'
      this.centerDialogVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleReject(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'addPayment'
      this.centerDialogVisibleReject = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },

    CreatePayment() {
      var data = '{' +
        '"id":"' + this.temp.id + '",' +
        '"method":"' + this.temp.payment_method + '",' +
        '"TransactionType":"3",' + // TransactionType sales
        '"OurReference":"' + this.temp.OurReference + '",' +
        '"YourReference":"' + this.temp.YourReference + '",' +
        '"date":"' + this.temp.date + '",' +
        '"BankName":"' + this.temp.BankName + '",' +
        '"BankAccountName":"' + this.temp.BankAccountName + '",' +
        '"BankAccountNumber":"' + this.temp.BankAccountNumber + '",' +
        '"CheckNumber":"' + this.temp.CheckNumber + '",' +
        '"Remarks":"' + this.temp.Remarks + '",' +
        '"Description":"' + this.temp.payment_method + '",' +
        '"buying_total":"' + this.temp.buying_total + '",' +
        '"amount":"' + this.temp.amount + '"}'
      transactionHeadLineSales(data).then(response => {
        if (response.data.success === true) {
          receivePayment(data).then(() => {
            this.getSales()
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
    },

    ChangeAction(action) {
      if (this.temp.accepted_date === undefined) {
        this.temp.accepted_date = null
        var data = '{' +
          '"id":"' + this.temp.id + '",' +
          '"date":"' + this.temp.accepted_date + '",' +
          '"status":"' + action + '"}'
        ChangeAction(data).then(response => {
          if (response.data.success === true) {
            this.getSales()
            if (action === 'Rejected') {
              this.centerDialogVisibleReject = false
            } else {
              this.centerDialogVisible = false
              this.$router.push({ path: this.redirect || 'sales-list/view/' + this.temp.id })
            }
            this.$notify({
              title: 'Completed',
              message: 'Success',
              type: 'success',
              duration: 2000
            })
          }
        })
      } else {
        this.$refs['dataForm'].validate((valid) => {
          if (valid) {
            var data = '{' +
              '"id":"' + this.temp.id + '",' +
              '"date":"' + this.temp.accepted_date + '",' +
              '"status":"' + action + '"}'
            ChangeAction(data).then(response => {
              if (response.data.success === true) {
                this.getSales()
                if (action === 'Rejected') {
                  this.centerDialogVisibleReject = false
                } else {
                  this.centerDialogVisible = false
                  this.$router.push({ path: this.redirect || 'sales-list/view/' + this.temp.id })
                }
                this.$notify({
                  title: 'Completed',
                  message: 'Success',
                  type: 'success',
                  duration: 2000
                })
              }
            })
          }
        })
      }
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
              title: 'Completed',
              message: 'Success',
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
              title: 'Completed',
              message: 'Success',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleDelete(row) {
      this.$notify({
        title: 'Completed',
        message: 'Deleted',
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
<style>
  .remove-dot{
    width: auto!important;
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

