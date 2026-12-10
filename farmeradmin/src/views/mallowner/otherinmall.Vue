<template>
  <div class = "app-container">
    <div class="filter-container">
      <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-plus" @click="handleCreate">Add New</el-button>
     <!-- <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button> -->
    </div>




   <!-- <div class="app-container"> -->
    <el-collapse accordion>
      <el-collapse-item v-for="level in levels" :key="level.id" :name="level.id">
        <template slot="title" style="width:100%">
          <p class="el-collapse-item-title-custom">
            {{ level.name }}
            <i class="el-icon-place"></i>
          </p>
        </template>

        <div class="devboard">
          <br />
          <h4 style="padding: 0px 25px;">Setup</h4>

          

          <div v-for="setup in list.data" :key="setup.id">
            <div v-if="level.id == setup.shopping_mall_level_id" class="card">
              <router-link :to=" {path:'/mallz/setup/details?id=' + setup.id,token:token}">
                <img :src="setup.thumbnail" alt="Avatar" style="width:100%" class="image-card-1" />
              </router-link>
              <div class="container">
                <h5>
                  <b>Shopping Mall Level Id: {{ setup.shopping_mall_level_id }}</b>
                </h5>
                <h5>
                  <b>Service Name: {{ setup.name }}</b>
                </h5>
                <h5>
                  <b>Service Type: {{ setup.type }}</b>
                </h5>
                <h5>
                  <b>Mall Name: {{ setup.shopping_mall.name }}</b>
                </h5>

                <el-button type="primary" @click="handleUpdate(setup)">{{ $t('table.edit') }}</el-button>
                <el-button
                  type="primary"
                  @click="isActiveUpdate(setup, setup.isActive)"
                >{{ setup.isActive == 0 ? 'Active' : 'Inactive' }}</el-button>

                
                
              </div>

              
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
   <!-- </div> -->


    <!-- <el-table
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
      
      <el-table-column :label="$t('Level')" min-width="50px">
        <template slot-scope="scope">
          <span v-for="level in scope.row.shopping_mall.levels">{{ level.id === scope.row.shopping_mall_level_id ? level.name:'' }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Service Name')" min-width="200px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>


      


      <el-table-column :label="$t('Service Type')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ typesidnamearray[scope.row.type]}}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Lon')" min-width="150px">
        <template slot-scope="scope">
          <span>{{scope.row.long}}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Lat')" min-width="150px">
        <template slot-scope="scope">
          <span>{{scope.row.lat}}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Thumbnail')" min-width="100px">
        <template slot-scope="scope">
          <img :src="scope.row.thumbnail" alt="thumbnail" height="70" width="70">
        </template>
      </el-table-column>
      <el-table-column :label="$t('table.actions')" align="center" width="180px" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>
        </template>
      </el-table-column>
    </el-table> -->


    <pagination style="float:right;margin-top: 15px;" :data="list" @pagination-change-page="getMerchants"></pagination>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <!--      {{ temp }}-->
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('Shopping Mall Name')" prop="shopping_mall_name">
          <el-select v-model="temp.shopping_mall_id" disabled clearable placeholder="Select" @change="fillShoppingMallLevels(temp.shopping_mall_name)" @clear="clearLevels">
            <el-option
              v-for="item in shoppingMall"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
    <!--          <el-input v-model="temp.shopping_mall_name" placeholder="Shopping Mall Name"/>-->
        </el-form-item>
        <el-form-item v-show=" levels != null" :label="$t('Shopping Mall Levels')" prop="level">
          <el-select v-model="temp.shopping_mall_level_id" clearable placeholder="Select">
            <el-option
              v-for="item in levels"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Service Type')" prop="level">
          <el-select v-model="temp.type" clearable placeholder="Select">
            <el-option
              v-for="item in types"
              :key="item.id"
              :label="item.name"
              :value="item.id">
              <img :src="typesidimagearray[item.id]" alt="thumbnail" height="30" width="30"><span>{{item.name}}</span>
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Service Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Name"/>
        </el-form-item>
         <el-form-item :label="$t('Lat')" prop="lat">
          <el-input v-model="temp.lat" placeholder="Lat"/>
        </el-form-item>
        <el-form-item :label="$t('Long')" prop="long">
          <el-input v-model="temp.long" placeholder="long"/>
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

//for 5-10
url: {
        getiotdevice: "mallitems/iotdev/"
      },




      fillables:{
        id:null,
        name:null,
        user_name:"None",
        password:"None",
        shop_name:"None",
        mobile:"0",
        lat:null,
        long:null,
        whatsApp:"None",
        email:"None",
        address:"None",
        shop_address:"None",
        shop_logo:null,
        thumbnail:null,
        isActive:1,
        shopping_mall_id:null,
        shopping_mall_level_id:null,
        rent_date:null,
        monthly_rent:0,
        advance_pament:0,
        advance_payment_date:null,
        agreement_duration:0,
        type:null,
      },



      
      tableKey: 0,
      list: {
        data:[],
      },
      shoppingMall: null,
      levels: null,
      roles: null,
      email:null,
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


//For 5-10
currentRoles: [],
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit Merchant',
        create: 'Create Merchant'
      },



      token:{
        token:getToken(),
        type:'notshop'
      },
      types:[
        {id: "toilet", name:"Toilet", image:"toilet.png"},
        {id: "lift", name:"Lift", image:"liftpng.png"},
        {id: "moshjid", name:"Moshjid", image:"mosque.png"},
        {id: "babyfeeding", name:"Baby Feeding", image:"babyfeed.png"},
        {id: "fireexit", name:"Fire Exit", image:"fireexit.png"},
        {id: "smokingzone", name:"Smoking Zone", image:"smokingzone.png"},
        {id: "location", name:"Location", image:"location.png"},
        {id: "exit", name:"Exit", image:"exit.png"},
      ],
      typesidnamearray:[],
      typesidimagearray:[],
      typeimageurl:'https://backend.mallhubs.com/public/merchants/thumbnail/',
      currentRoles: [],
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit Setup',
        create: 'Create Setup'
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
    this.email=getToken()
    this.getMerchants()
    //this.getMallitems()
    //this.getShoppingMall()
  },
  methods: {

    

    getMallitems() {
      this.loading = true
      console.log(this.token)
      getMall(this.token).then(response => {
        this.shoppingMall = response.data.data
        this.levels = this.shoppingMall.levels
        // console.log('sdfsdfsdfsdfd')
         console.log(response.data)
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },





//For 5-10
getiotdevice() {

      postJson(this.url.getiotdevice + getToken(), null).then(response => {
        console.log("iotdevice=", response.data.mall)
        var dev = response.data.mall.iot_devices

        var lvl = response.data.mall.levels
        for (var kl in lvl) {
          lvl[kl].iot_devices = []
          for (var kd in dev) {
            if (dev[kd].shopping_mall_level_id == lvl[kl].id) {
              lvl[kl].iot_devices.push(dev[kd])
            }
          }
        }
        console.log("Level wise iot devices =", lvl)
        this.levels = lvl
        this.mall_Item = response.data.mall
      })
    },

    // getiotdevice(){
    //   postJson(this.url.getiotdevice+getToken(),null).then(response => {
    //     console.log("Iot diveices", response)
    //   })
    // },

    shosedo() {
      console.log('shosedo()-levels', this.levels)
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
    },
    clearLevels() {
      this.levels = null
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
        this.levels = this.shoppingMall[0].levels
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
      this.temp={...this.fillables}
      
      this.temp.user_name = Date.now()
      this.temp.email = Date.now()+'@a.b'

      this.temp.shopping_mall_id = this.shoppingMall[0].id
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
      this.$refs['dataForm'].clearValidate()
      })
    },
    createData() {
      for(var k in this.types)
        if(this.temp.type == this.types[k].id)
          this.temp.thumbnail = this.types[k].image
      
      // this.temp.thumbnail = 
      const formData = new FormData()
      for(var k in this.temp)
            formData.append(k, this.temp[k])
      // this.temp.user_name = Date.now()
      // this.temp.email = Date.now()+'@a.b'
      // //this.typeimageurl

      // formData.append('logo', this.files.logo)
      // formData.append('thumbnail', this.temp.type+'.png')//this.files.thumbnail)
      // formData.append('name', this.temp.name)
      // formData.append('user_name', this.temp.user_name)
      // formData.append('lat', this.temp.lat)
      // formData.append('long', this.temp.long)
      // formData.append('type', this.temp.type)
      // formData.append('email', this.temp.email)
      // formData.append('address', this.temp.address)
      // formData.append('mobile', this.temp.mobile)
      // formData.append('password', this.temp.password)
      // formData.append('shop_name', this.temp.name)//this.temp.shop_name)
      // formData.append('shop_address', this.temp.shop_address)
      // formData.append('shopping_mall_name', this.temp.shopping_mall_name)
      // formData.append('whatsApp', this.temp.whatsApp)
      // formData.append('level', this.temp.level)
      this.listLoading = true
      console.log('data',formData)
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


    buildFormData(formData, data, parentKey) {
      if (data && typeof data === 'object' && !(data instanceof Date) && !(data instanceof File)) {
      Object.keys(data).forEach(key => {
      this.buildFormData(formData, data[key], parentKey ? `${parentKey}[${key}]` : key);
      });
      } else {
      const value = data == null ? '' : data;
      formData.append(parentKey, value);
      }
    },

    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {

          for(var k in this.types)
            if(this.temp.type == this.types[k].id)
               this.temp.thumbnail = this.types[k].image

          const formData = new FormData()
          for(var k in this.temp)
            formData.append(k, this.temp[k])
      //     formData.append('logo', this.files.logo)
      //     formData.append('thumbnail', this.temp.type+'.png')//this.files.thumbnail)
      //     formData.append('name', this.temp.name)
      //     formData.append('user_name', this.temp.user_name)
      //       formData.append('lat', this.temp.lat)
      // formData.append('long', this.temp.long)
      // formData.append('type', this.temp.type)
      //     formData.append('email', this.temp.email)
      //     formData.append('address', this.temp.address)
      //     formData.append('mobile', this.temp.mobile)
      //     formData.append('password', this.temp.password)
      //     formData.append('shop_name', this.temp.name)//this.temp.shop_name)
      //     formData.append('shop_address', this.temp.shop_address)
      //     formData.append('shopping_mall_name', this.temp.shopping_mall_name)
      //     formData.append('whatsApp', this.temp.whatsApp)
      //     formData.append('level', this.temp.level)
      // formData = this.buildFormData(formData, this.temp)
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
      // this.temp.shopping_mall_name = row.shopping_mall_id
      // this.temp.level = row.shopping_mall_level_id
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
.devboard {
  width: 100%;
  height: 1080px;
  background-color: #34495e;
  color: white;
}

.el-collapse-item__header {
  background-color: #5cb3ff;
  border-radius: 0px;
  margin-top: 4px;
}
.el-collapse-item-title-custom {
  text-align: center;
  width: 100%;
  color: white;
  font-size: medium;
}

.card {
  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
  transition: 0.3s;
  width: 300px;
  height: 480px;
  border-radius: 5px;
  float: left;
  margin-left: 50px;
  margin-top: 10px;
  /* margin-bottom: 10px; */
  background-color: #6d7b8d;

  /* border: 0px; */
}

.card:hover {
  box-shadow: 0 20px 30px 0 rgba(0, 0, 0, 0.2);
}

img {
  border-radius: 20px 20px 20px 20px;
}

.image-card-1 {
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
  background-color: #6d7b8d;
  border: none;
  border-radius: 15px;
  box-shadow: 0 9px #999;
  margin-left: 10px;
  margin-top: 10px;
}

.button:hover {
  background-color: #34495e;
}

.button:active {
  background-color: #0020c2;
  box-shadow: 0 5px #666;
  transform: translateY(4px);
}

.button-div-1 {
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
  background-color: #0c090a;
  box-shadow: 0 5px 10px rgba(0, 0, 0, 0.15);
}
.my-button-1:hover {
  background: #0020c2;
}

.el-button-status-1 {
  position: absolute;
  width: 180px;
  top: 830px;
  left: 85px;
  background-color: #6d7b8d;
  background: #6d7b8d;
  border: none;
  /* margin-left: 50px; */
}
.el-button-status-1:hover {
  background: #0020c2;
}

.el-button-status-2 {
  position: absolute;
  width: 180px;
  top: 830px;
  left: 285px;
  background-color: #6d7b8d;
  background: #6d7b8d;
  border: none;
  /* margin-left: 100px; */
}
.el-button-status-2:hover {
  background: #0020c2;
}

/* --------------***********---------------- */

/* --------------------------********************---------------------------- */

.onoffswitch {
  position: relative;
  width: 90px;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
}
.onoffswitch-checkbox {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.onoffswitch-label {
  display: block;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid #999999;
  border-radius: 20px;
}
.onoffswitch-inner {
  display: block;
  width: 200%;
  margin-left: -100%;
  transition: margin 0.3s ease-in 0s;
}
.onoffswitch-inner:before,
.onoffswitch-inner:after {
  display: block;
  float: left;
  width: 50%;
  height: 30px;
  padding: 0;
  line-height: 30px;
  font-size: 14px;
  color: white;
  font-family: Trebuchet, Arial, sans-serif;
  font-weight: bold;
  box-sizing: border-box;
}
.onoffswitch-inner:before {
  content: "Open";
  padding-left: 10px;
  background-color: #82c91e;
  color: #ffffff;
}
.onoffswitch-inner:after {
  content: "Closed";
  padding-right: 10px;
  background-color: #999999;
  color: #eeeeee;
  text-align: right;
}
.onoffswitch-switch {
  display: block;
  width: 18px;
  margin: 6px;
  background: #ffffff;
  position: absolute;
  top: 0;
  bottom: 0;
  right: 56px;
  border: 2px solid #999999;
  border-radius: 20px;
  transition: all 0.3s ease-in 0s;
}
.onoffswitch-checkbox:checked + .onoffswitch-label .onoffswitch-inner {
  margin-left: 0;
}
.onoffswitch-checkbox:checked + .onoffswitch-label .onoffswitch-switch {
  right: 0px;
}

.offonswitch-1 {
  margin-left: 100px;
}
</style>