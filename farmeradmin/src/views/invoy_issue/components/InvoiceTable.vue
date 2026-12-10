<template>
  <div>
  <div class="invoiceTable">
    <!--    {{ chartOfAccountForIncome }}-->
    <!--    {{ dialogShow }}-->
    <!--    {{ salesConfigList }}-->
    <!--    AAAAAAAAAA {{ topForm }}-->
    <!--    {{ isDiscount }} discount-->
    <!--    {{ isVatAndTax }} vat tax-->
    <table class=" table table-bordered table-condensed" width="100%">
      <thead>
        <tr style="padding: 0;">
          <th class="text-center">Items</th>
          <th class="text-center">Description</th>
          <th class="text-center" colspan="2">Units</th>
          <th class="text-center">Rate</th>
          <th v-show="isDiscount===true" class="text-center">Discount(%)</th>
          <th v-show="isVatAndTax===true" class="text-center">VAT/TAX(%)</th>
          <th class="text-center">Amount</th>
          <th class="text-center" colspan="2">Action</th>
        </tr>
      </thead>
      <tbody id="invoiceLines" ref="invoiceLines">
        <tr v-for="(item, index) in items" :key="index" style="padding: 0;">
          <td style="width: 15%">
            <el-select v-model="item.product_id" class="tableLines" clearable placeholder="Select Product" size="mini" @clear="handleClear(item)" @change="fillRowDefaultValue(item, item.product_id,index)">
    <!--              <el-button type="text" icon="el-icon-plus" style="padding-left: 15px" @click="handleAddProduct()">Add Product</el-button>-->
              <el-option
                v-for="product in products"
                :key="product.id"
                :label="product.name"
                :value="product.id">
                <span style="float: left">{{ product.name }}</span>
                <span style="float: right; color: #8492a6; font-size: 13px">{{ product.actual_qty }}</span>
              </el-option>
            </el-select>
          </td>
          <td id="description" style="width: 18%">
            <el-input v-model="item.description" value="product.description" class="tableLines" placeholder="Description" size="mini" ></el-input>
          </td>
          <td style="width: 6%">
          <el-input :disabled="true" v-model="item.unitType" value="product.unit.name" class="tableLines" placeholder="" size="mini"></el-input>
            <!-- <el-select v-model="item.unitType" clearable placeholder="Select" class="tableLines" size="mini">
              <el-option
                v-for="unit in units"
                :key="unit.val"
                :label="unit.label"
                :value="unit.val">
              </el-option>
            </el-select> -->
          </td>
          <td style="width: 6%">
            <el-input v-model="item.unitValue" type="number" :min="0" :max="item.maxunit?item.maxunit:0" class="tableLineQuantityAndPrice" size="mini" :disabled="false" @input="lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType)">
            </el-input>
          </td>
          <td style="width: 10%">
            <el-input v-model="item.unitPrice" type="number" class="tableLineQuantityAndPrice" size="mini" @input="lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType)">
            </el-input>
          </td>
          <td style="width: 8%" v-show="isDiscount===true">
            <el-input v-model="item.discount" type="number" class="tableLineQuantityAndPrice" size="mini" @input="lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType)">
            </el-input>
          </td>
          <td style="width: 10%" v-show="isVatAndTax===true">
            <el-select v-model="item.taxType" placeholder="Select" clearable class="tableLines" size="mini" @change="lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType)">
              <el-option
                v-for="tax in taxAndVat"
                :key="tax.value"
                :label="tax.value"
                :value="tax.value">
                <span style="float: left">{{ tax.label }}</span>
                <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
                <span style="float: right; color: #8492a6; font-size: 13px">{{ `${tax.value}%` }}</span>
              </el-option>
            </el-select>
          </td>
          <td style="width: 10%;text-align: right;padding-right: 6px">
            <span>{{ item.amount }}</span>
          </td>
          <td style="width: 2%;padding: 3px 1px 1px 2px">
            <el-button icon="el-icon-plus" size="mini" circle style="padding: 3px" @click="handleAddItem()"></el-button>
          </td>
          <td style="width: 2%;padding: 3px 1px 1px 2px">
            <el-button icon="el-icon-close" size="mini" circle style="padding: 3px" @click="handleDeleteItem(item)"></el-button>
          </td>
        </tr>
      </tbody>
      <tfoot id="invoiceFooter">
        <tr v-if="isDiscount===false && isVatAndTax === false" style="padding: 0;">
          <td class="invoiceNotesContainer" colspan="2" :rowspan="rp">
            <el-row style="margin-top: 19px">
              <el-col :span="14">
                <span style="font-size: 14px">Notes to customer</span>
              </el-col>
            </el-row>
            <el-row style="margin-top: 6px">
              <el-col :span="14">
                <el-input
                  v-model="tableSummary.noteOfCustomer"
                  :rows="4"
                  type="textarea">
                </el-input>
              </el-col>
            </el-row>
          </td>
          <td class="invoiceNotesContainer_r" colspan="3" :rowspan="rp">
            <el-row style="margin-top: 19px">
              <el-col :span="18">
                <span style="font-size: 14px">Gift Code</span>
              </el-col>
            </el-row>
            <el-row style="margin-top: 6px">
              <el-col :span="18">
                <el-input
                  v-model="tableSummary.code"
                  type="text">
                </el-input>
              </el-col>
            </el-row>
            <el-row style="margin-top: 19px">
              <el-col :span="18">
                <el-button type="success" v-if="tableSummary.code && !giftapplied" @click="applygiftcode">Apply</el-button>
                <el-button type="warning" v-if="giftapplied" @click="cancelgift()">Cancel Gift</el-button>
              </el-col>
            </el-row>
          </td>
          <td class="subTotalLabel" colspan="2">
            <span>Subtotal</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.subTotal | formatNumber }} </span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr v-if="(isDiscount===false && isVatAndTax === true) || (isDiscount===true && isVatAndTax === false)" style="padding: 0;">
          <td class="invoiceNotesContainer" colspan="2" :rowspan="rp+1">
            <el-row style="margin-top: 19px">
              <el-col :span="14">
                <span style="font-size: 14px">Notes to customer</span>
              </el-col>
            </el-row>
            <el-row style="margin-top: 6px">
              <el-col :span="14">
                <el-input
                  v-model="tableSummary.noteOfCustomer"
                  :rows="4"
                  type="textarea">
                </el-input>
              </el-col>
            </el-row>
          </td>
          <td class="invoiceNotesContainer_r" colspan="3" :rowspan="rp+1">
            <el-row style="margin-top: 19px">
              <el-col :span="18">
                <span style="font-size: 14px">Gift Code</span>
              </el-col>
            </el-row>
            <el-row style="margin-top: 6px">
              <el-col :span="18">
                <el-input
                  v-model="tableSummary.code"
                  type="text">
                </el-input>
              </el-col>
            </el-row>
            <el-row style="margin-top: 19px">
              <el-col :span="18">
                <el-button type="success" v-if="tableSummary.code && !giftapplied" @click="applygiftcode">Apply</el-button>
                <el-button type="warning" v-if="giftapplied" @click="cancelgift()">Cancel Gift</el-button>
              </el-col>
            </el-row>
          </td>
          <td class="subTotalLabel" colspan="2">
            <span>Subtotal</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.subTotal | formatNumber }} </span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr v-if="isDiscount===true && isVatAndTax===true" style="padding: 0;">
          <td class="invoiceNotesContainer" colspan="2" :rowspan="rp+2">
            <el-row style="margin-top: 19px">
              <el-col :span="14">
                <span style="font-size: 14px">Notes to customer</span>
              </el-col>
            </el-row>
            <el-row style="margin-top: 6px">
              <el-col :span="14">
                <el-input
                  v-model="tableSummary.noteOfCustomer"
                  :rows="4"
                  type="textarea">
                </el-input>
              </el-col>
            </el-row>
          </td>
          <td class="invoiceNotesContainer_r" colspan="3" :rowspan="rp+2">
            <el-row style="margin-top: 19px">
              <el-col :span="18">
                <span style="font-size: 14px">Gift Code</span>
              </el-col>
            </el-row>
            <el-row style="margin-top: 6px">
              <el-col :span="18">
                <el-input
                  v-model="tableSummary.code"
                  type="text">
                </el-input>
              </el-col>
            </el-row>
            <el-row style="margin-top: 19px">
              <el-col :span="18">
                <el-button type="success" v-if="tableSummary.code && !giftapplied" @click="applygiftcode">Apply</el-button>
                <el-button type="warning" v-if="giftapplied" @click="cancelgift()">Cancel Gift</el-button>
              </el-col>
            </el-row>
          </td>
          <td class="subTotalLabel" colspan="2">
            <span>Subtotal</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.subTotal | formatNumber }} </span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr v-show="isVatAndTax===true" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span>TAX/VAT</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.taxType | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

        <tr v-show="isDiscount===true" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span>Discount</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.discount | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr v-if="tableSummary.code_amount" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span>Gift Voucher</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.code_amount }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr v-if="tableSummary.rewardamount" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span>Reward</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.rewardamount }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>        
        <tr style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span style="font-weight: 600">Total</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation" style="font-weight: 600">{{ tableSummary.total | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span>Amount paid</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.amountPaid | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span style="font-weight: 600">Amount due</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation" style="font-weight: 600">{{ tableSummary.amountDue | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
      </tfoot>
    </table>
  </div>
     <el-dialog  :close-on-press-escape="false"	:close-on-click-modal="false"	:title="dialog.selectProductBarcode.title" :visible.sync="dialog.selectProductBarcode.visible"><!--:before-close="beforeclosebarcodeselection"-->
      <el-form ref="dataForm2" :rules="rules2" :model="temp2" label-position="left" label-width="180px" style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('Select the Product')" prop="barcode_id">
            <el-select v-model="productselection.barcode_id"  placeholder="Select attribute" style="width: 100%">
              <el-option
                v-for="item in barcodes"
                :key="item.id"
                :label="item.barcode + ' [ '+item.selling_price+' Tk ]'"
                :value="item.id">
                <div style="display: inline-flex;">                
                <VueBarcode id="bcrpr" :value="item.barcode" marginTop="1" marginBottom="1" fontSize="11" height="10" width="1">
                    Show this if the rendering fails.
                  </VueBarcode>
                  <span>{{item.selling_price}} Tk [ {{barcodeatributes(item.attributes)}} ]</span>
                </div>
              </el-option>  
            </el-select>
          </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="cancelbarcodedialog">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="barcodeselected()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>  
      <!--    <product-dialog-->
      <!--      :categories="categories"-->
      <!--      :merchants="merchants"-->
      <!--      :dialog-show="dialogShow"-->
      <!--      @handleDialogClose = "handleDialog"-->
      <!--    />-->
  </div>
</template>
<script>
import ProductDialog from '@/views/components/AddProductDialog'
import { getProductCategoriesForDialog, getMerchants } from '@/api/sales'
import { createProduct } from '@/api/inventory'
import {postJson, getPage} from '@/api/general'
import VueBarcode from 'vue-barcode'
import {getToken} from '@/utils/auth'

var numeral = require('numeral')
export default {
  name: 'InvoiceTable',
  components: { VueBarcode, ProductDialog },
  filters: {
    formatNumber: function(value) {
      return numeral(value).format('0,0.00')
    }
  },
  props: {
    isDiscount: {
      type: Boolean,
      default: false
    },
    redeem_multiplier:{
      type:Number,
      default:0
    },
    customer_id:{
      type:Number,
      default:null
    },
    isVatAndTax: {
      type: Boolean,
      default: false
    },
    items: {
      type: Array,
      default: function() {
        return [
          {
            product_id: null,
            description: null,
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
      }
    },
    products: {
      type: Array,
      default: function() {
        return []
      }
    },
    tableSummary: {
      type: Object,
      default: function() {
        return {
          noteOfCustomer: '',
          subTotal: 0,
          taxType: 0,
          discount: 0,
          total: 0,
          amountPaid: 0,
          amountDue: 0,
          code:"",
          codecustomer_id:null,
          code_amount:0,
          code_id:null,
          rewardamount:0,
        }
      }
    },
    topForm: {
      type: Object,
      default: function() {
        return {
          selectedCustomer: null,
          date: this.$store.getters.createInvoiceDate,
          invoiceNumber: '',
          purchaseOrder: '',
          amountAre: '',
          selectedCustomerReward:0,
          rewardApply:false,
        }
      }
    },
    units: {
      type: Array,
      default: function() {
        return [
          {
            label: 'QTY',
            val: 'qty'
          },
          {
            label: 'HRS',
            val: 'hrs'
          }
        ]
      }
    },
    taxAndVat: {
      type: Array,
      default: function() {
        return [
        ]
      }
    },
    salesConfigList: {
      type: Array,
      default: function() {
        return [
        ]
      }
    }
  },
  data() {
    return {
      giftapplied:false,
      rp:4,
      code_applied_customer_id:null,
      presentindex:0,
      productselection:{
        barcode_id:null,
        product_detail_id:null,        
      },      
      // units: [],
      dialogShow: false,
      unitOfMeasures: null,
      categories: [],
      merchants: [],
      Index: 0,
      selectedIndex: 1,
      dialog:{
        selectProductBarcode:{
          title:'Select Product From Stock',
          visible:false,
        }
      },
      code:{},
      selectedPrductDetails:[],
      barcodes:[],
      rules2:{},
      temp2:{},
      urls:{
        applycode:"shopowner/getdata/gift",
        applyreward:"get/customer/merchant/reward",
      }
    }
  },
  created() {
    // this.checkDiscount()
    // this.addKeyHandler()
  },
  watch: {
    'topForm.amountAre': function(newval, oldval) {
      // console.log('Inside watch topForm ===ppp=> ', newval, oldval)
      this.calculateTotal()
    },
    'topForm.selectedCustomer':function(newval,oldval){
      this.customerchanged()
    },
    'topForm.rewardApply':function(newval,oldval){
      this.rewardApply_changed(newval)
    }
    
  },
  methods: {
    // checkDiscount() {
    //   const discountObject = this.salesConfigList.find(element => element.item_name_value === 'discount')
    //   console.log('Discountllllll',discountObject)
    // },
    cancelreward(){
      this.tableSummary.rewardamount=0
      this.topForm.rewardApply=false
        if(this.tableSummary.code_amount==0)
          this.cancelgift()
    },
    //todo in aplygif make cancel gift appropriatel
    rewardApply_changed(newval){
      console.log('rewardApply_changed', newval)
      if(!newval){
        this.cancelreward()
      }
      else{
        if(this.tableSummary.code_amount>0){
          this.cancelgift()
          this.$notify({
                  title: 'Warning',
                  message: 'Gift Voucher is canceled',
                  type: 'warning',
                  duration: 2000
          }) 
        }
        this.tableSummary.rewardamount = 0
        this.calculateTotal()
        var ra = this.topForm.selectedCustomerReward*this.redeem_multiplier
        if(this.tableSummary.total > ra){
          this.tableSummary.rewardamount = ra
          
          this.calculateTotal()
          this.rp=5
          }
        else{
            this.$notify({
                  title: 'Error',
                  message: 'Total Costing Must be greater than Reward Voucher Amount: '+this.tableSummary.rewardamount,
                  type: 'error',
                  duration: 3000
                })   
          this.topForm.rewardApply = false      
        }
      }
    },
    applygiftcode(){
      console.log(this.topForm, this.tableSummary)
      this.tableSummary.codecustomer_id = this.topForm.selectedCustomer
      var gotTotalVoucherAmount = 0
      this.tableSummary.code_amount = 0
      this.calculateTotal()
      postJson(this.urls.applycode, {token:getToken(), code:this.tableSummary.code}).then(res=>{
        var codes = res.data.data.codes 
        this.tableSummary.code_id = codes.id
        this.code = {...res.data.data.codes}
        console.log('codes:',codes.customer_id,this.tableSummary.codecustomer_id)
        if(!codes || codes=='null' || codes=='NULL' || codes==null){
          this.$notify({
                  title: 'Error',
                  message: 'Active Code Was not found',
                  type: 'error',
                  duration: 4000
                }) 
        }       
        else if(!codes.customer_id || codes.customer_id == 'null' || codes.customer_id == 'NULL'  || codes.customer_id ==this.tableSummary.codecustomer_id){
          gotTotalVoucherAmount = codes.amount
          this.tableSummary.code_amount = 0
          this.calculateTotal()
          if(this.tableSummary.total > gotTotalVoucherAmount)
            this.tableSummary.code_amount = gotTotalVoucherAmount
          else
            this.$notify({
                  title: 'Error',
                  message: 'Total Costing Must be greater than Gift Voucher Amount: '+gotTotalVoucherAmount,
                  type: 'error',
                  duration: 4000
                }) 
          this.calculateTotal()
          if(this.tableSummary.code_amount){
            this.giftapplied=true
            this.rp=5
            this.cancelreward();
            this.$notify({
                  title: 'Warning',
                  message: 'Reward Conversion is canceled',
                  type: 'warning',
                  duration: 2000
          })
          }  
        }
        else
            this.$notify({
                  title: 'Error',
                  message: 'Code is not applicable',
                  type: 'error',
                  duration: 4000
                }) 
        this.calculateTotal()        
      })

    },
    cancelgift(){
      this.tableSummary.code_amount = 0
      this.tableSummary.codecustomer_id = null
      this.giftapplied=false
      if(this.tableSummary.rewardamount==0)
        this.rp=4
      this.calculateTotal()
    },
    customerchanged(){
      if(this.tableSummary.code_amount){
        this.$notify({
              title: 'Warnng',
              message: 'Changing Customer Need to Apply Gift Code Again',
              type: 'warning',
              duration: 2000
            }) 
      }
      this.cancelgift()      
    },
    barcodeatributes(atr){
      var str=''
      for(var k in atr)
        str=str+atr[k].attribute_name+':'+atr[k].attrribute_value+', '
      return str
    },
    handleClear(item) {
      // console.log('clearrrrrrrr',item)
      item.product_id = null,
      item.description = null,
      item.unitType = '',
      item.unitValue = null,
      item.unitPrice = 0,
      item.taxType = null,
      item.taxTypeValue = 0,
      item.discount = null,
      item.discountAmount = 0,
      item.amount = 0
      item.maxunit = 0
      this.cancelgift()
      //this.calculateTotal()
    },
    lineUnitsValue(item, price, quantity, discount, vatOrTax) {
      // console.log(price)
      // console.log('Discount Amount',discount)
      // console.log('Discount vatortax',vatOrTax)
      // console.log('quantity', quantity)
      var total = parseFloat(price) * quantity
      total = Number(total)
      if (!isNaN(total)) {
        item.amount = total
      }
      if (item.taxType !== null) {
        var value = (total * (parseInt(vatOrTax) / 100)).toFixed(2)
        // value = Number(value)
        item.taxTypeValue = value
      }
      if (item.discount !== null) {
        var lineDiscount = (total * (parseInt(discount) / 100)).toFixed(2)
        // value = Number(value)
        item.discountAmount = lineDiscount
      }
      this.calculateTotal()
    },
    cancelbarcodedialog(){
      this.dialog.selectProductBarcode.visible = false
      this.cancelproduct()
    },
    calculateTotal() {
      var subtotal, total, tax, totalDiscount
      subtotal = this.items.reduce(function(sum, item) {
        var lineTotalAmount = parseFloat(item.amount)
        if (!isNaN(lineTotalAmount)) {
          return Number(sum + lineTotalAmount)
        }
      }, 0)
      this.tableSummary.subTotal = subtotal
      tax = this.items.reduce(function(sum, item) {
        var lineTotalTax = parseFloat(item.taxTypeValue)
        // console.log('llllllll',lineTotalTax)
        if (!isNaN(lineTotalTax)) {
          return Number(sum + lineTotalTax)
        }
      }, 0)
      this.tableSummary.taxType = tax
      totalDiscount = this.items.reduce(function(sum, item) {
        var lineTotalDiscount = parseFloat(item.discountAmount)
        // console.log('llllllll',lineTotalTax)
        if (!isNaN(lineTotalDiscount)) {
          return Number(sum + lineTotalDiscount)
        }
      }, 0)
      this.tableSummary.discount = totalDiscount
      if (this.topForm.amountAre == 'exclusive') {
        // console.log('ddddddd exclusive')
        total = (this.tableSummary.subTotal + this.tableSummary.taxType)
        total -= this.tableSummary.discount
      } else {
        // this.tableSummary.subTotal -= this.tableSummary.taxType
        // total = this.tableSummary.subTotal + this.tableSummary.taxType
        total = this.tableSummary.subTotal
        total -= this.tableSummary.discount
      }

      if(this.tableSummary.code_amount){
        if(this.tableSummary.code_amount>total ){
          this.tableSummary.code_amount=0
          this.rp=4
        }
        total = total - this.tableSummary.code_amount
      }
      if(this.tableSummary.rewardamount){
        if(this.tableSummary.rewardamount>total ){
          this.tableSummary.rewardamount=0
          this.rp=4
        }
        total = total - this.tableSummary.rewardamount
      }
      
      this.tableSummary.total = total
      this.tableSummary.amountDue = total
    },
    handleBarcodeSelection(){      
      for(var k in this.productselection)
        this.productselection[k]=null
      this.barcodes=[]  
      for(var k in this.selectedPrductDetails){
        //branch id is here->if branch_id = this barnch id
        for(var k2 in this.selectedPrductDetails[k].stock_barcode)
          this.barcodes.push({...this.selectedPrductDetails[k].stock_barcode[k2]})
      }  
      this.dialog.selectProductBarcode.visible=true
      console.log('barcodes',this.barcodes,this.selectedPrductDetails)
    },
    fillRowDefaultValue(item, product_id, inedxitems){
      this.presentindex = inedxitems
      this.temp2 = {}
      this.temp2.item=item
      this.temp2.product_id = product_id
      if(this.temp2.product_id)
      getPage('/common/'+product_id+'/productstockdetails').then(response=>{
        //console.log('product Details', response.data)
        this.selectedPrductDetails = response.data.data
        this.handleBarcodeSelection()
        
      })

    },
    beforeclosebarcodeselection(done){
      this.item.product_id=null
    },
    barcodeselected(){
      this.productselection.product_detail_id=null
      var price = 'NA'
      var maxunit = 0
      for(var k in this.barcodes)
        if(this.barcodes[k].id == this.productselection.barcode_id){
          this.productselection.product_detail_id = this.barcodes[k].product_detail_id
          price = this.barcodes[k].selling_price
          maxunit = this.barcodes[k].qty
        }          
      if(this.productselection.product_detail_id){
        this.temp2.item.barcode_id = this.productselection.barcode_id
        this.temp2.item.product_detail_id = this.productselection.product_detail_id
        this.temp2.item.maxunit = maxunit
        console.log('selected product', this.temp2)
        this.fillRowDefaultValue2(this.temp2.item, this.temp2.product_id,price)
      }    
      else{        
        this.cancelproduct()
      }
      this.dialog.selectProductBarcode.visible=false
    },
    cancelproduct(){
      this.temp2.item=null      
      //this.temp2.product_id=null
      this.items[this.presentindex].product_id=null
    },
    fillRowDefaultValue2(item, product_id,price=0) {

       console.log('data item', item)
      // console.log('product item', product_id)
      const unitType = this.salesConfigList.find(element => element.item_name_value === 'unit')
      const discountObject = this.salesConfigList.find(element => element.item_name_value === 'discount')
      var discount = Number(discountObject.default_value)
      // console.log('discount value', discountObject)
      // console.log('tesssttttttttttt',unitType)
      const vatAndTax = this.salesConfigList.find(element => element.item_name_value === 'vatAndTax')
      var vatAndTaxObject = Number(vatAndTax.default_value)
      // console.log('vat tax valuelllllllll',vatAndTaxObject)
      console.log('prodcts now',this.products)
      const result = this.products.find(({ id }) => id === product_id)
      item.description = result.description
      item.unitPrice = result.selling_price
      if(price)
        item.unitPrice = price
      console.log('result now',result)  
      if(result.unit && result.unit.name)
        item.unitType = result.unit.name//unitType.default_value
      else  
        item.unitType = 'set'
      item.unitValue = 1
      if (this.isDiscount === true) {
        item.discount = discount
      }
      if (this.isVatAndTax === true) {
        item.taxType = vatAndTaxObject
      }
      var total = parseFloat(item.unitPrice) * item.unitValue
      total = Number(total)
      if (!isNaN(total)) {
        item.amount = total
      }
      this.lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType)
      this.calculateTotal()

    },
    handleDialog(option) {
      this.dialogShow = option
    },
    handleAddProduct() {
      this.getMerchants()
      this.getProductCategories()
      this.dialogShow = true
      // this.productTemp
    },
    getProductCategories() {
      this.listLoading = true
      getProductCategoriesForDialog().then(response => {
        // console.log('product category;;;;;;=>',response.data.data)
        this.categories = response.data.data
        // console.log('category;;;;;;=>',response.data.data)
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getMerchants() {
      this.loading = true
      getMerchants().then(response => {
        this.merchants = response.data.data
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    addKeyHandler(e) {
      window.addEventListener('keydown', this.keyHandler)
    },
    removeKeyHandler() {
      window.removeEventListener('keydown', this.keyHandler)
    },
    keyHandler(e) {
      /**
       38 - up
       40 - down
       37 - Left
       39 - Right
       13 - enter
       */
      const key = e.which || e.keyCode
      if (key === 38 || (e.shiftKey && key === 9)) {
        this.handleKeyUp(e)
      } else if (key === 40 || key === 9) {
        this.handleKeyDown(e)
      } else if (key === 13) {
        this.handleEnter(e)
      } else if (key === 37) {
        this.handleKeyLeft(e)
      } else if (key === 39) {
        this.handleKeyRight()
      }
    },
    handleKeyUp() {},
    handleKeyDown() {
      console.log('event llllllllllll')
      console.log(this.Index)
      if (
        this.Index < 0 ||
        this.Index === this.items.length - 1
      ) {
        // Set the index to the first item

        console.log('-------You are in last')
        // this.Index = 0;
        // this.selectedIndex = this.items[0].id
      } else if (
        this.Index >= 0 &&
        this.Index < this.items.length - 1
      ) {
        this.Index++
        this.selectedIndex = this.items[this.Index].id
      }
      this.ref = this.$refs.invoiceLines.$el
    },
    handleKeyLeft() {},
    handleKeyRight() {},
    handleEnter() {},
    handleAddItem() {
      this.items.push({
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
      })
    },
    handleDeleteItem(item) {
      if (this.items.length > 1) {
        this.items.splice(this.items.indexOf(item), 1)
        this.calculateTotal()
      }
      // this.calculateTotal()
    }
  },
  destroyed() {
    this.removeKeyHandler()
  }
}
</script>
<style>
  .invoiceTable .tableLines .el-input__inner {
    padding: 5px !important;
    border-radius: 0;
    border: 1px solid white;
  }
  .invoiceTable .tableLineQuantityAndPrice .el-input__inner {
    padding: 5px !important;
    border-radius: 0;
    border: 1px solid white;
    text-align: right;
  }
  .invoiceTable .tableLines .el-input__inner:hover {
    border-color:white;
  }
  .invoiceTable .tableLines.el-input.is-active .el-input__inner, .el-input__inner:focus {
    border-color: #409EFF;
    outline: 0;
  }
</style>
<style>
  .invoiceTable .table-bordered thead th, .table-bordered thead td {
    border-bottom-width: 1px;
  }
  .invoiceTable table {
    border-width: 0;
    font-size: 13px;
  }
  .invoiceTable table th{
    font-weight: 600;
    font-size: 14px;
  }
  .invoiceTable table th {
    padding: 5px;
  }
  .invoiceTable table td {
    padding: 0;
  }
  .invoiceTable td.subTotalLabel {
    text-align: right;
    padding-right: 8px;
    font-size: 14px;
  }
  .invoiceTable .el-input, .el-select {
    margin-right: 0;
  }
  .invoiceTable td.invoiceNotesContainer {
    border-bottom-color: white;
    border-left-color: white;
    border-right-color: white;
  }
  .invoiceTable td.invoiceNotesContainer_r {
    border-bottom-color: white;
    border-left-color: white;
  }
  .invoiceTable .tableLineCalculation {
    float: right;
    padding-right: 8px;
    font-size: 14px;
  }
  .el-select.tableLines.el-select--mini {
    display: unset !important;
  }
</style>
