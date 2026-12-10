<template>
  <div class="invoiceTable">




    <!-- <el-table
      :data="tableData"
      border
        fit
        show-summary
        highlight-current-row
        style="width: 100%;"
        id="invoiceLines" ref="invoiceLines"
        v-for="(item, index) in items" :key="index"
      >
      <el-table-column
        prop="date"
        :label="$t('purchaseNew.tblFld1')"
        width="180">

        <el-select v-model="item.product_id" class="tableLines" clearable :placeholder="$t('purchaseNew.selectProduct')" size="mini" @clear="handleClear(item)" @change="fillRowDefaultValue(item, item.product_id)">
            
            <el-option :label="$t('purchaseNew.addRow')" :disabled="true"></el-option>
            <el-button class="add-trigger" type="text" icon="el-icon-plus" style="padding-left: 15px"
            @click="handleAddProduct2(index)">{{ $t('purchaseNew.addRow') }}</el-button>

              <el-option
                v-for="product in products"
                :key="product.id"
                :label="product.name"
                :value="product.id">
                <span style="float: left">{{ product.name }}</span>
                <span style="float: right; color: #8492a6; font-size: 13px">{{ product.actual_qty }}</span>
              </el-option>
            </el-select>

      </el-table-column>
      <el-table-column
        prop="name"
        :label="$t('purchaseNew.tblFld2')"
        width="180">

        <el-input v-model="item.description" :value="$t(item.description)" class="tableLines" :placeholder="$t('purchaseNew.tblFld2')" size="mini" ></el-input>
      </el-table-column>
      <el-table-column
        prop="address"
        :label="$t('purchaseNew.tblFld3')">
      </el-table-column>

      <el-table-column
        prop="address"
        :label="$t('purchaseNew.tblFld8')">
      </el-table-column>

      <el-table-column
        prop="address"
        :label="$t('purchaseNew.tblFld4')">
      </el-table-column>

      <el-table-column
        prop="address"
        :label="$t('purchaseNew.tblFld5')">
      </el-table-column>

      <el-table-column
        prop="address"
        :label="$t('purchaseNew.tblFld6')">
      </el-table-column>

      <el-table-column
        prop="address"
        :label="$t('purchaseNew.tblFld7')">
      </el-table-column>
      <el-table-column
        prop="address"
        :label="$t('table.actions')">
      </el-table-column>
      

    </el-table> -->

    <!-- <div>
      {{ this.products[1].tax_value }}
    </div> -->
      
    
    <table class=" table table-bordered table-condensed" width="100%" style=" display: block; overflow-x: auto; white-space: nowrap;">
      <thead>
        <tr style="padding: 0;">
          <th class="text-center">{{ $t('purchaseNew.tblFld1') }}</th>
          <th class="text-center">{{ $t('purchaseNew.tblFld2') }}</th>
          
          <th class="text-center" >{{ $t('purchaseNew.tblFld3') }}</th>
          <th class="text-center" >{{ $t('purchaseNew.tblFld8') }}</th>

          <th class="text-center">{{ $t('purchaseNew.tblFld4') }}</th>
          <th v-show="isDiscount===true" class="text-center">{{ $t('purchaseNew.tblFld5') }}</th>
          <th v-show="isVatAndTax===true" class="text-center">{{ $t('purchaseNew.tblFld6') }}</th>
          <th class="text-center">{{ $t('purchaseNew.tblFld7') }}</th>
          <th class="text-center" colspan="2">{{ $t('table.actions') }}</th>
        </tr>
      </thead>

      <tbody id="invoiceLines" ref="invoiceLines" >
        <tr v-for="(item, index) in items" :key="index" style="padding: 0;">
          
          
          <td style="width: 15%">
            <el-select v-model="item.product_id" class="tableLines" clearable :placeholder="$t('purchaseNew.selectProduct')" size="mini" @clear="handleClear(item)" @change="fillRowDefaultValue(item, item.product_id)">
            
            <el-option :label="$t('purchaseNew.select_item')" :disabled="true"></el-option>
            <el-button class="add-trigger button_tex_color" icon="el-icon-plus" style="padding-left: 15px"
            @click="handleAddProduct2(index)">{{ $t('purchaseNew.addRow') }}</el-button>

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
          <td style="width: 6%">
            <el-select v-model="item.unitType" clearable :placeholder="$t('purchaseNew.select')" class="tableLines" size="mini">
              <el-option
                v-for="unit in units"
                :key="unit.val"
                :label="unit.label"
                :value="unit.val">
              </el-option>
            </el-select>
          </td>
          <td style="width: 6%">
            <el-input v-model="item.unitValue" type="number" class="tableLineQuantityAndPrice" size="mini" @input="lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType)">
            </el-input>
          </td>
          <!-- <td style="width: 10%">
            <el-input v-model="item.unitPrice" type="number" class="tableLineQuantityAndPrice" size="mini" @input="lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType)">
            </el-input>
          </td> -->

          <td style="width: 10%">
            <el-input v-model="item.unitPrice" type="number" class="tableLineQuantityAndPrice" size="mini" @input="lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType)">
            </el-input>
            <!-- <span>{{ item.unitPrice | money }}</span> -->
          </td>

          <td style="width: 8%" v-show="isDiscount===true">
            <el-input v-model="item.discount" type="number" class="tableLineQuantityAndPrice" size="mini" @input="lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType)">
            </el-input>
          </td>
          
          <td style="width: 10%" v-show="isVatAndTax===true">
            <!-- <el-select v-model="item.taxType" :placeholder="$t('purchaseNew.select')" clearable class="tableLines" size="mini" @change="lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType)"> -->
            <el-select v-model="item.taxType" :placeholder="$t('purchaseNew.select')" clearable class="tableLines" size="mini" @change="lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType)">
              
                <el-option
                v-for="tax in getvattax()"
                :key="tax.id"
                :label="tax.value"
                :value="tax.value"
                >
                
                <span style="float: left">{{ 'Tax' }}</span>
                <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
                <span style="float: right; color: #8492a6; font-size: 13px"> {{ `${tax.value}%` }}</span>
              </el-option>
            </el-select>
          </td>
          
          <td style="width: 10%;text-align: right;padding-right: 6px">
            <span>{{ item.amount | money }}</span>
          </td>
          
          <td style="width: 2%;padding: 3px 1px 1px 2px">
            <el-button icon="el-icon-close" size="mini" circle style=" margin-left: 15px; padding: 3px" @click="handleDeleteItem(item)"></el-button>
          </td>
        </tr>
      </tbody>
      
      <tfoot id="invoiceFooter">
        <tr v-if="isDiscount===false && isVatAndTax === false" style="padding: 0;">
          
          <td class="invoiceNotesContainer" colspan="3" rowspan="4">

            <el-row style="margin-top: 19px">
              <el-col :span="14">
                <span style="font-size: 14px">Notes to customer#</span>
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
            <span class="tableLineCalculation">{{ tableSummary.subTotal | money }} </span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr v-if="(isDiscount===false && isVatAndTax === true) || (isDiscount===true && isVatAndTax === false)" style="padding: 0;">
          <td class="invoiceNotesContainer" colspan="4" rowspan="5">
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
          <td class="subTotalLabel" colspan="2">
            <span>Subtotal</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.subTotal | money }} </span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>
        <tr v-if="isDiscount===true && isVatAndTax===true" style="padding: 0;">
          <td class="invoiceNotesContainer" colspan="5" rowspan="8">
            <el-row style="margin-top: 19px">
              <el-col :span="14">
                
                <span  data-test-id="document-edit-add-row-trigger" class="add-trigger button_tex_color">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-e27b4bfc="" style="display: inline-flex; fill: currentcolor; width: 20px; height: 20px; vertical-align: bottom;">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M5 3H19C20.1 3 21 3.9 21 5V19C21 20.1 20.1 21 19 21H5C3.89 21 3 20.1 3 19V5C3 3.9 3.89 3 5 3ZM16 13C16.5523 13 17 12.5523 17 12C17 11.4477 16.5523 11 16 11H13V8C13 7.44772 12.5523 7 12 7C11.4477 7 11 7.44772 11 8V11H8C7.44772 11 7 11.4477 7 12C7 12.5523 7.44772 13 8 13H11V16C11 16.5523 11.4477 17 12 17C12.5523 17 13 16.5523 13 16V13H16Z"></path>
                  </svg>
                  <span style="vertical-align: inherit;">
                  <span @click="handleAddItem()" style="vertical-align: inherit;">
                  {{ $t('purchaseNew.add_row') }}
                  </span>
                </span>
              </span>
              </el-col>
            </el-row>

            <el-row style="margin-top: 19px">
              <el-col :span="14">
                <span style="font-size: 14px">{{ $t('invoiceCreation.card3Note') }}</span>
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
            <span class="tableLineCalculation">{{ tableSummary.subTotal | money }} </span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

        <tr v-if="this.saleTax_Setting_Set.selected=='Display_without_tax'" v-show="isVatAndTax===true" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span>{{ $t('purchaseNew.tblsum2') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.taxType | money }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

        <tr v-if="this.saleTax_Setting_Set.selected=='Display_including_tax'" v-show="isVatAndTax===true" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span>{{ $t('purchaseNew.tblsum2') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.taxType | money }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

        <tr v-if="this.saleTax_Setting_Set.selected=='Including_tax_tax_exempt'" v-show="isVatAndTax===true" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span>{{ $t('purchaseNew.tblsum2') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ 0.0 | money }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>


        <tr v-show="isDiscount===true" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span>{{ $t('purchaseNew.tblsum3') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">- {{ tableSummary.discount | money }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

        <tr v-if="this.TaxWithholding_Setting_Set.selected=='None'" style="padding: 0;">
          
        </tr>

        <tr v-if="this.TaxWithholding_Setting_Set.selected=='Yes_10_reconstruction_tax'" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span>{{ $t('purchaseNew.WithholdingTax') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">- {{ (tableSummary.subTotal*10.21)/100 | money }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

        <tr v-if="this.TaxWithholding_Setting_Set.selected=='Yes_10'" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span>{{ $t('purchaseNew.WithholdingTax') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">- {{ (tableSummary.subTotal*10)/100 | money }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>



        
        
        <tr v-if="(this.saleTax_Setting_Set.selected=='Display_without_tax')&&(this.TaxWithholding_Setting_Set.selected=='None')" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span style="font-weight: 600">{{ $t('purchaseNew.tblsum4') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation" style="font-weight: 600">{{ tableSummary.total+tableSummary.taxType | money }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

        <tr v-if="(this.saleTax_Setting_Set.selected=='Display_without_tax')&&(this.TaxWithholding_Setting_Set.selected=='Yes_10_reconstruction_tax')" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span style="font-weight: 600">{{ $t('purchaseNew.tblsum4') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation" style="font-weight: 600">{{ (tableSummary.total+tableSummary.taxType)-(tableSummary.subTotal*10.21)/100 | money }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

        <tr v-if="(this.saleTax_Setting_Set.selected=='Display_without_tax')&&(this.TaxWithholding_Setting_Set.selected=='Yes_10')" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span style="font-weight: 600">{{ $t('purchaseNew.tblsum4') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation" style="font-weight: 600">{{ (tableSummary.total+tableSummary.taxType)-(tableSummary.subTotal*10)/100 | money }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

        <tr v-if="(this.saleTax_Setting_Set.selected=='Display_including_tax')&&(this.TaxWithholding_Setting_Set.selected=='None')" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span style="font-weight: 600">{{ $t('purchaseNew.tblsum4') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation" style="font-weight: 600">{{ tableSummary.total | money }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

        <tr v-if="(this.saleTax_Setting_Set.selected=='Display_including_tax')&&(this.TaxWithholding_Setting_Set.selected=='Yes_10_reconstruction_tax')" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span style="font-weight: 600">{{ $t('purchaseNew.tblsum4')}}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation" style="font-weight: 600">{{ (tableSummary.total)-(tableSummary.subTotal*10.21)/100  | money }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

        <tr v-if="(this.saleTax_Setting_Set.selected=='Display_including_tax')&&(this.TaxWithholding_Setting_Set.selected=='Yes_10')" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span style="font-weight: 600">{{ $t('purchaseNew.tblsum4') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation" style="font-weight: 600">{{(tableSummary.total) - (tableSummary.subTotal*10)/100 | money }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

        <tr v-if="(this.saleTax_Setting_Set.selected=='Including_tax_tax_exempt')&&(this.TaxWithholding_Setting_Set.selected=='None')" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span style="font-weight: 600">{{ $t('purchaseNew.tblsum4') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation" style="font-weight: 600">{{ tableSummary.total | money }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

        <tr v-if="(this.saleTax_Setting_Set.selected=='Including_tax_tax_exempt')&&(this.TaxWithholding_Setting_Set.selected=='Yes_10_reconstruction_tax')" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span style="font-weight: 600">{{ $t('purchaseNew.tblsum4') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation" style="font-weight: 600">{{ (tableSummary.total)-(tableSummary.subTotal*10.21)/100 | money }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

        <tr v-if="(this.saleTax_Setting_Set.selected=='Including_tax_tax_exempt')&&(this.TaxWithholding_Setting_Set.selected=='Yes_10')" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span style="font-weight: 600">{{ $t('purchaseNew.tblsum4') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation" style="font-weight: 600">{{ (tableSummary.total)-(tableSummary.subTotal*10)/100 | money }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr>

        


        <!-- <tr style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span>{{ $t('purchaseNew.tblsum5') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation">{{ tableSummary.amountPaid | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr> -->

        <!-- <tr v-if="this.saleTax_Setting_Set.selected=='Display without tax'" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span style="font-weight: 600">{{ $t('purchaseNew.tblsum6') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation" style="font-weight: 600">{{ tableSummary.amountDue+tableSummary.taxType | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr> -->

        <!-- <tr v-if="this.saleTax_Setting_Set.selected=='Display including tax'" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span style="font-weight: 600">{{ $t('purchaseNew.tblsum6') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation" style="font-weight: 600">{{ tableSummary.amountDue | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr> -->

        <!-- <tr v-if="this.saleTax_Setting_Set.selected=='Including tax[tax exempt]'" style="padding: 0;">
          <td class="subTotalLabel" colspan="2">
            <span style="font-weight: 600">{{ $t('purchaseNew.tblsum6') }}</span>
          </td>
          <td class="subTotalAmount">
            <span class="tableLineCalculation" style="font-weight: 600">{{ tableSummary.amountDue | formatNumber }}</span>
          </td>
          <td class="addAction" colspan="2"></td>
        </tr> -->
        
      </tfoot>
    </table>
   <!-- <button @click="saleTaxData">Data</button> -->
    <el-dialog style=" margin-bottom: 0; padding-bottom: 0;"
  :title="$t('purchaseNew.Create_new_item')"
  :visible.sync="centerDialogVisible"
  width="60%"
  center>
  <AddProductNew :back_disable="back_disable" @handleDialogClose="newProductCreated" :token="token" :editProduct="false" ></AddProductNew>
</el-dialog>
  </div>
</template>
<script>
import ProductDialog from '@/views/components/AddProductDialog'
import { getProductCategoriesForDialog, getMerchants } from '@/api/sales'
import {getToken} from '@/utils/auth'
import {money} from '@/utils'
import { createProduct } from '@/api/inventory'
//import Products from '../../inventory/Products.vue'
import AddProductNew from '@/views/components/AddProductNew'
var numeral = require('numeral')
export default {
  name: 'InvoiceTable',
  components: { ProductDialog,  AddProductNew},
  // filters: {
  //   formatNumber: function(value) {
  //     return numeral(value).format('0,0.00')
  //   }
  // },
  props: {
    taxSetting_data:{},
    

    isDiscount: {
      type: Boolean,
      default: false
    },
    vatTaxSet:{
      type:Object,
      default:{selected:null, items:[]},
    },
    saleTax_Setting_Set:{
      type:Object,
      default:{selected:null, items:[]},
    },

    TaxWithholding_Setting_Set:{
      type:Object,
      default:{selected:null, items:[]},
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
            token:getToken(),
            product_id: null,
            description: null,
            unitType: '',
            unitValue: null,
            unitPrice: 0,
            taxType: null,
            tax_value:0,
            taxTypeValue: 0,

            saleTaxType: null,
            saleTaxTypeValue: 0,

            discount: null,
            discountAmount: 0,
            amount: 0
          },

          // {
          //   product_id: null,
          //   description: null,
          //   unitType: '',
          //   unitValue: null,
          //   unitPrice: 0,
          //   taxType: null,
          //   taxTypeValue: 0,
          //   discount: null,
          //   discountAmount: 0,
          //   amount: 0
          // },

          // {
          //   product_id: null,
          //   description: null,
          //   unitType: '',
          //   unitValue: null,
          //   unitPrice: 0,
          //   taxType: null,
          //   taxTypeValue: 0,
          //   discount: null,
          //   discountAmount: 0,
          //   amount: 0
          // },

          // {
          //   product_id: null,
          //   description: null,
          //   unitType: '',
          //   unitValue: null,
          //   unitPrice: 0,
          //   taxType: null,
          //   taxTypeValue: 0,
          //   discount: null,
          //   discountAmount: 0,
          //   amount: 0
          // }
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

          saleTaxType:0,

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
          },
          {
            label: 'Kg',
            val: 'kg'
          },
          {
            label: 'Litre',
            val: 'litre'
          },
          {
            label: 'Metre',
            val: 'metre'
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
      ref_item:null,
      addProductPage:0,
      centerDialogVisible:false,
      // units: [],
      consumptionTaxRate: {
      type: Array,
      default: function() {
        return [
        ]
      }
    },

      // consumptionTaxRate:{},

      dialogShow: false,
      unitOfMeasures: null,
      categories: [],
      merchants: [],
      Index: 0,
      selectedIndex: 1
    }
  },
  created() {
    this.token = getToken()
    console.log('token',this.token, getToken())
    // this.item.taxType = this.getvattax(0)
    // this.item.saleTaxType = this.getSaleTax(0)
    // this.checkDiscount()
    // this.addKeyHandler()
  },
  watch: {
    'topForm.amountAre': function(newval, oldval) {
      // console.log('Inside watch topForm ===ppp=> ', newval, oldval)
      this.calculateTotal()
    },
    'vatTaxSet':function(newval, oldval) {
      for(var k in this.items){
        this.items[k].taxType = this.getvattax(0)
        var item = this.items[k]
       // console.log('taxcalco',item, item.unitPrice, item.unitValue, item.discount, item.taxType)
        // this.lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType)
        this.lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType)
       console.log('taxcalco',item.taxType, this.vatTaxSet.items)


      }
      
      //this.calculateTotal()

      console.log('Quotation Tax Setting Data child/////',this.items)
    },
    'products':function(newval, oldval){
      console.log('products changed', newval, this.ref_item)
      if(this.ref_item != null){
        this.fillRowDefaultValue(this.items[this.ref_item], this.items[this.ref_item].product_id)        
        this.ref_item = null
      }
    }

    // 'saleTax_Setting_Set':function(newval, oldval) {
    //   for(var k in this.items){
    //     this.items[k].saleTaxType = this.getSaleTax(0)
    //     var item = this.items[k]
    //     this.lineUnitsValue(item, item.unitPrice, item.unitValue, item.discount, item.taxType, item.saleTaxType)
    //   }
    //   console.log('saleTax_Setting_Set Setting Data child #######',this.items)
    // },

  },
  methods: {
    newProductCreated(product_id){
      if(product_id){
        console.log('add -------->',product_id,' in index', this.ref_item)
        //get all prducts
        this.items[this.ref_item].product_id = product_id
        // console.log(this.ref_item)
        this.$emit('getallproducts',true)
      }
      this.centerDialogVisible=false
      this.addProductPage=0
    },
    handleAddProduct2(item){
      this.ref_item = item
      // console.log('this.ref_item',this.ref_item)
      this.centerDialogVisible=true
      this.addProductPage=1
      //this.$refs.Products.handleCreate2(true)
    },

    saleTaxData(){
      console.log("saleTax_Setting_Set",this.saleTax_Setting_Set.selected)
    },
    // getvattax(type=1){
    //   if(!type)
    //     return this.vatTaxSet.selected
    //   else
    //     return this.vatTaxSet.items
                  
    // },

    getvattax(type=1){
      if(!type)
        return this.vatTaxSet.selected
      else
        return this.vatTaxSet.items
                  
    },

    // getSaleTax(type=1){
    //   if(!type)
    //     return this.saleTax_Setting_Set.selected
    //   else
    //     return this.saleTax_Setting_Set.items
                  
    // },

    taxSetting_data_func(){
      // console.log("InvoiceTableValue",this.taxSetting_data[1].values)
      this.consumptionTaxRate = this.taxSetting_data[1].values
      console.log("InvoiceTableValue",this.consumptionTaxRate)
      console.log("taxAndVat", this.taxAndVat)
    },
   
  
    // checkDiscount() {
    //   const discountObject = this.salesConfigList.find(element => element.item_name_value === 'discount')
    //   console.log('Discountllllll',discountObject)
    // },
    handleClear(item) {
      // console.log('clearrrrrrrr',item)
      item.product_id = null,
      item.description = null,
      item.unitType = '',
      item.unitValue = null,
      item.unitPrice = 0,
      item.taxType = null,
      item.taxTypeValue = 0,
      
      item.saleTaxType = null,


      item.discount = null,
      item.discountAmount = 0,
      item.amount = 0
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
   
      this.$emit('child-method', this.items)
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
      this.tableSummary.total = total
      this.tableSummary.amountDue = total
    },
    fillRowDefaultValue(item, product_id) {
      // console.log('data item', item)
      // console.log('product item', product_id)
      const unitType = this.salesConfigList.find(element => element.item_name_value === 'unit')
      const discountObject = this.salesConfigList.find(element => element.item_name_value === 'discount')
      var discount = Number(discountObject.default_value)
      // console.log('discount value', discountObject)
      // console.log('tesssttttttttttt',unitType)
      const vatAndTax = this.salesConfigList.find(element => element.item_name_value === 'vatAndTax')
      // var vatAndTaxObject = Number(vatAndTax.default_value)
      var vatAndTaxObject = Number(vatAndTax.default_value)
      // console.log('vat tax valuellllllll item ------->',tax_value)

      console.log('vat tax valuelllllllll',vatAndTaxObject)
      const result = this.products.find(({ id }) => id === product_id)
      vatAndTaxObject = Number(result.tax_value)
      item.description = result.description
      item.unitPrice = result.selling_price
      item.unitType = unitType.default_value
      item.unitValue = 1
      if (this.isDiscount === true) {
        // item.discount = discount
        item.discount = 0

      }
      if (this.isVatAndTax === true) {
        item.taxType = vatAndTaxObject
       //item.taxTpe = getvattax(0)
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
<style scoped>
.add-trigger {
    display: inline-flex;
    /* color: #00b12c; */
    font-size: 14px;
    cursor: pointer;
}
</style>
