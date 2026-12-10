<template>
  <div class="app-container">
    <el-row :gutter="40" v-if="showlist" class="panel-group">
      <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper">
            <img src="./../../../assets/total_amount.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">Total Amount</div>
            <count-to :start-val="0" :end-val="statistic.amount" :duration="1600" :decimals="2" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper ">
            <img src="./../../../assets/total_vat.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">Total Vat</div>
            <count-to :start-val="0" :end-val="statistic.vat" :duration="1200" :decimals="2" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper">
            <img src="./../../../assets/total_discount.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text"> Discount</div>
            <count-to :start-val="0" :end-val="statistic.discount" :duration="3200" :decimals="2" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper">
            <img src="./../../../assets/total.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">Total</div>
            <count-to :start-val="0" :end-val="statistic.total" :duration="3600" :decimals="2" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
    </el-row>
    <div class="card-panel" style="float: right; margin-bottom: 20px;">
      
      <!-- <el-select v-model="vendor" placeholder="Select Vendor" class="statistic-select" @change="filterBy(1, 'vendor_id',vendor)">
        <el-option
          v-for="item in vendors"
          :key="item.id"
          :label="item.name"
          :value="item.id"/>
      </el-select> -->
      <div class="filter-item" style="margin-left: 10px;">
      <span> Select A Merchant :</span>
      <el-select v-if = "showselect" :disabled = "disableselect"  filterable  v-model='selectedmerchant_id' @change="onhangemerchant" >
        <el-option
          v-for="item in merchantslist"
          :key="item.id"
          :label="item.name + ' - ' + item.shopping_mall.name + ' ' + getlevel(item.shopping_mall.levels, item.shopping_mall_level_id)"
          :value="item.id">
          <span>{{item.name}} - {{item.shopping_mall.name}}  {{getlevel(item.shopping_mall.levels, item.shopping_mall_level_id)}}</span>
        </el-option>
      </el-select>
    </div>
      <!-- <el-button size="medium" @click="clearFilter">Clear Filter</el-button> -->
    </div>
    <!--{{list}}-->
    <el-table
      v-if="showlist"
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('ID')" min-width="50px">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Date')" min-width="120px">
        <template slot-scope="scope">
          <span>{{ scope.row.date }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Invoice ID')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.OurReference }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Order Number')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.YourReference }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Vendor')" min-width="130px">
        <template slot-scope="scope">
          <span>{{ scope.row.vendor.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Sub Total')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.cart_total }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Type')" min-width="80px">
        <template slot-scope="scope">
          <span>{{ scope.row.amount_are }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('VAT/TAX')" min-width="80px">
        <template slot-scope="scope">
          <span>{{ scope.row.tax_type_total }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Discount')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.discount_total }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Grand Total')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.grand_total }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('status')" min-width="100px">
        <template slot-scope="scope">
          <span>{{statusout(scope.row.status, scope.row.received_status)}}</span>
        </template>
      </el-table-column>

      <el-table-column :label="$t('table.actions')" align="center" width="125" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-dropdown>
            <el-button type="primary"> Action <i class="el-icon-arrow-down el-icon--right"/>
            </el-button>
            <el-dropdown-menu slot="dropdown">
              <router-link :to="'Purchase-List/view/'+scope.row.id" >
                <el-dropdown-item>View</el-dropdown-item>
              </router-link>
              <!-- <el-dropdown-item>
                <span @click="handleAddPayment(scope.row)">Make Payment</span>
              </el-dropdown-item>
              <el-dropdown-item>
                <span @click="handlereceive(scope.row)">Receive Product</span>
              </el-dropdown-item> -->
              <!-- <el-dropdown-item>
                <router-link :to="{name: 'Receive', params: { order: scope.row, mytoken:this.token} }">RceiveNew</router-link>
              </el-dropdown-item> -->
              <!--<el-dropdown-item><span @click="handleCreateReturn(scope.row)">Return Product</span></el-dropdown-item>-->
            </el-dropdown-menu>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>

    <pagination :data="list" style="float:right;margin-top: 15px;" @pagination-change-page="getPurchase"/>
    <!--{{assetNominalAccounts}}-->
    <el-dialog :visible.sync="dialogPaymentFormVisible" title="Make Payment" width="80%">
      <el-form ref="dataForm" :inline="true" :rules="rules" :model="temp" label-position="top" class="demo-form-inline" label-width="100px" style="width: 400px;display: inline;">
        <!--        {{nominalConfigAccountHead}}-->
        <el-form-item label="Payment date">
          <el-date-picker type="date" placeholder="Payment date" v-model="temp.date" ></el-date-picker>
        </el-form-item>
        <el-form-item label="Amount" prop="amount">
          <el-input v-model="temp.amount" :placeholder="temp.grand_total-temp.paid_amount" class="remove-dot"/>
        </el-form-item>
        <el-form-item label="Remarks" prop="Remarks">
          <el-input v-model="temp.Remarks" placeholder="Remarks" class="remove-dot"/>
          <el-input v-model="temp.OurReference" type="hidden" style="display: none;"/>
          <el-input v-model="temp.YourReference" type="hidden" style="display: none;"/>
        </el-form-item>
                  <!--        <el-form-item :label="$t('Select Nominal Account')" prop="BankCreditControl">-->
                  <!--          <el-select v-model="temp.BankCreditControl" placeholder="Select Nominal Account">-->
                  <!--            <el-option-->
                  <!--              v-for="item in assetNominalAccounts"-->
                  <!--              :key="item.id"-->
                  <!--              :label="item.Caption"-->
                  <!--              :value="item.NomAccount">-->
                  <!--            </el-option>-->
                  <!--          </el-select>-->
                  <!--        </el-form-item>-->
                  <!--{{temp.payment_method}}-->
          <!--        <el-form-item label="Payment Method" prop="payment_method" >-->
          <!--          <el-select v-model="temp.payment_method" placeholder="Select Payment Method">-->
          <!--            <el-option-->
          <!--              v-for="item in methods"-->
          <!--              :key="item.id"-->
          <!--              :label="item.name"-->
          <!--              :value="item.name"/>-->
          <!--          </el-select>-->
          <!--        </el-form-item>-->
          <br>
        <el-form-item label="Payment Type" prop="payment_type">
          <el-select v-model="temp.payment_type" placeholder="Select Payment Type" :disabled="true">
            <el-option
              v-for="item in paymentMethods"
              :key="item.id"
              :label="item.title"
              :value="item.title"/>
          </el-select>
        </el-form-item>
        <el-form-item label="Account From" prop="NomAccount" >
          <el-select v-model="temp.NomAccount" filterable placeholder="Chart of Accounts" :disabled="true">
            <RecursiveNominalRecord :node="{...chartOfAccount}"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogPaymentFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="CreatePayment()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

    <el-dialog :visible.sync="dialogFormVisibleReturn" title="Return Product">
      <el-table
        v-loading="listLoading"
        :key="tableKey"
        :data="temp"
        border
        fit
        highlight-current-row
        style="width: 100%;"
        @sort-change="sortChange">
        <el-table-column :label="$t('Product')" min-width="150px">
          <template slot-scope="scope">
            <el-input v-model="scope.row.product.name" disabled/>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Ordered Quantity')" min-width="100px" class="remove-dot">
          <template slot-scope="scope">
            <span>{{ scope.row.qty }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Return Quantity')" min-width="100px" class="remove-dot">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.receive"/>
            <!--<span>{{ scope.row.qty }}</span>-->
          </template>
        </el-table-column>
        <el-table-column :label="$t('Amount')" min-width="100px" class="remove-dot">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.unit_price"/>
            <!--<span>{{ scope.row.qty }}</span>-->
          </template>
        </el-table-column>
        <el-table-column :label="$t('Received')" min-width="100px" class="remove-dot">
          <template slot-scope="scope">
            <span>{{ scope.row.total_received }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleReturn = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="createData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogFormVisibleDeliver" title="Receive" class="big-modal" width="80%">
      <!--<el-select v-model="myWarehouse" filterable placeholder="Select Warehouse" style="width: 220px;float: right;margin-bottom: 20px;">-->
      <!--<el-option-->
      <!--v-for="item in warehouses"-->
      <!--:key="item.id"-->
      <!--:label="item.name"-->
      <!--:value="item.id">-->
      <!--</el-option>-->
      <!--</el-select>-->
      <!--{{temp}}-->
      <el-table
        v-loading="listLoading"
        :key="tableKey"
        :data="temp"
        border
        fit
        highlight-current-row
        style="width: 100%;"
        @sort-change="sortChange">
        <el-table-column :label="$t('Product')" min-width="150px">
          <template slot-scope="scope">
            <el-input v-model="scope.row.product.name" disabled/>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Ordered Quantity')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.qty }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Receive Quantity')" min-width="150px" prop="receive">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.receive" :disabled="scope.row.qty==scope.row.total_received" @input="validQty(scope.row)"/>
            <!--<span>{{ scope.row.qty }}</span>-->
          </template>
        </el-table-column>
        <el-table-column :label="$t('Received')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.total_received }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('MRP')" min-width="150px" prop="mrp">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.product.mrp" />
          </template>
        </el-table-column>
        <el-table-column :label="$t('Target Price')" min-width="150px" prop="mrp">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.product.selling_price" readonly />
          </template>
        </el-table-column>
        <el-table-column :label="$t('Expired date')" min-width="250px" prop="expired_date">
          <template slot-scope="scope">
            <el-date-picker
              v-model="scope.row.product.expired_date"
              class="remove-dot"
              type="date"
              aria-required="true"
              value-format="yyyy-MM-dd"
              placeholder="Expired Date"/>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Select Warehouse')" min-width="150px" prop="warehouse_id">
          <template slot-scope="scope">
            <el-select v-model="temp.warehouse_id" placeholder="Select Warehouse" style="width: 100%" @change="getFilteredBranch">
              <el-option
                v-for="item in warehouses"
                :key="item.id"
                :label="item.name"
                :value="item.id"/>
            </el-select>
          </template>
        </el-table-column>
        <!--<el-table-column :label="$t('Select Branch')" min-width="150px" prop="branch_id">-->
        <!--<template slot-scope="scope">-->
        <!--<el-select v-model="temp.branch_id" placeholder="Select Branch" style="width: 100%">-->
        <!--<el-option-->
        <!--v-for="item in branches"-->
        <!--:key="item.branches.id"-->
        <!--:label="item.branches.name"-->
        <!--:value="item.branches.id"/>-->
        <!--</el-select>-->
        <!--</template>-->
        <!--</el-table-column>-->
        <el-table-column :label="$t('Select Branch')" min-width="150px" prop="branch_id">
          <template slot-scope="scope">
            <!--{{ branches }}-->
            <el-select v-model="temp.branch_id" placeholder="Select Branch" style="width: 100%">
              <el-option
                v-for="item in branches"
                :key="item.branches.id"
                :label="item.branches.name"
                :value="item.branches.id"/>
            </el-select>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleDeliver = false">{{ $t('table.cancel') }}</el-button>
        <el-button :disabled="create_data" type="primary" @click="createData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogFormVisibleReceive" title="Receives" class="big-modal" width="80%">
    <el-form ref="receiveForm" :rules="rules_receive" :model="receive">
      <el-form-item :label="$t('Select Product')" prop="purchase_details_id"><!--  v-if="!enableartibutesettings" -->
        
      <el-select v-model="receive.purchase_details_id" placeholder="Select Product" @change="getFilteredartibutes()" style="width:100%">
              <el-option
                v-for="item in orderproducts"
                :key="item.id"
                :label="item.product.name"
                :disabled="valid_recive_qty(item)<1"
                :value="item.id">
                <img :src="item.product.thumbnail" width='40' height = '40'/>
                <span style=" color: #8492a6; font-size: 13px">{{ item.product.name+ ': Order:' + item.qty +', Received: '+item.total_received }}</span>
                </el-option>
      </el-select>
      </el-form-item>
      <el-form-item :label="$t('Select Warehouse')" prop="warehouse_id">
        <el-select v-model="rec_warehouse_id" @change="onselect('rec_warehouse')" placeholder="Select Warehouse" style="width:100%">
              <el-option
                v-for="item in warehouses"
                :key="item.id"
                :label="item.address" 
                :value="item.id">                
                </el-option>
        </el-select>
      </el-form-item>
      <el-form-item :label="$t('Select Branch')" prop="branch_id">
        <el-select v-model="rec_branch_id" @change="onselect('rec_branch')" placeholder="Select Branch"  style="width:100%">
              <el-option
                v-for="item in branches"
                :key="item.id"
                :label="item.name" 
                :value="item.id">                
                </el-option>
        </el-select>
      </el-form-item>
      <el-form-item :label="$t('Title')" prop="title">
            <el-input v-model="receive.title" placeholder="Buying Price"/>
      </el-form-item>
      <el-form-item :label="$t('Description')" prop="description">
            <el-input v-model="receive.description" placeholder="Buying Price"/>
      </el-form-item>
      <el-form-item :label="$t('Buying Price')" prop="buying_price">
            <el-input v-model="receive.buying_price" placeholder="Buying Price"/>
      </el-form-item>
        <el-form-item  :label="$t('Selling Price')" prop="smrp">
            <el-input v-model="receive.selling_price" placeholder="Selling Price"/>
        </el-form-item> 
      <el-form-item :label="$t('Quantity')" prop="qty">
            <el-input v-model="receive.receive_qty" placeholder="Quantity"/>
      </el-form-item>
        
        <!-- <el-form-item  :label="$t('Expired Date')" prop="expire_date" >
        <el-date-picker
                  v-model="help"                  
                  type="date"
                  aria-required="true"
                  value-format="yyyy-MM-dd"
                  :disabled="true"
                  @change="receive.expire_date=help"
                  placeholder="Expired Date"/>          

        </el-form-item> -->
      <div v-if="enableartibutesettings" >
        <div style="width:100%;text-align: center;">Attributes</div>
        <el-form-item v-if="!selectonoeration" v-for="(atr, i) in receiveproduct.attributes" :key="i" :label="atr.name">
              <el-select v-model="receiveproduct.attributes[i].attrribute_value" :placeholder="'Select '+atr.name" @change="attributeselectchange(i)">
                <el-input  v-model="newvalue" v-if="attribteEditable && atr.inputnewvalue" @keyup.enter.native="addAttributeValue(newvalue, atr, receiveproduct.attributes[i])">
                  <el-button slot="append" icon="el-icon-check" @click="addAttributeValue(newvalue, atr, receiveproduct.attributes[i])" >Save</el-button>
                  <el-button slot="append"  icon="el-icon-circle-close"  @click="addAttributeValueclose(atr)" ></el-button>
                </el-input>
                <el-button v-else-if="attribteEditable" type="text" @click="addAttributeValueHandle(atr)"> + Add New </el-button>
                <el-option
                  v-for="item in atr.values"
                  :key="item.id"
                  :label="item.value"
                  :value="item.value">
                  <span style="float: left">{{ item.value }}</span>
                  <span style="float: right; color: #8492a6; font-size: 13px">{{ atr.name }}</span>
                </el-option>
              </el-select>
            </el-form-item>
        <!-- <el-form-item v-for="artk in receiveproduct.attributes" :key="artk.id" :label="artk.attribute_name" :prop="'prp'+artk.id">
          <el-input v-model="artk.attrribute_value" />
        </el-form-item>        -->

        <div style="width:100%;text-align: center;">Images</div>            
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
      </div>

    </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleReceive = false">{{ $t('table.cancel') }}</el-button>
        <el-button v-if="enableartibutesettings" :disabled="create_data" type="primary" @click="createData()">{{ $t('Confirm') }}</el-button>
        <!-- <el-button v-if="!enableartibutesettings" :disabled="!receive.purchase_details_id" type="primary" >{{ $t('Next') }}</el-button> -->
      </div>
    </el-dialog>

    <el-dialog :visible.sync="dialogFormVisibleBarcodeViewer" title="Barcode" class="big-modal" width="80%" :close-on-click-modal="false">      
      <!-- <VueBarcode id="bcrpr" :value="barcode">
        Show this if the rendering fails.
      </VueBarcode> -->
      <VueBarcode id="bcrpr" 
      :text="barcodetext"
      :value="barcode"
      >
        Show this if the rendering fails.
      </VueBarcode>
      
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleBarcodeViewer = false">{{ $t('Cancel') }}</el-button>
        <el-button type="primary" @click="print_barcode_id_bcrpr()">{{ $t('Print') }}</el-button>
      </div>
    </el-dialog>
     
  </div>
</template>

<script>
import { getPurchase, getVendor, getPurchaseConfig, makePayment, receiveProducts, getFilterByBranch, getFilterBy, lotReceive } from '@/api/purchase'
import { getWarehouseByBranch, getMerchants } from '@/api/sales'
import { getWarehouse, getFilteredBranch, getBranches, getBranch } from '@/api/inventory'
import { getEmployees } from '@/api/hr'
import { transactionHeadLinePurchase, getAssetNominalAccounts, getAllPaymentMethod, getNominalRecordByType } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import CountTo from 'vue-count-to'
import pagination from 'laravel-vue-pagination'
//import RecursiveNominalRecord from './components/RecursiveNominalRecord';
import RecursiveNominalRecord from '../../components/RecursiveNominalRecord';
import {getToken} from '@/utils/auth'
import {postJson, getPage, postcall} from '@/api/general'
import VueBarcode from 'vue-barcode'
export default {
  name: 'Shipment',
  components: { VueBarcode, pagination, CountTo, RecursiveNominalRecord },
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
      attribteEditable:false,
      rec_branch_id:null,
      rec_warehouse_id:null,
      warehouses:[],
      branches:[],
      help:null,
      token:null,
      assetNominalAccounts: null,
      tableKey: 0,
      list: {},
      purchaseConfigList: [],
      create_data: true,
      statistic: {},
      vendors: null,
      vendor: null,
      myWarehouse: null,
      salesmanLists: null,
      salesman: null,
      orderNumbers: null,
      loading: false,
      orderNumber: null,
      results: null,
      selectedBranch: null,
      dialogFormVisibleBarcodeViewer:false,
      barcode:null,
      barcodetext:null,
      total: 0,
      chartOfAccount: {},
      paymentMethods: [],
      listLoading: true,
      notifications: null,
      listQuery: {
        page: 1,
        limit: 20,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: '+id'
      },
      fileList:[],
      fileListo:[],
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
      orderproducts:[
          {
            product:{},
          },
        ],
      temp: {
        date: null,
        id: undefined,
        importance: 1,
        remark: '',
        timestamp: new Date(),
        title: '',
        type: '',
        status: 'published'
      },
      selectonoeration:false,
      enableartibutesettings:false,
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
      nominalConfigAccountHead: {
        payableAccount: null
      },
      dialogPvVisible: false,
      pvData: [],
      dialogFormVisibleReceive:false,
      receive:{},
      rules: {
        Remarks: [{ required: true, message: 'Remarks is required', trigger: 'blur' }],
        payment_method: [{ required: true, message: 'Method is required', trigger: 'blur' }],
        amount: [{ required: true, message: 'Amount is required', trigger: 'blur' }],
        BankCreditControl: [{ required: true, message: 'BankCreditControl is required', trigger: 'blur' }],
        BankName: [{ required: true, message: 'BankName is required', trigger: 'blur' }],
        BankAccountName: [{ required: true, message: 'BankAccountName is required', trigger: 'blur' }],
        BankAccountNumber: [{ required: true, message: 'BankAccountNumber is required', trigger: 'blur' }],
        receive: [{ required: true, message: 'Receive Quantity is required', trigger: 'blur' }],
        CheckNumber: [{ required: true, message: 'CheckNumber is required', trigger: 'blur' }]
      },
      rules_receive:{
        title: [{ required: true, message: 'Title is required', trigger: 'blur' }],
        description: [{ required: true, message: 'Description is required', trigger: 'blur' }],
        branch_id: [{ required: true, message: 'Branch Selection is required', trigger: 'blur' }],
        warehouse_id: [{ required: true, message: 'Warehouse Selection is required', trigger: 'blur' }],
        purchase_details_id: [{ required: true, message: 'Select the product first', trigger: 'blur' }],
        BankAccountName: [{ required: true, message: 'BankAccountName is required', trigger: 'blur' }],
        BankAccountNumber: [{ required: true, message: 'BankAccountNumber is required', trigger: 'blur' }],
        receive: [{ required: true, message: 'Receive Quantity is required', trigger: 'blur' }],
        CheckNumber: [{ required: true, message: 'CheckNumber is required', trigger: 'blur' }]
      },
      receiveproduct:[
        {
          attributes:[
            {
              id:1,
            }
          ],
        }
      ],
      downloadLoading: false,
      selectedmerchant_id:null,
      selectedmerchant : {},
      merchantslist:[],
      showlist:false,
      disableselect:true,
      showselect: true,
    }
  },
  computed: {
  },

  created() {
    this.getMerchant()
    
    //this.getAllPaymentMethod()
   // this.getNominalRecordByType()
    // this.getEmployees()
    //this.getAssetNominalAccounts()
    //this.getListsN()
  },
  methods: {
    onhangemerchant(){
      if(this.selectedmerchant_id != null && this.selectedmerchant_id > 0){
        this.showlist = true
        this.listLoading = true
        for(var k in this.merchantslist){
          if(this.merchantslist[k].id == this.selectedmerchant_id){
            this.selectedmerchant = {...this.merchantslist[k]}
            this.token = this.merchantslist[k].email
            this.init(this.selectedmerchant.id)
            break
          }
        }
      }
      else{
        this.showlist = false
        this.listLoading = false
      }
    },
    init(mercahnt_id){
      //this.token=getToken()
      this.getPurchaseConfigList()
      this.getPurchase()
      this.getVendors()
      this.getWarehouse()
      this.getbrances();
    },
    getMerchant() {
      this.merchantslist=[]
      getMerchants("all=yes&type=shop").then(response => {
        this.showselect = false
        this.disableselect = false
        this.merchantslist = response.data.data
        this.showselect = true
      })
    },
    getlevel(levels, id){
      var level = null
      if(levels && id)
        for(var k in levels)
          if(levels[k].id==id)
             level='[Level: '+levels[k].name+']'
      return level       
    },
    attributeselectchange(i){
      this.selectonoeration=true
      console.log(this.receiveproduct.attributes[i] )
      this.selectonoeration=false
    },
    addAttributeValueHandle(atr){
      this.selectonoeration=true
      this.newvalue= ''
      atr.inputnewvalue=true
      this.selectonoeration=false
      console.log('add attribute value for ',atr)
    },
    addAttributeValue(val, atr, ref_obj){
      if(val.length < 1){this.addAttributeValueclose(atr);return}
      var data = {token:getToken(), id: atr.id, product_attribute_id:atr.product_attribute_id, value:val}
      postJson('newproduct/merchant/add/attributevalue', data, 'all').then(res=>{
        if(res.data.value!= null || res.data.value!= 'null'){
          atr.values.push({...res.data.value})
          ref_obj.attrribute_value = res.data.value.value
        }
        this.addAttributeValueclose(atr)        
      }) 
      setTimeout(() => {
         this.addAttributeValueclose(atr)
      }, 2.5 * 1000)     
    },
    addAttributeValueclose(atr){
      this.selectonoeration=true
      atr.inputnewvalue=false
      this.selectonoeration=false
    },
    onselect(item){
      if(item == 'rec_branch')
        this.receive.branch_id = this.rec_branch_id
      if(item == 'rec_warehouse')  
      this.receive.warehouse_id = this.rec_warehouse_id
        
    },
    getwarehouseaddress(id,withname=true){
      var str = ''
      for(var kw in this.warehouses){
        if(this.warehouses[kw].id == id){
          str = str + this.warehouses[kw].name+' , '+this.warehouses[kw].address+', ' + this.warehouses[kw].city
        }
      }
      if(str == '')
        str = "Not Fond - Data May deleted"
      return str  
    },
     handleRemove(file, fileList) {
        console.log(file, this.fileList);
      },
      handlePreview(file, fileList) {
        this.fileList = fileList
        console.log(file);
      },
    statusout(status, received_status){
      var str = status
      if(!received_status)
        str = str + ', New Order'
      else if(received_status==2)
        str = str + ', Partial Received'
      else
        str = str + ', Received'    
      return str  
    },
    valid_recive_qty(item){
      var recievable =  item.qty - item.total_received
      if(this.receiveproduct.receive){}
      else{this.receiveproduct.receive=1}
      return  recievable
    },
    getFilteredartibutes(){
      this.fileList=[]
      this.fileListo=[]
      console.log(this.receiveproduct.qty, this.receiveproduct.total_received)
      this.create_data = true
      this.enableartibutesettings = false
      this.receiveproduct={}
      for(var k in this.orderproducts)
        if(this.orderproducts[k].id ==this.receive.purchase_details_id){
          this.receiveproduct = {...this.orderproducts[k]}
          this.receiveproduct.buying_price = this.receive.buying_price
          this.receiveproduct.selling_price = this.receive.selling_price
          this.receiveproduct.expire_date = this.receive.expire_date
          this.receive.description = this.receiveproduct.description
          this.receive.title = this.receiveproduct.product.name
        }  
      console.log(this.receiveproduct.qty, this.receiveproduct.total_received)
      if(this.receiveproduct.qty > this.receiveproduct.total_received){ 
      getPage('/common/'+this.receiveproduct.product_id+'/product').then(response=>{
        this.receiveproduct.attributes =[]
        for(var k in response.data.atr)
          this.receiveproduct.attributes.push(response.data.atr[k])
        this.attribteEditable = response.data.editable
        this.receive.buying_price=response.data.data.buying_price
        this.receive.selling_price=response.data.data.selling_price

        this.enableartibutesettings = true
        this.create_data = false
        console.log('selected product details',this.receiveproduct,this.enableartibutesettings)
      })
      }
    },
    print_barcode_id_bcrpr(){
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
    getPurchaseConfigList() {
      this.listLoading = true
      getPurchaseConfig().then(response => {
        // console.log('saldsfdes config list', response.data.data)
        this.purchaseConfigList = response.data.data
        const accountPayable = this.purchaseConfigList.find(element => element.item_name_value === 'payableAccount')
        // console.log('Vat and Tax sfsdf',vatAndTaxObject)
        this.nominalConfigAccountHead.payableAccount = accountPayable.nominal_account_value
        this.listLoading = false
      })
    },
    getListsN() {
      this.listLoading = false
      getListsN().then(response => {
        this.notifications = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getAllPaymentMethod() {
      getAllPaymentMethod().then((res) => {
        if (res.data.code === 200) {
          this.paymentMethods = res.data.data.payment_methods
        }
      })
    },
    getNominalRecordByType() {
      this.listLoading = true
      getNominalRecordByType(2).then(response => {
        this.chartOfAccount = Array.isArray( response.data.data ) ? response.data.data[0] : []
        // console.log( ' now --------> ', response.data.data[0] )
        this.listLoading = false
      })
    },
    getAssetNominalAccounts() {
      setTimeout(() => {
        this.loading = false
        getAssetNominalAccounts().then(response => {
          this.assetNominalAccounts = response.data.data
        })
        this.listLoading = false
      }, 2 * 1000)
    },
    remoteMethod(query) {
      if (query !== '') {
        this.listLoading = true
        setTimeout(() => {
          this.loading = false
          getPurchase().then(response => {
            this.results = response.data.data
          })
          console.log('results ' + this.results)
          this.orderNumbers = this.results.filter(item => {
            return item.OurReference.toLowerCase()
              .indexOf(query.toLowerCase()) > -1
          })
        }, 200)
      } else {
        this.orderNumbers = []
      }
    },
    maxMin(min, max, data) {
      if (data < min || data > max) {
        data = data.slice(0, 2)
        console.log('splice')
      } else {
        console.log('okk' + data)
      }
    },
    filterByBranch(branch) {
      getFilterByBranch(branch).then(response => {
        this.list = response.data.data
        this.statistic = response.data.total
        this.branches = response.data.branches
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
      console.log(branch)
    },
    clearFilter() {
      this.vendor = null
      this.getPurchase()
    },
    filterBy(page, column, data) {
      getFilterBy(page+'&token='+this.token, column, data).then(response => {
        this.list = response.data
        this.statistic = response.data.total
        this.branches = response.data.branches
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
      // console.log(branch)
    },
    getVendors() {
      this.loading = false
      getVendor('all&token='+this.token).then(response => {
        this.vendors = response.data//.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getPurchase(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.loading = false
      if (this.vendor !== null) {
        this.filterBy(page, 'vendor_id', this.vendor)
      } else {
        getPurchase(page+'&token='+this.token).then(response => {
          this.list = response.data
          this.statistic = response.data.total
          this.branches = response.data.branches
          setTimeout(() => {
            this.listLoading = false
          }, 1.5 * 1000)
        })
      }
    },
    getEmployees() {
      setTimeout(() => {
        this.loading = false
        getEmployees().then(response => {
          this.salesmanLists = response.data.data
        })
      }, 1.5 * 1000)
    },
    getWarehouse() {
      //this.loading = true
      getWarehouse('all&merchant_id='+this.$store.getters.userInfo.id).then(response => {
        //console.log(response.data.data)
        this.warehouses = response.data.data       
      })
    },
    getbrances(){
      getBranch('all&merchant_id='+this.$store.getters.userInfo.id).then(res=>{
        this.branches = res.data.data
        //this.addopeningstock_handle_2(row,cats, cat_id )
      })
      
    },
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
    getFilteredBranch() {
      this.loading = true
      var data = '{"warehouse_id":"' + this.temp.warehouse_id + '"}'
      getFilteredBranch(data).then(response => {
        this.temp.test = response.data.data
        this.branches = response.data.data
        this.temp.branch_id = this.branches[0].branch_id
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
    handlereceive(row){
      this.fileList=[]
      this.fileListo=[]
      this.enableartibutesettings=false
      this.temp = row.details      
      this.orderproducts = {...this.temp}
      console.log(this.temp)
      this.dialogStatus = 'Receive Product'
      this.dialogFormVisibleReceive = true
      this.receive={}
      this.getWarehouse()
      this.getbrances()
      this.receive.warehouse_id=this.getdeafult(this.warehouses, 'MAIN WAREHOUSE');
      this.receive.branch_id=this.getdeafult(this.branches, 'MAIN BRANCH');
      this.rec_branch_id=this.receive.branch_id
      this.rec_warehouse_id=this.receive.warehouse_id
      this.receive.receive_qty=0;
      this.help=null
    },
    getdeafult(src, nm){
      var id = null
      for(var k in src){
        if(src[k].name == nm){
          id = src[k].id
        }
      }
      return id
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
      for(var k in atr){
        atr[k].id=null
        atr[k].created_at=null
        atr[k].updated_at=null
        for(var ky in atr[k])
          data.append('barcode_attributes['+i+']['+ky+']', atr[k][ky])
      }
      return data
      },
    checkdatas(receivedata){
      var receive = receivedata.receive_qty
      if(receive>0){}
      else{
        this.$notify({
          title: 'Receive Quantity must be Greater Than 0',
          message: 'Error',
          type: 'warning',
          duration: 1000
        })
        return false
      }
      if(this.receive.warehouse_id){}
      else{
        this.$notify({
          title: 'Warehouse Must be selected',
          message: 'Error',
          type: 'warning',
          duration: 1000
        })
        return false
      }
      if(this.receive.branch_id){}
      else{
        this.$notify({
          title: 'Branch Must be selected',
          message: 'Error',
          type: 'warning',
          duration: 1000
        })
        return false
      }
      console.log('incheck',this.temp,this.receive)
      for (var k in this.temp){
        if(this.temp[k].id == receivedata.purchase_details_id)
        break
      }
      var qty = this.temp[k].qty
      var received = this.temp[k].total_received
      var returned = this.temp[k].return_qty
      receive = parseInt(receive) + parseInt(received)
      qty = parseInt(qty) + parseInt(returned)
      var receivable = qty - received
      console.log(qty, receive)
      if(qty >= receive){
        return true
      }
      else{
        this.$notify({
          title: 'Maximum Allowed Receive Quantity = '+receivable,
          message: 'Error',
          type: 'warning',
          duration: 1000
        })
        return false
      }

    },
    createData(){
      this.$refs['receiveForm'].validate((valid) => {
        if (valid) {
      if(!this.checkdatas(this.receive)){return }
      this.receiveproduct.buying_price = this.receive.buying_price
      this.receiveproduct.selling_price = this.receive.selling_price
      this.receiveproduct.expire_date = this.receive.expire_date
      this.receiveproduct.receive = this.receive.receive_qty
      this.receiveproduct.warehouse_id = this.receive.warehouse_id
      this.receiveproduct.branch_id = this.receive.branch_id
      this.receiveproduct.title = this.receive.title
      this.receiveproduct.description = this.receive.description
      var atr = []
      for(var k in this.receiveproduct.attributes)
        if(this.receiveproduct.attributes[k].attrribute_value && this.receiveproduct.attributes[k].attrribute_value!=null){
          var x = {...this.receiveproduct.attributes[k]}
          atr.push({
            'merchant_id':x.merchant_id,
            'attribute_id':x.product_attribute_id,
            'attribute_name':x.name,
            'attrribute_value':x.attrribute_value
          })
        }
      this.receiveproduct.attributes = [...atr]
      this.temp=[]
      this.temp.push({...this.receiveproduct})
      console.log('before send files',this.fileList.length,this.fileList)
      var files = []
      for(var k in this.fileList)
        files.push(this.fileList[k].raw)

      var data = new FormData()
      for (var i in this.fileList)
        data.append('filename['+i+']', this.fileList[i].raw)
      data.append('type', 'multi')
      data.append('save_modal', 'stock_barcode')
      data.append('return_var', 'filelists')
      //data.append('user_role', this.$getters.user.role)
      data.append('user_token', getToken())
      //console.log('getters',this.$store.getters)
      postcall('lot-receive/images',data).then(response=>{
        var files = response.data.data.filelists
        this.temp[0].images=''
        for(var k in files)
          this.temp[0].images = this.temp[0].images + files[k] + ','

        //console.log(response.data,'files=',files)
        //console.log('final temp',this.temp)
        this.createDatafinal()    
      })
      //this.createDatafinal() 
      }
      })      
    },
    createDatafinal() {
      lotReceive(this.temp).then(response => {
        this.getPurchase()
        // this.getSelectedBranch();
        this.dialogFormVisibleReceive = false
        this.dialogFormVisibleBarcodeViewer = true
        this.barcode = response.data.barcode
        this.barcodetext = this.receiveproduct.product.name + ' ' + this.receiveproduct.selling_price +' Tk'
        this.$notify({
          title: 'Received cmpleted. Print the Barcode',
          message: 'Success',
          type: 'success',
          duration: 1000
        })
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
    createData1() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
          var data1 = '{"value":{"GoodsReceivedNoteName":null,"IsFullReceive":true,"PurchaseOrderId":"1","GRNDate":"2018-11-05T18:00:00.000Z","VendorDONumber":"343","VendorInvoiceNumber":"453","WarehouseId":"1"},"table":null,"action":"insert","antiForgery":"","params":{}}'
          var data = '{"value":{"GoodsReceivedNoteName":' + null + ',"IsFullReceive":' + true + ',"PurchaseOrderId":"' + this.temp.PurchaseOrderId + '","GRNDate":"' + this.temp.GRNDate + '","VendorDONumber":"' + this.temp.VendorDONumber + '","VendorInvoiceNumber":"' + this.temp.VendorInvoiceNumber + '","WarehouseId":"' + this.temp.WarehouseId + '"},"table":null,"action":"insert","antiForgery":"","params":{}}'
          CreateGoodsReceivedNote(data).then(() => {
            this.list.unshift(this.temp)
            this.dialogFormVisible = false
            this.$notify({
              title: '成功',
              message: '创建成功',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleAddPayment(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.temp.amount = this.temp.grand_total - this.temp.paid_amount
      this.dialogStatus = 'addPayment'
      this.dialogPaymentFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },

    CreatePayment() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          // var data = '{' +
          //   '"id":"' + this.temp.id + '",' +
          //   '"method":"' + this.temp.payment_method + '",' +
          //   '"BankCreditControl":"' + this.temp.BankCreditControl + '",' +
          //   '"is_manual":"' + true + '",' +
          //   '"TransactionType":"5",' +
          //   '"OurReference":"' + this.temp.OurReference + '",' +
          //   '"YourReference":"' + this.temp.YourReference + '",' +
          //   '"date":"' + this.temp.date + '",' +
          //   '"BankName":"' + this.temp.BankName + '",' +
          //   '"BankAccountName":"' + this.temp.BankAccountName + '",' +
          //   '"BankAccountNumber":"' + this.temp.BankAccountNumber + '",' +
          //   '"CheckNumber":"' + this.temp.CheckNumber + '",' +
          //   '"Remarks":"' + this.temp.Remarks + '",' +
          //   '"Description":"' + this.temp.payment_method + '",' +
          //   '"amount":"' + this.temp.amount + '"}'
          const payload = this.temp
          payload.PayableAccount = this.nominalConfigAccountHead.payableAccount
          transactionHeadLinePurchase(payload).then(response => {
            if (response.data.code === 200) {
              makePayment(this.temp).then(() => {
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

