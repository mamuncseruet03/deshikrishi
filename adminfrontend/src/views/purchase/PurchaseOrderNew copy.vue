<template>
  <div class="app-container">

      <div v-if="!pageid"><!-- main page -->

        <h1 class="contents-header__title" style=" margin-bottom: 10px;">{{ $t('purchaseNew.title') }}</h1>
        <p class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('purchaseNew.tag') }}</p>
        <div class="filter-container" style="float: left;">

            <el-button class="filter-item background_color_button"
            style="margin-left: 10px; padding: 17px; margin-right: 15px; color: white;"
            icon="el-icon-circle-plus" @click="handleCreate2">{{ $t('table.create') }}</el-button>

        </div>
          <div v-if="device == 'mobile'"><br/><br/><br></div>
        <div class="filter-container" v-bind:class = "(device !== 'mobile') ? 'SearchSectionFordesktop' : 'SearchSectionForMobile'" >
        
          <div class="filter-container" v-bind:class = "(device !== 'mobile') ? 'SearchSectionFordesktop' : 'SearchSectionForMobile'" style=" margin-left: 10px;">
            <el-select v-model="searchValue" :placeholder="$t('QuotationSearchSection.select')">
              <el-option
          v-for="item in searchOptions"
          :key="item.value"
          :label="$t('QuotationSearchSection.' + item.label)"
          :value="item.value">
        </el-option>
      </el-select>

          </div>
          <div v-if="searchValue === 'Search conditions'" class="filter-container" v-bind:class = "(device !== 'mobile') ? 'SearchSectionFordesktop' : 'SearchSectionForMobile'"  style="  margin-left: 10px;" >
            <div class="block">
              <el-date-picker
              v-model="dateFrom"
              type="date"
              :placeholder="$t('QuotationSearchSection.Pickaday')"
              value-format="yyyy-MM-dd">
              </el-date-picker>
            </div>
            {{ $t('QuotationSearchSection.to') }}
            <div class="block">
              <el-date-picker
              v-model="dateTo"
              type="date"
              :placeholder="$t('QuotationSearchSection.Pickaday')"
              value-format="yyyy-MM-dd">
              </el-date-picker>
            </div>
            <el-button @click="init_createDateSearch" class="background_color_button" v-bind:class = "(device !== 'mobile') ? 'SearchSectionFordesktop' : 'SearchSectionForMobile'">{{ $t('QuotationSearchSection.search') }}</el-button>
          </div>
          <div>
          <el-button v-if="searchValue != 'Search conditions'" @click="init_create" class="background_color_button" v-bind:class = "(device !== 'mobile') ? 'SearchSectionFordesktop' : 'SearchSectionForMobile'" style=" margin-left: 10px;">{{ $t('QuotationSearchSection.search') }}</el-button>
        </div>
        </div>

      
          <el-table v-loading="listLoading" :key="tableKey" :data="list.data" border fit
        
           highlight-current-row style="width: 100%;" @sort-change="sortChange">

          <el-table-column :label="$t('salesRequest.suppliers')" min-width="250px">
            <template slot-scope="scope">
              <span @click="PurchaseOrderHandleView(scope.row, scope.row.id)" class="block-link">{{ scope.row.customer.name
              }}</span>
           
            </template>
          </el-table-column>
          <el-table-column :label="$t('salesRequest.amountOfMoney')" min-width="100%" prop="grand_total">
            <template slot-scope="scope">
              <span @click="PurchaseOrderHandleView(scope.row, scope.row.id)" class="block-link">{{ scope.row.grand_total | money }}
              </span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('salesRequest.dateOfIssue')" min-width="100%">
            <template slot-scope="scope">
            
              <span @click="PurchaseOrderHandleView(scope.row, scope.row.id)" class="block-link">{{ scope.row.date }}</span>

            </template>
          </el-table-column>
          <el-table-column :label="$t('salesRequest.dueDate')" min-width="100%" prop="buying_price">
            <template slot-scope="scope">

              <span @click="PurchaseOrderHandleView(scope.row, scope.row.id)" class="block-link">{{
                scope.row.payment_deadline_date }}</span>

            </template>
          </el-table-column>

          <el-table-column :label="$t('salesRequest.status')" min-width="100%">
            <template slot-scope="scope">
              <el-select v-model="scope.row.status" placeholder="Select" @change="changestatus(scope.row, scope.row.status)"
                size="mini">
              
                <el-option v-for="item in options" :key="item.value" :label="$t(item.label)" :value="item.value"
                  :disabled="is_disabled(item.value, scope.row.status)">
                </el-option>
              </el-select>
            </template>

          </el-table-column>

          <el-table-column :label="$t('table.actions')" align="center" width="80" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-col type="" size="mini" @click="scope"><el-col :span="12">
                  <el-dropdown trigger="click">

                    <span class="el-dropdown-link">
                      <i class="el-icon-more"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item v-if="scope.row.type_status != 'orderRecived'" icon="el-icon-edit"><span
                          @click="handleEdit2(scope.row)"><samp style="color: gray">{{ $t('table.edit')
                          }}</samp></span></el-dropdown-item>
                      <el-dropdown-item icon="el-icon-upload">
                        <span @click="topdf(scope.row.id)">
                          <samp
                            style="color: gray">{{ $t('table.pdf') }}</samp></span>
                            </el-dropdown-item>
                      <el-dropdown-item icon="el-icon-copy-document"><samp style="color: gray">{{ $t('table.copy')
                      }}</samp></el-dropdown-item>
                    <el-dropdown-item style="color:#f56c6c" icon="el-icon-delete-solid">
                         <span @click="warningDeleteDialogVisible(scope.row)">
                          <samp style="color: red">{{ $t('purchaseNew.PleaseDeleteIt') }}</samp>
                         </span>
                      </el-dropdown-item>

                    </el-dropdown-menu>
                  </el-dropdown>
                </el-col>
              </el-col>
            </template>
          </el-table-column>

        </el-table>

        <p v-bind:class = "(device !== 'mobile') ? 'split-para' : 'split-para-mobile'">{{ $t('table.totalAmount') }} <span>{{ sumTotal | money }}</span></p>
      
        <pagination :data="list" style="float:right;margin-top: 15px;" @pagination-change-page="getProduct" />
      </div><!-- end of main page -->
      <div v-if="pageid">
        <create-purchase-order @handleDialogClose="handleDialogClose" :token="product_query.token"
          :editproduct="editproduct" :product="selectedprodct" :purchaseOrderToPdfDownload="purchaseOrderToPdfDownload"
          :purchaseOrderId="purchaseOrderId" />
      </div>

      <el-dialog :visible.sync="dialog_selectbranch" title="" class="big-modal" width="30%">
        <div style="display:none">
          <el-select v-model="temp.warehouse_id" placeholder="Select Warehouse" style="width: 100%"
            @change="branchselected">
            <el-option v-for="item in warehouses" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>


          <el-select v-model="temp.branch_id" placeholder="Select Branch" style="width: 100%" @change="branchselected">
            <el-option v-for="item in branches" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </div>
        <h4>{{ $t('receiveOrder.DoyouWanttoReceivetheorder') }}</h4>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialog_selectbranch = false; copy_raw.status = previous_row_status">{{ $t('table.cancel')
          }}</el-button>
          <el-button :disabled="branch_warehouse_selected < 2" type="primary" @click=" branchConfirmed()">{{
            $t('receiveOrder.Yes') }}</el-button>
        </div>
      </el-dialog>

    <el-dialog v-if="device !== 'mobile'"
      :title="$t('inventoryUnitOfMeasure.Warning_title')"
      :visible.sync="warningDeleteDialog"
      width="40%"
      center>
      <h3>{{ $t('inventoryUnitOfMeasure.Warning_Areyousure') }}</h3>
      <span>{{ $t('inventoryUnitOfMeasure.Warning_p_massage') }}</span>
      <span slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" @click="warningDeleteDialog = false">{{ $t('inventoryUnitOfMeasure.Warning_Cancel') }}</el-button>
        <el-button type="danger" @click="handleDelete(deleteRowData)">{{ $t('inventoryUnitOfMeasure.Warning_Yesdeleteit') }}</el-button>
      </span>
    </el-dialog>

    <el-dialog v-if="device == 'mobile'"
      :title="$t('inventoryUnitOfMeasure.Warning_title')"
      :visible.sync="warningDeleteDialog"
      width="90%"
      center>
      <h3>{{ $t('inventoryUnitOfMeasure.Warning_Areyousure') }}</h3>
      <span>{{ $t('inventoryUnitOfMeasure.Warning_p_massage') }}</span>
      <span slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" @click="warningDeleteDialog = false">{{ $t('inventoryUnitOfMeasure.Warning_Cancel') }}</el-button>
        <el-button type="danger" @click="handleDelete(deleteRowData)">{{ $t('inventoryUnitOfMeasure.Warning_Yesdeleteit') }}</el-button>
      </span>
    </el-dialog>
  

    </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { getProductCategories, getMerchants, deleteSale, getAllMerchant } from '@/api/sales'
import { getWarehouse, getBranch, getShopProduct, getProduct, createProduct, updateProduct, deleteProduct } from '@/api/inventory'

import waves from '@/directive/waves' // Waves directive
import CountTo from 'vue-count-to'
import { parseTime, money } from '@/utils'
import pagination from 'laravel-vue-pagination'
import { getToken } from '@/utils/auth'
import { postJson, getPage } from '@/api/general'
// import AddProductNew from '@/views/components/CreateQuotation'
import CreatePurchaseOrder from '../components/CreatePurchaseOrder.vue'
export default {
  name: 'Product',
  // components: { CountTo, pagination, AddProductNew, CreatePurchaseOrder },
  components: { CountTo, pagination, CreatePurchaseOrder },

  directives: { waves },
  filters: {
    statusFilter(status) {
      const statusMap = {
        published: 'success',
        draft: 'info',
        deleted: 'danger'
      }
      return statusMap[status]
    },
    money
  },
  data() {
    return {
      warningDeleteDialog:false,
      deleteRowData:null,
      // sumTotal:'',
      // customSearch:'',

      // searchOptions: [{
      //     value: '1',
      //     label: 'last 1 month'
      //   }, {
      //     value: '6',
      //     label: 'last 6 months'
      //   }, {
      //     value: '2023',
      //     label: '2023'
      //   }, {
      //     value: 'Search conditions',
      //     label: 'Custom search'
      //   }],
      //   searchValue: '',


      sumTotal:'',
      // totalAmmountSume:'',
      customSearch:'',
      searchData:{
            
      },
      searchByDate:{

      },

      // searchOptions: [{
      //     value: 'lastmonth',
      //     label: 'last 1 months'
      //   }, {
      //     value: '6month',
      //     label: 'last 6 months'
      //   }, {
      //     value: 'year',
      //     label: '2023'
      //   }, {
      //     value: 'Search conditions',
      //     label: 'Custom search'
      //   }],
      searchOptions: [{
          value: 'lastmonth',
          // label: 'last 1 months'
          label: 'last1months'

          
        }, {
          value: '6month',
          label: 'last6months'
        }, {
          value: 'year',
          label: '_2023'
        }, {
          value: 'Search conditions',
          label: 'Customsearch'
        }],  
      searchValue: '',

        // pickerOptions: {
        //   disabledDate(time) {
        //     return time.getTime() > Date.now();
        //   },
        //   shortcuts: [{
        //     text: 'Today',
        //     onClick(picker) {
        //       picker.$emit('pick', new Date());
        //     }
        //   }, {
        //     text: 'Yesterday',
        //     onClick(picker) {
        //       const date = new Date();
        //       date.setTime(date.getTime() - 3600 * 1000 * 24);
        //       picker.$emit('pick', date);
        //     }
        //   }, {
        //     text: 'A week ago',
        //     onClick(picker) {
        //       const date = new Date();
        //       date.setTime(date.getTime() - 3600 * 1000 * 24 * 7);
        //       picker.$emit('pick', date);
        //     }
        //   }]
        // },
        dateFrom: '',
        dateTo: '',
        
      purchaseOrderId: '',
      previous_row_status: 'draft',
      branch_warehouse_selected: 0,
      temp: {
        branch_id: null,
        warehouse_id: null,
      },
      editproduct: false,
      selectedprodct: {},
      options: [{
        value: 'draft',
        label: 'table.draft',
        disable: false
      }, {
        value: 'sent',
        label: 'table.sent',
        disable: false
      }, {
        value: 'mistake',
        label: 'salesQuotation.mistake',
        disable: false
      }, {
        value: 'orderRecived',
        label: 'salesQuotation.orderRecvd',
        disable: false
      },],
      value: 'draft',


      listLoading2: false,
      editproduct: false,
      selectedprodct: {},
      showaddproductdialog: false,
      atributes: [],
      selectedAttributes: [],
      selectedAttribute: null,
      dialogAddAttributeVisible: false,
      dialogAAStatus: '',
      dialgAAcreate: false,
      activeName: 1,
      search: '',
      pageid: 0,
      attributes: [],
      tableKey: 0,
      cat_object: {},
      extra: {
        total_buying_price: 0,
        total_selling_price: 0,
        total_mrp: 0
      },
      salesInvoiceConfigList: null,
      purchaseConfigList: null,
      categories: [],
      filteredCategories: [],
      shops: [],
      merchants: [],
      searchmerchant: null,
      merchanttofilter: [],
      selectedcatagory: null,
      files: {
        file: null,
        file1: null,
        file2: null,
        file3: null,
        file4: null,
        file5: null,
        files: []
      },
      image: [],
      fileList: [],
      list: {},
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
      units: [],
      selectedunit: 1,
      temp: {
        category_id: null,
        details: [{}]
      },
      temp2: {},
      rules2: {},
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit Product',
        create: 'Create Product'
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
        mrp: [{ required: true, message: 'MRP is required', trigger: 'blur' }],
        expired_date: [{ required: true, message: 'Expired Date is required', trigger: 'blur' }],
        merchant_id: [{ required: true, message: 'Warehouse is required', trigger: 'blur' }]
      },
      product_query: {
        token: getToken(),
        search: '',
        page: null,
      },
      idwiseattributes: [],
      merchant: {
        id: null,
        name: null,
      },
      warehouses: [],
      branches: [],
      catagories: [

      ],
      downloadLoading: false,
      backupinvoice: {},
      copy_raw: {},
      dialog_selectbranch: false
    }
  },
  computed: {
    ...mapGetters([
      'device'
    ])
  },
  created() {
    console.log("i am here")
    this.init_create(),

    this.searchData={
      type:'quotation',
      duration:'lastmonth'

    }
  },
  mounted: function () {
  },
  methods: {

    warningDeleteDialogVisible(row){
      console.log("warningDeleteDialogVisible id",row)
      if(row){
        this.warningDeleteDialog = true
        this.deleteRowData = row
      }
    },

    getSummaries(param) {
        const { columns, data } = param;
        const sums = [];
        columns.forEach((column, index) => {
          if (index === 0) {
            // sums[index] = 'Total Amount';
            sums[index] = <span style="color:gray; font-weight: bold;">Total Amount</span>;
            
            return;
          }
          const values = data.map(item => Number(item[column.property]));
          if (!values.every(value => isNaN(value))) {
            // sums[index] = '$ ' + values.reduce((prev, curr) => {
            // sums[index] = this.'salesQuotation.usCurrency' + values.reduce((prev, curr) => {
            sums[index] = this.$t('salesQuotation.usCurrency') + values.reduce((prev, curr) => {

              const value = Number(curr);
              if (!isNaN(value)) {
                // return prev + curr;
                return this.sumTotal.toLocaleString();
              } else {
                return prev;
              }
            }, 0);
          } else {
            sums[index] = '';
          }
        });

        return sums;
      },
    branchselected() {
      this.temp.branch_id = this.temp.branch_id
      this.temp.warehouse_id = this.temp.warehouse_id
    },
    is_disabled(status_me, type_status) {
      var x = { draft: false, sent: false, mistake: false, orderRecived: false }
      x.draft = (type_status == 'orderReceived' || type_status == 'sent') ? true : false
      x.sent = (type_status == 'orderReceived' || type_status == 'mistake') ? true : false
      x.mistake = type_status == 'orderReceived' ? true : false
      x.orderRecived = type_status == 'sent' ? false : true
      console.log(x, status_me)
      return x[status_me]
    },
    sync_options(type_status) {
      //console.log('before', this.options, type_status)
      var rt = [...this.options]
      var result = []
      var x = { draft: false, sent: false, mistake: false, orderRecived: false }
      x.draft = (type_status == 'orderReceived' || type_status == 'sent') ? true : false
      x.sent = (type_status == 'orderReceived' || type_status == 'mistake') ? true : false
      x.mistake = type_status == 'orderReceived' ? true : false
      x.orderRecived = type_status == 'sent' ? false : true

      for (var k in rt) {
        rt[k].disable = x[this.options[k].value]
        result.push({ ...rt[k] })
        //console.log(this.options[k].value, x[this.options[k].value])
      }
      //console.log(this.options, x)
      return result //ar
    },
    changestatus(raw, status, f_time = 1) {
      console.log('change = ', f_time, status, raw.status)
      raw.status = "..sync"
      this.previous_row_status = this.backupinvoice[raw.id].status
      if (f_time && status == 'orderRecived') {
        this.getWarehouse()
        this.getbrances()
        this.copy_raw = raw
        this.temp = {
          branch_id: null,
          warehouse_id: null,
        }
        this.branch_warehouse_selected = 0;
        this.dialog_selectbranch = true
        return
      }


      var data = {
        convert_type: raw.type,
        id: raw.id,
        status: status
      }
      if (!f_time) {
        data.branch_id = this.temp.branch_id
        data.warehouse_id = this.temp.warehouse_id
      }
      postJson('sales/change_status', data).then(res => {
        console.log(res.data)
        if (res.data.status) {
          raw.status = status
          this.backupinvoice[raw.id].status = status
        }
        else {
          raw.status = this.previous_row_status
        }
        this.$notify({
          title: this.$t('receiveOrder.ChangingStatus'),
          message: this.$t('receiveOrder.success'),
          type: res.data.status ? 'success' : 'error',
          duration: 2000
        })

        // this.$notify({
        //   title: this.$t('receiveOrder.ChangingStatus'),
        //   message: res.data.message,
        //   type: res.data.status?'success':'error',
        //   duration: 2000
        // })
      })
    },
    branchConfirmed() {
      if (this.temp.branch_id == null || this.temp.warehouse_id == null) {
        this.$notify({
          title: 'Warning',
          message: "Branch-Warehouse Error. Please Contact Devlopper",
          type: 'error',
          duration: 2000
        })
      }
      else {
        this.changestatus(this.copy_raw, 'orderRecived', 0)
        this.dialog_selectbranch = false
      }
    },
    getWarehouse() {
      getWarehouse('all&merchant_id=' + this.$store.getters.userInfo.id).then(response => {
        this.warehouses = response.data.data
        for (var k in this.warehouses) {
          if (this.warehouses[k].name == 'MAIN WAREHOUSE')
            this.temp.warehouse_id = this.warehouses[k].id
        }
        this.branch_warehouse_selected = this.branch_warehouse_selected + 1;
      })
    },
    getbrances() {
      getBranch('all&merchant_id=' + this.$store.getters.userInfo.id).then(res => {
        this.branches = res.data.data
        for (var k in this.branches) {
          if (this.branches[k].name == 'MAIN BRANCH')
            this.temp.branch_id = this.branches[k].id
        }
        this.branch_warehouse_selected = this.branch_warehouse_selected + 1;
      })
    },
    changeconvert(raw, status) {
      var data = {
        convert_type: raw.type,
        id: raw.id,
        status: status
      }
      postJson('sales/convert', data).then(res => {
        console.log(res.data)
      })

    },
    getinvoices(data) {
      var url = "sale\?"
      for (var k in data) {
        url = url + k + "=" + data[k] + "&"
      }
      getPage(url).then(res => {
        console.log(res.data)
        this.list = res.data.data.sales
        var a = {}
        for (var k in this.list.data) {
          a[this.list.data[k].id] = { ...this.list.data[k] }
        }
        this.sumTotal = res.data.data.total.total
        this.backupinvoice = { ...a }
        this.listLoading = false
      })
    },
    parentcat(cat_id) {
      return this.cat_object[cat_id]
    },
    allmycatsparent(product_category_id, separete) {
      //return 'cat'
      var cats = []
      var cat = this.cat_object[product_category_id]
      if (!cat) { return 'Error' }
      cats.push(cat)
      console.log('first cat', cats)
      while (cat.parent && cat.parent != null && cat.parent != null) {
        cat = this.parentcat(cat.parent.parent_product_category_id)
        console.log('then cat', cats)
        cats.push(cat)
      }
      cats = cats.reverse()
      console.log(cats)
      if (separete) {
        var str = ''
        var i = 0
        for (var k in cats) {
          if (i)
            str = str + '/'
          str = str + cats[k].label
          i = 1
        }
        return str
      }
      else
        return cats
    },
    // init_create() {
    //   this.getinvoices({ type: 'purchase' })


    //   //this.getattributes()
    //   //this.getProduct()
    //   // this.getProductCategories()
    //   //this.getattributes()
    //   //this.getMerchants()
    // },

    init_create(){
      var searchDataValue = this.searchData = {
        type:'purchase',
        duration: this.searchValue
      }
      this.getinvoices(searchDataValue)
      console.log('this.searchData',searchDataValue)
    },

    init_createDateSearch(){
      
      var searchDataValue = this.searchByDate = {
        type:'purchase',
        fromDate:this.dateFrom,
        toDate: this.dateTo
      }
      
      this.getinvoices(searchDataValue)
      console.log('this.searchData',this.searchByDate)

    },


    handleCreate2() {

      this.editproduct = false
      this.pageid = 1
      this.selectedproduct = {
        selectedCustomer: null,
        selectedMerchant: null,
        date: this.$store.getters.createInvoiceDate,
        invoiceNumber: '',
        purchaseOrder: '',
        amountAre: ''
      }
      this.showaddproductdialog = true


    },
    handleEdit2(rw) {
      this.showaddproductdialog = true
      this.editproduct = true
      this.pageid = 1
      this.selectedprodct = { ...rw }
    },

    PurchaseOrderHandleView(rw, id) {
      this.showaddproductdialog = true
      this.editproduct = true
      this.pageid = 1
      this.selectedprodct = { ...rw }
      this.purchaseOrderId = id
    },

    topdf(saleid) { this.$router.push({ path: this.redirect || '/sales/sales-list/view/' + saleid }) },
    purchaseOrderToPdfDownload(saleid) { this.$router.push({ path: this.redirect || '/sales/sales-list/view/' + saleid }) },

    handleDialogClose(val) {
      this.showaddproductdialog = false
      this.pageid = 0
      this.editproduct = false
      this.init_create()
      if (val && val > 0) {
        this.$router.push({ path: this.redirect || '/sales/sales-list/view/' + val })
      }
      // if(val){
      //   this.$notify({
      //     title: 'New Product Added',
      //     message: 'Successfully Saved',
      //     type: 'success',
      //     duration: 2000
      //   })
      //   this.init_create()
      // }
    },

    handleDialogCloseBack(val) {
      this.showaddproductdialog = false
      this.pageid = 0
      this.editproduct = false
      if (val) {
        this.$notify({
          title: this.$t('salesQuotation.NewProductAdded'),
          message: this.$t('salesQuotation.SuccessfullySaved'),
          type: 'success',
          duration: 2000
        })
        this.init_create()
      }
    },

    changeAttributes() {
      this.listLoading2 = true
      if (!this.temp.attributes)
        this.temp.attributes = []
      var r = []
      var a = this.idwiseattributes
      var b = 0
      var gotid = null
      for (var k in this.selectedAttributes) {
        b = this.selectedAttributes[k]
        gotid = null
        for (var key in this.temp.originalattributes)
          if (this.temp.originalattributes[key].attribute_id == b) {
            gotid = this.temp.originalattributes[key].id
          }
        r.push({ id: gotid, product_id: this.temp.id, attribute_id: a[b].id, attribute_name: a[b].name, attrribute_value: a[b].value, merchant_id: getToken() })
      }
      this.temp.attributes = r
      console.log(this.temp, this.selectedAttributes, this.idwiseattributes)
      this.dialogAddAttributeVisible = false
      this.listLoading2 = false
    },
    getattributes() {
      postJson('getartibutes', { token: getToken() }, 'all').then(response => {
        this.atributes = response.data.data
        this.idwiseattributes = []
        for (var k in this.atributes)
          this.idwiseattributes[this.atributes[k].id] = { ...this.atributes[k] }
        console.log('attributes - ', this.atributes, this.idwiseattributes)
      })
    },
    handleAddAttribute(atr) {
      atr = { ...this.temp }
      this.selectedAttribute = null
      this.selectedAttributes = []
      for (var k in this.temp.attributes)
        this.selectedAttributes.push(this.temp.attributes[k].attribute_id)
      console.log(this.selectedAttributes)
      this.dialogAAStatus = 'Add Attribute for Product ' + this.temp.name
      this.dialgAAcreate = true
      this.dialogAddAttributeVisible = true
    },
    handleCreateFile(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_5(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file5 = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_1(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file1 = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_2(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file2 = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_3(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file3 = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_4(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file4 = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    // handleCreateMultipleFile(file, fileList) {
    //   // this.file = URL.createObjectURL(file.raw)
    //   // this.files.file = file.raw
    //   this.fileList = fileList
    //   let fileRaws = []
    //   for (let file of this.fileList){
    //     fileRaws.push(file.raw)
    //   }
    //   this.files.files = fileRaws
    //   // if (this.fileList.length > 0) {
    //   //   for (let file of this.fileList) {
    //   //     this.image.push(file.raw)
    //   //   }
    //   //   // fileName.join(", ")
    //   // }
    //   // console.log('fileeeeeeeeeeeeesList',this.fileList)
    //   console.log('file name',this.files.files)
    // },
    // handleExceed(files, fileList) {
    //   this.$message.warning(`The limit is 2, you selected ${files.length} files this time, add up to ${files.length + fileList.length} totally`)
    // },
    getProductCategories(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.listLoading = true
      // getProductCategories(page, this.search).then(response => {
      //   console.log('product category=>',response.data.data)
      //   this.categories = response.data.data.productCategory.data
      //   setTimeout(() => {
      //     this.listLoading = false
      //   }, 1.5 * 1000)
      // })
      var data = { token: this.product_query.token, page: 'all' }
      postJson('shop/product-category', data, 'all').then(res => {
        var catwithparent = [...res.data.data.categorieswithparent]
        this.cat_object = {}
        for (var k in catwithparent) {
          this.cat_object[catwithparent[k].product_category_id] = { ...catwithparent[k] }
        }
        console.log('object', this.cat_object)
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getMerchants() {
      this.loading = true
      getAllMerchant().then(response => {
        this.merchants = response.data.data
        var helpingmerchantvar = { ...this.merchants }
        var key = 0, key2 = 0;
        var a = { id: null, name: "ALL Merchant" }
        this.merchanttofilter[key] = a
        for (var k in helpingmerchantvar) {
          if (helpingmerchantvar[k].type == "shop") {
            key++
            this.merchanttofilter[key] = helpingmerchantvar[k]
            this.shops[key2] = helpingmerchantvar[k]
            key2++
          }
        }
        console.log('marchant datas', this.merchants, this.merchanttofilter)
        /*setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)*/
      })
    },
    handleCreateFil_4() { },
    filterCategory(id) {
      this.temp.category_id = null
      this.selectedcatagory = null
      console.log('merchant id', id)
      const result = this.categories.filter(element => element.merchant_id === id)
      console.log('result id', result)
      this.filteredCategories = result;

    },
    getProduct(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.product_query.page = page
      this.product_query.search = this.search
      //this.listLoading = true
      console.log('Quarrey inside this.getProduct', this.product_query)
      getShopProduct(this.product_query).then(response => {
        this.list = response.data.data.product
        this.merchant = response.data.data.merchant
        this.catagories = response.data.data.catagories
        this.units = response.data.data.units
        console.log('Merchant=>', this.merchant)
        // this.extra = response.data.extra
        //this.listLoading = false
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
      }
      this.selectedcatagory = null
    },
    handleCreate() {
      this.activeName = '1'
      this.resetTemp()
      this.temp.merchant_id = this.merchant.id
      this.selectedunit = 1
      this.temp.unit_of_measure_id = 1
      this.temp.originalattributes = []
      // console.log('add product')
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createData() {
      console.log('temp=', this.temp)
      console.log('catagory', this.selectedcatagory)
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const formData = new FormData()
          formData.append('thumbnail', this.files.file)
          // for (let file of this.fileList) {
          //   this.files.files.push(file.raw)
          //   // formData.append('product_image', image)
          // }
          formData.append('product_image1', this.files.file1)
          formData.append('product_image2', this.files.file2)
          formData.append('product_image3', this.files.file3)
          formData.append('product_image4', this.files.file4)
          formData.append('product_image5', this.files.file5)
          formData.append('name', this.temp.name)
          formData.append('url_3d_model', this.temp.url_3d_model)
          formData.append('barcode', this.temp.barcode)
          formData.append('description', this.temp.description)
          formData.append('buying_price', this.temp.buying_price)
          formData.append('selling_price', this.temp.selling_price)
          formData.append('mrp', this.temp.mrp)
          formData.append('expired_date', this.temp.expired_date)
          formData.append('category_id', this.temp.category_id)
          formData.append('merchant_id', this.temp.merchant_id)
          formData.append('unit_of_measure_id', this.temp.unit_of_measure_id)
          this.buildFormData(formData, this.temp.attributes, 'attributes');
          createProduct(formData).then(() => {
            console.log('dataaaaaaa', formData)
            this.fileList = null
            this.getProduct()
            this.dialogFormVisible = false
            this.$notify({
              title: this.$t('salesQuotation.Saved'),
              message: this.$t('salesQuotation.SuccessfullySaved'),
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },

    handleUpdate(row) {
      this.activeName = '1'
      console.log('product lsdfdf', row)
      this.temp = Object.assign({}, row) // copy obj
      this.temp.originalattributes = { ...row.attributes }
      console.log('update data', this.temp)
      this.selectedcatagory = this.temp.category_id
      this.selectedunit = this.temp.unit_of_measure_id
      const result = this.categories.filter(element => element.merchant_id === this.temp.merchant_id)
      this.filteredCategories = result;
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const formData = new FormData()
          formData.append('thumbnail', this.files.file)
          // for (let i = 0; i < this.files.files.length; i++) {
          //   const file = this.files.files[i]
          //   console.log('multiple data', file)
          //   formData.append('product_image[' + i + ']', file)
          // }
          // formData.append('product_image', this.files.files)
          formData.append('name', this.temp.name)
          formData.append('barcode', this.temp.barcode)
          formData.append('description', this.temp.description)
          formData.append('buying_price', this.temp.buying_price)
          formData.append('selling_price', this.temp.selling_price)
          formData.append('url_3d_model', this.temp.url_3d_model)
          formData.append('mrp', this.temp.mrp)
          formData.append('expired_date', this.temp.expired_date)
          formData.append('category_id', this.temp.category_id)
          formData.append('merchant_id', this.temp.merchant_id)
          formData.append('unit_of_measure_id', this.temp.unit_of_measure_id)
          this.buildFormData(formData, this.temp.attributes, 'attributes');
          //formData.append('attributes', JSON.stringify(this.temp.attributes))
          updateProduct(formData, this.temp.id).then(() => {
            this.getProduct()
            this.dialogFormVisible = false
            this.$notify({
              title: this.$t('salesQuotation.Saved'),
              message: this.$t('salesQuotation.SuccessfullyUpdated'),
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    buildFormData(formData, data, parentKey) {
      if (data && typeof data === 'object' && !(data instanceof Date) && !(data instanceof File)) {
        Object.keys(data).forEach(key => {
          this.buildFormData(formData, data[key], parentKey ? `${parentKey}[${key}]` : key);
        });
      } else {
        const value = data == null ? '' : data;

        formData.append(parentKey, value);
      }
    },
    handleDelete(row) {
      // console.log('delete',row)
      deleteSale(row.id).then(() => {
        this.init_create()
        this.$notify({
          title: this.$t('salesQuotation.Delete'),
          message: this.$t('salesQuotation.SuccessfullyDeleted'),
          type: 'success',
          duration: 2000
        })
      })
      
      this.warningDeleteDialog = false
      // const index = this.list.indexOf(row)
      // this.list.splice(index, 1)
    },
    // handleFetchPv(pv) {
    //   fetchPv(pv).then(response => {
    //     this.pvData = response.data.pvData
    //     this.dialogPvVisible = true
    //   })
    // },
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
.wrapper-products {
  /* margin: 220px auto; */
  padding: 20px 20px 10px 10px;
  background-color: #fff;
  border-radius: 15px;
  /* box-shadow: 1px 1px 5px #cbced1, -1px -1px 5px rgb(231, 229, 229); */
  /* box-shadow: 1px 1px 5px #cbced1, -1px -1px 5px rgb(231, 229, 229); */
  box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
  transition: all .3s cubic-bezier(0, 0, .5, 1);

}

.wrapper-products:hover {
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01, 1.01, 1.01);
  /* transition: all .3s cubic-bezier(0,0,.5,1); */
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

.block-link {
  display: block;
  cursor: pointer;
}

.split-para { 
  display:block;
  margin:10px; 
  font-weight: bold; 
  color: gray;
}
.split-para span { 
  display:block;
  float:right;
  width:64%;
  margin-left:10px;
  }

  .split-para-mobile { 
  display:block;
  margin:10px; 
  font-weight: bold; 
  color: gray;
}
.split-para-mobile span { 
  display:block;
  float:right;
  text-align: right;
  width:44%;
  margin-left:10px;
  }
  /* style=" float: right; display: flex; margin-left: 10px;" */
  .SearchSectionFordesktop{
    float: right; 
    display: flex;
    margin-left: 10px;
    
  }
  .SearchSectionForMobile{
    float: left; 
    margin-top: 10px;
  }
  .warningDeleteDialogDesktop{ 
    /* width: 720px; */
    width: 40%;

  }
  .warningDeleteDialogMobile{ 
    /* width: 720px; */
    width: 90%;
  }

</style>
