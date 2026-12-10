<template>
  <div class="app-container">
    <el-row>
      <h4>Find Transactions</h4>
    </el-row>
    <el-tabs v-model="activeName" @tab-click="handleClick">
      <el-tab-pane label="Debits and Credits" name="first">
        <div class="filter-container" style="display: grid;text-align: right">
          <div class="card-panel" style="float: right; margin-bottom: 20px;">
<!--            <el-select v-model="filterDate.NomAccount" size="mini" filterable clearable placeholder="Select an Bank">-->
<!--              <el-option-->
<!--                v-for="item in bankAccounts"-->
<!--                :key="item.id"-->
<!--                :label="item.BankName"-->
<!--                :value="item.NomAccount">-->
<!--              </el-option>-->
<!--            </el-select>-->
            <el-date-picker
              v-model="filterDate.start_date"
              size="mini"
              type="date"
              value-format="yyyy-MM-dd"
              placeholder="Start Date"/>
            <el-date-picker
              v-model="filterDate.end_date"
              size="mini"
              type="date"
              aria-required="true"
              value-format="yyyy-MM-dd"
              placeholder="End Date"/>
            <el-button size="mini" @click="getSearchTransactionLineByDate()">Search</el-button>
<!--            <el-button size="mini" @click="clearFilter">Clear</el-button>-->
          </div>
        </div>
<!--        {{ transactionLineList.data }}-->
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="transactionLineList.data"
          border
          fit
          size="mini"
          highlight-current-row
          style="width: 100%;">
          <el-table-column :label="$t('Date')" min-width="110px" header-align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.created_at }}</span>
            </template>
          </el-table-column>
<!--          <el-table-column :label="$t('Reference No')" min-width="120px" header-align="center">-->
<!--            <template slot-scope="scope">-->
<!--              <span>{{ scope.row.OurReference }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->
          <el-table-column :label="$t('Description')" min-width="160px" header-align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.Description }}</span>
              <!--          <span v-for="tLine in scope.row.line" :key="tLine.id">{{ tLine.Description.length > 120 ? tLine.Description.substring(0, 120) + '...' : tLine.Description }} , </span>-->
            </template>
          </el-table-column>
          <el-table-column :label="$t('Account')" min-width="200px" header-align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.nominal_account.Name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Nominal Head')" min-width="130px" header-align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.nominal_account.account_type.Description }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Debit')" min-width="80px" header-align="center" align="right">
            <template slot-scope="scope">
              <span v-if="scope.row.IsDebit==1">{{ scope.row.NetAmount }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Credit')" min-width="80px" header-align="center" align="right">
            <template slot-scope="scope">
              <span v-if="scope.row.IsDebit==0">{{ scope.row.NetAmount }}</span>
            </template>
          </el-table-column>
        </el-table>
        <pagination :data="transactionLineList" style="float:right;margin-top: 15px;" @pagination-change-page="searchJournalByDate"/>
      </el-tab-pane>
      <el-tab-pane label="Transactions" name="second">
        <div class="filter-container" style="display: grid;text-align: right">
          <div class="card-panel" style="float: right; margin-bottom: 20px;">
            <el-select v-model="filterDate.NomAccount" size="mini" filterable clearable placeholder="Select an Bank">
              <el-option
                v-for="item in bankAccounts"
                :key="item.id"
                :label="item.BankName"
                :value="item.NomAccount">
              </el-option>
            </el-select>
            <el-date-picker
              v-model="filterDate.start_date"
              size="mini"
              type="date"
              value-format="yyyy-MM-dd"
              placeholder="Start Date"/>
            <el-date-picker
              v-model="filterDate.end_date"
              size="mini"
              type="date"
              aria-required="true"
              value-format="yyyy-MM-dd"
              placeholder="End Date"/>
            <el-button size="mini" @click="searchJournalByDate()">Search</el-button>
            <el-button size="mini" @click="clearFilter">Clear</el-button>
          </div>
        </div>
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="list.data"
          border
          fit
          size="mini"
          highlight-current-row
          style="width: 100%;">
          <el-table-column :label="$t('Date')" min-width="100px" header-align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.created_at }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Reference')" min-width="120px" header-align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.OurReference }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Description')" min-width="180px" header-align="center">
            <template slot-scope="scope">
              <span>{{ `${scope.row.Description}; ${scope.row.transaction_type.Name}` }}</span>
              <!--          <span v-for="tLine in scope.row.line" :key="tLine.id">{{ tLine.Description.length > 120 ? tLine.Description.substring(0, 120) + '...' : tLine.Description }} , </span>-->
            </template>
          </el-table-column>
          <el-table-column :label="$t('Source journal')" min-width="160px" header-align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.transaction_type.Name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Amount')" min-width="120px" header-align="center" align="right">
            <template slot-scope="scope">
              <span>{{ scope.row.NetAmount }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Status')" min-width="80px" header-align="center">
            <template slot-scope="scope">
              <span v-if="scope.row.Status==0">Pending</span>
              <span v-else>Processed</span>
            </template>
          </el-table-column>

          <el-table-column :label="$t('table.actions')" header-align="center" align="center" width="160" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-dropdown>
                <el-button size="small" type="primary"> Action <i class="el-icon-arrow-down el-icon--right"/>
                </el-button>
                <el-dropdown-menu slot="dropdown">
                  <el-dropdown-item>
                    <span v-if="scope.row.Status==0" @click="JournalProcess(scope.row.id)">Processed</span>
                  </el-dropdown-item>
                  <el-dropdown-item>
                    <span @click="handleLedger(scope.row)">View Ledger</span>
                  </el-dropdown-item>
                </el-dropdown-menu>
              </el-dropdown>
            </template>
          </el-table-column>
        </el-table>
        <pagination :data="list" style="float:right;margin-top: 15px;" @pagination-change-page="searchJournalByDate"/>
        <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogLedgerFormVisible" width="70%">
          <!--      {{ temp }}-->
          <!--transactionLineId = {{ transactionLineId }}-->
          <el-table
            v-loading="listLoading"
            :key="tableKey"
            :data="temp"
            border
            fit
            highlight-current-row
            style="width: 100%;">
            <el-table-column :label="$t('Date')" min-width="150px">
              <template slot-scope="scope">
                <span>{{ scope.row.created_at }}</span>
              </template>
            </el-table-column>
            <el-table-column :label="$t('Description')" min-width="150px">
              <template slot-scope="scope">
                <span>{{ scope.row.Description }}</span>
              </template>
            </el-table-column>
            <el-table-column :label="$t('Nominal Account')" min-width="180px">
              <template slot-scope="scope">
                <span>{{ scope.row.nominal_account.Name }}</span>
              </template>
            </el-table-column>
            <el-table-column :label="$t('Source Journal')" min-width="150px">
              <template slot-scope="scope">
                <span>{{ rowTransactionType.Name }}</span>
              </template>
            </el-table-column>
            <el-table-column :label="$t('NetAmount')" min-width="150px">
              <template slot-scope="scope">
                <span>{{ scope.row.NetAmount }}</span>
              </template>
            </el-table-column>
            <el-table-column :label="$t('Mark')" min-width="150px">
              <template slot-scope="scope">
                <span v-if="scope.row.IsDebit">Debit</span>
                <span v-else>Credit</span>
              </template>
            </el-table-column>
          </el-table>
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogLedgerFormVisible = false">{{ $t('table.cancel') }}</el-button>
<!--            <el-button type="primary" @click="JournalProcess(transactionLineId)">Processed</el-button>-->
          </div>
        </el-dialog>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import { getJournalList, getJournalProcess, searchTransactionByDate, searchTransactionLineByDate, getFilterBy } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import banking from "../../api/banking";
var moment = require('moment')
import Moment from 'moment';
export default {
  name: 'Shipment',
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
    },
    formatDate(value) {
      if (value) {
        return Moment(String(value)).format('YYYY-MM-DD')
      }
    }
  },
  data() {
    return {
      activeName: 'first',
      tableKey: 0,
      transactionLineId: null,
      bankAccounts: [],
      list: {},
      transactionLineList: {},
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
      filterDate: {
        start_date: moment().format('YYYY-MM-DD'),
        end_date: moment().format('YYYY-MM-DD')
      },
      statuses: [
        {
          id: 1,
          title: 'Pending',
          val: '0'
        },
        {
          id: 2,
          title: 'Processed',
          val: '1'
        }
      ],
      status: null,
      methods: [{
        name: 'Cash',
        id: '1'
      }, {
        name: 'Check',
        id: '2'
      }
      ],
      tableData: [{
        product: 'iphone 8',
        PQty: '3',
        RQty: '0',
        received: '0'
      },
      {
        product: 'iphone 10',
        PQty: '5',
        RQty: '0',
        received: '0'
      }
      ],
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
      rowTransactionType: null,
      dialogLedgerFormVisible: false,
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        addPayment: 'Add Payment',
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
    this.searchJournalByDate()
    this.getAllBankAccounts()
    this.getSearchTransactionLineByDate()
    // this.getJournalList()
  },
  methods: {
    getSearchTransactionLineByDate(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      searchTransactionLineByDate(page, this.filterDate.start_date, this.filterDate.end_date).then(response => {
        if (response.status === 200) {
          this.transactionLineList = response.data
          console.log('tesstt',this.transactionLineList)
        }
      })
    },
    handleClick(tab, event) {
      // console.log(tab, event)
    },
    getJournalList(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.listLoading = true
      getJournalList(page).then(response => {
        this.list = response.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },

    getAllBankAccounts() {
      banking.BankAccounts().then(response => {
        if (response.status === 200) {
          if (response.data.code === 200) {
            this.bankAccounts = response.data.data['bank-accounts']
          }
        }
      })
    },
    clearFilter() {
      this.status = null
      this.searchJournalByDate()
    },
    searchJournalByDate(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.listLoading = true

      if (this.status !== null) {
        this.filterBy(page, 'status', this.status)
      } else {
        searchTransactionByDate(page, this.filterDate.start_date, this.filterDate.end_date).then(response => {
          this.list = response.data
          setTimeout(() => {
            this.listLoading = false
          }, 1.5 * 1000)
        })
      }
    },

    filterBy(page, column, data) {
      this.listLoading = true
      const response = {
        column,
        data,
        filterDate: this.filterDate
      }
      getFilterBy(page, response).then(response => {
        this.list = response.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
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
          var data1 = '{"value":{"GoodsReceivedNoteName":null,"IsFullReceive":true,"PurchaseOrderId":"1","GRNDate":"2018-11-05T18:00:00.000Z","VendorDONumber":"343","VendorInvoiceNumber":"453","WarehouseId":"1"},"table":null,"action":"insert","antiForgery":"","params":{}}'
          var data = '{"value":{"GoodsReceivedNoteName":' + null + ',"IsFullReceive":' + true + ',"PurchaseOrderId":"' + this.temp.PurchaseOrderId + '","GRNDate":"' + this.temp.GRNDate + '","VendorDONumber":"' + this.temp.VendorDONumber + '","VendorInvoiceNumber":"' + this.temp.VendorInvoiceNumber + '","WarehouseId":"' + this.temp.WarehouseId + '"},"table":null,"action":"insert","antiForgery":"","params":{}}'
          CreateGoodsReceivedNote(data).then(() => {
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
    handleLedger(row) {
      this.rowTransactionType = row.transaction_type
      // console.log('ddddddddddddddd',this.rowTransactionType)
      this.temp = row.line // copy obj
      this.transactionLineId = row.id
      this.dialogStatus = 'View Ledger'
      this.dialogLedgerFormVisible = true
    },

    JournalProcess(id) {
      getJournalProcess(id).then(() => {
        this.searchJournalByDate()
        this.dialogLedgerFormVisible = false
        this.$notify({
          title: 'Completed',
          message: 'Success',
          type: 'success',
          duration: 2000
        })
      })
    },
    JournalEdit(id){
      this.$router.push({ name: 'JournalEntryEdit', params: { id }})
    },
    handleViewPayment() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const tempData = Object.assign({}, this.temp)
          var data1 = '{"value":{"GoodsReceivedNoteId":1,"GoodsReceivedNoteName":"00001#GRN","IsFullReceive":true,"PurchaseOrderId":1,"GRNDate":"2018-10-30T18:00:00.000Z","VendorDONumber":"2","VendorInvoiceNumber":"3222","WarehouseId":1},"action":"update","keyColumn":"GoodsReceivedNoteId","key":1,"table":null,"antiForgery":"","params":{}}'
          var data = '{"value":{"GoodsReceivedNoteId":' + tempData.GoodsReceivedNoteId + ',"GoodsReceivedNoteName":"' + tempData.GoodsReceivedNoteName + '","IsFullReceive":"' + tempData.IsFullReceive + '","PurchaseOrderId":"' + tempData.PurchaseOrderId + '","GRNDate":"' + tempData.GRNDate + '","VendorDONumber":"' + tempData.VendorDONumber + '","VendorInvoiceNumber":"' + tempData.VendorInvoiceNumber + '","WarehouseId":"' + tempData.WarehouseId + '"},"action":"update","keyColumn":"GoodsReceivedNoteId","key":' + tempData.GoodsReceivedNoteId + ',"table":null,"antiForgery":"","params":{}}'
          console.log(data1)
          console.log(data)
          updateGoodsReceivedNote(data).then(() => {
            for (const v of this.list) {
              if (v.GoodsReceivedNoteId === this.temp.GoodsReceivedNoteId) {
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
          var data1 = '{"value":{"GoodsReceivedNoteId":1,"GoodsReceivedNoteName":"00001#GRN","IsFullReceive":true,"PurchaseOrderId":1,"GRNDate":"2018-10-30T18:00:00.000Z","VendorDONumber":"2","VendorInvoiceNumber":"3222","WarehouseId":1},"action":"update","keyColumn":"GoodsReceivedNoteId","key":1,"table":null,"antiForgery":"","params":{}}'
          var data = '{"value":{"GoodsReceivedNoteId":' + tempData.GoodsReceivedNoteId + ',"GoodsReceivedNoteName":"' + tempData.GoodsReceivedNoteName + '","IsFullReceive":"' + tempData.IsFullReceive + '","PurchaseOrderId":"' + tempData.PurchaseOrderId + '","GRNDate":"' + tempData.GRNDate + '","VendorDONumber":"' + tempData.VendorDONumber + '","VendorInvoiceNumber":"' + tempData.VendorInvoiceNumber + '","WarehouseId":"' + tempData.WarehouseId + '"},"action":"update","keyColumn":"GoodsReceivedNoteId","key":' + tempData.GoodsReceivedNoteId + ',"table":null,"antiForgery":"","params":{}}'
          console.log(data1)
          console.log(data)
          updateGoodsReceivedNote(data).then(() => {
            for (const v of this.list) {
              if (v.GoodsReceivedNoteId === this.temp.GoodsReceivedNoteId) {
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
  .el-date-editor.el-input, .el-date-editor.el-input__inner {
    width: 134px;
  }
  /*.panel-group {*/
  /*  margin-top: 18px;*/
  /*  .card-panel-col{*/
  /*    margin-bottom: 32px;*/
  /*  }*/
  /*  .card-panel {*/
  /*    height: 108px;*/
  /*    cursor: pointer;*/
  /*    font-size: 12px;*/
  /*    position: relative;*/
  /*    overflow: hidden;*/
  /*    color: #666;*/
  /*    background: #fff;*/
  /*    box-shadow: 4px 4px 40px rgba(100, 139, 212, 0.27);*/
  /*    border-color: rgba(41, 41, 41, 0.97);*/
  /*    &:hover {*/
  /*      .card-panel-icon-wrapper {*/
  /*        color: #fff;*/
  /*      }*/
  /*      .icon-people {*/
  /*        background: #40c9c6;*/
  /*      }*/
  /*      .icon-message {*/
  /*        background: #36a3f7;*/
  /*      }*/
  /*      .icon-money {*/
  /*        background: #f4516c;*/
  /*      }*/
  /*      .icon-shopping {*/
  /*        background: #34bfa3*/
  /*      }*/
  /*    }*/
  /*    .icon-people {*/
  /*      color: #40c9c6;*/
  /*    }*/
  /*    .icon-message {*/
  /*      color: #36a3f7;*/
  /*    }*/
  /*    .icon-money {*/
  /*      color: #f4516c;*/
  /*    }*/
  /*    .icon-shopping {*/
  /*      color: #34bfa3*/
  /*    }*/
  /*    .card-panel-icon-wrapper {*/
  /*      float: left;*/
  /*      margin: 14px 0 0 14px;*/
  /*      padding: 16px;*/
  /*      transition: all 0.38s ease-out;*/
  /*      border-radius: 6px;*/
  /*    }*/
  /*    .card-panel-icon {*/
  /*      float: left;*/
  /*      font-size: 48px;*/
  /*    }*/
  /*    .card-panel-description {*/
  /*      float: right;*/
  /*      font-weight: bold;*/
  /*      margin: 26px;*/
  /*      margin-left: 0px;*/
  /*      .card-panel-text {*/
  /*        line-height: 18px;*/
  /*        color: rgba(0, 0, 0, 0.45);*/
  /*        font-size: 16px;*/
  /*        margin-bottom: 12px;*/
  /*      }*/
  /*      .card-panel-num {*/
  /*        font-size: 20px;*/
  /*      }*/
  /*    }*/
  /*  }*/
  /*}*/
</style>

