<template>
  <div class="app-container">
    <div v-if="show == 'table'">
      <div class="filter-container">
        <!--<el-input v-model="search" placeholder="Title" style="width: 200px;" class="filter-item"/>
        <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="getProductCategories()">Search</el-button>
        <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="ClearSearch()">Clear Search</el-button>-->
        <el-select v-if="is_admin"  filterable  v-model='admin.merchant_id' @change="adminmerchantselected()">
          <el-option
                v-for="item in merchantslist"
                :key="item.id"
                :label="item.name + ' - ' + item.shopping_mall.name + ' ' + getlevel(item.shopping_mall.levels, item.shopping_mall_level_id)"
                :value="item.id">
                <span>{{item.name}} - {{item.shopping_mall.name}}  {{getlevel(item.shopping_mall.levels, item.shopping_mall_level_id)}}</span>
          </el-option>
        </el-select>
        <el-button class="wrapper-gift"><el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-plus" @click="handleCreate">Create Gift</el-button></el-button>
        <el-button class="wrapper-gift"><el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-plus" @click="rewardToGift()">Reward to Gift</el-button></el-button>        
        <span class="wrapper-gift" style="float:right">Gift Outstanding: {{this.outstanding}} Taka</span>
      </div>
      <el-table
      class="wrapper-gift"
        v-loading="listLoading"
        :key="tableKey"
        :data="list.data"
        border
        fit
        highlight-current-row
        style="width: 100%;"
        ><!--@sort-change="sortChange"-->
        <el-table-column :label="$t('table.id')" prop="id" sortable="custom" align="center" width="65">
          <template slot-scope="scope">
            <span>{{ scope.row.id }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('code')" prop="id" sortable="custom" align="center" min-width="100">
          <template slot-scope="scope">
            <span>{{ scope.row.code }}</span>
          </template>          
        </el-table-column>
        <el-table-column :label="$t('Amount')" prop="id" sortable="custom" align="center" width="85">
          <template slot-scope="scope">
            <span>{{ scope.row.amount }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Validity')" prop="id" sortable="custom" align="center" max-width="180">
          <template slot-scope="scope">
            <span>{{ scope.row.from_date +' to ' + scope.row.to_date }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Action')" align="center" width="230" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" @click="handleview(scope.row)">{{ $t('View') }}</el-button>
            <el-button v-if="scope.row.status == 'Active'" type="danger" size="mini" @click="handledisable(scope.row)">{{ $t('Disable') }}</el-button>
            <!-- <el-button v-if="scope.row.status == 'Active'" type="danger" size="mini" @click="handlegiftuse(scope.row)">{{ $t('Use') }}</el-button> -->
           
          </template>
        </el-table-column>
      </el-table>
      <pagination :data="list" :limit="10" style="float:right;margin-top: 15px;" @pagination-change-page="getofferes"/>
    </div>
    <div v-if="show == 'create'">
      <el-row>
        <el-button plain icon="el-icon-arrow-left" @click="handleClose"></el-button> 
        <span style="position:relative; left:45%;">Create New Gift</span> 
        <span style="float:right;">....</span> 
      </el-row>
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="top" label-width="180px" style="width: 100%">
        <el-form-item :label="$t('table.id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>
        <el-row :gutter="10">
          <el-col :xs="24" :sm="14" :md="15" :lg="17" :xl="18"> 
          <!-- left column  -->
            <el-card class="box-card">
              <!-- <div slot="header" class="clearfix">
                <span>Card name</span>
                <el-button style="float: right; padding: 3px 0" type="text">Operation button</el-button>
              </div> -->

              <el-form-item :label="$t('Code')" prop="code">
                <el-input v-model="temp.code" @change="checkcode" disabled/>
              </el-form-item>
              <el-form-item :label="$t('Gift Amount')" prop="amount">
                <el-input-number :precision="2" :step="0.1" :min="0" v-model="temp.amount" placeholder=""/>
              </el-form-item> 
              <span style="font-size: medium;font-weight: 500;color: red;" v-if="selectedreward>0">Selected Customer Has <b>{{selectedreward}}</b> Reward points</span>             
            </el-card>
            <el-card class="box-card">
              <div slot="header" class="clearfix">
                <h6>Validity</h6>
                <!-- <el-button style="float: right; padding: 3px 0" type="text">Operation button</el-button> -->
              </div>
              <el-form-item label="Validity Dates"  prop="to_date">
                <el-date-picker
                  v-model="dattimepickervalue"
                  type="datetimerange"
                  align="right"
                  start-placeholder="From Date"
                  end-placeholder="To Date"
                  :editable="false"
                  format="yyyy-MM-dd HH:mm:ss"
                  @change="settempdates"
                  :default-time="['00:00:00', '23:59:59']">
                </el-date-picker>
              </el-form-item>
            </el-card>
          </el-col>
          <el-col :xs="24" :sm="10" :md="9" :lg="7" :xl="6">
          <!-- Right column  -->
            <el-card class="box-card">
              <div slot="header" class="clearfix">
                <span><h6>Gift Status</h6></span>
                <!-- <el-button style="float: right; padding: 3px 0" type="text">Operation button</el-button> -->
              </div>
              <el-form-item size="small" prop="status">
                <el-select v-model="status" placeholder="please select Gift Status" style="width:100%;" @change="temp.status = status">
                  <el-option label="Active" value="Active"></el-option>
                  <el-option label="Inactive" value="Inactive"></el-option>
                </el-select>
              </el-form-item>
            </el-card>
            <el-card class="box-card">
              <div slot="header" class="clearfix">
                <span><h6>Applicable Product</h6></span>
                <!-- <el-button style="float: right; padding: 3px 0" type="text">Operation button</el-button> -->
              </div>
              <el-form-item size="small" prop="productid">
                <el-select v-model="product_id" placeholder="Select For Fixed Product" style="width:100%; " @change='temp.product_id =product_id'>
                  <el-option
                    v-for="item in products"
                    :key="item.id"
                    :label="item.name + '['+item.selling_price+']'"
                    :value="item.id">
                  </el-option>
                  <!-- <el-option label="Active" value="Active"></el-option>
                  <el-option label="Inactive" value="Inactive"></el-option> -->
                </el-select>
              </el-form-item>
              <span>For All Product, Donot Select this</span>
            </el-card>
            <el-card class="box-card">
              <div slot="header" class="clearfix">
                <span><h6>Applicable Customer</h6></span>
                <!-- <el-button style="float: right; padding: 3px 0" type="text">Operation button</el-button> -->
              </div>
              <el-form-item size="small" prop="customerid">
                <el-select v-model="customer_id" placeholder="Select For Fixed Customer" style="width:100%;" @change="customerselected()">
                <el-option
                    v-for="item in customers"
                    :key="item.id"
                    :label="item.name + '['+item.phone+']'"
                    :value="item.id">
                  </el-option>                  
                </el-select>
              </el-form-item>
              <span>For All Customer, Donot Select this</span>
            </el-card>
          </el-col>          
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button  style="float:right;margin-left:10px;" type="primary" @click="createNewGift()">Create Gift</el-button>        
        <el-button style="float:left;margin-right:10px;" type="warning" @click="handleClose">Cancel</el-button>
      </div>
    </div>
    <div v-if="show == 'convert'">
      <el-row>
        <el-button plain icon="el-icon-arrow-left" @click="handleClose"></el-button> 
        <span style="position:relative; left:45%;">Reward to Gift Conversion</span> 
        <span style="float:right;">....</span> 
      </el-row>
      <div id='convert_print' class="container">
        <div  style="width: 300px; height: 200px; margin-left: 100px; display: grid; border-style: groove; padding: 9px; border-radius: 10px; box-shadow: 6px 7px 11px 3px #dddada; background-color: #e9e9bc;">
          <div style="height:50px;">          
            <span style="float:left; font-weight: 600;font-size: large;">Shop Hatt</span>
            <span style="float:right"><i>Expired On: {{this.expiredate}}</i></span>
          </div>
          <div style="height:1px;width:100%;background-color: #afafaf;"></div>
          <div style="height:100px; padding-top: 30px; text-align: center;">
            <span><b>{{this.temp.amount}}</b> Tk Discount</span>
          </div>
          <el-divider></el-divider>
          <div style="background-color: rgb(81, 84, 88);width: 300px;text-align: center;margin-left: -12px;border-bottom-left-radius: 10px;border-bottom-right-radius: 10px;margin-right: -12px;">
            <span style="text-align: center; font-size: x-large; font-weight: 800; color: #afafaf;">{{temp.code}}</span>
          </div>
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button  style="float:right;margin-left:10px;" type="primary" @click="redeempCreateNewGift()">Create Gift</el-button>
        <!-- <el-button style="float:left;margin-right:10px;" type="warning" @click="printVoucher('convert_print')">Print</el-button> -->
        <el-button style="float:left;margin-right:10px;" type="warning" @click="handleClose">Cancel</el-button>
      </div>
    </div>
    <div v-if="show == 'view'">
    <el-row>
        <el-button plain icon="el-icon-arrow-left" @click="handleClose"></el-button> 
        <span style="position:relative; left:45%;">Gift View</span> 
        <span style="float:right;">....</span> 
      </el-row>
      <!-- <el-row :gutter="10">
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12"> 
            <el-card class="box-card">
             <colsohow :left="'Code'" :right="temp.code" />
             <colsohow :left="'Amount'" :right="temp.amount" />
             <colsohow :left="'Valid From'" :right="temp.from_date" />
             <colsohow :left="'Valid Till'" :right="temp.to_date" />
            </el-card>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <el-card class="box-card">
              <colsohow :left="'Applicable'" :right="temp.status" />
              <colsohow v-if="temp.product_id" :left="'Aplicable Product'" :right="getProductName(temp.product_id)" />
              <colsohow v-if="temp.customer_id" :left="'Aplicable Customer'" :right="getCustomerName(temp.customer_id)" />             
            </el-card>            
          </el-col>          
        </el-row> -->
        <div id='show_print' class="container">
          <div  class="gift_print_main_div" style="width: 300px; height: 200px; margin-left: 100px; display: grid; border-style: groove; padding: 9px; border-radius: 10px; box-shadow: 6px 7px 11px 3px #dddada; background-color: #e9e9bc;">
            <div style="height:50px;">          
              <span style="float:left; font-weight: 600;font-size: large;">Shop Hatt</span>
              <span style="float:right"><i>Expired On: {{temp.to_date}}</i></span>
            </div>
            <div style="height:1px;width:100%;background-color: #afafaf;"></div>
            <div style="height:100px; padding-top: 30px; text-align: center;">
              <span><b>{{temp.amount}}</b> Tk Discount</span>
              <p v-if="temp.customer_id > 0">Customer: <b>{{getCustomerName(temp.customer_id)}}</b></p>
            </div>
        
            <div style="background-color: rgb(81, 84, 88);width: 300px;text-align: center;margin-left: -12px;border-bottom-left-radius: 10px;border-bottom-right-radius: 10px;margin-right: -12px;">
              <span style="text-align: center; font-size: x-large; font-weight: 800; color: #afafaf;">{{temp.code}}</span>
            </div>
          </div>
        </div>
      <div slot="footer" class="dialog-footer">
        <el-button style="float:right;margin-right:10px;" type="warning" @click="handleClose">Close</el-button>
        <el-button style="float:left;margin-right:10px;" type="warning" @click="printVoucher('show_print')">Print</el-button>
      </div>
    </div>
    <div v-if="show == 'use'">
    <el-form ref="dataForm2" :rules="rules" :model="temp" label-position="top" label-width="180px" style="width: 100%">
        <el-form-item :label="$t('table.id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>
        <el-form-item :label="$t('Customer Mobile')" prop="id" hidden>
          <el-input v-model="temp.mobile" placeholder="+8801........"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button  style="float:right;margin-left:10px;" type="primary" @click="createNewGift()">Use</el-button>
        <el-button style="float:right;margin-right:10px;" type="warning" @click="handleClose">Cancel</el-button>
      </div>
    <el-row>
        <el-button plain icon="el-icon-arrow-left" @click="handleClose"></el-button> 
        <span style="position:relative; left:45%;">Gift View</span> 
        <span style="float:right;">....</span> 
      </el-row>
      <div slot="footer" class="dialog-footer">
        <el-button style="float:right;margin-right:10px;" type="warning" @click="handleClose">Close</el-button>
      </div>
    </div>
    <el-dialog title="Select Customer to convert their Reward" :visible.sync="redeemdialog">
    <el-select v-model="customer_id" placeholder="Select A Customer" style="width:100%;" @change="customerselected(1)">
                <el-option
                    v-for="item in customers"
                    :key="item.id"
                    :label="item.name + '['+item.phone+']'"
                    :value="item.id">
                  </el-option>                  
                </el-select>
      <div slot="footer" class="dialog-footer">
        <el-button @click="redeemdialog = false">{{ $t('Cancel') }}</el-button>
        <el-button :disabled="!selectedreward" type="primary" @click="yesgifttoreward()">{{ $t('Next') }}</el-button>
      </div>
    </el-dialog>
    
    <el-dialog :title="dialog.addtitle" :visible.sync="dialog.addvisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="160px" style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>

        <el-form-item v-if="is_admin && dialog.addtype=='create'" :label="$t('Shopping Mall')" prop="shopping_mall_id">
            <el-select v-model="shopselect.shopping_mall_id"   style="width: 100%" @change="shopselect_mallchanged"><!--@change="productinfototemp"-->
              <el-option
                v-for="item in malls"
                :key="item.id"
                :label="item.name + ': ' + item.address"
                :value="item.id">
                <img :src="item.thumbnail" width='40' height = '40'/>
                <span style=" color: #8492a6; font-size: 13px">{{ item.name+ ': ' + item.address }}</span>
              </el-option>
            </el-select>
          </el-form-item>
          
          <el-form-item v-if="is_admin && dialog.addtype=='create'" :label="$t('Level')" prop="shopping_mall_level_id">
            <el-select v-model="shopselectlevel"  :disabled="!activelevelselect" style="width: 100%" @change="shopselect_levelchanged"><!--@change="productinfototemp"-->
              <el-option
                v-for="item in mallslevel"
                :key="item.id"
                :label="item.name"
                :value="item.id">
                <span style=" color: #0f3872; font-size: 13px">{{ item.name}}</span>
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item v-if="is_admin && dialog.addtype=='create'" :label="$t('Shop')" prop="merchant_id">
            <el-select v-model="shopselectmerchant"  :disabled="!activemerchantselect" style="width: 100%" @change="shopselected"><!--@change="productinfototemp"-->
              <el-option
                v-for="item in shops"
                :key="item.id"
                :label="item.name"
                :value="item.id">
                <span style=" color: #0f3872; font-size: 13px">{{ item.name}}</span>
              </el-option>
            </el-select>
          </el-form-item>

        <el-form-item v-if="dialog.addtype=='create'" :disabled="is_admin && !productenable" :label="$t('Product')" prop="prduct_id">
            <el-select v-model="temp.product_id" multiple  placeholder="Select Product" style="width: 100%" ><!--@change="productinfototempmultiple()"-->
              <el-option
                v-for="item in products"
                :key="item.id"
                :label="item.name"
                :value="item.id">
                <img :src="urls.backend +'uploads/logo/'+item.thumbnail" width='40' height = '40'/>
                <span style=" color: #8492a6; font-size: 13px">{{ item.name }}</span>
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item v-else :label="$t('Product')" prop="prduct_id">
            <el-select v-model="temp.product_id"  :disabled="true" style="width: 100%" ><!--@change="productinfototemp"-->
              <el-option
                v-for="item in products"
                :key="item.id"
                :label="item.name + ': ' + item.description"
                :value="item.id">
                <img :src="urls.backend +'uploads/logo/'+item.thumbnail" width='40' height = '40'/>
                <span style=" color: #8492a6; font-size: 13px">{{ item.name }}</span>
              </el-option>
            </el-select>
          </el-form-item>
         <el-form-item :label="$t('Discount (%)')" prop="discount_percent">
          <el-input v-model="temp.discount_percent" type='number' max="99.99" placeholder="discount"/>
        </el-form-item>  
        <el-form-item :label="$t('Description')" prop="Offer Description">
          <el-input v-model="temp.offer_description" placeholder="Name"/>
        </el-form-item> 
        <!--<el-form-item :label="$t('Valid Till')" prop="valid_to">
          <el-input v-model="temp.valid_to" placeholder="Description"/>
        </el-form-item>-->
        
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialog.addvisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialog.addtype==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog title="Customer Has Reward Point" :visible.sync="redeemdialog2">
    <span style="font-size: medium;font-weight: 500;color: red;" v-if="selectedreward>0">Selected Customer Has <b>{{selectedreward}}</b> Reward points</span> 
      Do you want to convert this reward ponts to Gift Voucher?
      <div slot="footer" class="dialog-footer">
        <el-button @click="redeemdialog = false">{{ $t('No') }}</el-button>
        <el-button type="primary" @click="yesgifttoreward()">{{ $t('Yes') }}</el-button>
      </div>
    </el-dialog>
    
  </div>
</template>

<script>
import { getshopProductCategories, getProductCategories, createProductCategory, updateProductCategory, deleteProductCategory, getMerchants } from '@/api/sales'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import {getToken, getusertype} from '@/utils/auth'
import {postJson, getPage} from '@/api/general'
import moment from 'moment'
import colsohow from '@/views/components/colsohow'
import VueHtmlToPaper from 'vue-html-to-paper'
export default {
  name: 'shopoffers',
  components: { pagination, colsohow },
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
      fillable:['product_id', 'merchant_id', 'customer_id', 'amount', 'from_date', 'to_date', 'used_date', 'create_user_id', 'use_user_id', 'disable_user_id', 'status', 'usedby_mobile'],
      urls:{
        codes:'shopowner/getcodes',
        show:'shopowner/getgifts',
        create:'shopowner/creategift',
        update:'shopowner/updategift/' // add id
      },
      redeemdialog:false,
      redeemdialog2:false,
      expiredate:null,
      selectedreward:0,
      dattimepickervalue:'',
      list:{
        data:[],
      },
      outstanding:0,
      search:null,
      product_id:null,
      customer_id:null,
      status:null,
      listLoading:false,
      token:null,
      rules:{
        code: [{ required: true, message: 'Code is required', trigger: 'blur' }],
        amount: [{ required: true, message: 'Amount is required', trigger: 'blur' }],
        //from_date: [{ required: true, message: 'Dates are required', trigger: 'blur' }],
        //to_date: [{ required: true, message: 'Dates are required', trigger: 'blur' }],
        used_date: [{ required: true, message: 'Date is required', trigger: 'blur' }],
        //status: [{ required: true, message: 'Status is required', trigger: 'blur' }],
        usedby_mobile: [{ required: true, message: 'Customer Mobile is required', trigger: 'blur' }],
      },
      codes:[],
      products:[],
      customers:[],
      pointToMoney:{},
      redeem_multiplier:0,
      merchantslist:[],
      admin:{
        merchant_id:null,
      },
      dialog:{
        addtitle:'',
        addvisible:false,
        addtype:'',
        addvisibleadmin:false,
      },
      merchant:{},
      temp:{},
      show:'table',// create / veiw      
      
      offerfillables:{
       // product_title:null,
      //  product_descriptin:null,
      //  product_thumbnail:null,
        offer_description:null,
        discount_percent:null,
        valid_from:null,
        valid_to:null,
        shopping_mall_id:null,
        shopping_mall_level_id:null,
        merchant_id:null,
        product_id:null,
      },
      is_admin:false,
      previous:{},
      
      tableKey:null,
      
      unfilteredlist:[],
      malls:[],
      shops:[],
      mallbyid:[],
      levebyid:[],
      shopselect:[],
      mallslevel:[],
      shopselectlevel:null,
      activelevelselect:false,
      mallmerchant:[],
      activemerchantselect:false,
      shopselectmerchant:null,
      mallemail:null,
      productenable:false,
    }
  },
  computed: {
    
  },
  created() {
    //this.test()
    this.token = getToken()
    if(getusertype() == 'Admin' ){
      this.is_admin=true
    }
    else{
    this.merchant_init()
    }
  },
  methods: {
    printVoucher(id){
      this.$htmlToPaper(id);
    },
    getpointtomoney(){
      postJson('shopowner/get/point/to/money',{token:this.token}).then(response=>{
        var v = response.data.conversion
        if(v!=null){
          this.pointToMoney = {...v}
        }
        if(this.pointToMoney.multiplier>0)
          this.redeem_multiplier = this.pointToMoney.multiplier
        else
          this.redeem_multiplier = 0
      })
    },
    redeempCreateNewGift(){
          this.temp.token = getToken()
          var data = {...this.temp}
          data.convert=true
          data.reward = 0 - this.selectedreward
          postJson(this.urls.create,data).then(response => { 
            this.handleClose()
            this.merchant_init()
            this.$notify({
              title: 'Sucess',
              message: 'Successfully Converted',
              type: 'success',
              duration: 2000
            })
            this.printVoucher('convert_print')
          //   this.list = response.data.data.gifts
          //   this.merchant = response.data.data.merchant
          //   this.outstanding = response.data.data.outstanding
          //   this.listLoading = false
          })
        
    },
    rewardToGift(){
      this.selectedCustomerReward=0
      this.redeemdialog=true
      this.selectedCustomer=null
      this.selectedreward=0
      this.customer_id=null
    },
    yesgifttoreward(){
      this.temp.merchant_id = this.merchant.id
      this.temp.amount = this.selectedreward * this.redeem_multiplier
      //this.temp.code = Math.round(+new Date()/1);
      this.temp.status = 'Acive'
      var datnw = moment()
      this.temp.from_date = datnw.format("YYYY-MM-DD")
      this.temp.to_date =datnw.add(3, 'days').format("YYYY-MM-DD")
      //this.temp.code = this.temp.code +'M'+ this.temp.merchant_id +'C'+ this.temp.customer_id
      this.expiredate = datnw.add(3, 'days').format("DD/MM/YYYY")
      this.temp.code = this.generategiftcode()+this.temp.customer_id
      this.show='convert';this.redeemdialog=false
      console.log (this.temp)
    },
    generategiftcode(){
      var code=""
      code = Math.round(+new Date()/1);      
      code = code +'M'+ this.merchant.id +'C'
      return code
    },
    customerselected(type=0){
      this.temp.customer_id = this.customer_id
      var rewards = []
      var k = 0
      for (k in this.customers){
        if(this.customers[k].id==this.customer_id){
          rewards = [...this.customers[k].reward]
        }
      }
      var total_reward = 0;
      for (k in rewards){
        total_reward = total_reward + rewards[k].reward
      }
      this.selectedreward = total_reward  
      console.log(this.selectedreward)   
    },
    getProductName(id){
      name="Not Fund"
      for (var k in this.products){
        if(this.products[k].id==id){
          name = this.products[k].name
        }
      }
      return name
    },
    getCustomerName(id){
      name="Not Fund"
      for (var k in this.customers){
        if(this.customers[k].id==id){
          name = this.customers[k].name+' '+this.customers[k].phone
        }
      }
      return name
    },
    merchant_init(){
      this.getGifts()
      this.getcodes()
      this.getpointtomoney()
    },
    handleClose(){
      this.show = 'table'
    },
    datetosqldate(Y, M, D) {
      var dmoment = moment(M + '-' + D + '-' + Y, 'MM-DD-YYYY')
      return dmoment.format('YYYY-MM-DD')
    },
    settempdates(){
      console.log(this.dattimepickervalue)
      var v = this.dattimepickervalue      
      var fd = this.datetosqldate(v[0].getFullYear(),(v[0].getMonth() + 1),v[0].getDate())
      var td = this.datetosqldate(v[1].getFullYear(),(v[1].getMonth() + 1),v[1].getDate())
      this.temp.from_date = fd
      this.temp.to_date = td
      console.log(this.temp)
    },
    checkcode(){
      var notfond = true
      for(var k in this.codes){
        if(this.codes[k].code == this.temp.code){
          notfond = false
          this.$notify({
          title: 'Error',
          message: 'This Code exists',
          type: 'warning',
          duration: 2000
        })
        }
      }
      return notfond
    },
    getcodes(){
      postJson(this.urls.codes,{token:this.token}).then(response => { 
        this.codes = response.data.data.codes
        this.customers = response.data.data.customers
        this.products = response.data.data.products
      })
    },
    getGifts(page){
      if(page == 'undefined'){page=1;}
      var data = {token:this.token}
      if(this.serach && this.search!=""){
        data.search = this.search
      }
      this.listLoading = true
      postJson(this.urls.show,data, page).then(response => { 
        this.list = response.data.data.gifts
        this.merchant = response.data.data.merchant
        this.outstanding = response.data.data.outstanding
        this.listLoading = false
      })
    },
    handleCreate(frc=true){
      this.temp = {}
      for(var k in this.fillable){
        this.temp[this.fillable[k]]=null
      }
      this.temp.merchant_id = this.merchant.id
      this.status = this.temp.status
      this.product_id = this.temp.product_id
      this.customer_id = this.temp.customer_id
      this.temp.code = this.generategiftcode()+'G'
      this.show = 'create'
      console.log('handle creat-> ',this.temp,this.dialog)
    },
    handleview(rw){
      this.temp = {...rw}
      this.show = 'view'
    },
    handlegiftuse(rw){
      this.temp = {...rw}
      this.show = 'use'
    },
    usegift(){
      this.handledisable({id:this.temp.id}, data = {usedby_mobile:temp.mobile, status:'Inactive'})  
    },
    handledisable(rw, data = {status:'Inactive'}){
      data.token = getToken()
      postJson(this.urls.update+rw.id,data).then(response => { 
        this.merchant_init()
        this.$notify({
          title: 'Error',
          message: 'Update Successfully',
          type: 'warning',
          duration: 2000
        })
      })
    },
    createNewGift(){
      var dofront = 1

      if(!this.temp.from_date == null || this.temp.to_date == null){
        dofront = 0
      }
      else if(!this.checkcode()){
        dofront = 0
      }
      else
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          console.log('create using', this.temp)
          this.temp.token = getToken()
          postJson(this.urls.create,this.temp).then(response => { 
            this.handleClose()
            this.merchant_init()
            this.$notify({
              title: 'Sucess',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          //   this.list = response.data.data.gifts
          //   this.merchant = response.data.data.merchant
          //   this.outstanding = response.data.data.outstanding
          //   this.listLoading = false
          })
        }
        else 
         dofront=0
      })
      if(!dofront){
        this.$notify({
          title: 'Error',
          message: 'Fill all data correctly',
          type: 'warning',
          duration: 2000
        })
      }
    },

    adminmerchantselected(){
      //this.list filter by merchant
      this.listLoading = true
      var lst = {...this.unfilteredlist.data}
      var nl=[]
      for(var k in lst)
        if(lst[k].merchant_id == this.admin.merchant_id)
          nl.push({...lst[k]})
      this.list.data={...nl} 
      this.listLoading = false 
      console.log(this.list.data, this.unfilteredlist.data)  
    },
    getMerchants() {
      getMerchants("all=yes&type=shop").then(response => {
        this.merchantslist = response.data.data
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)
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
    showmerchant(merchant){
      if(merchant)
        if(merchant.name)
          return merchant.name
      return 'Error: MNF'    
    },
    shopselected(){
      var merchant_id = this.shopselectmerchant
      this.merchant={}
      for(var k in this.shops)
        if(this.shops[k].id == merchant_id)
          this.merchant = {...this.shops[k]}

      this.getproducts()
      this.productenable=true
      this.temp.product_id=[]
     // this.dialog.addvisibleadmin=false
      //this.handleCreate(false)
    },
    shopselect_mallchanged(){
        this.shopselect.shopping_mall_level_id=null
        this.shopselect.merchant_id = null
        this.mallslevel=[]
        this.mallmerchant=[]
        this.activelevelselect=true
        this.activemerchantselect=false
        var mallid= this.shopselect.shopping_mall_id
        this.merchant={}
        for(var k in this.malls)
          if(this.malls[k].id == mallid){
            this.mallslevel = {...this.malls[k].levels}
            this.mallemail = this.malls[k].email
          }            
    },
    shopselect_levelchanged(){
        this.merchant={}
        this.shopselect.merchant_id = null
        this.activemerchantselect=true
        var levelid= this.shopselectlevel
        this.shopselect.shopping_mall_level_id=this.shopselectlevel
        
        this.getshopsofamall(this.mallemail, levelid)
        console.log(levelid)
    },
    shoppingmall(mall_id,level_id){
      var level=''
      var mal=''
      if(this.levebyid[level_id])
        level = this.levebyid[level_id].name
      if(this.mallbyid[mall_id])
        mal = this.mallbyid[mall_id].name

      return level+', '+mal
    },
    getallmall(){
      getPage(this.urls.allmalls).then(response => { 
        this.malls=response.data .data
        this.mallbyid=[]
        this.levebyid=[]
        for(var km in this.malls){
          this.mallbyid[this.malls[km].id]={...this.malls[km]}
          var a = {...this.malls[km].levels}
          for(var kl in a)
            this.levebyid[a[kl].id]={...a[kl]}
        }
        console.log('sort',this.levebyid,this.mallbyid)
        //this.$notify()     
      })
    },
    getshopsofamall(email,levelid){
      this.shops=[]
      getPage(this.urls.allshopsofamall+email+'?allshop=1').then(response => { 
        var a =response.data.data
        for(var k in a)
          if(a[k].shopping_mall_level_id == levelid)
            this.shops.push(a[k])
        //this.$notify()     
      })
    },
    updateData(){
      var data ={...this.temp}
      if(this.is_admin)
        data.token=data.merchant.email
      else  
        data.token = this.token
      postJson(this.urls.updateoffer, data).then(response => { 
        this.getofferes()
        this.dialog.addvisible=false  
        //this.$notify()     
      })
    },
    createData(){
      this.fixedttemp()
      var data ={...this.temp}
      if(this.is_admin)
        data.token=this.merchant.email
      else  
        data.token = this.token
        
      postJson(this.urls.addoffer, data).then(response => { 
        this.getofferes()
        this.dialog.addvisible=false  
        //this.$notify()     
      })
    },
    fixedttemp(){
      this.temp.shopping_mall_id=this.merchant.shopping_mall_id
      this.temp.shopping_mall_level_id=this.merchant.shopping_mall_level_id
      this.temp.merchant_id=this.merchant.id
    },
    productinfototemp(){
      for(var k in this.products){
        if(this.products[k].id == this.temp.product_id){
          this.temp.product_thumbnail = this.products[k].thumbnail
          this.temp.product_title = this.products[k].name
          this.temp.product_descriptin= this.products[k].description
        }
      }
    },
    productinfototempmultiple(){
      for(var key in this.temp.product_id)
      for(var k in this.products){
        if(this.products[k].id == this.temp.product_id[key]){
          this.temp.product_thumbnail[key] = this.products[k].thumbnail
          this.temp.product_title[key] = this.products[k].name
          this.temp.product_descriptin[key]= this.products[k].description
        }
      }
    },
    
    
    handleenable(rw){
      this.$confirm('This will Enable This offer. But it will also disable all other offer of this product. Are you sure to Enable only this Offer for this product: "'+rw.product_title+' : ' + rw.product_descriptin+'" ?')
          .then(_ => {            
            this.EnableConfirmed(rw)
            done();
          })
          .catch(_ => {});
    },
    EnableConfirmed(rw){
      this.temp = {...rw}
      this.temp.is_active=true
      this.updateData()
      console.log('handle update-> ',this.temp)
    },
    handleUpdate(rw){
      this.temp = {...rw}
      if(this.is_admin){
        this.merchant = {...this.temp.merchant}
        this.getproducts()
      }
      //  this.fixedttemp()
     // this.temp.product_id=null,
      //this.temp.product_thumbnail = []
     // this.temp.product_title = []
     // this.temp.product_descriptin=[]
      this.dialog.addtitle="Update Product Offer"
      this.dialog.addtype="update"
      this.dialog.addvisible=true
      console.log('handle update-> ',this.temp)
    },
    getproducts(){
      if(this.is_admin)
        var tkn=this.merchant.email
      else
        var tkn=this.token
      postJson(this.urls.getshopproducts, {token:tkn}, 'all').then(response => {        
        this.products = response.data.data.product
        console.log('Products=>',this.products)
      })
    },
     getofferes(page){
      if (typeof page === 'undefined')
        page = 1 
      this.listLoading = true
      var url=this.urls.getofferes
      if(this.is_admin)
      {
        url="/common/all/offers"
        getPage(url).then(response => {
        console.log('Offers=>',response.data)
        this.list = {...response.data}
        this.unfilteredlist={...response.data}
        //this.merchant = response.data.merchant
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
      }
      else{        
      postJson(url, {token:this.token}, page).then(response => {
        console.log('Offers=>',response.data)
        this.list = response.data.data
        this.merchant = response.data.merchant
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
     }
     }
    
  }
}
</script>

<style scoped>
.wrapper-gift{
    padding: 25px 25px 15px 15px;
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);

}
.wrapper-gift:hover{
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01,1.01,1.01);
}
</style>
