<template>
  <div class="app-container">
    <h1 class="contents-header__title">{{ $t('accGeneralLedger.title') }}</h1>
    <p class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('accGeneralLedger.tag') }}</p>

    <div class="filter-container">
      <!--{{ temp.nominal_account }}-->
      <el-select v-model="temp.nominal_account" filterable :placeholder="$t('accGeneralLedger.selectAccount')">
        <el-option
          v-for="item in accountList"
          :key="item.NomAccount"
          :label="item.Caption"
          :value="item.NomAccount"/>
      </el-select>
      <!--{{datepicker[0]}}-->
      <el-date-picker
        v-model="temp.start_date"
        type="date"
        value-format="yyyy-MM-dd"
        placeholder="Start Date"/>
      <el-date-picker
        v-model="temp.end_date"
        type="date"
        aria-required="true"
        value-format="yyyy-MM-dd"
        placeholder="End Date"/>
      <el-button v-waves icon="el-icon-search" style="background-color: #00b12c; color: white;" @click="searchLedger()">{{ $t('table.search') }}</el-button>
    </div>

    <el-row :gutter="40" class="panel-group">
      <el-col :xs="12" :sm="12" :lg="8" class="card-panel-col">
        <div class="card-panel" >
          <div class="card-panel-icon-wrapper">
            <img src="./../../assets/balance.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">{{ $t('accGeneralLedger.balance') }}</div>
            <count-to :start-val="0" :end-val="balance" :duration="2600" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="8" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper">
            <img src="./../../assets/debit.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">{{ $t('accGeneralLedger.debit') }}</div>
            <count-to :start-val="0" :end-val="debit" :duration="3000" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="8" class="card-panel-col">
        <div class="card-panel" >
          <div class="card-panel-icon-wrapper">
            <img src="./../../assets/credit.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">{{ $t('accGeneralLedger.credit') }}</div>
            <count-to :start-val="0" :end-val="credit" :duration="3200" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
    </el-row>

    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('table.id')" prop="BillTypeId" sortable="custom" align="center" width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('accGeneralLedger.tblCol1')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.date }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('accGeneralLedger.tblCol2')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.NLAccount.Name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('accGeneralLedger.tblCol3')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.Description }}</span>
        </template>
      </el-table-column>
      <!--      <el-table-column :label="$t('Remark')" min-width="150px">-->
      <!--        <template slot-scope="scope">-->
      <!--          <span>{{ scope.row.Head.Remarks }}</span>-->
      <!--        </template>-->
      <!--      </el-table-column>-->
      <el-table-column :label="$t('accGeneralLedger.debit')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.IsDebit==1">{{ scope.row.NetAmount }}</span>
          <span v-else>0.00</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('accGeneralLedger.credit')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.IsDebit==0">{{ scope.row.NetAmount }}</span>
          <span v-else>0.00</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('accGeneralLedger.tblCol4')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.VatAmount }}</span>
        </template>
      </el-table-column>
    </el-table>

    <pagination :data="paginations" style="float:right;margin-top: 15px;" @pagination-change-page="searchLedger"/>

  </div>
</template>

<script>
import { getNominalAccounts, searchLedger } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import CountTo from 'vue-count-to'
var moment = require('moment')

export default {
  name: 'Employee',
  components: { pagination, CountTo },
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
      data: null,
      paginations: null,
      employee_id: null,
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
      list: null,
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
        startDate: '',
        start_date: moment().startOf('month').format('YYYY-MM-DD'),
        end_date: moment().endOf('month').format('YYYY-MM-DD'),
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
    this.getNominalAccounts()
  },
  methods: {
    getNominalAccounts() {
      this.listLoading = true
      getNominalAccounts().then(response => {
        this.accountList = response.data.data
        setTimeout(() => {
          this.listLoading = false
          if (this.$route.params && this.$route.params.id) {
            this.temp.nominal_account = parseInt(this.$route.params.id)
            console.log(moment().endOf('month').format('YYYY-MM-DD'))
            this.searchLedger()
          }
        }, 1.5 * 1000)
      })
    },
    searchLedger(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.data = '{"start_date":"' + this.temp.start_date + '","end_date":"' + this.temp.end_date + '","nominal_account":"' + this.temp.nominal_account + '"}'
      searchLedger(this.data, page).then(response => {
        this.list = response.data.data
        this.paginations = response.data
        this.balance = response.data.extra.balance
        this.debit = response.data.extra.debit
        this.credit = response.data.extra.credit
        this.$notify({
          title: 'Generated',
          message: 'Successfully generated ',
          type: 'success',
          duration: 2000
        })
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

<style rel="stylesheet/scss" lang="scss" scoped>
  .panel-group {
    margin-top: 18px;
    .card-panel-col{
      margin-bottom: 32px;
    }
    .card-panel {
      height: 108px;
      cursor: pointer;
      font-size: 12px;
      position: relative;
      overflow: hidden;
      color: #666;
      background: #fff;
      box-shadow: 4px 4px 40px rgba(0, 0, 0, .05);
      border-color: rgba(0, 0, 0, .05);
      &:hover {
        .card-panel-icon-wrapper {
          color: #fff;
        }
        .icon-people {
          background: #40c9c6;
        }
        .icon-message {
          background: #36a3f7;
        }
        .icon-money {
          background: #f4516c;
        }
        .icon-shopping {
          background: #34bfa3
        }
      }
      .icon-people {
        color: #40c9c6;
      }
      .icon-message {
        color: #36a3f7;
      }
      .icon-money {
        color: #f4516c;
      }
      .icon-shopping {
        color: #34bfa3
      }
      .card-panel-icon-wrapper {
        float: left;
        margin: 14px 0 0 14px;
        padding: 16px;
        transition: all 0.38s ease-out;
        border-radius: 6px;
      }
      .card-panel-icon {
        float: left;
        font-size: 48px;
      }
      .card-panel-description {
        float: right;
        font-weight: bold;
        margin: 26px;
        margin-left: 0px;
        .card-panel-text {
          line-height: 18px;
          color: rgba(0, 0, 0, 0.45);
          font-size: 16px;
          margin-bottom: 12px;
        }
        .card-panel-num {
          font-size: 20px;
        }
      }
    }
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
