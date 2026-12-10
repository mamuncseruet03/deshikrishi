<template>
  <div>
    <!-- <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-plus" @click="handleCreate">Add New</el-button> -->
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list"
      border
      fit
      highlight-current-row
      style="width: 150%;">
      <el-table-column :label="$t('table.id')" prop="Data ID" sortable="custom" align="center" width="65">
        <template slot-scope="scope"><span>{{ scope.row.id }}</span></template>
      </el-table-column>
      <el-table-column :label="$t('Shop Type')" prop="Shop Type" sortable="custom" align="center" min-width="100">
        <template slot-scope="scope"><span>{{ scope.row.shop_type }}</span></template>
      </el-table-column>
      <el-table-column :label="$t('Number OF Attributes')" prop="Shop Type number" sortable="custom" align="center" min-width="80">
        <template slot-scope="scope"><span>{{ scope.row.typeattributes.length }}</span></template>
      </el-table-column>
      <el-table-column :label="$t('Number OF Filter Attributes')" prop="Shop Type number" sortable="custom" align="center" min-width="80">
        <template slot-scope="scope"><span>{{ scope.row.filterattributes.length }}</span></template>
      </el-table-column>
      <el-table-column :label="$t('Filter Attributes')" prop="Shop Type number" align="center" min-width="150">
        <template slot-scope="scope"><span>{{ arraytostring(scope.row.filterattributes) }}</span></template>
      </el-table-column>
      <el-table-column :label="$t('table.actions')" align="center" width="180px" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" icon="el-icon-edit" v-if = "scope.row.filterattributes.length" circle @click="handleupdate(scope.row)"></el-button>
          <el-button type="success" icon="el-icon-circle-plus-outline" v-else circle @click="handleupdate(scope.row)"></el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog :title="dialogvar.title" :visible.sync="dialogvar.visible">
      <el-form ref="dataForm" :rules="rules" :model="newattribute" label-position="left" label-width="150px" style="min-width: 400px; margin-left:50px;">
      <el-form-item :label="$t('Filter Attributes')" prop="id">
        <el-select v-model="slectedfilters" multiple placeholder="Select To add o rmeove">
          <el-option
            v-for="item in temp.optionfilters"
            :key="item.id"
            :label="item.name"
            :value="item.id">
          </el-option>
        </el-select>
      </el-form-item>
        <!-- <el-form-item :hidden="true" :label="$t('ID')" prop="id">
          <el-input v-model="newattribute.id" placeholder="id" />
        </el-form-item>
        <el-form-item :hidden="true" :label="$t('SHOPTYPEID')" prop="shop_type_id">
          <el-input v-model="newattribute.shop_type_id" placeholder="shop_type_id" />
        </el-form-item>
        <el-form-item v-if="dialogvar.fors === 'create'" :label="$t('Present Attributes')" prop="shop_type_id">
          <el-tag  v-for="item in temp.filterattributes" :key="item.id">{{item.attribute_name}}</el-tag>
        </el-form-item>
        <el-form-item  v-else :label="$t('Present Attributes')" prop="shop_type_id">
        
          <el-button v-for="item in temp.filterattributes" :key="item.id" @click="select(item, temp.id)" round>{{item.attribute_name}}</el-button>
        </el-form-item>
        <div v-if="!selected">
          Select An Atribute
        </div>        
        <el-form-item v-if="selected" :label="$t('Attribute Name')" prop="attribute_name">
          <el-input v-model="newattribute.name" placeholder="Select Attribute to Add" />
        </el-form-item>         -->
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button :disabled="button.disable.cancel" @click="dialogvar.visible = false">{{ $t('table.cancel') }}</el-button>
        <el-button :disabled="button.disable.confirm" v-if="dialogvar.fors === 'create'" type="success" @click="createData()" >{{ $t('Add') }}</el-button>
        <el-button :disabled="button.disable.confirm" v-if="dialogvar.fors === 'update'" type="primary" @click="updateData()" >{{ $t('Update') }}</el-button>
      </div>
    </el-dialog>
  </div>  
</template>

<script>
import { mapGetters } from 'vuex'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import { getToken } from '@/utils/auth'
import pagination from 'laravel-vue-pagination'
import { postJson } from '@/api/general'

export default {
  name: 'ShopTypeAttributes',
  components: { pagination },
  directives: { waves },

  data() {
    return {

      button:{
        disable:{
          cancel:false,
          confirm:false,
        }
      },
      token:null,
      url: {
        get: "superadmin/shoptype/with/attributes/and/filters/veiw",
        update: "superadmin/default/filters/addremove",
      },
      dialogvar:{
        visible:false,
        fors:null,
        title:null,
      },
      dialogVisible: false,
      dialogVisible_1: false,

      listLoading: true,
      listQuery: {
        page: 1,
        limit: 20,
      },
      list:[],
      slectedfilters:[],
      temp: {
        
      },
      textMap: {
        update: 'Edit Merchant',
        create: 'Create Merchant'
      },
      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'change' }],
        email: [{ required: true, message: 'email is required', trigger: 'change' }],
        user_name: [{ required: true, message: 'user name is required', trigger: 'change' }],
        password: [{ required: true, message: 'password is required', trigger: 'change' }],
        // shopping_mall_name: [{ required: true, message: 'name is required', trigger: 'change' }],
        // levels: [{ required: true, message: 'level is required', trigger: 'change' }]
      },
      downloadLoading: false,
      newattribute:{},
      previoustemp:{},
      selected:false,
    }
  },
  computed: {
  },
  created() {
    this.token=getToken()
    this.getshoptypes()
  },

  methods: {
    getshoptypes(){
      this.listlodaing = true
      postJson(this.url.get, {},null).then(response=>{
        this.list = response.data.shoptype
        console.log('shoptypes:', this.list)
        if(this.temp.id){
          for(var k in this.list)
            if(this.list[k].id == this.temp.id)
              this.temp = {...this.list[k]}
        }
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    arraytostring(ar){
      var str = ""
      var i=0
      for(var k in ar){
        if(i)
          str = str + ", "
        str = str + ar[k].name  
        i++        
      }
      return str
    },
    select(item, shop_type_id){
      this.selected = true
      this.newattribute={...item}
      this.button.disable.confirm=false
    },
    cleartemp(){
      this.temp={id:null}
      this.newattribute={id:null, shop_type_id:null}
    },
    handleCreate(row){
      this.cleartemp()
      this.selected=true
      this.temp={...row}
      this.newattribute.shop_type_id = this.temp.id
      this.dialog('create', 'Add New Attribute for '+this.temp.shop_type)
      
    },
    dialog(fors,title){
      this.dialogvar.fors = fors
      this.dialogvar.title = title
      this.button.disable.cancel = false
      this.button.disable.confirm = false
      this.dialogvar.visible = true
    },
    handleupdate(raw){
      this.temp = {...raw}
      this.slectedfilters = []
      this.temp.optionfilters = []
      for(var k in this.temp.typeattributes){
        this.temp.optionfilters.push({id:this.temp.typeattributes[k].id, name:this.temp.typeattributes[k].attribute_name})
      }
      for(var k in this.temp.filterattributes){
        this.slectedfilters.push(this.temp.filterattributes[k].attribute_id)
      }
      this.newattribute = {}
      this.selected = false
      this.button.disable.confirm = true
      this.dialog('update',"ADD or Remove Filter Attributes")
      console.log(this.temp)
    },
    ifnameexist(name){
      var rt=false
      if(!name || name.length <3)
        return true
      for(var k in this.temp.typeattributes)
        if(this.temp.typeattributes[k].attribute_name.toLowerCase()==name.toLowerCase())
          rt=true
      return(rt)    
    },
    disableconfirm(disable = true){
      this.button.confirm = disable
    },
    createData(){
      console.log(this.newattribute)
      if(this.ifnameexist(this.newattribute.attribute_name))
      this.$notify({
            title: 'Error',
            message: 'This Shop Type already Exist or Invalid Shop type [minimum 3 Letters is required]',
            type: 'warning',
            duration: 4000
          })
      else{
        this.disableconfirm(true)
        postJson(this.url.add, this.newattribute,null).then(response=>{
          this.getshoptypes()
          this.$notify({
            title: 'Success',
            message: 'Added Successully',
            type: 'success',
            duration: 1000
          })
          this.disableconfirm(false)
          this.newattribute.attribute_name = ""          
        })
      }  
    },
    updateData(){
      var add = []
      var remove = []
      var pres = this.temp.filterattributes
      var sel = this.slectedfilters
      var phase
      for(var kp in pres){
        phase = 0
        for(var ks in sel)
          if(pres[kp].attribute_id == sel[ks])
            phase = 1
        if(!phase)
          remove.push(pres[kp].id)
      }
      for(var ks in sel){
        phase = 0
        for(var kp in pres)
          if(pres[kp].attribute_id == sel[ks])
            phase = 1
        if(!phase)
          add.push(sel[ks])
      }
      console.log('selected:', this.slectedfilters, 'present:', this.temp.filterattributes, 'add: ', add,'remove',remove, 'all', this.temp.typeattributes)
      
       postJson(this.url.update, {add_attribute_ids:add, remove_ids:remove},null).then(response=>{
         this.dialogvar.visible = false
         this.getshoptypes()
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
.devboard {
  width: 100%;
  height: 1080px;
  background-color: #34495e;
  color: white;
}

.el-collapse-item__header {
  background-color: #5cb3ff;
  border-radius: 0px;
  margin-top: 4px;
}
.el-collapse-item-title-custom {
  text-align: center;
  width: 100%;
  color: white;
  font-size: medium;
}

.card {
  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
  transition: 0.3s;
  width: 300px;
  height: 430px;
  border-radius: 5px;
  float: left;
  margin-left: 50px;
  margin-top: 10px;
  /* margin-bottom: 10px; */
  background-color: #6d7b8d;

  /* border: 0px; */
}

.card:hover {
  box-shadow: 0 20px 30px 0 rgba(0, 0, 0, 0.2);
}

img {
  border-radius: 20px 20px 20px 20px;
}

.image-card-2 {
  width: 95%;
  height: 80%;
}

.container {
  padding: 12px 25px;
}

.button {
  display: inline-block;
  padding: 8px 12px;
  font-size: 11px;
  cursor: pointer;
  text-align: center;
  text-decoration: none;
  outline: none;
  color: #fff;
  background-color: #6d7b8d;
  border: none;
  border-radius: 15px;
  box-shadow: 0 9px #999;
  margin-left: 10px;
  margin-top: 10px;
}

.button:hover {
  background-color: #34495e;
}

.button:active {
  background-color: #0020c2;
  box-shadow: 0 5px #666;
  transform: translateY(4px);
}

.button-div-1 {
  padding: 0px 5px;
  position: absolute;
  top: 575px;
}

.my-container-1 {
  position: absolute;
  top: 480px;
  margin: 190px;
}

.my-button-1 {
  width: 150px;
  height: 150px;
  border: none;
  border-radius: 100px;
  outline: none;
  /* background: #b71540; */
  color: white;
  /* outline-style:initial; */
  cursor: pointer;
  background-color: #0c090a;
  box-shadow: 0 5px 10px rgba(0, 0, 0, 0.15);
}
.my-button-1:hover {
  background: #0020c2;
}

.el-button-status-1 {
  position: absolute;
  width: 180px;
  top: 830px;
  left: 85px;
  background-color: #6d7b8d;
  background: #6d7b8d;
  border: none;
  /* margin-left: 50px; */
}
.el-button-status-1:hover {
  background: #0020c2;
}

.el-button-status-2 {
  position: absolute;
  width: 180px;
  top: 830px;
  left: 285px;
  background-color: #6d7b8d;
  background: #6d7b8d;
  border: none;
  /* margin-left: 100px; */
}
.el-button-status-2:hover {
  background: #0020c2;
}

/* --------------***********---------------- */

/* --------------------------********************---------------------------- */

.onoffswitch {
  position: relative;
  width: 90px;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
}
.onoffswitch-checkbox {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.onoffswitch-label {
  display: block;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid #999999;
  border-radius: 20px;
}
.onoffswitch-inner {
  display: block;
  width: 200%;
  margin-left: -100%;
  transition: margin 0.3s ease-in 0s;
}
.onoffswitch-inner:before,
.onoffswitch-inner:after {
  display: block;
  float: left;
  width: 50%;
  height: 30px;
  padding: 0;
  line-height: 30px;
  font-size: 14px;
  color: white;
  font-family: Trebuchet, Arial, sans-serif;
  font-weight: bold;
  box-sizing: border-box;
}
.onoffswitch-inner:before {
  content: "Open";
  padding-left: 10px;
  background-color: #82c91e;
  color: #ffffff;
}
.onoffswitch-inner:after {
  content: "Closed";
  padding-right: 10px;
  background-color: #999999;
  color: #eeeeee;
  text-align: right;
}
.onoffswitch-switch {
  display: block;
  width: 18px;
  margin: 6px;
  background: #ffffff;
  position: absolute;
  top: 0;
  bottom: 0;
  right: 56px;
  border: 2px solid #999999;
  border-radius: 20px;
  transition: all 0.3s ease-in 0s;
}
.onoffswitch-checkbox:checked + .onoffswitch-label .onoffswitch-inner {
  margin-left: 0;
}
.onoffswitch-checkbox:checked + .onoffswitch-label .onoffswitch-switch {
  right: 0px;
}

.offonswitch-1 {
  margin-left: 100px;
}

.text {
  font-size: 14px;
}

.item {
  margin-bottom: 18px;
  /* text-align: center; */
}

.clearfix:before,
.clearfix:after {
  display: table;
  content: "";
}
.clearfix:after {
  clear: both;
}

.box-card {
  width: 100%;
  height: 100%;
}

.text-item-for-iot {
  /* width: 95%;
    height: 80%; */
  color: #5cb3ff;
  padding: 18px 0px;
}

.text-item-2-for-iot {
  margin-top: 70px;
  margin-right: 150px;
  float: left;
}

.box-card-foriotdetail {
  width: 95%;
  float: left;
  margin-left: 20px;
}

.box-card-foriotdetail-2 {
  width: 400px;
  height: 300px;
  float: left;
  margin-right: 100px;
  margin-bottom: 10px;
}

.box-card-for-iot {
  width: 95%;
  margin-left: 20px;
}

.p {
  font-family: "Times New Roman", Times, serif;
}
/* .h1{
  font-family: "Lucida Console", "Courier New", monospace;
} */
.h1,
h3,
h4 {
  font-family: "Times New Roman", Times, serif;
}

/* .h1{
  font-family: "Times New Roman", Bold;
} */

.Add-Expenses-box-card {
  width: 700px;
  /* height: 100%; */
  margin-left: 20px;
  margin-top: 20px;
}
</style>