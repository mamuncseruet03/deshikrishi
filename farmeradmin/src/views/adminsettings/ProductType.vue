<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input :disabled="true" :placeholder="$t('Search here')" v-model="search" style="width: 200px;" class="filter-item" suffix-icon="el-icon-search" />
      <el-button  class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreate">{{ $t('table.add') }}</el-button>
      <!-- <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button> -->
    </div>

    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      
      <el-table-column :label="$t('Shop Type')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_type }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Parent')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.parent==null?'.':scope.row.parent.type }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Type')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.type }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Attributes')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ showattributesname(scope.row.atributes_through) }}</span>
        </template>
      </el-table-column>
      <el-table-column v-if="this.$store.getters.roles.includes('super_admin')" :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
        </template>
      </el-table-column>
      
    </el-table>

    <pagination style="float:right;margin-top: 15px;" :data="list" @pagination-change-page="getProductType"></pagination>

    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible" width= "690px">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="90px" style="min-width: 630px; margin-left:10px;">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>

        <el-form-item :label="$t('Shop Type')" prop="shop_type">
          <el-select v-model="temp.shop_type" placeholder="Select Shop Type" filterable @change="getparents">
            <el-option
              v-for="item in shoptypes"
              :key="item.id"
              :label="item.shop_type"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item v-if="shop_type_selected" :label="$t('Parent Type')" prop="parent_id">
          <el-select v-model="temp.parent_id" placeholder="Select Parent Type" filterable >
            <el-option
              label="Main"
              :value="0"
            />
            <el-option
              v-for="item in parents"
              :key="item.id"
              :label="item.type"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item v-if="shop_type_selected" :label="$t('Type')" prop="type">
          <el-input v-model="temp.type" placeholder="Type Name"/>
        </el-form-item>
        <el-table
          v-loading="atrLoading"
          :key="tableKey"
          :data="temp.atributes_through"
          border
          fit
          highlight-current-row
          style="width: 100%;"
          @sort-change="sortChange">
          <el-table-column :label="$t('Attibute Name')" >
            <template slot-scope="scope2">
              <el-input :disabled="scope2.row.enable == 0" v-model="scope2.row.name" placeholder="Attribute Name"/>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Description')" >
            <template slot-scope="scope2">
              <el-input type="textarea" col="2" :disabled="scope2.row.enable == 0" v-model="scope2.row.description" placeholder="Description"/>
            </template>
          </el-table-column>
          <el-table-column  :label="$t('table.actions')" align="center" class-name="small-padding fixed-width">
            <template slot-scope="scope2">
              <!-- <el-button v-if="scope2.row.enable = 1" type="primary" size="mini" @click="reseteditenable(scope2.row)">{{ $t('table.cancel') }}</el-button>
              <el-button v-else type="primary" size="mini" @click="seteditenable(scope2.row)">{{ $t('table.edit') }}</el-button> -->
              <el-button v-if="scope2.row.id" type="primary" size="mini" @click="saveattribute(scope2.row)">{{ $t('table.save') }}</el-button>
              <!-- <el-button v-if="dialogStatus != 'create'" type="primary" size="mini" @click="deleteattribute(scope2.row)">{{ $t('table.delete') }}</el-button> -->
              <el-button v-else type="danger" size="mini" @click="deletetemp(scope2.row)">{{ $t('table.delete') }}</el-button>
              
              <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
            </template>
          </el-table-column>
        </el-table>
        <!-- <el-form-item v-if="shop_type_selected" :label="$t('Attributes')" prop="type">
          <el-input v-model="temp.type" placeholder="Type Name"/>
        </el-form-item> -->
        <!-- <el-form-item v-if="shop_type_selected" :label="$t('Type')" prop="type">
          <el-input v-model="temp.type" placeholder="Type Name"/>
        </el-form-item> -->
        <el-button type="primary" style="width:100%" v-if="shop_type_selected" @click="addattributes" >{{ $t('table.Add_Attributes') }}</el-button>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

    <el-dialog :visible.sync="dialogPvVisible" title="Reading statistics">
      <el-table :data="pvData" border fit highlight-current-row style="width: 100%">
        <el-table-column prop="key" label="Channel"/>
        <el-table-column prop="pv" label="Pv"/>
      </el-table>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogPvVisible = false">{{ $t('table.confirm') }}</el-button>
      </span>
    </el-dialog>

  </div>
</template>

<script>
import { getProductType, fetchPv, createProductType, updateProductType } from '@/api/inventory'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import { postJson } from '@/api/general'
import { getToken } from '@/utils/auth'

import pagination from 'laravel-vue-pagination'
export default {
  name: 'ProductType',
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
      atrLoading:false,
      tableKey: 0,
      shop_type_selected:false,
      token:null,
      search: '',
      list: {data:[]},
      total: 0,
      listLoading: true,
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
      shoptypes:[],
      parents:[],
      temp: {
        id: undefined,
        importance: 1,
        remark: '',
        timestamp: new Date(),
        title: '',
        type: '',
        status: 'published'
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
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        description: [{ required: true, message: 'Description is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  computed: {
    filterProducts: function() {
      return this.list.filter((item) => {
        return item.ProductTypeName.toLowerCase().match(this.search.toLowerCase())
      })
    }
  },
  created() {
    this.token=getToken()
    this.getshoptypes()
    this.getProductType()
  },
  methods: {
    deletetemp(row){
      this.temp.atributes_through.splice(this.temp.atributes_through.indexOf(row), 1);
      this.atrLoading = true;this.atrLoading = false
    },
    saveattribute(row){
      var fond = 0
      for(var k in this.temp.atributes_through)
        if(this.temp.atributes_through[k].id == row.id){}
        else if(this.temp.atributes_through[k].name == row.name)
          fond=1
      if(fond){
        this.$notify({
              title: 'Error',
              message: 'Attribute name "'+row.name+'" already exist',
              type: 'warning',
              duration: 2000
            })
        return 0
      } 
      this.listLoading = true 
      this.atrLoading = true
      postJson('admin/producttype/atribute/update',{token:getToken(), ...row},null).then(res=>{
        this.atrLoading = false
        this.getProductType()
      })
    },
    addattributes(){
      this.temp.atributes_through.push({name:'', description:'', enable:1})
      this.atrLoading = true;this.atrLoading = false
    },
    seteditenable(row){
      for(var k in this.temp.atributes_through)
        if(this.temp.atributes_through[k].id == row.id)
        this.temp.atributes_through[k].enable = 1

      this.atrLoading = true;this.atrLoading = false
    },
    reseteditenable(row){
      for(var k in this.temp.atributes_through)
        if(this.temp.atributes_through[k].id == row.id)
        this.temp.atributes_through[k].enable = 0
      console.log( this.temp.atributes_through, row)  
      this.atrLoading = true;this.atrLoading = false
    },
    showattributesname(ar){
      var str = ""
      var i = 0
      for(var k in ar){        
        if(i)
          str = str + ', '
        str = str + ar[k].name        
        i=1;
      }
      return str
    },
    getparents(shop_type){
      this.shop_type_selected=false
      shop_type = this.shoptypeidtoname(shop_type,this.shoptypes)
      postJson("product-type/"+shop_type, {},null).then(response=>{
        this.parents = response.data.data
        this.shop_type_selected=true
        setTimeout(() => {
          //this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getshoptypes(){
      //this.listlodaing = true
      postJson("superadmin/shoptype/veiw", {},null).then(response=>{
        this.shoptypes = response.data.shoptype
        setTimeout(() => {
          //this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getProductType(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.loading = false
      getProductType(page).then(response => {
        console.log(response.data.data)
        this.list = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    shoptypeidtoname(id,ar){
      for(var k in ar){
        if(id == ar[k].id){return ar[k].shop_type}
      }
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
        attributes:[],
        shop_type:null,
        type:null,
        parent_id:0,
        atributes_through:[]
      }
      this.shop_type_selected=false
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
          var data = {...this.temp}
          data.atributes=[]
          for(var k in data.atributes_through){
            if(data.atributes_through[k].name == ""){              
            }
            else{
              data.atributes.push({...data.atributes_through[k]})
            }
          }
          data.atributes_through=null
          console.log({...data})
          
          for(k in this.shoptypes){
            if(this.shoptypes[k].id== data.shop_type){
              data.shop_type=this.shoptypes[k].shop_type
              data.shop_type_id=this.shoptypes[k].id
            }
          }
          console.log(data)
          //return
          createProductType(data).then(() => {
            this.getProductType()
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
      this.shop_type_selected = false
      this.temp = Object.assign({}, row) // copy obj
      this.getparents(this.temp.shop_type_id)
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          // var data = '{"name":"' +this.temp.name+'","description":"' +this.temp.description+'"}'
          var data = {...this.temp}
          data.atributes=[]
          for(var k in data.atributes_through){
            if(data.atributes_through[k].id || data.atributes_through[k].name == ""){              
            }
            else{
              data.atributes.push({...data.atributes_through[k]})
            }
          }
          data.atributes_through=null
          if(data.parent == null){data.previous_parent_id = 0}
          else{data.previous_parent_id = data.parent.id}
          updateProductType(data,this.temp.id).then(() => {
            this.getProductType()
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
        title: 'Saved',
        message: 'Successfully Saved',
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
