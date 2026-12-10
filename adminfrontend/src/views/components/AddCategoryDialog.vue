<template>
  <div class="app-container">
    <el-dialog :title="dialogStatus" :show-close="false" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="160px" style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>
        <el-form-item :label="$t('Merchant')" prop="merchant_id" hidden>
          <el-input v-model="temp.merchant_id" placeholder="id"/>
        </el-form-item>  
        <el-form-item :label="$t('Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Name"/>
        </el-form-item>
        <el-form-item :label="$t('Description')" prop="description">
          <el-input v-model="temp.description" placeholder="Description"/>
        </el-form-item>
        <el-button type="primary" size="mini" style="width: 120px;float: right;" @click='handleAddAttribute(temp.atributes)'>Add / Remove Atribute <i class="el-icon-document-add"></i></el-button>
          <el-table v-loading="listLoading2" :data="temp.attributes" height="250" style="width: 100%">
            <el-table-column label="Name" width="180"><template slot-scope="scope"><span>{{ scope.row.attribute_name}}</span></template></el-table-column>
            <el-table-column prop="attrribute_value" label="Value" width="180"></el-table-column>
            <el-table-column prop="id" label="ID"></el-table-column>
          </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="handleClose()">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="createData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
     <el-dialog :title="dialogAAStatus" :visible.sync="dialogAddAttributeVisible">
      <el-form ref="dataForm2" :rules="rules2" :model="temp2" label-position="left" label-width="180px" style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('Attribute')" prop="selectattribute_id">
            <el-select v-model="selectedAttributes"  multiple placeholder="Select attribute" style="width: 100%" @focus="getattributes">
              <el-option
                v-for="item in atributes"
                :key="item.id"
                :label="item.name"
                :value="item.id"/>
            </el-select>
          </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogAddAttributeVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="changeAttributes">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {postJson} from '@/api/general'
import { createProductCategory} from '@/api/sales'
export default {
  name: 'AddCategory',
  components: { },
  props: {
    dialogFormVisible: {
      type: Boolean,
      default: false
    },    
    token: {
      type: String,
      default: ''
    },
    dialogStatus: {
      type: String,
      default: "Create Category"
    },
    merchant: {
      type: Object,
      default: function() {
        return {}
      }
    }
    
  },
  data() {
    return {
      atributes:[],
      selectedAttribute:null,
      selectedAttributes:[],
      dialogAAStatus:'Add or Remove Attributes',
      dialogAddAttributeVisible:false,
      idwiseattributes:[],
      temp2:{},
      precall:true,
      temp:{},
      listLoading2:false,
      rules2: {
        
      },
      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        description: [{ required: true, message: 'Description is required', trigger: 'blur' }],
        buying_price: [{ required: true, message: 'Buying price is required', trigger: 'blur' }],
        selling_price: [{ required: true, message: 'Selling price is required', trigger: 'blur' }],
        category_id: [{ required: true, message: 'Category is required', trigger: 'blur' }],
        mrp: [{ required: true, message: 'MRP is required', trigger: 'blur' }],
        expired_date: [{ required: true, message: 'Expired Date is required', trigger: 'blur' }],
        merchant_id: [{ required: true, message: 'Warehouse is required', trigger: 'blur' }]
      }
    }
  },
  created() {
    // this.getPurchaseConfigList()
    // this.getInvoiceConfigList()
  },
  methods: {
      handleBack() {        
        this.$emit('handleDialogClose', false)
      },
      handleClose() {
        this.precall = false
        this.temp= {
          
        }
        this.$emit('handleDialogClose', false)
        //this.dialogShow = false
      },
      getattributes(){
      postJson('getartibutes',{token:this.token},'all').then(response => {
        this.atributes = response.data.data
        this.idwiseattributes=[]
        for(var k in this.atributes)
          this.idwiseattributes[this.atributes[k].id]={...this.atributes[k]}
        console.log('attributes - ',this.atributes,this.idwiseattributes)  
      })
      },
      handleAddAttribute(atr){
      atr = {...this.temp}
      this.selectedAttribute=null
      this.selectedAttributes=[]
      for(var k in this.temp.attributes)
        this.selectedAttributes.push(this.temp.attributes[k].attribute_id)
      console.log(this.selectedAttributes)
      this.dialogAAStatus = 'Add/Remove Attribute'
      this.dialogAddAttributeVisible = true
    },
      changeAttributes(){
      this.listLoading2=true
      if(!this.temp.attributes)
        this.temp.attributes=[]
      var r = []
      var a = this.idwiseattributes
      var b=0
      var gotid=null
      for(var k in this.selectedAttributes){
        b=this.selectedAttributes[k]
        gotid=null
        for(var key in this.temp.originalattributes)
          if(this.temp.originalattributes[key].attribute_id==b){
            gotid = this.temp.originalattributes[key].id
          }
        r.push({id:gotid,product_category_id:this.temp.id,attribute_id:a[b].id, attribute_name:a[b].name,attrribute_value:a[b].value,merchant_id:this.merchant.id})
      }
       this.temp.attributes = r 
     // console.log(this.temp,this.selectedAttributes,this.idwiseattributes)  
      this.dialogAddAttributeVisible = false
      this.listLoading2=false
      },
      createData() {
        this.temp.merchant_id = this.merchant.id
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          console.log(this.temp)
          createProductCategory(this.temp).then(() => {
            //this.getProductCategories()            
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved ',
              type: 'success',
              duration: 2000
            })
            this.$emit('handleDialogClose', true)
          })
        }
      })
    },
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
</style>
