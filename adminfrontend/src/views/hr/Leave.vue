<template>
  <div class="app-container">

    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('Apply Date')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.apply_date }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Leave Dates')" min-width="200px">
        <template slot-scope="scope">
          <span>{{ scope.row.from_date }} - {{ scope.row.to_date }}</span>
          <!--<br><span class="text-center">To</span> <br>-->
          <!--<span>{{ scope.row.to_date }}</span>-->
        </template>
      </el-table-column>
      <el-table-column :label="$t('Start time')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.start_time }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('End time')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.end_time }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Comment')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.comments }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Description')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.description }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('leave status')" min-width="350px" class="text-center">
        <template slot-scope="scope">
          <span v-if="scope.row.leave_status=='Approved'">
            <!--<i class="el-icon-success" style="color: #2ff30e;"></i> -->
          <el-button type="success" icon="el-icon-success" size="mini" > Approve</el-button>
          <el-button @click="changeStatus(scope.row,'Pending')" type="" icon="el-icon-warning" size="mini" >Pending</el-button>
          <el-button @click="changeStatus(scope.row,'Rejected')" type="" icon="el-icon-error"  size="mini">Rejected</el-button>
          </span>
          <span v-if="scope.row.leave_status=='Pending'">
            <el-button  type="warning" icon="el-icon-warning" size="mini">Pending</el-button>
          <el-button @click="changeStatus(scope.row,'Approved')" icon="el-icon-success" size="mini" >Approved</el-button>
          <el-button @click="changeStatus(scope.row,'Rejected')" icon="el-icon-error"  size="mini">Rejected</el-button>
          </span>
          <span v-if="scope.row.leave_status=='Rejected'">
            <el-button  type="danger" icon="el-icon-error" size="mini" >Rejected</el-button>
          <el-button @click="changeStatus(scope.row,'Approved')" icon="el-icon-success" size="mini" >Approved</el-button>
          <el-button @click="changeStatus(scope.row,'Pending')" icon="el-icon-warning"  size="mini">Pending</el-button>
          </span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Leave type')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.leave_type }}</span>
        </template>
      </el-table-column>
    </el-table>

    <pagination style="float:right;margin-top: 15px;" :data="list" @pagination-change-page="getLeave"></pagination>

    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 100%;">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>

        <el-form-item :label="$t('First Name')" prop="first_name">
          <el-input v-model="temp.first_name" placeholder="First Name"/>
        </el-form-item>

        <el-form-item :label="$t('Last Name')" prop="last_name">
          <el-input v-model="temp.last_name" placeholder="Last Name"/>
        </el-form-item>

        <el-form-item :label="$t('Display Name')" prop="display_name">
          <el-input v-model="temp.display_name" placeholder="Display Name"/>
        </el-form-item>

        <el-form-item :label="$t('Email')" prop="Email">
          <el-input v-model="temp.email" placeholder="Email"/>
        </el-form-item>

        <el-form-item :label="$t('Password')" prop="Password">
          <el-input v-model="temp.password" placeholder="Password"/>
        </el-form-item>

        <el-form-item :label="$t('Phone')" prop="Phone">
          <el-input v-model="temp.phone" placeholder="Phone"/>
        </el-form-item>

        <el-form-item :label="$t('Date of birth')" prop="dob">
          <el-input v-model="temp.dob" placeholder="Date of birth"/>
        </el-form-item>

        <el-form-item :label="$t('National ID')" prop="national_id">
          <el-input v-model="temp.national_id" placeholder="National ID"/>
        </el-form-item>

        <el-form-item :label="$t('Gender')" prop="gender">
          <el-input v-model="temp.gender" placeholder="Gender"/>
        </el-form-item>

        <el-form-item :label="$t('Marital Status')" prop="marital_status">
          <el-input v-model="temp.marital_status" placeholder="Marital Status"/>
        </el-form-item>

        <el-form-item :label="$t('Workstation')" prop="workstation">
          <el-input v-model="temp.workstation" placeholder="Jorkstation"/>
        </el-form-item>

        <el-form-item :label="$t('Joined date')" prop="joined_date">
          <el-input v-model="temp.joined_date" placeholder="joined date"/>
        </el-form-item>

        <el-form-item :label="$t('Office hour')" prop="office_hour_id">
          <el-select v-model="temp.office_hour_id" placeholder="Select Office hour">
            <el-option
              v-for="item in officeHours"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Off day')" prop="off_day_id">
          <el-select v-model="temp.off_day_id" placeholder="Select Off Day">
            <el-option
              v-for="item in offDay"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Leavecategory')" prop="leavecategory_id">
          <el-select v-model="temp.leavecategory_id" placeholder="Select Leavecategory">
            <el-option
              v-for="item in leaveCategory"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Salary setting')" prop="salary_setting_id">
          <el-select v-model="temp.salary_setting_id" placeholder="Select Salary setting">
            <el-option
              v-for="item in salarySetting"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>

          <el-button v-if="!salarySettingField" type="primary" icon="el-icon-plus" circle @click="salarySettingField=true"></el-button>
          <el-button v-if="salarySettingField" type="primary" icon="el-icon-minus" circle @click="salarySettingField=false"></el-button>

          <div v-if="salarySettingField"style="margin-top: 20px; margin-right: 70px; margin-left: -70px;">
            <el-form-item :label="$t('Name')" prop="name">
              <el-input v-model="temp.name" placeholder="Name"/>
            </el-form-item>
            <el-form-item :label="$t('Basic')" prop="Basic">
              <el-input v-model="temp.basic" placeholder="Basic"/>
            </el-form-item>

            <el-form-item :label="$t('House Rent')" prop="house_rent">
              <el-input v-model="temp.house_rent" placeholder="House Rent"/>
            </el-form-item>
            <el-form-item :label="$t('TADA')" prop="tada">
              <el-input type="number" v-model="temp.tada" placeholder="TADA"/>
            </el-form-item>
            <el-form-item :label="$t('Lunch')" prop="lunch">
              <el-input type="number" v-model="temp.lunch" placeholder="Lunch"/>
            </el-form-item>
            <el-form-item :label="$t('Mobile')" prop="mobile">
              <el-input type="number" v-model="temp.mobile" placeholder="Mobile"/>
            </el-form-item>
            <el-form-item :label="$t('Medical Allowance')" prop="medical">
              <el-input type="number" v-model="temp.medical" placeholder="Medical Allowance"/>
            </el-form-item>
            <el-form-item :label="$t('Deduct')" prop="deduct">
              <el-input type="number" v-model="temp.deduct" placeholder="Deduct"/>
            </el-form-item>
            <el-form-item :label="$t('Incentive')" prop="incentive">
              <el-input type="number" v-model="temp.incentive" placeholder="Incentive"/>
            </el-form-item>
          </div>
          <el-button  type="primary" style="float:right;margin-top: 30px;" @click="salarySettingField = false">{{ $t('Save & Assign') }}</el-button>
        </el-form-item>
        <el-form-item :label="$t('Employee type')" prop="employee_type_id">
          <el-select v-model="temp.employee_type_id" placeholder="Select Employee type">
            <el-option
              v-for="item in offDay"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Employee role')" prop="employee_role_id">
          <el-select v-model="temp.employee_role_id" placeholder="Select Employee role">
            <el-option
              v-for="item in employeeRole"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Present address')" prop="present_address_id">
          <el-select v-model="temp.present_address_id" placeholder="Select Present address">
            <el-option
              v-for="item in presentAddress"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Permanent address')" prop="permanent_address_id">
          <el-select v-model="temp.permanent_address_id" placeholder="Select Permanent address">
            <el-option
              v-for="item in parmanentAddress"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Branch')" prop="branch_id">
          <el-select v-model="temp.branch_id" placeholder="Select Branch">
            <el-option
              v-for="item in branch"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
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
import {ChangeLeaveStatus, getLeave,getEmployees, searchAttendce, createArticle, updateBillType } from '@/api/hr'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'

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
      datepicker: [],
      offDay: null,
      officeHours: null,
      leaveCategory: null,
      salarySetting: null,
      branch:null,
      employType:null,
      employeeRole:null,
      presentAddress:null,
      parmanentAddress:null,
      salarySettingField:false,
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
    this.getLeave()
  },
  methods: {
    changeStatus(row,data){

      // row.leave_status = data;
      var query = '{"action":"update","id":"'+row.id+'","leave_status":"'+data+'"}'
      // // alert(data)
      ChangeLeaveStatus(query).then(response => {
        row.leave_status = data;
        // this.total = response.data
        // alert(response.data.data)
        // this.dialogFormVisibleSalarySetting = false

        this.$notify({
          title: 'Updated',
          message: 'Successfully updated ',
          type: 'success',
          duration: 2000
        })
        // window.location.href='/hr/employee'
      })
    },
    getLeave(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.loading = false
      getLeave(page).then(response => {
        this.list = response.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    searchAttendce() {
      // alert(this.daterange[0])
      var data = '{"start":"'+this.temp.startDate+'","end":"'+this.temp.endDate+'","employee_id":"'+this.employee_id+'"}'
      // alert(data)
      searchAttendce(data).then(response => {
        this.list = response.data.data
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
              title: 'Generated',
              message: 'Successfully generated ',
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
