<template>
  <div>
    <el-button v-if="dpage==0" class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-plus" @click="handleCreate">Add New</el-button>
    <div style="width:100%;height:5px;"></div>
    <div v-if="dpage==0"><!-- main show page -->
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
        <el-table-column :label="$t('table.actions')" align="center" width="180px" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button type="primary" icon="el-icon-edit" circle @click="handleupdate(scope.row)"></el-button>
            <el-button type="danger" icon="el-icon-delete" circle @click="handleDelete(scope.row)"></el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div v-if="dpage==1 || dpage==11"><!-- add/edit name change page -->
      <el-button :disable="working" type="warning" icon="el-icon-close" @click="dpage=0"> Cancel</el-button>
      <h4 style="text-align:center;">{{dpage<10?'Create':'Edit'}} Shop Type Name</h4>
      <el-form ref="dataForm" :rules="rules" :model="shop_type_temp" label-position="left" label-width="100px" style="min-width: 400px; margin-left:50px;">        
        <el-form-item :label="$t('Shop Type')" prop="shop_type">
          <el-input :disable="working" v-model="shop_type_temp.shop_type" placeholder="Add Shop type" />
        </el-form-item>        
      </el-form>
      <div class="divcenter">
        <el-button :disable="working" v-if = "shoptypeOK()" type="success"  @click="dpage < 10 ? createData() : updateData()">Save & Next</el-button>
        <el-button :disable="working" v-if="dpage>10"type="warning"  @click="dpage++"> Next</el-button>
      </div>
    </div>
    <div v-if="dpage==2 || dpage==12"><!-- add/edit default product attribute page change page -->
      <!-- <el-button type="warning" icon="el-icon-back" @click="dpage--"> Back</el-button> -->
      <h4 style="text-align:center;">{{dpage<10?'Create':'Edit'}} <b>{{shop_type_temp.shop_type}}</b>'s Default Product Attributes</h4>
      <el-button :disabled="working" type="primary" style="float:right;"  @click="addattributes" >{{ $t('table.add') }}</el-button>
      <el-table
          v-loading="atrLoading"
          :key="shop_type_temp.defaultproductattributes"
          :data="shop_type_temp.defaultproductattributes"
          border
          fit
          highlight-current-row
          style="width: 100%;">
          <el-table-column :label="$t('Attibute Name')" >
            <template slot-scope="scope2">
              <el-input :disabled="scope2.row.enable == 0" v-model="scope2.row.name" placeholder="Attribute Name"/>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Attribute Values')" >
            <template v-if="tagenable" slot-scope="scope2">
              <el-tag
              v-for="tag in scope2.row.values"
              :key="tag.name"
              class="mx-1"
              closable
              :disable-transitions="false"
              @close="handleClose(scope2.row, tag)"
            >
              {{ tag.value }}
            </el-tag>
            <el-input
              v-if="scope2.row.inputVisible"
              v-model="scope2.row.inputValue"
              class="ml-1 w-20"
              size="small"
              @keyup="handleInputConfirm(scope2.row)"
              @blur="handleInputConfirm(scope2.row)"
            />
            <el-button v-else class="button-new-tag ml-1" size="small" @click="showInput(scope2.row, shop_type_temp.defaultproductattributes.indexOf(scope2.row))">
              + New Attribute Value
            </el-button>
            </template>
          </el-table-column>
          <el-table-column  :label="$t('table.actions')" align="center" class-name="small-padding fixed-width">
            <template slot-scope="scope2">
              <!-- <el-button v-if="scope2.row.enable = 1" type="primary" size="mini" @click="reseteditenable(scope2.row)">{{ $t('table.cancel') }}</el-button>
              <el-button v-else type="primary" size="mini" @click="seteditenable(scope2.row)">{{ $t('table.edit') }}</el-button> -->
              <!-- <el-button v-if="scope2.row.id" type="primary" size="mini" @click="saveattribute(scope2.row)">{{ $t('table.save') }}</el-button> -->
              <!-- <el-button v-if="dialogStatus != 'create'" type="primary" size="mini" @click="deleteattribute(scope2.row)">{{ $t('table.delete') }}</el-button> -->
              <el-button  type="danger" size="mini" @click="deleteattribute(scope2.row)">{{ $t('table.delete') }}</el-button>
              
              <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
            </template>
          </el-table-column>
      </el-table>
      
      <div class="divcenter">
        <el-button type="warning"  @click="dpage--"> Previous</el-button>
        <el-button v-if="shop_type_temp.defaultproductattributes.length > 0" @click="attributesave()" type="success"  >Next</el-button>
        <!-- <el-button v-if="dpage>10"type="warning"  @click="dpage++"> Next</el-button> -->
      </div>
    </div>
    <div v-if="dpage==3 || dpage==13"><!-- add/edit default filter attribute page change page -->
      <!-- <el-button type="warning" icon="el-icon-back" @click="dpage--"> Back</el-button> -->
      <h4 style="text-align:center;">{{dpage<10?'Create':'Edit'}} <b>{{shop_type_temp.shop_type}}</b>'s Default Filter Attributes</h4>

      <div style="width:100%;height:40px;"></div>
      <el-button :disabled="working" type="primary" style="float:right;"  @click="addfilterattribute" >{{ $t('table.add') }}</el-button>
        <el-table
          v-loading="filterLoading"
          :key="shop_type_temp.id"
          :data="shop_type_temp.defaultfilterattributes"
          border
          fit
          highlight-current-row
          style="width: 95%;">
          <el-table-column :label="$t('Attribute')"  sortable="custom" align="center" min-width="150px">
          <template slot-scope="scope"><span>{{ scope.row.name }}</span></template>
        </el-table-column>
        <el-table-column :label="$t('Values')" prop="Shop Type" sortable="custom" align="center" min-width="100px">
          <template slot-scope="scope">
            <el-tag
              v-for="tag in scope.row.values"
              :key="tag.name"
              class="mx-1"
            >{{tag.value}}</el-tag>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Action')"  sortable="custom" align="center" width="190px">
          <template slot-scope="scope">
            <el-button type="danger"  @click="deletefilterattribute(scope.row)">Delete</el-button>
            <el-button type="warning"  @click="editfilterattribute(scope.row)">Edit</el-button>
          </template>
        </el-table-column>
        </el-table>
      <div class="divcenter">
        <el-button type="warning"  @click="dpage--"> Previous</el-button>
        <el-button v-if="dpage>10"type="warning"  @click="dpage++"> Next</el-button>
      </div>
    </div>  
    <div v-if="dpage==4 || dpage==14"><!-- add/edit default category page change page -->
      <!-- <el-button type="warning" icon="el-icon-back" @click="dpage--"> Back</el-button> -->
      <h4 style="text-align:center;">{{dpage<10?'Create':'Edit'}} <b>{{shop_type_temp.shop_type}}</b>'s Default Categories</h4>
      <el-button type="primary"  @click="addparentcategory()"> Add Parent Category</el-button>

      <div style="min-height:300px;">
      <el-tree
        :data="categories"
        v-if="!deltingtree"
        node-key="id"
        :expand-on-click-node="false"
        :render-content="renderContent">
        <span class="custom-tree-node" slot-scope="{ node, data }">
          <span>{{ node.label }}</span>
          <span style="padding-left:10px;"></span>
          <span>
            <el-button
            :disabled="working"
              type="text"
              size="mini"
              @click="() => append(data)">
              Add
            </el-button>
            <el-button
            :disabled="working"
              type="text"
              size="mini"
              @click="() => edit(data)">
              Edit
            </el-button>            
            <el-button
            :disabled="working"
              type="text"
              size="mini"
              @click="() => remove(node, data)">
              Remove
            </el-button>
          </span>
        </span>
      </el-tree>

      </div>


      <div class="divcenter">
        <el-button type="warning"  @click="dpage--">Previous</el-button>
        <el-button type="primary"  @click="dpage=0">Done</el-button>
      </div>
    </div>  
    <el-dialog :title="filter_temp_action=='edit'?'Edit Default Filter Attribute':'Add Default Filter Attribute'" :visible.sync="filterattributeDialogVisible">
      <el-form ref="dataForm" :rules="rules" :model="filter_temp" label-position="left" label-width="100px" style="min-width: 400px; margin-left:50px;">
        <el-form-item :label="$t('Select Attribute')" prop="shop_type">
          <el-select :disabled="filter_temp_action=='edit'" v-model="selectedfilterattribute_id" placeholder="Select" @change="filterattributechanged">
            <el-option
              v-for="item in selectfilterattribute"
              :key="item.id"
              :label="item.name"
              :value="item.product_attribute_id"
              :disabled="item.disable"
            />
          </el-select>
        </el-form-item> 
        <el-form-item v-if="selectedfilterattribute_id!= null && selectedfilterattribute_id != 'null'" :label="$t('Select Values')" prop="shop_type">
          <el-select
            v-model="selectedfilterattributevalues"
            multiple
            placeholder="Select"
            style="width: 240px"
          >
            <el-option
              v-for="item in selectfiltervalues"
              :key="item.value"
              :label="item.value"
              :value="item.value"
            />
          </el-select>       
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button :disabled="working" @click="filterattributeDialogVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button :disabled="working" type="primary" @click="addupdatefilterattribute()" >{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="dialogCatname.title" :visible.sync="dialogCatname.visible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="100px" style="min-width: 400px; margin-left:50px;">
        <el-form-item :label="$t('Cattegory Name')" prop="label">
          <el-input v-model="dialogCatname.label" placeholder="Add Category Name" />
        </el-form-item>        
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button :disabled="working" @click="dialogCatname.visible = false">{{ $t('table.cancel') }}</el-button>
        <el-button :disabled="working" type="primary" @click="dialogCatname.type === 'add' ? createCategory() : updateCategory()" >{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="dialogvar.title" :visible.sync="dialogvar.visible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="100px" style="min-width: 400px; margin-left:50px;">
        <el-form-item :hidden="true" :label="$t('ID')" prop="id">
          <el-input v-model="temp.id" placeholder="id" />
        </el-form-item>
        <el-form-item :label="$t('Shop Type')" prop="shop_type">
          <el-input v-model="temp.shop_type" placeholder="Add Shop type" />
        </el-form-item>        
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button :disabled="button.disable.cancel" @click="dialogvar.visible = false">{{ $t('table.cancel') }}</el-button>
        <el-button :disabled="button.disable.confirm" type="primary" @click="dialogvar.fors === 'create' ? createData() : updateData()" >{{ $t('table.confirm') }}</el-button>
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
  name: 'ShopType',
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
      tagenable:true,
      token:null,
      atrLoading:false,
      filterLoading:false,
      dpage:0,
      url: {
        get: "superadmin/shoptype/veiw",
        add: "superadmin/shoptype/add",
        update: "superadmin/shoptype/update",
        addattribute:"",
      },
      dialogCatname:{
        title:'',
        visible:false,
        label:'',
        type:'add',
        node:{},
        data:{},
      },
      dialogvar:{
        visible:false,
        fors:null,
        title:null,
      },
      deltingtree:false,
      categories:[],
      dialogVisible: false,
      dialogVisible_1: false,
      inputVisible: false,
      inputValue: '',
      listLoading: true,
      listQuery: {
        page: 1,
        limit: 20,
      },
      list:[],
      all_shop_types:[],
      temp: {
        
      },
      shop_type_temp:{
        defaultcategory: [{parents:[], childs:[]}],
        defaultfilterattributes: [{values:[]}],
        defaultproductattributes: [{values:[]}],
        id: null,
        shop_type: "",
      },
      shop_type_temp_previous:{
        defaultcategory: [{parents:[], childs:[]}],
        defaultfilterattributes: [{values:[]}],
        defaultproductattributes: [{values:[]}],
        id: null,
        shop_type: "",
      },
      selectfilterattribute:[],
      selectfiltervalues:[],
      selectedfilterattribute_id:null,
      selectedfilterattributevalues:[],
      filter_temp:{},
      filter_temp_row:{},
      filter_temp_action:'add',
      filterattributeDialogVisible:false,
      working:false,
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
      downloadLoading: false
    }
  },
  computed: {
  },
  created() {
    this.token=getToken()
    this.getshoptypes()
  },

  methods: {
    deletefilterattribute(row){
      console.log('delete',row)
      if(row.id && row.id!= null){}
      else{
        this.shop_type_temp.defaultfilterattributes.splice(this.shop_type_temp.defaultfilterattributes.indexOf(row),1)
        return
      }
      var data = {token:this.token, shop_type_id:this.shop_type_temp.id, id:row.id}
      postJson('del/dfault/filter/attribute', data, 'all').then(res=>{
        this.shop_type_temp.defaultfilterattributes.splice(this.shop_type_temp.defaultfilterattributes.indexOf(row),1)
      })
      

    },
    addparentcategory(){
      this.dialogCatname.title = "Add Parent Catagory"
      this.dialogCatname.label = ''
      this.dialogCatname.type = 'parentadd'
      this.dialogCatname.visible=true
      
    },
    edit(data){
      var previousname = data.label
      this.dialogCatname.data = data
      this.dialogCatname.title = "Edit Category '"+previousname+"'"
      this.dialogCatname.label = data.label
      this.dialogCatname.type = 'edit'
      this.dialogCatname.visible=true
    },

    append(data) {
      this.dialogCatname.data = data
      this.dialogCatname.title = "Add New Category"
      this.dialogCatname.label = null
      this.dialogCatname.type = 'add' 
      this.dialogCatname.visible = true
      },
      createCategory(){
        var data = this.dialogCatname.data
        this.working = true
        var senddata = { shop_type_id:this.shop_type_temp.id, label:this.dialogCatname.label, parent_id:data.id }
      console.log('category/add',senddata)
        postJson('category/add',senddata,null).then(res=>{
          var newchildcat = res.data.category
          const newChild = { id: newchildcat.id, label: this.dialogCatname.label, children: [] };
          if (!data.children) {
            this.$set(data, 'children', []);
          }
          data.children.push(newChild);
          this.working = false
          this.dialogCatname.visible = false
        })
      },
      updateCategory(){
        if(this.dialogCatname.type=='edit'){
          this.working = true
          var senddata = {shop_type_id:this.shop_type_temp.id,label:this.dialogCatname.label, id:this.dialogCatname.data.id}
          console.log('category/update', senddata)
          postJson('category/update',senddata,null).then(res=>{
            this.dialogCatname.data.label=this.dialogCatname.label
            this.dialogCatname.visible = false
            this.working = false
          })
        }
        else{
          this.working = true          
          var senddata = {shop_type_id:this.shop_type_temp.id,label:this.dialogCatname.label}
          console.log('category/add/parent', {senddata})
          postJson('category/add/parent',senddata,null).then(res=>{
            this.categories.push({...res.data.category})
            this.dialogCatname.visible = false
            this.working = false
          })
        }
      },
      remove_confirmed(node, data) {
        this.working = true
        //this.deltingtree = true
        this.dpage--
        console.log(node,data)
        const parent = node.parent;
        const children = parent.data.children || parent.data;
        const index = children.findIndex(d => d.id === data.id);
        children.splice(index, 1);
        this.working = false
        this.dpage++
        //this.deltingtree = false

      },
      remove(node, data){
        this.$confirm('This will permanently delete with all its sub-Categories?', 'Warning', {
          confirmButtonText: 'Delete',
          cancelButtonText: 'Cancel',
          type: 'warning'
        }).then(() => {
          this.remove_confirmed(node,data)
        }).catch(() => {
          this.$message({
            type: 'info',
            message: 'Remove canceled'
          });          
        });
      },
      renderContent(h, { node, data, store }) {
        return (
          <span class="custom-tree-node">
            <span>{node.label}</span>
            <span>
              <el-button v-disabled={this.working} size="mini" type="text" on-click={ () => this.append(data) }>Append</el-button>
              <el-button v-disabled={this.working} type="text" size="mini" on-click={() => this.edit(data)}>Edit</el-button> 
              <el-button v-disabled={this.working} size="mini" type="text" on-click={ () => this.remove(node, data) }>Delete</el-button>
            </span>
          </span>);
      },
    addfilterattribute(){
      this.filter_temp = {}
      this.filter_temp_action = 'add'      
      this.selectedfilterattribute_id=null
      this.selectedfilterattributevalues=[]
      this.getattributelistforfilter(0)
      
      this.filterattributeDialogVisible = true
    },
    editfilterattribute(row){
      this.filter_temp = {...row}
      this.filter_temp_row=row
      this.filter_temp_action='edit'
      this.selectedfilterattribute_id=row.product_attribute_id
      this.selectedfilterattributevalues=[]
      for(var k in row.values)
        this.selectedfilterattributevalues.push(row.values[k].value)
      this.getselectfiltervalues(row.product_attribute_id)     
      this.getattributelistforfilter(row.product_attribute_id)
      console.log('selectedfilterattributevalues',this.selectedfilterattributevalues)
      this.filterattributeDialogVisible = true
    },
    filterattributechanged(){
      this.getselectfiltervalues(this.selectedfilterattribute_id)      
    },
    addupdatefilterattribute(){
      if(this.filter_temp_action=='edit'){
        var data = {shop_type_id:this.shop_type_temp.id, product_attribute_id: this.selectedfilterattribute_id, values:this.selectedfilterattributevalues}
      }
      else{
        var data = {shop_type_id:this.shop_type_temp.id, product_attribute_id: this.selectedfilterattribute_id, values:this.selectedfilterattributevalues}
        for(var k in this.shop_type_temp.defaultproductattributes)
          if(data.product_attribute_id == this.shop_type_temp.defaultproductattributes[k].product_attribute_id)
            data.name = this.shop_type_temp.defaultproductattributes[k].name
      }
      console.log('default/filter/attribute/'+this.filter_temp_action, data)
      postJson('default/filter/attribute/'+this.filter_temp_action, data, null).then(res=>{
        this.shop_type_temp.defaultfilterattributes=res.data.data.defaultfilterattributes
        this.filterLoading = true;this.filterLoading = false
        this.filterattributeDialogVisible = false
      })
      
    },
    getselectfiltervalues(product_attribute_id){
      this.selectfiltervalues=[]
      var a = [...this.shop_type_temp.defaultproductattributes]
      var e = []
      var evsid = {}

      for(var ek in this.shop_type_temp.defaultfilterattributes){
        if(product_attribute_id==this.shop_type_temp.defaultfilterattributes[ek].product_attribute_id)
          e = [...this.shop_type_temp.defaultfilterattributes[ek].values]
      }
      for(ek in e){
        evsid[e[ek].value]=e[ek].id
      }

      for(var k in a){
        if(a[k].product_attribute_id == product_attribute_id)
          for(var j in a[k].values){
            var instantob = {product_attribute_id:a[k].product_attribute_id, value:a[k].values[j].value}
            if(evsid[instantob.value]){instantob.id=evsid[instantob.value]}
            this.selectfiltervalues.push({...instantob})
          }            
      }
      console.log(this.selectfiltervalues)
    },
    getattributelistforfilter(id_exemt){
      var sids={}
      var a = [...this.shop_type_temp.defaultproductattributes]
      var s = [...this.shop_type_temp.defaultfilterattributes]
      for(var k in s){
        if(s[k].product_attribute_id != id_exemt){sids[s[k].product_attribute_id]=true;}
      }
      for(k in a){
        if(sids[a[k].product_attribute_id]){a[k].disable=true}
        else{a[k].disable=false}
      }
      this.selectfilterattribute = [...a]
      console.log('atr=',this.shop_type_temp.defaultproductattributes, 'datr=', this.shop_type_temp.defaultfilterattributes, 'sl=',a)
    },
    handleClose (row,tag){
      //dynamicTags.value.splice(dynamicTags.value.indexOf(tag), 1)
      row.values.splice(row.values.indexOf(tag), 1)
      this.atrLoading = true;this.atrLoading = false
    },
    showInput(row,i){
      console.log(row,i)
      row.inputVisible = true
      this.tagenable=false;this.tagenable=true

      // var ref = 'InputRef'+i
      // this.$refs[ref].focus()
      // this.$nextTick(() => {
      //   this.$refs[ref].$el.focus()
      // })
    },
    handleInputConfirm(row){
      //console.log(ev//)
      if (row.inputValue) {        
        row.values.push({value:row.inputValue})
      }
      row.inputVisible = false
      row.inputValue = ''
      
    },
    deleteattribute(row){
      this.shop_type_temp.defaultproductattributes.splice(this.shop_type_temp.defaultproductattributes.indexOf(row),1)
    },
    getshoptypes(){
      this.listlodaing = true
      postJson(this.url.get, {},null).then(response=>{
        this.list = response.data.shoptype
        this.all_shop_types = response.data.all
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    addattributes(){
      this.shop_type_temp.defaultproductattributes.push({name:'', values:[]})
      this.atrLoading = true;this.atrLoading = false
    },
    cleartemp(){
      this.temp={id:null}
    },
    shoptypeOK(){
      var ok = true
      if(this.shop_type_temp_previous.shop_type == this.shop_type_temp.shop_type){ok = false}
      for(var k in this.all_shop_types){
        if(this.all_shop_types[k].shop_type.toLowerCase() == this.shop_type_temp.shop_type.toLowerCase()){
          if(this.dpage<10){ok=false;break}
          else if(this.all_shop_types[k].shop_type.toLowerCase() != this.shop_type_temp_previous.shop_type.toLowerCase()){ok=false;break}
        }
      }
      return ok
    },
    attributesave(){
      var data = this.shop_type_temp.defaultproductattributes
      var datainsert=[]
      var dataupdate=[]
      var valueupdate=[]
      var valueinsert=[]
      var valueids=[]
      var datas = []
      for(var k in data){
        if(data[k].id){
          dataupdate.push({...data[k]})
          datas.push(data[k].id)
          for(var j in data[k].values){
            if(data[k].values[j].id){
              valueids.push(data[k].values[j].id)
              valueupdate.push({...data[k].values[j]})
            }
            else
              valueinsert.push({...data[k].values[j]})
          }
        }
        else{
          datainsert.push({shop_type_id:this.shop_type_temp.id, name:data[k].name, values:data[k].values})
        }
      }
      var defaultattribute = {
        update:dataupdate,
        insert:datainsert,
        datas:datas,
        values:valueids,
        valueinsert:valueinsert,
        valueupdate:valueupdate
      }
      this.working = true
      postJson('set/dfault/product/attributes/'+this.shop_type_temp.id, defaultattribute, 'all').then(res=>{        
        this.shop_type_temp.defaultproductattributes = [...res.data.data.defaultproductattributes]
        this.shop_type_temp.defaultfilterattributes = [...res.data.data.defaultfilterattributes]
        //console.log('filterattributes',this.shop_type_temp.defaultproductattributes)
        this.working = false
        this.dpage++
        this.filterLoading=true
        this.filterLoading=false
      })
      console.log(defaultattribute)
    },
    clearshoptypetemp(){
      this.shop_type_temp={
        defaultcategory: [{parents:[], childs:[]}],
        defaultfilterattributes: [{values:[]}],
        defaultproductattributes: [{values:[]}],
        id: null,
        shop_type: "",
      }
      this.shop_type_temp_previous={
        defaultcategory: [{parents:[], childs:[]}],
        defaultfilterattributes: [{values:[]}],
        defaultproductattributes: [{values:[]}],
        id: null,
        shop_type: "",
      }
    },
    handleCreate(){
      this.clearshoptypetemp()
      this.dpage = 1

      //this.cleartemp()
      //this.dialog('create', 'Add New Shop Type')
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
      this.shop_type_temp = {...raw}
      this.shop_type_temp_previous = {...raw}
      this.dpage = 11
      this.getcategories(this.shop_type_temp.id)
      //this.dialog('update',"Rename the Shop type")
    },
    getcategories(shoptypeid){
      postJson('get/category/shoptype',{shop_type_id: shoptypeid}, null).then(res=>{
        this.shop_type_temp.defaultcategories = res.data.cateories
        this.categories=this.shop_type_temp.defaultcategories
      })
    },
    ifnameexist(name){
      var rt=false
      if(!name || name.length <3)
        return true
      for(var k in this.list)
        if(this.list[k].shop_type.toLowerCase()==name.toLowerCase())
          rt=true
      return(rt)    
    },
    disableconfirm(disable = true){
      this.button.confirm = disable
    },
    createData(){
      if(this.ifnameexist(this.shop_type_temp.shop_type))
      this.$notify({
            title: 'Error',
            message: 'This Shop Type already Exist or Invalid Shop type [minimum 3 Letters is required]',
            type: 'warning',
            duration: 4000
          })
      else{
        this.disableconfirm(true)
        this.working = true
        postJson(this.url.add, {shop_type:this.shop_type_temp.shop_type},null).then(response=>{
          this.shop_type_temp.id = response.data.shoptype.id
          this.getshoptypes()
          this.$notify({
            title: 'Success',
            message: 'Added Successully',
            type: 'success',
            duration: 1000
          })
          this.disableconfirm(false)
          this.dialogvar.visible = false
          //console.log(this.shop_type_temp)
          this.working = false
          this.dpage++
        })
      }  
    },
    updateData(){
      if(this.ifnameexist(this.shop_type_temp.shop_type))
      this.$notify({
            title: 'Error',
            message: 'This Shop Type already Exist or Invalid Shop type [minimum 3 Letters is required]',
            type: 'warning',
            duration: 4000
          })
      else{
        this.disableconfirm(true)
        postJson(this.url.update, {shop_type:this.shop_type_temp.shop_type, id:this.shop_type_temp.id},null).then(response=>{
          this.getshoptypes()
          this.$notify({
            title: 'Success',
            message: 'Renamed Successully',
            type: 'success',
            duration: 1000
          })
          this.disableconfirm(false)
          this.dialogvar.visible = false
          this.working=false
          this.dpage++
        })
      }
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
.divcenter {
  margin: auto;
  padding: 4px;
  width: fit-content;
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