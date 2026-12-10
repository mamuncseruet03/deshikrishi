<template>
  <div class="spend-money-accounting-table">
<!--    {{ items }}-->
    <table class="table table-bordered table-condensed" width="100%">
<!--      {{ taxAndVat }}-->
      <thead>
        <tr style="padding: 0;">
          <th class="text-center">Link To</th>
          <th class="text-center">Description</th>
          <th class="text-center">Tax/VAT Type</th>
          <th class="text-center">Tax/VAT Amount</th>
          <th class="text-center">Amount</th>
          <th class="text-center" colspan="4">Action</th>
        </tr>
      </thead>
      <tbody id="invoiceLines" ref="invoiceLines">
        <tr v-for="(item, index) in items" :key="index" style="padding: 0;">
          <td style="width: 15%;">
            <el-select
              v-model="item.linkTo"
              filterable
              placeholder="Chart of Accounts"
              class="tableLines"
              size="mini"
            >
              <!-- <RecursiveNominalRecord v-for="(node, index) in accounts" :key="index" :node="node" /> -->
              <RecursiveNominalRecord v-if="Object.keys(expenseObj).length > 0" :node="expenseObj" />
            </el-select>
          </td>
          <td id="description" style="width: 20%">
            <el-input
              v-model="item.description"
              value="product.description"
              class="tableLines"
              placeholder="Description"
              size="mini"
            ></el-input>
          </td>
          <td style="width: 10%">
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
                :amount="tax.amount"
                :value="tax.value"
              >
                <span style="float: left">{{ tax.label }}</span>
                <span style="float: right; color: #8492a6; font-size: 13px">{{ `${tax.amount}%` }}</span>
              </el-option>
            </el-select>
          </td>
          <td style="width: 10%">
            <el-input
              id="text-alignment-right-amount"
              v-model="item.taxAndVatAmount"
              class="tableLines"
              placeholder="Amount"
              type="number"
              size="mini"
              @input="handleTaxVatAmount"
            ></el-input>
          </td>
          <td style="width: 10%;">
            <!-- <span>{{ item.amount }}</span> -->
            <el-input
              id="text-alignment-right"
              v-model="item.amount"
              class="tableLines"
              placeholder="Amount"
              type="number"
              size="mini"
              @input="handleAmountChange(item)">
            </el-input>
          </td>
          <td style="width: 2%;padding: 3px 1px 1px 2px">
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
      <tfoot id="invoiceFooter">
        <tr style="padding: 0;">
          <td class="invoiceNotesContainer" colspan="3" rowspan="3">
<!--            <el-row style="margin-top: 19px">-->
<!--              <el-col :span="14">-->
<!--                <span style="font-size: 14px">Notes to customer</span>-->
<!--              </el-col>-->
<!--            </el-row>-->
<!--            <el-row style="margin-top: 6px">-->
<!--              <el-col :span="14">-->
<!--                <el-input v-model="tableSummary.noteOfCustomer" :rows="4" type="textarea"></el-input>-->
<!--              </el-col>-->
<!--            </el-row>-->
          </td>
          <td class="subTotalLabel">
            <span>Subtotal</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.subTotal | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr style="padding: 0;">
          <td class="subTotalLabel">
            <span>Total Tax</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.taxType | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

        <tr style="padding: 0;">
          <td class="subTotalLabel">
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
  </div>
</template>
<script>
import RecursiveNominalRecord from '../../components/RecursiveNominalRecord.vue'
import {
  getCategory,
  getProductType,
  getUnitOfMeasure,
  getWarehouse,
  getBranches
} from "../../../api/inventory"
var numeral = require("numeral")
export default {
  name: "SpendMoneyAccountingTable",
  components: {
    RecursiveNominalRecord
  },
  filters: {
    formatNumber: function(value) {
      return numeral(value).format("0,0.00");
    }
  },
  props: {
    items: {
      type: Array,
      default: function() {
        return [
          {
            product_id: null,
            description: null,
            linkTo: null,
            unitType: "qty",
            unitValue: 1,
            unitPrice: 0,
            taxType: null,
            taxTypeValue: 0,
            amount: 0
          },
          {
            product_id: null,
            description: null,
            linkTo: null,
            unitType: "qty",
            unitValue: 1,
            unitPrice: 0,
            taxType: null,
            taxTypeValue: 0,
            amount: 0
          },
          {
            product_id: null,
            description: null,
            linkTo: null,
            unitType: "qty",
            unitValue: 1,
            unitPrice: 0,
            taxType: null,
            taxTypeValue: 0,
            amount: 0
          },
          {
            product_id: null,
            description: null,
            linkTo: null,
            unitType: "qty",
            unitValue: 1,
            unitPrice: 0,
            taxType: null,
            taxTypeValue: 0,
            amount: 0
          }
        ];
      }
    },
    products: {
      type: Array,
      default: function() {
        return [];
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
    /* This props is not necessary now */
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
        };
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
      categories: null,
      productTypes: [],
      warehouses: [],
      branches: [],
      Index: 0,
      selectedIndex: 1
    };
  },
  created() {
    // this.addKeyHandler()
  },
  watch: {
    "topForm.amountsAre": function(newval, oldval) {
      this.calculateTotal();
    },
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
      // console.log('dddddddddddd',item)
      let value = 0
      const { taxAndVatAmount, taxType } = item
      if (taxAndVatAmount === null || taxAndVatAmount === undefined || taxAndVatAmount === "") {
        if (taxType !== null) {
          // console.log('sdfffffff',this.taxAndVat)
          const vatAmount = this.taxAndVat.find(element => element.value === taxType)
          value = vatAmount.amount
          value = parseFloat(value)
          let amountValue = 0
          if (item.amount !== "" || item.amount !== null) {
            amountValue = item.amount;
          }
          value = parseFloat((value * amountValue) / 100)
        }
      } else {
        value = parseFloat(taxAndVatAmount)
      }
      return value;
    },

    calculateTotal() {
      this.tableSummary.subTotal = this.items.reduce(function(sum, item) {
        var lineTotalAmount = parseFloat(item.amount);
        if (!isNaN(lineTotalAmount)) {
          return Number(sum + lineTotalAmount);
        }
        return sum;
      }, 0);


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
      this.dialogShow = option;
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
        unitType: "qty",
        unitValue: 1,
        unitPrice: 0,
        taxType: null,
        taxTypeValue: 0,
        amount: 0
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
    // this.removeKeyHandler();
  }
};
</script>

<style lang="scss">

// .set_child_middle { // experimental purpose. a an <span class="set_child_middle"> This will be in middle </span>
//   display:flex;
//   justify-content:center;
//   align-items:center;
// }
.spend-money-accounting-table td.invoiceNotesContainer {
  border-bottom-color: white;
  border-left-color: white;
}
.el-select.tableLines.el-select--mini {
  display: unset !important;
}
.spend-money-accounting-table .tableLineCalculation {
  float: right;
  padding-right: 8px !important;
  font-size: 14px;
}
.el-card__body {
   padding-right: 8% !important;
 }
.spend-money-accounting-table .tableLines .el-input__inner {
  /*padding: 5px !important;*/
  /*padding-right: 0 !important;*/
  border-radius: 0;
  border: 1px solid white;
}
.spend-money-accounting-table td.subTotalLabel {
  text-align: right;
  padding-right: 8px !important;
  font-size: 15px;
}
.spend-money-accounting-table .tableLines .el-input__inner:hover {
  border-color: white;
}
.spend-money-accounting-table .tableLines.el-input.is-active .el-input__inner,
.el-input__inner:focus {
  border-color: #409eff;
  outline: 0;
}
input#text-alignment-right {
  text-align: right;
  padding-right: 0 !important;
}
input#text-alignment-right-amount {
  text-align: right;
  padding-right: 0 !important;
}

.spend-money-accounting-table {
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
      padding: 5px;
    }
    table td {
      padding: 0;
    }
}
</style>
