<template>
  <div class = "app-container">
    <div class="filter-container">
      <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"  clearable @clear="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-plus" @click="handleCreate">Add New</el-button>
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
      <el-table-column :label="$t('Shopping Mall Name')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.shopping_mall.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Level')" min-width="250px">
        <template slot-scope="scope">
          <span v-for="level in scope.row.shopping_mall.levels">{{ level.id === scope.row.shopping_mall_level_id ? level.name:'' }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Service Name')" min-width="200px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Service Type')" min-width="200px">
        <template slot-scope="scope">
          <span>{{ typesidnamearray[scope.row.type]}}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Lon')" min-width="150px">
        <template slot-scope="scope">
          <span>{{scope.row.long}}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Lat')" min-width="250px">
        <template slot-scope="scope">
          <span>{{scope.row.lat}}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Thumbnail')" min-width="250px">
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
    </el-table>
    <pagination style="float:right;margin-top: 15px;" :data="list" @pagination-change-page="getMerchants"></pagination>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
<!--      {{ temp }}-->
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('Shopping Mall Name')" prop="shopping_mall_name">
          <el-select v-model="temp.shopping_mall_name" clearable placeholder="Select" @change="fillShoppingMallLevels(temp.shopping_mall_name)" @clear="clearLevels">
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
          <el-select v-model="temp.level" clearable placeholder="Select">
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
import { getMallItemss, getMerchants, createMerchant, updateMerchant, deleteMerchant, getShoppingMall } from '@/api/merchant'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'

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
      tableKey: 0,
      list: null,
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
        title: '',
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
      types:[
        {id: "toilet", name:"Toilet", image:""},
        {id: "lift", name:"Lift", image:"liftpng.png"},
        {id: "moshjid", name:"Moshjid", image:"mosque.png"},
        {id: "babyfeeding", name:"Baby Feeding", image:"babyfeed.png"},
        {id: "fireexit", name:"Fire Exit", image:""},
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
    this.getMerchants()
    this.getShoppingMall()
  },
  methods: {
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
      var qr = page
      if(this.search.length > 0)
       qr = qr + '&search='+this.search
      this.loading = false
      getMallItemss('notshop', qr).then(response => {
        // console.log(response.data.Items)
        this.list = response.data.data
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
      if(this.listQuery.title.length > 0){
        this.search = this.listQuery.title
      }
      else{this.search = ''}
      this.getMerchants(1)
      //this.getCustomerType()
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
      this.levels = null
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createData() {
      const formData = new FormData()
      this.temp.user_name = Date.now()
      this.temp.email = Date.now()+'@a.b'
      //this.typeimageurl
      formData.append('logo', this.files.logo)
      formData.append('thumbnail', this.temp.type+'.png')//this.files.thumbnail)
      formData.append('name', this.temp.name)
      formData.append('user_name', this.temp.user_name)
      formData.append('lat', this.temp.lat)
      formData.append('long', this.temp.long)
      formData.append('type', this.temp.type)
      formData.append('email', this.temp.email)
      formData.append('address', this.temp.address)
      formData.append('mobile', this.temp.mobile)
      formData.append('password', this.temp.password)
      formData.append('shop_name', this.temp.name)//this.temp.shop_name)
      formData.append('shop_address', this.temp.shop_address)
      formData.append('shopping_mall_name', this.temp.shopping_mall_name)
      formData.append('shopping_mall_id', this.temp.shopping_mall_name)
      formData.append('mall_type', 'mall')
      formData.append('whatsApp', this.temp.whatsApp)
      formData.append('level', this.temp.level)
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
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const formData = new FormData()
          formData.append('logo', this.files.logo)
          formData.append('thumbnail', this.temp.type+'.png')//this.files.thumbnail)
          formData.append('name', this.temp.name)
          formData.append('user_name', this.temp.user_name)
            formData.append('lat', this.temp.lat)
      formData.append('long', this.temp.long)
      formData.append('type', this.temp.type)
          formData.append('email', this.temp.email)
          formData.append('address', this.temp.address)
          formData.append('mobile', this.temp.mobile)
          formData.append('password', this.temp.password)
          formData.append('shop_name', this.temp.name)//this.temp.shop_name)
          formData.append('shop_address', this.temp.shop_address)
          formData.append('shopping_mall_name', this.temp.shopping_mall_name)
          formData.append('shopping_mall_id', this.temp.shopping_mall_name)
          
          formData.append('whatsApp', this.temp.whatsApp)
          formData.append('level', this.temp.level)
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
      this.temp.level = row.shopping_mall_level_id
      this.levels = row.shopping_mall.levels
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
