<template>
  <div class="app-container">
<!--    {{ this.$store.getters.roles.includes('super_admin') }}-->
    <el-table
    class="wrapper-roleSection"
      v-loading="listLoading"
      :key="tableKey"
      :data="list"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('Role Name')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.title }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Role Type Name]')" min-width="150px" prop="name">
        <template slot-scope="scope">
          {{scope.row.name}}
        </template>
      </el-table-column>
      <el-table-column  :label="$t('Roles')" min-width="150px">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
        </template>
      </el-table-column>
    </el-table>
    
  </div>
</template>
<script>
import { postJson } from '@/api/general'
import {getToken} from '@/utils/auth'
import {getShopOwner} from '@/api/login'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination

export default {
  name: 'UnitOfMeasure',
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
      listLoading:true,
      page:1,
      is_active_radio:'active',
      userinfo:{
        id:null,
        token:getToken(),
        name:''
      },
      token:getToken(),
      branches:[],
      search:'',
      roles:[],
      temp:{},
      radio:[],
      all_roles:[
      ],
      temp_type:{
        name:'',
        roles:[]
      },
      dialogpasswordchange:false,
      tag_random:0,
      currentRoles:'',
      dialogFormVisible:false,
      dialogFormVisible2:false,
      dialogStatus:'update',
      textMap: {
        update: 'Edit User',
        create: 'Create New User'
      },
      list:[],
      merchant:{},
      url:{
        get:'get/merchant-user',
        create:'create/mercahnt-user',
        createtype:'create/mercahnt-role',
        updatetype:'update/mercahnt-role',
        update:'update/merchant-user',
        password:'set/merchant-user-pass',
      },
      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        mobile: [{ required: true, message: 'Mobile is required and must be unoque', trigger: 'blur' }],
        password: [{ required: true, message: 'Password is required', trigger: 'blur' }],
        merchant_role_id: [{ required: true, message: 'Role is required', trigger: 'blur' }],
      }, 
    }
  },
  created() {
    this.getme()
  },
  methods: {
    getme(){
      getShopOwner(this.userinfo).then(response=>{
        this.merchant= response.data.data
        this.getuser()
      })
    },
    getuser(page){
      this.listLoading = true
      if(typeof page === 'undefined'){page=1;}
      this.page=page
      postJson(this.url.get, {token:this.token}, page).then(res=>{
        this.list = res.data.roles
        this.listLoading = false
      })
    },
  }
}
</script>

<style scoped>
.wrapper-roleSection{
    padding: 15px 15px 15px 15px;
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);
}
.wrapper-roleSection:hover{
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01,1.01,1.01);
}
</style>
