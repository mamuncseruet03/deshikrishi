<template>
  <el-scrollbar wrap-class="scrollbar-wrapper">
    <el-menu
      :show-timeout="200"
      :default-active="$route.path"
      :collapse="isCollapse"
      mode="vertical"
      background-color="#304156"
      text-color="#bfcbd9"
      active-text-color="#409EFF"
    >
      <img v-if="adminUser === 'super_admin'" src="../../../../assets/rtcLogo.png" alt="" style="width: 180px;height: 120px;">
      <img v-if="adminUser!= 'super_admin'" :src="temp.shop_logo" alt="" style="width: 180px;height: 120px;">
      
      <sidebar-item v-for="route in permission_routers" :key="route.path" :item="route" :base-path="route.path"/>
    </el-menu>
  </el-scrollbar>
</template>

<script>
import { mapGetters } from 'vuex'
import SidebarItem from './SidebarItem'


// import { getCompany } from '@/api/userRole'
// import { receivePayment, getSaleDetails } from '@/api/sales'

import { getMallItemss, getMerchantByID, getMerchants, createMerchant, updateMerchant, deleteMerchant, getShoppingMall } from '@/api/merchant'
import { postJson } from '@/api/general'

export default {
  components: { SidebarItem },
  computed: {
    ...mapGetters([
      'permission_routers',
      'sidebar',
      'userInfo'
    ]),
    isCollapse() {
      return !this.sidebar.opened
    }
  },

  // computed: {
  //     ...mapGetters([
  //       'name',
  //       'userInfo'
  //     ])
  //   },

  data() {
      return {
        adminUser:'',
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
  // created() {
  //   this.getCompany()
  //   this.getSaleDetails()

  //   this.token = getToken()
  //   this.getpdfData()
  // },

  created() {
      this.mall_type = 'virtual'
      if (adminUser === 'super_admin') {

      } else {
    this.getdefaultshoptype()
    this.getMerchants()
    this.getShoppingMall()
      }
    },

    async mounted() {
    let results = await axios.get("http://localhost:3000/addpayment");
    console.warn(results)
    this.addPyment = results.data
  },

  // mounted(){
  //   this.getCompany()
  //   this.getSaleDetails()

  //   this.token = getToken()
  //   this.getpdfData()
  // },
  mounted(){
    this.userType()
  },
  methods: {

handleAvatarSuccess(file, filelist) {
  this.imageUrl = URL.createObjectURL(file.raw);
  this.files.logo = file.raw
},

userType(){
  this.adminUser = this.$store.getters.userInfo.roles[0].name
  console.log("adminUser", this.adminUser)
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

  formData.append('shop_type_id', this.temp.shop_type)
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
