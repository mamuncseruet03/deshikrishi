<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-model="temp.employee_id" filterable placeholder="Select Employee">
        <el-option
          v-for="item in employeeList"
          :key="item.id"
          :label="item.display_name"
          :value="item.employee_id"/>
      </el-select>
      <el-date-picker
        v-model="temp.date"
        type="date"
        value-format="yyyy-MM-dd"
        placeholder="Start Date"/>
      <el-button v-waves :disabled="temp.employee_id==null" type="primary" icon="el-icon-search" @click="getTracks()">Track</el-button>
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
      <!--      <el-table-column :label="$t('table.id')" prop="BillTypeId" sortable="custom" align="center" width="365">-->
      <!--        <template slot-scope="scope">-->
      <!--          <span>{{ scope.row.id }}</span>-->
      <!--        </template>-->
      <!--      </el-table-column>-->
      <el-table-column :label="$t('ID')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.employee_id }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Date')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.lastUpdated_time }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Employee Name')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.employee_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Address')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.address }}</span>
        </template>
      </el-table-column>
      <el-table-column label="Map" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <a :href="'http://maps.google.com/maps?q='+scope.row.lat+','+scope.row.long+''" target="_blank"><el-button type="primary">Show Map</el-button></a>
          <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
        </template>
      </el-table-column>
    </el-table>

    <pagination :data="list" style="float:right;margin-top: 15px;" @pagination-change-page="getTracks"/>
  </div>
</template>

<script>
import { getEmployeeTracks, allEmployees } from '@/api/hr'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
var moment = require('moment')

export default {
  name: 'Employee',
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
      tableKey: 0,
      employee_id: null,
      employeeList: null,
      offDay: null,
      shifts: null,
      officeHours: null,
      leaveCategory: null,
      salarySetting: null,
      branch: null,
      employType: null,
      employeeRole: null,
      presentAddress: null,
      parmanentAddress: null,
      salarySettingField: false,
      list: {},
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
        date: moment().format('YYYY-MM-DD')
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
    // this.getAllAsyncMethods()
    this.getEmployees()
    // this.getTracks()
  },
  methods: {
    getEmployees() {
      this.listLoading = true
      allEmployees().then(response => {
        this.employeeList = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getTracks(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.listLoading = true
      getEmployeeTracks(this.temp, page).then(response => {
        console.log(response.data.data)
        this.list = response.data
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
      this.temp.shift_id = []
      for (var key in row.shifts) {
        if (row.shifts.hasOwnProperty(key)) {
          this.temp.shift_id.push(row.shifts[key]['id'])
        }
      }

      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"first_name":"' +
            this.temp.first_name + '","last_name":"' + this.temp.last_name + '","display_name":"' +
            this.temp.display_name + '","email":"' + this.temp.email + '","password":"' + this.temp.password + '","phone":"' +
            this.temp.phone + '","dob":"' + this.temp.dob + '","national_id":"' + this.temp.national_id + '","gender":"' +
            this.temp.gender + '","marital_status":"' + this.temp.marital_status + '","workstation":"' +
            this.temp.workstation + '","joined_date":"' + this.temp.joined_date + '","supervisors":"' +
            this.temp.supervisors + '","approver_id":"' + this.temp.approver_id + '","department_id":"' +
            this.temp.department_id + '","employment_status_id":"' + this.temp.employment_status_id + '","supervisor_id":"' +
            this.temp.supervisor_id + '","driving_license":"' + this.temp.driving_license + '","immigration_status":"' +
            this.temp.immigration_status + '","nationality":"' + this.temp.nationality + '","confirmation_date":"' +
            this.temp.confirmation_date + '","shift_id":"' + this.temp.shift_id + '","off_day_id":"' +
            this.DefaultOffDay + '","leavecategory_id":"' + this.DefaultLeaveCategory + '","salary_setting_id":"' +
            this.DefaultSalarySetting + '","employee_type_id":"' + this.temp.employee_type_id + '","employee_role_id":"' +
            this.temp.employee_role_id + '","present_address_id":"' + this.temp.present_address_id + '","permanent_address_id":"' +
            this.temp.permanent_address_id + '","branch_id":"' + this.temp.branch_id + '"}'
          // alert(data)
          UpdateEmployee(data, this.temp.id).then(response => {
            // console.log('Receving Data from DB '+response.data.data)
            // this.total = response.data
            // alert(response.data.data)
            // this.dialogFormVisibleSalarySetting = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Updated',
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
