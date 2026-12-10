<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" clearable @clear="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
      <!-- <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-plus" @click="handleCreate">Add Shop</el-button> -->
<!--      <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button>-->
    </div>
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 150%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('table.id')" prop="UserProfileId" sortable="custom" align="center" width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column :label="$t('Name')" min-width="200px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('User Name')" min-width="200px">
        <template slot-scope="scope">
          <span>{{ scope.row.user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('email')" min-width="200px">
        <template slot-scope="scope">
          <span>{{ scope.row.email }}</span>
        </template>
      </el-table-column> -->
      <el-table-column :label="$t('Shop Name')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column :label="$t('Mobile')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.mobile }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('WhatsApp')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.whatsApp }}</span>
        </template>
      </el-table-column> -->
      <!-- <el-table-column :label="$t('Address')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.address }}</span>
        </template>
      </el-table-column> -->
      <el-table-column :label="$t('Shop Address')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_address }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Shopping Mall Name')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.shopping_mall.name }}</span>
          <span v-for="level in scope.row.shopping_mall.levels">{{ level.id === scope.row.shopping_mall_level_id ? level.name:'' }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Shopping Mall Name')" min-width="250px">
        <template slot-scope="scope">
          <span v-for = "sets in getmerchantsettings(scope.row)">
            <el-tag :type="sets.is_attribute_editable?'success':'danger'">Attributes {{sets.is_attribute_editable?'Editable':'Fixed'}}</el-tag>
            <el-tag :type="sets.is_category_editable?'success':'danger'">Category {{sets.is_category_editable?'Editable':'Fixed'}}</el-tag>
            <el-tag :type="sets.is_filter_attribute_editable?'success':'danger'">Filter Attributes {{sets.is_filter_attribute_editable?'Editable':'Fixed'}}</el-tag>
            <el-tag :type="sets.is_user_role_editable?'success':'danger'">User Role {{sets.is_user_role_editable?'Editable':'Fixed'}}</el-tag>
          </span>          
        </template>
      </el-table-column>
      <!-- <el-table-column :label="$t('Shopping Mall Level')" min-width="250px">
        <template slot-scope="scope">
          <span v-for="level in scope.row.shopping_mall.levels">{{ level.id === scope.row.shopping_mall_level_id ? level.name:'' }}</span>
        </template>
      </el-table-column> -->
      <!-- <el-table-column :label="$t('Status')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.isActive == 1">Active</span>
          <span v-else>DeActive</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Logo')" min-width="250px">
        <template slot-scope="scope">
          <img :src="scope.row.shop_logo" alt="logo" height="70" width="200">
        </template>
      </el-table-column>
      <el-table-column :label="$t('Thumbnail')" min-width="250px">
        <template slot-scope="scope">
          <img :src="scope.row.thumbnail" alt="thumbnail" height="70" width="200">
        </template>
      </el-table-column> -->
      <el-table-column :label="$t('table.actions')" align="center" width="180px" class-name="small-padding fixed-width">
        <template slot-scope="scope">
            <el-button type="primary" @click="handleEdit(scope.row)">Change Settings<i class="el-icon-arrow-down el-icon--right"/></el-button> 
        </template>
      </el-table-column>
    </el-table>
    <pagination style="float:right;margin-top: 15px;" :data="list" @pagination-change-page="getMerchants"></pagination>
    <!-- <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible" style='min-width:500px;width:auto;'>
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="min-width: 500px; margin-left:50px;">
       <div v-if="dialogselectshoptype">
        <el-form-item :label="$t('Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Name"/>
        </el-form-item>
        <el-form-item :label="$t('User Name')" prop="user_name">
          <el-input v-model="temp.user_name" placeholder="User Name"/>
        </el-form-item>
        <el-form-item v-if="dialogStatus=='create'" :label="$t('Password')" prop="password">
          <el-input v-model="temp.password" placeholder="Password"/>
        </el-form-item>
        <el-form-item v-if="dialogStatus!='create'" :label="$t('Password')">
          <el-input v-model="temp.password" type="password" placeholder="Password"/>
        </el-form-item>
         <el-form-item :label="$t('Lat')" prop="lat">
          <el-input v-model="temp.lat" placeholder="Lat"/>
        </el-form-item>
        <el-form-item :label="$t('Long')" prop="long">
          <el-input v-model="temp.long" placeholder="long"/>
        </el-form-item>
        <el-form-item :label="$t('Email')" prop="email">
          <el-input v-model="temp.email" placeholder="Email"/>
        </el-form-item>
        <el-form-item :label="$t('WhatsApp')" prop="whatsApp">
          <el-input v-model="temp.whatsApp" placeholder="WhatsApp"/>
        </el-form-item>
        <el-form-item :label="$t('Mobile')" prop="mobile">
          <el-input v-model="temp.mobile" placeholder="Mobile"/>
        </el-form-item>
        <el-form-item :label="$t('Address')" prop="address">
          <el-input v-model="temp.address" type="textarea" placeholder="Address"/>
        </el-form-item>
        <el-form-item :label="$t('Shop Name')" prop="shop_name">
          <el-input v-model="temp.shop_name" type="textarea" placeholder="Shop Name"/>
        </el-form-item>
        <el-form-item :label="$t('Shop Address')" prop="Shop Address">
          <el-input v-model="temp.shop_address" type="textarea" placeholder="Shop Address"/>
        </el-form-item>
        <el-form-item :label="$t('Shopping Mall Name')" prop="shopping_mall_name">
          <el-select v-model="temp.shopping_mall_id" clearable placeholder="Select" @change="fillShoppingMallLevels(temp.shopping_mall_id)" @clear="clearLevels">
            <el-option
              v-for="item in shoppingMall"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Shopping Mall Levels')" prop="level">
          <el-select v-model="temp.shopping_mall_level_id" clearable placeholder="Select">
            <el-option
              v-for="item in levels"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Logo')" prop="logo">
          <el-upload
            :auto-upload="false"
            class="upload-demo"
            ref="upload"
            action="https://jsonplaceholder.typicode.com/posts/"
            :show-file-list="true"
            :on-change="handleCreateFileForLogo"
            :on-success="handleCreateFileForLogo"
          >
            <el-button type="primary" size="mini" style="width: 120px;">Click to Upload <i class="el-icon-upload el-icon-right"></i></el-button>
          </el-upload>
        </el-form-item>
        <el-form-item :label="$t('Thumbnail')" prop="thumbnail">
          <el-upload
            :auto-upload="false"
            class="upload-demo"
            ref="upload"
            action="https://jsonplaceholder.typicode.com/posts/"
            :show-file-list="true"
            :on-change="handleCreateFileForThumbnail"
            :on-success="handleCreateFileForThumbnail"
          >
            <el-button type="primary" size="mini" style="width: 120px;">Click to Upload <i class="el-icon-upload el-icon-right"></i></el-button>
          </el-upload>
        </el-form-item>
       </div>
       <div v-else>
         <el-form-item :label="$t('Shop Type')" prop="shop_type">
          <el-select v-model="temp.shop_type" clearable placeholder="Select Type Of Shop">
              <el-option
                v-for="item in default_shop_type"
                :key="item.id"
                :label="item.shop_type"
                :value="item.id">
              </el-option>
            </el-select>        
          </el-form-item>
          <el-form-item :label="$t('Attribute Editted By')" prop="shop_type">
            <el-switch
              style="display: block"
              v-model="temp.is_attribute_editable"
              active-color="#13ce66"
              inactive-color="#ff4949"
              active-text="Shop OWner"
              inactive-text="Admin Only">
            </el-switch>
          </el-form-item>
          <el-form-item :label="$t('Filter-attribute Editted By')" prop="shop_type">
            <el-switch
              style="display: block"
              v-model="temp.is_filter_attribute_editable"
              active-color="#13ce66"
              inactive-color="#ff4949"
              active-text="Shop OWner"
              inactive-text="Admin Only">
            </el-switch>
          </el-form-item>
          <el-form-item :label="$t('Category Editted By')" prop="shop_type">
            <el-switch
              style="display: block"
              v-model="temp.is_category_editable"
              active-color="#13ce66"
              inactive-color="#ff4949"
              active-text="Shop OWner"
              inactive-text="Admin Only">
            </el-switch>
          </el-form-item>
        </div>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button v-if="dialogselectshoptype" type="primary" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
        <el-button v-else type="primary" @click="nextaftershoptype">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog> -->
    <el-dialog title="Edit Shop Type Settings" :visible.sync="dialogFormVisible" style='min-width:500px;width:auto;'>
      <h3>{{temp.shop_name}}</h3>
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="min-width: 500px; margin-left:50px;">
          <el-form-item :label="$t('Attribute Editted By')" prop="shop_type">
            <el-switch
              style="display: block"
              v-model="temp.is_attribute_editable"
              active-color="#13ce66"
              inactive-color="#ff4949"
              active-text="Shop OWner"
              inactive-text="Admin Only">
            </el-switch>
          </el-form-item>
          <el-form-item :label="$t('Filter-attribute Editted By')" prop="shop_type">
            <el-switch
              style="display: block"
              v-model="temp.is_filter_attribute_editable"
              active-color="#13ce66"
              inactive-color="#ff4949"
              active-text="Shop OWner"
              inactive-text="Admin Only">
            </el-switch>
          </el-form-item>
          <el-form-item :label="$t('Category Editted By')" prop="shop_type">
            <el-switch
              style="display: block"
              v-model="temp.is_category_editable"
              active-color="#13ce66"
              inactive-color="#ff4949"
              active-text="Shop OWner"
              inactive-text="Admin Only">
            </el-switch>
          </el-form-item>
          <el-form-item :label="$t('User Role Editted By')" prop="shop_type">
            <el-switch
              style="display: block"
              v-model="temp.is_user_role_editable"
              active-color="#13ce66"
              inactive-color="#ff4949"
              active-text="Shop OWner"
              inactive-text="Admin Only">
            </el-switch>
          </el-form-item>
        </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button  type="primary" @click="">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog> 

  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { getMallItemss, getMerchants, createMerchant, updateMerchant, deleteMerchant, getShoppingMall } from '@/api/merchant'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import { postJson } from '@/api/general'

export default {
  name: 'UnitOfMeasure',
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
      search:'',
      list:{
        data:[]
      },
      mall_type:'all',
      tableKey: 0,
      //list: null,
      shoppingMall: null,
      levels: null,
      roles: null,
      total: 0,
      files: {
        logo: null,
        thumbnail: null
      },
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
      temp: {
        currentRoles: [],
        list: [
        ]
      },
      default_shop_type:[],
      currentRoles: [],
      dialogFormVisible: false,
      dialogselectshoptype:false,
      dialogStatus: '',
      textMap: {
        update: 'Edit Merchant',
        create: 'Create Merchant'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'change' }],
        email: [{ required: true, message: 'email is required', trigger: 'change' }],
        user_name: [{ required: true, message: 'user name is required', trigger: 'change' }],
        password: [{ required: true, message: 'password is required', trigger: 'change' }],
        // shopping_mall_name: [{ required: true, message: 'name is required', trigger: 'change' }],
        // levels: [{ required: true, message: 'level is required', trigger: 'change' }]
      },
      downloadLoading: false
    }
  },
  computed: {
    ...mapGetters([
      'name',
      'userInfo'
    ])
  },
  created() {
    this.mall_type = 'mall'
    this.getdefaultshoptype()
    this.getMerchants()
    this.getShoppingMall()
  },
  methods: {
    handleEdit(row){
      this.temp = this.getmerchantsettings(row)
      this.temp.merchant_id = row.id
      this.temp.shop_name = row.shop_name
      this.dialogFormVisible = true
    },
    getmerchantsettings(row){
      var x={}
      if(!row.merchant_type || row.merchant_type == null){
        x={}
      }
      else{x={...row.merchant_type}}
      var y =[]
      y.push(x)
      return y
    },
    nextaftershoptype(){
      if(this.temp.shop_type)
        this.dialogselectshoptype=true
      else
      this.$notify({
            title: 'Error',
            message: 'Please select a Shop type',
            type: 'danger',
            duration: 2000
          })
    },
    getdefaultshoptype() {
      postJson('superadmin/shoptype/veiw', null,0 ).then(response => {
        console.log("Shop Types=", response.data)
        this.default_shop_type = response.data.shoptype
      })
    },
    arraylength(levels){
      var rtn = false
      if(levels)
        if(levels.length)
          rtn=true
      console.log('array test:',levels,rtn)    
      return rtn;    
    },
    handleCreateFileForLogo(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.logo = file.raw
      console.log('fileeeeeeeeeeeees logo',this.files.logo)
    },
    handleCreateFileForThumbnail(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.thumbnail = file.raw
      console.log('fileeeeeeeeeeeees thunbnail',this.files.thumbnail)
    },
    fillShoppingMallLevels(row) {
      // console.log('rowwwwwww',row)
      this.levels = null
      // this.temp.level = null
      const shoppingMall = this.shoppingMall.find(element => element.id === row)
      // console.log('shoppingMall',shoppingMall)
      this.levels = shoppingMall.levels
      this.temp.shopping_mall_name = shoppingMall.shopping_mall_name
    },
    clearLevels() {
      this.levels = null
    },
    getShoppingMall() {
      this.loading = false
      getShoppingMall(this.mall_type).then(response => {
        this.shoppingMall = response.data.data
        // console.log('sdfsdfsdfsdfd')
        // console.log(this.company)
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getMerchants(page) {
      if(page>0){}
      else{page=1}
      var qr = page
      if(this.search.length > 0)
       qr = qr + '&search='+this.search
      this.loading = false
      getMallItemss('shop',qr,this.mall_type).then(response => {
        // console.log(response.data.Items)
        this.list = response.data.data
        console.log('Log================ list=', this.list);
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    pushCurrentRole() {
      this.temp.currentRoles = this.currentRoles
    },
    handleFilter() {
      this.listQuery.page = 1
      if(this.listQuery.title.length > 0){
        this.search = this.listQuery.title
      }
      else{this.search = ''}
      //this.getCustomerType()
      this.getMerchants(1)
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
        is_attribute_editable:true,
        is_category_editable:true,
        is_filter_attribute_editable:true
      }
    },
    handleCreate() {
      this.levels = null
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogselectshoptype=false
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createData() {
      const formData = new FormData()
      
      formData.append('logo', this.files.logo)
      formData.append('thumbnail', this.files.thumbnail)
      formData.append('name', this.temp.name)
      formData.append('user_name', this.temp.user_name)
      formData.append('lat', this.temp.lat)
      formData.append('long', this.temp.long)
      formData.append('email', this.temp.email)
      formData.append('address', this.temp.address)
      formData.append('mobile', this.temp.mobile)
      formData.append('password', this.temp.password)
      formData.append('shop_name', this.temp.shop_name)
      formData.append('shop_address', this.temp.shop_address)
      formData.append('shopping_mall_name', this.temp.shopping_mall_name)
      formData.append('whatsApp', this.temp.whatsApp)
      formData.append('type', 'shop')
      formData.append('mall_type', this.mall_type)
      formData.append('shopping_mall_level_id', this.temp.shopping_mall_level_id)
      formData.append('shopping_mall_id', this.temp.shopping_mall_id)
      formData.append('shoptypeforattribute', this.temp.shop_type)

      formData.append('shop_type_id', this.temp.shop_type)
      formData.append('is_attribute_editable', this.temp.is_attribute_editable?1:0)
      formData.append('is_category_editable', this.temp.is_category_editable?1:0)
      formData.append('is_filter_attribute_editable', this.temp.is_filter_attribute_editable?1:0)

      this.listLoading = true
      console.log('data',formData, this.temp)
      //return
      createMerchant(formData).then(response => {
        this.getMerchants()
        setTimeout(() => {
          this.dialogFormVisible = false
          this.$notify({
            title: 'Success',
            message: 'Successfully Added',
            type: 'success',
            duration: 2000
          })
          this.listLoading = false
          // window.location.reload()
        }, 1.5 * 1000)
      })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const formData = new FormData()
          formData.append('logo', this.files.logo)
          formData.append('thumbnail', this.files.thumbnail)
          formData.append('name', this.temp.name)
          formData.append('user_name', this.temp.user_name)
            formData.append('lat', this.temp.lat)
      formData.append('long', this.temp.long)
          formData.append('email', this.temp.email)
          formData.append('address', this.temp.address)
          formData.append('mobile', this.temp.mobile)
          formData.append('password', this.temp.password)
          formData.append('shop_name', this.temp.shop_name)
          formData.append('shop_address', this.temp.shop_address)
          formData.append('shopping_mall_name', this.temp.shopping_mall_name)
          formData.append('shopping_mall_id', this.temp.shopping_mall_id)
          formData.append('type', this.temp.type)
          formData.append('mall_type', this.mall_type)
          formData.append('whatsApp', this.temp.whatsApp)
          formData.append('level', this.temp.shopping_mall_level_id)
          formData.append('shopping_mall_level_id', this.temp.shopping_mall_level_id)
          updateMerchant(formData, this.temp.id).then(() => {
            this.getMerchants()
            this.resetFilte()
            this.resetTemp()
            this.dialogFormVisible = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Updated',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleUpdate(row) {
      console.log('rowwwwww',row)
      // this.temp.shopping_mall_name = row
      this.temp = Object.assign({}, row) // copy obj
      this.temp.shopping_mall_name = row.shopping_mall_id
      // this.temp.level = row.shopping_mall_level_id
      this.levels = null
      this.fillShoppingMallLevels(this.temp.shopping_mall_id)
      console.log('rowwwwww',this.temp)
      this.dialogStatus = 'update'
      this.dialogselectshoptype=true
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleDelete(row) {
      deleteMerchant(row.id).then(() => {
        this.getMerchants()
        this.$notify({
          title: 'Delete',
          message: 'Successfully Deleted',
          type: 'success',
          duration: 2000
        })
      })
    },
    resetFilte() {
      this.files = {
      }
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
