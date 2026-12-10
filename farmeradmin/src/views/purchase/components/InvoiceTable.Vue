<template>
  <div class="invoiceTable">
<!--    {{ dialogShow }}-->
<!--    AAAAAAAAAA {{ topForm }}-->
    <table class=" table table-bordered table-condensed" width="100%">
      <thead>
        <tr style="padding: 0;">
          <th class="text-center">{{ $t('purchaseNew.tblFld1') }}</th>
          <th class="text-center">{{ $t('purchaseNew.tblFld2') }}</th>
          <!-- <th class="text-center">Link to</th> -->
          <th class="text-center" colspan="2">{{ $t('purchaseNew.tblFld3') }}</th>
          <th class="text-center">{{ $t('purchaseNew.tblFld4') }}</th>
          <th v-show="isDiscount===true" class="text-center">{{ $t('purchaseNew.tblFld5') }}</th>
          <th v-show="isVatAndTax===true" class="text-center">{{ $t('purchaseNew.tblFld6') }}</th>
<!--          <th class="text-center">Discount(%)</th>-->
<!--          <th class="text-center">VAT/TAX</th>-->
          <th class="text-center">{{ $t('purchaseNew.tblFld7') }}</th>
          <th class="text-center" colspan="2">{{ $t('table.actions') }}</th>
        </tr>
      </thead>
      <tbody id="invoiceLines" ref="invoiceLines">
        <tr v-for="(item, index) in items" :key="index" style="padding: 0;">
          <td style="width: 15%">
            <el-select v-model="item.product_id" filterable class="tableLines" clearable :placeholder="$t('purchaseNew.selectProduct')" size="mini" @clear="handleClear(item)" @change="fillRowDefaultValue(item, item.product_id)">
              <el-button type="text" icon="el-icon-plus" style="padding-left: 15px" @click="handleAddProduct()">{{ $t('purchaseNew.addProduct') }}</el-button>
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
            <el-input v-model="item.description" :value="$t(item.description)" class="tableLines" :placeholder="$t('purchaseNew.tblFld2')" size="mini" ></el-input>
          </td>
          <!-- <td v-if=" Object.keys(chartOfAccountForAssets).length > 0" style="width: 13%"> -->
          <td id="unit" style="min-width: 10px;">
            <el-input :disabled="true" v-model="item.unitname" :value="$t(item.unitname)" class="tableLines" placeholder="" size="mini"></el-input>
            <!-- <el-select v-model="item.unit.name" filterable placeholder="Chart of Accounts" clearable class="tableLines" size="mini"> -->
<!--              <el-option-group-->
<!--                v-for="group in accounts"-->
<!--                :key="group.label"-->
<!--                :label="group.label">-->
<!--                <el-option-->
<!--                  v-for="chart in group.children"-->
<!--                  :key="chart.label"-->
<!--                  :label="chart.label"-->
<!--                  :value="chart.NominalAccount.id">-->
<!--                  <span style="float: left">{{ chart.label }}</span>-->
<!--                </el-option>-->
<!--              </el-option-group>-->
              <!-- <RecursiveNominalRecord :node="{...chartOfAccountForAssets}" />
            </el-select> -->
          </td>
          <!-- <td style="width: 6%">
            <el-select v-model="item.unitType" clearable placeholder="Select" class="tableLines" size="mini">
              <el-option
                v-for="unit in units"
                :key="unit.val"
                :label="unit.label"
                :value="unit.val">
              </el-option>
            </el-select>
          </td> -->
          <td style="width: 6%">
            <el-input v-model="item.unitValue" type="number" class="tableLineQuantityAndPrice" size="mini" @input="lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType)">
            </el-input>
          </td>
          <td style="width: 10%">
            <el-input v-model="item.unitPrice" type="number" class="tableLineQuantityAndPrice" size="mini" @input="lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType)">
            </el-input>
          </td>
          <td v-show="isDiscount===true" style="width: 8%">
            <el-input v-model="item.discount" type="number" class="tableLineQuantityAndPrice" size="mini" @input="lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType)">
            </el-input>
          </td>
          <td v-show="isVatAndTax===true" style="width: 10%">
            <el-select v-model="item.taxType" :placeholder="$t('purchaseNew.select')" clearable class="tableLines" size="mini" @change="lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType)">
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
<!--      <tfoot id="invoiceFooter">-->
<!--        <tr style="padding: 0;">-->
<!--          <td class="invoiceNotesContainer" colspan="6" rowspan="6">-->
<!--            <el-row style="margin-top: 19px">-->
<!--              <el-col :span="14">-->
<!--                <span style="font-size: 14px">Notes to customer</span>-->
<!--              </el-col>-->
<!--            </el-row>-->
<!--            <el-row style="margin-top: 6px">-->
<!--              <el-col :span="14">-->
<!--                <el-input-->
<!--                  v-model="tableSummary.noteOfCustomer"-->
<!--                  :rows="4"-->
<!--                  type="textarea">-->
<!--                </el-input>-->
<!--              </el-col>-->
<!--            </el-row>-->
<!--          </td>-->
<!--          <td class="subTotalLabel" colspan="2">-->
<!--            <span>Subtotal</span>-->
<!--          </td>-->
<!--          <td class="subTotalAmount">-->
<!--            <span class="tableLineCalculation">{{ tableSummary.subTotal | formatNumber }} </span>-->
<!--          </td>-->
<!--          <td class="addAction" colspan="2"></td>-->
<!--        </tr>-->
<!--        <tr style="padding: 0;">-->
<!--          <td class="subTotalLabel" colspan="2">-->
<!--            <span>VAT/TAX</span>-->
<!--          </td>-->
<!--          <td class="subTotalAmount">-->
<!--            <span class="tableLineCalculation">{{ tableSummary.taxType | formatNumber }}</span>-->
<!--          </td>-->
<!--          <td class="addAction" colspan="2"></td>-->
<!--        </tr>-->
<!--        <tr style="padding: 0;">-->
<!--          <td class="subTotalLabel" colspan="2">-->
<!--            <span>Discount</span>-->
<!--          </td>-->
<!--          <td class="subTotalAmount">-->
<!--            <span class="tableLineCalculation">{{ tableSummary.discount | formatNumber }}</span>-->
<!--          </td>-->
<!--          <td class="addAction" colspan="2"></td>-->
<!--        </tr>-->
<!--        <tr style="padding: 0;">-->
<!--          <td class="subTotalLabel" colspan="2">-->
<!--            <span style="font-weight: 600">Total</span>-->
<!--          </td>-->
<!--          <td class="subTotalAmount">-->
<!--            <span class="tableLineCalculation" style="font-weight: 600">{{ tableSummary.total | formatNumber }}</span>-->
<!--          </td>-->
<!--          <td class="addAction" colspan="2"></td>-->
<!--        </tr>-->
<!--        <tr style="padding: 0;">-->
<!--          <td class="subTotalLabel" colspan="2">-->
<!--            <span>Amount paid</span>-->
<!--          </td>-->
<!--          <td class="subTotalAmount">-->
<!--            <span class="tableLineCalculation">{{ tableSummary.amountPaid | formatNumber }}</span>-->
<!--          </td>-->
<!--          <td class="addAction" colspan="2"></td>-->
<!--        </tr>-->
<!--        <tr style="padding: 0;">-->
<!--          <td class="subTotalLabel" colspan="2">-->
<!--            <span style="font-weight: 600">Amount due</span>-->
<!--          </td>-->
<!--          <td class="subTotalAmount">-->
<!--            <span class="tableLineCalculation" style="font-weight: 600">{{ tableSummary.amountDue | formatNumber }}</span>-->
<!--          </td>-->
<!--          <td class="addAction" colspan="2"></td>-->
<!--        </tr>-->
<!--      </tfoot>-->
      <tfoot id="invoiceFooter">
        <tr v-if="isDiscount===false && isVatAndTax === false" style="padding: 0;">
          <td class="invoiceNotesContainer" colspan="4" rowspan="4">
            <el-row style="margin-top: 19px">
              <el-col :span="14">
                <span style="font-size: 14px">{{note_header}}</span>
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
          <td class="subTotalLabel" colspan="2">
            <span>Subtotal</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.subTotal | formatNumber }} </span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr v-if="(isDiscount===false && isVatAndTax === true) || (isDiscount===true && isVatAndTax === false)" style="padding: 0;">
          <td class="invoiceNotesContainer" colspan="5" rowspan="5">
            <el-row style="margin-top: 19px">
              <el-col :span="14">
                <span style="font-size: 14px">{{note_header}}</span>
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
          <td class="subTotalLabel" colspan="2">
            <span>Subtotal</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.subTotal | formatNumber }} </span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr v-if="isDiscount===true && isVatAndTax===true" style="padding: 0;">
          <td class="invoiceNotesContainer" colspan="6" rowspan="6">
            <el-row style="margin-top: 19px">
              <el-col :span="14">
                <span style="font-size: 14px">{{note_header}}</span>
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
          <td class="subTotalLabel" colspan="2">
            <span>{{ $t('purchaseNew.tblsum1') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.subTotal | formatNumber }} </span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr v-show="isVatAndTax===true" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span>{{ $t('purchaseNew.tblsum2') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.taxType | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr v-show="isDiscount===true" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span>{{ $t('purchaseNew.tblsum3') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.discount | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span style="font-weight: 600">{{ $t('purchaseNew.tblsum4') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation" style="font-weight: 600">{{ tableSummary.total | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span>{{ $t('purchaseNew.tblsum5') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.amountPaid | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span style="font-weight: 600">{{ $t('purchaseNew.tblsum6') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation" style="font-weight: 600">{{ tableSummary.amountDue | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
      </tfoot>
    </table>
    <product-dialog
      :categories="categories"
      :product-types="productTypes"
      :warehouses="warehouses"
      :branches="branches"
      :chart-of-account-for-assets="chartOfAccountForAssets"
      :chart-of-account-for-income="chartOfAccountForIncome"
      :unit-of-measures="unitOfMeasures"
      :dialog-show="dialogShow"
      @handleDialogClose = "handleDialog"
    />
  </div>
</template>
<script>
import RecursiveNominalRecord from '../../components/RecursiveNominalRecord.vue'
import ProductDialog from '@/views/components/AddProductDialog'
import { getCategory, getProductType, getUnitOfMeasure, getWarehouse, getBranches } from '../../../api/inventory'
var numeral = require('numeral')
export default {
  name: 'InvoiceTable',
  components: { ProductDialog, RecursiveNominalRecord },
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
    note_header: {
      type: String,
      default: "false"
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
            linkTo: null,
            unitType: '',
            unitValue: null,
            unitPrice: 0,
            taxType: null,
            taxTypeValue: 0,
            discount: null,
            discountAmount: 0,
            amount: 0,
            unitname:'',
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
            unitname:'',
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
            unitname:'',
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
            unitname:'',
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
    // accounts: {
    //   type: Array,
    //   default: function() {
    //     return []
    //   }
    // },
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
          amountDue: 0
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
          amountAre: ''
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
        return []
      }
    },
    purchaseConfigList: {
      type: Array,
      default: function() {
        return [
        ]
      }
    },
    chartOfAccountForAssets: {
      type: Object,
      default: function() {
        return {}
      }
    },
    chartOfAccountForIncome: {
      type: Object,
      default: function() {
        return {}
      }
    }
  },
  data() {
    return {
      // units: [],
      dialogShow: false,
      unitOfMeasures: null,
      categories: null,
      productTypes: [],
      warehouses: [],
      branches: [],
      Index: 0,
      selectedIndex: 1
    }
  },
  created() {
    // this.addKeyHandler()
  },
  watch: {
    'topForm.amountAre': function(newval, oldval) {
      // console.log('Inside watch topForm ===ppp=> ', newval, oldval)
      this.calculateTotal()
    }
  },
  methods: {
    handleClear(item) {
      // console.log('clearrrrrrrr',item)
      item.product_id = null,
      item.description = null,
      item.linkTo = null,
      item.unitType = '',
      item.unitValue = null,
      item.unitPrice = 0,
      item.taxType = null,
      item.taxTypeValue = 0,
      item.discount = null,
      item.discountAmount = 0,
      item.amount = 0,
      item.unitname = ''
      this.calculateTotal()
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
        total = this.tableSummary.subTotal
        total -= this.tableSummary.discount
      }
      this.tableSummary.total = total
      this.tableSummary.amountDue = total
    },
    // fillRowDefaultValue(item, product_id) {
    //   // console.log('data item', item)
    //   // console.log('product item', product_id)
    //   const result = this.products.find(({ id }) => id === product_id)
    //   item.description = result.description
    //   item.unitPrice = result.selling_price
    //   item.linkTo = result.nom_account_for_purchase
    //   // console.log('item.nom_account_for_purchase ', item.nom_account_for_purchase)
    //   var total = parseFloat(item.unitPrice) * item.unitValue
    //   total = Number(total)
    //   if (!isNaN(total)) {
    //     item.amount = total
    //   }
    //   this.calculateTotal()
    // },
    fillRowDefaultValue(item, product_id) {
       console.log('data item', item)
      console.log('product item', this.products,product_id)
      console.log(this.purchaseConfigList)
      const unitType = this.purchaseConfigList.find(element => element.item_name_value === 'unit')
      const discountObject = this.purchaseConfigList.find(element => element.item_name_value === 'discount')
      var discount = Number(discountObject.default_value)
      // console.log('discount value', discountObject)
      // console.log('tesssttttttttttt',unitType)
      const vatAndTax = this.purchaseConfigList.find(element => element.item_name_value === 'vatAndTax')
      var vatAndTaxObject = Number(vatAndTax.default_value)
      // console.log('vat tax valuelllllllll',vatAndTaxObject)
      const result = this.products.find(({ id }) => id === product_id)
      item.description = result.description
      item.unitPrice = result.selling_price
      item.linkTo = result.nom_account_for_purchase
      item.unitType = unitType.default_value
      item.unitValue = 1
      if(result.unit && result.unit.name)
        item.unitname = result.unit.name
      else  
        item.unitname = 'pcs'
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
      this.getCategory()
      this.getUnitOfMeasure()
      this.getProductType()
      this.getWarehouse()
      this.getBranch()
      this.dialogShow = true
      // this.selectedRow = row
    },
    getCategory() {
      this.listLoading = true
      getCategory().then(response => {
        this.categories = response.data.data
        this.listLoading = false
      })
    },
    getProductType() {
      this.listLoading = true
      getProductType().then(response => {
        this.productTypes = response.data.data
        this.listLoading = false
      })
    },
    getUnitOfMeasure() {
      this.listLoading = true
      getUnitOfMeasure().then(response => {
        this.unitOfMeasures = response.data.data
        this.listLoading = false
      })
    },
    getWarehouse() {
      this.listLoading = true
      getWarehouse().then(response => {
        this.warehouses = response.data.data
        this.listLoading = false
      })
    },
    getBranch() {
      this.listLoading = true
      getBranches().then(response => {
        this.branches = response.data.data
        this.listLoading = false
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
    font-weight: 400;
    font-size: 14px;
  }
  .invoiceTable table th, .invoiceTable table td {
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
  }
  .invoiceTable .tableLineCalculation {
    float: right;
    padding-right: 8px;
    font-size: 14px;
  }
</style>
