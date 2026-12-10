<template>
  <div class="app-container">
    <h1 class="contents-header__title" >{{ $t('inventoryStockTransfer.header_title') }}</h1>
    <p class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('inventoryStockTransfer.header_tag') }}</p>
    <div v-if="showPage==1" class="filter-container" >
      <!--{{test}}-->
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="top" label-width="200px" style="width: 100%; padding:50px;">
        <el-row :gutter="10">
          <el-col :xs="24" :sm="12" :md="12" :lg="11" :xl="11" style=" padding-left:25px; padding-right:25px; margin-right: 15px;"> 
            <!-- left column  -->
            <el-card class="box-card">
              <div slot="header" class="clearfix">
                <span><h6>{{ $t('inventoryStockTransfer.transfer_form') }}</h6></span>
                <!-- <el-button style="float: right; padding: 3px 0" type="text">Operation button</el-button> -->
              </div>
              <el-form-item :label="$t('inventoryStockTransfer.form_selectWarehouse')" prop="warehouse_id">
                <el-select @change="setproceed" v-model="temp.fromwarehouse_id" :placeholder="$t('inventoryStockTransfer.form_placeholder_search_warehouse')" style="width:100%;">
                  <el-option
                    v-for="item in warehouses"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id">
                  </el-option>
                </el-select>
              </el-form-item>
              <!--{{temp.warehouse_id}}-->
              <!--{{temp.test}}-->
              <el-form-item :label="$t('inventoryStockTransfer.form_select_Branch')" prop="branch_id">
                <el-select @change="setproceed" v-model="temp.frombranch_id" :placeholder="$t('inventoryStockTransfer.form_placeholder_search_branch')" style="width:100%;">
                  <el-option
                    v-for="item in branches"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id">
                  </el-option>
                </el-select>
              </el-form-item>
        
              <!-- <div class="broker" style="display: inline-flex;"> <span>To</span> </div> -->
            </el-card>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="11" :xl="11" style=" padding-left:25px; padding-right:25px; margin-left: 15px;">
            <!-- Right column  -->
            <el-card class="box-card">
              <div slot="header" class="clearfix">
                <span><h6>{{ $t('inventoryStockTransfer.transfer_to') }}</h6></span>
                <!-- <el-button style="float: right; padding: 3px 0" type="text">Operation button</el-button> -->
              </div>
              <el-form-item :label="$t('inventoryStockTransfer.to_select_warehouse')" prop="warehouse_id">
                <el-select @change="setproceed" v-model="temp.towarehouse_id" :placeholder="$t('inventoryStockTransfer.to_placeholder_select_warehouse')" style="width:100%;">
                  <el-option
                    v-for="item in warehouses"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id">
                  </el-option>
                </el-select>
              </el-form-item>
              <!--{{temp.warehouse_id}}-->
              <!--{{temp.test}}-->
              <el-form-item :label="$t('inventoryStockTransfer.to_select_branch')" prop="branch_id">
                <el-select @change="setproceed" v-model="temp.tobranch_id" :placeholder="$t('inventoryStockTransfer.to_placeholder_select_branch')" style="width:100%;">
                  <el-option
                    v-for="item in branches"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-card>
          </el-col>
        </el-row>
      </el-form>  
      <div style="display:block;width:100%;height:10px;">
        <el-button type="primary" style="float:right" v-show = "proceed" @click="transferinitialize">Proceed</el-button>    
      </div>
    </div>
    <div v-if = "showPage==2">
      <el-row>
        <el-button plain icon="el-icon-arrow-left" @click = 'restart'></el-button> 
      </el-row>
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <span><h6>Select Product</h6></span>        
        </div>
        <el-select v-model="value" filterabl placeholder="Select" v-if="!page2Loadding" @change="productelected">
          <el-option
            v-for="item in list"
            :key="item.id"
            :label="item.Product.name + ' INSTOCK: '+ item.total"
            :value="item.id"
            :disabled="is_transfer_exist(item.id, item.total)"
            >
          </el-option>
        </el-select>
      </el-card>        
      
      <!-- <div  style="border-style:solid; border-width:4px;border-color:blue"> -->
      <el-card v-if="value" class="box-card">
        <div slot="header" class="clearfix">
          <span><h6>Edit Quantity</h6></span>        
        </div>  
        <!-- <h3 style="text-align:center;">Edit Quantity</h3> -->
        <el-table
          v-if = "this.selecteditem_table"
          :data="selecteditem.details"
          style="width: 100%"
          max-height="250">
          <el-table-column
            fixed
            label="Bacode"
            width="150">
            <template slot-scope="scope">
              {{scope.row.lot}}
            </template>
          </el-table-column>
          <el-table-column
            label="Items"
            >
            <template slot-scope="scope">
              <el-table
                :data="scope.row.stock_barcode"
                style="width: 100%"
                >
                <el-table-column
                  fixed
                  label="Bacode"
                  width="150">
                  <template slot-scope="scope2">
                    {{scope2.row.barcode}}
                  </template>
                </el-table-column>
                <el-table-column
                  label="Attributes"
                  min-width="80">
                  <template slot-scope="scope2">
                    {{attributeame(scope2.row.attributes)}}
                  </template>
                </el-table-column>
                <el-table-column
                  label="Transfer Quantity"
                  min-width="80">
                  <template slot-scope="scope2">
                    <el-input-number v-model="scope2.row.add" :step="1" :min="0" :max="scope2.row.qty"></el-input-number>
                  </template>
                </el-table-column>
              </el-table>
            </template> 
          </el-table-column>  
        </el-table>
        <div style="display:inline-block; width:100%; height:30px;">
          <el-button v-if = "this.selecteditem_table" type="primary" @click = 'addtotransfer' style="float:right;">Add To Transfer</el-button>
        </div>
      </el-card>  
      <!-- </div> -->

      <!-- <div v-if = "transferitems.length" style="border-style:solid; border-width:4px;border-color:cadetblue"> -->
      <el-card v-if = "transferitems.length" class="box-card">
        <div slot="header" class="clearfix">
          <span><h6>Transfer Item List</h6></span>        
        </div> 
        <!-- <h3 style="text-align:center;">Transfer Item List</h3> -->
        <el-table
          :data="transferitems"
          :key="tableKey"
          fit
          highlight-current-row
          style="width: 100%;background-color: rgb(146, 146, 187);">
          
          <el-table-column type="expand">
            <template slot-scope="props">
              <div style="padding:4px; background-color: cadetblue;">
              <el-table
                :data="props.row.details"
                style="width: 100%">
                <el-table-column>
                  <template slot-scope="detailscop">
                    <el-table
                      :data="detailscop.row.stock_barcode"
                      style="width: 100%"
                      max-height="250">
                      <el-table-column
                        label="attributes">
                        <template slot-scope="stockscop">
                          {{attributeame(stockscop.row.attributes)}}
                        </template>
                      </el-table-column>
                      <el-table-column
                        label="Instock">
                        <template slot-scope="stockscop">
                          {{stockscop.row.qty}}
                        </template>
                      </el-table-column>
                      <el-table-column
                        label="Transfer Quantity">
                        <template slot-scope="stockscop">
                          <el-tag
                            :type="stockscop.row.transfer_qty > 0 ? 'success' : 'info'"
                            disable-transitions>                            
                            {{stockscop.row.transfer_qty}}
                          </el-tag>
                        </template>
                      </el-table-column>
                    </el-table>       
                  </template>
                </el-table-column>
              </el-table> 
              </div>
            </template>
          </el-table-column>
          <el-table-column
            label="Product">
            <template slot-scope="scope">
              {{scope.row.product.name}}
            </template>
          </el-table-column>
          <el-table-column
            label="Instock"
            width="150">
            <template slot-scope="scope">
              {{scope.row.total}}
            </template>
          </el-table-column>
          <el-table-column
            label="Transfer Quantity"
            width="150">
            <template slot-scope="scope">
              {{scope.row.transfer_qty}}
            </template>
          </el-table-column>
          <el-table-column
            fixed="right"
            label="Operations"
            width="120">
            <template slot-scope="scope">
              <el-button
                @click.native.prevent="deleteRow(scope.$index)"
                type="text"
                size="small">
                Remove
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <div style="display:inline-block; width:100%; height:30px;">
          <el-button  type="primary" @click = 'createTransform' style="float:right;">Confirm</el-button>
        </div>
      </el-card>  
      <!-- </div> -->
    </div>
   
  </div>
</template>

<script>
import { getWarehouse, getFilteredBranch, getBranch } from '@/api/inventory'
import { postJson } from '@/api/general'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import { getStartBlockByteOffset } from '@webassemblyjs/ast/lib/utils'
import {getToken, getusertype} from '@/utils/auth'
import { update } from 'script-ext-html-webpack-plugin/lib/elements'

export default {
  name: 'ProductType',
  components: { Pagination },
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
      selecteditem:{},
      transferitems:[],
      transferitems_loading:false,
      selecteditem_table: false,
      showPage:1,
      page2Loadding:false,
      proceed:false,
      tableKey: 0,
      search: '',
      list:[],
      value:null,
      total: 0,
      test: 0,
      listLoading: true,
      url:{
        getstockbywhom:"stockby/branch/warehouse/merchant",
        transfer:"stock/transfer/inside"
      },
      listQuery: {
        page: 1,
        limit: 20,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: '+id'
      },
      importanceOptions: [1, 2, 3],
      sortOptions: [{ label: 'ID Ascending', key: '+id' }, { label: 'ID Descending', key: '-id' }],
      statusOptions: ['published', 'draft', 'deleted'],
      showReviewer: false,
      warehouses: [],
      branches: [],
      temp: {
        id: null,
        fromwarehouse_id:null,
        towarehouse_id:null,
        tobranch_id:null,
        frombranch_id:null,
      },
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        create: 'Create'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        title: [{ required: true, message: 'title is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  created() {
    this.getWarehouse()
    this.getbrances()
    this.token = getToken()
  },
  methods: {
    createTransform(){
      var data = {update:[],add:[]}
      var updatecommon = {warehouse_id:this.temp.fromwarehouse_id,branch_id:this. temp.frombranch_id}
      var addcommon = {warehouse_id:this.temp.towarehouse_id,branch_id:this.temp.tobranch_id}
      console.log('ti=',this.transferitems)
      var product_details_update = []
      var product_details_add = []
      for(var k in this.transferitems){
        var product_id = this.transferitems[k].id
        var merchant_id = this.transferitems[k].product.merchant_id
        
        for(var kd in this.transferitems[k].details){
          var product_detail_id = this.transferitems[k].details[kd].id
          var transfer_qty = this.transferitems[k].details[kd].transfer_qty
          if(transfer_qty > 0){
            var obju = {...updatecommon}
            var obja = {...addcommon}
            obju.product_id = product_id
            obju.merchant_id = merchant_id
            obja.product_id = product_id
            obja.merchant_id = merchant_id

            obja.mrp = this.transferitems[k].details[kd].mrp
            obja.selling_price = this.transferitems[k].details[kd].selling_price
            obja.buying_price = this.transferitems[k].details[kd].buying_price

            obja.qty = transfer_qty
            obja.from_detail_id = product_detail_id
            obju.product_detail_id = product_detail_id
            obju.transfer_qty = transfer_qty
            obju.stock_barcode = []
            obja.stock_barcode = []
            for(var ks in this.transferitems[k].details[kd].stock_barcode){
              if(this.transferitems[k].details[kd].stock_barcode[ks].transfer_qty > 0){
                var sb = {...this.transferitems[k].details[kd].stock_barcode[ks]}
                sb.product_detail_id = null
                sb.qty =  sb.qty - sb.transfer_qty
                obju.stock_barcode.push({id:sb.id, qty:sb.qty})
                sb.qty = sb.transfer_qty
                sb.id = null
                sb.barcode = null
                for(var l in sb.attributes){sb.attributes[l].id=null;sb.attributes[l].stock_barcode_id=null}
                obja.stock_barcode.push({...sb})
              }
            }

            product_details_update.push({...obju})
            product_details_add.push({...obja})
          }
        }
      }
      data.update = [...product_details_update]
      data.add = [...product_details_add]
      this.transferitems_loading = true
      this.page2Loadding = true
      postJson(this.url.transfer,data,'all').then(response=>{
        this.showPage=1
        this.restart()
        this.$notify({
              title: 'Success',
              message: 'Products Transfered Successfully',
              type: 'success',
              duration: 2000
            })
      })
      console.log('make=',data)
    },
    restart(){
      this.temp={}
        this.selecteditem={}
        this.transferitems = []
        this.transfer_qty = 0
        this.showPage = 1
    },
    deleteRow(index){
      this.transferitems_loading = true
      this.page2Loadding = true
      this.transferitems.splice(index, 1);
      this.transferitems_loading = false
      this.page2Loadding = false
    },
    addtotransfer(){
      console.log('Selecteditems',this.selecteditem)
      var item = {...this.selecteditem}
      item.product={...this.selecteditem.Product}
      item.transfer_qty = 0
      item.details=[]

      for(var k in this.selecteditem.details){
        var a = {...this.selecteditem.details[k]}
        a.transfer_qty = 0;
        a.stock_barcode = []
        for(var i in this.selecteditem.details[k].stock_barcode){
          var b = {...this.selecteditem.details[k].stock_barcode[i]}
          b.transfer_qty = 0
          if(b.add && parseInt(b.add) > 0){b.transfer_qty = parseInt(b.add)}
          a.transfer_qty = a.transfer_qty + b.transfer_qty
          b.attributes = []
          for(var ai in this.selecteditem.details[k].stock_barcode[i].attributes){
            b.attributes.push({...this.selecteditem.details[k].stock_barcode[i].attributes[ai]})
          }
          a.stock_barcode.push({...b})
        }
        item.details.push({...a})
        item.transfer_qty = item.transfer_qty + a.transfer_qty
      }
      this.transferitems_loading = true
      this.page2Loadding = true
      this.transferitems.push({...item})
      this.selecteditem = {}
      this.value = null
      this.transferitems_loading = false
      this.page2Loadding = false
      console.log('transferitems',this.transferitems)
    },
    is_transfer_exist(id, qty){
      for(var k in this.transferitems)
        if(this.transferitems[k].id == id)
          return true
      if(qty<=0)
        return true
      return false    
    },
    attributeame(attributes){
      var str = ""
      for(var k in attributes){
        str = str + attributes[k].attrribute_value + ','
      }
      return str
    },
    productelected(){
      this.selecteditem_table = false
      this.selecteditem = {}
      if(this.value){
        for(var k in this.list){
          if(this.value == this.list[k].id){
            this.selecteditem = {...this.list[k]}
          }
        }
        this.selecteditem_table = true
      }
      
    },
    transferinitialize(){
      this.page2Loadding = true
      this.showPage=2      
      this.getproducts(this.temp.fromwarehouse_id, this.temp.frombranch_id)
    },
    getproducts(warehouse_id, branch_id){
      this.page2Loadding = true
      var data = {warehouse_id:warehouse_id, branch_id:branch_id, token:this.token}
      postJson(this.url.getstockbywhom,data,'all').then(response=>{
        this.list = response.data.data
        console.log(this.list)
        setTimeout(() => {
          this.page2Loadding = false
          //this.grandTotal = response.data.data.summary
          console.log(this.list)
        }, 1.5 * 1000)
      })
    },
    getaddress(type){
      var str="Not Fond"
      if(type=='to'){
        var b_id = this.temp.tobranch_id
        var w_id = this.temp.towarehouse_id
      }
      else{
        var b_id = this.temp.frombranch_id
        var w_id = this.temp.fromwarehouse_id
      }
      for(var k in this.warehouses){
        if(this.warehouses[k].id = w_id)
          str = "Warehouse: " + this.warehouses[k].name + ", "
      }
      for(var k in this.branches){
        if(this.branches[k].id = b_id)
          str = str + "Branch: " + this.branches[k].name
      }
      return str
    },
    setproceed(){
      if(this.temp.fromwarehouse_id && this.temp.towarehouse_id && this.temp.tobranch_id && this.temp.frombranch_id){
        if(this.temp.fromwarehouse_id == this.temp.towarehouse_id && this.temp.tobranch_id == this.temp.frombranch_id)
          this.proceed = false
         else
          this.proceed = true
      }
      else this.proceed = false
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
    createData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
          var data = '{"name":"' +this.temp.name+'","description":"' +this.temp.description+'"}'
          createProductType(data).then(() => {
            this.list.unshift(this.temp)
            this.dialogFormVisible = false
            this.$notify({
              title: 'Saved',
              message: 'Successfully Saved',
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
          var data1 = '{"value":{"WarehouseId":1,"WarehouseName":"Default","Description":"aaa","BranchId":1},"action":"update","keyColumn":"WarehouseId","key":1,"table":null,"antiForgery":"","params":{}}'
          var data = '{"value":{"ProductTypeId":' + tempData.ProductTypeId + ',"ProductTypeName":"' + tempData.ProductTypeName + '","Description":"' + tempData.Description + '"},"action":"update","keyColumn":"ProductTypeId","key":' + tempData.ProductTypeId + ',"table":null,"antiForgery":"","params":{}}'
          console.log(data1)
          console.log(data)
          updateProductType(data).then(() => {
            for (const v of this.list) {
              if (v.ProductTypeId === this.temp.ProductTypeId) {
                const index = this.list.indexOf(v)
                this.list.splice(index, 1, this.temp)
                break
              }
            }
            this.dialogFormVisible = false
            this.$notify({
              title: 'Saved',
              message: 'Successfully Saved',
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
<style scoped>
  .shadow-box{
    border-style: solid;
    padding: 4px;    
    border-width: 0px;
    box-shadow: 10px 10px 20px 8px #8080806b;
    margin: 10px;
  }
  .fromclass{
    /* border-color: blue; */
  }
  .toclass{
    /* border-color: green; */
  }

  .wrapper-stockTransfer{
    /* margin: 220px auto; */
    padding: 30px 30px 30px 30px;
    background-color: #fff;
    border-radius: 15px;
    /* box-shadow: 1px 1px 5px #cbced1, -1px -1px 5px rgb(231, 229, 229); */
    /* box-shadow: 1px 1px 5px #cbced1, -1px -1px 5px rgb(231, 229, 229); */
    box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);

}
.wrapper-stockTransfer:hover{
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01,1.01,1.01);
  /* transition: all .3s cubic-bezier(0,0,.5,1); */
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