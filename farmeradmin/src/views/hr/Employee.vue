<template>
  <div class="app-container">
    <div class="filter-container">
      <!--<el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>-->
      <!--<el-select v-model="salesman" placeholder="Select Status" class="statistic-select" @change="filterBy('salesman_id',salesman)">-->
      <!--<el-option-->
      <!--v-for="item in salesmanLists"-->
      <!--:key="item.id"-->
      <!--:label="item.first_name"-->
      <!--:value="item.id"/>-->
      <!--</el-select>-->
      <!--@change="filterBy('employment_status_id', temp.employment_status_id)"-->
      <el-select v-if="this.$store.getters.roles.includes('super_admin')" v-model="temp.employment_status_id" placeholder="Employment Status" style="margin-top: -10px;">
        <el-option
          v-for="item in employmentStatus"
          :key="item.id"
          :label="item.title"
          :value="item.id"/>
      </el-select>
      <el-button v-waves v-if="this.$store.getters.roles.includes('super_admin')" class="filter-item" type="primary" icon="el-icon-search" @click="filterBy">Filter</el-button>
      <router-link to="employee/add" >
        <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit">{{ $t('table.add') }}</el-button>
      </router-link>
      <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button>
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
      <el-table-column :label="$t('table.id')" prop="BillTypeId" sortable="custom" align="center" width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Display Name')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.display_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Email')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.email }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Phone')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.phone }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Employee ID')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.employee_id }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Branch')" min-width="150px">
        <template slot-scope="scope">
          <div v-for="br in branch">
            <span v-if="br.id == scope.row.branch_id">{{ br.name }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column v-if="this.$store.getters.roles.includes('super_admin')" :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
        </template>
      </el-table-column>
    </el-table>

    <pagination :data="list" style="float:right;margin-top: 15px;" @pagination-change-page="getEmployees"/>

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
          <el-date-picker
            v-model="temp.dob"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="Date of birth"
            style="width: 100%"/>
        </el-form-item>

        <el-form-item :label="$t('National ID')" prop="national_id">
          <el-input v-model="temp.national_id" placeholder="National ID"/>
        </el-form-item>

        <el-form-item :label="$t('Gender')" prop="gender">
          <el-select v-model="temp.gender" placeholder="Select Gender" style="width: 100%;">
            <el-option
              v-for="item in genders"
              :key="item.id"
              :label="item.name"
              :value="item.name"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('Marital Status')" prop="marital_status">
          <el-select v-model="temp.marital_status" placeholder="Select Marital Status" style="width: 100%;">
            <el-option
              v-for="item in maritals"
              :key="item.id"
              :label="item.name"
              :value="item.name"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('Workstation')" prop="workstation">
          <el-input v-model="temp.workstation" placeholder="Jorkstation"/>
        </el-form-item>

        <el-form-item :label="$t('Nationality')" prop="Nationality">
          <el-select v-model="temp.nationality" placeholder="Select Marital Status" style="width: 100%;">
            <el-option
              v-for="item in nationalities"
              :key="item.id"
              :label="item.name"
              :value="item.name"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('Immigration Status')" prop="immigration_status">
          <el-select v-model="temp.immigration_status" placeholder="Select Immigration Status" style="width: 100%;">
            <el-option
              v-for="item in immigrations"
              :key="item.id"
              :label="item.name"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('Driving License No')" prop="driving_license">
          <el-input v-model="temp.driving_license" placeholder="Driving License No"/>
        </el-form-item>

        <el-form-item :label="$t('Employment Status')" prop="employment_status_id">
          <el-select v-model="temp.employment_status_id" placeholder="Employment Status" style="width: 100%">
            <el-option
              v-for="item in employmentStatus"
              :key="item.id"
              :label="item.title"
              :value="item.id"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('Department')" prop="department_id">
          <el-select v-model="temp.department_id" placeholder="Select Department" style="width: 100%">
            <el-option
              v-for="item in departments"
              :key="item.id"
              :label="item.title"
              :value="item.id"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('Joined date')" prop="joined_date">
          <el-date-picker
            v-model="temp.joined_date"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="Joined date"
            style="width: 100%"/>
        </el-form-item>

        <el-form-item :label="$t('Confirmation_date')" prop="confirmation_date">
          <el-date-picker
            v-model="temp.confirmation_date"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="Joined date"
            style="width: 100%"/>
        </el-form-item>

        <el-form-item :label="$t('Supervisor')" prop="supervisor_id">
          <el-select v-model="temp.supervisor_id" filterable placeholder="Select Supervisors" style="width: 100%">
            <el-option
              v-for="item in sup"
              :key="item.id"
              :label="item.display_name"
              :value="item.id"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('Indirect Supervisors')" prop="supervisors">
          <el-select v-model="supervisors" filterable multiple placeholder="Select Supervisors" style="width: 100%" @change="pushCurrentSupervisor">
            <el-option
              v-for="item in sup"
              :key="item.id"
              :label="item.display_name"
              :value="item.id"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('Approvers')" prop="approver_id">
          <el-select v-model="approver" filterable multiple placeholder="Select Approver" style="width: 100%" @change="pushCurrentAprove">
            <el-option
              v-for="item in sup"
              :key="item.id"
              :label="item.display_name"
              :value="item.id"/>
          </el-select>
        </el-form-item>

        <!--<el-form-item :label="$t('Office hour')" prop="office_hour_id">-->
        <!--<el-select v-model="temp.office_hour_id" placeholder="Select Office hour">-->
        <!--<el-option-->
        <!--v-for="item in officeHours"-->
        <!--:key="item.id"-->
        <!--:label="item.name"-->
        <!--:value="item.id">-->
        <!--</el-option>-->
        <!--</el-select>-->
        <!--</el-form-item>-->

        <!--{{temp}}-->
        <el-form-item :label="$t('Shift')" prop="office_hour_id">
          <el-select v-model="shift" multiple placeholder="Select Shift" style="width: 100%" @change="pushCurrentShift">
            <el-option
              v-for="item in shifts"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Off day')" prop="off_day_id">
          <el-select v-model="temp.off_day_id" placeholder="Select Off Day" style="width: 100%">
            <el-option
              v-for="item in offDay"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Leavecategory')" prop="leavecategory_id">
          <el-select v-model="temp.leavecategory_id" placeholder="Select Leavecategory" style="width: 100%">
            <el-option
              v-for="item in leaveCategory"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Salary setting')" prop="salary_setting_id">
          <el-select v-model="temp.salary_setting_id" placeholder="Select Salary setting" style="width: 100%">
            <el-option
              v-for="item in salarySetting"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Employee type')" prop="employee_type_id">
          <el-select v-model="temp.employee_type_id" placeholder="Select Employee type" style="width: 100%">
            <el-option
              v-for="item in employeeType"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Employee ID')" prop="employee_id">
          <el-input v-model="temp.employee_id" placeholder="Employee ID"/>
        </el-form-item>
        <el-form-item :label="$t('Employee role')" prop="employee_role_id">
          <el-select v-model="temp.employee_role_id" placeholder="Select Employee role" style="width: 100%">
            <el-option
              v-for="item in employeeRole"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('Present address')" prop="present_address">
          <el-input v-model="temp.present_address" placeholder="Present address"/>
        </el-form-item>
        <el-form-item :label="$t('Permanent address')" prop="permanent_address">
          <el-input v-model="temp.permanent_address" placeholder="Permanent address"/>
        </el-form-item>
        <!--        <el-form-item :label="$t('Present address')" prop="present_address_id">-->
        <!--          <el-select v-model="temp.present_address_id" placeholder="Select Present address" style="width: 100%">-->
        <!--            <el-option-->
        <!--              v-for="item in presentAddress"-->
        <!--              :key="item.id"-->
        <!--              :label="item.address1"-->
        <!--              :value="item.id">-->
        <!--            </el-option>-->
        <!--          </el-select>-->
        <!--        </el-form-item>-->
        <!--        <el-form-item :label="$t('Permanent address')" prop="permanent_address_id">-->
        <!--          <el-select v-model="temp.permanent_address_id" placeholder="Select Permanent address" style="width: 100%">-->
        <!--            <el-option-->
        <!--              v-for="item in parmanentAddress"-->
        <!--              :key="item.id"-->
        <!--              :label="item.address1"-->
        <!--              :value="item.id">-->
        <!--            </el-option>-->
        <!--          </el-select>-->
        <!--        </el-form-item>-->
        <el-form-item :label="$t('Branch')" prop="branch_id">
          <el-select v-model="temp.branch_id" placeholder="Select Branch" style="width: 100%">
            <el-option
              v-for="item in branch"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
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
import axios from 'axios'
import {
  getEmploymentSatus, getDepartment,
  getEmployeeRoles, getEmployeeType, getAddress, getEmployees,
  getoffDays, getOfficeHours, getLeaveCategory, getSalarySetting, fetchPv, createArticle,
  UpdateEmployee, getShift, getFilterBy, allEmployees } from '@/api/hr'
import { getBranch } from '@/api/inventory'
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
      offDay: null,
      sup: null,
      DefaultOffDay: null,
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
      sup: {
        display_name: ''
      },
      shifts: {
        name: ''
      },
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
      genders: [
        { name: 'Male', id: 'Male' },
        { name: 'Female', id: 'Female' },
        { name: 'Others', id: 'Others' }
      ],
      maritals: [
        { name: 'Married', id: 'Married' },
        { name: 'Unmarried', id: 'Unmarried' },
        { name: 'Others', id: 'Others' }
      ],
      nationalities: [
        { name: 'Bangladesh', id: 'Bangladesh' },
        { name: 'Indian', id: 'Indian' },
        { name: 'Other Countries', id: 'Other Countries' }
      ],
      immigrations: [
        { name: 'Yes', id: 'Yes' },
        { name: 'No', id: 'No' }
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
        status: 'published',
        password: '',
        sup: []
      },
      shift: [],
      supervisors: [],
      approver: [],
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
    this.getAllMethod()
  },
  methods: {
    getAllMethod() {
      this.getEmployees()
      // this.getEmployee()
      this.getAllEmployee()
      this.getoffDays()
      this.getOfficeHours()
      this.getLeaveCategory()
      this.getSalarySetting()
      this.getEmployeeType()
      this.getEmployeeRoles()

      this.getAllBranches()
      this.getPresentAddress()
      this.getParmanentAddress()
      this.getEmploymentSatus()
      this.getDepartment()
      this.getShift()
    },
    async getAllAsyncMethods() {
      await axios.get('http://103.54.150.38/hrmLaravel/api/employee?page=1')
        .then(function(response) {
          // handle success
          console.log('(1) handle success ' + response.data)
        })
      await axios.get('http://103.54.150.38/hrmLaravel/api/offday')
        .then(function(response) {
          // handle success
          console.log('(2) handle success ' + response.data)
        })
      await axios.get('http://103.54.150.38/hrmLaravel/api/office-hour')
        .then(function(response) {
          // handle success
          console.log('(3) handle success ' + response.data)
        })
      await axios.get('http://103.54.150.38/hrmLaravel/api/holiday')
        .then(function(response) {
          // handle success
          console.log('(4) handle success ' + response.data)
        })
      await axios.get('http://103.54.150.38/erpLaravel/api/branch?page=1')
        .then(function(response) {
          // handle success
          console.log('(5) handle success erpLaravel ' + response.data)
        })
    },
    pushCurrentShift() {
      this.shift = this.shift
    },
    pushCurrentSupervisor() {
      this.supervisors = this.supervisors
    },
    pushCurrentAprove() {
      this.approver = this.approver
    },
    getEmployees(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.loading = false
      getEmployees(page).then(response => {
        console.log(response.data.data)
        this.list = response.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    // getEmployee() {
    //   this.loading = false
    //   getEmployees().then(response => {
    //     console.log(response.data.data)
    //     //this.sup = response.data.data
    //     setTimeout(() => {
    //       this.listLoading = false
    //     }, 1.5 * 1000)
    //   })
    // },

    getAllEmployee() {
      this.loading = false
      allEmployees().then(response => {
        console.log(response.data.data)
        this.sup = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getoffDays() {
      this.loading = false
      getoffDays().then(response => {
        console.log(response.data.data)
        this.offDay = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getShift() {
      this.loading = false
      getShift().then(response => {
        console.log('=========shifts ==============' + response.data.data)
        this.shifts = response.data.data.shifts
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getEmploymentSatus() {
      this.loading = false
      getEmploymentSatus().then(response => {
        this.employmentStatus = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getDepartment() {
      this.loading = false
      getDepartment().then(response => {
        this.departments = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getOfficeHours() {
      this.loading = false
      getOfficeHours().then(response => {
        console.log(response.data.data)
        this.officeHours = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getLeaveCategory() {
      this.loading = false
      getLeaveCategory().then(response => {
        console.log(response.data.data)
        this.leaveCategory = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getSalarySetting() {
      this.loading = false
      getSalarySetting().then(response => {
        console.log(response.data.data)
        this.salarySetting = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getEmployeeRoles() {
      this.loading = false
      getEmployeeRoles().then(response => {
        console.log(response.data.data)
        this.employeeRole = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getEmployeeType() {
      this.loading = false
      getEmployeeType().then(response => {
        console.log(response.data.data)
        this.employeeType = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getPresentAddress() {
      this.loading = false
      getAddress().then(response => {
        console.log(response.data.data)
        this.presentAddress = response.data.data
      })
    },
    getParmanentAddress() {
      this.loading = false
      getAddress().then(response => {
        console.log(response.data.data)
        this.parmanentAddress = response.data.data
      })
    },

    getAllBranches() {
      this.loading = false
      getBranch().then(response => {
        console.log(response.data.data)
        this.branch = response.data.data
      })
    },
    filterBy() {
      this.listLoading = true
      getFilterBy('employment_status_id', this.temp.employment_status_id).then(response => {
        console.log(response.data.data)
        this.list = response.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
      console.log(branch)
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
              title: 'Success',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },

    handleUpdate(row) {
      this.temp = Object.assign({}, row)
      // copy obj
      this.temp.shift_id = []
      this.temp.password = ''
      this.shift = []
      for (var key in row.shifts) {
        if (row.shifts.hasOwnProperty(key)) {
          this.shift.push(row.shifts[key]['id'])
        }
      }
      // for (var key in row.supervisors) {
      //   if (row.supervisors.hasOwnProperty(key)) {
      //     this.supervisors.push(row.supervisors[key]['id'])
      //   }
      // }
      this.shift = row.shifts.map(shift => shift.id)
      this.supervisors = row.supervisors.map(sup => sup.id)
      this.approver = row.approvers.map(appr => appr.id)

      // for (var key in row.sup) {
      //   if (row.sup.hasOwnProperty(key)) {
      //     this.approver.push(row.sup[key]['id'])
      //   }
      // }

      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          // var data = '{"first_name":"'
          //   +this.temp.first_name+'","last_name":"'+this.temp.last_name+'","display_name":"'
          //   +this.temp.display_name+'","email":"'+this.temp.email+'","password":"'+this.temp.password+'","phone":"'
          //   +this.temp.phone+'","dob":"'+this.temp.dob+'","national_id":"'+this.temp.national_id+'","gender":"'
          //   +this.temp.gender+'","marital_status":"'+this.temp.marital_status+'","workstation":"'
          //   +this.temp.workstation+'","joined_date":"'+this.temp.joined_date+'","supervisors":"'
          //   +this.temp.supervisors+'","approver_id":"'+this.temp.approver_id+'","department_id":"'
          //   +this.temp.department_id+'","employment_status_id":"'+this.temp.employment_status_id+'","supervisor_id":"'
          //   +this.temp.supervisor_id+'","driving_license":"'+this.temp.driving_license+'","immigration_status":"'
          //   +this.temp.immigration_status+'","nationality":"'+this.temp.nationality+'","confirmation_date":"'
          //   +this.temp.confirmation_date+'","shift_id":"'+this.temp.shift_id+'","off_day_id":"'
          //   +this.temp.off_day_id+'","leavecategory_id":"'+this.temp.leavecategory_id+'","salary_setting_id":"'
          //   +this.temp.salary_setting_id+'","employee_type_id":"'+this.temp.employee_type_id+'","employee_role_id":"'
          //   +this.temp.employee_role_id+'","present_address_id":"'+this.temp.present_address_id+'","permanent_address_id":"'
          //   +this.temp.permanent_address_id+'","branch_id":"'+this.temp.branch_id+'"}'
          // alert(data)
          this.temp.approver_id = this.approver
          this.temp.supervisors = this.supervisors
          this.temp.shift_id = this.shift
          // this.temp.driving_license === 'undefined' ? '' : this.temp.driving_license;
          UpdateEmployee(this.temp, this.temp.id).then(response => {
            // console.log('Receving Data from DB '+response.data.data)
            // this.total = response.data
            // alert(response.data.data)
            this.getEmployees()
            this.dialogFormVisible = false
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
        title: 'Success',
        message: 'Successfully Deleted',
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
  .filter-container .filter-item {
    display: inline-block;
    vertical-align: middle;
    margin-bottom: 0px;
  }
</style>
