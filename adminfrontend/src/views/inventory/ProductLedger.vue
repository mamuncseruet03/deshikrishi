<template>
  <div class="app-container">
    <h1 class="contents-header__title">{{ $t('inventoryProductLedger.header_title') }}</h1>
    <p class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('inventoryProductLedger.header_tag') }}</p>
    <div class="filter-container" style="display: grid;text-align: right">
      <div class="card-panel" style="float: right; margin-bottom: 0px;">


        <div class="filter-container" style="float: right;">
          <el-input :placeholder="$t('inventoryProduct.search')" v-model="search" style="width: 200px;"
            class="filter-item" />
          <el-button class="filter-item background_color_button" style="margin-left: 10px;"
            icon="el-icon-search" @click="getProduct()">{{ $t('inventoryProduct.button_search') }}</el-button>
          <el-button class="filter-item background_color_button" style="margin-left: 10px;"
            icon="el-icon-search" @click="ClearSearch()">{{ $t('inventoryProduct.button_clearSearch') }}</el-button>
          <!-- <el-button class="filter-item" style="margin-left: 10px; background-color: #00b12c; color: white;"
            icon="el-icon-plus" @click="handleCreate2()">{{ $t(' Add Product Ledger') }}</el-button> -->

          <!-- <el-button class="filter-item" v-print="'#printThis'" style="margin-left: 10px; background-color: #00b12c; color: white;"
            icon="el-icon-tickets">

            {{ $t('inventoryProductLedger.button_print') }}
          </el-button> -->
        </div>


      </div>
    </div>

    <!-- "list.data.filter(data => !search || data.product.name.toLowerCase().includes(search.toLowerCase()))" -->
    <div class="" v-if="!showDetails"><!-- Show Table Start -->
      <!-- <el-collapse v-model="activeName" accordion @change="handleCollapseChange"> -->

      <!-- <el-input v-model="search" size="mini" :placeholder="$t('inventoryProductLedger.typetosearch')">
        <el-button slot="append" icon="el-icon-search"
          @click="searchledger()">{{ $t('inventoryProductLedger.searchinall') }}</el-button>
      </el-input> -->

      <el-table v-loading="listLoading" :key="tableKey" :data="list.data" border fit highlight-current-row
        style="width: 100%;">
        <!-- <el-table-column type="expand">
            <template slot-scope="props">
              <div style="padding:4px; background-color: cadetblue;">
                <div style="width:100%">
                  <div style="float:left">
                    {{$t('inventoryProductLedger.select_warehouse')}}
                    <el-select v-model="props.row.value2" clearable :placeholder="$t('inventoryProductLedger.placeholder_select')">
                      <el-option
                        v-for="item in warehouses"
                        :key="item.id"
                        :label="item.name"
                        :value="item.id">
                        <span style="float: left">{{ item.name }}</span>
                        <span style="float: right; color: #8492a6; font-size: 13px">{{ item.address }}</span>
                      </el-option>
                    </el-select>
                  </div>
                  <div style="float:right">
                    {{$t('inventoryProductLedger.select_branch')}}
                    <el-select v-model="props.row.value1" clearable :placeholder="$t('inventoryProductLedger.placeholder_select')">
                      <el-option
                        v-for="item in branches"
                        :key="item.id"
                        :label="item.name"
                        :value="item.id">
                        <span style="float: left">{{ item.name }}</span>
                        <span style="float: right; color: #8492a6; font-size: 13px">{{ item.address }}</span>
                      </el-option>
                    </el-select>
                  </div>
                </div>
                <el-table
                  :key="tableKey"
                  :data="props.row.details.filter(data => (!props.row.value1 || data.branch_id ==props.row.value1) && (!props.row.value2 || data.warehouse_id ==props.row.value2))" 
                  border
                  fit
                  highlight-current-row
                  style="width: 100%;background-color: rgb(146, 146, 187);"
                  >
                  <el-table-column :label="$t('inventoryProductLedger.lot_number')" :prop="'lot_'+detaildata.id" align="left" min-width="120px">
                    <template slot-scope="scope2">
                      {{scope2.row.is_opening_stock==true?'Opening Stock':scope2.row.lot}}
                    </template> 
                  </el-table-column>
                  <el-table-column :label="$t('inventoryProductLedger.warehouse')" :prop="'wh_'+detaildata.id" align="left" min-width="120px">
                    <template slot-scope="scope2">
                      {{scope2.row.warehouse_id>0?scope2.row.warehouse.address +', '+scope2.row.warehouse.city :'MAIN'}}
                    </template> 
                  </el-table-column> 
                  <el-table-column :label="$t('inventoryProductLedger.branch')" :prop="'br_'+detaildata.id" align="left" min-width="120px">
                    <template slot-scope="scope2">
                      {{scope2.row.branch_id>0?scope2.row.branch.name :'MAIN'}}
                    </template> 
                  </el-table-column>
                  <el-table-column :label="$t('inventoryProductLedger.first_received_date')" :prop="'frd_'+detaildata.id" align="left" min-width="120px">
                    <template slot-scope="scope2">
                      {{scope2.row.created_at}}
                    </template> 
                  </el-table-column> 
                  <el-table-column :label="$t('inventoryProductLedger.instock')" :prop="'qty_'+detaildata.id" align="left" min-width="100px">
                    <template slot-scope="scope2">
                      {{scope2.row.qty}}
                    </template> 
                  </el-table-column> 
                  <el-table-column :label="$t('inventoryProductLedger.action')" align="left" min-width="100px">
                    <template slot-scope="scope2">
                      <el-button size="mini" type="primary" @click="details(scope2.row,props.row.product.name)">{{ $t('inventoryProductLedger.branch_action_details') }}</el-button>
                    </template> 
                  </el-table-column>  
                </el-table>
              </div>
            </template>
          </el-table-column> -->
        <el-table-column :label="$t('')" prop="id" align="left" width="60px">
          <template slot-scope="scope">
            <div style="width:40px;padding:5px;border-color: #e7e7e7;border-style: solid;border-width: 1px;"><img
                :src="scope.row.product.thumbnail" width="30px" height="30px" /></div>
          </template>
        </el-table-column>
        <el-table-column :label="$t('inventoryProductLedger.header_productName')" prop="id" align="left"
          min-width="180px">
          <template slot-scope="scope">
            {{ scope.row.product.name }}{{ printme('row now=', scope.row) }}
          </template>
        </el-table-column>
        <el-table-column :label="$t('inventoryProductLedger.header_SKU')" prop="id" align="left" min-width="60px">
          <template slot-scope="scope">
            {{ scope.row.product.sku }}
          </template>
        </el-table-column>

        <el-table-column v-if="is_admin" :label="$t('Merchant Name')" prop="id" sortable="custom" align="left"
          min-width="60px">
          <template slot-scope="scope">
            <span>{{ getmerchant(scope.row.merchant) }}</span>
          </template>
        </el-table-column>

        <el-table-column :label="$t('inventoryProductLedger.header_InStock')" min-width="160px">
          <template slot-scope="scope">
            <span>{{ scope.row.qty }}</span>
          </template>
        </el-table-column>

        <el-table-column :label="$t('inventoryProduct.actions')" align="center" width="180px"
          class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button size="mini" style=" width: 70px; background-color: white; color: gray;" icon="el-icon-edit"
              @click="productLedgerEdit(scope.row)">{{
                $t('inventoryProduct.actions_edit') }}</el-button>

            <!-- <el-button size="mini" v-print="'#printThis'" style=" width: 70px; background-color: white; color: gray;"
icon="el-icon-tickets" >

            {{ $t('inventoryProductLedger.button_print') }}
          </el-button> -->

            <el-button size="mini" style=" width: 70px; background-color: white; color: gray;" icon="el-icon-delete"
              @click="productLedgerDelete(scope.row)">{{
                $t('inventoryProduct.action_delete') }}</el-button>
          </template>
        </el-table-column>

      </el-table>
      <pagination :data="list" :limit="10" style="float:right;margin-top: 15px;"
        @pagination-change-page="searchProductLedgerByDate" />
    </div> <!-- Show Table End -->
    <!-- <div class="container-fluid" v-else>
      <el-button type="success" @click="showDetails=false">{{ $t('Return') }}</el-button>
      <div style="width:100%;text-align:center;"><b>{{detaildata.product.name}}</b></div>
      <div style="padding:4px; background-color: cadetblue;">
                <div style="width:100%">
                  <div style="float:left">
                    Select WareHouse
                    <el-select v-model="detaildata.value2" clearable placeholder="Select">
                      <el-option
                        v-for="item in warehouses"
                        :key="item.id"
                        :label="item.name"
                        :value="item.id">
                        <span style="float: left">{{ item.name }}</span>
                        <span style="float: right; color: #8492a6; font-size: 13px">{{ item.address }}</span>
                      </el-option>
                    </el-select>
                  </div>
                  <div style="float:right">
                    Select Branch
                    <el-select v-model="detaildata.value1" clearable placeholder="Select">
                      <el-option
                        v-for="item in branches"
                        :key="item.id"
                        :label="item.name"
                        :value="item.id">
                        <span style="float: left">{{ item.name }}</span>
                        <span style="float: right; color: #8492a6; font-size: 13px">{{ item.address }}</span>
                      </el-option>
                    </el-select>
                  </div>
                </div>
                <el-table
                  :key="tableKey"
                  :data1="detaildata.details"
                  :data="detaildata.details.filter(data => (!detaildata.value1 || data.branch_id ==detaildata.value1) && (!detaildata.value2 || data.warehouse_id ==detaildata.value2))" 
                  border
                  fit
                  highlight-current-row
                  style="width: 100%;background-color: rgb(146, 146, 187);"
                  >
                  <el-table-column :label="$t('Lot Number')" :prop="'lot_'+detaildata.id" align="left" min-width="120px">
                    <template slot-scope="scope2">
                      {{scope2.row.is_opening_stock==true?'Opening Stock':scope2.row.lot}}
                    </template> 
                  </el-table-column>
                  <el-table-column :label="$t('Warehouse')" :prop="'lot_'+detaildata.id" align="left" min-width="120px">
                    <template slot-scope="scope2">
                      {{scope2.row.warehouse_id>0?scope2.row.warehouse.address +', '+scope2.row.warehouse.city :'MAIN'}}
                    </template> 
                  </el-table-column> 
                  <el-table-column :label="$t('Branch')" :prop="'br_'+detaildata.id" align="left" min-width="120px">
                    <template slot-scope="scope2">
                      {{scope2.row.branch_id>0?scope2.row.branch.name :'MAIN'}}
                    </template> 
                  </el-table-column>
                  <el-table-column :label="$t('First Received Date')" :prop="'frd_'+detaildata.id" align="left" min-width="120px">
                    <template slot-scope="scope2">
                      {{scope2.row.created_at}}
                    </template> 
                  </el-table-column> 
                  <el-table-column :label="$t('In Stock')" :prop="'qty_'+detaildata.id" align="left" min-width="100px">
                    <template slot-scope="scope2">
                      {{scope2.row.qty}}
                    </template> 
                  </el-table-column> 
                  <el-table-column :label="$t('Action')" align="left" min-width="100px">
                    <template slot-scope="scope2">
                      <el-button size="mini" type="primary" @click="details(scope2.row,detaildata.product.name)">Details</el-button>
                    </template> 
                  </el-table-column>  
                </el-table> 
                
       </div>
    </div> -->
    <el-dialog width="90%" :title='"Product: " + lotdetails.productname + " in Lot: " + lotdetails.lotname'
      :visible.sync="dialogdetails.visible">
      <el-table v-show="!changing" :key="tableKey" :data="lotdetails.stock_barcodes" v-loading="dialogdetails.loading"
        border fit highlight-current-row style="width: 100%;background-color: rgb(32, 32, 151);">
        <el-table-column :label="$t('Barcode')" align="left" min-width="130px">
          <template slot-scope="scoped">
            {{ scoped.row.barcode }}
          </template>
        </el-table-column>
        <el-table-column :label="$t('Quantity')" align="left" min-width="80px">
          <template slot-scope="scoped">
            <input type=number style="width:100%" v-model="scoped.row.qty" />
          </template>
        </el-table-column>
        <el-table-column :label="$t('Selling Price')" align="left" min-width="100px">
          <template slot-scope="scoped">
            <input type=number style="width:100%" v-model="scoped.row.selling_price" />
          </template>
        </el-table-column>
        <el-table-column :label="$t('Buying Price')" align="left" min-width="100px">
          <template slot-scope="scoped">
            <input type=number style="width:100%" v-model="scoped.row.buying_price" />
          </template>
        </el-table-column>
        <el-table-column :label="$t('Discount %')" align="left" min-width="100px">
          <template slot-scope="scoped">
            <input type=number style="width:100%" v-model="scoped.row.discount_percent" />
          </template>
        </el-table-column>
        <el-table-column :label="$t('Attributes')" align="left" min-width="240px">
          <template slot-scope="scoped">
            {{ showcommaattributes(scoped.row.attributes) }}
          </template>
        </el-table-column>
        <el-table-column :label="$t('Action')" align="left" min-width="100px">
          <template slot-scope="scoped">
            <el-button size="medium" @click="changeprices(scoped.row)">Change</el-button>
          </template>
        </el-table-column>
      </el-table>
      <span v-show="changing">Please Wait.<br>Data Saving .........</span>
      <div v-show="false" id="bcrpr">
        <div v-for=" barcode in lotdetails.stock_barcodes" style="display: flex;">
          <!-- <VueBarcode 
              width="2" height='20' 
              fontSize="11"
              :text="barcode.barcode+' '+lotdetails.productname+':'+barcode.selling_price+'Tk '+showattributesvalue(barcode.attributes)"
              :value="barcode.barcode"
              >
              Barcode View not supported by the software.
            </VueBarcode> -->
          <VueBarcode :text="lotdetails.productname + ':' + barcode.selling_price + 'Tk '" :value="barcode.barcode">
            Barcode View not supported by the software.
          </VueBarcode>
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogdetails.visible = false">{{ $t('table.cancel') }}</el-button>
        <el-button @click="print_barcode_id_bcrpr()">{{ $t('print Barcode') }}</el-button>
      </div>
    </el-dialog>
    <!-- add stock -->
    <el-dialog title="Add Stock" :visible.sync="dialogAddOpeningStatus" width="60%">
      <!-- select Ware House -->
      <div v-if="dialogAddOpeningStatus">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>Select Ware House</span>
          </div>
          <el-select v-model="selectedwarehouse.id" placeholder="Select Ware House" @change="onselec_Warehouse">
            <el-option style="width:100%" v-for="waerehouse in warehouses" :key="waerehouse.id"
              :label="getwarehouseaddress(waerehouse.id)" :value="waerehouse.id"></el-option>
          </el-select>
        </el-card>
      </div>
      <span v-if="selectedwarehouse.id" style="color:red; font-size: larger;">Warehouse:
        {{ getwarehouseaddress(selectedwarehouse.id) }}</span>
      <addopeningstock v-if="dialogAddOpeningStatus && warehouse_selected" :optemp="productTemp" store=""
        :stock="current_stock" @close="dialogAddOpeningStatus = false" @add="addtoopeningstock" />

      <!-- v-if="dialogAddOpeningStatus && warehouse_selected" -->
    </el-dialog>
  </div>
</template>

<style lang="scss">
.table.custom th,
.table td {
  padding: 0 5px;
  font-size: 12px;
}

.table.custom {
  .pd-remove {
    padding: 0 !important;
  }

  tr {
    &:first-child {
      background: none !important;
    }

    &:nth-child(odd) {
      background: rgba(0, 0, 0, 0.05);
    }
  }
}

.salesReport {
  background: #fcfdd6;
  padding: 15px 30px;
  border-radius: 5px;
  display: flex;
  height: 56px;
  justify-content: space-between;
}

.salesName {
  background: #fcfdd6;
  padding: 15px 30px;
  border-bottom: 1px solid #c5c5c5;
}

.salesReport svg {
  width: 51px;
  height: 51px;
}

.salesReport .el-progress__text {
  font-size: 12px !important;
}

.salesReport .el-progress--circle .el-progress__text {
  top: 50%;
  left: -27%;
}

.text {
  font-size: 14px;
}

.item {
  margin-bottom: 18px;
}

.item2,
.item3 {
  margin-bottom: 18px;
  margin-top: 10px;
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
  width: 100%;
  margin-bottom: 40px;
}

.remove-dot {
  width: auto !important;
}

.el-input-number--medium {
  width: 100%;
  line-height: 34px;
}
</style>
<script>
import { searchProductLedgerByDate } from '@/api/sales'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import CountTo from 'vue-count-to'
import pagination from 'laravel-vue-pagination'
import { getCustomers } from '../../api/sales'
import { mapGetters } from 'vuex'
import { postJson, getPage } from '@/api/general'
import { getToken, getusertype } from '@/utils/auth'
import { getWarehouse, getBranch } from '@/api/inventory'
import addopeningstock from '@/views/components/addopeningstock'
var moment = require('moment')
import VueBarcode from 'vue-barcode'
export default {
  name: 'Shipment',
  components: { VueBarcode, CountTo, pagination, addopeningstock },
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
      branches: [],
      selectedwarehouse: { id: null },
      current_warehouseaddress: '',
      productcategories: [],
      productTemp: {},
      warehouses: [],
      dialogAddOpeningStatus: false,
      warehouse_selected: false,
      search: null,
      showDetails: false,
      detaildata: [],
      activeNames: [],
      activeName: null,
      showTotal: false,
      listLength: '',
      tableKey: 0,
      list: {},
      currentPage: null,
      statistic: {
        amount: 0,
        vat: 0,
        total: 0,
        discount: 0
      },
      superAdmin: this.$store.getters.roles.includes('super_admin'),
      showPaymentForm: false,
      meta: {},
      links: {},
      showDeliverBtn: false,
      myWarehouse: null,
      warehouses: null,
      branches: null,
      salesmanLists: null,
      customerLists: null,
      status: null,
      isDue: false,
      filterColumn: {
        status: null,
        OurReference: null,
        customer_id: null,
        salesman_id: null,
        branch_id: null
      },
      branch_id: '',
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
        },
        {
          id: 5,
          title: 'Due',
          val: 'Due'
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
      SumTotalAmount: 0,
      temp: {
        id: undefined,
        importance: 1,
        remark: '',
        timestamp: new Date(),
        title: '',
        type: '',
        showTotal: false,
        accepted_date: null
      },
      filterDate: this.$store.getters.filterDate,
      dialogPaymentFormVisible: false,
      dialogFormVisible: false,
      dialogFormVisibleReturn: false,
      dialogFormVisibleDeliver: false,
      centerDialogVisible: false,
      dueDialogVisible: false,
      centerDialogVisibleReject: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        addPayment: 'Add Payment',
        create: 'Create'
      },
      dialogPvVisible: false,
      pvData: [],
      totalQuantity: '',
      grandTotal: '',
      rules: {
        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        accepted_date: [{ required: true, message: 'Accepted date is required', trigger: 'blur' }],
        amount: [{ required: true, message: 'Amount is required', trigger: 'blur' }],
        Remarks: [{ required: true, message: 'Remarks is required', trigger: 'blur' }],
        payment_method: [{ required: true, message: 'Remarks is required', trigger: 'change' }],
        BankName: [{ required: true, message: 'Bank Name is required', trigger: 'blur' }],
        BankAccountNumber: [{ required: true, message: 'Bank Account Number is required', trigger: 'blur' }],
        CheckNumber: [{ required: true, message: 'Check Number is required', trigger: 'blur' }],
        title: [{ required: true, message: 'title is required', trigger: 'blur' }]
      },
      downloadLoading: false,
      is_admin: false,
      token: null,
      lotdetails: {},
      dialogdetails: {
        visible: false,
        loading: true,
      },
      changing: false,
    }
  },
  created() {
    this.token = getToken()
    if (getusertype() == 'Admin') {
      this.is_admin = true
      this.searchProductLedgerByDate()
    }
    else {
      this.getwarehouses('init')
    }

  },
  methods: {
    printme(a, b) {
      console.log(a, b)
    },
    addtoopeningstock(stock) {

      this.temp = { ...this.current_product }
      this.temp.product_id = this.temp.id
      this.temp.lot = 'Opening Stock'
      this.temp.is_opening_stock = true
      this.temp.qty = 0
      for (var k_s in stock) {
        this.temp.qty = this.temp.qty + stock[k_s].quantity
      }
      this.temp.expire_date = null//this.currentstock[0].product.expired_date
      this.temp.token = this.token
      this.temp.warehouse_id = this.selectedwarehouse.id
      this.branchstocconverter(stock)
      //this.temp.stock=[...stock]
      var a = { ...this.branchstocconverter(stock, this.temp.warehouse_id) }
      this.temp.branches = a.branchids
      this.temp.branch_ids = a.ids
      // for(var k in stock[0].attributes){
      //   this.temp.attributes.push({...stock[0].attributes[k]})
      // }
      //console.log(stock, this.selectedwarehouse, this.current_product, this.temp)
      postJson('addopeningstock/byledger', this.temp).then(res => {
        //console.log(res.data)
        this.searchProductLedgerByDate()
        this.dialogAddOpeningStatus = false

      })
      // console.log("add to by ", this.temp)
    },
    branchstocconverter(stock, warehouse_id) {
      var bst = {}
      bst.branchids = []
      bst.ids = []

      for (var k in stock) {
        var branchfond = false
        for (var i in bst.branchids) {
          if (bst.branchids[i].branch_id == stock[k].branch_id) {
            bst.branchids[i].stock.push({ title: stock[k].title, description: stock[k].description, quantity: stock[k].quantity, attributes: [...stock[k].attributes] })
            bst.branchids[i].quantity = bst.branchids[i].quantity + stock[k].quantity
            branchfond = true
          }
        }
        if (!branchfond) {
          bst.branchids.push({ branch_id: stock[k].branch_id, quantity: stock[k].quantity, stock: null, warehouse_id: warehouse_id })
          bst.ids.push(stock[k].branch_id)
          for (i in bst.branchids) {
            if (bst.branchids[i].stock == null) {
              bst.branchids[i].stock = []
              bst.branchids[i].stock.push({ title: stock[k].title, description: stock[k].description, quantity: stock[k].quantity, attributes: [...stock[k].attributes] })
            }
          }
        }
      }
      return bst
    },
    searchledger() {
      var data = { search: this.search }

    },
    onselec_Warehouse(id) {
      this.current_warehouseaddress = this.getwarehouseaddress(id)
      this.productTemp.qty = 0
      this.productTemp.branches = [...this.branches]
      this.current_stock = []
      this.warehouse_selected = true
      //console.log('send', this.productTemp, this.current_warehouseaddress, this.current_stock)
    },
    addproduct(row) {
      this.warehouse_selected = false
      this.selectedwarehouse.id = null
      console.log('warehouses', this.warehouses)
      for (var k in this.warehouses) {
        if (this.warehouses[k].name = 'MAIN WAREHOUSE') {
          this.selectedwarehouse.id = this.warehouses[k].id
          this.warehouse_selected = true
          this.onselec_Warehouse(this.selectedwarehouse.id)
        }
      }
      this.current_product = { ...row.product }
      //console.log(this.current_product)
      this.getcategories(row.product.category_id)
      //console.log(row)
    },
    getcategories(cat_id) {
      var data = { token: this.token, page: 'all' }
      postJson('shop/product-category', data, 'all').then(res => {
        this.productcategories = [...res.data.data.productCategory]
        this.merchant = { ...res.data.data.merchant }

        if (cat_id) {
          for (var k in this.productcategories) {
            if (cat_id == this.productcategories[k].id) {
              this.productTemp.atr = []
              for (var i in this.productcategories[k].attributes) {
                var a = { ...this.productcategories[k].attributes[i] }
                this.productTemp.atr.push({ attribute_id: a.id, attribute_name: a.attribute_name, attrribute_value: a.attrribute_value, merchant_id: a.merchant_id })
              }
            }
            this.productTemp.atr = [...this.productcategories[k].attributes]
          }
          this.dialogAddOpeningStatus = true
        }
        console.log(cat_id, 'producttcat = ', this.productcategories, this.productTemp)
      })
    },
    getwarehouseaddress(id, withname = true) {
      var str = ''
      for (var kw in this.warehouses) {
        if (this.warehouses[kw].id == id) {
          str = str + this.warehouses[kw].name + ' , ' + this.warehouses[kw].address + ', ' + this.warehouses[kw].city
        }
      }
      if (str == '')
        str = "Not Fond - Data May deleted"
      return str
    },
    getbranches(x = 'g') {
      getBranch('all&merchant_id=' + this.$store.getters.userInfo.id).then(res => {
        this.branches = res.data.data
        if (x == 'init') {
          this.searchProductLedgerByDate()
        }
        //this.addopeningstock_handle_2(row,cats, cat_id )
      })
    },
    getwarehouses(x = 'g') {
      this.productTemp = { stock: [] }
      console.log('getters', this.$store.getters)
      if (this.$store.getters.usertype == "Shop Owner") {
        getWarehouse('all&merchant_id=' + this.$store.getters.userInfo.id).then(response => {
          console.log(response.data.data)
          this.warehouses = response.data.data
          for (var kw in this.warehouses) {
            var fond = false
            for (var kp in this.productTemp.stock) {
              if (this.warehouses[kw].id == this.productTemp.stock[kp].warehouse_id) {
                fond = true
              }
            }
            if (!fond) {
              this.productTemp.stock.push({ warehouse_id: this.warehouses[kw].id, quantity: 0 })
            }
          }
          if (x == 'init') {
            this.getbranches(x)
          }
        })
      }
    },
    showdetails(rw) {
      this.detaildata = rw
      this.showDetails = true
    },
    changeprices(rw) {
      this.changing = true
      var data = { ...rw }
      data.token = getToken()
      postJson('change/barcode/prices', data, 'all').then(response => {
        if (response.data.message == 'success') {
          this.$notify({
            title: response.data.message,
            message: 'Successfully Updated',
            type: 'success',
            duration: 2000
          })
          this.dialogdetails.visible = false
          this.details(this.lotdetails.pd, this.lotdetails.pn)
        }
        this.changing = false

      })
      console.log(rw)
    },
    print_barcode_id_bcrpr() {
      //Get HTML to print from element
      const prtHtml = document.getElementById('bcrpr').innerHTML;

      // Get all stylesheets HTML
      let stylesHtml = '';
      for (const node of [...document.querySelectorAll('link[rel="stylesheet"], style')]) {
        stylesHtml += node.outerHTML;
      }

      // Open the print window
      const WinPrint = window.open('', '', 'left=0,top=0,width=800,height=900,toolbar=0,scrollbars=0,status=0');

      WinPrint.document.write(`<!DOCTYPE html>
      <html>
        <head>
          ${stylesHtml}
        </head>
        <body>
          ${prtHtml}
        </body>
      </html>`);

      //WinPrint.document.close();
      //WinPrint.focus();
      WinPrint.window.print();
      //WinPrint.close();
    },
    showcommaattributes(atrs) {
      var str = ""
      for (var k in atrs)
        str = str + atrs[k].attribute_name + " : " + atrs[k].attrribute_value + ", "
      return str
    },
    details(pd, pn) {
      this.lotdetails = {}
      this.lotdetails.pd = pd
      this.lotdetails.pn = pn
      this.lotdetails.lotname = pd.lot
      this.lotdetails.productname = pn
      this.lotdetails.createdat = pd.created_at
      this.lotdetails.qty = pd.qty
      if (pd.is_opening_stock)
        this.lotdetails.lotname = "Opening Stock"
      this.lotdetails.stock_barcodes = []
      this.changing = false
      this.dialogdetails.visible = true
      this.dialogdetails.loading = true
      //enable dialog
      postJson('show/barcode/attributes/bydetails', { product_detail_id: pd.id }, 'all').then(response => {
        this.lotdetails.stock_barcodes = response.data
        this.dialogdetails.loading = false
        console.log('barcodeattributes', this.lotdetails)
      })
    },
    showattributesvalue(attributes) {
      var str = ""
      for (var k in attributes)
        str = str + attributes[k].attrribute_value + ","
      return str
    },
    showattributes(attributes) {
      var str = ""
      for (var k in attributes)
        str = str + attributes[k].attribute_name + ':' + attributes[k].attrribute_value + ","
      return str
    },
    showavailability(status) {
      if (status == 1)
        return 1
      return 0
    },
    handleCollapseChange(val) {
      var pd = null
      if (val) {
        for (var k in this.list.data)
          if (this.list.data[k].id == val)
            pd = { ...this.list.data[k] }
      }

      console.log('Colaps Now = ', pd)
    },
    getSummaries(param) {
      const { columns, data } = param
      // console.log('data', data.length)
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = 'Page Quantity'
          return
        }
        if (index === 1) {
          sums[index] = this.totalQuantity
        }
      })
      return sums
    },
    getmerchant(mr) {
      if (mr)
        return mr.name
      else
        return 'Admin'
    },
    searchProductLedgerByDate(page) {

      this.temp.showTotal = true
      console.log(this.temp.showTotal)
      if (typeof page === 'undefined') {
        page = 1
      }
      this.listLoading = true
      var data = {}
      if (this.is_admin) {
        data.for = 'admin'
      }
      data.token = this.token
      //searchProductLedgerByDate(page, this.filterDate.start_date, this.filterDate.end_date).then(response => {
      postJson('product-ledger/bypage', data, page).then(response => {
        this.list = response.data.data.productDetails
        var a = response.data.data.stockwithdetails
        a = a.data
        this.list.data = []
        for (var k in a) {
          if (a[k].product && a[k].product != null) {
            this.list.data.push({ ...a[k] })
          }
        }


        console.log('data got', this.list)
        // this.clearOnlyFilter()
        // this.listLength = response.data.data.summary.total
        // this.totalQuantity = this.list.reduce((total, data) => {
        //   return total + data.qty
        // }, 0)
        // this.grandTotal = response.data.data.summary
        console.log(this.totalQuantity)
        setTimeout(() => {
          this.listLoading = false
          this.grandTotal = response.data.data.summary
          console.log(this.list)
        }, 1.5 * 1000)
      })
    }
  }
}
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.panel-group {
  margin-top: 18px;

  .card-panel-col {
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

<style scoped>
.wrapper-productLedger {
  padding: 30px 30px 30px 30px;
  background-color: #fff;
  border-radius: 15px;
  box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
  transition: all .3s cubic-bezier(0, 0, .5, 1);

}

.wrapper-productLedger:hover {
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01, 1.01, 1.01);
}

.contents-header__title {
  color: #000;
  font-size: 20px;
  font-weight: 700;
  line-height: 1;
}

.contents-header__text {
  color: #686868;
  font-size: 14px;

}
</style>


