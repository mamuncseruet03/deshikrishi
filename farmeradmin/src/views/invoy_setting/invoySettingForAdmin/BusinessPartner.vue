<template>
  <div class="app-container">

    <div class="filter-container">
      <span>Select Merchant: </span>
      <adminselectmerchant @change="merhantselected" :working="working" ></adminselectmerchant>
      <!-- <el-button v-if="merchantselected_id > 0" class="filter-item"  type="primary" icon="el-icon-edit" @click="handleCreate">{{ $t('table.add') }}</el-button>       -->
      <!-- <el-button v-if="merchantselected_id > 0" class="filter-item" style="float: right;" type="primary" icon="el-icon-plus" @click="handleCreate2">Add Product</el-button> -->
      <div style="width: 300px;float:right;margin-right: 4px;" class="filter-item">
      <el-input clearable v-if="merchantselected_id > 0" :placeholder="$t('table.title')" v-model="search"  @keyup.enter.native="getProduct()" @clear="ClearSearch()">
        <el-button slot="append" v-waves  type="primary" icon="el-icon-search" @click="getProduct()">{{ $t('table.search') }}</el-button>
      </el-input>
      </div>
    </div>

    <el-row v-if="merchantselected_id > 0">
      <!-- <i @click="handleBack" style=" padding: 8px; background-color: gainsboro; cursor: pointer; border-radius: 5px;"
        class="el-icon-back"></i> -->
      <span style="position:relative; left:5px; text-align: left;" class="contents-header__title">
        <!-- {{ editproduct?'Edit Quote':$t('Business Partner') }} -->
        {{ $t('purchaseBusinessPartner.title') }} 
      </span>
      <p style="position:relative; left:0px; text-align: left;" class="contents-header__text">{{
        $t('purchaseBusinessPartner.tagline') }}</p>
    </el-row>

    <div v-if="merchantselected_id > 0" class="filter-container">
      <el-input :placeholder="$t('table.title')" style="width: 200px;" class="filter-item"
        @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item background_color_button" style="color: white;" icon="el-icon-search"
        @click="handleFilter">{{ $t('table.search') }}</el-button>
      <el-button class="filter-item background_color_button" style="margin-left: 10px; color: white;"
        icon="el-icon-edit" @click="handleCreateCustomer">{{ $t('purchaseBusinessPartner.addBusinessPartner')
        }}</el-button>
    </div>

    <div v-if="merchantselected_id > 0">
    <el-table  v-if="device !== 'mobile'" v-loading="loadding"
    :data="customerLists"
    :key="tableKey"
    border
    fit
    highlight-current-row
    style="width: 100%;"
    >
   
      <el-table-column :label="$t('purchaseBusinessPartner.customerName')" min-width="130px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column :label="$t('purchaseBusinessPartner.nameOfPersonInCharge')" min-width="180px">
        <template slot-scope="scope">
          <span>{{ scope.row.contact_person }}</span>
        </template>
      </el-table-column> -->
      <el-table-column :label="$t('purchaseBusinessPartner.Tabiltitle')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.title }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseBusinessPartner.postCode')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.post_code }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseBusinessPartner.address')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.address }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column :label="$t('purchaseBusinessPartner.buildingName')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.departmentname }}</span>
        </template>
      </el-table-column> -->

      <!-- <el-table-column :label="$t('addCustomerDialog.DepartmentName')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.departmentname }}</span>
        </template>
      </el-table-column> -->
      <el-table-column :label="$t('purchaseBusinessPartner.phone')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.phone }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column :label="$t('purchaseVendor.tblFld10')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.contact_person }}</span>
        </template>
      </el-table-column> -->
      <el-table-column  :label="$t('table.actions')"
        align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>
        </template>
      </el-table-column>
    </el-table>
 <pagination style="float:right;margin-top: 15px;" :data="customerLists" @pagination-change-page="getCustomerLists"></pagination>
    <el-table v-if="device == 'mobile'" border fit highlight-current-row style="width: 100%;">
      <el-table-column :label="$t('purchaseBusinessPartner.id')" prop="VendorId" sortable="custom" align="center"
        width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseBusinessPartner.customerName')" width="130px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseBusinessPartner.departmentName')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.type.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseBusinessPartner.nameOfPersonInCharge')" min-width="200px">
        <template slot-scope="scope">
          <span>{{ scope.row.address }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseBusinessPartner.Tabiltitle')" min-width="100%">
        <template slot-scope="scope">
          <span>{{ scope.row.city }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseBusinessPartner.postCode')" min-width="100%">
        <template slot-scope="scope">
          <span>{{ scope.row.state }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseBusinessPartner.address')" min-width="100%">
        <template slot-scope="scope">
          <span>{{ scope.row.zipcode }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseBusinessPartner.buildingName')" min-width="190px">
        <template slot-scope="scope">
          <span>{{ scope.row.phone }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseBusinessPartner.phone')" min-width="100%">
        <template slot-scope="scope">
          <span>{{ scope.row.email }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column :label="$t('purchaseVendor.tblFld10')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.contact_person }}</span>
        </template>
      </el-table-column> -->
      <el-table-column :label="$t('table.actions')"
        align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>


    <add-customer-dialog  :dialog-customer="dialogCustomer" @handleDialogClose="handleDialog" @addedCustomer="addedCustomer" @addNewCustomer="addNewCustomer" :key="componentKey" :customerTemp="customerTemp"/>
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
import { getProducts, getProductCategoriesForDialog, getCustomers, getAllMerchant, createInvoiceOrder, updateInvoiceOrder, getSalesInvoiceConfig } from '@/api/sales'
import waves from '@/directive/waves' // Waves directive
import pagination from 'laravel-vue-pagination'
import InvoiceTable from '@/views/components/invoice/InvoiceTable'
import AddCustomerDialog from '@/views/components/AddCustomerDialog'
// import banking from '../../api/banking'
import { getShopOwner } from '@/api/login'
import { getToken } from '@/utils/auth'
import { postJson, getPage } from '@/api/general'

import addopeningstock from '@/views/components/addopeningstock'
import AddCategory from '@/views/components/AddCategoryDialog'
import adminselectmerchant from '@/views/components/adminselectmerchant'


var moment = require('moment/moment')

export default {
  name: 'BusinessPartnerList',
  components: { AddCategory, addopeningstock, AddCustomerDialog, InvoiceTable, adminselectmerchant },
  props: {
    editproduct: {
      type: Boolean,
      default: false
    },
    convert: {
      type: Boolean,
      default: false
    },
    product: {
      type: Object,
      default: function () {
        return {}
      }
    },
  },
  data() {
    return {
 componentKey: 0,
      merchantselected_id:0,
      working:true,
      product_query:{
        token: getToken(),
        search: '',
        page: null,
      },

      temp:'',
        tableKey: 0,
         page: 1,
      inputstatus: {
        ok_1: false,
      },
       loadding:false,
      checked: true,
      activeNames: [''],
      pickerOptions: {
        shortcuts: [{
          text: 'Today',
          onClick(picker) {
            picker.$emit('pick', new Date());
          }
        }, {
          text: 'Yesterday',
          onClick(picker) {
            const date = new Date();
            date.setTime(date.getTime() - 3600 * 1000 * 24);
            picker.$emit('pick', date);
          }
        }, {
          text: 'A week ago',
          onClick(picker) {
            const date = new Date();
            date.setTime(date.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', date);
          }
        }]
      },
      datevalue1: '',
      datevalue2: '',
      is_product_Selected: false,
      addNewCustomer: true,
      branches: [],
      current_stock: [],
      current_warehouseaddress: '',
      temp_attributes: [],
      ref_row: {},
      openingTemp: {
        quantity: 0,
        atr: [],
      },
      cat_selected: [],
      productattributes: [],
      dialogAddOpeningStatus: false,
      productcost: null,
      warehouses: [],
      productmargin: null,
      productprofit: null,
      operationmode: "Create",


      salesInvoiceConfigList: [],
      sedo: [],
      units: [],
      activeIndex: '0',
      imageUrl: '',
      delivery: false,
      dialogImageUrl: '',
      dialogVisible: false,
      categoryaddvisible: false,
      salesConfigList: [],
      purchaseConfigList: [],
      filteredCategories: [],
      files: {
        file: null,
        files: []
      },
      image: [],
      fileList: [],
      precall: true,
      productTemp: {
        name: null,
        status: "Active",
        images: [],
        image: null,
        product_type: null,
        product_type_id: null,
        type_attributes: [],
        default_type_attributes: [],
        unit_of_measure_id: null,
      },
      noofimage: 1,
      tax: 4.0,
      productcategories: [],
      updatedatas: {},
      deleteimages: [],
      addimages: [],
      updatedattributes: [],
      deleteattribute: 0,
      cat_object: {},
      typemenu: [],
      merchant: {},

      isDiscount: false,
      isVatAndTax: false,
      company: null,
      merchant: [],
      productList: [],
      filteredProductList: [],
      merchants: [],
      filteredCustomers: [],
      categories: [],
      salesConfigList: [],
      showCustomerDetails: {
        customer_name: '',
        customer_address: '',
        customer_phone: '',
        customer_email: '',
        postcode: '',
      },
      taxAndVat: [],
      description: '',
      customerLists: [],
      dialogCustomer: false,
      productTemp: {
      },
      customerTemp: {
        id: undefined,
        giveDiscount: false,
        discountBy: 'selling_price',
        discountAmount: 0,
        dialogStatus: "add",
        address: ''
      },
      amountsAre: [{
        value: 'inclusive',
        label: 'TAX/VAT Type Inclusive'
      },
      {
        value: 'exclusive',
        label: 'TAX/VAT Type Exclusive'
      }],
      topForm: {
        selectedCustomer: null,
        selectedMerchant: null,
        date: this.$store.getters.createInvoiceDate,
        invoiceNumber: '',
        purchaseOrder: '',
        amountAre: ''
      },
      rules: {
        amountAre: [{ required: true, message: 'Field is required', trigger: 'change' }],
        invoiceNumber: [{ required: true, message: 'Invoice number is required', trigger: 'blur' }],
        selectedCustomer: [{ required: true, message: 'Customer is required', trigger: 'change' }],
        selectedMerchant: [{ required: true, message: 'Merchant is required', trigger: 'change' }]
      },
      billing_addresses: [],
      last_billing_address: {},
    }
  },
  computed: {
    ...mapGetters([
      'device'
    ])
  },
  watch: {

  },
  created() {
    this.getCustomerLists()
    
  },
  mounted() {
  },
  methods: {

    merhantselected(merchant){
      if(merchant.id && merchant.id > 0){
        this.merchant = merchant
        this.merchantselected_id=merchant.id
        //this.userinfo.token = merchant.email
        console.log('this.merchantselected_id--',this.merchantselected_id)
        this.product_query.token = merchant.email
        this.working = true
        this.search = ""
        // this.init_create()
        // this.getDataNominalRecordMerchant()
        this.getCustomerLists()
        
      }
      else{
        this.merchant={}
        this.merchantselected_id=0
        //this.userinfo.token=null
        this.product_query.token = null
      }
      console.log(merchant)
    },

    date_of_issue_changed(ev) {
      console.log('date_of_issue_changed', this.topForm.date_of_issue, ev)
    },
    updateParent(selectedItems) {
      console.log(selectedItems)
      this.is_product_Selected = false
      for (var item in selectedItems) {
        console.log(item)
        if (selectedItems[item].product_id != null) {
          this.is_product_Selected = true
          console.log("Add")
        }
      }

    },

    handleBack(val = false) {
      this.$emit('handleDialogClose', val)
      this.resetTemp()
    },
    setcustomerid(cid) {
      this.topForm.selectedCustomer = cid
      this.fillCustomerInformation()

      this.dialogCustomer = false
      console.log(this.topForm.selectedCustomer)
    },
    selectedAmountAre(data) {
      // console.log('amount are ', data)
      this.topForm.amountAre = data
      // console.log('dddddd', this.topForm.amountAre)
    },
    handleDialog(option) {
      this.dialogCustomer = option
    },

    handleUpdate(row) {
       console.log("updating")
         this.componentKey += 1;  
      this.customerTemp = { ...row } //Object.assign({}, row) // copy obj
      this.customerTemp.dialogStatus = "update"
      console.log('this.businessPartnerData',this.customerTemp)
      this.dialogStatus = 'update'
      this.dialogCustomer = true
      // this.dialogCustomer = false
      // this.$nextTick(() => {
      //   this.$refs['dataForm'].clearValidate()
      // })
    },

    addedCustomer(cid) {
      this.getCustomerLists()
      this.topForm.selectedCustomer = cid
      this.dialogCustomer = false
    },
    getMerchants() {
      this.loading = true
      getAllMerchant().then(response => {
        this.merchants = response.data.
        console.log('response....',response)
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getCompany() {
      this.loading = false
      getCompany().then(response => {
        this.company = response.data.data
        // console.log('sdfsdfsdfsdfd')
        // console.log(this.company)
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    resetTopForm() {
      this.topForm = {
        selectedCustomer: this.topForm.selectedCustomer,
        date: this.$store.getters.createInvoiceDate,
        invoiceNumber: 'IV-' + new Date().getTime(),
        purchaseOrder: '',
        amountAre: this.topForm.amountAre
      }
    },
    resetTableSummary() {
      this.tableSummary = {
        noteOfCustomer: '',
        subTotal: 0,
        taxType: 0,
        discount: 0,
        total: 0,
        amountPaid: 0,
        amountDue: 0
      }
    },
    resetCustomerInfoTemp() {
      this.showCustomerDetails = {
        customer_name: '',
        customer_address: '',
        customer_phone: '',
        customer_email: ''
      }
    },
    resetFile() {
      this.files = {
        file: null
      }
    },
     getCustomerLists(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.loadding = true
      // getCustomers(page, '',this.$store.getters.userInfo.merchant_id).then(response => {
      getCustomers(page, '',this.merchantselected_id).then(response => {
        this.customerLists = response.data.data.customer.data
        console.log('this.customerLists',this.customerLists)
        // console.log("This is Customers section",this.filteredCustomers)
        //this.fillCustomerInformation()
        //this.loadding = true
        setTimeout(() => {
          this.loadding = false
        }, 1.5 * 1000)
      })
    
    },
    remoteMethod(query) {

      this.loading = true;
      getCustomers(null, null, this.topForm.selectedMerchant).then(response => {
        this.customerLists = response.data.data.customer

        this.options = this.customerLists
        this.loading = false
      })


    },
    resetTemp() {
      this.customerTemp = {
        id: undefined,
        giveDiscount: false,
        discountBy: 'selling_price',
        discountAmount: 0,
        dialogStatus: "add",
        address: ''

      }
    },
    handleFilter() {
     
    },
    handleDelete(row) {
      deleteCustomer(row.id).then(() => {
        this.getCustomerLists()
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
    handleCreateCustomer() {
        this.componentKey += 1;  
       console.log("Creating")
       this.$forceUpdate();
      // console.log('ssssssssss', this.dialogCustomer)
      this.resetTemp()
      this.addNewCustomer = true
      // this.customerTemp = Object.assign({}, row)
      this.mobilesearched = false
      this.dialogCustomer = true
    }
  }
}
</script>
<style>
.el-form-item__label {
  padding-bottom: 0px !important;
  margin-bottom: 0px !important;
}

.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
}

.midle_add_button {
  padding-top: 0px;
}

@media only screen and (min-width: 992px) {
  .midle_add_button {
    padding-top: 150px;
  }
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

.totals-table {
  width: 100%;
}

table {
  text-indent: 0;
  border-color: inherit;
  border-collapse: collapse;
}

table {
  border-spacing: 0;
  border-collapse: collapse;
}

.totals-table .totals-table__label {
  padding-right: 8px;
}

.totals-table td {
  padding: 4px 0;
}

.totals-table .totals-table__value {
  min-width: 100px;
  padding-right: 8px;
  text-align: right;
}

.totals-table td {
  padding: 4px 0;
}

.status-box .status-box__submit {
  margin-top: 16px;
}

.button.button--color-main.button--disabled {
  /* background-color: #00b12c; */
  box-shadow: none;
  color: #fff;
  pointer-events: none;
}

.button.button--blocked-true {
  display: flex;
  justify-content: center;
  width: 100%;
}

.status-box__label {
  margin-top: 26px;
  color: #757575;
  font-size: 12px;
  font-weight: 700;
  line-height: 18px;
}

.status-item__inner {
  display: flex;
  align-items: center;
  margin: 8px 0;
  font-size: 14px;
}

.field-label {
  position: relative;
  align-items: center;
  color: #000;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
}

.section-title__text {
  flex: 1;
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
}

.el-dialog__title {
  line-height: 24px;
  font-size: 16px;
  font-weight: 700;
  color: #000;
}

.info-box {
  display: inline-flex;
  align-items: center;
  padding: 0 16px;
  border-radius: 4px;
  background-color: #f9f9f9;
  color: #000;
  margin-left: 12px;
  padding: 12px 0;

}

.info-box--mb {
  margin-bottom: 16px;
}

.info-box {
  display: inline-flex;
  align-items: center;
  padding: 0 16px;
  border-radius: 4px;
  background-color: #f9f9f9;
  color: #000;
}

.info-box__icon {
  color: #686868;
}

.info-box__message {
  margin-left: 12px;
  padding: 12px 0;
  font-size: 14px;
  white-space: pre-wrap;
}


.info-box .info-box__icon,
.info-box .info-box__message {
  display: flex;
  align-items: center;
}

.st0 {
  fill: #01A601;
}
</style>

