<template>
  <div class="app-container">
    <h1 class="contents-header__title">{{ $t('purchaseVendor.title') }}</h1>
    <p class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('purchaseVendor.tag') }}</p>
    <div class="filter-container">
      <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
      <el-button v-waves class="filter-item" style="background-color: #00b12c; color: white;" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
     <el-button class="filter-item" style="margin-left: 10px; background-color: #00b12c; color: white;" icon="el-icon-edit" @click="handleCreate">{{ $t('table.add') }}</el-button>
      <!-- <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button> -->
    </div>

    <el-table
      
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('purchaseVendor.tblFld1')" prop="VendorId" sortable="custom" align="center" width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseVendor.tblFld2')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseVendor.tblFld3')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.type.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseVendor.tblFld4')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.address }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseVendor.tblFld5')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.city }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseVendor.tblFld6')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.state !=='undefined' && scope.row.state !=='null'">{{ scope.row.state }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseVendor.tblFld7')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.zipcode !=='undefined' && scope.row.zipcode !=='null'">{{ scope.row.zipcode }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseVendor.tblFld8')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.phone }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseVendor.tblFld9')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.email !=='undefined' && scope.row.email !=='null'">{{ scope.row.email }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('purchaseVendor.tblFld10')" min-width="150px">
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
        <el-form-item :label="$t('Vendor Type')" prop="vendor_type_id">
          <el-select v-model="temp.vendor_type_id" placeholder="Select Vendor Type" style="width: 100%">            
            <el-option
              v-for="item in vendorTypes"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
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
import { getVendor, getVendorType, createVendor, updateVendor } from '@/api/purchase'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import {getToken} from '@/utils/auth'

export default {
  name: 'Customer',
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
        address: [{ required: true, message: 'Address is required', trigger: 'blur' }],
        city: [{ required: true, message: 'City is required', trigger: 'blur' }],
        phone: [{ required: true, message: 'Phone is required', trigger: 'blur' }],
        contact_person: [{ required: true, message: 'ContactPerson is required', trigger: 'blur' }],
        vendor_type_id: [{ required: true, message: 'Vendor Type is required', trigger: 'blur' }]
      },
      downloadLoading: false,
      search:'',
    }
  },
  created() {
    this.token = getToken()
    
  },
  mounted(){
    this.getVendor()
    this.getVendorType()
  },
  methods: {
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
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getVendorType() {
      this.listLoading = true
      getVendorType('all&token='+this.token).then(response => {
        console.log(response.data)
        this.vendorTypes = response.data
        setTimeout(() => {
          this.listLoading = false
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

<style scoped>
.wrapper-vendor{
    /* margin: 220px auto; */
    padding: 30px 30px 30px 30px;
    background-color: #fff;
    border-radius: 15px;
    /* box-shadow: 1px 1px 5px #cbced1, -1px -1px 5px rgb(231, 229, 229); */
    /* box-shadow: 1px 1px 5px #cbced1, -1px -1px 5px rgb(231, 229, 229); */
    box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);

}
.wrapper-vendor:hover{
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01,1.01,1.01);
  /* transition: all .3s cubic-bezier(0,0,.5,1); */
}
.contents-header__title {
    color: #000;
    font-size: 20px;
    font-weight: 700;
    line-height: 1;
}
.contents-header__text {
    color: #686868;
    font-size: 14px;
}
</style>
