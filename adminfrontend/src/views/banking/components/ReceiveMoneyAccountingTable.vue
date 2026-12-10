<template>
  <div class="receive-money-accounting-table">
<!--    {{ topForm }}-->
<!--    {{ receiveTypeCheck }}-->
<!--    {{ dialogCustomer }}-->
    <table class="table table-bordered table-condensed" width="100%">
      <thead>
        <tr style="padding: 0;">
          <th class="text-center">Date</th>
          <th v-show="receiveTypeCheck" class="text-center">Cheque No.</th>
          <th v-show="receiveTypeCheck" class="text-center">Bank Name</th>
          <th class="text-center">Payer</th>
          <th class="text-center">Link To</th>
          <th class="text-center">Description</th>
          <th class="text-center">TAX/VAT</th>
          <th class="text-center">TAX/VAT Amount</th>
          <th class="text-center">Amount</th>
          <th class="text-center" colspan="4">Action</th>
        </tr>
      </thead>
      <tbody id="invoiceLines" ref="invoiceLines">
        <tr v-for="(item, index) in items" :key="index" >
          <td style="width: 8%" >
            <el-date-picker
              style="margin:0"
              v-model="item.date"
              type="date"
              size="small"
              value-format="yyyy-MM-dd"
              placeholder="Select date">
            </el-date-picker>
          </td>
          <td v-show="receiveTypeCheck" style="width: 12%">
            <el-input
              v-model="item.cheque_no"
              class="tableLines"
              placeholder="Check No"
              size="mini"
            ></el-input>
          </td>
          <td v-show="receiveTypeCheck" style="width: 12%">
            <el-input
              v-model="item.bank_name"
              class="tableLines"
              placeholder="Check No"
              size="mini"
            ></el-input>
          </td>
          <td style="width: 10%">
<!--            <el-select-->
<!--              v-model="item.customer_id"-->
<!--              filterable-->
<!--              placeholder="Select Customer"-->
<!--              class="tableLines"-->
<!--              size="mini">-->
<!--              <el-option-->
<!--                v-for="item in customerLists"-->
<!--                :key="item.id"-->
<!--                :label="item.name"-->
<!--                :value="item.id">-->
<!--                <span style="float: left">{{ item.name }}</span>-->
<!--                <span style="float: right; color: #8492a6">{{ item.discountAmount }}</span>-->
<!--              </el-option>-->
<!--            </el-select>-->
            <el-select v-model="item.customer_id" filterable placeholder="Select Customer">
              <el-button type="text" icon="el-icon-plus" style="padding-left: 15px" @click="handleCreateCustomer">Add Customer</el-button>
              <el-option
                v-for="item in customerLists"
                :key="item.id"
                :label="item.name"
                :value="item.id">
                <span style="float: left">{{ item.name }}</span>
                <span style="float: right; color: #8492a6; font-size: 13px">{{ item.discountAmount }}</span>
              </el-option>
            </el-select>

          </td>
          <td style="width: 11%">
            <el-select
              v-model="item.linkTo"
              filterable
              placeholder="Chart of Accounts"
              class="tableLines"
              size="mini"
            >
<!--              <RecursiveNominalRecord v-for="(node, index) in accounts" :key="index" :node="node" />-->
              <RecursiveNominalRecord v-if="Object.keys(expenseObj).length > 0" :node="expenseObj" />
            </el-select>
          </td>
          <td id="description" style="width: 12%">
            <el-input
              v-model="item.description"
              class="tableLines"
              placeholder="Description"
              size="mini"
            ></el-input>
          </td>
          <td style="width: 8%">
            <el-select
              v-model="item.taxType"
              placeholder="Select"
              class="tableLines"
              size="mini"
              @change="lineUnitsValue(item, item.unitPrice, item.unitValue, item.taxType)"
            >
              <el-option
                v-for="tax in taxAndVat"
                :key="tax.value"
                :label="tax.label"
                :value="tax.value"
              >
                <span style="float: left">{{ tax.label }}</span>
                <span style="float: right; color: #8492a6; font-size: 13px">{{ `${tax.amount}%` }}</span>
              </el-option>
            </el-select>
          </td>
          <td style="width: 12%">
            <el-input
              id="text-alignment-right-tax-amount"
              v-model="item.taxAndVatAmount"
              class="tableLines"
              placeholder="Amount"
              type="number"
              size="mini"
              @input="handleTaxVatAmount"
            ></el-input>
          </td>
          <td style="width: 10%; text-align: right; padding-right: 6px">
            <!-- <span>{{ item.amount }}</span> -->
            <el-input
              id="text-alignment-right"
              v-model="item.amount"
              class="tableLines"
              placeholder="Amount"
              type="number"
              size="mini"
              @input="handleAmountChange(item)"
            ></el-input>
          </td>
          <td style="width: 2%;padding: 3px 1px 1px 2px;">
            <el-button
              icon="el-icon-plus"
              size="mini"
              circle
              style="padding: 3px"
              @click="handleAddItem()"
            ></el-button>
          </td>
          <td style="width: 2%;padding: 3px 1px 1px 2px">
            <el-button
              icon="el-icon-close"
              size="mini"
              circle
              style="padding: 3px"
              @click="handleDeleteItem(item)"
            ></el-button>
          </td>
        </tr>
      </tbody>
      <tfoot id="invoiceFooter" >
        <tr style="padding: 0;">
          <td v-show="receiveTypeCheck==true" class="invoiceNotesContainer" colspan="6" rowspan="6">
          </td>
          <td v-show="receiveTypeCheck==false" class="invoiceNotesContainer" colspan="4" rowspan="6">
          </td>
          <td class="subTotalLabel" colspan="2">
            <span>Subtotal</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.subTotal | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span>Total Tax</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.taxType | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

        <tr style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span style="font-weight: 600">Total</span>
          </td>
          <td class="subTotalAmount">
            <span
              class="tableLineCalculation"
              style="font-weight: 600"
            >{{ tableSummary.total | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

      </tfoot>
    </table>
    <add-customer-dialog
      :customer-types="customerTypes"
      :dialog-customer="dialogCustomer"
      :dialog-pv="dialogPv"
      @handleDialogClose = "handleDialog"
      @addedCustomer="addedCustomer"/>
  </div>
</template>
<script>
import RecursiveNominalRecord from '../../components/RecursiveNominalRecord.vue'
import AddCustomerDialog from '@/views/components/AddCustomerDialog'
import {
  getCategory,
  getProductType,
  getUnitOfMeasure,
  getWarehouse,
  getBranches
} from "../../../api/inventory"

var numeral = require("numeral")
export default {
  name: "ReceiveMoneyAccountingTable",
  components: {
    RecursiveNominalRecord,
    AddCustomerDialog
  },
  filters: {
    formatNumber: function(value) {
      return numeral(value).format("0,0.00");
    }
  },
  props: {
    customerLists: {
      type: Array,
      default: function() {
        return []
      }
    },
    customerTypes: {
      type: Array,
      default: function() {
        return {}
      }
    },
    expenseObj: {
      type: Object,
      required: true,
      default: function() {
        return {

        }
      }
    },
    items: {
      type: Array,
      default: function() {
        return [
          {
            product_id: null,
            description: null,
            linkTo: null,
            unitType: 'qty',
            unitValue: 1,
            unitPrice: 0,
            taxType: null,
            taxTypeValue: 0,
            amount: 0,
            cheque_no: null,
            bank_name: null,
            date: null,
            customer_id: null
          },
          {
            product_id: null,
            description: null,
            linkTo: null,
            unitType: 'qty',
            unitValue: 1,
            unitPrice: 0,
            taxType: null,
            taxTypeValue: 0,
            amount: 0,
            cheque_no: null,
            bank_name: null,
            date: null,
            customer_id: null
          },
          {
            product_id: null,
            description: null,
            linkTo: null,
            unitType: 'qty',
            unitValue: 1,
            unitPrice: 0,
            taxType: null,
            taxTypeValue: 0,
            amount: 0,
            cheque_no: null,
            bank_name: null,
            date: null,
            customer_id: null
          },
          {
            product_id: null,
            description: null,
            linkTo: null,
            unitType: 'qty',
            unitValue: 1,
            unitPrice: 0,
            taxType: null,
            taxTypeValue: 0,
            amount: 0,
            cheque_no: null,
            bank_name: null,
            date: null,
            customer_id: null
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
    accounts: {
      type: Array,
      default: function() {
        return [];
      }
    },
    tableSummary: {
      type: Object,
      default: function() {
        return {
          noteOfCustomer: "",
          subTotal: 0,
          taxType: 0,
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
          invoiceNumber: "",
          purchaseOrder: "",
          amountsAre: "exclusive"
        };
      }
    },
    units: {
      type: Array,
      default: function() {
        return [
          {
            label: "QTY",
            val: "qty"
          },
          {
            label: "HRS",
            val: "hrs"
          }
        ];
      }
    },
    taxAndVat: {
      type: Array,
      default: function() {
        return []
      }
    }
  },
  data() {
    return {
      // units: [],
      dialogShow: false,
      unitOfMeasures: null,
      receiveTypeCheck: false,
      categories: null,
      productTypes: [],
      warehouses: [],
      branches: [],
      Index: 0,
      selectedIndex: 1,
      dialogCustomer: false,
      dialogPv: false,
      customerTemp: {
        id: undefined,
        giveDiscount: false,
        discountBy: 'selling_price',
        discountAmount: 0
      },
    };
  },
  created() {
    // this.addKeyHandler()
  },
  watch: {
    "topForm.amountsAre": function(newval, oldval) {
      this.calculateTotal();
    },
    'topForm.receiveType': function(newval, oldval) {
      // console.log('change type', this.topForm.receiveType)
      if (this.topForm.receiveType === 'check') {
        this.receiveTypeCheck = true
      } else {
        this.receiveTypeCheck = false
      }
    }
  },
  methods: {
    lineUnitsValue(item, price, quantity, vatOrTax) {
      item.taxAndVatAmount = null;
      item.taxAndVatAmount = this.calculateTaxValue(item)
      this.calculateTotal()
    },
    // rasel
    handleTaxVatAmount() {
      this.calculateTotal();
    } ,
    handleAmountChange(item) {
      item.taxAndVatAmount = null;
      item.taxAndVatAmount = this.calculateTaxValue(item)
      this.calculateTotal();
    },
    // rasel
    calculateTaxValue(item) {
      let value = 0;
      const { taxAndVatAmount, taxType } = item
      if (taxAndVatAmount === null || taxAndVatAmount === undefined || taxAndVatAmount === "") {
        if ( taxType !== null) {
          const vatAmount = this.taxAndVat.find(element => element.value === taxType)
          value = vatAmount.amount
          value = parseFloat(value)
          let amountValue = 0
          if (item.amount !== "" || item.amount !== null) {
            amountValue = item.amount
          }
          value = parseFloat((value * amountValue) / 100)
        }
      } else {
        value = parseFloat(taxAndVatAmount)
      }
      return value
    },

    calculateTotal() {
      this.tableSummary.subTotal = this.items.reduce(function(sum, item) {
        var lineTotalAmount = parseFloat(item.amount)
        if (!isNaN(lineTotalAmount)) {
          return Number(sum + lineTotalAmount)
        }
        return sum
      }, 0)
      let totalTaxSum = 0;
      for (let i=0; i< this.items.length; i++) {
        let value = this.calculateTaxValue(this.items[i])
        totalTaxSum = totalTaxSum + value;
      }
      this.tableSummary.taxType = totalTaxSum;

      this.tableSummary.total = null;
      if (this.topForm.amountsAre === 'exclusive') {
        this.tableSummary.total = this.tableSummary.subTotal;
      } else {
        this.tableSummary.total = this.tableSummary.taxType + this.tableSummary.subTotal
      }

      this.$emit('update-parent-tableSummary', this.tableSummary)

      // console.log('\nthis.tableSummary.total: ', this.tableSummary , '\namountsAre: ', this.topForm.amountsAre, '\ntotal: ', this.tableSummary.total)

    },
    fillRowDefaultValue(item, product_id) {
      // console.log('data item', item)
      // console.log('product item', product_id)
      const result = this.products.find(({ id }) => id === product_id);
      item.description = result.description;
      item.unitPrice = result.selling_price;
      var total = parseFloat(item.unitPrice) * item.unitValue;
      total = Number(total);
      if (!isNaN(total)) {
        item.amount = total;
      }
      this.calculateTotal();
    },
    handleDialog(option) {
      this.dialogCustomer = option
    },
    addedCustomer() {
      // this.getCustomerLists()
    },
    handleAddProduct() {
      this.getCategory();
      this.getUnitOfMeasure();
      this.getProductType();
      this.getWarehouse();
      this.getBranch();
      this.dialogShow = true;
      // this.selectedRow = row
    },
    getCategory() {
      this.listLoading = true;
      getCategory().then(response => {
        this.categories = response.data.data;
        this.listLoading = false;
      });
    },
    getProductType() {
      this.listLoading = true;
      getProductType().then(response => {
        this.productTypes = response.data.data;
        this.listLoading = false;
      });
    },
    getUnitOfMeasure() {
      this.listLoading = true;
      getUnitOfMeasure().then(response => {
        this.unitOfMeasures = response.data.data;
        this.listLoading = false;
      });
    },
    getWarehouse() {
      this.listLoading = true;
      getWarehouse().then(response => {
        this.warehouses = response.data.data;
        this.listLoading = false;
      });
    },
    getBranch() {
      this.listLoading = true;
      getBranches().then(response => {
        this.branches = response.data.data;
        this.listLoading = false;
      });
    },
    handleCreateCustomer() {
      // console.log('ssssssssss', this.dialogCustomer)
      this.resetTemp()
      this.dialogCustomer = true
    },
    resetTemp() {
      this.customerTemp = {
        id: undefined,
        giveDiscount: false,
        discountBy: 'selling_price',
        discountAmount: 0
      }
    },
    addKeyHandler(e) {
      window.addEventListener("keydown", this.keyHandler);
    },
    removeKeyHandler() {
      window.removeEventListener("keydown", this.keyHandler);
    },
    keyHandler(e) {
      /**
       38 - up
       40 - down
       37 - Left
       39 - Right
       13 - enter
       */
      const key = e.which || e.keyCode;
      if (key === 38 || (e.shiftKey && key === 9)) {
        this.handleKeyUp(e);
      } else if (key === 40 || key === 9) {
        this.handleKeyDown(e);
      } else if (key === 13) {
        this.handleEnter(e);
      } else if (key === 37) {
        this.handleKeyLeft(e);
      } else if (key === 39) {
        this.handleKeyRight();
      }
    },
    handleKeyUp() {},
    handleKeyDown() {
      if (this.Index < 0 || this.Index === this.items.length - 1) {
        // Set the index to the first item

        // this.Index = 0;
        // this.selectedIndex = this.items[0].id
      } else if (this.Index >= 0 && this.Index < this.items.length - 1) {
        this.Index++;
        this.selectedIndex = this.items[this.Index].id;
      }
      this.ref = this.$refs.invoiceLines.$el;
    },
    handleKeyLeft() {},
    handleKeyRight() {},
    handleEnter() {},
    handleAddItem() {
      this.items.push({
        product_id: null,
        description: null,
        linkTo: null,
        unitType: 'qty',
        unitValue: 1,
        unitPrice: 0,
        taxType: null,
        taxTypeValue: 0,
        amount: 0,
        cheque_no: null,
        date: null,
        customer_id: null
      });
    },
    handleDeleteItem(item) {
      if (this.items.length > 1) {
        this.items.splice(this.items.indexOf(item), 1);
        // this.calculateTotal()
      }
      // this.calculateTotal()
    }
  },
  destroyed() {
    this.removeKeyHandler();
  }
};
</script>

<style  lang="scss">
  .receive-money-accounting-table td.invoiceNotesContainer {
    border-bottom-color: white;
    border-left-color: white;
  }
  .el-select.tableLines.el-select--mini {
    display: unset !important;
  }
  .receive-money-accounting-table td.subTotalLabel {
    text-align: right;
    padding-right: 8px !important;
    font-size: 15px;
  }
  .receive-money-accounting-table .tableLineCalculation {
    float: right;
    padding-right: 8px !important;
    font-size: 14px;
  }
  .el-date-editor.el-input, .el-date-editor.el-input__inner {
    width: 130px;
  }
.receive-money-accounting-table .tableLines .el-input__inner {
  padding: 5px !important;
  border-radius: 0;
  border: 1px solid white;
}
input#text-alignment-right {
  text-align: right;
  padding-right: 0 !important;
}
  input#text-alignment-right-tax-amount {
    text-align: right;
    padding-right: 6px !important;
  }
.receive-money-accounting-table .tableLines .el-input__inner:hover {
  border-color: white;
}
.receive-money-accounting-table .tableLines.el-input.is-active .el-input__inner,
.el-input__inner:focus {
  border-color: #409eff;
  outline: 0;
}

.receive-money-accounting-table {

    .acc-table-date {
        margin: 0;
    }
    .acc-table-date > div {
        margin: 0px!important;
    }
    .el-form-item.is-success .el-input__inner, .el-form-item.is-success .el-input__inner:focus, .el-form-item.is-success .el-textarea__inner, .el-form-item.is-success .el-textarea__inner:focus {
        border: 1px solid #fff!important;
    }
    .el-input__inner {
        border: 1px solid #fff!important;
    }

    table th {
        font-weight: 600;
        font-size: 14px !important;
    }
    table th {
      padding: 5px !important;
    }
    table td {
      padding: 0 !important;
    }
}
  .addCustomerDialog .el-input__inner {
    border: 1px solid #C4CAD9!important;
  }
</style>

