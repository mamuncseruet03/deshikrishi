<template>
  <div class="app-container">
    <div class="filter-container" style="float: right;">
      <el-button class="wrapper-productattributes"><el-input :placeholder="$t('Search here')" v-model="search" style="width: 200px;" class="filter-item" /></el-button>
      <el-button class="wrapper-productattributes"><el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="getArtibutes()">Search</el-button></el-button>
      <el-button class="wrapper-productattributes"><el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="ClearSearch()">Clear Search</el-button></el-button>
      <el-button class="wrapper-productattributes"><el-button v-if="whoami=='shopowner'" class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-plus" @click="handleCreate">Add Artibute</el-button></el-button>
    </div>

    <el-table
    class="wrapper-productattributes"
          v-loading="listLoading"
          :key="'lcd'"
          :data="list.data"
          border
          fit
          highlight-current-row
          style="width: 100%;">
          <el-table-column :label="$t('Attibute Name')" >
            <template slot-scope="scope2">
              <el-input :disabled="!is_editable" v-model="scope2.row.name" placeholder="Attribute Name"/>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Attribute Values')" >
            <template v-if="tagenable" slot-scope="scope2">
              <el-tag
              v-for="tag in scope2.row.values"
              :key="tag.name"
              class="mx-1"
              :closable="is_editable"
              :disable-transitions="false"
              @close="handleClose(scope2.row, tag)"
            >
              {{ tag.value }}
            </el-tag>
            <el-input
              v-if="scope2.row.inputVisible"
              v-model="scope2.row.inputValue"
              class="ml-1 w-20"
              size="small"
              @keyup="handleInputConfirm(scope2.row)"
              @blur="handleInputConfirm(scope2.row)"
            />
            <el-button v-else-if="is_editable" class="button-new-tag ml-1" size="small" @click="showInput(scope2.row, list.data.indexOf(scope2.row))">
              + New Attribute Value
            </el-button>
            </template>
          </el-table-column>
      </el-table>
      <el-button style=" margin-top: 8px;" class="wrapper-productattributes-save"><el-button  :disabled="working" @click="attributesave()" type="success"  >Save</el-button></el-button>
    <!-- <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column v-if="whoami=='admin'"  :label="$t('Merchant Name')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.merchant.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Attribute Name')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column v-if="!searchmerchant" :label="$t('Attribute Values')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ showvalues(scope.row.values) }}</span>
        </template>
      </el-table-column>
      
      <el-table-column v-if="whoami=='shopowner'" :label="$t('table.actions')" align="center" width="180px" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button v-if="whoami=='shopowner'" type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <el-button v-if="whoami=='shopowner'" type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>
        </template>
      </el-table-column>
    </el-table> -->

    <pagination :data="list" style="float:right;margin-top: 15px;" @pagination-change-page="getArtibutes"/>

    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="180px" style="width: 400px; margin-left:50px;">
        <!--{{temp}}-->
        <!--{{temp.unit_of_measure_id}}-->
        <el-form-item :label="$t('table.id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>
        <el-form-item :label="$t('Merchant')" prop="merchant_id" hidden>
          <el-input v-model="temp.merchant_id"/>
        </el-form-item>
        <el-form-item :label="$t('Attribute Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Product Name"/>
        </el-form-item>
        <el-form-item :label="$t('Values')" prop="value">
          <el-input v-model="temp.values" placeholder="Barcode"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>
import { getProductCategories, getMerchants, getAllMerchant } from '@/api/sales'
import { getShopProduct, getProduct, createProduct, updateProduct, deleteProduct } from '@/api/inventory'
import {postJson} from '@/api/general'
import waves from '@/directive/waves' // Waves directive
import CountTo from 'vue-count-to'
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import {getToken} from '@/utils/auth'

export default {
  name: 'Product',
  components: { CountTo, pagination },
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
      whoami:'admin',
      token: '_foradmin_',  
      search: '',
      page:1,
      is_editable:false,
      tagenable:true,
      working:false,
      urls:{
        getArtibutes:'getartibutes',
        createAttribute:'newAttribute',
        updateAttribute:'updateAttribute',
        deleteAttribute:'deleteAttribute'
      },
      createError:0,
      tableKey: 0,
      extra: {
        total_buying_price: 0,
        total_selling_price: 0,
        total_mrp: 0
      },
      salesInvoiceConfigList: null,
      purchaseConfigList: null,
      categories: [],
      filteredCategories: [],
      shops:[],
      merchants: [],
      searchmerchant:null,
      merchanttofilter:[],
      selectedcatagory:null,
      files: {
        file: null,
        file1: null,
        file2: null,
        file3: null,
        file4: null,
        file5: null,
        files: []
      },
      image: [],
      fileList: [],
      list: {},
      total: 0,
      listLoading: true,
      listQuery: {
        page: 1,
        limit: 10,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: '+ProductId'
      },
      importanceOptions: [1, 2, 3],
      sortOptions: [{ label: 'ID Ascending', key: '+ProductId' }, { label: 'ID Descending', key: '-ProductId' }],
      statusOptions: ['published', 'draft', 'deleted'],
      showReviewer: false,
      temp: {
        category_id: null,
        details: [{}]
      },
      
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit Product',
        create: 'Create Product'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        // barcode: [{ required: true, message: 'Barcode is required', trigger: 'blur' }],
        value: [{ required: true, message: 'Value is required', trigger: 'blur' }],
      },
      product_query:{        
        search: '',
      },
      merchant:{
        id:null,
        name:null,
      },
      catagories:[

      ],
      downloadLoading: false
    }
  },
  computed: {
    // filterProducts: function() {
    //   return this.list.product.filter((item) => {
    //     return item.name.toLowerCase().match(this.search.toLowerCase())
    //   })
    // }
  },
  created() {
    this.whoisthis()
    this.getArtibutes(1)
    
  },
  mounted: function() {
  },
  methods: {
    showInput(row,i){
      console.log(row,i)
      row.inputVisible = true
      this.tagenable=false;this.tagenable=true

      // var ref = 'InputRef'+i
      // this.$refs[ref].focus()
      // this.$nextTick(() => {
      //   this.$refs[ref].$el.focus()
      // })
    },
    handleClose (row,tag){
      //dynamicTags.value.splice(dynamicTags.value.indexOf(tag), 1)
      row.values.splice(row.values.indexOf(tag), 1)
      this.listLoading = true;this.listLoading = false
    },
    showvalues(values){
      var str=''
      var i=0
      for(var k in values){
        if(i){str=str+', '}
        str =str + values[k].value
        i=1;
      }
      return str
    },
    handleInputConfirm(row){
      if (row.inputValue) {        
        row.values.push({value:row.inputValue})
      }
      row.inputVisible = false
      row.inputValue = ''
    },
    whoisthis(){
      var roles = this.$store.getters.roles
      for(var k in roles)
        if(roles[k]=='shopowner')
          this.whoami='shopowner'
      if(this.whoami=='shopowner')    
        this.token=getToken()
    },
    getArtibutes(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.page=page
      //this.product_query.page = page
      //this.product_query.search=this.search
      var data={search:this.search,token:this.token}
      this.listLoading = true
      console.log('Quarrey inside this.getArtibutes',this.product_query)
      postJson(this.urls.getArtibutes,data,page).then(response => {
        this.list = response.data.data
        if(response.data.is_editable){this.is_editable=true}
        else{this.is_editable = false}
        // this.extra = response.data.extra
        this.listLoading = false
        setTimeout(() => {
        }, 12.5 * 1000)
      })
    },
    attributesave(){
      var data = this.list.data
      var datainsert=[]
      var dataupdate=[]
      var valueupdate=[]
      var valueinsert=[]
      var valueids=[]
      var datas = []
      for(var k in data){
        if(data[k].id){
          dataupdate.push({...data[k]})
          //datas.push(data[k].id)
          // for(var j in data[k].values){
          //   if(data[k].values[j].id){
          //     valueids.push(data[k].values[j].id)
          //     valueupdate.push({...data[k].values[j]})
          //   }
          //   else
          //     valueinsert.push({...data[k].values[j]})
          // }
        }
        else{
          datainsert.push({name:data[k].name, values:data[k].values})
        }
      }
      var defaultattribute = {
        update:dataupdate,
        insert:datainsert,
        token:this.token
      }
      this.working = true
      console.log(defaultattribute)
      //return
      postJson('set/merchant/product/attributes', defaultattribute, 'all').then(res=>{        
        this.getArtibutes(this.page)
        // this.shop_type_temp.defaultproductattributes = [...res.data.data.defaultproductattributes]
        this.working = false
        // this.dpage++
      })
      
    },
    ClearSearch() {
      this.search = ''
      this.getArtibutes(1)
    },
    createData() {
      console.log('temp=',this.temp)
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data={...this.temp}
          data.merchant = ''
          data.token = this.token
          if(!data.value){data.value = 'x'}
          postJson(this.urls.createAttribute,data).then(response => {
            if(response.data.code==2001){
              this.getArtibutes()
              this.dialogFormVisible = false
            }
            else{
              this.createError=1;
            }
            this.$notify({
              title: response.data.title,
              message: response.data.message,
              type: response.data.type,
              duration: 2000
            })
          })
        }
      })
    },
    resetTemp() {
      this.temp = {
      }
      this.createError=0;
    },
    handleCreate() {
      // this.resetTemp()
      // //this.temp.merchant_id = this.merchant.id
      // // console.log('add product')
      // this.dialogStatus = 'create'
      // this.dialogFormVisible = true
      // this.$nextTick(() => {
      //   this.$refs['dataForm'].clearValidate()
      // })
      this.list.data.push({name:'', values:[]})
      this.listLoading = true;this.listLoading = false
    },
    handleUpdate(row) {
      console.log('product lsdfdf',row)
      this.temp = Object.assign({}, row) // copy obj
      console.log('update data',this.temp)      
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data={...this.temp}
          data.token = this.token
          postJson(this.urls.updateAttribute,data).then(response => {
            if(response.data.code==2001){
              this.getArtibutes()
              this.dialogFormVisible = false
            }
            else{
              this.createError=1;
            }
            this.$notify({
              title: response.data.title,
              message: response.data.message,
              type: response.data.type,
              duration: 2000
            })
          })          
        }
      })
    },
    handleDelete(row){
      this.$confirm('This will permanently delete the Attribute. Continue?', 'Warning', {
          confirmButtonText: 'DELETE',
          cancelButtonText: 'Cancel',
          type: 'warning'
        }).then(() => {
          this.confirmDelete(row)
        }).catch(() => {
          this.$message({
            type: 'info',
            message: 'Delete canceled'
          });          
        });      
    },
    confirmDelete(row) {       
       var data={}
          data.id=row.id
          data.token = this.token
          postJson(this.urls.deleteAttribute,data).then(response => {
            if(response.data.code==2001){
              this.getArtibutes()
              this.dialogFormVisible = false
            }
            else{
              this.createError=1;
            }
            this.$notify({
              title: response.data.title,
              message: response.data.message,
              type: response.data.type,
              duration: 2000
            })
          })  
    },
  }
}
</script>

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
<style scoped>
.wrapper-productattributes{
    padding: 25px 25px 15px 15px;
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);
}
.wrapper-productattributes:hover{
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01,1.01,1.01);
}

.wrapper-productattributes-save{
  padding: 25px 25px 25px 25px;
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);
}
.wrapper-productattributes-save:hover{
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01,1.01,1.01);
}
</style>
