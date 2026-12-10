<template>
  <div class="app-container">
    <el-row :gutter="20">
      <el-col :span="22" :offset="1">
        <el-card class="box-card" style="margin-bottom: 13px">
          <div class="card-panel" style="float: right; margin-bottom: 20px;">
            <el-select v-model="dateRange" filterable placeholder="Date Range" size="mini" class="statistic-select" @change="filterDateBy()">
              <el-option
                v-for="item in options"
                :key="item.value"
                :label="item.label"
                :value="item.value"/>
            </el-select>
            <el-date-picker
              v-model="filterDate.start_date"
              type="date"
              size="mini"
              value-format="yyyy-MM-dd"
              placeholder="Select Date"
              @change="filterDateBy"/>
            <el-date-picker
              v-show="dateRange ==='custom'"
              v-model="filterDate.end_date"
              type="date"
              size="mini"
              value-format="yyyy-MM-dd"
              placeholder="Select Date"
              @change="filterDateBy"/>
            <el-button size="mini" @click="getNominalLedgerReports()">Search</el-button>
            <!--            <el-button size="mini" @click="clearFilter">Clear</el-button>-->
          </div>
<!--          {{ listOfNominalLedger }}-->
<!--          {{ openCloseStartDate }}-->
          <el-table
            v-loading="listLoading"
            :key="tableKey"
            :data="listOfNominalLedger"
            border
            fit
            size="mini"
            highlight-current-row
            style="width: 100%;">
            <el-table-column :label="$t('Account Code')" min-width="150px" header-align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.NomAccountCode }}</span>
              </template>
            </el-table-column>
            <el-table-column :label="$t('Account Name')" min-width="160px" header-align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.NomAccountName }}</span>
              </template>
            </el-table-column>
            <el-table-column :label="$t('Open')" min-width="120px" header-align="center" align="right">
              <template slot-scope="scope">
                <span v-if="!scope.row.OpenClose.length">{{ 0 }}</span>
                <span v-for="item in scope.row.OpenClose.slice(0,1)">{{ item.closing_balance }}</span>
              </template>
            </el-table-column>
            <el-table-column :label="$t('Debit')" min-width="120px" header-align="center" align="right">
              <template slot-scope="scope">
                <span>{{ Math.abs(scope.row.TotalDebitAmount) }}</span>
              </template>
            </el-table-column>
            <el-table-column :label="$t('Credit')" min-width="120px" header-align="center" align="right">
              <template slot-scope="scope">
                <span>{{ Math.abs(scope.row.TotalCreditAmount) }}</span>
              </template>
            </el-table-column>
            <el-table-column :label="$t('Balance')" min-width="120px" header-align="center" align="right">
              <template slot-scope="scope">
                <span v-if="!scope.row.OpenClose.length">{{ 0 + scope.row.TotalCreditAmount + scope.row.TotalDebitAmount }}</span>
                <span v-for="item in scope.row.OpenClose.slice(0,1)">{{ item.closing_balance + scope.row.TotalCreditAmount + scope.row.TotalDebitAmount }}</span>
              </template>
            </el-table-column>

<!--            <el-table-column :label="$t('table.actions')" header-align="center" align="center" width="160" class-name="small-padding fixed-width">-->
<!--              <template slot-scope="scope">-->
<!--                <el-dropdown>-->
<!--                  <el-button size="small" type="primary"> Action <i class="el-icon-arrow-down el-icon&#45;&#45;right"/>-->
<!--                  </el-button>-->
<!--                  <el-dropdown-menu slot="dropdown">-->
<!--                    <el-dropdown-item>-->
<!--                      <span v-if="scope.row.Status==0" @click="JournalProcess(scope.row.id)">Processed</span>-->
<!--                    </el-dropdown-item>-->
<!--                    <el-dropdown-item>-->
<!--                      <span @click="handleLedger(scope.row)">View Ledger</span>-->
<!--                    </el-dropdown-item>-->
<!--                  </el-dropdown-menu>-->
<!--                </el-dropdown>-->
<!--              </template>-->
<!--            </el-table-column>-->
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { getNominalLedgerReports } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import CountTo from 'vue-count-to'
// import moment from 'moment'
var moment = require('moment/moment')
export default {
  name: 'GeneralLedgerReport',
  components: { Pagination, CountTo },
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
      filterDate: this.$store.getters.filterDate,
      startDate: null,
      endDate: null,
      openCloseStartDate: null,
      dateRange: 'thismonth',
      tableKey: 0,
      sum: null,
      balance: null,
      debit: null,
      credit: null,
      shift_id: null,
      shifts: null,
      employeeList: null,
      datepicker: [],
      accountList: null,
      offDay: null,
      officeHours: null,
      leaveCategory: null,
      salarySetting: null,
      branch: null,
      employType: null,
      employeeRole: null,
      presentAddress: null,
      parmanentAddress: null,
      salarySettingField: false,
      listOfNominalLedger: [],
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
      options: [{
        value: 'today',
        label: 'Today'
      }, {
        value: 'thismonth',
        label: 'This month'
      }, {
        value: 'threemonth',
        label: 'This financial quarter'
      }, {
        value: 'thisyear',
        label: 'This financial year'
      }, {
        value: 'custom',
        label: 'Custom'
      }],
      importanceOptions: [1, 2, 3],
      sortOptions: [{ label: 'ID Ascending', key: '+id' }, { label: 'ID Descending', key: '-id' }],
      statusOptions: ['published', 'draft', 'deleted'],
      showReviewer: false,
      temp: {
        startDate: '',
        nominal_account: null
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
        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        title: [{ required: true, message: 'title is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  created() {
    this.filterDateBy()
    this.getNominalLedgerReports()
    // this.getNominalLedgerReports()
  },
  methods: {
    filterDateBy() {
      if (this.dateRange === 'thismonth') {
        this.startDate = moment().startOf('month').format('YYYY-MM-DD')
        this.endDate = moment().endOf('month').format('YYYY-MM-DD')
        console.log('This month', this.startDate , this.endDate)
      } else if (this.dateRange === 'today') {
        // this.filterDate.start_date = moment().format('YYYY-MM-DD')
        this.startDate = this.filterDate.start_date
        this.endDate = this.filterDate.start_date
        console.log('Today', this.startDate , this.endDate)
      } else if (this.dateRange === 'thisyear') {
        this.startDate = moment().subtract(1, 'year').month('June').startOf('month').format('YYYY-MM-DD')
        this.endDate = moment().month('July').endOf('month').format('YYYY-MM-DD')
        console.log('This year', this.startDate , this.endDate)
      } else if (this.dateRange === 'custom') {
        this.startDate = this.filterDate.start_date
        this.endDate = this.filterDate.end_date
        console.log('Custom', this.startDate , this.endDate)
      } else if (this.dateRange === 'threemonth') {
        this.startDate = moment().subtract(90, 'd').format('YYYY-MM-DD')
        this.endDate = moment().format('YYYY-MM-DD')
        console.log('This quater year', this.startDate , this.endDate)
      }
    },
    getNominalLedgerReports() {
      this.listLoading = true
      getNominalLedgerReports(this.startDate, this.endDate).then(response => {
        this.openCloseStartDate = this.startDate
        this.listOfNominalLedger = null
        if (response.status === 200) {
          this.listOfNominalLedger = response.data
          console.log('ddddddddddssssss',this.listOfNominalLedger)
          this.listLoading = false
        }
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
    createData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
          this.temp.author = 'vue-element-admin'
          createArticle(this.temp).then(() => {
            this.list.unshift(this.temp)
            this.dialogFormVisible = false
            this.$notify({
              title: '成功',
              message: '创建成功',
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
          const tempData = Object.assign({}, this.temp)
          var data1 = '{"value":{"WarehouseId":1,"WarehouseName":"Default","Description":"aaa","BranchId":1},"action":"update","keyColumn":"WarehouseId","key":1,"table":null,"antiForgery":"","params":{}}'
          var data = '{"value":{"BillTypeId":' + tempData.BillTypeId + ',"BillTypeName":"' + tempData.BillTypeName + '","Description":"' + tempData.Description + '"},"action":"update","keyColumn":"BillTypeId","key":' + tempData.BillTypeId + ',"table":null,"antiForgery":"","params":{}}'
          console.log(data1)
          console.log(data)
          updateBillType(data).then(() => {
            for (const v of this.list) {
              if (v.BillTypeId === this.temp.BillTypeId) {
                const index = this.list.indexOf(v)
                this.list.splice(index, 1, this.temp)
                break
              }
            }
            this.dialogFormVisible = false
            this.$notify({
              title: '成功',
              message: '更新成功',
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
<style>
  .text {
    font-size: 14px;
  }

  .item {
    margin-bottom: 18px;
  }
  .item2,.item3 {
    margin-bottom: 18px;
    margin-top: 10px;
  }

  .clearfix:before,
  .clearfix:after {
    display: table;
    content: "";
  }
  .clearfix:after {
    clear: both
  }

  .box-card {
    width: 100%;
    margin-bottom: 40px;
  }
  .el-date-editor.el-input, .el-date-editor.el-input__inner {
    width: 137px;
  }
</style>
