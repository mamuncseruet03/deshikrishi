<template>
  <div class="app-container">
    <el-row :gutter="20">
      <el-col :span="18" :offset="3">
        <el-card class="box-card" style="margin-bottom: 13px">
          <div class="card-panel" style="float: right; margin-bottom: 20px;">
            <el-select v-model="dateRange" filterable placeholder="Date Range" size="mini" class="statistic-select" @change="filterDateBy()">
              <el-option
                v-for="item in options"
                :key="item.value"
                :label="item.label"
                :value="item.value"/>
            </el-select>
<!--            <el-date-picker-->
<!--              v-model="filterDate.start_date"-->
<!--              type="date"-->
<!--              size="mini"-->
<!--              value-format="yyyy-MM-dd"-->
<!--              placeholder="Select Date"-->
<!--              @change="filterDateBy"/>-->
            <el-date-picker
              v-show="dateRange ==='custom'"
              v-model="customDate"
              type="month"
              size="mini"
              value-format="yyyy-MM-dd"
              placeholder="Date and Year"
              @change="filterDateBy"/>
            <el-button size="mini" @click="getTrialBalanceReports()">Search</el-button>
          </div>
          <el-table
            v-loading="listLoading"
            :data="listOfNominalLedger"
            :summary-method="getSummaries"
            fit
            border
            show-summary
            highlight-current-row
            @current-change="handleCurrentChange"
            style="width: 100%">
            <el-table-column :label="$t('Account Code')" min-width="80px" header-align="right" align="center">
              <template slot-scope="scope">
                <span v-if="scope.row.nominal_account.AccountType === 2">{{ `1-${scope.row.nominal_account_code}` }}</span>
                <span v-else-if="scope.row.nominal_account.AccountType === 3">{{ `2-${scope.row.nominal_account_code}` }}</span>
                <span v-else-if="scope.row.nominal_account.AccountType === 4">{{ `3-${scope.row.nominal_account_code}` }}</span>
                <span v-else-if="scope.row.nominal_account.AccountType === 5">{{ `4-${scope.row.nominal_account_code}` }}</span>
                <span v-else-if="scope.row.nominal_account.AccountType === 10">{{ `5-${scope.row.nominal_account_code}` }}</span>
              </template>
            </el-table-column>
            <el-table-column :label="$t('Account Name')" min-width="230px" header-align="right">
              <template slot-scope="scope">
                <span>{{ scope.row.NomAccountName }}</span>
              </template>
            </el-table-column>
            <el-table-column :label="$t('Debit')" min-width="100px" header-align="right" align="right">
              <template slot-scope="scope">
                <span>{{ Math.abs(scope.row.sumOfDebit) }}</span>
              </template>
            </el-table-column>
            <el-table-column :label="$t('Credit')" min-width="100px" header-align="right" align="right">
              <template slot-scope="scope">
                <span>{{ Math.abs(scope.row.sumOfCredit) }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { getTrialBalanceReports } from '@/api/accounting'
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
      customDate: null,
      openCloseStartDate: null,
      dateRange: 'thismonth',
      currentRow: null,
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
        value: 'thismonth',
        label: 'This month'
      },
      {
        value: 'threemonth',
        label: 'This financial quarter'
      },
      {
        value: 'thisyear',
        label: 'This financial year'
      },
      {
        value: 'lastmonth',
        label: 'Last month'
      },
      {
        value: 'nextmonth',
        label: 'Next month'
      },
      {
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
      // allMonths: [{
      //   value: 1,
      //   label: 'January'
      // },
      // {
      //   value: 2,
      //   label: 'February'
      // },
      // {
      //   value: 3,
      //   label: 'March'
      // },
      // {
      //   value: 4,
      //   label: 'April'
      // },
      // {
      //   value: 5,
      //   label: 'May'
      // },
      // {
      //   value: 6,
      //   label: 'June'
      // },
      // {
      //   value: 7,
      //   label: 'July'
      // },
      // {
      //   value: 8,
      //   label: 'August'
      // },
      // {
      //   value: 9,
      //   label: 'September'
      // },
      // {
      //   value: 10,
      //   label: 'October'
      // },
      // {
      //   value: 11,
      //   label: 'November'
      // },
      // {
      //   value: 12,
      //   label: 'December'
      // }],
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
    this.getTrialBalanceReports()
  },
  methods: {
    handleCurrentChange(val) {
      this.currentRow = val
      // console.log('rowwwwwww',this.currentRow)
    },
    filterDateBy() {
      // console.log('all month', moment.months())
      if (this.dateRange === 'thismonth') {
        this.startDate = moment().startOf('month').format('YYYY-MM-DD')
        this.endDate = moment().endOf('month').format('YYYY-MM-DD')
        console.log('This month', this.startDate , this.endDate)
      } else if (this.dateRange === 'lastmonth') {
        // this.filterDate.start_date = moment().format('YYYY-MM-DD')
        this.startDate = moment().subtract(1,'months').startOf('month').format('YYYY-MM-DD')
        this.endDate = moment().subtract(1,'months').endOf('month').format('YYYY-MM-DD')
        console.log('Last month', this.startDate , this.endDate)
      } else if (this.dateRange === 'nextmonth') {
        // this.filterDate.start_date = moment().format('YYYY-MM-DD')
        this.startDate = moment().add(1,'months').startOf('month').format('YYYY-MM-DD')
        this.endDate = moment().add(1,'months').endOf('month').format('YYYY-MM-DD')
        console.log('next month', this.startDate , this.endDate)
      } else if (this.dateRange === 'thisyear') {
        this.startDate = moment().subtract(1, 'year').month('June').startOf('month').format('YYYY-MM-DD')
        this.endDate = moment().month('July').endOf('month').format('YYYY-MM-DD')
        console.log('This year', this.startDate , this.endDate)
      } else if (this.dateRange === 'custom') {
        this.startDate = this.customDate
        this.endDate = moment(this.startDate).endOf('month').format('YYYY-MM-DD')
        console.log('Custom', this.startDate , this.endDate)
      } else if (this.dateRange === 'threemonth') {
        this.startDate = moment().subtract(90, 'd').format('YYYY-MM-DD')
        this.endDate = moment().format('YYYY-MM-DD')
        console.log('This quater year', this.startDate , this.endDate)
      }
    },
    getTrialBalanceReports() {
      this.listLoading = true
      getTrialBalanceReports(this.startDate, this.endDate).then(response => {
        this.openCloseStartDate = this.startDate
        this.listOfNominalLedger = null
        if (response.status === 200) {
          this.listOfNominalLedger = response.data
          console.log('ddddddddddssssss',this.listOfNominalLedger)
          this.listLoading = false
        }
      })
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = 'Total Balance'
          return
        }
        if (index === 1) {
          return
        }
        // console.log('columns foreach.......',data)
        const values = data.map(item => Number(item.sumOfDebit))
        // console.log('colums.......',values)
        if (!values.every(value => isNaN(value))) {
          sums[index] = '$ ' + values.reduce((prev, curr) => {
            const value = Number(curr)
            if (!isNaN(value)) {
              return prev + curr
            } else {
              return prev
            }
          }, 0)
        } else {
          sums[index] = 'N/A'
        }
      })

      return sums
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
    handleUpdate(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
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

