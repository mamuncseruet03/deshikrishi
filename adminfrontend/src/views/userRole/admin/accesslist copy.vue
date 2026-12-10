<template>
  <div class="app-container">
    <!-- <div class="filter-container">
      <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreate">{{ $t('table.add') }}</el-button>
      <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button>
    </div> -->
    <!--{{ userInfo.roles }}-->
    <!--{{ userInfo.roles.find(role => role.name == 'super_admin') }}-->
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 100%;">
      <el-table-column :label="$t('table.name')" prop="access_name" >
        <template slot-scope="scope">
          <span class="cap">{{ scope.row.access_name}}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('table.status')" max-width="90px">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.is_active" type="" effect="dark">Active</el-tag>
          <el-tag v-else type="danger" effect="dark">Inactive</el-tag>
        </template>
      </el-table-column>
      <el-table-column :label="$t('table.action')" max-width="90px">
        <template slot-scope="scope">
          <el-button v-waves :type="scope.row.is_active?'danger':'success'" size="mini" @click="changestatus(scope.row)">
            {{ scope.row.is_active?'Deactivate':'Activate' }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import { postJson } from '@/api/general'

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
      list: {data:[]},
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
      url:{
        get:'merchant-user/role-list',
        update:'admin-update/merchant-user/role-list',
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
  mounted() {
    this.getaccessists()
  },
  methods: {
    changestatus(rw){
      var temp = {...rw}
      temp.is_active?temp.is_active=false:temp.is_active=true
      this.listLoading= true
      postJson(this.url.update, temp).then(res=>{ 
        this.$notify({
              title: 'Success',
              message: temp.is_active?'Activate':'Deactivate' + ' Successfully',
              type: 'success',
              duration: 2000
        })
        this.list.data = res.data.data  
        this.listLoading= false 
      })
    },
    getaccessists(){
      this.list.data = []
      postJson(this.url.get, {}).then(res=>{ 
        this.list.data = res.data.data  
        this.listLoading= false     
      })
    },
  }
}
</script>
<style scoped>
  .cap{
    text-transform:capitalize;
  }
</style>