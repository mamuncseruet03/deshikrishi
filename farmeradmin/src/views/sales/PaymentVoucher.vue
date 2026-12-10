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
      :data="list"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('table.id')" prop="PaymentvoucherId" sortable="custom" align="center" width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.PaymentvoucherId }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('PaymentVoucherName')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.PaymentVoucherName }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Full Payment')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.IsFullPayment }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Bill #')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.BillId }} #Bill</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Payment Date')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.PaymentDate }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('PaymentType')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.PaymentTypeId }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Payment Source')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.CashBankId }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Payment Amount')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.PaymentAmount }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page" :limit.sync="listQuery.limit" @pagination="getCustomerType" />

    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="70px" style="width: 400px; margin-left:50px;">

        <el-form-item :label="$t('PaymentvoucherId')" prop="PaymentvoucherId" hidden>
          <el-input v-model="temp.PaymentvoucherId" placeholder="PaymentvoucherId"/>
        </el-form-item>

        <el-form-item :label="$t('PaymentVoucherName')" prop="PaymentVoucherName">
          <el-input v-model="temp.PaymentVoucherName" placeholder="PaymentVoucherName"/>
        </el-form-item>
        <el-form-item :label="$t('IsFullPayment')" prop="IsFullPayment">
          <el-input v-model="temp.IsFullPayment" placeholder="IsFullPayment"/>
        </el-form-item>
        <el-form-item :label="$t('BillId')" prop="BillId">
          <el-input v-model="temp.BillId" placeholder="BillId"/>
        </el-form-item>
        <el-form-item :label="$t('PaymentDate')" prop="PaymentDate">
          <el-input v-model="temp.PaymentDate" placeholder="PaymentDate"/>
        </el-form-item>
        <el-form-item :label="$t('PaymentTypeId')" prop="PaymentTypeId">
          <el-input v-model="temp.PaymentTypeId" placeholder="PaymentTypeId"/>
        </el-form-item>
        <el-form-item :label="$t('CashBankId')" prop="CashBankId">
          <el-input v-model="temp.CashBankId" placeholder="CashBankId"/>
        </el-form-item>
        <el-form-item :label="$t('PaymentAmount')" prop="PaymentAmount">
          <el-input v-model="temp.PaymentAmount" placeholder="PaymentAmount"/>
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
import { getPaymentVoucher, fetchPv, createPaymentVoucher, updatePaymentVoucher } from '@/api/purchase'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination

export default {
  name: 'Shipment',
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
        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        title: [{ required: true, message: 'title is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  created() {
    this.getPaymentVoucher()
  },
  methods: {
    getPaymentVoucher() {
      this.loading = false
      getPaymentVoucher().then(response => {
        console.log(response.data.Items)
        this.list = response.data.Items
        this.total = response.data.Count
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
          var data = '{"value":{"PaymentVoucherName":"' + this.temp.PaymentVoucherName + '","IsFullPayment":' + true + ',"BillId":"' + this.temp.BillId + '","PaymentDate":"' + this.temp.PaymentDate + '","PaymentTypeId":"' + this.temp.PaymentTypeId + '","CashBankId":"' + this.temp.CashBankId + '","PaymentAmount":"' + this.temp.PaymentAmount + '"},"table":null,"action":"insert","antiForgery":"","params":{}}'
          createPaymentVoucher(data).then(() => {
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
          var data1 = '{"value":{"PaymentvoucherId":1,"PaymentVoucherName":"00001#PAYVCH","IsFullPayment":true,"BillId":1,"PaymentDate":"2018-11-05T18:00:00.000Z","PaymentTypeId":1,"CashBankId":1,"PaymentAmount":1},"action":"update","keyColumn":"PaymentvoucherId","key":1,"table":null,"antiForgery":"","params":{}}'
          var data = '{"value":{"PaymentvoucherId":' + tempData.PaymentvoucherId + ',"PaymentVoucherName":"' + tempData.PaymentVoucherName + '","IsFullPayment":"' + tempData.IsFullPayment + '","BillId":"' + tempData.BillId + '","PaymentDate":"' + tempData.PaymentDate + '","PaymentTypeId":"' + tempData.PaymentTypeId + '","CashBankId":"' + tempData.CashBankId + '","PaymentAmount":"' + tempData.PaymentAmount + '"},"action":"update","keyColumn":"PaymentvoucherId","key":' + tempData.PaymentvoucherId + ',"table":null,"antiForgery":"","params":{}}'
          console.log(data1)
          console.log(data)
          updatePaymentVoucher(data).then(() => {
            for (const v of this.list) {
              if (v.PaymentvoucherId === this.temp.PaymentvoucherId) {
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
