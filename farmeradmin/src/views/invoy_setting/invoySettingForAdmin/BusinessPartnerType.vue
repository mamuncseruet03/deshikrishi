<template>
  <div class="app-container">

    <div class="filter-container">
      <span>Select Merchant: </span>
      <adminselectmerchant @change="merhantselected" :working="working" ></adminselectmerchant>
      <!-- <el-button v-if="merchantselected_id > 0" class="filter-item"  type="primary" icon="el-icon-edit" @click="handleCreate">{{ $t('table.add') }}</el-button>       -->
      <!-- <el-button v-if="merchantselected_id > 0" class="filter-item" style="float: right;" type="primary" icon="el-icon-plus" @click="handleCreate2">Add Product</el-button> -->
      <div style="width: 300px;float:right;margin-right: 4px;" class="filter-item">
      <el-input clearable v-if="merchantselected_id > 0" :placeholder="$t('table.title')" v-model="search"  @keyup.enter.native="getProduct()" @clear="ClearSearch()">
        <el-button slot="append" v-waves  type="primary" icon="el-icon-search" @click="getProduct()">{{ $t('table.search') }}</el-button>
      </el-input>
      </div>
    </div>

    <h1 v-if="merchantselected_id > 0" class="contents-header__title">{{ $t('PurchaseBusinessPartnerType.title') }}</h1>
    <p v-if="merchantselected_id > 0" class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('PurchaseBusinessPartnerType.tagline') }}</p>

    <div v-if="merchantselected_id > 0" class="filter-container">
      
      <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
      <el-button :disabled='true' v-waves class="filter-item background_color_button" style="background-color: #feac01; color: white;"  icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
      <el-button class="filter-item background_color_button" style="margin-left: 10px; color: white;"  icon="el-icon-edit" @click="handleCreate">{{ $t('PurchaseBusinessPartnerType.addBusinessPartnerType') }}</el-button>
      <!-- <el-button :disabled='true' v-waves :loading="downloadLoading" style="background-color: #00b12c; color: white;" class="filter-item"  icon="el-icon-download"  @click="handleDownload">{{ $t('table.export') }}</el-button> -->
    </div>

    <div v-if="merchantselected_id > 0">
    <el-table
      v-if="device !== 'mobile'"
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('PurchaseBusinessPartnerType.id')" sortable="custom" align="left" width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('PurchaseBusinessPartnerType.BusinessPartnerTypeName')" min-width="60px" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('PurchaseBusinessPartnerType.BusinessPartnerDescription')" min-width="250px" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.description }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column v-if="this.$store.getters.roles.includes('super_admin')" :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width"> -->
      <el-table-column  :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="scope">

          <!-- <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button> -->
          <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
          <el-button class="el-button-is-plain" size="mini" style=" width: 70px;" icon="el-icon-edit"
            @click="handleEdit(scope.row)">{{
              $t('inventoryProduct.actions_edit') }}</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-table
      v-if="device == 'mobile'"
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 100%"
      @sort-change="sortChange">
      <el-table-column :label="$t('PurchaseBusinessPartnerType.id')" sortable="custom" align="left" width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('PurchaseBusinessPartnerType.BusinessPartnerTypeName')" min-width="210px" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('PurchaseBusinessPartnerType.BusinessPartnerDescription')" min-width="230px" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.description }}</span>
        </template>
      </el-table-column>
      <el-table-column v-if="this.$store.getters.roles.includes('super_admin')" :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
        </template>
      </el-table-column>
    </el-table>

    </div>

    <pagination style="float:right;margin-top: 15px;" :data="list" @pagination-change-page="getVendorType"></pagination>
    
    <!-- <el-dialog v-if="device !== 'mobile'" :title="$t('PurchaseBusinessPartnerType.Create')" :visible.sync="dialogFormVisible"  class="big-modal" width="40%">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style=" margin-left:50px;">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="VendorTypeId"/>
        </el-form-item>

        <el-form-item label-width='155px' :label="$t('PurchaseBusinessPartnerType.VendorTypeName')" prop="name">
          <el-input v-model="temp.name" :placeholder="$t('PurchaseBusinessPartnerType.VendorTypeName')"/>
        </el-form-item>
        <el-form-item label-width='155px'  :label="$t('PurchaseBusinessPartnerType.Description')" prop="description">
          <el-input v-model="temp.description" type="textarea" :rows="3" :placeholder="$t('PurchaseBusinessPartnerType.Description')"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog> -->

    <el-dialog v-if="device !== 'mobile'" :title="$t('PurchaseBusinessPartnerType.Create')" :visible.sync="dialogFormVisible"  class="big-modal" width="40%">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style=" margin-left:50px;">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="VendorTypeId"/>
        </el-form-item>

        <el-form-item label-width='155px' :label="$t('PurchaseBusinessPartnerType.VendorTypeName')" prop="name">
          <el-input v-model="temp.name" :placeholder="$t('PurchaseBusinessPartnerType.VendorTypeName')"/>
        </el-form-item>
        <el-form-item label-width='155px'  :label="$t('PurchaseBusinessPartnerType.Description')" prop="description">
          <el-input v-model="temp.description" type="textarea" :rows="3" :placeholder="$t('PurchaseBusinessPartnerType.Description')"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

    <!-- <el-dialog v-if="device == 'mobile'" :title="$t('PurchaseBusinessPartnerType.Create')" :visible.sync="dialogFormVisible"  class="big-modal" width="90%">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" >

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="VendorTypeId"/>
        </el-form-item>

        <el-form-item label-width='155px' :label="$t('PurchaseBusinessPartnerType.VendorTypeName')" prop="name">
          <el-input v-model="temp.name" :placeholder="$t('PurchaseBusinessPartnerType.VendorTypeName')"/>
        </el-form-item>
        <el-form-item label-width='155px'  :label="$t('PurchaseBusinessPartnerType.Description')" prop="description">
          <el-input v-model="temp.description" type="textarea" :rows="3" :placeholder="$t('PurchaseBusinessPartnerType.Description')"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog> -->

    <el-dialog v-if="device == 'mobile'" :title="$t('PurchaseBusinessPartnerType.Create')" :visible.sync="dialogFormVisible"  class="big-modal" width="90%">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" >

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="VendorTypeId"/>
        </el-form-item>

        <el-form-item label-width='155px' :label="$t('PurchaseBusinessPartnerType.VendorTypeName')" prop="name">
          <el-input v-model="temp.name" :placeholder="$t('PurchaseBusinessPartnerType.VendorTypeName')"/>
        </el-form-item>
        <el-form-item label-width='155px'  :label="$t('PurchaseBusinessPartnerType.Description')" prop="description">
          <el-input v-model="temp.description" type="textarea" :rows="3" :placeholder="$t('PurchaseBusinessPartnerType.Description')"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

    <el-dialog :visible.sync="dialogPvVisible" title="Reading statistics">
      <el-table :data="pvData" border fit highlight-current-row style="width: 100%">
        <el-table-column prop="key" label="Channel"/>
        <el-table-column prop="pv" label="Pv"/>
      </el-table>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogPvVisible = false">{{ $t('table.confirm') }}</el-button>
      </span>
    </el-dialog>

  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { getVendorType, createVendorType, updateVendorType } from '@/api/purchase'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import {getToken} from '@/utils/auth'
import adminselectmerchant from '@/views/components/adminselectmerchant'

export default {
  name: 'CustomerType',
  components: { pagination, adminselectmerchant },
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
      merchantselected_id:0,
      working:true,
      product_query:{
        token: getToken(),
        search: '',
        page: null,
      },

      tableKey: 0,
      list: {},
      token:null,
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
        id: undefined,
        importance: 1,
        remark: '',
        timestamp: new Date(),
        title: '',
        type: '',
        status: 'published'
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
        name: [{ required: true, message: this.$t('PurchaseBusinessPartnerType.errVendorTypeName'), trigger: 'blur' }],
        description: [{ required: true, message: this.$t('PurchaseBusinessPartnerType.errDescription'), trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },

  computed: {
    ...mapGetters([
      'device'
    ])
  },
  created() {
    this.token = getToken()
    this.getVendorType()
    this.$store.watch(
      (state)=>{
        return this.$store.getters.language
      },
      (newValue, oldValue)=>{
       
        this.reloadBusinessPartnerTypePage(newValue)
      }
    )

  },
  methods: {

    merhantselected(merchant){
      if(merchant.id && merchant.id > 0){
        this.merchant = merchant
        this.merchantselected_id=merchant.id
        //this.userinfo.token = merchant.email
        console.log('this.merchantselected_id--',this.merchantselected_id)
        this.product_query.token = merchant.email
        this.working = true
        this.search = ""
        // this.init_create()
        // this.getDataNominalRecordMerchant()
        this.getVendorType()
        
      }
      else{
        this.merchant={}
        this.merchantselected_id=0
        //this.userinfo.token=null
        this.product_query.token = null
      }
      console.log(merchant)
    },

    handleEdit(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },

    getVendorType(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.listLoading = true
      // getVendorType(page+'&token='+this.token).then(response => {
      getVendorType(this.merchantselected_id).then(response => {
        
        this.list = response.data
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
    handleCreate() {
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"name":"' + this.temp.name + '","description":"' + this.temp.description + '","token":"' + this.token + '"}'
          createVendorType(data).then(() => {
            this.getVendorType()
            this.dialogFormVisible = false
            this.$notify({
              title: this.$t('purchaseOrderCreation.Saved'),
              message: this.$t('purchaseOrderCreation.SuccessfullySaved'),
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
          var data = '{"name":"' + this.temp.name + '","description":"' + this.temp.description + '"}'
          updateVendorType(data, this.temp.id).then(() => {
            this.getVendorType()
            this.dialogFormVisible = false
            this.$notify({
              title: 'Saved',
              message: 'Updated Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleDelete(row) {
      this.$notify({
        title: 'Saved',
        message: 'Successfully Deleted',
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
    },


    reloadBusinessPartnerTypePage(newValue){
      // this.rules.dispose()
      this.rules= {
        name: [{ required: true, message: this.$t('PurchaseBusinessPartnerType.errVendorTypeName'), trigger: 'blur' }],
        description: [{ required: true, message: this.$t('PurchaseBusinessPartnerType.errDescription'), trigger: 'blur' }]
      }
    },
  }
}
</script>

<style scoped>
.wrapper-vendorType{
    /* margin: 220px auto; */
    padding: 30px 30px 30px 30px;
    background-color: #fff;
    border-radius: 15px;
    /* box-shadow: 1px 1px 5px #cbced1, -1px -1px 5px rgb(231, 229, 229); */
    /* box-shadow: 1px 1px 5px #cbced1, -1px -1px 5px rgb(231, 229, 229); */
    box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);

}
.wrapper-vendorType:hover{
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01,1.01,1.01);
  /* transition: all .3s cubic-bezier(0,0,.5,1); */
}
.contents-header__title {
    color: #000;
    font-size: 20px;
    font-weight: 700;
    line-height: 1;
}
.contents-header__text {
    color: #686868;
    font-size: 14px;
}
</style>
