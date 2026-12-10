<template>
    <div class = "app-container">
        <div>
            <h4>{{ $t('settings.company_information') }}</h4>
        </div>

        <el-tabs v-model="activeName" >
          <el-tab-pane :label="$t('settings.company_information')" name="first">
            <div class="py15">
              <b class="mb5 mt8">{{ $t('settings.business_form') }}</b>
              <div class="mb5">
                <!-- <el-checkbox v-model="checked2"><span class="fontm">New features and how to use them</span></el-checkbox>
                <div class="fontsr pl24 mt_6">We will send you new features and how to use INVOY.</div> -->
                <!-- <el-radio-group v-if="company_merchant_info.merchant_company_type == 'corporation'" v-model="radio_business_form">
                  <p class="mb mt"><el-radio label="1">{{ $t('settings.corporation') }}</el-radio></p>
                  <p class="mb mt"><el-radio label="2">{{ $t('settings.sole_Proprietor_groups') }}</el-radio></p>
                </el-radio-group> -->
                <!-- <el-radio-group v-model="company_merchant_info.merchant_company_type">
                  <p class="mb mt"><el-radio label="corporation">{{ $t('settings.corporation') }}</el-radio></p>
                  <p class="mb mt"><el-radio label="proprietor">{{ $t('settings.sole_Proprietor_groups') }}</el-radio></p>
                </el-radio-group> -->
                <el-radio-group v-model="temp.merchant_company_type">
                  <p class="mb mt"><el-radio label="corporation">{{ $t('settings.corporation') }}</el-radio></p>
                  <p class="mb mt"><el-radio label="proprietor">{{ $t('settings.sole_Proprietor_groups') }}</el-radio></p>
                </el-radio-group>
              </div>
            </div>
              <!-- <el-select v-model="temp.shop_type_id" :placeholder="$t('placeholder.numberOfEmploy')">
                <el-option v-for="item in default_business_type" :key="item.id" :label="$t(item.name)" :value="$t(item.name)">
                </el-option>
              </el-select> -->
              
                
              <!-- {{ $t('Corporation.businesstype') }} -->
              <div class="py15">
              <b class="mb5  mt8">{{ $t('Corporation.businesstype') }}</b>
              <div class="mb5">

                <el-select v-model="selected_shop_type" :placeholder="$t('placeholder.numberOfEmploy')" @change="onChange">
                <el-option v-for="item in default_business_type" :key="item.id" :label="$t(item.name)" :value="$t(item.id)">
                </el-option>
              </el-select>

              <!-- <el-select v-model="temp.shop_type_id" :placeholder="$t('placeholder.numberOfEmploy')">
                <el-option v-for="item in default_business_type" :key="item.id" :label="item.name" :value="item.name">
                </el-option>
              </el-select> -->

              </div>
            </div>
              
            <div class="py15">
              <b class="mb5  mt8">{{ $t('settings.representive_name') }}</b>
              <div class="mb5">
                <el-input v-model="temp.name" :placeholder= "$t('settings.representive_name_place')" style="max-width: 260px;"></el-input>
              </div>
            </div>

            <div class="py15">
              <div class="mr40 floatleft">
                <b class="mb5  mt8">{{ $t('settings.cname') }}</b>
                <div class="mb5">
                  <el-input v-model="temp.shop_name" :placeholder= "$t('settings.cname_place')" style="max-width: 260px;"></el-input>
                </div>
              </div>
              <div>
                <b class="mb5  mt8">{{ $t('settings.dname') }}</b>
                <div class="mb5">
                  <el-input v-model="temp.department_name" :placeholder= "$t('settings.dname_place')" style="max-width: 260px;"></el-input>
                </div>
              </div>
            </div>
            
            <div class="py15">
              <b class="mb5  mt8">{{$t('settings.post_code')}}</b>
              <div>
                <div class="mb5 mr40 floatleft">
                  <el-input v-model="temp.post_code" :placeholder= "$t('settings.post_code_place')" style="max-width: 260px;">
                    <template slot="prepend">||</template>
                  </el-input>
                </div>

                <!-- getAutofillData -->
                <!-- postCodeAuto -->
                <div class="mb5">
                  <el-button @click="getAutofillData" type="text">{{ $t('settings.post_code_button') }}</el-button>
                </div>

              </div>
            </div>

            <div class="py15">
              <br>
              <b class="mb5  mt8">{{ $t('settings.address') }}</b>
              <div class="mb5">
                <!-- <el-input v-model="temp.address" :placeholder= "$t('settings.address_place')" style="max-width: 500px; min-width: 240px;"></el-input> -->
                <el-input v-model="temp.address" :placeholder= "$t('settings.address_place')" style="max-width: 500px; min-width: 240px;"></el-input>
              </div>
            </div>
            <div class="py15">
              <b class="mb5  mt8">{{ $t('settings.address_floor') }}</b>
              <div class="mb5">
                <el-input v-model="temp.building_name" :placeholder= "$t('settings.address_floor_place')" style="max-width: 500px; min-width: 240px;"></el-input>
              </div>
            </div>
            

            <div class="py15">
              <div class="mr40 floatleft">
                <b class="mb5  mt8">{{ $t('settings.tel') }}</b>
                <div class="mb5">
                  <el-input v-model="temp.mobile" :placeholder= "$t('settings.tel_place')" style="max-width: 260px;"></el-input>
                </div>
              </div>
              <div class="mr40 floatleft">
                <b class="mb5  mt8">{{ $t('settings.fax') }}</b>
                <div class="mb5">
                  <el-input v-model="temp.fax" :placeholder= "$t('settings.fax_place')" style="max-width: 260px;"></el-input>
                </div>
              </div>
              <div>
                <b class="mb5  mt8">{{ $t('settings.mail') }}</b>
                <div class="mb5">
                  <el-input v-model="temp.email" :placeholder= "$t('settings.mail_place')" style="max-width: 260px;"></el-input>
                </div>
              </div>              
            </div>


            <div class="py15">
              <b class="mb5  mt8">{{ $t('settings.regnumber') }}</b>
              <div class="mb5">
                <el-input v-model="temp.registration_number" :placeholder= "$t('settings.regnumber_place')" style="max-width: 260px;"></el-input>
              </div>
            </div>
            <div class="py15">
              <b class="mb5  mt8">{{ $t('settings.month_select') }}</b>
              <div class="mb5">
                <!-- <el-select v-model="months.closing_month" :placeholder="$t('settings.month_select_place')" style="max-width: 260px;">
                  <el-option
                    v-for="item in months"
                    :key="item.value"
                    :label="$t('settings.month_'+item.label)"
                    :value="item.value">
                  </el-option>
                </el-select> -->
                <el-input v-model="temp.closing_month" :placeholder= "$t('settings.regnumber_place')" style="max-width: 260px;"></el-input>
              </div>
            </div>


            <div class="py15">
              <b class="mb5  mt8">{{ $t('invoiceCreation.card2Lbl11') }}</b>
              <div class="mb5">
                <!-- <el-upload v-model="files.logo"
    action="#"
    list-type="picture-card"
    :auto-upload="false">
      <i slot="default" class="el-icon-plus"></i>
      <div slot="files" slot-scope="{files}">
        <img
          class="el-upload-list__item-thumbnail"
          :src="files.logo" alt=""
        >
        <span class="el-upload-list__item-actions">
          <span
            class="el-upload-list__item-preview"
            @click="handlePictureCardPreview(file)"
          >
            <i class="el-icon-zoom-in"></i>
          </span>
          <span
            v-if="!disabled"
            class="el-upload-list__item-delete"
            @click="handleDownload(file)"
          >
            <i class="el-icon-download"></i>
          </span>
          <span
            v-if="!disabled"
            class="el-upload-list__item-delete"
            @click="handleRemove(file)"
          >
            <i class="el-icon-delete"></i>
          </span>
        </span>
      </div>
  </el-upload> -->
  <el-form :model="files">
  <!-- <el-row>
  <el-col> -->
  
  <!-- <el-form-item prop="logo">
  <el-upload class="avatar-uploader"  action="https://jsonplaceholder.typicode.com/posts/" :auto-upload="false"
                :show-file-list="false" :on-preview="handleAvatarSuccess" :on-success="handleAvatarSuccess"
                :on-change="handleAvatarSuccess">
                <img v-if="imageUrl" :src="imageUrl" class="avatar">
                <i v-else class="el-icon-plus avatar-uploader-icon"></i>
              </el-upload>
            </el-form-item> -->

            <el-form-item  prop="logo">
              <el-upload class="avatar-uploader" action="https://jsonplaceholder.typicode.com/posts/" :auto-upload="false"
                :show-file-list="false" :on-preview="handleAvatarSuccess" :on-success="handleAvatarSuccess"
                :on-change="handleAvatarSuccess">
                <img v-if="imageUrl" :src="imageUrl" class="avatar">
                <i v-else class="el-icon-plus avatar-uploader-icon"></i>
              </el-upload>
            </el-form-item>
            
        <!-- </el-col>
      </el-row> -->
    </el-form>
  
  <!-- <el-dialog v-model="files.logo" :visible.sync="dialogVisible">
    <img width="100%" :src="files.logo" alt="">
  </el-dialog> -->
  <!-- <img :src="files.logo" alt="thumbnail" height="70" width="100"> <br/> -->

  <samp style=" font-weight: 100; font-size: smaller; line-height: 0%;">{{ $t('invoiceCreation.card2UploadInfo3') }}</samp><br/>
  <samp>{{ $t('invoiceCreation.card2UploadInfo4') }}</samp><br/>
  <img :src="temp.shop_logo" alt="logo" height="150" width="150">
  <!-- <img :src="temp.shop_logo" alt="thumbnail" height="70" width="100"> -->
              </div>
            </div>


            <div class="py15">
                <b class="mb5  mt8">{{ $t('invoiceCreation.card2Lbl12') }}</b>
                <div class="mb5">
                  <el-upload
      action="#"
      list-type="picture-card"
      :auto-upload="false">
        <i slot="default" class="el-icon-plus"></i>
        <div slot="files" slot-scope="{files}">
          <img
            class="el-upload-list__item-thumbnail"
            :src="files.thumbnail" alt=""
          >
          <span class="el-upload-list__item-actions">
            <span
              class="el-upload-list__item-preview"
              @click="handlePictureCardPreview(file)"
            >
              <i class="el-icon-zoom-in"></i>
            </span>
            <span
              v-if="!disabled"
              class="el-upload-list__item-delete"
              @click="handleDownload(file)"
            >
              <i class="el-icon-download"></i>
            </span>
            <span
              v-if="!disabled"
              class="el-upload-list__item-delete"
              @click="handleRemove(file)"
            >
              <i class="el-icon-delete"></i>
            </span>
          </span>
        </div>
    </el-upload>
    <el-dialog :visible.sync="dialogVisible">
      <img width="100%" :src="files.thumbnail" alt="">
    </el-dialog>
    <samp style=" font-weight: 100; font-size: smaller; line-height: 0%;">{{ $t('invoiceCreation.card2UploadInfo3') }}</samp><br/>
    <samp>{{ $t('invoiceCreation.card2UploadInfo4_1') }}</samp>
                  <!-- <el-input v-model="temp.years_established" :placeholder= "$t('settings.regnumber_place')" style="max-width: 260px;"></el-input> -->
                </div>
              </div>

            


          </el-tab-pane>
          <el-tab-pane :label="$t('settings.member')" name="second">
          </el-tab-pane>
        </el-tabs>


        

        
      <!-- <div @click="updateData()" class="filter-container py15">
        <el-button  type="success" >{{ $t('table.save') }}</el-button>
      </div> -->
      <div @click="updateData()" class="filter-container py15">
        <el-button @click="updateData()" class="background_color_button" >{{ $t('table.save') }}</el-button>
      </div>
      
  
    </div>
  </template>
  
  <script>
  // import axios from 'axios'
  // import { getToken } from '@/utils/auth'
  // import pagination from 'laravel-vue-pagination'

  // import { mapGetters } from 'vuex'
  // import { postJson } from "@/api/general";

  // import { MerchantRegister } from '@/api/login';

  // import { getShopOwner } from '@/api/login'

  // import { getMallItemss, getMerchants, createMerchant, updateMerchant, deleteMerchant, getShoppingMall } from '@/api/merchant'
  // import waves from '@/directive/waves'
  // import { parseTime } from '@/utils'
  // import pagination from 'laravel-vue-pagination'
  // var moment = require('moment')

  import { mapGetters } from 'vuex'
  import axios from 'axios'
  // import { loginByUsername, logout, getUserInfo, UserLogin, getUserDetail } from '@/api/login'
import { getMallItemss, getMerchantByID, getAutofill, getMerchants, createMerchant, updateMerchant, deleteMerchant, getShoppingMall } from '@/api/merchant'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import { postJson } from '@/api/general'
// import { clicktoAutofill, getAutofill } from '@/api/addressAutofill'


  export default {
    name: 'contractPlan',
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
      default_business_type:[
        { id: 0, name: this.$t('default_business_type.Mobile_business') },
        { id: 1, name: this.$t('default_business_type.Laptop_business')},
        { id: 2, name: this.$t('default_business_type.Food_business')},
        { id: 3, name: this.$t('default_business_type.Fashion_business')},
        { id: 4, name: this.$t('default_business_type.Resturant_business')},
        { id: 5, name: this.$t('default_business_type.Electronic_business')}
        
      ],
      selected_shop_type:0,
        dialogVisible: false,
        imageUrl: '',
        shopinfo:'',    
        activeName:'first',
        radio_business_form: "",//1 = corporation, 2= sole
        user:{
          representative:""
        },
     
        // company_info:{
        //   corporation:'',
        //   sole_proprietor:'',
        //   representative_name:'',
        //   company_name:'',
        //   department_name:'',
        //   post_code:'',
        //   address:'',
        //   building_name:'',
        //   tel:'',
        //   fax:'',
        //   mail_address:'',
        //   registration_name:'',
        //   closing_month:''
        // },
        
        months:[
          {label1:'January', value:1},
          {label2:'February', value:2},
          {label3:'March', value:3},
          {label4:'April', value:4},
          {label5:'May', value:5},
          {label6:'June', value:6},
          {label7:'July', value:7},
          {label8:'August', value:8},
          {label9:'September', value:9},
          {label10:'October', value:10},
          {label11:'November', value:11},
          {label12:'December', value:12},
        ],
        checked1:true,
        checked2:true,





        company_merchant_info:'',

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
      this.mall_type = 'virtual'
    this.getdefaultshoptype()
    this.getMerchants()
    this.getShoppingMall()

    },
 
  methods: {

       onChange(event) {
            console.log(event === "" ? 0 : event)
            this.temp.shop_type_id =  event === "" ? 0 : event
            this.selected_shop_type = this.default_business_type[this.temp.shop_type_id].name
        }
        ,
    handleAvatarSuccess(file, filelist) {
      this.imageUrl = URL.createObjectURL(file.raw);
      this.files.logo = file.raw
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

    // new function
    getMerchants() {

      var data = { id: this.$store.getters.userInfo.merchant_id }
      console.log("Start");

      // postJson("shopinfo", data).then(response => {
      //   this.shopinfo = response.data.data
      // this.company_merchant_info = this.$store.getters.userInfo.merchant_id
       console.log("userinfo ===", this.$store.getters.userInfo.merchant_id)

      // })

     getMerchantByID(data).then(response => {
        this.temp = response.data.data
           this.selected_shop_type = this.default_business_type[this.temp.shop_type_id].name
        //  console.log('Merchant Info---->',response.data.data)
         console.log('company_merchant_info temp', this.temp)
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

      formData.append('department_name', this.temp.department_name)
      formData.append('post_code', this.temp.post_code)
          // formData.append('address', this.temp.address)
      formData.append('building_name', this.temp.building_name)
          // formData.append('tel', this.temp.tel)
      formData.append('fax', this.temp.fax)
      formData.append('registration_number', this.temp.registration_number)
      formData.append('closing_month', this.temp.closing_month)
      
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
      formData.append('shop_type_id', this.temp.shop_type_id)
      formData.append('is_attribute_editable', this.temp.is_attribute_editable?1:0)
      formData.append('is_category_editable', this.temp.is_category_editable?1:0)
      formData.append('is_filter_attribute_editable', this.temp.is_filter_attribute_editable?1:0)

      this.listLoading = true
      console.log('data',formData, this.temp)
     // return
      createMerchant(formData).then(response => {
        // this.getMerchants()
        this.getMerchantByID()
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
      // this.$refs['dataForm'].validate((valid) => {
      //   if (valid) {
          const formData = new FormData()

          // formData.append('representative_name', this.temp.representative_name)
          // formData.append('company_name', this.temp.company_name)
          formData.append('department_name', this.temp.department_name)
          formData.append('post_code', this.temp.post_code)
          // formData.append('address', this.temp.address)
          formData.append('building_name', this.temp.building_name)
          // formData.append('tel', this.temp.tel)
          formData.append('fax', this.temp.fax)
          // formData.append('mail_address', this.temp.mail_address)
          formData.append('registration_number', this.temp.registration_number)
          formData.append('closing_month', this.temp.closing_month)
          // formData.append('logo', this.temp.setting_logo)
          // formData.append('thumbnail', this.temp.Imprint_being_set)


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
          formData.append('shop_type_id', this.temp.shop_type_id)
        console.log('data',formData, this.temp)
          updateMerchant(formData, this.$store.getters.userInfo.merchant_id).then(() => {
            this.getMerchants()
            // this.getMerchantByID()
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
      //   }
      // })
    },

    getAutofillData(){
      var data = this.temp.post_code
      getAutofill(data).then(response => {
        var result = response.data.results[0]
        var address1 = result.address1
        var address2 = result.address2
        var address3 = result.address3

        var address = address1.concat(address2,address3)
        this.temp.address = address
        // console.log('address===>',address)
        // console.log('PostCode Data',result)
      })
    },


    postCodeAuto() {
          const formData = new FormData()
          formData.append('post_code', this.temp.post_code)
        console.log('data',formData, this.temp.post_code)
        // clicktoAutofill(formData, this.$store.getters.userInfo.merchant_id).then(() => {
        clicktoAutofill(this.temp.post_code).then(() => {
            // this.getAutofillData()
          
            this.dialogFormVisible = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Address Autofill',
              type: 'success',
              duration: 2000
            })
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
<style scoped>
.fontsr{
    font-size: smaller;
}
.fontm{
    font-size: medium;
}
.pl24{
    padding-left: 24px;
}
.mt_6{
    margin-top: -6px;
}
.py15{
    padding-top: 15px;
    padding-bottom: 15px;
}
.mb5{
    margin-bottom: 5px;
}
.mr40{
  margin-right: 40px;
}
.floatleft{
  float:left;
}
.mt8{
  margin-top: 8px;
}

</style>
<style>
.avatar-uploader .el-upload {
  /* border: 1px dashed #d9d9d9; */
  border: 1px dashed #d9d9d9;
  background-color: white;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}
.avatar {
    width: 178px;
    height: 178px;
    display: block;
  }
</style>