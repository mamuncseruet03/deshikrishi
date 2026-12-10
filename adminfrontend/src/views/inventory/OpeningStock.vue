<template>
  <div class="app-container">
    <el-button type="primary" style="float:right" v-if="temp.product_id" @click="handleCreatedata()">Add Stock</el-button>
    <el-form ref="dataForm" :model="temp" label-position="left" label-width="180px" style="width: 400px; margin-left:50px;">
      <el-form-item :label="$t('Select Product')" prop="product_id">
        <el-select v-model="temp.product_id" placeholder="Select Product" @change="getLots(temp.product_id)">
          <el-option
            v-for="item in products"
            :key="item.id"
            :label="item.name"
            :value="item.id"/>
        </el-select>
      </el-form-item>
    </el-form>
    <el-tag type="warning" ><h4>{{merchant.branch_name}} Branch</h4></el-tag>
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="currentstock"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('Lot')" min-width="150px" prop="qty">
        <template slot-scope="scope">{{scope.row.is_opening_stock==true?'Opening Stock':scope.row.lot}}</template>
      </el-table-column>
      <el-table-column :label="$t('MRP')" min-width="150px" prop="qty">
        <template slot-scope="scope">{{scope.row.mrp}}</template>
      </el-table-column>            
      <el-table-column :label="$t('Expire Date')" min-width="150px" prop="qty">
        <template slot-scope="scope">{{scope.row.expire_date}}</template>
      </el-table-column>
      <el-table-column :label="$t('Quantity in Sotck')" min-width="150px" prop="qty">
        <template slot-scope="scope">{{scope.row.qty}}</template>
      </el-table-column>
    </el-table>  
    <!-- <div slot="footer" class="dialog-footer">
      <el-button type="primary" @click="createData()">Add Stock</el-button>
    </div> -->
    <el-dialog title="Add Item in Stock As Opening Stock" :visible.sync="dialog.visible">
      <VueBarcode v-if="dialog.barcodeshow" id="bcrpr" :value="dialog.barcode.barcode">
        Show this if the rendering fails.
      </VueBarcode>
      <el-form v-else ref="dataForm"  :model="temp" label-position="left" label-width="70px" style="width: 400px; margin-left:50px;">

        <!-- <el-form-item :label="$t('MRP')" prop="mrp">
            <el-input v-model="temp.mrp" placeholder="MRP"/>
        </el-form-item> -->
        <el-form-item :label="$t('Buying Price')" prop="bmrp">
            <el-input v-model="temp.buying_price" placeholder="Buying Price"/>
        </el-form-item>
        <el-form-item :label="$t('Selling Price')" prop="smrp">
            <el-input v-model="temp.selling_price" placeholder="Selling Price"/>
        </el-form-item>      
          <el-form-item :label="$t('Quantity')" prop="smrp">
            <el-input v-model="temp.qty" placeholder="Quantity"/>
        </el-form-item>        
        <el-form-item :label="$t('Expired Date')" prop="expire_date">
        <el-date-picker
                  v-model="help"                  
                  type="date"
                  aria-required="true"
                  value-format="yyyy-MM-dd"
                  @change="temp.expire_date=help"
                  placeholder="Expired Date"/>          

        </el-form-item>
        <el-progress :percentage="100" :show-text="false"></el-progress>
        <div style="width:100%;text-align: center;"><b>Attributes</b></div>
        <div v-if="!atribute.qty && atribute.loading" style="width:100%;text-align: center;">Loadding .....</div>
        <div v-if="!atribute.qty && !atribute.loading" style="width:100%;text-align: center;">No Attributes For This Product</div>
        <el-form-item v-if="atribute.qty && !atribute.loading" 
          v-for="atrb in atribute.data" :key="atrb.id"
         :label="$t(atrb.attribute_name)" prop="mrp">
          <el-input v-model="atrb.attrribute_value" :placeholder="atrb.attribute_name"/>
        </el-form-item> 
        <div style="width:100%;text-align: center;">Images</div> 
        <el-form-item prop="img" :label="'Upload Product Image'">        
          <el-upload
            v-model = "fileList"
            class="upload-demo"
            action=""
            :on-change="handlePreview"
            :on-remove="handleRemove"
            :file-list="fileListo"
            :multiple="true"
            :limit = "5"
            :auto-upload="false"
            list-type="picture">
            <el-button size="small" type="primary">Click to upload</el-button>
            <div slot="tip" class="el-upload__tip">jpg/png files with a size less than 500kb</div>
          </el-upload>
        </el-form-item>                     
      </el-form>      
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialog.visible = false">{{ $t('table.cancel') }}</el-button>
        <el-button v-if="!atribute.loading && !dialog.barcodeshow" @click="addopeningstock" :disabled="button_disabled">{{ $t('Add To Stock') }}</el-button>
      </div>    
    </el-dialog>
  </div>
</template>

<script>
import { getPurchase, getVendor, makePayment, getProducts, getFilterByBranch, getFilterBy, lotReceive, getListsN } from '@/api/purchase'
import { getWarehouseByBranch } from '@/api/sales'
import { getWarehouse, getFilteredBranch, getBranch, getLots, openingStock } from '@/api/inventory'
import { getEmployees } from '@/api/hr'
import { transactionHeadLinePurchase } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
import { getAssetNominalAccounts } from '@/api/accounting'
import { parseTime } from '@/utils'
import CountTo from 'vue-count-to'
import pagination from 'laravel-vue-pagination'
import {getToken , getusertype} from '@/utils/auth'
import {postJson,getPage} from '@/api/general'
import {getShopOwner} from '@/api/login'
import moment from 'moment'
import VueBarcode from 'vue-barcode'
export default {
  name: 'OpeningStock',
  components: { VueBarcode, pagination, CountTo },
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
      fileList:[],
      fileListo:[],
      button_disabled:false,
      atribute:{
        loading:true,
        qty:0,
        data:[]
      },
      help:null,
      dialog:{
        visible:false,
        listlodaing:false,
        barcode:{},
        barcodeshow:false,
      },
      stocknow:null,
      is_admin:false,
      merchant:{},
      userinfo:{
        id:null,
        token:getToken(),
        name:''
      },
      assetNominalAccounts: null,
      tableKey: 0,
      list: {},
      create_data: true,
      statistic: {},
      vendors: null,
      vendor: null,
      myWarehouse: null,
      warehouses: [],
      branches: [],
      products: [],
      lots: [],
      salesmanLists: null,
      salesman: null,
      orderNumbers: null,
      loading: false,
      orderNumber: null,
      results: null,
      selectedBranch: null,
      total: 0,
      listLoading: false,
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
      currentstock:[],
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
        product_id:null,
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
      dialogPvVisible: false,
      pvData: [],
      rules: {
        mrp: [{ required: true, message: 'mrp is required', trigger: 'blur' }],
        expire_date: [{ required: true, message: 'expire date is required', trigger: 'blur' }],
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
    this.getme()
  },
  methods: {
    handleRemove(file, fileList) {
        console.log(file, this.fileList);
      },
      handlePreview(file, fileList) {
        this.fileList = fileList
        console.log(file);
      },
      createfromdata(){
        var files = []
      for(var k in this.fileList)
        files.push(this.fileList[k].raw)

      var data = new FormData()
      for (var i in this.fileList)
        data.append('filename['+i+']', this.fileList[i].raw)
      data.append('type', 'multi')
      data.append('save_modal', 'stock_barcode')
      data.append('return_var', 'filelists')
      for(var k in this.temp)
        data.append(k, this.temp[k])
      var atr = {...this.atribute.data}
      //console.log(atr)
      for(var k in atr){
        atr[k].id=null
        atr[k].created_at=null
        atr[k].updated_at=null
        for(var ky in atr[k])
          data.append('barcode_attributes['+k+']['+ky+']', atr[k][ky])
      }
      return data
      },
     addopeningstock_help(){
       console.log(this.createfromdata())
     },
    addopeningstock(){
      
      // console.log('Reff:',this.$refs.dataForm.model)
      
      // return 0
      // this.button_disabled=true
      // var atr = {...this.atribute.data}
      // for(var k in atr){
      //   atr[k].id=null
      //   atr[k].created_at=null
      //   atr[k].updated_at=null
      // }
      // this.temp.barcode_attributes={...atr}
      var product_id = this.temp.product_id
      postJson('/stock/addopening/withimage',this.createfromdata()).then(response=>{         
        this.button_disabled=false
        //this.dialog.visible=false
        this.dialog.barcode=response.data.barcode
        this.dialog.barcodeshow=true
        this.getLots(product_id)
        this.$notify({
              title: 'Completed',
              message: 'Success',
              type: 'success',
              duration: 2000
            })
      })
    },
    handleCreatedata(){
      this.button_disabled=false
      this.dialog.barcode={}
      this.dialog.barcodeshow=false
      var product_id = this.temp.product_id
      this.temp={}
      this.temp.product_id = product_id
      this.temp.merchant_id = this.merchant.id
      this.temp.branch_id = this.merchant.branch_id
      this.temp.buying_price=this.currentstock[0].product.buying_price
      this.temp.selling_price=this.currentstock[0].product.selling_price
      console.log('thisproducts',this.products[0].id,product_id)
      for(var k in this.products){
        if(this.products[k].id== product_id){
          this.temp.buying_price=this.products[k].buying_price
          this.temp.selling_price=this.products[k].selling_price
        }
      }      
      this.temp.lot = 'Opening Stock'
      this.temp.is_opening_stock = true
      this.temp.qty=1
      this.temp.expire_date=null//this.currentstock[0].product.expired_date
      this.temp.mrp = this.currentstock[0].product.mrp
      this.atribute={
        loading:true,
        qty:0,
        data:[]
      }
      this.getProductDetails()
      this.dialog.visible=true
      //console.log(this.temp)
    },
    getProductDetails(){                  
      getPage('/common/'+this.temp.product_id+'/product').then(response=>{
        var atrs = response.data.data.attributes
        // if(atrs == null)
        //   atrs = []
        for(var k in response.data.data.category.attributes)
          atrs.push(response.data.data.category.attributes[k])  
        console.log(this.temp)  
       
        for(var k in atrs)
          atrs[k].attrribute_value=null
        //console.log(atrs)  
        this.atribute.data={...atrs}
        this.atribute.qty = atrs.length
        this.atribute.loading=false
        //console.log('selected product details',this.receiveproduct,this.enableartibutesettings)
      })
    },
    
    getme(){
      getShopOwner(this.userinfo).then(response=>{
        this.merchant= response.data.data
        if(this.merchant.branch){
          this.merchant.branch_name = this.merchant.branch.name
          this.merchant.branch_id = this.merchant.branch.id
        }
        else{
          this.merchant.branch_name = 'Center'
          this.merchant.branch_id = 0
        }
        //this.getWarehouse()
        this.getBranch()
        // this.getEmployees()
        this.getProducts()
      })
    },
    getProducts(stock = '&merchant_id='+this.merchant.id) {      
      getProducts(stock).then(response => {
        this.products = response.data.data.product
        setTimeout(() => {          
        }, 1.5 * 1000)
      })
    },
    getLots(product_id) {
      this.listLoading = true
      this.lots = []
      getLots(product_id+'/'+this.merchant.branch_id+'/'+this.merchant.id).then(response => {
        //console.log('response.data.data', response.data.data)
        //console.log('response.data.data.length', response.data.data.length)
        this.currentstock = response.data.data
        this.lots.push({
            'product_id': product_id,
            'qty': 0,
            'mrp': 0,
            'lot': null,
            'branch_id': null,
            'warehouse_id': null,
            'expire_date': null,
            'product': this.products.filter(product => product.id === product_id)[0]
          })
        if (response.data.data.length === 0) {
          this.stocknow=null
          this.currentstock=[{product:{}}]
          // this.temp.branch_id = null
        } else {          
          this.stocknow=0
          var openingstocknly=  false
          for(var k in this.currentstock){
            this.stocknow=this.currentstock[k].qty + this.stocknow
            if(this.currentstock[k].is_opening_stock){
              if(openingstocknly === false)
                openingstocknly = []
                openingstocknly.push({...this.currentstock[k]})
            }
              
          }
          this.currentstock= {...openingstocknly}
          if(!openingstocknly)
            this.currentstock=[{product:{}}]
          this.$notify({
            title: 'Warning',
            message: 'Present stock of this product = '+this.stocknow,
            type: 'warning',
            duration: 2000
          })
        }
        // if (response.data.data.length === 0) {
        //   this.lots.push({
        //     'product_id': product_id,
        //     'qty': 0,
        //     'mrp': 0,
        //     'lot': null,
        //     'branch_id': null,
        //     'warehouse_id': null,
        //     'expire_date': null,
        //     'product': this.products.filter(product => product.id === product_id)[0]
        //   })
        //   // this.temp.branch_id = null
        // } else {
        //   this.$notify({
        //     title: 'Error',
        //     message: 'This product already have stock',
        //     type: 'error',
        //     duration: 2000
        //   })
        //}
          // this.lots = response.data.data
          // this.getFilteredBranch(response.data.data.warehouse_id)
        
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    createData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          for(var k in this.lots)
            this.lots[k].merchant_id = this.merchant.id
          console.log(this.lots);
          /*
          openingStock(this.lots).then(() => {
            // this.getPurchase()
            // this.getSelectedBranch();
            this.dialogFormVisibleDeliver = false
            this.lots = []
            this.$notify({
              title: 'Completed',
              message: 'Success',
              type: 'success',
              duration: 2000
            })
          })
          */
        }
      })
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
    getBranch(page='all') {
      getBranch(page+'&merchant_id='+this.merchant.id).then(response => {
        //console.log(response.data.data)
        this.branches = response.data.data
      })
    },
    // getBranch() {
    //   getBranches().then(response => {
    //     this.branches = response.data.data
    //   })
    // },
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
    getFilteredBranch(warehouse_id, row) {
      this.loading = true
      var data = '{"warehouse_id":"' + warehouse_id + '"}'
      getFilteredBranch(data).then(response => {
        this.temp.test = response.data.data
        this.branches = response.data.data
        this.temp.branch_id = this.branches[0].branch_id
        row.branch_id = this.branches[0].branch_id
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
        merchant_id:this.merchant.id,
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
    handleAddPayment(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'addPayment'
      this.dialogPaymentFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },

    CreatePayment() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{' +
            '"id":"' + this.temp.id + '",' +
            '"method":"' + this.temp.payment_method + '",' +
            '"BankCreditControl":"' + this.temp.BankCreditControl + '",' +
            '"is_manual":"' + true + '",' +
            '"TransactionType":"5",' +
            '"OurReference":"' + this.temp.OurReference + '",' +
            '"YourReference":"' + this.temp.YourReference + '",' +
            '"date":"' + this.temp.date + '",' +
            '"BankName":"' + this.temp.BankName + '",' +
            '"BankAccountName":"' + this.temp.BankAccountName + '",' +
            '"BankAccountNumber":"' + this.temp.BankAccountNumber + '",' +
            '"CheckNumber":"' + this.temp.CheckNumber + '",' +
            '"Remarks":"' + this.temp.Remarks + '",' +
            '"Description":"' + this.temp.payment_method + '",' +
            '"amount":"' + this.temp.amount + '"}'
          transactionHeadLinePurchase(data).then(response => {
            if (response.data.success === true) {
              makePayment(data).then(() => {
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

