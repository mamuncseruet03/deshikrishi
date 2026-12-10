<template>
  <div class="app-container">
    <h1 class="contents-header__title">{{ $t('accBalanceSheet.title') }}</h1>
    <p class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('accBalanceSheet.tag') }}</p>

    <el-row :gutter="20">
      <el-col :span="16" :offset="4">
        <el-card v-for="list in list" :key="list.id" class="box-card">
          <div slot="header" class="clearfix">
            <span>{{ list.Caption }}</span>
            <span style="float: right; padding: 3px 0" type="text">{{ $t('accBalanceSheet.total') }}</span>
          </div>

          <center><span v-if="listLoading">{{ $t('accBalanceSheet.loading') }}</span></center>
          <div v-for="child in list.child" :key="child.Caption" class="text item">
            <span style="">{{ child.Caption }}</span>
            <span style="float:right;">{{ child.Amount }}</span>
            <!-- Child -->
            <div v-for="child in child.child" :key="child.Caption" class="text item2" style="margin-left: 20px;">
              <span style="">{{ child.Caption }}</span>
              <span style="float:right;">{{ child.Amount }}</span>

              <!-- Child -->
              <div v-for="child in child.child" :key="child.Caption" class="text item3" style="margin-left: 20px;">
                <span style="">{{ child.Caption }}</span>
                <span style="float:right;">{{ child.Amount }}</span>
              </div>
            </div>
          </div>
          <!--          <div v-for="child in list.child" :key="child.Caption" class="text item">-->
          <!--            <span style="">{{ child.Caption }}</span>-->
          <!--            <span style="float:right;">{{ child.Amount < 0 ? (child.Amount * -1).toFixed(2) + ' Cr' : child.Amount =='0.00' ? '0.00' : child.Amount + ' Dr' }}</span>-->
          <!--            &lt;!&ndash; Child &ndash;&gt;-->
          <!--            <div v-for="child in child.child" :key="child.Caption" class="text item2" style="margin-left: 20px;">-->
          <!--              <span style="">{{ child.Caption }}</span>-->
          <!--              <span style="float:right;">{{ child.Amount < 0 ? (child.Amount * -1).toFixed(2) + ' Cr' : child.Amount =='0.00' ? '0.00' : child.Amount + ' Dr' }}</span>-->

          <!--              &lt;!&ndash; Child &ndash;&gt;-->
          <!--              <div v-for="child in child.child" :key="child.Caption" class="text item3" style="margin-left: 20px;">-->
          <!--                <span style="">{{ child.Caption }}</span>-->
          <!--                <span style="float:right;">{{ child.Amount < 0 ? (child.Amount * -1).toFixed(2) + ' Cr' : child.Amount =='0.00' ? '0.00' : child.Amount + ' Dr' }}</span>-->
          <!--              </div>-->
          <!--            </div>-->
          <!--          </div>-->

          <div class="footer" style="border-top: 1px solid #dddddd;padding-top: 18px;">
            <span>Total {{ list.Caption }}</span>
            <el-button style="float: right; padding: 3px 0" type="text">{{ list.total }}</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { getBalanceSheets } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import CountTo from 'vue-count-to'

export default {
  name: 'Employee',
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
      list: [{}],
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
    this.getBalanceSheets()
  },
  methods: {
    getBalanceSheets() {
      this.listLoading = true
      getBalanceSheets().then(response => {
        this.list = response.data.data
        this.listLoading = false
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
