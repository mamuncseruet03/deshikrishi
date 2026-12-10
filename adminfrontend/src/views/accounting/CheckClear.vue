<template>
  <div class="app-container">
    <h1 class="contents-header__title">{{ $t('accCheckClearing.title') }}</h1>
    <p class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('accCheckClearing.tag') }}</p>

    <div class="filter-container">
      <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
      <el-button v-waves class="filter-item background_color_button" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
      <el-button class="filter-item background_color_button" style="margin-left: 10px;" icon="el-icon-edit" @click="handleCreate">{{ $t('table.add') }}</el-button>
      <!-- <el-button v-waves :loading="downloadLoading" class="filter-item background_color_button"  icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button> -->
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
      <el-table-column :label="$t('accCheckClearing.tblCol1')" min-width="55px">
        <template slot-scope="scope">
          <span>{{ scope.row.created_at }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('accCheckClearing.tblCol2')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.transaction_head.BankName }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('accCheckClearing.tblCol3')" min-width="160px">
        <template slot-scope="scope">
          <span>{{ scope.row.transaction_head.BankAccountName }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('accCheckClearing.tblCol4')" min-width="170px">
        <template slot-scope="scope">
          <span>{{ scope.row.transaction_head.BankAccountNumber }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('accCheckClearing.tblCol5')" min-width="120px">
        <template slot-scope="scope">
          <span>{{ scope.row.transaction_head.CheckNumber }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('accCheckClearing.tblCol6')" min-width="80px">
        <template slot-scope="scope">
          <span>{{ scope.row.transaction_head.Remarks }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('accCheckClearing.tblCol7')" min-width="80px">
        <template slot-scope="scope">
          <span>{{ scope.row.amount }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('table.actions')" align="center" width="80" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" @click="handleUpdate(scope.row)">Clear Check</el-button>
          <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
        </template>
      </el-table-column>
    </el-table>

    <pagination :data="list" style="float:right;margin-top: 15px;" @pagination-change-page="getCustomerType"/>

      <!-- <el-dialog v-if="device !== 'mobile'" :title="$t('accCheckClearing.Create')" :visible.sync="dialogFormVisible" width="40%">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="180px" style="">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>

        <el-form-item :label="$t('accCheckClearing.SelectType')" prop="type">
          <el-select v-model="temp.type" :placeholder="$t('accCheckClearing.SelectType')">
            <el-option
              v-for="item in types"
              :key="item.id"
              :label="item.name"
              :value="item.name"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('accCheckClearing.SelectNominalAccount')" prop="creditAccount">
          <el-select v-model="temp.creditAccount" :placeholder="$t('accCheckClearing.SelectNominalAccount')">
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
        <el-button class="background_color_button" @click="checkClear()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog> -->

    <el-dialog v-if="device !== 'mobile'" :title="$t('accCheckClearing.Create')" :visible.sync="dialogFormVisible" width="40%">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="180px" style="">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>

        <el-form-item :label="$t('accCheckClearing.SelectType')" prop="type">
          <el-select v-model="temp.type" :placeholder="$t('accCheckClearing.SelectType')">
            <el-option
              v-for="item in types"
              :key="item.id"
              :label="item.name"
              :value="item.name"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('accCheckClearing.SelectNominalAccount')" prop="creditAccount">
          <el-select v-model="temp.creditAccount" :placeholder="$t('accCheckClearing.SelectNominalAccount')">
            <el-option
              v-for="item in assetNominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="checkClear()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

    <!-- <el-dialog v-if="device == 'mobile'" :title="$t('accCheckClearing.Create')" :visible.sync="dialogFormVisible" width="90%">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="120px" style="">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>

        <el-form-item :label="$t('accCheckClearing.SelectType')" prop="type">
          <el-select v-model="temp.type" :placeholder="$t('accCheckClearing.SelectType')">
            <el-option
              v-for="item in types"
              :key="item.id"
              :label="item.name"
              :value="item.name"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('accCheckClearing.SelectNominalAccount')" prop="creditAccount">
          <el-select v-model="temp.creditAccount" :placeholder="$t('accCheckClearing.SelectNominalAccount')">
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
    </el-dialog> -->

    <el-dialog v-if="device == 'mobile'" :title="$t('accCheckClearing.Create')" :visible.sync="dialogFormVisible" width="90%">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="120px" style="">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>

        <el-form-item :label="$t('accCheckClearing.SelectType')" prop="type">
          <el-select v-model="temp.type" :placeholder="$t('accCheckClearing.SelectType')">
            <el-option
              v-for="item in types"
              :key="item.id"
              :label="item.name"
              :value="item.name"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('accCheckClearing.SelectNominalAccount')" prop="creditAccount">
          <el-select v-model="temp.creditAccount" :placeholder="$t('accCheckClearing.SelectNominalAccount')">
            <el-option
              v-for="item in assetNominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="checkClear()">{{ $t('table.confirm') }}</el-button>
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
import { mapGetters } from 'vuex'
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
  computed: {
    ...mapGetters([
      'device'
    ])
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

<style>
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
