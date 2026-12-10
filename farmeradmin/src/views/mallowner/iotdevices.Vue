<template>
  <div class = "app-container">
    <div class="filter-container">
      <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-plus" @click="handleCreate">Add New</el-button>
<!--      <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button>-->
    </div>
    <!--<el-tabs type="border-card">
      <el-tab-pane v-for="level in levels" :key="level.id">
        <span slot="label"><i class="el-icon-place"></i> {{level.name}}</span>
        {{level.iothubs}}
        
      </el-tab-pane>
    </el-tabs>-->
    <el-collapse accordion>
      <el-collapse-item v-for="level in levels" :key="level.id" :name="level.id">
        <template slot="title" style="width:100%">
          <p class="el-collapse-item-title-custom">
        
          {{level.name}}
          
          <i class="el-icon-place"></i>
          </p>
        </template>


        <div class="devboard">

          <br>
          <h4 style="padding: 0px 25px;">IoT Devices</h4>
          
          <!-- <div v-if="showdevice" >
          <el-card class="box-card-1" v-for="dev in devlist" :key="dev.id">
              <div  class="text item">
                
                {{dev.name}}
               
              </div>
          </el-card>
          </div> -->

<!-- --------------------------++++++++++++++inp+++++++++++++++----------------------------- -->
        <!-- <div v-if="showdevice">
          <div v-for="dev in devlist" :key="dev.id" class="card">
            <div class="container">
                  {{dev.image}}
                  {{dev.name}}
            </div>
          </div>
        </div> -->
          
<!-- ------------------------------------+For user name: a iotdevices +------------------------------------ -->

          
          <!-- <div v-for="iothub in level.iothubs" :key="iothub.id" class="card">
            <img :src="iothub.thumbnail" alt="Avatar" style="width:100%" class="image-card-1">
            <div class="container">
             <h5> <b>{{iothub.name}}</b></h5>
             <p>Understand the design guidelines, helping designers build product that's logically sound, reasonably structured and easy to use.</p>     
            </div>
          <div  class="offonswitch-1">
            <div class="onoffswitch">
              <input type="checkbox" name="onoffswitch" class="onoffswitch-checkbox" id="myonoffswitch" tabindex="0" checked>
              <label class="onoffswitch-label" for="myonoffswitch">
                  <span class="onoffswitch-inner"></span>
                  <span class="onoffswitch-switch"></span>
              </label>
            </div>
          </div>

      </div> -->


<!-- ------------------------------------+For user name: j iotdevices +------------------------------------ -->
 <!-- @click="ShowIotDevicesForj(iotD.shopping_mall)" -->
<div v-for="iotD in level.iot_devices" :key="iotD.id"  class="card">
            <img :src="iotD.thumbnail" alt="Avatar" style="width:100%" class="image-card-1">
          <div class="container">
             <!-- <h5> <b>{{iotD.name}}</b></h5> -->
             <h5> <b>Name: {{iotD.name}}</b></h5>
             <h5> <b>ID: {{iotD.device_code}}</b></h5> 
             <h5> <b>latitude: {{iotD.lat}}</b></h5>
             <h5> <b>langitude: {{iotD.long}}</b></h5>
             <h5> <b>Status: {{iotD.status}}</b></h5>

             <el-button type="primary"  @click="handleUpdate(iotD)">{{ $t('table.edit') }}</el-button>
             <el-button type="primary"  @click="isActiveUpdate(iotD,iotD.isActive)">{{iotD.isActive==0?'Active':'Inactive'}}</el-button>

          <!-- <div>
            <el-button type="primary" size="mini" >{{ $t('table.edit') }}</el-button>
            <el-button type="danger" size="mini" >{{ $t('table.delete') }}</el-button>
          </div> -->


          </div>
          


          <div class="offonswitch-1">
            <div class="onoffswitch">
               <!-- <el-button type="primary"  @click="isActiveUpdate(iotD,iotD.isActive)">{{iotD.isActive==0?'Active':'Inactive'}}</el-button> -->
              <input type="checkbox" name="onoffswitch" class="onoffswitch-checkbox" id="myonoffswitch" tabindex="0" checked>
              <label class="onoffswitch-label" for="myonoffswitch">
                  <span class="onoffswitch-inner"></span>
                  <span class="onoffswitch-switch"></span>
              </label>
            </div>
          </div>

      </div>



        </div>
      </el-collapse-item>
    </el-collapse>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
<!--      {{ temp }}-->
      <!-- <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;"> -->


        <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('Address')" prop="address">
          <el-input v-model="temp.address" placeholder="address"/>
        </el-form-item>
        <el-form-item :label="$t('Device Code')" prop="device_code">
          <el-input v-model="temp.device_code" placeholder="device_code"/>
        </el-form-item>
        <el-form-item :label="$t('isActive')" prop="isActive" @change="radioTotemp()">
          <el-radio v-model="radio" label="on">On</el-radio>
          <el-radio v-model="radio" label="off">Off</el-radio>
        </el-form-item>
         <!-- <el-form-item :label="$t('Id')" prop="id">
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item> -->
        <el-form-item :label="$t('Name')" prop="name">
          <el-input v-model="temp.name" placeholder="name"/>
        </el-form-item>
        <el-form-item :label="$t('Device Address')" prop="device_address">
          <el-input v-model="temp.device_address" placeholder="device_address"/>
        </el-form-item>
        <el-form-item :label="$t('Device Name')" prop="device_name">
          <el-input v-model="temp.device_name" placeholder="device_name"/>
        </el-form-item>

        <el-form-item :label="$t('Device longitude')" prop="long">
          <el-input v-model="temp.long" placeholder="longitude"/>
        </el-form-item>
        <el-form-item :label="$t('Device latitude')" prop="lat">
          <el-input v-model="temp.lat" placeholder="latitude"/>
        </el-form-item>
        <!-- <el-form-item :label="$t('Shopping Mall Id')" prop="shopping_mall_id">
          <el-input v-model="temp.shopping_mall_id" placeholder="Shopping_mall_id"/>
        </el-form-item> -->
        <el-form-item :label="$t('Shopping Mall Level Id')" prop="shopping_mall_level_id">
          <el-select v-model="temp.shopping_mall_level_id" clearable placeholder="Select" >
            <el-option
              v-for="item in levels"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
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
      </el-form>


        <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>


    </el-dialog>

  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { getMall, getMallItemss, getMerchants, createMerchant, updateMerchant, deleteMerchant, getShoppingMall } from '@/api/merchant'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import {getToken} from '@/utils/auth'
import {postJson} from '@/api/general'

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
      mall_Item:[],
       radio: 'on',

      url:{
        getiotdevice: "mallitems/iotdev/",
        insartIotDevices: "mallitems/newiotdev/",
        // getiotdevice: "mallitems/updateiotdev",
      },
      // value: '100',
      tableKey: 0,
      list: null,
      shoppingMall: null,
      levels: [],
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
      token:{
        token:getToken(),
        type:'notshop'
      },
      types:[
        {id: "toilet", name:"Toilet", image:""},
        {id: "lift", name:"Lift", image:"liftpng.png"},
        {id: "moshjid", name:"Moshjid", image:"mosque.png"},
        {id: "babyfeeding", name:"Baby Feeding", image:"babyfeed.png"},
        {id: "fireexit", name:"Fire Exit", image:""},
      ],
      iotdevicelist:[
        {id:1, level_id: 36, iothubs:[
          {id:1, name:"L1-Lift-1 Front", iotdevices:[
            {id:1, device_id:'12321', name:"Lighting", image:" ",status:''}            
          ]},
          {id:2, name:"L1-Lift-2 Front",  iotdevices:[
            {id:1, device_id:'12321', name:"Lighting", image:" ",status:''}
          ]},
          {id:3, name:"L1-Moshjid",  iotdevices:[
            {id:1, device_id:'12321', name:"Lighting", image:"Lighting Image",status:'on'},
            {id:2, device_id:'12321', name:"Mic System", image:"Mic System Image",status:'off'},
            {id:3, device_id:'12321', name:"Fan Row-1", image:"",status:'on'},
            {id:4, device_id:'12321', name:"Fan Row-2", image:"",status:'on'},
            {id:5, device_id:'12321', name:"Water Tap", image:"",status:'on'},
            {id:6, device_id:'12321', name:"Water Motor", image:"",status:'on'}
          ]},
          {id:4, name:"L1-Staircase down Front",  iotdevices:[
            {id:1, device_id:'12321', name:"Lighting", image:"Lighting Image",status:''}
          ]},
          {id:5, name:"L1-Staircase Up Front",  iotdevices:[
            {id:1, device_id:'12321', name:"Lighting", image:"Lighting Image",status:''}
          ]},
        ]
        },
        {id:2, level_id: 37, iothubs:[
          {id:1, name:"L2-Lift-1 Front", iotdevices:[
            {id:1, device_id:'12321', name:"Lighting", image:"Lighting Image",status:''}            
          ]},
          {id:2, name:"L2-Lift-2 Front",  iotdevices:[
            {id:1, device_id:'12321', name:"Lighting", image:"Lighting Image",status:''}
          ]},
          {id:3, name:"L2-Moshjid",  iotdevices:[
            {id:1, device_id:'12321', name:"Lighting", image:"Lighting Image",status:'on'},
            {id:2, device_id:'12321', name:"Mic System", image:"",status:'off'},
            {id:3, device_id:'12321', name:"Wash Room", image:"",status:'on'},
          ]},
          {id:4, name:"L2-Staircase down Front",  iotdevices:[
            {id:1, device_id:'12321', name:"Lighting", image:"Lighting Image",status:''}
          ]},
          {id:5, name:"L2-Staircase Up Front",  iotdevices:[
            {id:1, device_id:'12321', name:"Lighting", image:"Lighting Image",status:''}
          ]},

        ]
        },


        // {id:3, level_id: 38, iothubs:[
        //   {id:1, name:"L2-Lift-1 Front", iotdevices:[
        //     {id:1, device_id:'12321', name:"Lighting", image:"Lighting Image",status:''}            
        //   ]},
        //   {id:2, name:"L2-Lift-2 Front",  iotdevices:[
        //     {id:1, device_id:'12321', name:"Lighting", image:"Lighting Image",status:''}
        //   ]},
        //   {id:3, name:"L2-Moshjid",  iotdevices:[
        //     {id:1, device_id:'12321', name:"Lighting", image:"Lighting Image",status:'on'},
        //     {id:2, device_id:'12321', name:"Mic System", image:"",status:'off'},
        //     {id:3, device_id:'12321', name:"Wash Room", image:"",status:'on'},
        //   ]},
        //   {id:4, name:"L2-Staircase down Front",  iotdevices:[
        //     {id:1, device_id:'12321', name:"Lighting", image:"Lighting Image",status:''}
        //   ]},
        //   {id:5, name:"L2-Staircase Up Front",  iotdevices:[
        //     {id:1, device_id:'12321', name:"Lighting", image:"Lighting Image",status:''}
        //   ]},

        //]
        //},


      ],
      typesidnamearray:[],
      typesidimagearray:[],
      typeimageurl:'https://backend.mallhubs.com/public/merchants/thumbnail/',
      currentRoles: [],
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit Merchant',
        create: 'Create Merchant'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'change' }],
        device_name: [{ required: true, message: 'Shop Name is required', trigger: 'change' }],
        shopping_mall_level_id: [{ required: true, message: 'Shopping mall level id is required', trigger: 'change' }],
        // password: [{ required: true, message: 'password is required', trigger: 'change' }],
        // shopping_mall_name: [{ required: true, message: 'name is required', trigger: 'change' }],
        // levels: [{ required: true, message: 'level is required', trigger: 'change' }]
      },
      downloadLoading: false,
      showdevice:false,
      devlist:[]
    }
  },
  computed: {
    ...mapGetters([
      'name',
      'userInfo'
    ])
  },
  created() {
   
    this.getMerchants()
    this.getiotdevice()
    //this.getMallitems()
    //this.getShoppingMall()
  },
  methods: {

    radioTotemp(){
      this.temp.isActive = this.radio
    },

    getiotdevice(){
      postJson(this.url.getiotdevice+getToken(),null).then(response => {
        console.log("iotdevice=",response.data.mall)
        var dev=response.data.mall.iot_devices
        
        var lvl=response.data.mall.levels
        for(var kl in lvl)
        {
          lvl[kl].iot_devices=[]
          for(var kd in dev)
          {
            if(dev[kd].shopping_mall_level_id==lvl[kl].id)
            {
              lvl[kl].iot_devices.push(dev[kd])
            }
          }
        }
        console.log("Level wise iot devices =",lvl)
        this.levels=lvl
        this.mall_Item = response.data.mall
      })
    },

    ShowIotDevices(res){
      this.devlist=res
      this.showdevice=true
    },

    ShowIotDevicesForj(res2){
      this.devlist2=res2
      this.showdevice2=true
    },


    getMallitems() {
      this.loading = true
      console.log(this.token)
      getMall(this.token).then(response => {
        this.shoppingMall = response.data.data
        // console.log('sdfsdfsdfsdfd')
         console.log(response.data)
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    handleCreateFileForLogo(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.logo = file.raw
      console.log('fileeeeeeeeeeeees logo',this.files.logo)
    },
    handleCreateFileForThumbnail(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.temp.thumbnail = file.raw
      console.log('fileeeeeeeeeeeees thunbnail',this.files.thumbnail)
    },
    fillShoppingMallLevels(row) {
      // console.log('rowwwwwww',row)
      // this.levels = null
      // this.temp.level = null
      const shoppingMall = this.shoppingMall.find(element => element.id === row)
      // console.log('shoppingMall',shoppingMall)
      // this.levels = shoppingMall.levels
    },
    clearLevels() {
      // this.levels = null
    },
    getShoppingMall() {
      this.loading = false
      getShoppingMall().then(response => {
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
      this.loading = false
      getMall(this.token).then(response => {
        // console.log(response.data.Items)
        this.list = response.data.data.marchents
        this.shoppingMall = [response.data.data.mall]
        // this.levels = this.shoppingMall[0].levels
        // for(var k in this.levels){
        //   for(var k1 in this.iotdevicelist){
        //     if(this.levels[k].id == this.iotdevicelist[k1].level_id){
        //       this.levels[k].iothubs = this.iotdevicelist[k1].iothubs
        //     }
        //   }
        // }
        // console.log('Levels: ', this.levels)
        for(var key in this.types){
          this.typesidnamearray[this.types[key].id]=this.types[key].name
          this.typesidimagearray[this.types[key].id]=this.typeimageurl+this.types[key].id+'.png'
        }
        console.log('Log================', response.data);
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
      }
    },
    handleCreate() {
      // this.levels = null
      this.resetTemp()
      this.temp.isActive  = 'on'
      this.radio = 'on'
      this.temp.shopping_mall_id = this.shoppingMall[0].id
      this.dialogStatus = 'create'
      this.dialogFormVisible = true

      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createData() {
      this.temp.token = getToken()
      this.temp.isActive = this.radio
      const formData = new FormData()
      for (var key in this.temp){
        formData.append(key,this.temp[key])
      }
      
      postJson(this.url.insartIotDevices,formData).then(response => {
          console.log("Insert", response)
          this.getiotdevice()
          this.dialogFormVisible = false
          this.$notify({
              title: 'Success',
              message: 'Successfully created',
              type: 'success',
              duration: 2000
            })
      })
      
      // -------------------new code-------------------
      console.log('data',formData)
      console.log("this is from data ",this.temp)
     
    },






    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const formData = new FormData()
          // formData.append('logo', this.files.logo)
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
          formData.append('shopping_mall_name', this.shopping_mall_name)
          formData.append('whatsApp', this.temp.whatsApp)
          formData.append('type', 'shop')
          // formData.append('level', this.temp.level)
          formData.append('isActive', this.temp.isActive)

          formData.append('created_at', this.temp.created_at)
          formData.append('device_address', this.temp.device_address)
          formData.append('device_code', this.temp.device_code)
          formData.append('device_name', this.temp.device_name)
          formData.append('status', this.temp.status)
          


          formData.append('shopping_mall_id', this.shoppingmallid)
        // formData.append('level', this.temp.level)
          formData.append('shopping_mall_level_id', this.temp.level)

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








    isActiveUpdate(row,active_v) {


      console.log('row',row)
      // this.temp.shopping_mall_name = row
      this.temp = Object.assign({}, row) // copy obj
      if(active_v)this.temp.isActive = 0
      else this.temp.isActive = 1
      // this.temp.isActive = active_v
      this.temp.shopping_mall_name = row.shopping_mall_id
      this.temp.level = row.shopping_mall_level_id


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
          formData.append('shopping_mall_name', this.shopping_mall_name)
          formData.append('whatsApp', this.temp.whatsApp)

          formData.append('isActive', this.temp.isActive)

          formData.append('type', 'shop')
          // formData.append('level', this.temp.level)

          formData.append('shopping_mall_id', this.shoppingmallid)
        // formData.append('level', this.temp.level)
          formData.append('shopping_mall_level_id', this.temp.level)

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
      
      
    },

    // updateData() {
    //   this.$refs['dataForm'].validate((valid) => {
    //     if (valid) {
    //       const formData = new FormData()
    //       formData.append('logo', this.files.logo)
    //       formData.append('thumbnail', this.temp.type+'.png')//this.files.thumbnail)
    //       formData.append('name', this.temp.name)
    //       formData.append('user_name', this.temp.user_name)
    //         formData.append('lat', this.temp.lat)
    //   formData.append('long', this.temp.long)
    //   formData.append('type', this.temp.type)
    //       formData.append('email', this.temp.email)
    //       formData.append('address', this.temp.address)
    //       formData.append('mobile', this.temp.mobile)
    //       formData.append('password', this.temp.password)
    //       formData.append('device_name', this.temp.name)//this.temp.device_name)
    //       formData.append('device_address', this.temp.device_address)
    //       formData.append('shopping_mall_name', this.temp.shopping_mall_name)
    //       formData.append('whatsApp', this.temp.whatsApp)
    //       formData.append('level', this.temp.level)
    //       updateMerchant(formData, this.temp.id).then(() => {
    //         this.getMerchants()
    //         this.resetFilte()
    //         this.resetTemp()
    //         this.dialogFormVisible = false
    //         this.$notify({
    //           title: 'Success',
    //           message: 'Successfully Updated',
    //           type: 'success',
    //           duration: 2000
    //         })
    //       })
    //     }
    //   })
    // },


    handleUpdate(row) {
      console.log('rowwwwww',row)
      // this.temp.shopping_mall_name = row
      this.temp = Object.assign({}, row) // copy obj
      this.temp.shopping_mall_name = row.shopping_mall_id
      this.temp.level = row.shopping_mall_level_id
      // this.levels = row.shopping_mall.levels
      this.dialogStatus = 'update'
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

<style>
.devboard{
  width: 100%;
  height: 1080px;
  background-color: #34495E;
  color: white;
    
    
}

.el-collapse-item__header{
  background-color:#5CB3FF;
  border-radius: 0px;
  margin-top: 4px;
}
.el-collapse-item-title-custom{
  text-align: center;
    width: 100%;
    color: white;
    font-size: medium;
}

.card {
  box-shadow: 0 4px 8px 0 rgba(0,0,0,0.2);
  transition: 0.3s;
  width: 300px;
  height: 480px;
  border-radius: 5px;
  float: left;
  margin-left: 50px;
  margin-top: 10px;
  /* margin-bottom: 10px; */
  background-color: #6D7B8D;

  /* border: 0px; */
}

.card:hover {
  box-shadow: 0 20px 30px 0 rgba(0,0,0,0.2);
}

img {
  border-radius: 20px 20px 20px 20px;
}

.image-card-1{
  width: 100px;
  height: 200px;
}

.container {
  padding: 12px 25px;
}



.button {
  display: inline-block;
  padding: 8px 12px;
  font-size: 11px;
  cursor: pointer;
  text-align: center;
  text-decoration: none;
  outline: none;
  color: #fff;
  background-color: #6D7B8D;
  border: none;
  border-radius: 15px;
  box-shadow: 0 9px #999;
  margin-left: 10px;
  margin-top: 10px;
  
}

.button:hover {background-color: #34495E}

.button:active {
  background-color: #0020C2;
  box-shadow: 0 5px #666;
  transform: translateY(4px);
}

.button-div-1{
  padding: 0px 5px;
  position: absolute;
    top: 575px;
  
}

.my-container-1 {
        position: absolute;
        top: 480px;
        margin: 190px;
        
      }

      .my-button-1 {
        width: 150px;
        height: 150px;
        border: none;
        border-radius: 100px;
        outline: none;
        /* background: #b71540; */
        color: white;
        /* outline-style:initial; */
        cursor: pointer;
        background-color: #0C090A;
        box-shadow: 0 5px 10px rgba(0, 0, 0, 0.15);
      }
      .my-button-1:hover{
        background: #0020C2;
      }

      .el-button-status-1{
        position: absolute;
        width: 180px;
        top: 830px;
        left: 85px;
        background-color: #6D7B8D;
        background: #6D7B8D;
        border: none;
        /* margin-left: 50px; */

      }
      .el-button-status-1:hover{
        background: #0020C2;

      }

      

      .el-button-status-2{
        position: absolute;
        width: 180px;
        top: 830px;
        left: 285px;
        background-color: #6D7B8D;
        background: #6D7B8D;
        border: none;
        /* margin-left: 100px; */
        

      }
      .el-button-status-2:hover{
        background: #0020C2;

      }


      /* --------------***********---------------- */
  
/* --------------------------********************---------------------------- */

.onoffswitch {
    position: relative; width: 90px;
    -webkit-user-select:none; -moz-user-select:none; -ms-user-select: none;
}
.onoffswitch-checkbox {
    position: absolute;
    opacity: 0;
    pointer-events: none;
}
.onoffswitch-label {
    display: block; overflow: hidden; cursor: pointer;
    border: 2px solid #999999; border-radius: 20px;
}
.onoffswitch-inner {
    display: block; width: 200%; margin-left: -100%;
    transition: margin 0.3s ease-in 0s;
}
.onoffswitch-inner:before, .onoffswitch-inner:after {
    display: block; float: left; width: 50%; height: 30px; padding: 0; line-height: 30px;
    font-size: 14px; color: white; font-family: Trebuchet, Arial, sans-serif; font-weight: bold;
    box-sizing: border-box;
}
.onoffswitch-inner:before {
    content: "Open";
    padding-left: 10px;
    background-color: #82c91e; color: #FFFFFF;
}
.onoffswitch-inner:after {
    content: "Closed";
    padding-right: 10px;
    background-color: #999999; color: #EEEEEE;
    text-align: right;
}
.onoffswitch-switch {
    display: block; width: 18px; margin: 6px;
    background: #FFFFFF;
    position: absolute; top: 0; bottom: 0;
    right: 56px;
    border: 2px solid #999999; border-radius: 20px;
    transition: all 0.3s ease-in 0s; 
}
.onoffswitch-checkbox:checked + .onoffswitch-label .onoffswitch-inner {
    margin-left: 0;
}
.onoffswitch-checkbox:checked + .onoffswitch-label .onoffswitch-switch {
    right: 0px; 
}

.offonswitch-1{
  margin-left: 100px;
}

</style>