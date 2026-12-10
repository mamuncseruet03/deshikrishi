<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-model="employee_id" filterable placeholder="Select Employee">
        <el-option
          v-for="item in employeeList"
          :key="item.id"
          :label="item.display_name"
          :value="item.employee_id"/>
      </el-select>
      <el-select v-model="shift_id" filterable placeholder="Select Shift">
        <el-option
          v-for="item in shifts"
          :key="item.id"
          :label="item.name"
          :value="item.id"/>
      </el-select>
      <!--{{datepicker[0]}}-->
      <el-date-picker
        v-model="temp.startDate"
        type="date"
        value-format="yyyy-MM-dd"
        placeholder="Start Date"/>
      <el-date-picker
        v-model="temp.endDate"
        type="date"
        aria-required="true"
        value-format="yyyy-MM-dd"
        placeholder="End Date"/>
      <el-button v-waves type="primary" icon="el-icon-search" @click="searchAttendce">{{ $t('table.search') }}</el-button>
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
      <el-table-column :label="$t('table.id')" prop="BillTypeId" sortable="custom" align="center" width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Display Name')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Date')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.date }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('In time')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.in_time }}</span>
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row.in_times)">History</el-button>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Out time')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.out_time }}</span>
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row.out_times)">History</el-button>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Total Hour Work')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.total_hour_worked }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Overtime')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.overtime }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Late Time')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.late_time }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Is Late')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.is_late }}</span>
        </template>
      </el-table-column>
      <!--      <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">-->
      <!--        <template slot-scope="scope">-->
      <!--          <el-button type="primary" size="mini" @click="handleUpdate(scope.row.in_times)">History</el-button>-->
      <!--        </template>-->
      <!--      </el-table-column>-->
    </el-table>

    <el-dialog :visible.sync="dialogFormVisible" title="Punches History">
      <span v-for="time in temp" v-if="time!=null">
        <el-tag type="success" style="margin: 10px">{{ time }}</el-tag>
      </span>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getAttendce, allEmployees, searchAttendce, createArticle, getShift } from '@/api/hr'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination

export default {
  name: 'Employee',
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
      employee_id: null,
      shift_id: null,
      shifts: null,
      employeeList: null,
      datepicker: [],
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
        startDate: ''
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
    this.getEmployees()
    this.getShift()
  },
  methods: {
    getEmployees() {
      this.loading = false
      allEmployees().then(response => {
        this.employeeList = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getShift() {
      this.loading = false
      getShift().then(response => {
        this.shifts = response.data.data.shifts
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getAttendce() {
      this.loading = false
      getAttendce().then(response => {
        this.list = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    searchAttendce() {
      // alert(this.daterange[0])
      var data = '{"start":"' + this.temp.startDate + '","end":"' + this.temp.endDate + '","shift_id":"' + this.shift_id + '","employee_id":"' + this.employee_id + '"}'
      // alert(data)
      searchAttendce(data).then(response => {
        this.list = response.data.data.attendances
        // console.log('Receving Data from DB '+response.data.data.id)
        // alert(response.data.data)
        // this.dialogFormVisibleSalarySetting = false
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
