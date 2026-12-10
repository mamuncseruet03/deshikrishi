<template>
  <div class="app-container">
    <h3>{{ shopping_mall_name }} Shopping Mall</h3>
    <div class="filter-container">
      <el-input
        :placeholder="$t('table.title')"
        v-model="listQuery.title"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter">
        {{ $t('table.search')}}
      </el-button>
      <el-button
        class="filter-item"
        style="margin-left: 10px;"
        type="primary"
        icon="el-icon-plus"
        @click="handleCreate">
        Add Shop
      </el-button>
    </div>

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
          <h4 style="padding: 0px 25px;">Shop</h4>
          <div v-for="shop in list.data" :key="shop.id">
            <div v-if="level.id == shop.shopping_mall_level_id" class="card">
              <router-link :to="'/mallz/shop/details?id=' + shop.id">
                <img :src="shop.thumbnail" alt="Avatar" style="width:100%" class="image-card-1" />
              </router-link>
              <div class="container">
                <h5>
                  <b>Shopping Mall Level Id: {{ shop.shopping_mall_level_id }}</b>
                </h5>
                <h5>
                  <b>Shop Name: {{ shop.shop_name }}</b>
                </h5>
                <h5>
                  <b>Mall: {{ shop.shopping_mall.name }}</b>
                </h5>
                <h5>
                  <b>offday: {{ shop.shopping_mall.offday }}</b>
                </h5>
                <h5>
                  <b>Status: {{ shop.isActive == 1 ? 'active' : 'inactive' }}</b>
                </h5>
                <el-button type="primary" @click="handleUpdate(shop)">{{ $t('table.edit') }}</el-button>
                <el-button
                  type="primary"
                  @click="isActiveUpdate(shop, shop.isActive)">
                  {{ shop.isActive == 0 ? 'Active' : 'Inactive' }}
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
    <pagination
      style="float:right;margin-top: 15px;"
      :data="list"
      @pagination-change-page="getMerchants"
    ></pagination>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <!--      {{ temp }}-->
      <el-form
        ref="dataForm"
        :rules="rules"
        :model="temp"
        label-position="left"
        label-width="150px"
        style="width: 400px; margin-left:50px;"
      >
      <div v-if="temp.default_shop_type == null">
        <el-select v-model="selectedshoptype" @change="selectshoptype()" clearable placeholder="Select">
            <el-option
              v-for="item in default_shop_type"
              :key="item.id"
              :label="item.shop_type"
              :value="item.id">
            </el-option>
        </el-select>
      </div>
      <div v-else >
        <el-form-item :label="$t('Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Name" />
        </el-form-item>
        <el-form-item :label="$t('User Name')" prop="user_name">
          <el-input v-model="temp.user_name" placeholder="User Name" />
        </el-form-item>
        <el-form-item v-if="dialogStatus == 'create'" :label="$t('Password')" prop="password">
          <el-input v-model="temp.password" placeholder="Password" />
        </el-form-item>
        <el-form-item v-if="dialogStatus != 'create'" :label="$t('Password')">
          <el-input v-model="temp.password" type="password" placeholder="Password" />
        </el-form-item>
        <el-form-item :label="$t('Lat')" prop="lat">
          <el-input v-model="temp.lat" placeholder="Lat" />
        </el-form-item>
        <el-form-item :label="$t('Long')" prop="long">
          <el-input v-model="temp.long" placeholder="long" />
        </el-form-item>
        <el-form-item :label="$t('Email')" prop="email">
          <el-input v-model="temp.email" placeholder="Email" />
        </el-form-item>
        <el-form-item :label="$t('WhatsApp')" prop="whatsApp">
          <el-input v-model="temp.whatsApp" placeholder="WhatsApp" />
        </el-form-item>
        <el-form-item :label="$t('Mobile')" prop="mobile">
          <el-input v-model="temp.mobile" placeholder="Mobile" />
        </el-form-item>
        <el-form-item :label="$t('Address')" prop="address">
          <el-input v-model="temp.address" type="textarea" placeholder="Address" />
        </el-form-item>
        <el-form-item :label="$t('Shop Name')" prop="shop_name">
          <el-input v-model="temp.shop_name" type="textarea" placeholder="Shop Name" />
        </el-form-item>
        <el-form-item :label="$t('Shop Address')" prop="Shop Address">
          <el-input v-model="temp.shop_address" type="textarea" placeholder="Shop Address" />
        </el-form-item>
        <el-form-item :label="$t('Shopping Mall Name')" prop="shopping_mall_name">
          <el-input disabled v-model="temp.shopping_mall_name"></el-input>
        </el-form-item>

        <!-- <el-form-item :label="$t('Rent Date')" prop="rent_date">
            <el-input v-model="temp.rent_date"  placeholder="rent date"/>
        </el-form-item>-->

        <el-form-item :label="$t('Rent Date')" prop="rent_date">
        <el-col :span="11">
        <el-date-picker type="date" placeholder="Pick Rent date" v-model="temp.rent_date" ></el-date-picker>
        </el-col>
        </el-form-item>

        <el-form-item :label="$t('Monthly Rent')" prop="monthly_rent">
          <el-input v-model="temp.monthly_rent" placeholder="monthly rent" />
        </el-form-item>
        <el-form-item :label="$t('Advance Pament')" prop="advance_pament">
          <el-input v-model="temp.advance_pament" placeholder="advance pament" />
        </el-form-item>
        <!-- <el-form-item :label="$t('Advance Payment Date')" prop="advance_payment_date">
          <el-input v-model="temp.advance_payment_date" placeholder="advance payment date" />
        </el-form-item> -->

        <el-form-item :label="$t('Advance Payment Date')" prop="advance_payment_date">
        <el-col :span="11">
        <el-date-picker type="date" placeholder="Pick Advance Payment Date" v-model="temp.advance_payment_date" ></el-date-picker>
        </el-col>
        </el-form-item>


        <el-form-item :label="$t('Agreement Duration')" prop="agreement_duration">
          <el-input v-model="temp.agreement_duration" placeholder="agreement duration" />
        </el-form-item>

        <!-- <el-form-item :label="$t('Shopping Mall Name')" prop="shopping_mall_name">
            <el-input disabled v-model="shoppingmallname"></el-input>
        </el-form-item>-->
        <!--
          <el-select v-model="temp.shopping_mall_name" clearable placeholder="Select" @change="fillShoppingMallLevels(temp.shopping_mall_name)" @clear="clearLevels">
            <el-option
              v-for="item in shoppingMall"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
        </el-select>-->
        <!--          <el-input v-model="temp.shopping_mall_name" placeholder="Shopping Mall Name"/>-->
        <!-- </el-form-item> -->
        <el-form-item :label="$t('Shopping Mall Levels')" prop="level">
          <el-select v-model="temp.level" clearable placeholder="Select" @focus="shosedo()">
            <el-option v-for="item in levels" :key="item.id" :label="item.name" :value="item.id"></el-option>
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
            <el-button type="primary" size="mini" style="width: 120px;">
              Click to Upload
              <i class="el-icon-upload el-icon-right"></i>
            </el-button>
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
            <el-button type="primary" size="mini" style="width: 120px;">
              Click to Upload
              <i class="el-icon-upload el-icon-right"></i>
            </el-button>
          </el-upload>
        </el-form-item>
      </div>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button
          v-if="temp.default_shop_type != null"
          type="primary"
          @click="dialogStatus === 'create' ? createData() : updateData()"
        >{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { getMallItemss, getMerchants, createMerchant, updateMerchant, deleteMerchant, getShoppingMall } from '@/api/merchant'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import { getToken } from '@/utils/auth'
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
      url: {
        getiotdevice: "mallitems/iotdev/"
      },

      default_shop_type: [],
      tableKey: 0,
      list: { data: [] },
      shoppingMall: null,
      levels: null,
      roles: null,
      total: 0,
      selectedshoptype: [],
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
    // console.log('rolefond=',this.$getters.userinfo.role)
    //console.log("Nur")
    this.getdefaultshoptype()
    this.getMerchants()
    this.getiotdevice()
    // this.getShoppingMall()
  },
  methods: {
    selectshoptype(){
      this.temp.default_shop_type = this.selectedshoptype
    },
    getdefaultshoptype() {
      postJson('superadmin/shoptype/veiw', null,0 ).then(response => {
        console.log("Shop Types=", response.data)
        this.default_shop_type = response.data.shoptype
      })
    },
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
      console.log('fileeeeeeeeeeeees logo', this.files.logo)
    },
    handleCreateFileForThumbnail(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.thumbnail = file.raw
      console.log('fileeeeeeeeeeeees thunbnail', this.files.thumbnail)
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
      if (page > 0) { }
      else { page = 1 }
      this.loading = false
      getMallItemss('mallshop/' + getToken(), page + '&allshop=true').then(response => {
        // console.log(response.data.Items)
        this.list = response.data//.data
        // console.log(this.list);
        this.shoppingMall = response.data.mall[0]
        this.shopping_mall_name = response.data.mallname
        this.shoppingmallid = response.data.mallid
        this.levels = this.shoppingMall.levels
        if (this.levels.length < 1) { this.temp.level = undefined; }
        console.log('Log================', this.shoppingMall, this.levels, this.list);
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
      //this.levels = null
      this.resetTemp()
      this.temp.default_shop_type = null
      this.temp.mall_type = 'mall'
      this.selectedshoptype = null
      this.dialogStatus = 'create'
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
      formData.append('shop_address', this.temp.shop_address)
      formData.append('shop_name', this.temp.shop_name)
      formData.append('type', 'shop')

      formData.append('shopping_mall_name', this.shopping_mall_name)
      formData.append('shopping_mall_id', this.shoppingmallid)
      // formData.append('level', this.temp.level)
      formData.append('shopping_mall_level_id', this.temp.level)

      //26-9
      formData.append('rent_date', this.temp.rent_date)
      formData.append('monthly_rent', this.temp.monthly_rent)
      formData.append('advance_pament', this.temp.advance_pament)
      formData.append('advance_payment_date', this.temp.advance_payment_date)
      formData.append('agreement_duration', this.temp.agreement_duration)
      formData.append('shoptypeforattribute', this.temp.default_shop_type)



      formData.append('whatsApp', this.temp.whatsApp)

      this.listLoading = true
      console.log('data', formData, this.levels, this.shoppingmallid)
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
          formData.append('shopping_mall_name', this.shopping_mall_name)
          formData.append('whatsApp', this.temp.whatsApp)
          formData.append('type', 'shop')
          // formData.append('level', this.temp.level)
          formData.append('isActive', this.temp.isActive)

          formData.append('shopping_mall_id', this.shoppingmallid)
          // formData.append('level', this.temp.level)
          formData.append('shopping_mall_level_id', this.temp.level)

          //26-09
          formData.append('rent_date', this.temp.rent_date)
          formData.append('monthly_rent', this.temp.monthly_rent)
          formData.append('advance_pament', this.temp.advance_pament)
          formData.append('advance_payment_date', this.temp.advance_payment_date)
          formData.append('agreement_duration', this.temp.agreement_duration)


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
      console.log('row', row)
      // this.temp.shopping_mall_name = row
      this.temp = Object.assign({}, row) // copy obj
      this.temp.shopping_mall_name = row.shopping_mall_id
      this.temp.level = row.shopping_mall_level_id
      this.temp.default_shop_type = "update"
      // this.levels = null
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    isActiveUpdate(row, active_v) {


      console.log('row', row)
      // this.temp.shopping_mall_name = row
      this.temp = Object.assign({}, row) // copy obj
      if (active_v) this.temp.isActive = 0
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

      //26-09
      formData.append('rent_date', this.temp.rent_date)
      formData.append('monthly_rent', this.temp.monthly_rent)
      formData.append('advance_pament', this.temp.advance_pament)
      formData.append('advance_payment_date', this.temp.advance_payment_date)
      formData.append('agreement_duration', this.temp.agreement_duration)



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
