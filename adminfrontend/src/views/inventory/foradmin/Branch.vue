<template>
  <div class="app-container">
    <div class="filter-container">
      <span>Select Merchant: </span>
      <adminselectmerchant @change="merhantselected" :working="working"></adminselectmerchant>
      <el-button v-if="merchantselected_id > 0" class="filter-item" style="float: right;" type="primary" icon="el-icon-edit" @click="handleCreate">{{ $t('table.add') }}</el-button>      
      <div style="width: 300px;float:right;margin-right: 4px;" class="filter-item">
      <el-input v-if="merchantselected_id > 0" :placeholder="$t('table.title')" v-model="search"  @keyup.enter.native="handleFilter">
        <el-button slot="append" v-waves  type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
      </el-input>
      </div>
      <!-- <el-input :placeholder="$t('Search here')" v-model="search" style="width: 200px;" class="filter-item" suffix-icon="el-icon-search" />
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreate">{{ $t('table.add') }}</el-button>
      <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button> -->
    </div>

    <el-table
      v-if="merchantselected_id > 0"
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('Name')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Description')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.description }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Address')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.address }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('City')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.city }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('State')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.state !=='undefined' && scope.row.state !==null">{{ scope.row.state }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Zipcode')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.zipcode !=='undefined' && scope.row.zipcode !=='null'">{{ scope.row.zipcode }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Phone')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.phone }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Email')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.email !=='undefined' && scope.row.email !==null">{{ scope.row.email }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Contact Person')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.contact_person }}</span>
        </template>
      </el-table-column>
      <el-table-column v-if="this.$store.getters.roles.includes('shopowner')" :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <el-button :disabled ="scope.row.name === 'MAIN BRANCH'" type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination :data="list" style="float:right;margin-top: 15px;" @pagination-change-page="getBranch"/>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>        
        <el-form-item :label="$t('Name')" prop="name">
          <el-input :readonly="temp.name == 'MAIN BRANCH' && dialogStatus !='create' " v-model="temp.name" placeholder="Name"/>
        </el-form-item>
        <el-form-item :label="$t('Description')" prop="description">
          <el-input v-model="temp.description" placeholder="Description"/>
        </el-form-item>
        <el-form-item :label="$t('Address')" prop="address">
          <el-input v-model="temp.address" placeholder="address"/>
        </el-form-item>
        <el-form-item :label="$t('City')" prop="city">
          <el-input v-model="temp.city" placeholder="city"/>
        </el-form-item>
        <el-form-item :label="$t('State')" prop="state">
          <el-input v-model="temp.state" placeholder="state"/>
        </el-form-item>
        <el-form-item :label="$t('Zip Code')" prop="zipcode">
          <el-input v-model="temp.zipcode" placeholder="zipcode"/>
        </el-form-item>
        <el-form-item :label="$t('Phone')" prop="phone">
          <el-input v-model="temp.phone" placeholder="phone"/>
        </el-form-item>
        <el-form-item :label="$t('Email')" prop="email">
          <el-input v-model="temp.email" placeholder="email"/>
        </el-form-item>
        <el-form-item :label="$t('Contact Person')" prop="contact_person">
          <el-input v-model="temp.contact_person" placeholder="contact_person"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

    <el-dialog :visible.sync="dialogPvVisible" title="Reading statistics">
      <el-table :data="pvData" border fit highlight-current-row style="width: 100%">
        <el-table-column prop="key" label="Channel"/>
        <el-table-column prop="pv" label="Pv"/>
      </el-table>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogPvVisible = false">{{ $t('table.confirm') }}</el-button>
      </span>
    </el-dialog>

  </div>
</template>

<script>
import { getBranch, fetchPv, createBranch, updateBranch } from '@/api/inventory'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import {getToken , getusertype} from '@/utils/auth'
import {postJson} from '@/api/general'
import {getShopOwner} from '@/api/login'
import adminselectmerchant from '@/views/components/adminselectmerchant'

export default {
  name: 'ProductType',
  components: { pagination, adminselectmerchant },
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
      merchantselected_id:0,
      working:true,
      merchant:{},
      tableKey: 0,
      search: '',
      list: [],
      total: 0,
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
      is_admin:false,
      userinfo:{
        id:null,
        token:getToken(),
        name:''
      },
      temp: {
        id: undefined,
        importance: 1,
        remark: '',
        timestamp: new Date(),
        title: '',
        type: '',
        status: 'published'
      },
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        create: 'Create'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        description: [{ required: true, message: 'description is required', trigger: 'blur' }],
        address: [{ required: true, message: 'address is required', trigger: 'blur' }],
        city: [{ required: true, message: 'city is required', trigger: 'blur' }],
        phone: [{ required: true, message: 'phone is required', trigger: 'blur' }],
        contact_person: [{ required: true, message: 'contact_person is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  computed: {

  },
  created() {
   // this.getme()
    console.log('roles',this.$store.getters.roles)
  },
  methods: {
    merhantselected(merchant){
      if(merchant.id && merchant.id > 0){
        this.merchant = merchant
        this.merchantselected_id=merchant.id
        this.userinfo.token = merchant.email
        this.working = true
        this.search = ""
        this.getBranch()
      }
      else{
        this.merchant={}
        this.merchantselected_id=0
        this.userinfo.token=null
      }
      console.log(merchant)
    },
    getme(){
      getShopOwner(this.userinfo).then(response=>{
        this.merchant= response.data.data
        this.getBranch()
      })
    },
    getBranch(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.loading = false
      var data = '&merchant_id='+this.merchant.id
      if(this.search != null && this.search!=" " && this.search.length > 0)
        data = data+"&search="+this.search
      getBranch(page+data).then(response => {
        console.log(response.data.data)
        this.list = response.data.data
        setTimeout(() => {
          this.listLoading = false
          this.working = false
        }, 1.5 * 1000)
      })
    },
    handleFilter() {
      //this.listQuery.page = 1
      //this.getCustomerType()
      this.getBranch(1)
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
        merchant_id: this.merchant.id,
        id: undefined,
        importance: 1,
        remark: '',
        timestamp: new Date(),
        title: '',
        status: 'published',
        type: ''
      }
    },
    handleCreate() {
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.zipcode === 'undefined' ? null : this.temp.zipcode;
          var data = '{"name":"' +
            this.temp.name + '","description":"' + this.temp.description + '","address":"' +
            this.temp.address + '","city":"' + this.temp.city + '","state":"' + this.temp.state + '","zipcode":"' +
            this.temp.zipcode + '","phone":"' + this.temp.phone + '","email":"' + this.temp.email + '","contact_person":"' +
            this.temp.contact_person + '","merchant_id":"' +
            this.temp.merchant_id + '"}'
          createBranch(data).then(() => {
            this.getBranch()
            this.dialogFormVisible = false
            this.$notify({
              title: 'Saved',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleUpdate(row) {
      this.temp = Object.assign({}, row) // copy obj
      if(row.state === 'undefined' || row.state === null) {
        this.temp.state = '';
      }
      if(row.email === 'undefined' || row.email === null) {
        this.temp.email = '';
      }
      if(row.zipcode === 'undefined' || row.zipcode === null) {
        this.temp.zipcode = '';
      }
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.zipcode === 'undefined' ? null : this.temp.zipcode;
          var data = '{"name":"' +
            this.temp.name + '","description":"' + this.temp.description + '","address":"' +
            this.temp.address + '","city":"' + this.temp.city + '","state":"' + this.temp.state + '","zipcode":"' +
            this.temp.zipcode + '","phone":"' + this.temp.phone + '","email":"' + this.temp.email + '","contact_person":"' +
            this.temp.contact_person + '"}'
          console.log(data)
          updateBranch(data, this.temp.id).then(() => {
            this.getBranch()
            this.dialogFormVisible = false
            this.$notify({
              title: 'Saved',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleDelete(row) {
      this.$notify({
        title: 'Saved',
        message: 'Successfully Saved',
        type: 'success',
        duration: 2000
      })
      const index = this.list.indexOf(row)
      this.list.splice(index, 1)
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
