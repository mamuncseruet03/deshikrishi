<template>
  <div class="app-container">
    <div class="filter-container">
      <!-- <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/> -->
      <!-- <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button> -->
      <el-button v-if="addbutton && pageid=='index'" class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreate">{{ $t('table.add') }}</el-button>
      <!-- <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button> -->
    </div>
    <!--{{ userInfo.roles }}-->
    <!--{{ userInfo.roles.find(role => role.name == 'super_admin') }}-->
    <el-table
      v-if="pageid=='index'"
      v-loading="listLoading || !addbutton"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 100%;">
      <el-table-column :label="$t('table.Rolename')" prop="name" >
        <template slot-scope="scope">
          <span class="cap">{{ scope.row.name}}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('table.status')" max-width="90px">
        <template slot-scope="scope">
          <el-tag 
          v-for="(access, i) in scope.row.accesses" 
          :key="i"
          :type="gettype(i)"
          effect="dark">
            {{access.access_name}}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column :label="$t('table.action')" max-width="90px">
        <template slot-scope="scope">
          <el-button v-waves  size="mini" icon="el-icon-edit" @click="handleEdit(scope.row)">
            Edit
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <div v-if="pageid=='create' || pageid=='update'">
      <h3>{{ pageid=='Create'?'Create':'Update' }} Merchant User's default Role</h3>
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="170px" style="width: 100%; margin-left:10px;">
        <el-form-item :label="$t('Unque Role Name')" prop="name">
          <el-input v-model="temp.name" placeholder="A uniqe Role Name"/>
        </el-form-item>
        <el-form-item :label="$t('Select Access')" prop="accesses">
          <el-button
            v-for = "access in temp.accesses"
            :key="access.id"
            v-waves 
            :type="access.selected?'success':'info'" 
            @click="access.selected = access.selected?false:true"
          >
          {{ access.access_name }}
          </el-button>
        </el-form-item>
      </el-form>  
      <div>
        <el-button type="success" @click="createData()">{{ pageid=='create'?'Create':'Update' }}</el-button>
        <el-button type="danger" @click="pageid='index'">Cancel</el-button>
      </div>
    </div>

  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import { postJson } from '@/api/general'
import {getToken} from '@/utils/auth'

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
      i:0,
      pageid: 'index',
      addbutton:false,
      tableKey: 0,
      list: {data:[]},
      accesslist:[],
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
        get:'default-merchant/roles',
        update:'admin-update/default-merchant-user/role',
      },
      importanceOptions: [1, 2, 3],
      sortOptions: [{ label: 'ID Ascending', key: '+id' }, { label: 'ID Descending', key: '-id' }],
      statusOptions: ['published', 'draft', 'deleted'],
      showReviewer: false,
      temp: {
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
    this.getaccesslists()
    this.getaccessists()
  },
  methods: {
    gettype(i){
      var s = i%4;
      var t = ['primary', 'info', 'success', 'danger'];
      return t[s]
    },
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
    checkdata(){
      var data = this.temp.accesses
      console.log(this.temp, data)
      var i = 0
      var senddata=[]
      for(var k in data){
        if(data[k].selected){
          i++;
          senddata.push({name:this.temp.name, access_name:data[k].access_name })
        }      
      }
      return{
        ok:i>0?true:false,
        data:senddata
      }
    },
    handleCreate(){
      this.temp={
        'id':null,
        'name':'',
        'accesses':[],
      }
      for(var k in this.accesslist){
        this.temp.accesses.push({id:null, access_name:this.accesslist[k].access_name, selected:false})
      }
      console.log(this.temp)
      this.pageid='create'
    },
    handleEdit(row){
      this.temp={
        'id':row.id,
        'name':row.name,
        'accesses':[],
        'role_name':row.name,
      }
      for(var k in this.accesslist){
        var selected = false
        for(var j in row.accesses){
          if(row.accesses[j].access_name == this.accesslist[k].access_name){
            selected = true
            break;
          }
        }
        this.temp.accesses.push({id:null, access_name:this.accesslist[k].access_name, selected:selected})
      }

      console.log(this.temp)
      this.pageid='update'
    },
    createData(){
      var data = this.checkdata();
      if(data.ok)
      postJson(this.url.update, {rolewithaccess:data.data, role_name:this.pageid=='create'?data.data[0].name:this.temp.role_name}).then(res=>{
        this.getaccesslists()
        this.getaccessists()
        this.pageid='index'
      })
    },
    getaccessists(){
      this.listLoading= true
      this.list.data = []
      postJson(this.url.get, {}).then(res=>{ 
        this.list.data = res.data.data.roles 
        this.listLoading= false
      })
    },
    getaccesslists(){
      this.list.data = []
      this.addbutton= false
      postJson('merchant-user/role-list', {}).then(res=>{ 
        this.accesslist = res.data.data  
        this.addbutton= true
      })
    },
  }
}
</script>
<style scoped>
  .cap{
    text-transform:capitalize;
  }
  .el-button{
    margin-bottom: 5px;
    margin-left: 5px;
    width:120px;
  }
</style>