<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreate">{{ $t('table.add') }}</el-button>
      <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button>
    </div>
    <!--{{ userInfo.roles }}-->
    <!--{{ userInfo.roles.find(role => role.name == 'super_admin') }}-->
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('table.id')" prop="UserProfileId" sortable="custom" align="center" width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
          <!--{{ scope.row.roles.find(role => role.name == 'super_admin') }}-->
        </template>
      </el-table-column>
      <el-table-column :label="$t('Name')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
     <el-table-column :label="$t('Phone')" min-width="150px">
       <template slot-scope="scope">
         <span>{{ scope.row.mobile }}</span>
       </template>
     </el-table-column>
      <el-table-column :label="$t('email')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.email }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Roles')" min-width="150px">
        <template slot-scope="scope">
          <span v-for="role in scope.row.roles"><el-button size="mini">{{ role.title }}</el-button></span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button :disabled="scope.row.roles.find(role => role.name == 'super_admin')" type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
        </template>
      </el-table-column>
    </el-table>
    <pagination style="float:right;margin-top: 15px;" :data="list" @pagination-change-page="getUsers"></pagination>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">
        <!--{{ temp }}-->
<!--        <el-form-item :label="$t('Employee id')" prop="employee_id">-->
<!--          <el-select v-model="temp.employee_id" placeholder="Select Employee id" style="width: 100%" @change="onChangeEven()">-->
<!--            <el-option-->
<!--              v-for="item in allEmployees"-->
<!--              :key="item.id"-->
<!--              :label="item.employee_id"-->
<!--              :value="item.employee_id">-->
<!--            </el-option>-->
<!--          </el-select>-->
<!--        </el-form-item>-->
        <!-- <el-form-item :label="$t('Reference')" prop="reference">
          <el-input v-model="temp.reference" placeholder="Reference"/>
        </el-form-item> -->
        <el-form-item :label="$t('Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Name"/>
        </el-form-item>
        <el-form-item :label="$t('Mobile')" prop="mobile">
          <el-input v-model="temp.mobile" placeholder="mobile"/>
        </el-form-item>
        <el-form-item :label="$t('Email')" prop="email">
          <el-input v-model="temp.email" placeholder="Email"/>
        </el-form-item>
        <!-- <el-form-item v-if="dialogStatus=='create'" :label="$t('Password')" prop="password">
          <el-input v-model="temp.password" placeholder="Password"/>
        </el-form-item>
        <el-form-item v-if="dialogStatus!='create'" :label="$t('Password')">
          <el-input v-model="temp.password" placeholder="Password"/>
        </el-form-item> -->
        <el-form-item :label="$t('Roles')" prop="role_id">
          <el-select v-model="currentRoles" filterable multiple @change="pushCurrentRole" placeholder="Select Roles" style="width: 100%">
            <el-option
              v-for="item in roles"
              :key="item.id"
              :label="item.title"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" :disabled="currentRoles.length<1" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { getUsers, getRoles, createUser, updateUser } from '@/api/userRole'
// import { allEmployees } from '@/api/hr'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'

export default {
  name: 'UnitOfMeasure',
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
      list: null,
      roles: null,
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
        currentRoles: [],
        list: [
        ]
      },
      // allEmployees: [],
      currentRoles: [],
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        create: 'Create'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        // employee_id: [{ required: true, message: 'Employee id is required', trigger: 'change' }],
        name: [{ required: true, message: 'Name is required', trigger: 'change' }],
        mobile: [{ required: true, message: 'Mobile is required', trigger: 'change' }],
        email: [{ required: true, message: 'email is required', trigger: 'change' }],
        // password: [{ required: true, message: 'password is required', trigger: 'change' }],
        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        // role_id: [{ required: true, message: 'role_id is required', trigger: 'change' }],
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        title: [{ required: true, message: 'title is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  computed: {
    ...mapGetters([
      'name',
      'userInfo'
    ])
  },
  created() {
    this.getUsers()
    this.getRoles()
    // this.getAllEmployee()
    // this.updateUser()
  },
  methods: {
    // getAllEmployee() {
    //   allEmployees().then(response => {
    //     this.allEmployees = response.data.data
    //   })
    // },
    getUsers(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.loading = false
      getUsers(page).then(response => {
        // console.log(response.data.Items)
        this.list = response.data;
        console.log('Log================', response.data);
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    pushCurrentRole() {
      this.temp.currentRoles = this.currentRoles
    },
    // onChangeEven() {
    //   for(let i =0; i< this.allEmployees.length; i++) {
    //     if(this.allEmployees[i].employee_id === this.temp.employee_id) {
    //       this.temp.name = this.allEmployees[i].display_name;
    //       this.temp.email = this.allEmployees[i].email;
    //       this.temp.branch_id = this.allEmployees[i].branch_id;
    //     }
    //   }
    // },
    getRoles() {
      this.loading = false
      getRoles().then(response => {
        console.log(response.data.Items)
        this.roles = response.data.data
        if (this.userInfo.roles.find(role => role.name !== 'super_admin')) {
          this.roles = this.roles.filter(role => role.name !== 'admin')
        }
        this.roles = this.roles.filter(role => role.name !== 'super_admin')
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
      }
    },
    handleCreate() {
      this.resetTemp()
      this.currentRoles = []
      this.dialogStatus = 'create'
      // this.temp.role_id = []
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          createUser(this.temp).then(res => {
            var msg = 'Successfully Registered'
            this.getUsers()
            if(res.data.status)
              this.dialogFormVisible = false
            else  
              msg =   res.data.message

            this.$notify({
              title: res.data.status?'Success':'Error',
              message: msg,
              type: res.data.status?'success':'danger',
              duration: 2000
            })
          })
        }
      })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          updateUser(this.temp, this.temp.id).then(res => {
            var msg = 'Successfully Updated'
            this.getUsers()
            if(res.data.status)
              this.dialogFormVisible = false
            else  
              msg =   res.data.message

            this.$notify({
              title: res.data.status?'Success':'Error',
              message: msg,
              type: res.data.status?'success':'danger',
              duration: 2000
            })
          })
        }
      })
    },
    handleUpdate(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.currentRoles = []
      for (var key in row.roles) {
        if (row.roles.hasOwnProperty(key)) {
          this.currentRoles.push(row.roles[key]['id'])
        }
      }
      // console.log('value =  ' + this.value)
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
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
