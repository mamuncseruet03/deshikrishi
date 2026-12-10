<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input :placeholder="$t('table.title')" v-model="search" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreate">{{ $t('table.add') }}</el-button>
      <!-- <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button> -->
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
      style="width: 100%;">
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
          <span v-for="role in scope.row.roles">
            <!-- <el-button size="mini">{{ role.access_name}}</el-button> -->
            <el-tag :type="gettype">{{ role.access_name}}</el-tag></span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button :disabled="scope.row.roles.find(role => role.name == 'super_admin') || scope.row.roles.find(role => role.access_name == 'shopowner')" type="primary" size="mini" @click="handleedit(scope.row)">{{ $t('table.edit') }}</el-button>
          <el-button  type="primary" size="mini" @click="handlepassword(scope.row)">{{ $t('table.change_password') }}</el-button>
          <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
        </template>
      </el-table-column>
    </el-table>
    <pagination style="float:right;margin-top: 15px;" :data="list" @pagination-change-page="getuser"></pagination>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Name"/>
        </el-form-item>
        <el-form-item :label="$t('Mobile')" prop="mobile">
          <el-input :disabled="dialogStatus!='create'" v-model="temp.mobile" placeholder="mobile"/>
        </el-form-item>
        <el-form-item :label="$t('Email')" prop="email">
          <el-input v-model="temp.email" placeholder="Email"/>
        </el-form-item>
        <el-form-item v-if="dialogStatus == 'create'" :label="$t('Password')" prop="password">
          <el-input v-model="temp.password" placeholder="Password"/>
        </el-form-item>
        <el-form-item :label="$t('Active')" prop="is_active">
          <el-radio-group v-model="is_active_radio" @change="activechange">
            <el-radio-button label="pending">Pending</el-radio-button>
            <el-radio-button label="active">Active</el-radio-button>
            <el-radio-button label="inactive">Inactive</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item :label="$t('Address')" prop="address">
          <el-input v-model="temp.address" placeholder="Address"/>
        </el-form-item>
        <el-form-item :label="$t('Branch')" prop="branch_id">
          <el-select v-model="temp.branch_id" filterable placeholder="Select Branch" style="width: 100%">
            <el-option
              v-for="item in branches"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Role Type')" prop="merchant_role_id">
          <el-select v-model="temp.merchant_role_id" filterable @change="pushCurrentRole" placeholder="Select Roles" style="width: 100%">
            <el-option><el-button type="text" v-if="role_editable" icon="el-icon-circle-plus-outline" @click="handleaddrole">Add</el-button></el-option>
            <!-- roles" -->
            <el-option
              v-for="item in roles" 
              :key="item.id"
              :label="item.name"
              :value="item.id">
              <!-- <div> -->
                <b>{{ item.name }}</b>
                <!-- <div style="margin-left: 10px;"> -->
                  <span v-for="access in item.roles">{{ access.access_name }}, </span>
                <el-button v-if="role_editable" type="text" icon="el-icon-edit" @click="handleeditrole(item)">Edit</el-button>
                <!-- </div> -->
              <!-- </div> -->
            </el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary"  @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="this.temp_type.id?'Edit Role Type': 'Add New Role Type'" :visible.sync="dialogFormVisible2" width="500px">
      <el-form ref="dataForm2" :rules="rules" :model="temp_type" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('Role Type Name')" prop="type_name">
          <el-input :disabled="this.temp_type.id?true:false" v-model="temp_type.name" placeholder="Name"/>
        </el-form-item>
        <div v-if="temp_type.name.length > 3" >
          <el-form-item :label="$t('Select Roles')" prop="select">
            <div v-for="role in temp_type.roles" class="multibutton">
            <el-button
              :type="role.selected?'success':'info'"
              :icon="role.selected?'el-icon-check':''"
              style="display:float;"
              @click="role.selected?role.selected=false:role.selected=true"
            >{{ role.name }}</el-button>
          </div>
          </el-form-item>
        </div>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible2 = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary"  @click="createType()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog title="Change Password" :visible.sync="dialogpasswordchange" width="500px">
      <el-form ref="dataForm3" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('New Password')" prop="password">
          <el-input v-model="temp.password" placeholder="Password"/>          
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogpasswordchange = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary"  @click="changePassword()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { postJson } from '@/api/general'
import { getBranch} from '@/api/inventory'
// import { allEmployees } from '@/api/hr'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import {getToken} from '@/utils/auth'
import {getShopOwner} from '@/api/login'

export default {
  name: 'UserMerchant',
  components: { pagination },
  directives: { waves },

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
      role_editable:false,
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
      list:{},
      merchant:{},
      url:{
        get:'get/merchant-user',
        create:'create/mercahnt-user',
        createtype:'create/mercahnt-role',
        updatetype:'update/mercahnt-role',
        update:'update/merchant-user',
        password:'set/merchant-user-pass',
        rolelists:'merchant-user/role-list',
      },
      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        mobile: [{ required: true, message: 'Mobile is required and must be unoque', trigger: 'blur' }],
        password: [{ required: true, message: 'Password is required', trigger: 'blur' }],
        merchant_role_id: [{ required: true, message: 'Role is required', trigger: 'blur' }],
      }, 
    }
  },
  computed: {

  },
  mounted() {
    this.getme()
   
  },
  methods: {
    getrolelists(){
      this.all_roles = []
      postJson(this.url.rolelists, {}).then(res=>{        
        for(var k in res.data.data){
          if(res.data.data[k].is_active)
            this.all_roles.push(res.data.data[k].access_name)
        }
      })
    },
    handlepassword(rw){
      this.temp={}
      this.temp.id = rw.id
      this.temp.merchant_id = rw.merchant_id
      this.temp.token = this.token
      this.temp.password = ""
      this.dialogpasswordchange = true
    },
    gettype(){
      this.tag_random++
      var tags = ['success', 'info', 'warning', 'danger']
      if(this.tag_random > 3){this.tag_random = 0}
      return tags[this.tag_random]
    },
    activechange(v){
      this.temp.is_active = this.is_active_radio
    },
    getBranch(){
      getBranch('all&merchant_id='+this.merchant.id).then(response => {
        this.branches = response.data.data
      })
    },
    getme(){
      getShopOwner(this.userinfo).then(response=>{
        this.merchant= response.data.data
        this.getBranch()
        this.getrolelists()
        this.getuser()
      })
    },
    getuser(page){
      this.listLoading = true
      if(typeof page === 'undefined'){page=1;}
      this.page=page
      postJson(this.url.get, {token:this.token}, page).then(res=>{
        this.list = res.data.users
        this.listLoading = false
        this.roles = res.data.roles
        this.role_editable = res.data.role_editable
        //this.branches =res.data.branches
      })
    },
    radioclicked(id){
      if(radio[id] == 1 || radio[id] == '1'){
        radio[id] == '0'
      }
      else{radio[id] == '1'}
    },
    handleCreate(){
      this.temp={}
      this.temp.is_active = 'active'
      this.currentRoles = ''
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleedit(rw){
      this.temp={...rw}
      
      this.currentRoles = ''
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleFilter(){},
    pushCurrentRole(){},
    changePassword(){
      this.$refs['dataForm3'].validate((valid) => {
        if (valid) {
          postJson(this.url.password, this.temp).then(res=>{
            if(res.data.code == 200){
            this.dialogpasswordchange= false
            this.$notify({
              title: 'Success',
              message: 'Successfully Changed the password',
              type: 'success',
              duration: 2000
            })
            }
            else{
              this.$notify({
                title: 'Error',
                message: res.data.message,
                type: 'danger',
                duration: 2000
              })
            }
          })
        }})
    },
    createData(){
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          postJson(this.url.create, {...this.temp, token:this.token}).then(res=>{
            if(res.data.code == 200){
              this.getuser(this.page)
              this.dialogFormVisible = false
              this.$notify({
                title: 'Saved',
                message: 'Successfully Saved',
                type: 'success',
                duration: 2000
              })
            }
            else{
              this.$notify({
                title: 'Error',
                message: res.data.message,
                type: 'danger',
                duration: 2000
              })
            }
          })
        }
      })      
      console.log(this.temp)
    },
    updateData(){
      this.$refs['dataForm2'].validate((valid) => {
        if (valid) {
          postJson(this.url.update, {...this.temp, token:this.token}).then(res=>{
            this.getuser(this.page)
            this.dialogFormVisible = false
            this.$notify({
              title: 'Saved',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })      
      console.log(this.temp)
    },
    handleaddrole(){
      this.temp_type={
        name:'',
        roles:[]
      }
      for(var k in this.all_roles){
        this.temp_type.roles.push({name:this.all_roles[k], selected:false})
      }
      this.dialogFormVisible2 = true

    },
    handleeditrole(roletype){
      this.temp_type={...roletype}
      var a_roles=[]
      for(var kr in roletype.roles){
            roletype.roles[kr].name = roletype.roles[kr].access_name
            roletype.roles[kr].selected=true
            a_roles.push({...roletype.roles[kr]})
      }
      for(var k in this.all_roles){
          var fond = false
          for(kr in roletype.roles)
            if(roletype.roles[kr].name == this.all_roles[k])
              fond=true
          if(!fond)
            a_roles.push({name:this.all_roles[k], selected:false})
      }
      this.temp_type.roles = [...a_roles]
      console.log(this.temp_type)
      this.dialogFormVisible2 = true
    },
    createType(){
      var roles = []
      for(var k in this.temp_type.roles){
        if(this.temp_type.roles[k].selected){
          roles.push({access_name:this.temp_type.roles[k].name})
        }
      }
      if(roles.length<1)
        return
      var data = {
        merchant_role_accesses:roles,
        merchant_role:{name:this.temp_type.name},
        token:this.token,
      }
      var url = this.url.createtype
      if(this.temp_type.id && this.temp_type.id>0){
        url=this.url.updatetype+'/'+this.temp_type.id
        data.merchant_role.roles = null
      }
      
      postJson(url, data).then(res=>{
        if(res.data.status == true){
          this.roles=res.data.roles
          this.temp.merchant_role_id = res.data.newrole_id
          this.dialogFormVisible2=false
        }

      })
      console.log(data)
    },
  }
}
</script>
<style scoped>
.multibutton{
  margin:10px;
  display:inline-flex;
}
</style>