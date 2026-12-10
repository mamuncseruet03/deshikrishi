<template>
  <div class="app-container">
    <el-form ref="dataForm" :inline="true" :rules="rules" :model="temp" label-position="top" label-width="150px" style="width: 100%;">

      <el-form-item :label="$t('First Name')" prop="first_name">
        <el-input v-model="temp.first_name" placeholder="First Name"/>
      </el-form-item>

      <el-form-item :label="$t('Last Name')" prop="last_name">
        <el-input v-model="temp.last_name" placeholder="Last Name"/>
      </el-form-item>

      <el-form-item :label="$t('Display Name')" prop="display_name">
        <el-input v-model="temp.display_name" placeholder="Display Name"/>
      </el-form-item>

      <el-form-item :label="$t('Email')" prop="email">
        <el-input v-model="temp.email" placeholder="email"/>
      </el-form-item>

      <el-form-item :label="$t('Password')" prop="password">
        <el-input v-model="temp.password" placeholder="Password"/>
      </el-form-item>

      <el-form-item :label="$t('Phone')" prop="phone">
        <el-input v-model="temp.phone" placeholder="Phone"/>
      </el-form-item>

      <el-form-item :label="$t('Date of birth')" prop="dob">
        <el-date-picker
          v-model="temp.dob"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="Date of birth"/>
      </el-form-item>

      <el-form-item :label="$t('National ID')" prop="national_id">
        <el-input v-model="temp.national_id" placeholder="National ID"/>
      </el-form-item>

      <el-form-item :label="$t('Gender')" prop="gender">
        <el-select v-model="temp.gender" placeholder="Select Gender">
          <el-option
            v-for="item in genders"
            :key="item.id"
            :label="item.name"
            :value="item.name"/>
        </el-select>
      </el-form-item>

      <el-form-item :label="$t('Marital Status')" prop="marital_status">
        <el-select v-model="temp.marital_status" placeholder="Select Marital Status">
          <el-option
            v-for="item in maritals"
            :key="item.id"
            :label="item.name"
            :value="item.name"/>
        </el-select>
      </el-form-item>

      <el-form-item :label="$t('Workstation')" prop="workstation">
        <el-input v-model="temp.workstation" placeholder="Workstation"/>
      </el-form-item>
      <!--{{temp.nationality}}-->
      <el-form-item :label="$t('Nationality')" prop="nationality">
        <el-select v-model="temp.nationality" placeholder="Select Marital Status">
          <el-option
            v-for="item in nationalities"
            :key="item.id"
            :label="item.name"
            :value="item.name"/>
        </el-select>
      </el-form-item>

      <el-form-item :label="$t('Immigration Status')" prop="immigration_status">
        <el-select v-model="temp.immigration_status" placeholder="Select Immigration Status">
          <el-option
            v-for="item in immigrations"
            :key="item.id"
            :label="item.name"
            :value="item.name"/>
        </el-select>
      </el-form-item>

      <el-form-item :label="$t('Driving License No')" prop="driving_license">
        <el-input v-model="temp.driving_license" placeholder="Driving License No"/>
      </el-form-item>

      <el-form-item :label="$t('Employment Status')" prop="employment_status_id">
        <el-select v-model="temp.employment_status_id" placeholder="Employment Status">
          <el-option
            v-for="item in employmentStatus"
            :key="item.id"
            :label="item.title"
            :value="item.id"/>
        </el-select>
      </el-form-item>
      <el-form-item :label="$t('Department')" prop="department_id">
        <el-select v-model="temp.department_id" placeholder="Select Department">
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
          placeholder="Joined date"/>
      </el-form-item>
      <el-form-item :label="$t('Confirmation date')" prop="confirmation_date">
        <el-date-picker
          v-model="temp.confirmation_date"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="Confirmation date"/>
      </el-form-item>

      <el-form-item :label="$t('Supervisor')" prop="supervisor_id">
        <el-select v-model="temp.supervisor_id" filterable placeholder="Select Supervisors">
          <el-option
            v-for="item in sup"
            :key="item.id"
            :label="item.display_name"
            :value="item.id"/>
        </el-select>
      </el-form-item>
      <el-form-item :label="$t('Indirect Supervisors')" prop="supervisors">
        <el-select v-model="temp.supervisors" filterable multiple placeholder="Select Supervisors">
          <el-option
            v-for="item in sup"
            :key="item.id"
            :label="item.display_name"
            :value="item.id"/>
        </el-select>
      </el-form-item>
      <el-form-item :label="$t('Approvers')" prop="approver_id">
        <el-select v-model="temp.approver_id" filterable multiple placeholder="Select Approver">
          <el-option
            v-for="item in sup"
            :key="item.id"
            :label="item.display_name"
            :value="item.id"/>
        </el-select>
      </el-form-item>
      <!--<el-form-item :label="$t('Office hour')" prop="office_hour_id">-->
      <!--<el-select v-model="DefaultOfficeHour" placeholder="Select Office hour">-->
      <!--<el-option-->
      <!--v-for="item in officeHours"-->
      <!--:key="item.id"-->
      <!--:label="item.name"-->
      <!--:value="item.id">-->
      <!--</el-option>-->
      <!--</el-select>-->
      <!--</el-form-item>-->
      <el-form-item :label="$t('Shift')" prop="shift_id">
        <el-select v-model="temp.shift_id" multiple placeholder="Select Shift">
          <el-option
            v-for="item in shifts"
            :key="item.id"
            :label="item.name"
            :value="item.id"/>
        </el-select>
      </el-form-item>
      <el-form-item :label="$t('Off day')" prop="DefaultOffDay">
        <el-select v-model="temp.DefaultOffDay" placeholder="Select Off Day">
          <el-option
            v-for="item in offDay"
            :key="item.id"
            :label="item.name"
            :value="item.id"/>
        </el-select>
      </el-form-item>
      <el-form-item :label="$t('Leavecategory')" prop="DefaultLeaveCategory">
        <el-select v-model="temp.DefaultLeaveCategory" placeholder="Select Leavecategory">
          <el-option
            v-for="item in leaveCategory"
            :key="item.id"
            :label="item.name"
            :value="item.id"/>
        </el-select>
      </el-form-item>
      <el-form-item :label="$t('Salary setting')" prop="DefaultSalarySetting">
        <el-select v-model="temp.DefaultSalarySetting" placeholder="Select Salary setting">
          <el-option
            v-for="item in salarySetting"
            :key="item.id"
            :label="item.name"
            :value="item.id"/>
        </el-select>
        <el-button type="primary" icon="el-icon-plus" circle @click="handleCreateSalarySetting"/>
      </el-form-item>
      <el-form-item :label="$t('Employee type')" prop="employee_type_id">
        <el-select v-model="temp.employee_type_id" placeholder="Select Employee type">
          <el-option
            v-for="item in employeeType"
            :key="item.id"
            :label="item.name"
            :value="item.id"/>
        </el-select>
      </el-form-item>
      <el-form-item :label="$t('Employee role')" prop="employee_role_id">
        <el-select v-model="temp.employee_role_id" placeholder="Select Employee role">
          <el-option
            v-for="item in employeeRole"
            :key="item.id"
            :label="item.name"
            :value="item.id"/>
        </el-select>
      </el-form-item>
      <!--      {{temp.employee_id}}-->
      <el-form-item :label="$t('Employee ID')" prop="employee_id">
        <el-input v-model="temp.employee_id" placeholder="Employee ID"/>
      </el-form-item>
      <!--      <el-form-item :label="$t('Present address')" prop="present_address_id">-->
      <!--        <el-select v-model="temp.present_address_id" placeholder="Select Present address">-->
      <!--          <el-option-->
      <!--            v-for="item in presentAddress"-->
      <!--            :key="item.id"-->
      <!--            :label="item.address1"-->
      <!--            :value="item.id">-->
      <!--          </el-option>-->
      <!--        </el-select>-->
      <!--      </el-form-item>-->
      <el-form-item :label="$t('Present address')" prop="present_address">
        <el-input v-model="temp.present_address" placeholder="Present address"/>
      </el-form-item>
      <el-form-item :label="$t('Permanent address')" prop="permanent_address">
        <el-input v-model="temp.permanent_address" placeholder="Permanent address"/>
      </el-form-item>
      <!--{{branch}}-->
      <!--{{temp.branch_id}}-->
      <el-form-item :label="$t('Branch')" prop="branch_id" @click="getAllBranches">
        <el-select v-model="temp.branch_id" placeholder="Select Branch">
          <el-option
            v-for="item in branch"
            :key="item.id"
            :label="item.name"
            :value="item.id"/>
        </el-select>
      </el-form-item>
      <el-form-item style="float: right;margin-top: 80px;">
        <el-button type="primary" @click="createEmployee">Create</el-button>
      </el-form-item>
    </el-form>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisibleSalarySetting">
      <el-form ref="dataForm" :rules="rules" :model="salaryTemp" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">

        <el-form-item :label="$t('id')" prop="CashBankId" hidden>
          <el-input v-model="salaryTemp.id" placeholder="id"/>
        </el-form-item>

        <el-form-item :label="$t('Name')" prop="name">
          <el-input v-model="salaryTemp.name" placeholder="Name"/>
        </el-form-item>
        <el-form-item :label="$t('Basic')" prop="basic">
          <el-input v-model="salaryTemp.basic" placeholder="Basic"/>
        </el-form-item>
        <el-form-item :label="$t('House Rent')" prop="house_rent">
          <el-input v-model="salaryTemp.house_rent" placeholder="House Rent"/>
        </el-form-item>
        <el-form-item :label="$t('TADA')" prop="tada">
          <el-input v-model="salaryTemp.tada" type="number" placeholder="TADA"/>
        </el-form-item>
        <el-form-item :label="$t('Lunch')" prop="lunch">
          <el-input v-model="salaryTemp.lunch" type="number" placeholder="Lunch"/>
        </el-form-item>
        <el-form-item :label="$t('Mobile')" prop="mobile">
          <el-input v-model="salaryTemp.mobile" type="number" placeholder="Mobile"/>
        </el-form-item>
        <el-form-item :label="$t('Medical Allowance')" prop="medical">
          <el-input v-model="salaryTemp.medical" type="number" placeholder="Medical Allowance"/>
        </el-form-item>
        <el-form-item :label="$t('Deduct')" prop="deduct">
          <el-input v-model="salaryTemp.deduct" type="number" placeholder="Deduct"/>
        </el-form-item>
        <el-form-item :label="$t('Incentive')" prop="incentive">
          <el-input v-model="salaryTemp.incentive" type="number" placeholder="Incentive"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleSalarySetting = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createDataSalarySetting():updateDataLeave()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <!--{{total}}-->
  </div>
</template>

<script>
import {
  getDefaultSetting, getEmploymentSatus, getDepartment,
  getEmployeeRoles, getEmployeeType, getAddress, getEmployees, CreateEmployees, CreateSalarySetting,
  getoffDays, getOfficeHours, getLeaveCategory, getSalarySetting, fetchPv, createArticle,
  updateBillType, getShift, allEmployees } from '@/api/hr'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import { getBranch } from '@/api/inventory'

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
      DefaultOfficeHour: null,
      shifts: null,
      sup: null,
      DefaultOffDay: null,
      DefaultLeaveCategory: null,
      DefaultSalarySetting: null,
      offDay: null,
      Supervisors: null,
      officeHours: null,
      leaveCategory: null,
      salarySetting: null,
      employees: null,
      branch: null,
      employmentStatus: null,
      departments: null,
      employeeType: null,
      employeeRole: null,
      presentAddress: null,
      parmanentAddress: null,
      salarySettingField: false,
      dialogFormVisibleSalarySetting: false,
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
        { name: 'Bangladeshi', id: 'Bangladeshi' },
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
        nationality: 'Bangladeshi',
        immigration_status: 'No'
      },
      salaryTemp: {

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
        first_name: [{ required: true, message: 'First name is required', trigger: 'blur' }],
        last_name: [{ required: true, message: 'Last name is required', trigger: 'blur' }],
        display_name: [{ required: true, message: 'Display name is required', trigger: 'blur' }],
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        basic: [{ required: true, message: 'Basic is required', trigger: 'blur' }],
        house_rent: [{ required: true, message: 'House rent is required', trigger: 'blur' }],
        tada: [{ required: true, message: 'tada is required', trigger: 'blur' }],
        lunch: [{ required: true, message: 'lunch is required', trigger: 'blur' }],
        mobile: [{ required: true, message: 'mobileis required', trigger: 'blur' }],
        medical: [{ required: true, message: 'medical is required', trigger: 'blur' }],
        deduct: [{ required: true, message: 'deductive is required', trigger: 'blur' }],
        incentive: [{ required: true, message: 'incentive is required', trigger: 'blur' }],
        email: [{ required: true, message: 'Email is required', trigger: 'blur' }],
        password: [{ required: true, message: 'Password is required', trigger: 'blur' }],
        phone: [{ required: true, message: 'Phone is required', trigger: 'blur' }],
        dob: [{ required: true, message: 'Birthday is required', trigger: 'blur' }],
        national_id: [{ required: true, message: 'National ID is required', trigger: 'blur' }],
        gender: [{ required: true, message: 'Gender is required', trigger: 'blur' }],
        marital_status: [{ required: true, message: 'Marital status is required', trigger: 'blur' }],
        workstation: [{ required: true, message: 'Workstation is required', trigger: 'blur' }],
        nationality: [{ required: true, message: 'Nationality is required', trigger: 'blur' }],
        immigration_status: [{ required: true, message: 'Immigration status is required', trigger: 'blur' }],
        // driving_license: [{ required: true, message: 'Driving licence is required', trigger: 'blur' }],
        employment_status_id: [{ required: true, message: 'Employee status is required', trigger: 'blur' }],
        department_id: [{ required: true, message: 'Department is required', trigger: 'blur' }],
        joined_date: [{ required: true, message: 'joined date is required', trigger: 'blur' }],
        confirmation_date: [{ required: true, message: 'Confirm date is required', trigger: 'blur' }],
        // supervisor_id: [{ required: true, message: 'Supervisor is required', trigger: 'blur' }],
        // supervisors: [{ required: true, message: 'Indirect supervisor is required', trigger: 'blur' }],
        // approver_id: [{ required: true, message: 'Approver is required', trigger: 'blur' }],
        shift_id: [{ required: true, message: 'Shift is required', trigger: 'blur' }],
        DefaultOffDay: [{ required: true, message: 'Off day is required', trigger: 'blur' }],
        DefaultLeaveCategory: [{ required: true, message: 'Leavecategory is required', trigger: 'blur' }],
        DefaultSalarySetting: [{ required: true, message: 'Salary setting is required', trigger: 'blur' }],
        employee_type_id: [{ required: true, message: 'Employee type is required', trigger: 'blur' }],
        employee_role_id: [{ required: true, message: 'Employee role is required', trigger: 'blur' }],
        employee_id: [{ required: true, message: 'Employee id is required', trigger: 'blur' }],
        present_address: [{ required: true, message: 'Present Address is required', trigger: 'blur' }],
        present_address_id: [{ required: true, message: 'Present is required', trigger: 'blur' }],
        permanent_address_id: [{ required: true, message: 'Permanent is required', trigger: 'blur' }],
        branch_id: [{ required: true, message: 'Branch name is required', trigger: 'blur' }],
        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        title: [{ required: true, message: 'title is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  mounted() {
    // this.getAllBranches()
  },
  created() {
    this.getAllMethod()
  },
  methods: {
    getAllMethod() {
      this.getDefaultSetting()
      this.getEmployees()
      this.getoffDays()
      this.getOfficeHours()
      this.getLeaveCategory()
      this.getSalarySetting()
      this.getEmployeeType()
      this.getEmployeeRoles()
      this.getAllEmployee()

      setTimeout(() => {
        this.getAllBranches()
      }, 3.5 * 1000)
      setTimeout(() => {
        // this.getPresentAddress()
        // this.getParmanentAddress()
        this.getEmploymentSatus()
        this.getDepartment()
        this.getShift()
      }, 4.9 * 1000)
    },
    getDefaultSetting() {
      this.loading = false
      getDefaultSetting().then(response => {
        // alert(response.data.data.id)
        // console.log('response.data.data = '+response.data.data)
        this.DefaultOffDay = response.data.data.off_day_id
        this.DefaultOfficeHour = response.data.data.office_hour_id
        this.DefaultLeaveCategory = response.data.data.leavecategory_id
        this.DefaultSalarySetting = response.data.data.salary_setting_id
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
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

    getEmployees() {
      this.loading = false
      getEmployees().then(response => {
        console.log(response.data.data)
        this.list = response.data.data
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
    salaryResetTemp() {
      this.salaryTemp = {
        basic: 0,
        house_rent: 0,
        tada: 0,
        lunch: 0,
        mobile: 0,
        medical: 0,
        deduct: 0,
        incentive: 0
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
    handleCreateSalarySetting() {
      this.salaryResetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisibleSalarySetting = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createEmployee() {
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
            this.temp.DefaultOffDay + '","leavecategory_id":"' + this.temp.DefaultLeaveCategory + '","salary_setting_id":"' +
            this.temp.DefaultSalarySetting + '","employee_type_id":"' + this.temp.employee_type_id + '","employee_role_id":"' +
            this.temp.employee_role_id + '","employee_id":"' + this.temp.employee_id + '","present_address":"' + this.temp.present_address + '","permanent_address":"' +
            this.temp.permanent_address + '","branch_id":"' + this.temp.branch_id + '"}'
          // alert(data)
          CreateEmployees(data).then(response => {
            console.log('Receving Data from DB ' + response.data.data)
            this.total = response.data
            // alert(response.data.data)
            // this.dialogFormVisibleSalarySetting = false
            this.$notify({
              title: 'Success',
              message: 'Successfully created',
              type: 'success',
              duration: 2000
            })
            window.location.href = '/hr/employee'
          })
        }
      })
    },
    createDataSalarySetting() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"name":"' + this.salaryTemp.name + '","basic":"' + this.salaryTemp.basic + '","house_rent":"' + this.salaryTemp.house_rent + '","tada":"' + this.salaryTemp.tada + '","lunch":"' + this.salaryTemp.lunch + '","mobile":"' + this.salaryTemp.mobile + '","medical":"' + this.salaryTemp.medical + '","deduct":"' + this.salaryTemp.deduct + '","incentive":"' + this.salaryTemp.incentive + '","created_by":0}'
          CreateSalarySetting(data).then(response => {
            console.log('Receving Data from DB ' + response.data.data.id)
            // alert(response.data.data)
            this.dialogFormVisibleSalarySetting = false
            this.getSalarySetting()
            this.DefaultSalarySetting = response.data.data.id
            this.$notify({
              title: 'Success',
              message: 'Successfully Added ',
              type: 'success',
              duration: 2000
            })
          })
        }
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
              title: 'Success',
              message: 'Successfully added',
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
              title: 'Success',
              message: 'Successfully added',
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
        message: 'Successfully deleted',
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
