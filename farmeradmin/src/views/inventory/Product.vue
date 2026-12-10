<template>
  <div class="app-container">
    <el-row :gutter="40" class="panel-group">
      <el-col :xs="12" :sm="12" :lg="8" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper">
            <img src="./../../assets/total_amount.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">Total Buying</div>
            <count-to :start-val="0" :end-val="extra.total_buying_price" :duration="1600" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="8" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper ">
            <img src="./../../assets/total_amount.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">Total Selling</div>
            <count-to :start-val="0" :end-val="extra.total_selling_price" :duration="1200" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="8" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper">
            <img src="./../../assets/total_amount.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text"> MRP</div>
            <count-to :start-val="0" :end-val="extra.total_mrp" :duration="3200" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
    </el-row>
    <div class="filter-container" style="float: right;">
      <el-input :placeholder="$t('Search here')" v-model="search" style="width: 200px;" class="filter-item" />
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="getProduct()">Search</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="ClearSearch()">Clear Search</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreate">{{ $t('table.add') }}</el-button>
      <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button>
    </div>

    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list.product"
      border
      fit
      show-summary
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('ProductName')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }} in {{scope.row.unit.name}}</span>
        </template>
      </el-table-column>
      <!--<el-table-column :label="$t('Product type')" min-width="150px">-->
      <!--<template slot-scope="scope">-->
      <!--<span>{{ scope.row.product_type.name }}</span>-->
      <!--</template>-->
      <!--</el-table-column>-->
      <el-table-column :label="$t('Barcode')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.barcode }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Description')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.description }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Buying Price')" min-width="150px" prop="buying_price">
        <template slot-scope="scope">
          <span>{{ scope.row.buying_price }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Total Buying Price')" min-width="150px" prop="total_buying_price">
        <template slot-scope="scope">
          <span>{{ scope.row.total_buying_price }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Selling Price')" min-width="150px" prop="selling_price">
        <template slot-scope="scope">
          <span>{{ scope.row.selling_price }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('MRP')" min-width="150px" prop="mrp">
        <template slot-scope="scope">
          <span>{{ scope.row.mrp }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Available Quantity')" min-width="150px" prop="available_qty">
        <template slot-scope="scope">
          <span>{{ scope.row.available_qty }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Actual Quantity')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.actual_qty }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Hold')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.actual_qty - scope.row.available_qty }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Expired date')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.expired_date }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Re Order level')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.re_order_level }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Category')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.category">{{ scope.row.category.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Unit Of Measure')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.unit_of_measure">{{ scope.row.unit_of_measure.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Branch')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.branch">{{ scope.row.branch.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('warehouse')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.warehouse">{{ scope.row.warehouse.name }}</span>
        </template>
      </el-table-column>
      <!--<el-table-column :label="$t('Currency')" min-width="150px">-->
      <!--<template slot-scope="scope">-->
      <!--<span>{{ scope.row.currency.name }}</span>-->
      <!--</template>-->
      <!--</el-table-column>-->
      <el-table-column v-if="this.$store.getters.roles.includes('super_admin')" :label="$t('table.actions')" align="center" width="130" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
        </template>
      </el-table-column>
      <el-table-column label="Lot" align="center" width="130" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdateLot(scope.row.details)">Edit Lots</el-button>
          <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
        </template>
      </el-table-column>
    </el-table>

    <pagination :data="list" style="float:right;margin-top: 15px;" @pagination-change-page="getProduct"/>

    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="180px" style="width: 400px; margin-left:50px;">
        <!--{{temp}}-->
        <!--{{temp.unit_of_measure_id}}-->
        <el-form-item :label="$t('table.id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>

        <el-form-item :label="$t('ProductName')" prop="name">
          <el-input v-model="temp.name" placeholder="Product Name"/>
        </el-form-item>
        <el-form-item :label="$t('3D Model')" prop="barcode">
          <el-input v-model="temp.url_3d_model" placeholder="Barcode"/>
        </el-form-item>
        <!-- <el-form-item :label="$t('Barcode')" prop="barcode">
          <el-input v-model="temp.barcode" placeholder="Barcode"/>
        </el-form-item> -->
        <el-form-item :label="$t('Description')" prop="description">
          <el-input v-model="temp.description" placeholder="description"/>
        </el-form-item>
        <el-form-item label="Account to track sales" prop="nom_account_for_sales" v-if=" Object.keys(chartOfAccountForIncome).length > 0">
          <el-select v-model="temp.nom_account_for_sales" filterable placeholder="Chart of Accounts" class="tableLines">

            <RecursiveNominalRecord :node="{...chartOfAccountForIncome}" />
          </el-select>
        </el-form-item>
        <el-form-item label="Account to track purchase" v-if=" Object.keys(chartOfAccountForAssets).length > 0" prop="nom_account_for_purchase">
          <el-select v-model="temp.nom_account_for_purchase" filterable placeholder="Chart of Accounts" class="tableLines">

            <RecursiveNominalRecord :node="{...chartOfAccountForAssets}" />
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Buying Price')" prop="buying_price">
          <el-input v-model="temp.buying_price" type="number" placeholder="DefaultBuyingPrice"/>
        </el-form-item>
        <el-form-item :label="$t('Selling Price')" prop="selling_price">
          <el-input v-model="temp.selling_price" type="number" placeholder="DefaultSellingPrice"/>
        </el-form-item>
        <el-form-item :label="$t('MRP')" prop="mrp">
          <el-input v-model="temp.mrp" placeholder="MRP"/>
        </el-form-item>
        <el-form-item :label="$t('Re Order Level')" prop="re_order_level">
          <el-input v-model="temp.re_order_level" type="number" placeholder="Re Order Level"/>
        </el-form-item>
        <el-form-item :label="$t('Expired Date')" prop="expired_date" style="width: 100%">
          <el-date-picker
            v-model="temp.expired_date"
            class="remove-dot"
            type="date"
            aria-required="true"
            value-format="yyyy-MM-dd"
            placeholder="Expired Date"/>
        </el-form-item>
        <el-form-item :label="$t('Category')" prop="category_id">
          <el-select v-model="temp.category_id" placeholder="Select Category" style="width: 100%" @change="temp.category_id=temp.category_id">
            <el-option
              v-for="item in categories"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('product type')" prop="product_type_id">
          <el-select v-model="temp.product_type_id" placeholder="Select product type" style="width: 100%">
            <el-option
              v-for="item in productTypes"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('UOM')" prop="unit_of_measure_id">
          <el-select v-model="temp.unit_of_measure_id" placeholder="Select UOM" style="width: 100%">
            <el-option
              v-for="item in unitOfMeasures"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Warehouse')" prop="warehouse_id">
          <el-select v-model="temp.warehouse_id" placeholder="Select Warehouse" style="width: 100%" @change="getFilteredBranch">
            <el-option
              v-for="item in warehouses"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Branch')" prop="branch_id">
          <!--          {{branches[0].branches}}-->
          <el-select v-model="temp.branch_id" placeholder="Select Branch" style="width: 100%">
            <el-option
              v-for="item in branches"
              :key="item.branches.id"
              :label="item.branches.name"
              :value="item.branches.id"/>
          </el-select>
        </el-form-item>
        <!--<el-form-item :label="$t('Currency')" prop="currency_id">-->
        <!--<el-select v-model="temp.currency_id" placeholder="Select Currency">-->
        <!--<el-option-->
        <!--v-for="item in currency"-->
        <!--:key="item.id"-->
        <!--:label="item.name"-->
        <!--:value="item.id">-->
        <!--</el-option>-->
        <!--</el-select>-->
        <!--</el-form-item>-->
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogFormVisibleLot" title="Lot Update" width="80%">
      <el-table
        v-loading="listLoading"
        :data="lots"
        :key="tableKey"
        border
        fit
        highlight-current-row
        style="width: 100%;">
        <el-table-column :label="$t('Quantity')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.qty }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('MRP')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.mrp }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Lot')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.lot }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Expire Date')" min-width="150px" prop="expire_date">
          <template slot-scope="scope">
            <!--            <el-tag v-if="!scope.row.expire_date_edit" type="success">{{ scope.row.expire_date }}</el-tag>-->
            <el-date-picker
              v-model="scope.row.expire_date"
              class="remove-dot"
              type="date"
              aria-required="true"
              value-format="yyyy-MM-dd"
              placeholder="Expired Date"/>
            <el-button @click="updateLot(scope.row)">Save</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleLot = false">Close</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>
import { getSalesInvoiceConfig } from '@/api/sales'
import { getPurchaseConfig } from '@/api/purchase'
import RecursiveNominalRecord from '../components/RecursiveNominalRecord.vue'
import { getProduct, getCategory, getFilteredBranch, getProductType, getCurrency, getUnitOfMeasure, getWarehouse, getBranches, createProduct, updateProduct, updateLot } from '@/api/inventory'
import waves from '@/directive/waves' // Waves directive
import CountTo from 'vue-count-to'
import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import pagination from 'laravel-vue-pagination'
import { getDataNominalRecord, getNominalRecordByType } from "../../api/accounting";

export default {
  name: 'Product',
  components: { CountTo, pagination, RecursiveNominalRecord },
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
      search: '',
      tableKey: 0,
      extra: {
        total_buying_price: 0,
        total_selling_price: 0,
        total_mrp: 0
      },
      salesInvoiceConfigList: null,
      purchaseConfigList: null,
      categories: [],
      productTypes: [],
      currency: [],
      unitOfMeasures: [],
      warehouses: [],
      branches: [],
      // accounts: [],
      chartOfAccountForAssets: {},
      chartOfAccountForIncome: {},
      list: {},
      lots: [{}],
      total: 0,
      listLoading: true,
      listQuery: {
        page: 1,
        limit: 10,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: '+ProductId'
      },
      importanceOptions: [1, 2, 3],
      sortOptions: [{ label: 'ID Ascending', key: '+ProductId' }, { label: 'ID Descending', key: '-ProductId' }],
      statusOptions: ['published', 'draft', 'deleted'],
      showReviewer: false,
      temp: {
        category_id: null,
        nom_account_for_sales: null,
        nom_account_for_purchase: null,
        details: [{}]
      },
      dialogFormVisible: false,
      dialogFormVisibleLot: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        create: 'Create'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        // barcode: [{ required: true, message: 'Barcode is required', trigger: 'blur' }],
        description: [{ required: true, message: 'Description is required', trigger: 'blur' }],
        buying_price: [{ required: true, message: 'Buying price is required', trigger: 'blur' }],
        selling_price: [{ required: true, message: 'Selling price is required', trigger: 'blur' }],
        category_id: [{ required: true, message: 'Category is required', trigger: 'blur' }],
        nom_account_for_sales: [{ required: true, message: 'Nominal Account is required', trigger: 'blur' }],
        nom_account_for_purchase: [{ required: true, message: 'Nominal Account is required', trigger: 'blur' }],
        mrp: [{ required: true, message: 'MRP is required', trigger: 'blur' }],
        expired_date: [{ required: true, message: 'Expired Date is required', trigger: 'blur' }],
        product_type_id: [{ required: true, message: 'Product Type is required', trigger: 'blur' }],
        warehouse_id: [{ required: true, message: 'Warehouse is required', trigger: 'blur' }],
        branch_id: [{ required: true, message: 'Branch is required', trigger: 'blur' }],
        // currency_id: [{ required: true, message: 'Currency  is required', trigger: 'blur' }],
        re_order_level: [{ required: true, message: 'Re Order Level is required', trigger: 'blur' }],
        unit_of_measure_id: [{ required: true, message: 'Unit of measure is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  computed: {
    // filterProducts: function() {
    //   return this.list.product.filter((item) => {
    //     return item.name.toLowerCase().match(this.search.toLowerCase())
    //   })
    // }
  },
  created() {
    this.getProduct()
    this.getCategory()
    this.getUnitOfMeasure()
    this.getProductType()
    this.getCurrency()
    this.getWarehouse()
    this.getPurchaseConfigList()
    this.getSalesInvoiceConfigList()
    // this.getDataNominalRecord()
    this.getNominalRecordByForAssets()
    this.getNominalRecordByForIncome()
    // this.getFilteredBranch()
  },
  mounted: function() {
  },
  methods: {
    getCategory() {
      this.loading = true
      getCategory().then(response => {
        this.categories = response.data.data
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)
      })
    },

    // getDataNominalRecord() {
    //   this.listLoading = true
    //   getDataNominalRecord().then(response => {
    //     if (response.status === 200) {
    //       this.accounts = Array.isArray( response.data.data ) ? response.data.data : []
    //     }
    //     // this.accounts = response.data.data
    //     // console.log(this.chartOfAccount)
    //     this.listLoading = false
    //   })
    // },
    getNominalRecordByForIncome() {
      this.listLoading = true
      getNominalRecordByType(10).then(response => {
        this.chartOfAccountForIncome = Array.isArray(response.data.data) ? response.data.data[0] : []
        // console.log('Income sssssssssds=>', this.chartOfAccountForIncome)
        // console.log( ' now --------> ', response.data.data[0] )
        this.listLoading = false
      })
    },
    getNominalRecordByForAssets() {
      this.listLoading = true
      getNominalRecordByType(2).then(response => {
        this.chartOfAccountForAssets = Array.isArray(response.data.data) ? response.data.data[0] : []
        // console.log('Assets sssssssssss=>', this.chartOfAccountForAssets)
        // console.log( ' now --------> ', response.data.data[0] )
        this.listLoading = false
      })
    },
    getProductType() {
      this.loading = true
      getProductType().then(response => {
        this.productTypes = response.data.data
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getUnitOfMeasure() {
      this.loading = true
      getUnitOfMeasure().then(response => {
        this.unitOfMeasures = response.data.data
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getCurrency() {
      this.loading = true
      getCurrency().then(response => {
        this.currency = response.data.data
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getWarehouse() {
      this.loading = true
      getWarehouse().then(response => {
        this.warehouses = response.data.data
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
    getSelectedBranch() {
      this.loading = true
      var data = '{"warehouse_id":"' + this.temp.warehouse_id + '"}'
      getFilteredBranch(data).then(response => {
        this.temp.test = response.data.data
        this.branches = response.data.data
        // this.temp.branch_id = this.branches[0].branch_id;
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)
      })
    },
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
    getProduct(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.listLoading = true
      getProduct(page, this.search).then(response => {
        this.list = response.data.data
        this.extra = response.data.extra
        this.listLoading = false
        setTimeout(() => {
        }, 12.5 * 1000)
      })
    },
    ClearSearch() {
      this.search = ''
      this.getProduct()
    },
    handleFilter() {
      this.listQuery.page = 1
      this.getProduct()
    },
    sortChange(data) {
      const { prop, order } = data
      if (prop === 'ProductId') {
        this.sortByID(order)
      }
    },
    sortByID(order) {
      if (order === 'ascending') {
        this.listQuery.sort = '+ProductId'
      } else {
        this.listQuery.sort = '-ProductId'
      }
      this.handleFilter()
    },
    resetTemp() {
      this.temp = {
        category_id: null,
        nom_account_for_sales: null,
        nom_account_for_purchase: null,
        url_3d_model:null,
      }
    },
    handleCreate() {
      this.resetTemp()
      // console.log('add product')
      this.dialogStatus = 'create'
      const salesObj = this.salesInvoiceConfigList.find(element => element.item_name_value === 'salesIncome')
      this.temp.nom_account_for_sales = salesObj.nominal_account_value
      // console.log('receiving account',salesObj)
      const purchaseObj = this.purchaseConfigList.find(element => element.item_name_value === 'purchaseAccount')
      this.temp.nom_account_for_purchase = purchaseObj.nominal_account_value
      // console.log('receiving account',purchaseObj)
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    getSalesInvoiceConfigList() {
      this.listLoading = true
      getSalesInvoiceConfig().then(response => {
        // console.log('sales config list', response.data.data)
        this.salesInvoiceConfigList = response.data.data
        this.listLoading = false
      })
    },
    getPurchaseConfigList() {
      this.listLoading = true
      getPurchaseConfig().then(response => {
        // console.log('sales config list', response.data.data)
        this.purchaseConfigList = response.data.data
        this.listLoading = false
      })
    },
    createData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          // this.temp.mrp = 0
          // this.temp.expired_date = new Date('2000-01-10').toISOString().split('T')[0]
          // this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
          var data = '{"name":"' + this.temp.name + '",' +
            '"barcode":"' + this.temp.barcode + '",' +
            '"description":"' + this.temp.description + '",' +
            '"buying_price":"' + this.temp.buying_price + '",' +
            '"selling_price":"' + this.temp.selling_price + '",' +
            '"category_id":"' + this.temp.category_id + '",' +
            '"product_type_id":"' + this.temp.product_type_id + '",' +
            '"unit_of_measure_id":"' + this.temp.unit_of_measure_id + '",' +
            '"branch_id":"' + this.temp.branch_id + '",' +
            '"mrp":"' + this.temp.mrp + '",' +
            '"expired_date":"' + this.temp.expired_date + '",' +
            '"re_order_level":"' + this.temp.re_order_level + '",' +
            '"warehouse_id":"' + this.temp.warehouse_id + '",' +
            '"url_3d_model":"' + this.temp.url_3d_model + '",' +
            '"nom_account_for_sales":' + this.temp.nom_account_for_sales + ',' +
            '"nom_account_for_purchase":' + this.temp.nom_account_for_purchase + ',' +
            '"currency_id":"' + this.temp.currency_id + '"}'
          createProduct(data).then(() => {
            this.getProduct()
            this.dialogFormVisible = false
            this.$notify({
              title: 'Saved',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },

    handleUpdate(row) {
      // console.log('product lsdfdf',row)
      this.temp = Object.assign({}, row) // copy obj
      if (row.unit_of_measure) {
        this.temp.unit_of_measure_id = row.unit_of_measure.id
      }
      if (row.category) {
        this.temp.category_id = row.category.id
      }
      this.getSelectedBranch()
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleUpdateLot(details) {
      this.lots = details
      this.dialogFormVisibleLot = true
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"name":"' + this.temp.name + '",' +
            '"barcode":"' + this.temp.barcode + '",' +
            '"description":"' + this.temp.description + '",' +
            '"buying_price":"' + this.temp.buying_price + '",' +
            '"selling_price":"' + this.temp.selling_price + '",' +
            '"category_id":"' + this.temp.category_id + '",' +
            '"product_type_id":"' + this.temp.product_type_id + '",' +
            '"unit_of_measure_id":"' + this.temp.unit_of_measure_id + '",' +
            '"branch_id":"' + this.temp.branch_id + '",' +
            '"mrp":"' + this.temp.mrp + '",' +
            // '"expired_date":"' + this.temp.expired_date + '",' +
            '"re_order_level":"' + this.temp.re_order_level + '",' +
            '"warehouse_id":"' + this.temp.warehouse_id + '",' +
            '"url_3d_model":"' + this.temp.url_3d_model + '",' +
            '"nom_account_for_sales":' + this.temp.nom_account_for_sales + ',' +
            '"nom_account_for_purchase":' + this.temp.nom_account_for_purchase + ',' +
            '"currency_id":"' + this.temp.currency_id + '"}'
          updateProduct(data, this.temp.id).then(() => {
            this.getProduct()
            this.dialogFormVisible = false
            this.$notify({
              title: 'Saved',
              message: 'Successfully Updated',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    updateLot(row) {
      updateLot(row, row.id).then(() => {
        this.getProduct()
        this.$notify({
          title: 'Saved',
          message: 'Successfully Updated',
          type: 'success',
          duration: 2000
        })
      })
    },
    handleDelete(row) {
      this.$notify({
        title: 'Saved',
        message: 'Successfully Saved',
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
