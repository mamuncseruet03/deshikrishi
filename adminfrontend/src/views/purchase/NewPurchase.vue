<template>
  <div class="pageContents">
    <div class="pageContentHeader" style=" margin-left: 50px; margin-top: 10px;">
      <h1 class="contents-header__title">{{ $t('purchaseNew.title') }}</h1>
    <p class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('purchaseNew.tag') }}</p>
      <el-container style="padding-left: 34px">
<!--        {{ nominalConfigAccountHead }}-->
        <!-- <el-header>Purchase</el-header> -->
        <!-- Order-->
        <!-- <h1 class="contents-header__title">Purchase List</h1><br>
    <p class="contents-header__text">You can check the Purchase summary of Purchase List.</p> -->
      </el-container>
    </div>
    
    <div class="invoiceContainer">
      <div class="InvoiceDetailsContainer">
        <el-row :gutter="20" class="InvoiceDetailsContainer-row">
          <el-form ref="topForm" :model="topForm" :rules="rules" label-position="right" label-width="120px" size="mini">
            <el-col v-for="list in company" :key="list.id" :span="6" class="companyDetails " style="padding-left: 30px; margin-left: 64px;">
              <!--<img :src="list.company_logo" alt="company logo" height="auto" width="150px"><br>
              <span><strong>{{ list.company_name }}</strong></span><br>
              <span>{{ list.company_email }}</span><br>
              <span>{{ list.company_phone }}</span><br>
              <span>{{ list.company_address }}</span>-->
              <img :src="list.shop_logo" alt="company logo" height="auto" width="150px"><br>
              <span><strong>{{ list.shop_name }}</strong></span><br>
              <span>{{ list.email }}</span><br>
              <span>{{ list.mobile }} {{ $t('purchaseNew.this') }}</span><br>
              <span>{{ list.shop_address }}</span>
            </el-col>
            <el-col :span="10">
              <el-form-item :label="$t('purchaseNew.supplier')" prop="selectedCustomer" class="">
                <el-select v-model="topForm.selectedCustomer" filterable :placeholder="$t('purchaseNew.selectSupplier')" @change="fillCustomerInformation()">
                  <el-button type="text" icon="el-icon-plus" style="padding-left: 15px" @click="handleCreateCustomer">{{ $t('purchaseNew.addSupplier') }}</el-button>
                  <el-option style=" height:0px" :disabled="true">
                  </el-option>
                  <el-option
                    v-for="item in customerLists"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id">
                    <span style="float: left">{{ item.name }}</span>
                    <span style="float: right; color: #8492a6; font-size: 13px">{{ item.discountAmount }}</span>
                  </el-option>
                </el-select>
              </el-form-item>
            
              <el-row>
                <el-col :span="10" class="customerInfo">
                  <span><strong>{{ showCustomerDetails.customer_name }}</strong></span><br>
                  <span>{{ showCustomerDetails.customer_phone }}</span><br>
                  <span>{{ showCustomerDetails.customer_email }}</span><br>
                  <span>{{ showCustomerDetails.customer_address }}</span>
                </el-col>
              </el-row>
            </el-col>
            <el-col :span="6" class="">
              <el-form-item :label="$t('purchaseNew.orderNumber')" prop="invoiceNumber">
                <el-input v-model="topForm.purchaseOrder"></el-input>
              </el-form-item>
              <el-form-item :label="$t('purchaseNew.invoiceNumber')">
                <el-input v-model="topForm.invoiceNumber"></el-input>
              </el-form-item>
              <el-form-item :label="$t('purchaseNew.issueDate')" required>
                <el-date-picker
                  v-model="topForm.date"
                  type="date"
                  aria-required="true"
                  value-format="yyyy-MM-dd"
                  placeholder="Pick a date"
                  style="width: 100%;"></el-date-picker>
              </el-form-item>
              <!-- <el-form-item v-show="isVatAndTax==true" label="Amounts are" prop="amountAre">
                <el-select v-model="topForm.amountAre" placeholder="Please Select" @change="selectedAmountAre(topForm.amountAre)">
                  <el-option
                    v-for="amount in amountsAre"
                    :key="amount.value"
                    :label="amount.label"
                    :value="amount.value"
                    style="width: 100%">
                  </el-option>
                </el-select>
              </el-form-item> -->
            </el-col>
          </el-form>
        </el-row>
      </div>
      <div class="InvoiceLinesContainer">
        <el-row>
          <el-col :span="21" :offset="1" class="invoiceLinesContainerCol">
            <invoice-table
              :items="items"
              :is-discount="isDiscount"
              :is-vat-and-tax="isVatAndTax"
              :products="productList"
              :units="units"
              :top-form="topForm"
              :table-summary="tableSummary"
              :tax-and-vat="taxAndVat"
              :purchase-config-list="purchaseConfigList"
              :chart-of-account-for-assets="chartOfAccountForAssets"
              :chart-of-account-for-income="chartOfAccountForIncome"
              :note_header="$t('purchaseNew.note')"
              @addedProduct="addedProduct"
            />
          </el-col>
        </el-row>
      </div>
      <div class="buttonsContainer" style="width: 100%">
        <el-row style="margin-bottom: 5px">
          <el-col :span="4" :offset="1" class="" style="margin-top: 10px;">
           <el-upload
              :auto-upload="false"
              class="upload-demo"
              ref="upload"
              action="https://jsonplaceholder.typicode.com/posts/"
              :on-change="handleCreateFile"
              :on-success="handleCreateFile">
              <el-button size="mini" style="width: 140px; background-color: #00b12c; color: white;">{{ $t('purchaseNew.upload') }}<i class="el-icon-upload el-icon-right"></i></el-button>
            </el-upload>
          
          </el-col>
          <el-col :span="4" :offset="15" class="" style="margin-top: 10px;">
            <el-button style="background-color: #00b12c; color: white;" size="mini" @click="createData()">{{ $t('table.save') }}</el-button>
          </el-col>
        </el-row>
      </div>

    </div>
    <!--    This modal for Add customer-->
    <customer-dialog
      :customer-types="customerTypes"
      :dialog-customer="dialogCustomer"
      :dialog-pv="dialogPv"
      :token="token"
      @handleDialogClose = "handleDialog"
      @addedCustomer="addedCustomer"/>
  </div>
</template>

<script>
import { getPurchaseConfig } from '@/api/purchase'
import { getCompany } from '@/api/userRole'
import { getShopOwner} from '@/api/login'
import { getDataNominalRecord, getNominalRecordByType, transactionHeadLineForNewPurchase } from '../../api/accounting'
import { getAllVendor, getVendor, getVendorType,getAllVendorType, createPurchaseOrder } from '../../api/purchase'
import waves from '@/directive/waves' // Waves directive
import pagination from 'laravel-vue-pagination'
import InvoiceTable from './components/InvoiceTable'
import CustomerDialog from './components/AddCustomerDialog'
import { getProducts } from '@/api/sales'
import {getShopProduct} from '@/api/inventory'
import banking from '../../api/banking'
import {getToken} from '@/utils/auth'
var moment = require('moment/moment')
export default {
  name: 'NewPurchase',
  components: { pagination, InvoiceTable, CustomerDialog },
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
      isDiscount: false,
      isVatAndTax: false,
      company: null,
      productList: [],
      purchaseConfigList: [],
      chartOfAccountForAssets: {},
      chartOfAccountForIncome: {},
      showCustomerDetails: {
        customer_name: '',
        customer_address: '',
        customer_phone: '',
        customer_email: ''
      },
      taxAndVat: [],
      // chartOfAccount: [],
      linkTo: '',
      description: '',
      customerLists: null,
      customerTypes: [],
      dialogCustomer: false,
      dialogPv: false,
      units: [
        {
          label: 'QTY',
          val: 'qty'
        },
        {
          label: 'HRS',
          val: 'hrs'
        }
      ],
      tableSummary: {
        noteOfCustomer: '',
        subTotal: 0,
        taxType: 0,
        discount: 0,
        total: 0,
        amountPaid: 0,
        amountDue: 0
      },
      items: [
        {
          product_id: null,
          description: null,
          linkTo: null,
          unitType: '',
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0
        },
        {
          product_id: null,
          description: null,
          linkTo: null,
          unitType: '',
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0
        },
        {
          product_id: null,
          description: null,
          linkTo: null,
          unitType: '',
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0
        },
        {
          product_id: null,
          description: null,
          linkTo: null,
          unitType: '',
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0
        }
      ],
      productTemp: {
      },
      customerTemp: {
        id: undefined,
        giveDiscount: false,
        discountBy: 'selling_price',
        discountAmount: 0
      },
      amountsAre: [{
        value: 'inclusive',
        label: 'TAX/VAT Type Inclusive'
      }, {
        value: 'exclusive',
        label: 'TAX/VAT Type Exclusive'
      }],
      topForm: {
        selectedCustomer: null,
        date: this.$store.getters.createInvoiceDate,
        invoiceNumber: '',
        purchaseOrder: '',
        amountAre: ''
      },
      files: {
        file: null
      },
      nominalConfigAccountHead: {
        purchaseAccount: 0,
        vatTax: 0,
        payableAccount: 0
      },
      rules: {
        amountAre: [{ required: true, message: 'Field is required', trigger: 'change' }],
        invoiceNumber: [{ required: true, message: 'Invoice number is required', trigger: 'blur' }],
        selectedCustomer: [{ required: true, message: 'Supplier is required', trigger: 'change' }],
      }
    }
  },
  created() {
    this.token=getToken()
    this.generateData()
    this.getProductsLists()
    this.getCompany()
    this.getCustomerLists()
    this.getCustomerType()
    // this.getDataNominalRecord()
    this.getTaxCode()
    this.getPurchaseConfigList()
    //this.getNominalRecordByForAssets()
   // this.getNominalRecordByForIncome()
    // this.getBranch()
    console.log('user Role=',this.$store.getters.roles, this.productList)
  },
  methods: {
    handleCreateFile(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file = file.raw
      console.log('fileeeeeeeeeeeees',this.files.file)
    },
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
    getPurchaseConfigList() {
      this.listLoading = true
      console.log('purchase config get here')
      getPurchaseConfig().then(response => {
        // console.log('sales config list', response.data.data)
        this.purchaseConfigList = response.data.data
        const discountObject = this.purchaseConfigList.find(element => element.item_name_value === 'discount')
        // console.log('Discountllllllcrete',discountObject)
        if (discountObject.default_value !== '0') {
          this.isDiscount = true
          // console.log('inside loop',this.isDiscount)
        }
        const vatAndTaxObject = this.purchaseConfigList.find(element => element.item_name_value === 'vatAndTax')
        // console.log('Vat and Tax sfsdf',vatAndTaxObject)
        if (vatAndTaxObject.is_active === 1) {
          this.isVatAndTax = true
          this.nominalConfigAccountHead.vatTax = vatAndTaxObject.nominal_account_value
          // console.log('inside loop is vat and Tax',this.isVatAndTax)
        }
        const accountPayable = this.purchaseConfigList.find(element => element.item_name_value === 'payableAccount')
        // console.log('Vat and Tax sfsdf',vatAndTaxObject)
        this.nominalConfigAccountHead.payableAccount = accountPayable.nominal_account_value
        const purchaseAccount = this.purchaseConfigList.find(element => element.item_name_value === 'purchaseAccount')
        this.nominalConfigAccountHead.purchaseAccount = purchaseAccount.nominal_account_value
        // console.log('outside loop is vat and Tax',this.isVatAndTax)
        for (let j = 0; j < this.purchaseConfigList.length; j++){
          // console.log('ddsdffffffffff')
          // console.log(this.salesConfigList[j]);
          if (this.purchaseConfigList[j].item_name_value === 'amount'){
            this.topForm.amountAre = this.purchaseConfigList[j].default_value
          }
        }
        this.listLoading = false
      })
    },
    getTaxCode() {
      banking.GetTaxCode().then(response => {
        if (response.status === 200) {
          if (response.data.code === 200) {
            this.taxAndVat = response.data.data['tax-code'].map( o => {
              let obj = {}
              obj.label = o.Code
              obj.value = o.Amount
              return obj
            })
          }
        }
      })
    },
    selectedAmountAre(data) {
      // console.log('amount are ', data)
      this.topForm.amountAre = data
      // console.log('dddddd', this.topForm.amountAre)
    },
    handleDialog(option) {
      this.dialogCustomer = option
    },
    generateData() {
      this.topForm.invoiceNumber = 'PO-' + new Date().getTime()
    },
    addedProduct() {
      this.getProductsLists()
    },
    addedCustomer() {
      this.getCustomerLists()
    },
    getProductsLists() {
      var data = {token:this.token, page:'all'}
      //getProducts().then(response => {
      getShopProduct(data).then(response => {
        this.productList = response.data.data.product
        console.log('productList', this.productList)
      })
    },
    getCompany() {
      this.loading = false
      //getCompany().then(response => {
        var data={token:this.token}
      getShopOwner(data).then(response=>{  
        this.company = [response.data.data]
        this.merchant = response.data.data
        // console.log('sdfsdfsdfsdfd')
        console.log('company, merchant',this.company, this.merchant)
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    fillCustomerInformation(row) {
      // console.log('sdfsadfsadfsdfas')
      // console.log(this.topForm.selectedCustomer)
      if (this.topForm.selectedCustomer !== null) {
        const result = this.customerLists.find(({ id }) => id === this.topForm.selectedCustomer)
        // console.log(result)
        this.showCustomerDetails.customer_name = result.name
        this.showCustomerDetails.customer_address = result.address
        this.showCustomerDetails.customer_phone = result.phone
        if (result.email === 'undefined' || result.email === 'null') {
          this.showCustomerDetails.customer_email = ''
        }
        this.showCustomerDetails.customer_email = result.email
      } else {
        return false
      }
    },
    resetTopForm() {
      this.topForm = {
        selectedCustomer: this.topForm.selectedCustomer,
        date: this.$store.getters.createInvoiceDate,
        invoiceNumber: 'PO-' + new Date().getTime(),
        purchaseOrder: '',
        amountAre: this.topForm.amountAre
      }
    },
    resetProductTemp() {
      this.items = [
        {
          product_id: null,
          description: null,
          linkTo: null,
          unitType: '',
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0
        },
        {
          product_id: null,
          description: null,
          linkTo: null,
          unitType: '',
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0
        },
        {
          product_id: null,
          description: null,
          linkTo: null,
          unitType: '',
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0
        },
        {
          product_id: null,
          description: null,
          linkTo: null,
          unitType: '',
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0
        }
      ]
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
    resetCustomerInfoTemp(){
      this.showCustomerDetails = {
        customer_name: '',
        customer_address: '',
        customer_phone: '',
        customer_email: ''
      }
    },
    createData() {
      this.$refs['topForm'].validate((valid) => {
        if (valid) {
          const filteredItems = [...this.items].filter(o => o.product_id !== null)
          const selectedCustomer = this.customerLists.find(({ id }) => id === this.topForm.selectedCustomer)
          // console.log('customer ddddddddd',result)
          const mapItemsWithProductDetails = filteredItems.map(obj => ({ ...obj,
            product: this.productList.find(element => element.id === obj.product_id) }))
          // this payload for account ledger api when create new purchase
          const payload = `{ "customer_id":"${this.topForm.selectedCustomer}",
      "invoice_number":"${this.topForm.invoiceNumber}",
      "purchase_order":"${this.topForm.purchaseOrder}",
      "date_of_issue":"${this.topForm.date}",
      "amount_are":"${this.topForm.amountAre}",
      "customer_note":"${this.tableSummary.noteOfCustomer}",
      "sub_total":"${this.tableSummary.subTotal}",
      "tax_type_total":"${this.tableSummary.taxType}",
      "discount_total":"${this.tableSummary.discount}",
      "total":"${this.tableSummary.total}",
      "amount_paid":"${this.tableSummary.amountPaid}",
      "amount_due":"${this.tableSummary.amountDue}",
      "details":${JSON.stringify(mapItemsWithProductDetails)},
      "customer":${JSON.stringify(selectedCustomer)},
      "purchaseAccount":"${this.nominalConfigAccountHead.purchaseAccount}",
      "payableAccount":"${this.nominalConfigAccountHead.payableAccount}",
      "vat_tax_account":"${this.nominalConfigAccountHead.vatTax}"}`
          // this date for create new purchase
      var branch_id=0;
          if(this.merchant.branch) {
            branch_id = this.merchant.branch.id;
          }    
          const formData = new FormData()
          formData.append('file', this.files.file)
          formData.append('customer_id', this.topForm.selectedCustomer)
          formData.append('branch_id', branch_id)
          formData.append('invoice_number', this.topForm.invoiceNumber)
          formData.append('purchase_order', this.topForm.purchaseOrder)
          formData.append('date_of_issue', this.topForm.date)
          formData.append('amount_are', this.topForm.amountAre)
          formData.append('products', JSON.stringify(filteredItems))
          formData.append('customer_note', this.tableSummary.noteOfCustomer)
          formData.append('sub_total', this.tableSummary.subTotal)
          formData.append('tax_type_total', this.tableSummary.taxType)
          formData.append('discount_total', this.tableSummary.discount)
          formData.append('total', this.tableSummary.total)
          formData.append('amount_paid', this.tableSummary.amountPaid)
          formData.append('amount_due', this.tableSummary.amountDue)
          formData.append('vat_tax_account', this.nominalConfigAccountHead.vatTax)
          formData.append('token', this.token)
          
          // const item = this.items.some(product => product.product_id === null)
          // if (item) {
          //   this.$notify.error({
          //     title: 'Error',
          //     message: 'Please Select Product'
          //   })
          //   return
          // }
          const firstDayOfMonth = moment().startOf('month').format('YYYY-MM-DD')
          const selectedDate = this.topForm.date
          console.log('dateeeeeeeeeee', firstDayOfMonth)
          console.log('dateeeeeeeeeee selected', selectedDate)
          if (this.topForm.date < firstDayOfMonth) {
            console.log('Invalid date')
            this.$notify({
              title: 'Error',
              message: 'Date must select within month or future',
              type: 'error',
              duration: 2000
            })
          } else {
            // date is future
            console.log('valid date')
            createPurchaseOrder(formData).then(response => {
              if (response.status === 200) {
                // console.log('sssssssssssssssss')
                //transactionHeadLineForNewPurchase(payload).then(() => {
                  this.resetTopForm()
                  this.resetProductTemp()
                  this.resetTableSummary()
                  this.getPurchaseConfigList()
                  this.resetFile()
                  // this.resetCustomerInfoTemp()
                  this.$router.push({ path: 'Purchase-List' })
                  this.$notify({
                    title: 'Saved',
                    message: 'Successfully Saved',
                    type: 'success',
                    duration: 2000
                  })
                //})
              }
              // this.resetTopForm()
              // this.resetProductTemp()
              // this.resetTableSummary()
              // this.resetCustomerInfoTemp()
              // this.$router.push({ path: 'Purchase-List' })
              // this.$notify({
              //   title: 'Saved',
              //   message: 'Successfully Saved',
              //   type: 'success',
              //   duration: 2000
              // })
            })
          }
        }
      })
    },
    // getDataNominalRecord() {
    //   this.listLoading = true
    //   getDataNominalRecord().then(response => {
    //     if (response.status === 200) {
    //       this.chartOfAccount = Array.isArray( response.data.data ) ? response.data.data : []
    //     }
    //     // this.chartOfAccount = response.data.data
    //     // console.log(this.chartOfAccount)
    //     this.listLoading = false
    //   })
    // },
    // handleAddItem() {
    //   this.items.push({
    //     product_id: null,
    //     description: null,
    //     allocatedTo: null,
    //     unitType: '',
    //     unitValue: null,
    //     unitPrice: 0,
    //     taxType: null,
    //     discount: null,
    //     amount: 0
    //   })
    // },
    getCustomerLists() {
      //getAllVendor().then(response => {
        var page = 'all'
      getVendor(page+'&token='+this.token).then(response => {
        console.log('all vendor of '+this.token,response.data)
        this.customerLists = response.data//.data
      })
    },
    resetTemp() {
      this.customerTemp = {
        id: undefined,
        giveDiscount: false,
        discountBy: 'selling_price',
        discountAmount: 0
      }
    },
    resetFile() {
      this.files = {
        file: null
      }
    },
    getCustomerType() {
      //getAllVendorType().then(response => {
      getVendorType('all&token='+this.token).then(response => {
        console.log(response.data)
        //this.customerTypes = response.data.data
        this.customerTypes = response.data
        setTimeout(() => {
        }, 1.5 * 1000)
      })
    },
    handleCreateCustomer() {
      // console.log('ssssssssss', this.dialogCustomer)
      this.resetTemp()
      this.dialogCustomer = true
    }
  }
}
</script>
<style scoped>
  .pageContentHeader {
    font-size: 23px;
  }
  .InvoiceDetailsContainer-row.el-row {
    margin-left: 10px;
    margin-bottom: 29px;
  }
  .input-group-left {
    position: relative;
    display: table;
    border-collapse: separate;
  }
  .customerInfo.el-col.el-col-10 {
    margin-left: 119px;
    font-size: 13px;
  }
  .companyDetails.el-col.el-col-6 {
    font-size: 14px;
  }
  .el-upload-dragger .el-icon-upload {
    font-size: 35px;
    color: #c0c4cc;
    /* margin: 40px 0 16px; */
    /*line-height: 49px;*/
  }
  .avatar-uploader.thumbnail.el-upload-dragger {
    height: 38px;
    width: 98px;
  }
  /*.avatar-uploader {*/
  /*  padding: 5px 0px;*/
  /*}*/
  /*.thumbnail .el-upload--picture-card {*/
  /*  width: 80px;*/
  /*  height: 80px;*/
  /*  background-color: #1e1e1f;*/
  /*  border: none;*/
  /*}*/

  .wrapper-newPurchase{
    /* margin: 220px auto; */
    padding: 30px 30px 30px 30px;
    background-color: #fff;
    border-radius: 15px;
     box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);

}
.wrapper-newPurchase:hover{
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01,1.01,1.01);
  /* transition: all .3s cubic-bezier(0,0,.5,1); */
}

@media only screen and (min-width: 820px) {
  /* For tablets: */
  .customerSectionClass{
    width:auto;
    padding-left: 0;
    margin-left: 10px;
    
  }
  .merchantInfoSection{
    width: 230px;
  }



}
@media only screen and (min-width: 1080px) {
  /* For desktop: */

  .customerSectionClass{
    width:330px
  }
  .merchantInfoSection{
    width: 260px;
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
</style>
