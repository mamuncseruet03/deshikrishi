<template>
  <div class="app-container">
    <h1 class="contents-header__title" >{{$t('inventoryWarehouses.header_title')}}</h1>
    <p class="contents-header__text" style=" margin-bottom: 15px;">{{$t('inventoryWarehouses.header_tag')}}</p>
    <div class="filter-container">
      <el-input :placeholder="$t('inventoryWarehouses.placeholder_search')" v-model="search" style="width: 200px;" class="filter-item" suffix-icon="el-icon-search" />
      <el-button class="filter-item" style="margin-left: 10px; background-color: #00b12c; color: white;"  icon="el-icon-edit" @click="handleCreate">{{ $t('inventoryWarehouses.button_add') }}</el-button>
      <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" style="background-color: #00b12c; color: white;" icon="el-icon-download" @click="handleDownload">{{ $t('inventoryWarehouses.button_export') }}</el-button>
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
      <el-table-column :label="$t('inventoryWarehouses.header_name')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('inventoryWarehouses.header_capacity')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.capacity }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('inventoryWarehouses.header_address')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.address }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('inventoryWarehouses.header_city')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.city }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('inventoryWarehouses.header_state')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.state !=='undefined' && scope.row.state !==null">{{ scope.row.state }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('inventoryWarehouses.header_zipcode')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.zipcode !=='undefined' && scope.row.zipcode !=='null'">{{ scope.row.zipcode }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('inventoryWarehouses.header_phone')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.phone }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('inventoryWarehouses.header_email')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.email !=='undefined' && scope.row.email !==null">{{ scope.row.email }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('inventoryWarehouses.header_contact')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.contact_person }}</span>
        </template>
      </el-table-column>
      <el-table-column v-if="this.$store.getters.roles.includes('shopowner')" :label="$t('inventoryWarehouses.header_actions')" align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('inventoryWarehouses.button_edit') }}</el-button>
          <el-button :disabled ="scope.row.name === 'MAIN WAREHOUSE'" type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('inventoryWarehouses.button_delete') }}</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination :data="list" style="float:right;margin-top: 15px;" @pagination-change-page="getWarehouse"/>
    <el-dialog :title="textMap[dialogStatus] == 'Create' ? $t('inventoryWarehouses.dialog_create'):$t('inventoryWarehouses.dialog_edit')" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>        
        <el-form-item :label="$t('inventoryWarehouses.dialog_name')" prop="name">
          <el-input :readonly="temp.name == 'MAIN WAREHOUSE' && dialogStatus !='create' " v-model="temp.name" :placeholder="$t('inventoryWarehouses.dialog_pholder_name')"/>
        </el-form-item>
        <el-form-item :label="$t('inventoryWarehouses.dialog_capacity')" prop="capacity">
          <el-input v-model="temp.capacity" :placeholder="$t('inventoryWarehouses.dialog_pholder_capacity')"/>
        </el-form-item>
        <el-form-item :label="$t('inventoryWarehouses.dialog_address')" prop="address">
          <el-input v-model="temp.address" :placeholder="$t('inventoryWarehouses.dialog_pholder_address')"/>
        </el-form-item>
        <el-form-item :label="$t('inventoryWarehouses.dialog_city')" prop="city">
          <el-input v-model="temp.city" :placeholder="$t('inventoryWarehouses.dialog_pholder_city')"/>
        </el-form-item>
        <el-form-item :label="$t('inventoryWarehouses.dialog_state')" prop="state">
          <el-input v-model="temp.state" :placeholder="$t('inventoryWarehouses.dialog_pholder_state')"/>
        </el-form-item>
        <el-form-item :label="$t('inventoryWarehouses.dialog_zipcode')" prop="zipcode">
          <el-input v-model="temp.zipcode" :placeholder="$t('inventoryWarehouses.dialog_pholder_zipcode')"/>
        </el-form-item>
        <el-form-item :label="$t('inventoryWarehouses.dialog_phone')" prop="phone">
          <el-input v-model="temp.phone" :placeholder="$t('inventoryWarehouses.dialog_pholder_phone')"/>
        </el-form-item>
        <el-form-item :label="$t('inventoryWarehouses.dialog_email')" prop="email">
          <el-input v-model="temp.email" :placeholder="$t('inventoryWarehouses.dialog_pholder_email')"/>
        </el-form-item>
        <el-form-item :label="$t('inventoryWarehouses.dialog_contact')" prop="contact_person">
          <el-input v-model="temp.contact_person" :placeholder="$t('inventoryWarehouses.dialog_pholder_contact')"/>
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
import { getWarehouse, fetchPv, createWarehouse, updateWarehouse } from '@/api/inventory'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import {getToken , getusertype} from '@/utils/auth'
import {postJson} from '@/api/general'
import {getShopOwner} from '@/api/login'

export default {
  name: 'ProductType',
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
      merchant:{},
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
    this.getme()
    console.log('roles',this.$store.getters.roles)
  },
  methods: {
    getme(){
      getShopOwner(this.userinfo).then(response=>{
        this.merchant= response.data.data
        this.getWarehouse()
      })
    },
    getWarehouse(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.loading = false
      getWarehouse(page+'&merchant_id='+this.merchant.id).then(response => {
        console.log(response.data.data)
        this.list = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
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
          createWarehouse(data).then(() => {
            this.getWarehouse()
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
          updateWarehouse(data, this.temp.id).then(() => {
            this.getWarehouse()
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

<style scoped>
.wrapper-warehouses{
    padding: 25px 25px 15px 15px;
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);
}
.wrapper-warehouses:hover{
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
