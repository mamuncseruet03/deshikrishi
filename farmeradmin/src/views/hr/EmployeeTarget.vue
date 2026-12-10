<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-model="filter.employee_id" filterable placeholder="Select Employee">
        <el-option
          v-for="item in employeeList"
          :key="item.id"
          :label="item.display_name"
          :value="item.id"/>
      </el-select>
      <el-button v-waves :disabled="!filter.employee_id" type="primary" icon="el-icon-search" @click="getEmployeeTarget(1,filter.employee_id)">Search Target</el-button>
      <el-button v-waves v-if="filter.employee_id" type="primary" @click="filter.employee_id=null;getEmployeeTarget()">Clear Search</el-button>
      <el-button v-waves type="primary" icon="el-icon-plus" @click="handleCreate">Add Target</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="targets.data"
      border
      fit
      highlight-current-row
      style="width: 100%;">
      <el-table-column :label="$t('Date')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.date }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Employee Name')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.employee.display_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Target')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.target }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Action')" min-width="150px">
        <template slot-scope="scope">
          <el-button type="danger" size="mini" @click="deleteTarget(scope.row)">Delete</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('Select Employee')" prop="employee_id">
          <el-select v-model="temp.employee_id" filterable placeholder="Select Employee">
            <el-option
              v-for="item in employeeList"
              :key="item.id"
              :label="item.display_name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Target')" prop="target">
          <el-input v-model="temp.target" placeholder="Target"/>
        </el-form-item>
        <el-form-item :label="$t('Month')" prop="date">
          <el-date-picker
            v-model="temp.date"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="Start Month"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

    <pagination :data="targets" style="float:right;margin-top: 15px;" @pagination-change-page="getEmployeeTarget"/>
  </div>
</template>

<script>
import { getEmployeeTarget, getEmployeeTargetStore, getEmployeeTargetUpdate, deleteEmployeeTarget, allEmployees } from '@/api/hr'
import waves from '@/directive/waves' // Waves directive
import pagination from 'laravel-vue-pagination'
var moment = require('moment')

export default {
  name: 'Employee',
  components: { pagination },
  directives: { waves },
  data() {
    return {
      tableKey: 0,
      targets: {},
      employeeList: null,
      listLoading: true,
      filter: {
        employee_id: null
      },
      temp: {
        employee_id: null,
        date: moment().format('YYYY-MM-DD'),
        target: 0
      },
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        create: 'Create'
      },
      dialogPvVisible: false,
      rules: {
        employee_id: [{ required: true, message: 'Employee is required', trigger: 'change' }],
        date: [{ required: true, message: 'Date is required', trigger: 'change' }],
        target: [{ required: true, message: 'Target is required', trigger: 'blur' }]
      }
    }
  },
  created() {
    // this.getAllAsyncMethods()
    this.getEmployeeTarget()
    this.getEmployees()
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
    getEmployeeTarget(page, employee_id) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.listLoading = true
      getEmployeeTarget(page, employee_id).then(response => {
        this.targets = response.data.data.targets
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    resetTemp() {
      this.temp = {
        employee_id: null,
        date: moment().format('YYYY-MM-DD'),
        target: 0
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
          getEmployeeTargetStore(this.temp).then(res => {
            if (res.data.code == '200') {
              this.dialogFormVisible = false
              this.getEmployeeTarget()
              this.$notify({
                title: 'Message',
                message: res.data.message,
                type: 'success',
                duration: 2000
              })
            } else {
              this.$notify({
                title: 'Message',
                message: res.data.message,
                type: 'error',
                duration: 2000
              })
            }
          })
        }
      })
    },
    deleteTarget(row) {
      this.$confirm('Do you want to delete?', 'Warning', {
        confirmButtonText: 'OK',
        cancelButtonText: 'Cancel',
        type: 'warning'
      }).then(() => {
        deleteEmployeeTarget(row.id).then(res => {
          if (res.data.code == '200') {
            this.dialogFormVisible = false
            this.getEmployeeTarget()
            this.$notify({
              title: 'Message',
              message: res.data.message,
              type: 'success',
              duration: 2000
            })
          } else {
            this.$notify({
              title: 'Message',
              message: res.data.message,
              type: 'error',
              duration: 2000
            })
          }
        })
      }).catch(() => {
        this.$notify({
          title: 'Canceled',
          message: 'Delete Canceled',
          type: 'success',
          duration: 2000
        })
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
          // alert(data)
          getEmployeeTargetUpdate(this.temp).then(res => {
            if (res.data.code == '200') {
              this.getEmployeeTarget()
              this.dialogFormVisible = false
              this.$notify({
                title: 'Message',
                message: res.data.message,
                type: 'success',
                duration: 2000
              })
            } else {
              this.$notify({
                title: 'Message',
                message: res.data.message,
                type: 'error',
                duration: 2000
              })
            }
          })
        }
      })
    }
  }
}
</script>
