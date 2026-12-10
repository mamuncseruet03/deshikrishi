<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input :placeholder="$t('Search here')" v-model="search" style="width: 200px;" class="filter-item" suffix-icon="el-icon-search" />
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreate">{{ $t('table.add') }}</el-button>
      <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button>
    </div>

    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list"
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
      <el-table-column :label="$t('Phone')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.phone !=='undefined' && scope.row.phone !=='null'">{{ scope.row.phone }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Mobile')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.mobile }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Branches')" min-width="150px">
        <template slot-scope="scope">
          <span v-for="branch in scope.row.branches">
            <el-tag type="success" style="margin-bottom: 5px;">{{ branch.name }}</el-tag>
            <!--<el-button plain></el-button>-->
          </span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('address_1')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.address_1 }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('address_2')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.address_2 !=='undefined' && scope.row.address_2 !=='null'">{{ scope.row.address_2 }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('city')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.city }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('state')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.state !=='undefined' && scope.row.state !=='null'">{{ scope.row.state }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('pin')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.pin }}</span>
        </template>
      </el-table-column>
      <el-table-column v-if="this.$store.getters.roles.includes('super_admin')" :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page" :limit.sync="listQuery.limit" @pagination="getProductType" />

    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="90px" style="width: 400px; margin-left:50px;">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>

        <el-form-item :label="$t('Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Name"/>
        </el-form-item>
        <el-form-item :label="$t('Description')" prop="description">
          <el-input v-model="temp.description" placeholder="Description"/>
        </el-form-item>
        <el-form-item :label="$t('phone')" prop="phone">
          <el-input v-model="temp.phone" placeholder="phone"/>
        </el-form-item>
        <el-form-item :label="$t('mobile')" prop="mobile">
          <el-input v-model="temp.mobile" placeholder="mobile"/>
        </el-form-item>
        <el-form-item :label="$t('address_1')" prop="address_1">
          <el-input v-model="temp.address_1" placeholder="address_1"/>
        </el-form-item>
        <el-form-item :label="$t('address_2')" prop="address_2">
          <el-input v-model="temp.address_2" placeholder="address_2"/>
        </el-form-item>
        <el-form-item :label="$t('city')" prop="city">
          <el-input v-model="temp.city" placeholder="city"/>
        </el-form-item>
        <el-form-item :label="$t('state')" prop="state">
          <el-input v-model="temp.state" placeholder="state"/>
        </el-form-item>
        <el-form-item :label="$t('pin')" prop="pin">
          <el-input v-model="temp.pin" placeholder="pin"/>
        </el-form-item>
        <el-form-item :label="$t('Branch')" prop="currentBranch">
          <!--          {{ temp.branches }}-->
          <el-select v-model="currentBranch" multiple filterable placeholder="Select Branch" @change="pushCurrentBranch" style="width: 100%">
            <el-option
              v-for="item in branches"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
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
import { getWarehouse, getBranch, createWarehouse, updateWarehouse } from '@/api/inventory'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination

export default {
  name: 'ProductType',
  components: { Pagination },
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
      branches: [],
      currentBranch: [],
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
      temp: {
        currentBranch: []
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
        name: [{ required: true, message: 'Namr is required', trigger: 'change' }],
        description: [{ required: true, message: 'Description is required', trigger: 'change' }],
        mobile: [{ required: true, message: 'Mobile is required', trigger: 'change' }],
        address_1: [{ required: true, message: 'Address_1 is required', trigger: 'change' }],
        city: [{ required: true, message: 'City is required', trigger: 'change' }],
        pin: [{ required: true, message: 'Pin is required', trigger: 'change' }],
        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        title: [{ required: true, message: 'title is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  computed: {

  },
  created() {
    this.getWarehouse()
    this.getBranch()
  },
  methods: {
    getWarehouse() {
      this.loading = false
      getWarehouse().then(response => {
        console.log(response.data.data)
        this.list = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getBranch() {
      this.loading = true
      getBranch().then(response => {
        this.branches = response.data.data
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
      }
    },
    handleCreate() {
      this.resetTemp()
      this.temp.currentBranch = null
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },

    pushCurrentBranch() {
      this.temp.currentBranch = this.currentBranch
    },
    createData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{' +
            '"name":"' + this.temp.name + '",' +
            '"description":"' + this.temp.description + '",' +
            '"description":"' + this.temp.description + '",' +
            '"phone":"' + this.temp.phone + '",' +
            '"mobile":"' + this.temp.mobile + '",' +
            '"address_1":"' + this.temp.address_1 + '",' +
            '"address_2":"' + this.temp.address_2 + '",' +
            '"city":"' + this.temp.city + '",' +
            '"state":"' + this.temp.state + '",' +
            '"branch_id":"' + this.temp.currentBranch + '",' +
            '"pin":"' + this.temp.pin + '"}'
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

      if(row.state === 'undefined' || row.state === 'null') {
        this.temp.state = ''
      }
      if(row.address_2 === 'undefined' || row.address_2 === 'null') {
        this.temp.address_2 = ''
      }
      if(row.phone === 'undefined' || row.phone === 'null') {
        this.temp.phone = ''
      }
      this.$notify({
        title: 'Alert',
        message: 'Coming Soon',
        type: 'success',
        duration: 2000
      })
      // this.temp = Object.assign({}, row) // copy obj
      // this.dialogStatus = 'update'
      // this.dialogFormVisible = true
      // this.$nextTick(() => {
      //   this.$refs['dataForm'].clearValidate()
      // })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{' +
            '"name":"' + this.temp.name + '",' +
            '"description":"' + this.temp.description + '",' +
            '"phone":"' + this.temp.phone + '",' +
            '"mobile":"' + this.temp.mobile + '",' +
            '"address_1":"' + this.temp.address_1 + '",' +
            '"address_2":"' + this.temp.address_2 + '",' +
            '"city":"' + this.temp.city + '",' +
            '"state":"' + this.temp.state + '",' +
            '"branch_id":"' + this.temp.branches + '",' +
            '"pin":"' + this.temp.pin + '"}'
          console.log(data)
          updateWarehouse(data, this.temp.id).then(() => {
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
        title: 'Alert',
        message: 'Coming Soon',
        type: 'success',
        duration: 2000
      })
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
