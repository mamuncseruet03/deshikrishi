<template>
  <div class="app-container">
    <div class="filter-container">
      <!-- <el-input v-model="search" placeholder="Enter Customer Name" style="width: 200px;" class="filter-item"/>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="getCustomers()">Search</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="ClearSearch()">Clear Search</el-button> -->
      <el-select v-if="is_admin"  filterable  v-model='admin.merchant_id' @change="adminmerchantselected()">
        <el-option
              v-for="item in merchantslist"
              :key="item.id"
              :label="item.name + ' - ' + item.shopping_mall.name + ' ' + getlevel(item.shopping_mall.levels, item.shopping_mall_level_id)"
              :value="item.id">
              <span>{{item.name}} - {{item.shopping_mall.name}}  {{getlevel(item.shopping_mall.levels, item.shopping_mall_level_id)}}</span>
        </el-option>
      </el-select>
      <el-button class="wrapper-rewardconfig"><el-button v-if="show" class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-plus" @click="handleCreate">Add Reward</el-button></el-button>
    </div>
    <el-row :gutter="10" class="wrapper-rewardconfig">
      <el-col :xs="24" :sm="16" :md="17" :lg="18" :xl="19"> 
          <!-- left column  -->      
    <el-table
      v-show="show"
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('Description')" min-width="150px">
        <template slot-scope="scope"><span>{{ scope.row.configaration.name }}</span></template>
      </el-table-column>
      <el-table-column :label="$t('Minimum - Maximum')" min-width="100px">
        <template slot-scope="scope"><span>{{ scope.row.min + ' - '+ scope.row.max }}</span></template>
      </el-table-column>
      <el-table-column :label="$t('Reward')" min-width="80px">
        <template slot-scope="scope"><span>{{ scope.row.reward + ' '+ scope.row.configaration.tag}}</span></template>
      </el-table-column>  
      <el-table-column :label="$t('Type')" min-width="80px">
        <template slot-scope="scope"><span>{{ scope.row.type}}</span></template>
      </el-table-column>     
      <el-table-column :label="$t('Valid From')" min-width="100px">
        <template slot-scope="scope"><span>{{ scope.row.valid_from }}</span></template>
      </el-table-column>
      <el-table-column :label="$t('Valid To')" min-width="100px">
        <template slot-scope="scope"><span>{{ scope.row.valid_to }}</span></template>
      </el-table-column>    
      <el-table-column :label="$t('Action')" align="center" min-width="100" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleEdit(scope.row)">{{ $t('Edit') }}</el-button>
        </template>
      </el-table-column>
    </el-table>  
    <pagination :data="list" :limit="10" style="float:right;margin-top: 15px;" @pagination-change-page="getCustomers"/>
    </el-col>  
      <el-col :xs="24" :sm="8" :md="7" :lg="6" :xl="5">
          <!-- Right column  -->
          <el-card class="box-card">
              <div slot="header" class="clearfix">
                <span style="float: left;"><h6>Redeem</h6></span>
                <el-button style="float: right; padding: 3px 0" type="text" @click="redeemchangedialog=true;redeem_temp.multiplier=pointToMoney.multiplier">Edit</el-button>
              </div>
                1 Reward Point = {{pointToMoney.multiplier>0?pointToMoney.multiplier:0}} Taka
          </el-card>
      </el-col>          
    </el-row>
    <el-dialog :title="dialog.title" :visible.sync="dialog.visible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="160px" style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('id')" prop="id" hidden><el-input v-model="temp.id" placeholder="id"/></el-form-item>
        <el-form-item :label="$t('Merchant')" prop="merchant_id" hidden><el-input v-model="temp.merchant_id" /></el-form-item>

        <el-form-item :label="$t('Configaration')" prop="merchant_id">
          <el-select :disabled="dialog.status != 'create'" v-model="temp.reward_config_id" placeholder="Select Configaration" style="width: 100%" @change="configselected">
            <el-option
              v-for="item in config"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <!--if !dialog.init-->
        <el-form-item v-show="!dialog.init" :label="$t('Validity')" prop="validity">
          <el-date-picker            
            v-model="value1"
            type="daterange"
            range-separator="To"
            start-placeholder="Valid Form"
            end-placeholder="Valid Till"
            @change = "validityselected">
          </el-date-picker>
        </el-form-item>
        <el-form-item v-show="!dialog.init" :label="$t('Applicable For')" prop="type">
          <el-select v-model="temp.type" placeholder="Applicable For" style="width: 100%">
            <el-option
              v-for="item in applicablefor"
              :key="item.id"
              :label="item.name"
              :value="item.name"/>
          </el-select>
        </el-form-item> 
        <el-form-item v-show="!dialog.init  && minconfig" :label="$t('Minimum')" prop="reward">
          <el-input v-model="temp.min" :placeholder="minplace"/>
        </el-form-item>
        <el-form-item v-show="!dialog.init  && maxconfig" :label="$t('Maximum')" prop="reward">
          <el-input v-model="temp.max" :placeholder="maxplace"/>
        </el-form-item>
        <el-form-item v-show="!dialog.init" :label="$t('Reward')" prop="reward">
          <el-input v-model="temp.reward" :placeholder="'Quantity '+tagconfig"/>
        </el-form-item>         
      </el-form>            
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialog.visible = false">{{ $t('table.cancel') }}</el-button>
         <el-button v-if="!dialog.init && dialog.button" type="primary" @click="dialog.status==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog title="Reward Redeem Settings" :visible.sync="redeemchangedialog">
      <el-form ref="dataForm" :rules="rules" :model="redeem_temp" label-position="left" label-width="160px" style="width: 400px; margin-left:50px;">        
        <el-form-item :label="$t('Reward To Amount Ratio')" prop="reward">
          <el-input v-model="redeem_temp.multiplier" placeholder="1 Reward point = ? Taka"/>
        </el-form-item>         
      </el-form>            
      <div slot="footer" class="dialog-footer">
        <el-button @click="redeemchangedialog = false">{{ $t('table.cancel') }}</el-button>
         <el-button  type="primary" @click="createUpdateRedeem()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getShopCustomers,getCustomers, getMerchants, fetchPv, createCustomer, updateCustomer, deleteCustomer } from '@/api/sales'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import {getToken, getusertype} from '@/utils/auth'
import {postJson} from '@/api/general'
import {getShopOwner} from '@/api/login'
import moment from 'moment'
export default {
  name: 'Customer',
  
  components: { pagination },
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
      redeemchangedialog:false, 
      redeem_temp:{
        value:0
      },    
      dialog:{
        status:null,
        init:false,
        visible:false,
        title:null,
        button:true,
      },
      value1:null,
      is_admin:false,
      admin:{
        merchant_id:null,
      },
      show:true,
      temp:{},
      token:null,
      merchant: null,
      userinfo:{
        id:null,
        token:getToken(),
        name:''
      },
      pointToMoney:{},
      applicablefor:[
        {id:1, name:'Once'},
        {id:2, name:'Every Time'},
      ],
      showloading:false,
      showlist:{
        data:[]
      },
      list:{
        data:[],
      },
      merchantslist:[{}],
      page:1,
      config:[],
      minconfig:false,
      maxconfig:false,
      tagconfig:null,
      minplace:null,
      maxplace:null,
      listLoading:true,
      urls:{
        getRewardConfig:'/config/of/reward',
        getRewardSettings:'/get/settings/of/rewards',
        updateRewardSetting:'/update/settings/of/reward',
        addRewardSetting:'/add/settings/of/reward',
        //createReward:'/set/customer/merchant/reward  ',
      },
      
    }
  },
  computed: {

  },
  created() {
    
    this.getrewardconfig()
    if(this.$store.getters.roles.includes('shopowner')){
      this.token = getToken()
      this.getmyid()
      this.getpointtomoney()
    }
    else if(getusertype() == 'Admin' ){
      this.is_admin=true
      this.show = false
      this.getMerchants()
    }
    
 
  },
  methods: {
    createUpdateRedeem(){
      var data = {...this.pointToMoney}
      data.token = this.token
      data.multiplier = this.redeem_temp.multiplier
      
      postJson('shopowner/set/point/to/money',data).then(response=>{
        this.getpointtomoney()
      })
    },
    getpointtomoney(){
      postJson('shopowner/get/point/to/money',{token:this.token}).then(response=>{
        var v = response.data.conversion
        if(v!=null){
          this.pointToMoney = {...v}
        }
        this.redeemchangedialog=false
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
    getMerchants() {
      getMerchants("all=yes&type=shop").then(response => {
        this.merchantslist = response.data.data
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    adminmerchantselected(){
      this.listLoading=true
      this.show=false
      this.dialog.visible=false
      this.list={
        data:[],
      }

      this.merchant_id=null
      this.token=null
      this.userinfo.token=null
      this.userinfo.id=null
      this.merchant={}

      for(var k in this.merchantslist)
        if(this.merchantslist[k].id==this.admin.merchant_id)
          this.merchant = {...this.merchantslist[k]}

      this.userinfo.token=this.merchant.email
      this.userinfo.id=this.merchant.id
      this.token=this.merchant.email
      this.show=true 
      console.log('Merchant Selected',this.admin.merchant_id,this.merchantslist,this.merchant)     
      this.getrewardsettings()
    },
    validityselected(){
      
      if(this.value1){
        this.temp.valid_from = moment(this.value1[0]).format("YYYY-MM-DD")
        this.temp.valid_to = moment(this.value1[1]).format("YYYY-MM-DD")
      }
      else{
         this.temp.valid_to=null
          this.temp.valid_from=null
      }
      console.log('validity: ',this.temp)
    },
    configselected(){
      //selected config id= this.temp.reward_config_id
      for(var k in this.config)
        if(this.config[k].id == this.temp.reward_config_id)
        {
          this.dialog.init=true
          this.temp.min = null
          this.temp.max = null
          this.temp.reward = null
          this.temp.valid_from=null
          this.temp.valid_to=null
          this.temp.type='Every Time'
          this.value1=null
          this.temp.activity  = this.config[k].activity
          this.temp.todo = this.config[k].todo
          this.tagconfig=this.config[k].tag
          this.minconfig=true
          this.maxconfig=true
          if(this.config[k].min =="0" || this.config[k].min ==null)
            this.minconfig=false
          else
            this.minplace =  this.config[k].min 
          if(this.config[k].max =="0" || this.config[k].max ==null)
            this.maxconfig=false
          else
            this.maxplace =  this.config[k].max  
        }
      this.dialog.init=false
      this.dialog.button=true  
      console.log('configselected:',this.temp)  
    },
    resetTemp() {
      this.temp = {
        id: undefined,
        merchant_id: this.merchant.id
      }
    },
     handleCreate() {      
      this.resetTemp()          
      this.dialog.status = 'create'
      this.dialog.title = 'Add Reward Setting'
      this.dialog.visible = true
      this.dialog.init=true
      this.dialog.button=false
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleEdit(rw){
      this.temp = {...rw}
          var config = this.temp.configaration
          this.value1=[this.temp.valid_from,this.temp.valid_to]
          this.tagconfig=config.tag
          this.minconfig=true
          this.maxconfig=true
          if(config.min =="0" || config.min ==null)
            this.minconfig=false
          else
            this.minplace =  config.min 
          if(config.max =="0" || config.max ==null)
            this.maxconfig=false
          else
            this.maxplace =  config.max  
      this.dialog.status = 'update'
      this.dialog.title = 'Update Reward Setting'
      this.dialog.visible = true
      this.dialog.init=false
      this.dialog.button=true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    validCreate(datas){
      if(datas.reward > 0){}
      else
      return false

      if(this.maxconfig && datas.max<=datas.min){
        return false
      }
      if(this.minconfig && datas.min <= 0){
        return false
      }
      return true
    },
    updateData() {
      console.log('before validate',this.temp)
      if(this.validCreate(this.temp)){
        this.dialog.button=false
        postJson(this.urls.updateRewardSetting,this.temp).then(response=>{
          this.$notify({
              title: 'Success',
              message: 'Successfully Setting Was Updated',
              type: 'success',
              duration: 2000
            })          
          this.dialog.visible=false
          this.getrewardsettings(this.page)  
        })
      }
      else
        this.$notify({
              title: 'Insufficient Data',
              message: 'Please Fill All Inputs',
              type: 'warning',
              duration: 2000
            })
    },
    createData() {
      console.log('before validate',this.temp)
      if(this.validCreate(this.temp)){
        this.dialog.button=false
        postJson(this.urls.addRewardSetting,this.temp).then(response=>{
          this.$notify({
              title: 'Success',
              message: 'Successfully Setting Was Added',
              type: 'success',
              duration: 2000
            })          
          this.dialog.visible=false
          this.getrewardsettings(this.page)  
        })
      }
      else
        this.$notify({
              title: 'Insufficient Data',
              message: 'Please Fill All Inputs',
              type: 'warning',
              duration: 2000
            })
    },
    getmyid()
    {
      getShopOwner(this.userinfo).then(response=>{
        this.merchant= response.data.data
        this.getrewardconfig()
        this.getrewardsettings()
      })
    },
    getrewardsettings(page){
      if (typeof page === 'undefined')
        page = 1
      this.page=page  
      this.listLoading=true
      postJson(this.urls.getRewardSettings,{'merchant_id':this.merchant.id}, page).then(response=>{
        this.list=response.data.data.settings
        console.log('settings:=list ',this.list)
      })
      this.listLoading=false
    },
    getrewardconfig(){
      postJson(this.urls.getRewardConfig,null).then(response=>{
        this.config=response.data.data
        console.log('Cnfig:=',response.data.data)
      })
    },
    getrewardsettingss(data){
      this.showloading=true
      postJson(this.urls.getReward,data).then(response=>{
        this.showlist.data=response.data.data.rewards
        console.log(response.data.data.rewards)
        this.showloading=false
      })
    },
  

   

    
    handleDelete(row) {
      deleteCustomer(row.id).then(() => {
        this.getCustomers()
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
<style scoped>
.wrapper-rewardconfig{
    padding: 25px 25px 15px 15px;
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);
}
.wrapper-rewardconfig:hover{
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01,1.01,1.01);
}
</style>
