<template>
  <div class="app-container">
    <div class="filter-container">
      <!-- <el-input v-model="search" placeholder="Enter Customer Name" style="width: 200px;" class="filter-item"/>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="getCustomers()">Search</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="ClearSearch()">Clear Search</el-button> -->
      <!-- <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-plus" @click="handleCreate">Add Customer</el-button> -->
      <el-select v-if="is_admin"  filterable  v-model='admin.merchant_id' @change="adminmerchantselected()">
        <el-option
              v-for="item in merchantslist"
              :key="item.id"
              :label="item.name + ' - ' + item.shopping_mall.name + ' ' + getlevel(item.shopping_mall.levels, item.shopping_mall_level_id)"
              :value="item.id">
              <span>{{item.name}} - {{item.shopping_mall.name}}  {{getlevel(item.shopping_mall.levels, item.shopping_mall_level_id)}}</span>
        </el-option>
      </el-select>
    </div>
    <div class="wrapper-visitingrewardapproval">
    <div style="height:50px;WIDTH: 100%;text-align: center;"><el-tag type="success" ><h5>Approve Customer Today's Visiting Reward</h5></el-tag></div>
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
      <el-table-column :label="$t('Customer Name')" min-width="150px">
        <template slot-scope="scope"><span>{{ scope.row.customer.name }}</span></template>
      </el-table-column>
      <el-table-column :label="$t('Customer Mobile')" min-width="150px">
        <template slot-scope="scope"><span>{{ scope.row.customer.phone}}</span></template>
      </el-table-column>
      <el-table-column :label="$t('Reward')" min-width="7nnnnn0px">
        <template slot-scope="scope"><span>{{ scope.row.reward}}</span></template>
      </el-table-column>
      <el-table-column :label="$t('Status')" min-width="80px">
        <template slot-scope="scope"><span>{{ scope.row.is_approved===1?"Approved":"Rejected"}}</span></template>
      </el-table-column>
      <el-table-column :label="$t('Action')" width="200px">
        <template slot-scope="scope">
        <el-button type="success" style="float:Right; width:90px;" @click="update(scope.row,1)" >Approve</el-button>
        <el-button type="warning" style="float:left; width:70px;" @click="update(scope.row,0)" >Reject</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
    <!-- <pagination :data="list" :limit="10" style="float:right;margin-top: 15px;" @pagination-change-page="getCustomers"/> -->
    <el-dialog :title="dialog.title" :visible.sync="dialog.visible">
      <div>
        <b>Total Reward Point: {{temp.total_rewards}}</b>
      </div>
      <el-table
      v-loading="showloading"
      :key="tableKey"
      :data="showlist.data"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('Remarks')" min-width="100px">
        <template slot-scope="scope"><span>{{ scope.row.remarks}}</span></template>
      </el-table-column> 
      <el-table-column :label="$t('Point')" min-width="80px">
        <template slot-scope="scope"><span>{{ scope.row.reward}}</span></template>
      </el-table-column>
      <el-table-column :label="$t('Status')" min-width="80px">
        <template slot-scope="scope"><span>{{ scope.row.is_approved===1?"Approved":"Rejected"}}</span></template>
      </el-table-column>
      <!-- <el-table-column :label="$t('Point')" width="200px">
        <template slot-scope="scope">
        <el-button type="success" style="float:Right; width:90px;" @click="update(scope.row,1)" >Approve</el-button>
        <el-button type="warning" style="float:left; width:70px;" @click="update(scope.row,0)" >Reject</el-button>
        </template>
      </el-table-column> -->
    </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialog.visible = false">{{ $t('table.cancel') }}</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>
import { getShopCustomers,getCustomers, getMerchants, fetchPv, createCustomer, updateCustomer, deleteCustomer } from '@/api/sales'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import {getToken , getusertype} from '@/utils/auth'
import {postJson} from '@/api/general'
import {getShopOwner} from '@/api/login'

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
      dialog:{
    visible:false,
    title:null,
  },
      temp:{},
      token:null,
      merchant: null,
      userinfo:{
        id:null,
        token:getToken(),
        name:''
      },
      showloading:false,
      showlist:{
        data:[]
      },
      list:{
        data:[],
      },
      is_admin:false,
      admin:{
        merchant_id:null,
      },
      show:true,
      merchantslist:[{}],
      listLoading:true,
      urls:{
        getReward:'get/merchant/todays/visit/reward',
        createReward:'/set/customer/merchant/reward',
        updateReward:'approval/customer/merchant/reward'
      },
      
    }
  },
  computed: {

  },
  created() {
    if(this.$store.getters.roles.includes('shopowner')){
      this.token = getToken()
      this.getmyid()
    }
    else if(getusertype() == 'Admin' ){
      this.is_admin=true
      this.show = false
      this.getMerchants()
    }
 
  },
  methods: {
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
      this.getCustomerreward()
    },
    handleShow(row){
      this.temp={...row}
      this.dialog.title="Reward Points for Customer "+this.temp.name+" Phone: "+this.temp.phone
      this.dialog.visible=true
      this.getCustomerrewards({merchant_id:this.merchant.id, customer_id:this.temp.customer_id})
    },
    searchData(dataTable, query) {
      return dataTable.filter(data => !search || `data.${query}.toLowerCase().includes(search.toLowerCase())`)
    },
    getmyid()
    {
      getShopOwner(this.userinfo).then(response=>{
        this.merchant= response.data.data
        this.getCustomerreward()
      })
    },
    getCustomerreward(){
      this.listLoading=true
      postJson(this.urls.getReward,{'merchant_id':this.merchant.id}).then(response=>{
        this.list.data=response.data.data
        console.log(response.data.data.rewards)
      })
      this.listLoading=false
    },
    update(datas,is_approved){
      datas.is_approved = is_approved
      postJson(this.urls.updateReward,{id:datas.id, is_approved:is_approved}).then(response=>{
        var tp = 'warning'
        if(response.data.code == 200)
          tp="success"
        this.$notify({
              title: response.data.message,
              message: response.data.message,
              type: tp,
              duration: 2000
            })
        this.getCustomerreward()
        this.getCustomerrewards({merchant_id:datas.merchant_id, customer_id:datas.customer_id})
      })
    },
    getCustomerrewards(data){
      this.showloading=true
      postJson(this.urls.getReward,data).then(response=>{
        this.showlist.data=response.data.data.rewards
        console.log(response.data.data.rewards)
        this.showloading=false
      })
    },
    getCustomers(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.customer_query.page = page
      this.customer_query.search=this.search
      this.listLoading = true
      getShopCustomers(this.customer_query).then(response => {
        //console.log('customer=>',response.data)
        this.list = response.data.data.customer
        this.merchant = response.data.data.merchant
        console.log('list=>',this.list, this.merchant)
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    ClearSearch() {
      this.search = ''
      this.getCustomers()
    },
    handleFilter(name) {
      var filter = []
      this.list.customer.map(function(customer) {
        if (customer.name.toLowerCase().includes(name.toLowerCase())) {
          filter.push(customer)
          return customer
        }
      })
      this.list.customer = filter
      console.log(filter)
      // console.log('this.list.customer[0].name.includes(\'Lazz Pharma ( Counter 1)\')',this.list.customer[0].name.includes('Laz'))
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
        discountAmount: 0,
        merchant_id: this.merchant.id
      }
    },
    customertomerchant(customer_id, merchant_id, customer_name){ 
      this.dialogFormVisible = false 
      var datan =    {token:getToken(), customer_id:customer_id}; 
      postJson( this.urls.customertomerchant, datan ).then(response=>{
      this.$notify({
              title: 'Customer Added',
              message: 'Customer '+customer_name+' Added in your table',
              type: 'warning',
              duration: 2000
            })
      });
      console.log('data=',datan)
      this.getCustomers()      
    },
    search_mobile(){
      postJson( this.urls.customerbyphone, this.temp).then(response=>{
        if(response.data.code==200){
          if(response.data.own){
            this.dialogFormVisible = false
            this.$notify({
              title: 'Customer Exist',
              message: 'This Customer Existed in your table',
              type: 'warning',
              duration: 2000
            })
          }
          else if(!response.data.customer) {
            this.mobilesearched=true            
          }
          else{
            this.customertomerchant(response.data.customer.id, this.merchant.id, response.data.customer.name)
          }
          // console.log(response)
        }       
      })
      
    },
    handleCreate() {
      this.mobilesearched = false
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createData() {
      console.log('before validate',this.temp)
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          console.log('After validate',this.temp)
          createCustomer(this.temp).then(() => {
            this.getCustomers()
            this.dialogFormVisible = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved ',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },

    handleUpdate(row) {
      this.mobilesearched=true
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
          updateCustomer(this.temp, this.temp.id).then(() => {
            this.getCustomers()
            this.dialogFormVisible = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved ',
              type: 'success',
              duration: 2000
            })
          })
        }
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
<style scoped>
.wrapper-visitingrewardapproval{
    padding: 25px 25px 15px 15px;
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);
}
.wrapper-visitingrewardapproval:hover{
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01,1.01,1.01);
}
</style>
