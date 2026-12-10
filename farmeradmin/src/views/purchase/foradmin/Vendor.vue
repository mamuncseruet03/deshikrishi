<template>
  <div class="app-container">    
    <div class="filter-container" >
      <span>Select Merchant: </span>
      <adminselectmerchant @change="merhantselected" :working="working"></adminselectmerchant>
      <el-button v-if="merchantselected_id > 0" class="filter-item" style="float: right;" type="primary" icon="el-icon-edit" @click="handleCreate">{{ $t('table.add') }}</el-button>      
      <div style="width: 300px;float:right;margin-right: 4px;" class="filter-item">
      <el-input v-if="merchantselected_id > 0" :placeholder="$t('table.title')" v-model="listQuery.title"  @keyup.enter.native="handleFilter">
        <el-button slot="append" v-waves  type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
      </el-input>
      </div>
      
      
      <!-- <el-button v-if="merchantselected_id > 0" v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button> -->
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
      <el-table-column :label="$t('table.id')" prop="VendorId" sortable="custom" align="center" width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Vendor Name')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Vendor Type')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.type.name }}</span>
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
          <span v-if="scope.row.state !=='undefined' && scope.row.state !=='null'">{{ scope.row.state }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('ZipCode')" min-width="150px">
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
          <span v-if="scope.row.email !=='undefined' && scope.row.email !=='null'">{{ scope.row.email }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Contact Person')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.contact_person }}</span>
        </template>
      </el-table-column>
      <el-table-column v-if="this.$store.getters.roles.includes('super_admin')" :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
        </template>
      </el-table-column>
    </el-table>

    <pagination style="float:right;margin-top: 15px;" :data="list" @pagination-change-page="getVendor"></pagination>

    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="120px" style="width: 400px; margin-left:50px;">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>
        <el-form-item :label="$t('Vendor Type')" prop="vendor_type_id">
          <el-select v-model="temp.vendor_type_id" placeholder="Select Vendor Type" style="width: 100%">
            <el-option>
              <el-button type="text" icon="el-icon-plus" @click="handleCreateType">Add New Type</el-button>
            </el-option>
            <el-option
              v-for="item in vendorTypes"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Supplier Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Supplier Name"/>
        </el-form-item>
        <el-form-item :label="$t('Address')" prop="address">
          <el-input v-model="temp.address" placeholder="Address"/>
        </el-form-item>
        <el-form-item :label="$t('City')" prop="city">
          <el-input v-model="temp.city" placeholder="City"/>
        </el-form-item>
        <el-form-item :label="$t('State')" prop="state">
          <el-input v-model="temp.state" placeholder="State"/>
        </el-form-item>
        <el-form-item :label="$t('ZipCode')" prop="zipcode">
          <el-input v-model="temp.zipcode" placeholder="ZipCode"/>
        </el-form-item>
        <el-form-item :label="$t('Phone')" prop="phone">
          <el-input v-model="temp.phone" placeholder="Phone"/>
        </el-form-item>
        <el-form-item :label="$t('Email')" prop="email">
          <el-input v-model="temp.email" placeholder="Email"/>
        </el-form-item>
        <el-form-item :label="$t('ContactPerson')" prop="contact_person">
          <el-input v-model="temp.contact_person" placeholder="Contact Person"/>
        </el-form-item>        
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

    <el-dialog :title="textMap[dialogStatusType]" :visible.sync="dialogFormVisibleType">
      <el-form ref="dataFormType" :rules="rulesType" :model="tempType" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="tempType.id" placeholder="VendorTypeId"/>
        </el-form-item>

        <el-form-item :label="$t('VendorType Name')" prop="name">
          <el-input v-model="tempType.name" placeholder="VendorType Name" :disabled="!dialogFormEnableType"/>
        </el-form-item>
        <el-form-item :label="$t('Description')" prop="description">
          <el-input v-model="tempType.description" placeholder="Description" :disabled="!dialogFormEnableType"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleType = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatusType==='create'?createDataType():updateDataType()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>
import { getVendor, getVendorType, createVendor, updateVendor, createVendorType, updateVendorType  } from '@/api/purchase'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import {getToken} from '@/utils/auth'
import adminselectmerchant from '@/views/components/adminselectmerchant'

export default {
  name: 'Customer',
  working:false,
  components: { adminselectmerchant, pagination },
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
      merchant:{},
      tableKey: 0,
      list: {},
      vendorTypes: [],
      total: 0,
      listLoading: true,
      token:null,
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
        id: undefined,
        importance: 1,
        remark: '',
        timestamp: new Date(),
        title: '',
        type: '',
        status: 'published'
      },
      tempType:{},

      dialogFormVisible: false,
      dialogStatus: '',
      dialogStatusType:'',
      dialogFormVisibleType: false,
      dialogFormEnableType:true,
      textMap: {
        update: 'Edit',
        create: 'Create'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        address: [{ required: true, message: 'Address is required', trigger: 'blur' }],
        city: [{ required: true, message: 'City is required', trigger: 'blur' }],
        phone: [{ required: true, message: 'Phone is required', trigger: 'blur' }],
        contact_person: [{ required: true, message: 'ContactPerson is required', trigger: 'blur' }],
        vendor_type_id: [{ required: true, message: 'Vendor Type is required', trigger: 'blur' }]
      },
      rulesType: {
        description: [{ required: true, message: 'Description is required', trigger: 'blur' }],
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],        
      },
      downloadLoading: false,
      merchantselected_id:0,
      working:true,
      search:'',
    }
  },
  created() {
    this.token = getToken()
    
  },
  mounted(){
    
  },
  methods: {
    createDataType() {
      this.$refs['dataFormType'].validate((valid) => {
        if (valid) {
          var data = '{"name":"' + this.tempType.name + '","description":"' + this.tempType.description + '","token":"' + this.token + '"}'
          createVendorType(data).then(res => {
            this.getVendorType(res.data.id)
            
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
    merhantselected(merchant){
      if(merchant.id && merchant.id > 0){
        this.merchant = merchant
        this.merchantselected_id=merchant.id
        this.token = merchant.email
        this.working = true
        this.listQuery.title = ""
        this.search = ""
        this.getVendor()
        this.getVendorType()        
      }
      else{
        this.merchant={}
        this.merchantselected_id=0
        this.token=null
      }
      console.log(merchant)
    },
    handleCreateType() {
      this.resetTempType()
      this.dialogStatusType = 'create'
      this.dialogFormEnableType = true
      this.dialogFormVisibleType = true
      this.$nextTick(() => {
        this.$refs['dataFormType'].clearValidate()
      })
    },
    resetTempType(){
      this.temp = {
        id: undefined,
        name: null,
        description:null
      }
    },
    getVendor(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.listLoading = true
      var data = page+'&token='+this.token
      if(this.search != null && this.search!=" " && this.search.length > 0)
        data = data+"&search="+this.search
      getVendor(data).then(response => {
        console.log(response.data.data)
        this.list = response.data
        setTimeout(() => {
          this.listQuery.title = this.search
          this.listLoading = false
          this.working = false
        }, 1.5 * 1000)
      })
    },
    getVendorType(selectid=0) {
      //this.listLoading = true
      if(selectid > 0)
        this.dialogFormEnableType = false
      getVendorType('all&token='+this.token).then(response => {
        console.log(response.data)
        this.vendorTypes = response.data
        if(selectid > 0){
          this.temp.vendor_type_id = selectid
          this.dialogFormVisibleType = false
          this.dialogFormEnableType = true
        }
        setTimeout(() => {
         // this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    handleFilter() {
      this.listQuery.page = 1
      this.search = this.listQuery.title
      this.getVendor(1)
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
          this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
          var data = '{"name":"'
            +this.temp.name+'","address":"'+this.temp.address+'","city":"'
            +this.temp.city+'","state":"'+this.temp.state+'","zipcode":"'
            +this.temp.zipcode+'","phone":"'+this.temp.phone+'","email":"'
            +this.temp.email+'","vendor_type_id":"'
            +this.temp.vendor_type_id+'","contact_person":"'
            +this.temp.contact_person+'","token":"'
            +this.token+'"}'
          createVendor(data).then(() => {
            this.getVendor()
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
      this.dialogStatus = 'update'
      if(row.email === 'undefined' || row.email === 'null') {
        this.temp.email = ''
      }
      if(row.state === 'undefined' || row.state === 'null') {
        this.temp.state = ''
      }
      if(row.zipcode === 'undefined' || row.zipcode === 'null') {
        this.temp.zipcode = ''
      }
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"name":"'
            +this.temp.name+'","address":"'+this.temp.address+'","city":"'
            +this.temp.city+'","state":"'+this.temp.state+'","zipcode":"'
            +this.temp.zipcode+'","phone":"'+this.temp.phone+'","email":"'
            +this.temp.email+'","vendor_type_id":"'
            +this.temp.vendor_type_id+'","contact_person":"'
            +this.temp.contact_person+'","token":"'
            +this.token+'"}'
          updateVendor(data,this.temp.id).then(() => {
            this.getVendor()
            this.dialogFormVisible = false
            this.$notify({
              title: 'Saved',
              message: 'Successfully Updated',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleDelete(row) {
      this.$notify({
        title: '成功',
        message: '删除成功',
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
