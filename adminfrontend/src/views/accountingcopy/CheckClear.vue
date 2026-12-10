<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreate">{{ $t('table.add') }}</el-button>
      <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button>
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
      <el-table-column :label="$t('table.id')" sortable="custom" align="center" width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Date')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.created_at }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Bank Name')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.transaction_head.BankName }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Bank Account Name')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.transaction_head.BankAccountName }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Bank Account Number')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.transaction_head.BankAccountNumber }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Check Number')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.transaction_head.CheckNumber }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Remarks')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.transaction_head.Remarks }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Amount')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.amount }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('table.actions')" align="center" width="180" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" @click="handleUpdate(scope.row)">Clear Check</el-button>
          <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
        </template>
      </el-table-column>
    </el-table>

    <pagination :data="list" style="float:right;margin-top: 15px;" @pagination-change-page="getCustomerType"/>

    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="250px" style=" margin-left:50px;">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>

        <el-form-item :label="$t('Select Type')" prop="type">
          <el-select v-model="temp.type" placeholder="Select type">
            <el-option
              v-for="item in types"
              :key="item.id"
              :label="item.name"
              :value="item.name"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Select Nominal Account')" prop="creditAccount">
          <el-select v-model="temp.creditAccount" placeholder="Select Nominal Account">
            <el-option
              v-for="item in assetNominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="checkClear()">{{ $t('table.confirm') }}</el-button>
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
import { getCheckClearLists, getAssetNominalAccounts, checkClear } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'

export default {
  name: 'CheckClear',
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
      assetNominalAccounts: null,
      tableKey: 0,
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
      temp: {
        id: undefined,
        importance: 1,
        remark: '',
        timestamp: new Date(),
        title: '',
        type: '',
        status: 'published'
      },
      types: [
        {
          id: 1,
          name: 'sales'
        },
        {
          id: 2,
          name: 'purchase'
        }
      ],
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        create: 'Create'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        creditAccount: [{ required: true, message: 'CreditAccount is required', trigger: 'change' }],
        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        title: [{ required: true, message: 'title is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  created() {
    this.getCheckClearLists()
    this.getAssetNominalAccounts()
  },
  methods: {

    getAssetNominalAccounts() {
      setTimeout(() => {
        this.loading = false
        getAssetNominalAccounts().then(response => {
          this.assetNominalAccounts = response.data.data
        })
        this.listLoading = false
      }, 2 * 1000)
    },
    getCheckClearLists(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.listLoading = true
      getCheckClearLists(page).then(response => {
        this.list = response.data
        this.listLoading = false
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
    checkClear() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"id":"' + this.temp.id + '","type":"' + this.temp.type + '","creditAccount":"' + this.temp.creditAccount + '"}'
          checkClear(data).then(() => {
            this.getCheckClearLists()
            this.dialogFormVisible = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved ',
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
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"name":"' + this.temp.name + '","description":"' + this.temp.description + '"}'
          updateCustomerType(data, this.temp.id).then(() => {
            this.getCustomerType()
            this.dialogFormVisible = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved ',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleDelete(row) {
      this.$notify({
        title: 'Success',
        message: 'Successfully Saved ',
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
