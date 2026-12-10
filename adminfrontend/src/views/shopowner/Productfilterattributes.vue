<template>
  <div class="app-container">
<!--    <el-row :gutter="40" class="panel-group">-->
<!--      <el-col :xs="12" :sm="12" :lg="8" class="card-panel-col">-->
<!--        <div class="card-panel">-->
<!--          <div class="card-panel-icon-wrapper">-->
<!--            <img src="./../../assets/total_amount.png" alt="">-->
<!--          </div>-->
<!--          <div class="card-panel-description">-->
<!--            <div class="card-panel-text">Total Buying</div>-->
<!--            <count-to :start-val="0" :end-val="extra.total_buying_price" :duration="1600" class="card-panel-num"/>-->
<!--          </div>-->
<!--        </div>-->
<!--      </el-col>-->
<!--      <el-col :xs="12" :sm="12" :lg="8" class="card-panel-col">-->
<!--        <div class="card-panel">-->
<!--          <div class="card-panel-icon-wrapper ">-->
<!--            <img src="./../../assets/total_amount.png" alt="">-->
<!--          </div>-->
<!--          <div class="card-panel-description">-->
<!--            <div class="card-panel-text">Total Selling</div>-->
<!--            <count-to :start-val="0" :end-val="extra.total_selling_price" :duration="1200" class="card-panel-num"/>-->
<!--          </div>-->
<!--        </div>-->
<!--      </el-col>-->
<!--      <el-col :xs="12" :sm="12" :lg="8" class="card-panel-col">-->
<!--        <div class="card-panel">-->
<!--          <div class="card-panel-icon-wrapper">-->
<!--            <img src="./../../assets/total_amount.png" alt="">-->
<!--          </div>-->
<!--          <div class="card-panel-description">-->
<!--            <div class="card-panel-text"> MRP</div>-->
<!--            <count-to :start-val="0" :end-val="extra.total_mrp" :duration="3200" class="card-panel-num"/>-->
<!--          </div>-->
<!--        </div>-->
<!--      </el-col>-->
<!--    </el-row>-->
    <!-- <div class="filter-container" style="float: right;">   
      <el-input :placeholder="$t('Search here')" v-model="search" style="width: 200px;" class="filter-item" />
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="getArtibutes()">Search</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="ClearSearch()">Clear Search</el-button>
      <el-button v-if="whoami=='shopowner'" class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-plus" @click="handleCreate">Add Artibute</el-button>
    </div> -->
    <el-transfer
      v-if="editable"
      style="text-align: left; display: inline-block"
      class="wrapper-productfilterattributes"
      @change="handleChange"
      :filter-method="filterMethod"
      filter-placeholder="Search"
      filterable 
      :format="{
          noChecked: '${total}',
          hasChecked: '${checked}/${total}'
        }"
      :titles="['Attributes', 'Filter Attributes']"     
      v-model="value"
      :data="listattributes">
    </el-transfer>
    <el-table v-else
          :key="'lcd'"
          :data="listfilters"
          border
          fit
          highlight-current-row
          style="width: 100%;"
    class="wrapper-productfilterattributes"
    >
    <el-table-column :label="$t('Filter Attibute Name')" >
            <template slot-scope="scope2">
              {{scope2.row.name}}
            </template>
    </el-table-column>
    </el-table>
    <div v-if="editable" class="filter-container" style="float: right;">         
      <el-button class="wrapper-productfilterattributes"> <el-button :disabled = "!value_changed" class="filter-item" style="margin-left: 10px;" type="primary"  @click="saveData()">Save</el-button></el-button>
      <el-button v-if="value_changed" class="filter-item" style="margin-left: 10px;" type="primary"  @click="clearData()">Clear</el-button>      
    </div>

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
      value_changed:false,
      data_add:[],
      data_remove:[],      
      whoami:'admin',
      token: '_foradmin_',  
      search: '',
      page:1,
      value:[],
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
      editable:false,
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
      listattributes:[],
      listfilters:[],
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
    clearData(){
      this.value = []
      this.listattributes = []
      this.getArtibutes()
      this.value_changed = false
    },
    saveData(){
      this.handleChange()
      this.value_changed = false
      var data={pids:this.value, token:this.token}   
      postJson("shopowner/filters/addremove",data,'all').then(response => {
          this.getArtibutes()
        })
      this.value = []
      this.listattributes = []
    },
    handleChange(){
      var add=[]
      var remove = []      
      var fond = false
      for(var k in this.listfilters){
        fond = false
        for(var k2 in this.value)
          if(this.value[k2] == this.listfilters[k].product_attribute_id)
            fond=true
        if(!fond)
          remove.push(this.listfilters[k].product_attribute_id)    
      }

      for(var k2 in this.value){
        for(var k in this.listattributes)
          if(this.value[k2] == this.listattributes[k].product_attribute_id)
            if(this.listattributes[k].id == null)
              add.push(this.listattributes[k])   
      }
      this.data_add = add
      this.data_remove = remove
      //if(add.length || remove.length)
        this.value_changed = true
      //else
        //this.value_changed = false  
      console.log(this.value,'remove', remove.length, remove, 'add',add.length, add)
    },
    filterMethod(query, item) {
          return item.label.toLowerCase().indexOf(query.toLowerCase()) > -1;
        },
    dataarrange(){
      //this.listattributes,this.listfilters
      var a = []
      this.value = []
      for(var k in this.listfilters){
        a.push({id:this.listfilters[k].id, attribute_name:this.listfilters[k].attribute_name, attribute_id:this.listfilters[k].attribute_id, merchant_id:this.listfilters[k].merchant_id,
        label: this.listfilters[k].attribute_name,
            key: this.listfilters[k].attribute_id,
            initial: this.listfilters[k].attribute_name
        })
        this.value.push(this.listfilters[k].attribute_id)
      }  
      this.listfilters = {...a}  
      var fond = false

      for(var km in this.listattributes){
        fond = false
        for(var ka in this.listfilters)
          if(this.listfilters[ka].attribute_id == this.listattributes[km].id)
            fond = true
        if(!fond)
          a.push({id:null, attribute_name:this.listattributes[km].name, attribute_id:this.listattributes[km].id, merchant_id:this.listattributes[km].merchant.id,
          label: this.listattributes[km].name,
            key: this.listattributes[km].id,
            initial: this.listattributes[km].name
          })
      }
      this.listattributes = a
      //console.log(a,this.listfilters)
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
      // merchant_id = id of the merchant
    //attribute_id = 'all'
      var data={search:this.search,token:this.token, attribute_id : 'all'}
      this.listLoading = true
      //console.log('Quarrey inside this.getArtibutes',this.product_query)
      //postJson('shopowner/filters/show',data,page).then(response => {
        //this.listfilters = response.data.data
        postJson(this.urls.getArtibutes,data,'all').then(response => {
          this.listattributes = response.data.data         
          //console.log(this.listattributes,this.listfilters)
          this.listfilters =response.data.filter
          if(response.data.is_f_editable){this.editable = true}
          else{this.editable = false}
          this.dataarrange2()
          this.listLoading = false
          setTimeout(() => {
          }, 12.5 * 1000)
        })
     // })
    },
    dataarrange2(){
      var data = this.listattributes
      var value = this.listfilters
      for(var k in data){
        data[k].key= data[k].product_attribute_id
        data[k].label= data[k].name
      }
      this.value = []
      var i = 0
      for(k in value){
        value[k].key= value[k].id
        value[k].label= value[k].name
        for(var ki in data){
          if(data[ki].product_attribute_id == value[k].product_attribute_id){
            this.value.push(value[k].product_attribute_id)
          }
        }
        
      }
      this.listattributes = data
      this.listfilters = value
      console.log(this.listattributes, this.value, this.listfilters)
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
      this.resetTemp()
      //this.temp.merchant_id = this.merchant.id
      // console.log('add product')
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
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
.wrapper-productfilterattributes{
  padding: 25px 25px 25px 25px;
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);
}
.wrapper-productfilterattributes:hover{
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01,1.01,1.01);
}
</style>
