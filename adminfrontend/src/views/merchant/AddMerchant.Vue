<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" clearable @clear="handleFilter"/>
      <el-button v-waves class="filter-item background_color_button" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
      <el-button class="filter-item background_color_button" style="margin-left: 10px;" icon="el-icon-plus" @click.prevent="handleCreate">{{ $t('AdminUserSection.AddUser') }}</el-button>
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
      <el-table-column :label="$t('AdminUserSection.ID')" prop="UserProfileId" sortable="custom" align="center" width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>

      <el-table-column :label="$t('AdminUserSection.Logo')" min-width="150px">
        <template slot-scope="scope">
          <img :src="scope.row.shop_logo" alt="logo" height="70" width="200">
        </template>
      </el-table-column>

      <el-table-column :label="$t('AdminUserSection.Name')" min-width="200px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column :label="$t('User Name')" min-width="200px">
        <template slot-scope="scope">
          <span>{{ scope.row.user_name }}</span>
        </template>
      </el-table-column> -->

      <el-table-column :label="$t('AdminUserSection.email')" min-width="200px">
        <template slot-scope="scope">
          <span>{{ scope.row.email }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('AdminUserSection.ShopName')" min-width="180px">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('AdminUserSection.Mobile')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.mobile }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column :label="$t('WhatsApp')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.whatsApp }}</span>
        </template>
      </el-table-column> -->

      <!-- <el-table-column :label="$t('Address')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.address }}</span>
        </template>
      </el-table-column> -->

      <!-- <el-table-column :label="$t('Shop Address')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_address }}</span>
        </template>
      </el-table-column> -->

      <!-- <el-table-column :label="$t('Shopping Mall Name')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.shopping_mall.name }}</span>
        </template>
      </el-table-column> -->

      <!-- <el-table-column :label="$t('Shopping Mall Level')" min-width="250px">
        <template slot-scope="scope">
          <span v-for="level in scope.row.shopping_mall.levels">{{ level.id === scope.row.shopping_mall_level_id ? level.name:'' }}</span>
        </template>
      </el-table-column> -->

      <el-table-column :label="$t('AdminUserSection.Status')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.isActive == 1">Active</span>
          <span v-else>DeActive</span>
        </template>
      </el-table-column>

      <!-- <el-table-column :label="$t('Logo')" min-width="250px">
        <template slot-scope="scope">
          <img :src="scope.row.shop_logo" alt="logo" height="70" width="200">
        </template>
      </el-table-column> -->

      <!-- <el-table-column :label="$t('Thumbnail')" min-width="250px">
        <template slot-scope="scope">
          <img :src="scope.row.thumbnail" alt="thumbnail" height="70" width="200">
        </template>
      </el-table-column> -->

      <el-table-column :label="$t('table.actions')" align="center" width="260px" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <!-- <el-button class="background_color_button" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button> -->
          <!-- handleUpdateData -->
          <el-button class="background_color_button" size="mini" @click.prevent="handleEdite(scope.row)">{{ $t('table.edit') }}</el-button>
          
          <el-button class="background_color_button" @click="handleActiveInactive(scope.row)" size="mini" v-if="scope.row.isActive == 0">Active</el-button>
          <el-button class="background_color_button" @click="handleActiveInactive(scope.row)" size="mini" v-if="scope.row.isActive == 1">Inactive</el-button>
          
          <el-button type="danger" size="mini" @click="warningDeleteDialogVisible(scope.row)">{{ $t('table.delete') }}</el-button>

          <!-- <el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button> -->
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



    <!-- Add merchant dialog -->
  <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible" :fullscreen="true" width="40%" :close-on-click-modal="false">
    <span>
    <merchantRegister v-if="merchantRegisterView" :user ="user" :dialogStatus="dialogStatus" :editCorporationForm ="editCorporationForm" :dialogFormVisible="dialogFormVisible" @dialogVisibleFalse="dialogVisibleFalse($event)" @getMerchantsAfterEdit="getMerchantsAfterEdit($event)" :bus="bus" ref="form"  @clicked="onClickChild"/>
  </span>
  </el-dialog>

  <el-dialog v-if="device !== 'mobile'"
    :title="$t('inventoryUnitOfMeasure.Warning_title')"
    :visible.sync="warningDeleteDialog"
    width="40%"
    center>
    <h3>{{ $t('inventoryUnitOfMeasure.Warning_Areyousure') }}</h3>
    <span>{{ $t('inventoryUnitOfMeasure.Warning_p_massage') }}</span>
    <span slot="footer" class="dialog-footer">
      <el-button class="el-button-is-plain" @click="warningDeleteDialog = false">{{ $t('inventoryUnitOfMeasure.Warning_Cancel') }}</el-button>
      <el-button type="danger" @click="handleDelete(deleteRowData)">{{ $t('inventoryUnitOfMeasure.Warning_Yesdeleteit') }}</el-button>
    </span>
  </el-dialog>

  <el-dialog v-if="device == 'mobile'"
    :title="$t('inventoryUnitOfMeasure.Warning_title')"
    :visible.sync="warningDeleteDialog"
    width="90%"
    center>
    <h3>{{ $t('inventoryUnitOfMeasure.Warning_Areyousure') }}</h3>
    <span>{{ $t('inventoryUnitOfMeasure.Warning_p_massage') }}</span>
    <span slot="footer" class="dialog-footer">
      <el-button class="el-button-is-plain" @click="warningDeleteDialog = false">{{ $t('inventoryUnitOfMeasure.Warning_Cancel') }}</el-button>
      <el-button type="danger" @click="handleDelete(deleteRowData)">{{ $t('inventoryUnitOfMeasure.Warning_Yesdeleteit') }}</el-button>
    </span>
  </el-dialog>




  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { getMallItemss, getMerchants, createMerchant, updateMerchant, deleteMerchant, getShoppingMall, getAutofill, createActiveInactive } from '@/api/merchant'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import { postJson } from '@/api/general'

import merchantRegister from '@/views/login/index'


// const merchantRegister = () =>({
//   component: import('@/views/login/index'),
//   delay: 500,
//   timeout: 3000,
  
// })

export default {
  name: 'UnitOfMeasure',
  components: { pagination, merchantRegister },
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
      warningDeleteDialog:false,
      deleteRowData:null,
      editCorporationForm:'',

      buttonStatus: false,
      buttonTextValue:'Active',
      user: '',
      merchantRegisterView: false,
      corporationForm:'',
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
        merchant_company_type:[],
        list: [
        ]
      },
      optionformapower: [
        { label: 'manOnly', value: 'management only' },
        { label: 'p2t5', value: '1~5 people' },
        { label: 'p6t10', value: '6~10 people' },
        { label: 'p11t20', value: '11~20 people' },
        { label: 'p21t50', value: '21~50 people' },
        { label: 'p51t100', value: '51~100 people' },
        { label: 'p101t300', value: '101~300 people' },
        { label: 'p301t500', value: '301~500 people' },
        { label: 'p501t1000', value: '501~1000 people' },
        { label: 'p1000p', value: '1001 or more' }
      ],

      default_shop_type:[],
      currentRoles: [],
      dialogFormVisible: false,
      dialogselectshoptype:false,
      dialogStatus: '',
      textMap: {
        update: 'Edit User',
        create: 'Create User'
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

  watch: {
    editCorporationForm(newVal,oldVal){
      this.editCorporationForm = newVal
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

    warningDeleteDialogVisible(row){
      console.log("warningDeleteDialogVisible id",row)
      if(row){
        this.warningDeleteDialog = true
        this.deleteRowData = row
      }
    },

    getButtonTextValue(row){
      this.buttonStatus =!this.buttonStatus 
      if(this.buttonStatus){
        this.buttonTextValue = 'Active'
      }else{
        this.buttonTextValue = 'Inactive'
      }
    },

    getCurrentUser: function () {
        
        this.user = 'register'
        console.log('this.user',this.user)
        if(this.user = 'register'){
          this.merchantRegisterView = true
        }
        
    },

    onClickChild (value) {
      

          console.log("child value",value) // someValue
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
      this.onClickChild()
      this.getCurrentUser()
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
      // merchantCrate
      setTimeout(()=>{this.$refs.form.merchantCrate()},1000)
      
    },

    handleEdite(row) {
      this.editCorporationForm = row
      this.levels = null
      this.dialogStatus = 'update'
      this.dialogselectshoptype=false
      this.getCurrentUser()
      this.dialogFormVisible = true
      
      setTimeout(()=>{this.$refs.form.merchantEdit()},1000)
      
      console.log('corporationForm data',this.editCorporationForm.name)
      
    },

    dialogVisibleFalse(data){
      this.dialogFormVisible = data
      console.log('this.dialogFormVisible',this.dialogFormVisible)
    },

    getMerchantsAfterEdit(data){
      this.getMerchants()
    },

    

    getAutofillData(){
      var data = this.corporationForm.post_code
      getAutofill(data).then(response => {
        var result = response.data.results[0]
        var address1 = result.address1
        var address2 = result.address2
        var address3 = result.address3

        var address = address1.concat(address2,address3)
        this.corporationForm.shop_address = address
        // console.log('address===>',address)
        // console.log('PostCode Data',result)
      })
    },

    // handleCreateData
    handleCreateData() {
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


    // handleUpdateData
    handleUpdateData() {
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
      // this.dialogFormVisible = true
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
      this.warningDeleteDialog = false
    },

    

    // merchant active or inactive status
    handleActiveInactive(row) {
      const formData = new FormData()
    
      formData.append('email', row.email)
      formData.append('merchant_id', row.id)
      if(row.isActive){
        formData.append('isActive', row.isActive=0)
      }else{
        formData.append('isActive', row.isActive=1)
      }
      

      console.log('data',row.email,row.id, row.isActive)
      //return
      createActiveInactive(formData).then(response => {
        // this.getMerchants()
        setTimeout(() => {
          this.dialogFormVisible = false
          this.$notify({
            title: 'Success',
            message: 'Successfully',
            type: 'success',
            duration: 2000
          })
          this.listLoading = false
          // window.location.reload()
        }, 1.5 * 1000)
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

<style scoped>
.login-form {
    position: absolute;
    left: 0;
    right: 0;
    /* width: 1680px; */
    width: 500px;
    max-width: 100%;
    padding: 35px 35px 15px 35px;
    margin: 0px auto;
  }
</style>

