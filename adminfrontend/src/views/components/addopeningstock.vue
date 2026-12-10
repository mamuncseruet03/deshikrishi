<template>
  <div >
      <h4 style="text-align:center;">{{store}}</h4>
      <el-row :gutter="10">
        <el-col :xs="24" :sm="24" :md="9" :lg="10" :xl="10">

          <el-form ref="addopenigfrom" :rules="rules" :model="openingTemp" label-position="top" label-width="180px" style="width: 90%">      
            <el-form-item :label="$t('inventoryaddProduct.dialog_select_branch')">
              <el-select v-model="branch_id" :placeholder="$t('inventoryaddProduct.dialog_select_branch')">
                <el-option
                  v-for="item in openingTemp.branches"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id">
                  <span style="float: left">{{ item.name }}</span>
                  <span style="float: right; color: #8492a6; font-size: 13px">{{ item.address }}</span>
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item :label="$t('inventoryaddProduct.dialog_title')" prop="title">
              <el-input v-model="openingTemp.title" :placeholder="$t('inventoryaddProduct.dialog_title')" style="width:100%;"/>
            </el-form-item>
            <el-form-item :label="$t('inventoryaddProduct.dialog_description')" prop="description">
              <el-input v-model="openingTemp.description" :placeholder="$t('inventoryaddProduct.dialog_description')" style="width:100%;"/>
            </el-form-item>
            <el-form-item :label="$t('inventoryaddProduct.dialog_quantity')" prop="quantity">
              <el-input-number :precision="0" :step="1" :min="0" v-model="openingTemp.quantity" placeholder="1" style="width:100%;"/>
            </el-form-item>
            <el-form-item v-if="!selectonoeration" v-for="(atr, i) in openingTemp.atr" :key="i" :label="atr.name">
              <el-select v-model="openingTemp.atr[i].attrribute_value" :placeholder="$t('table.select') + ' ' +atr.name">
                <el-input  v-model="newvalue" v-if="attribteEditable && atr.inputnewvalue" @keyup.enter.native="addAttributeValue(newvalue, atr, openingTemp.atr[i])">
                  <el-button slot="append" icon="el-icon-check" @click="addAttributeValue(newvalue, atr, openingTemp.atr[i])" >Save</el-button>
                  <el-button slot="append"  icon="el-icon-circle-close"  @click="addAttributeValueclose(atr)" ></el-button>
                </el-input>
                <!-- <el-button v-if="attribteEditable && atr.inputnewvalue" type="success" icon="el-icon-check" circle @click="addAttributeValue(newvalue, atr, openingTemp.atr[i])" style="margin-right:4px;float:right;" >Save</el-button> -->
                <el-button v-else-if="attribteEditable" type="text" @click="addAttributeValueHandle(atr)"> + Add New </el-button>
                <el-option
                  v-for="item in atr.values"
                  :key="item.id"
                  :label="atr.name+ ' => ' +item.value"
                  :value="item.value">
                  <span style="float: left">{{ item.value }}</span>
                  <span style="float: right; color: #8492a6; font-size: 13px">{{ atr.name }}</span>
                </el-option>
              </el-select>
              <!-- <el-input v-model="openingTemp.atr[i].attrribute_value" placeholder=""></el-input> -->
            </el-form-item>
          </el-form>
        </el-col>
        <el-col :xs="24" :sm="24" :md="5" :lg="5" :xl="5" class="midle_add_button">
          <el-button type="primary" style = "margin-top:5%; height:90%" @click="addtocurrentstock">{{ $t('table.add') }}</el-button>
        </el-col>
        <el-col :xs="24" :sm="24" :md="10" :lg="9" :xl="9">
          <el-table :data="current_stock">
            
            <el-table-column :label="$t('inventoryaddProduct.dialog_branch')">
              <template slot-scope="scope">
                {{getbranchfromid(scope.row.branch_id)}}
              </template>
            </el-table-column>
            <el-table-column :label="$t('inventoryaddProduct.dialog_attributes')">
              <template slot-scope="scope">
                {{attributes(scope.row.attributes)}}
              </template>
            </el-table-column>
            <el-table-column :label="$t('inventoryaddProduct.dialog_quantity')">
              <template slot-scope="scope">
                <span>                  
                  {{scope.row.quantity}}
                  <el-button circle type="text" @click="delete_current_stock(scope.$index)">X</el-button>
                </span>
              </template>
            </el-table-column>
          </el-table>
        </el-col>
      </el-row>
      <div slot="footer" class="dialog-footer">
        <el-button @click="$emit('close')">{{ $t('table.cancel') }}</el-button>
        <el-button  type="primary" @click="$emit('add', current_stock)">{{ $t('table.confirm') }}</el-button>
      </div>
  </div>
</template>
<script>
import { getPurchaseConfig } from '@/api/purchase'
import { getWarehouse } from '@/api/inventory'
import { getSalesInvoiceConfig } from '@/api/sales'
import { createProduct, updateProduct } from '../../api/inventory'
import {postJson} from '@/api/general'
import AddCategory from '@/views/components/AddCategoryDialog'
import {getToken, getusertype} from '@/utils/auth'
export default {
  name: 'addopeningstock',
  components: {AddCategory },
  props: {
    getcategory: {
      type: String,
      default: '0'
    },
    stock: {
      type: Array,
      default: function() {
        return []
      }
    },
    attribteEditable:{
      type: Boolean,
      default: false
    },
    editproduct:{
      type: Boolean,
      default: false
    },
    optemp:{
      type:Object,
      default: function() {
        return {}
      }
    },
    store:{
      type:String,
      default: ' Not Selected ',
    },
    merchants: {
      type: Object,
      default: function() {
        return {}
      }
    }
  },
  data() {
    return {
      branch_id: null,
      token:'',
      current_stock:[],
      openingTemp:[],
      temp_attributes: [],
      ref_row:{},
      selectonoeration:false,
      openingTemp:{
        quantity:0,
        atr:[],
      },
      dialogAddOpeningStatus:false,
      productcost:null,
      warehouses:[],
      productmargin:null,
      productprofit:null,
      operationmode:"Create",
      salesInvoiceConfigList:[],
      sedo:[],      
      activeIndex:'0',
      imageUrl:'',
      delivery:false,
      dialogImageUrl: '',
      dialogVisible: false,
      categoryaddvisible:false,
      salesConfigList: [],
      purchaseConfigList: [],
      filteredCategories: [],
      files: {
        file: null,
        files: []
      },
      image: [],
      fileList: [],
      precall:true,
      productTemp: {
        name: null,
        status:"Active",
        images:[],
        image:null,
        product_type:null,
        product_type_id:null,
        type_attributes:[],
        default_type_attributes:[],
        unit_of_measure_id:null,
      },
      noofimage:1,
      tax:4.0,
      productcategories:[],
      producttypes:[
        {id:1,type:'Phone',shop_type:'mobile', parent:0, attribute_ids:''},
        {id:2,type:'Tablet', parent:0, attribute_ids:''},
        {id:3,type:'Battery', parent:0, attribute_ids:''},
        {id:4,type:'Charger', parent:0, attribute_ids:''},
        {id:5,type:'Headphone', parent:0, attribute_ids:''},
        {id:6,type:'Data Cable', parent:0, attribute_ids:''},
        {id:7,type:'Accessories', parent:0, attribute_ids:''},
        {id:8,type:'I Phone', parent:1, attribute_ids:'1,3,4,2,5'},
        {id:9,type:'Android Phone', parent:1, attribute_ids:'1,3,4,2,5'},
        {id:10,type:'Featured Phone', parent:1, attribute_ids:''},
        {id:11,type:'Java Enabled', parent:10, attribute_ids:'1,3,5,4'},
        {id:12,type:'Calling Phone', parent:10, attribute_ids:'1,3'},
        {id:13,type:'Android Tab', parent:2, attribute_ids:'1,3,5,2'},
        {id:14,type:'I Pad', parent:2, attribute_ids:'1,2,3,5'},
      ],
      newvalue:'',
      updatedatas:{},
      deleteimages:[],
      addimages:[],
      updatedattributes:[],
      deleteattribute:0,
      allatributes:[
        {id:1, name:'warranty', description:'warranty in Month'},
        {id:3, name:'Back Color', description:'Colors of Back side'},
        {id:4, name:'Side Color', description:'Colors of Side bars'},
        {id:5, name:'Back Camera', description:'Mega Pixel or 0'},
        {id:2, name:'Number of Back Camera', description:'Number or 0'},
      ],      
      typemenu:[],
      merchant:{},
      rules: {
        title: [{ required: true, message: 'Title is required', trigger: 'blur' }],
        description: [{ required: true, message: 'Description is required', trigger: 'blur' }],
        quantity: [{ required: true, message: 'Quantity is required', trigger: 'blur' }],
        selling_price: [{ required: true, message: 'Selling price is required', trigger: 'blur' }],
        category_id: [{ required: true, message: 'Category is required', trigger: 'blur' }],
        mrp: [{ required: true, message: 'MRP is required', trigger: 'blur' }],
        expired_date: [{ required: true, message: 'Expired Date is required', trigger: 'blur' }],
        merchant_id: [{ required: true, message: 'Warehouse is required', trigger: 'blur' }],
        status:[{ required: true, message: 'Status is required', trigger: 'blur' }],
        product_type_id:[{ required: true, message: 'Product Type is required', trigger: 'blur' }]
      }
    }
  },
   watch: {
    // whenever question changes, this function will run
    // editproduct(n, o) {
    //   if (n) {
    //     this.edithandle()
    //   }
    //   else if(!n){
    //     this.createhandle()
    //   }
    // }
  },
  created() {
    this.token = getToken()
    this.openingTemp = {...this.optemp}
    //this.openingTemp.branch_id = null
    this.current_stock = [...this.stock]
    var cat_id = parseInt(this.getcategory)
    if(cat_id > 0){

    }
    console.log('Cat_id=', cat_id, "optemp=", this.openingTemp, "stock=", this.current_stock)
    this.makedeafultselected()
    // this.getPurchaseConfigList()    
     //this.getInvoiceConfigList()
    //this.init()
  },
  methods: {
    addAttributeValueHandle(atr){
      this.selectonoeration=true
      this.newvalue= ''
      atr.inputnewvalue=true
      this.selectonoeration=false
      console.log('add attribute value for ',atr)
    },
    addAttributeValue(val, atr, ref_obj){
      if(val.length < 1){this.addAttributeValueclose(atr);return}
      var data = {token:getToken(), id: atr.id, product_attribute_id:atr.product_attribute_id, value:val}
      postJson('newproduct/merchant/add/attributevalue', data, 'all').then(res=>{
        if(res.data.value!= null || res.data.value!= 'null'){
          atr.values.push({...res.data.value})
          ref_obj.attrribute_value = res.data.value.value
        }
        this.addAttributeValueclose(atr)        
      }) 
      setTimeout(() => {
         this.addAttributeValueclose(atr)
      }, 2.5 * 1000)     
    },
    addAttributeValueclose(atr){
      this.selectonoeration=true
      atr.inputnewvalue=false
      this.selectonoeration=false
    },
    makedeafultselected(){
      console.log(this.openingTemp.branches)
      for(var k in this.openingTemp.branches){
        if(this.openingTemp.branches[k].name == 'MAIN BRANCH')        
          this.branch_id = this.openingTemp.branches[k].id
      }
      
    },
    delete_current_stock(index){
      this.current_stock.splice(index, 1);
    },
    attributes(atrs){
     // console.log('atrs' ,atrs)
      var str = ""
      var i = 0
      for(var k in atrs){
        if(i){str = str + ', '}
        i++
        str = str + atrs[k].attrribute_value
      }
      return str
    },
    addtocurrentstock(){
      this.$refs['addopenigfrom'].validate((valid) => {
        if (valid) {
          var index = this.current_stock.length
          if(this.openingTemp.quantity > 0 && this.branch_id){
            this.current_stock.push({branch_id:this.branch_id, quantity:this.openingTemp.quantity, title:this.openingTemp.title, description:this.openingTemp.description, attributes:[]})
            for(var k in this.openingTemp.atr){
              this.current_stock[index].attributes.push({...this.openingTemp.atr[k]})
            }
            this.openingTemp.quantity = 0 
            this.branch_id = null
          }
          console.log(this.current_stock)
        }
      })    
    },
    getbranchfromid(id){
      var b = [...this.openingTemp.branches]
      for(var k in b){
        if(b[k].id == id)
          return b[k].name + ' [' + b[k].address + ']'
      }
      return 'DELETED'
    },
    addtoopeningstock(){
      this.ref_row.quantity = this.openingTemp.quantity
      this.ref_row.attributes = [...this.openingTemp.atr]
      this.ref_row.opening_stocks = []
      this.ref_row.quantity = 0
      var index = 0;
      for(var k in this.current_stock){
        this.ref_row.opening_stocks.push({quantity:this.current_stock[k].quantity, attributes:[]})
        this.ref_row.quantity = this.ref_row.quantity + this.current_stock[k].quantity
        for(var j in this.current_stock[k].attributes){
          this.ref_row.opening_stocks[index].attributes.push({...this.current_stock[k].attributes[j]})
        }
        index++
      }
      this.dialogAddOpeningStatus = false
    },
    addopeningstock_handle(row,cats, cat_id ){
      //this.openingTemp = {...row}
      this.current_stock = []
      if(row.opening_stocks)
        this.current_stock = [...row.opening_stocks]
      this.openingTemp.quantity = row.quantity
      this.openingTemp.atr = []
      if(cat_id > 0){
        for(var k in cats){
          if(cats[k].id === cat_id){
            for(var j in cats[k].attributes){
              var name = cats[k].attributes[j].attribute_name
              var value = cats[k].attributes[j].attrribute_value
              var merchant_id = cats[k].attributes[j].merchant_id
              var attribute_id = cats[k].attributes[j].id
              for(var  jk in row.attributes)
                  if(row.attributes[jk].attribute_name == cats[k].attributes[j].attribute_name)
                    value = row.attributes[jk].attrribute_value
              this.openingTemp.atr.push({attribute_id:attribute_id, merchant_id:merchant_id, attribute_name:name, attrribute_value:value})
            }  
            this.ref_row = row
          }
        }
        //console.log('attributes', cats, cat_id, this.openingTemp.atr)

        this.dialogAddOpeningStatus = true
      }
      else{
        this.$notify({
          title: 'Warning',
          message: 'Please Select Catagory to add Opening Stock',
          type: 'warning',
          duration: 2000
        })
      }
    },
    edithandle(){
      this.productTemp={...this.product}
      if(this.productTemp.stock && Array.isArray(this.productTemp.stock)){}
      else{this.productTemp.stock=[]}
      this.operationmode="Edit"
      this.productTemp.no_stock_sale = this.int2bolean(this.productTemp.no_stock_sale)
        this.productTemp.tax_active = this.int2bolean(this.productTemp.tax_active)
          this.productTemp.track_active = this.int2bolean(this.productTemp.track_active)
      this.profitcalco()
      //console.log('Edit:',this.productTemp, this.operationmode)
    },
    createhandle(){ 

      this.productTemp= {
        name: null,
        status:"Active",
        images:[],
        image:null,
        product_type:null,
        product_type_id:null,
        type_attributes:[],
        default_type_attributes:[],
        unit_of_measure_id:null,
        no_stock_sale:false,
        tax_active:false,
        track_active:false,
        stock:[],        
      },
      
      this.operationmode="Create"
       console.log('Create:',this.productTemp, this.operationmode)
    },
    init(){
      console.log('in init',this.token)
      this.precall=false
      this.getInvoiceConfigList()
      this.getcategories()
      this.getproducttypes()
      //this.productTemp={...this.product}
      if(!this.editproduct){
        this.createhandle()
      }
      else{
        this.edithandle()
      }
      this.getwarehouses()
      //get this.allatributes, 
      //get this.producttypes and then inside call this.typeMenuMaker()
      
    },
    getwarehouseaddress(id,withname=true){
      var str = ''
      for(var kw in this.warehouses){
        if(this.warehouses[kw].id == id){
          str = str + this.warehouses[kw].name+' , '+this.warehouses[kw].address+', ' + this.warehouses[kw].city
        }
      }
      if(str == '')
        str = "Not Fond - Data May deleted"
      return str  
    },
    getwarehouses(){
      console.log('getters', this.$store.getters)
      if(this.$store.getters.usertype=="Shop Owner"){
      getWarehouse('all&merchant_id='+this.$store.getters.userInfo.id).then(response => {
        console.log(response.data.data)
        this.warehouses = response.data.data
        for(var kw in this.warehouses){
          var fond = false
          for(var kp in this.productTemp.stock){
            if(this.warehouses[kw].id == this.productTemp.stock[kp].warehouse_id){
              fond = true
            }
          }
          if(!fond){
            this.productTemp.stock.push({warehouse_id:this.warehouses[kw].id, quantity:0})
          }
        }
      })
      }
    },
    profitcalco(){
      var bpo = parseFloat(this.productTemp.buying_price)
      var spo = parseFloat(this.productTemp.selling_price)
      if(!bpo || bpo == 'NaN' || !spo || bpo < 0.01 || spo == 'NaN' || spo < 0.01 ){
        this.productcost = null
        this.productmargin = null
        this.productprofit = null
      }
      else{
        var bp = bpo
        var sp = spo
        var tax = this.tax
        if(this.productTemp.tax_active){
          tax = sp * tax / 100
          bp = bp + tax
        }
        this.productcost = bp.toFixed(2)
        this.productprofit = sp - bp
        this.productmargin = this.productprofit * 100 / bpo
      }
      console.log(bpo,spo,tax)
    },
    newategoryclosed(res){
      this.categoryaddvisible=false
      if(res)
        this.getcategories("last")
      //console.log("Category Created: ",res)
    },
    attributesoftype(){
      var x ={}
      if(this.productTemp.product_type_id){
        for(var k in this.producttypes){
          if(this.productTemp.product_type_id == this.producttypes[k].id){
            this.productTemp.product_type_attributes = [...this.producttypes[k].atributes_through]            
          }  
        }
      }
      //if(!this.productTemp.default_type_attributes){
        this.productTemp.default_type_attributes = []
      //}
      for(var i in this.productTemp.product_type_attributes){
        x = {...this.productTemp.product_type_attributes[i]}
        this.productTemp.default_type_attributes.push({merchant_id:this.merchant.id,product_type_id:this.productTemp.product_type_id,pta_id:x.id,name:x.name,value:null})
      }
    },
    showattribute(){
      if(this.productTemp.product_type_id){
        for(var k in this.producttypes){
          if(this.productTemp.product_type_id == this.producttypes[k].id){
            return true
          }  
        }
      }
      return false
    },
    getproducttypes(){
      var data = {token:this.token}
      postJson('shopowner/getproducttypes',data).then(res=>{
        //console.log('producttpes = ',res.data.data)
        this.producttypes = [...res.data.data]        
        this.typeMenuMaker()
      })
      
    },
    getInvoiceConfigList() {
      console.log('tax before', this.tax)
      getSalesInvoiceConfig().then(response => {
        // console.log('sales config list', response.data.data)
        this.salesInvoiceConfigList = response.data.data
        for(var k in response.data.data){
          if(response.data.data[k].item_type == 'TAX'){
            this.tax = parseFloat(response.data.data[k].default_value)
            this.profitcalco()
            console.log('tax got', this.tax)
          }  
        }
      })
    },
    getcategories(autoselect = "none"){
      var data = {token:this.token, page:'all'}
      postJson('shop/product-category',data,'all').then(res=>{        
        this.productcategories = [...res.data.data.productCategory]
        this.merchant = {...res.data.data.merchant} 
        if(autoselect == "last"){
          for(var k in this.productcategories){
            this.productTemp.category_id = this.productcategories[k].id
          }
        }       
        console.log('producttcat = ',this.productcategories)
      })
    },
    gettype(){
      if(this.precall)
        this.init()
      
      if(this.productTemp.product_type)
        return this.productTemp.product_type
      else
        return "Select a Type"
    },
    handleSelect(key, keyPath) {
        var a = key.split('-')
        var id = null
        if(a.length)
          id = a[a.length-1]
       // console.log(id, a , key, keyPath);
        for(var k in this.producttypes){
          if(this.producttypes[k].id == id){
            this.productTemp.product_type = this.producttypes[k].type
            this.productTemp.product_type_id = this.producttypes[k].id
            this.productTemp.unit_of_measure_id = this.producttypes[k].unit_of_measure_id
          }
        }
        this.attributesoftype()
      },
      typeMenuMaker(){
        var raw = [...this.producttypes]
        var k =0, j=0; 
        var menu = []
        //get main menus
        for(k in raw){
          if(raw[k].parent_id == 0 || raw[k].parent_id == null){ 
            raw[k].index = raw[k].id           
            menu.push({...raw[k]})
            raw.slice(raw.indexOf(raw[k]),1)
          }
        }
        console.log(menu)
        for(k in menu){
          menu[k].sub = this.getSubUnderme(menu[k].id, raw, menu[k].id)
        }
        console.log(menu)
        this.typemenu = [...menu]
      },
      getSubUnderme(id, raw, preidex){
        var submenu = []
        for(var k in raw){
          if(raw[k].parent_id == id){  
            raw[k].index = preidex+'-'+raw[k].id
            submenu.push({...raw[k]})
            raw.slice(raw.indexOf(raw[k]),1)
          }
        }
        if(submenu.length > 0)
        for(k in submenu){
          submenu[k].sub = this.getSubUnderme(submenu[k].id, raw, preidex+'-'+submenu[k].id)
        }
        return submenu
      },
      buildFormData(formData, data, parentKey) {
      if (data && typeof data === 'object' && !(data instanceof Date) && !(data instanceof File)) {
        Object.keys(data).forEach(key => {
          this.buildFormData(formData, data[key], parentKey ? `${parentKey}[${key}]` : key);
        });
      } else {
        const value = data == null ? '' : data;

        formData.append(parentKey, value);
      }
    },
      canaddimages(file){
        return this.productTemp.images.length>4?false:true
      },
      handleAvatarSuccess(file, filelist) {
        this.imageUrl = URL.createObjectURL(file.raw);
        this.productTemp.image = file.raw
      },
      handleRemove(file, fileList) {
        this.handleimagechanged(file, fileList)
      },
      handleimagechanged(file, fileList){
        console.log("imagechanged filelist", fileList)
        this.productTemp.images = fileList
        // for(var filedata in fileList){
        //   this.productTemp.images.push(filedata.raw)
        // }
        console.log(this.productTemp.images)
      },
      handlePictureCardPreview(file) {
        this.dialogImageUrl = file.url;
        this.dialogVisible = true;
      },
      handleBack() {        
        this.$emit('handleDialogClose', false)
      },
      handleClose(emit = true) {
        this.precall = false
        this.noofimage = 1;
        this.productTemp= {
          name: null,
          status:"Active",
          images:[],
          image:null,
          product_type:null,
          product_type_id:null,
          type_attributes:[],
          default_type_attributes:[],
          unit_of_measure_id:null,
        }
        this.operationmode = "Creat"
        if(emit)
          this.$emit('handleDialogClose', false)
        //this.dialogShow = false
      },
      int2bolean(val){
       if(val) {return true}
       return false
     },
     boleantoint(val){
       if(val) {return 1}
       return 0
     },







    handleCreateFile(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file = file.raw
      console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateMultipleFile(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      // this.files.file = file.raw
      this.fileList = fileList
      let fileRaws = []
      for (let file of this.fileList){
        fileRaws.push(file.raw)
      }
      this.files.files = fileRaws
      // if (this.fileList.length > 0) {
      //   for (let file of this.fileList) {
      //     this.image.push(file.raw)
      //   }
      //   // fileName.join(", ")
      // }
      // console.log('fileeeeeeeeeeeeesList',this.fileList)
      console.log('file name',this.files.files)
    },
    handleExceed(files, fileList) {
      this.$message.warning(`The limit is 2, you selected ${files.length} files this time, add up to ${files.length + fileList.length} totally`)
    },
    
    filterCategory(id) {
      // console.log('merchant id', id)
      // console.log('categories id', this.categories)
      const result = this.categories.filter(element => element.merchant_id === id)
      // console.log('result id', result)
      this.filteredCategories = result

    },
    getPurchaseConfigList() {
      this.listLoading = true
      getPurchaseConfig().then(response => {
        this.purchaseConfigList = response.data.data
        this.listLoading = false
      })
    },
   
    resetTemp() {
      this.productTemp = null
    },
    checkChangedData(){
      this.updatedatas={id:this.productTemp.id, merchant_id:this.productTemp.merchant_id}
      for(var k in this.productTemp){
        if(this.productTemp[k]!=this.product[k]){
          if(k=='no_stock_sale' || k=='tax_active' || k=='track_active'){
            this.updatedatas[k] = this.boleantoint(this.productTemp[k])
          }
          else{
            this.updatedatas[k] = this.productTemp[k]
          }
        }
      }

      this.deleteimages = []
      this.updatedattributes=[...this.productTemp.default_type_attributes]
      this.deleteattribute=1
      for(var k in this.productTemp.default_type_attributes){
        if(this.product.default_type_attributes[0] && this.productTemp.default_type_attributes[k].name == this.product.default_type_attributes[0].name){
          this.deleteattribute=0
          break;
        }
      }
      

    },
    updateProduct(){
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.checkChangedData()
          var data = this.updatedatas
          data.deleteattribute = this.deleteattribute
          const formData = new FormData()
          for(var k in data){
           if(k != 'images' && k !='image' && k!='default_type_attributes') {
             formData.append(k, data[k])
           } 
          }
          this.buildFormData(formData, this.productTemp.default_type_attributes,'default_type_attributes');
          formData.append('thumbnail', this.productTemp.image)
          updateProduct(formData, this.productTemp.id).then(() => {
            this.handleClose(false)
             this.$emit('handleDialogClose', true)
          })
          //console.log(this.updatedatas,this.deleteimages,this.addimages,this.updatedattributes,this.deleteattribute)

        }
        else{
          this.$notify({
          title: 'Error',
          message: 'Please fill all items',
          type: 'warning',
          duration: 2000
        })
        }
      })
    },
    createNewProduct() {
      //this.productTemp.product_typeattributejson=JSON.stringify(this.productTemp.product_type_attributes)
      console.log('entryitems:',this.productTemp)
      //return
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {

          const formData = new FormData()
          formData.append('barcode', this.productTemp.barcode)
          formData.append('buying_price', this.productTemp.buying_price)
          formData.append('category_id', this.productTemp.category_id)
          formData.append('description', this.productTemp.description)
          formData.append('thumbnail', this.productTemp.image)

          var k=0
          for(var i in this.productTemp.images){
            k++
            formData.append('product_image'+k, this.productTemp.images[i].raw)
          }
          k=0
          for(i in this.productTemp.stock){
            k++
            formData.append('stock['+k+'][warehouse_id]', this.productTemp.stock[i].warehouse_id)
            formData.append('stock['+k+'][quantity]', this.productTemp.stock[i].quantity)
            var kok = 0;
            for(var ko in this.productTemp.stock[i].opening_stocks){
              formData.append('stock['+k+'][details]['+kok+'][quantity]', this.productTemp.stock[i].opening_stocks[ko].quantity)
              if(this.productTemp.stock[i].attributes){
                var ak = 0;
                for(var ai in this.productTemp.stock[i].attributes){                
                  formData.append('stock['+k+'][details]['+kok+'][attributes]['+ak+'][attribute_name]', this.productTemp.stock[i].opening_stocks[ko].attributes[ai].attribute_name)
                  formData.append('stock['+k+'][details]['+kok+'][attributes]['+ak+'][attrribute_value]', this.productTemp.stock[i].opening_stocks[ko].attributes[ai].attrribute_value)
                  formData.append('stock['+k+'][details]['+kok+'][attributes]['+ak+'][merchant_id]', this.productTemp.stock[i].opening_stocks[ko].attributes[ai].merchant_id)
                  formData.append('stock['+k+'][details]['+kok+'][attributes]['+ak+'][attribute_id]', this.productTemp.stock[i].opening_stocks[ko].attributes[ai].attribute_id)
                  ak++;
                }
              }
              kok++;
            }
          }
          formData.append('selling_price', this.productTemp.selling_price)
          formData.append('name', this.productTemp.name)
          formData.append('unit_of_measure_id', this.productTemp.unit_of_measure_id)
          

          formData.append('merchant_id', this.merchant.id)

          //formData.append('default_type_attributesjson', JSON.stringify(this.productTemp.default_type_attributes))
          this.buildFormData(formData, this.productTemp.default_type_attributes,'default_type_attributes');
          formData.append('status', this.productTemp.status)
          formData.append('product_type', this.productTemp.product_type)
          formData.append('product_type_id', this.productTemp.product_type_id)
          formData.append('no_stock_sale', this.boleantoint(this.productTemp.no_stock_sale))
          formData.append('sku', this.productTemp.sku)
          formData.append('tax_active', this.boleantoint(this.productTemp.tax_active))
          formData.append('track_active', this.boleantoint(this.productTemp.track_active))
          
          
          formData.append('mrp', this.productTemp.mrp)
          formData.append('expired_date', this.productTemp.expired_date)

          
           createProduct(formData).then(response => {
             //this.handleClose(false)
             //this.$emit('handleDialogClose', true)
           })
        }
        else{
          this.$notify({
          title: 'Error',
          message: 'Please fill all items',
          type: 'warning',
          duration: 2000
        })
        }
      })
    }
  }
}
</script>
<style>

.el-form-item__label{
  padding-bottom: 0px!important;
  margin-bottom: 0px!important;
}
.avatar-uploader .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
  .avatar-uploader .el-upload:hover {
    border-color: #409EFF;
  }
  .avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 178px;
    height: 178px;
    line-height: 178px;
    text-align: center;
  }
  .avatar {
    width: 178px;
    height: 178px;
    display: block;
  }
  .midle_add_button{
    padding-top:0px;
  }
  @media only screen and (min-width: 992px){
  .midle_add_button{
    padding-top:150px;
  }
  }

</style>

