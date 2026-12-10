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

    <h1 v-if="merchantselected_id > 0" class="contents-header__title">{{ $t('inventoryUnitOfMeasure.header_title') }}</h1>
    <p v-if="merchantselected_id > 0" class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('inventoryUnitOfMeasure.header_tag') }}</p>
    <div v-if="merchantselected_id > 0" class="filter-container">
      <el-input :placeholder="$t('inventoryUnitOfMeasure.input_title')" v-model="listQuery.title" style="width: 200px;"
        class="filter-item" @keyup.enter.native="handleFilter" />
      <!-- <el-button v-waves class="filter-item" style="background-color: #00b12c; color: white;" icon="el-icon-search"
        @click="handleFilter">{{ $t('inventoryUnitOfMeasure.button_search') }}</el-button>
      <el-button class="filter-item" style="margin-left: 10px; background-color: #00b12c; color: white;"
        icon="el-icon-edit" @click="handleCreate">{{ $t('inventoryUnitOfMeasure.button_add') }}</el-button>
      <el-button v-waves :loading="downloadLoading" style="background-color: #00b12c; color: white;" class="filter-item"
        icon="el-icon-download" @click="handleDownload">{{ $t('inventoryUnitOfMeasure.button_export') }}</el-button> -->

        <el-button v-waves class="filter-item background_color_button" style="color: white;" icon="el-icon-search"
          @click="handleFilter">{{ $t('inventoryUnitOfMeasure.button_search') }}
        </el-button>
        <el-button class="filter-item background_color_button" style="margin-left: 10px; color: white;"
          icon="el-icon-edit" @click="handleCreate">{{ $t('inventoryUnitOfMeasure.button_add') }}
        </el-button>
        <!-- <el-button v-waves :loading="downloadLoading" style="color: white;" class="filter-item background_color_button"
          icon="el-icon-download" @click="handleDownload">{{ $t('inventoryUnitOfMeasure.button_export') }}
        </el-button> -->

    </div>

    <el-table v-if="merchantselected_id > 0" v-loading="listLoading" :key="tableKey" :data="list.data" border fit highlight-current-row
      style="width: 100%;" @sort-change="sortChange">
      <el-table-column :label="$t('inventoryUnitOfMeasure.header_name')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('inventoryUnitOfMeasure.header_description')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.description }}</span>
        </template>
      </el-table-column>
      <el-table-column v-if="this.$store.getters.roles.includes('super_admin')" :label="$t('table.actions')"
        align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
        </template>
      </el-table-column>

      <!-- <el-table-column :label="$t('inventoryProduct.actions')" align="center" width="180px"
        class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" style=" width: 70px; background-color: white; color: gray;" icon="el-icon-edit"
            @click="productLedgerEdit(scope.row)">{{
              $t('inventoryProduct.actions_edit') }}</el-button>
          <el-button size="mini" style=" width: 70px; background-color: white; color: #f56c6c;" icon="el-icon-delete"
            @click="productLedgerDelete(scope.row)">{{
              $t('inventoryProduct.action_delete') }}</el-button>
        </template>
      </el-table-column> -->

      <el-table-column :label="$t('inventoryProduct.actions')" align="center" width="180px"
        class-name="small-padding fixed-width">
        <!-- <template slot-scope="scope">
          <el-button size="mini" style=" width: 70px; background-color: white; color: gray;" icon="el-icon-edit"
            @click="handleEdit(scope.row)">{{
              $t('inventoryProduct.actions_edit') }}</el-button>
          <el-button size="mini" style=" width: 70px; background-color: white; color: #f56c6c;" icon="el-icon-delete"
          @click="unitDeleteDialogVisible(scope.row)">{{
              $t('inventoryProduct.action_delete') }}</el-button>
        </template> -->
        
        <template slot-scope="scope">
          <el-button class="el-button-is-plain" size="mini" style=" width: 70px;" icon="el-icon-edit"
            @click="handleEdit(scope.row)">{{
              $t('inventoryProduct.actions_edit') }}</el-button>
          <el-button size="mini" style=" width: 70px; background-color: white; color: #f56c6c;" icon="el-icon-delete"
          @click="unitDeleteDialogVisible(scope.row)">{{
              $t('inventoryProduct.action_delete') }}</el-button>
        </template>

      </el-table-column>

    </el-table>
    <pagination style="float:right;margin-top: 15px;" :data="list" @pagination-change-page="getUnitOfMeasure">
    </pagination>

    <!-- <el-dialog v-if="device !== 'mobile'" width="40%" :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="110px"
        style="">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id" />
        </el-form-item>

        <el-form-item :label="$t('inventoryUnitOfMeasure.addUnitName')" prop="name">
          <el-input v-model="temp.name" :placeholder="$t('inventoryUnitOfMeasure.addUnitName')" />
        </el-form-item>
        <el-form-item :label="$t('inventoryUnitOfMeasure.addUnitDescription')" prop="description">
          <el-input v-model="temp.description" :placeholder="$t('inventoryUnitOfMeasure.addUnitDescription')" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="dialogStatus === 'create' ? createData() : updateData()">{{ $t('table.confirm')
        }}</el-button>
      </div>
    </el-dialog> -->
    
    <el-dialog v-if="device !== 'mobile'" width="40%" :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="110px"
        style="">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id" />
        </el-form-item>

        <el-form-item :label="$t('inventoryUnitOfMeasure.addUnitName')" prop="name">
          <el-input v-model="temp.name" :placeholder="$t('inventoryUnitOfMeasure.addUnitName')" />
        </el-form-item>
        <el-form-item :label="$t('inventoryUnitOfMeasure.addUnitDescription')" prop="description">
          <el-input v-model="temp.description" :placeholder="$t('inventoryUnitOfMeasure.addUnitDescription')" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="dialogStatus === 'create' ? createData() : updateData()">{{ $t('table.confirm')
        }}</el-button>
      </div>
    </el-dialog>

    <!-- <el-dialog v-if="device == 'mobile'" width="90%" :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="110px"
        style="">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id" />
        </el-form-item>

        <el-form-item :label="$t('inventoryUnitOfMeasure.addUnitName')" prop="name">
          <el-input v-model="temp.name" :placeholder="$t('inventoryUnitOfMeasure.addUnitName')" />
        </el-form-item>
        <el-form-item :label="$t('inventoryUnitOfMeasure.addUnitDescription')" prop="description">
          <el-input v-model="temp.description" :placeholder="$t('inventoryUnitOfMeasure.addUnitDescription')" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="dialogStatus === 'create' ? createData() : updateData()">{{ $t('table.confirm')
        }}</el-button>
      </div>
    </el-dialog> -->

    <el-dialog v-if="device == 'mobile'" width="90%" :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="110px"
        style="">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id" />
        </el-form-item>

        <el-form-item :label="$t('inventoryUnitOfMeasure.addUnitName')" prop="name">
          <el-input v-model="temp.name" :placeholder="$t('inventoryUnitOfMeasure.addUnitName')" />
        </el-form-item>
        <el-form-item :label="$t('inventoryUnitOfMeasure.addUnitDescription')" prop="description">
          <el-input v-model="temp.description" :placeholder="$t('inventoryUnitOfMeasure.addUnitDescription')" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="dialogStatus === 'create' ? createData() : updateData()">{{ $t('table.confirm')
        }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogPvVisible" title="Reading statistics">
      <el-table :data="pvData" border fit highlight-current-row style="width: 100%">
        <el-table-column prop="key" label="Channel" />
        <el-table-column prop="pv" label="Pv" />
      </el-table>
      <span slot="footer" class="dialog-footer">
        <el-button class="background_color_button" @click="dialogPvVisible = false">{{ $t('table.confirm') }}</el-button>
      </span>
    </el-dialog>

    <!-- <el-dialog v-if="device !== 'mobile'"
  :title="$t('inventoryUnitOfMeasure.Warning_title')"
  :visible.sync="unitDeleteDialog"
  width="40%"
  center>
  <h3>{{ $t('inventoryUnitOfMeasure.Warning_Areyousure') }}</h3>
  <span>{{ $t('inventoryUnitOfMeasure.Warning_p_massage') }}</span>
  <span slot="footer" class="dialog-footer">
    <el-button @click="unitDeleteDialog = false">{{ $t('inventoryUnitOfMeasure.Warning_Cancel') }}</el-button>
    <el-button type="danger" @click="handleDeleteUnitSetting(deleteRowData)">{{ $t('inventoryUnitOfMeasure.Warning_Yesdeleteit') }}</el-button>
  </span>
</el-dialog> -->

<el-dialog v-if="device !== 'mobile'"
  :title="$t('inventoryUnitOfMeasure.Warning_title')"
  :visible.sync="unitDeleteDialog"
  width="40%"
  center>
  <h3>{{ $t('inventoryUnitOfMeasure.Warning_Areyousure') }}</h3>
  <span>{{ $t('inventoryUnitOfMeasure.Warning_p_massage') }}</span>
  <span slot="footer" class="dialog-footer">
    <el-button class="el-button-is-plain" @click="unitDeleteDialog = false">{{ $t('inventoryUnitOfMeasure.Warning_Cancel') }}</el-button>
    <el-button type="danger" @click="handleDeleteUnitSetting(deleteRowData)">{{ $t('inventoryUnitOfMeasure.Warning_Yesdeleteit') }}</el-button>
  </span>
</el-dialog>

<!-- <el-dialog v-if="device == 'mobile'"
:title="$t('inventoryUnitOfMeasure.Warning_title')"
  :visible.sync="unitDeleteDialog"
  width="90%"
  center>
  <h3>{{ $t('inventoryUnitOfMeasure.Warning_Areyousure') }}</h3>
  <span>{{ $t('inventoryUnitOfMeasure.Warning_p_massage') }}</span>
  <span slot="footer" class="dialog-footer">
    <el-button @click="unitDeleteDialog = false">{{ $t('inventoryUnitOfMeasure.Warning_Cancel') }}</el-button>
    <el-button type="danger" @click="handleDeleteUnitSetting(deleteRowData)">{{ $t('inventoryUnitOfMeasure.Warning_Yesdeleteit') }}</el-button>
  </span>
</el-dialog> -->

<el-dialog v-if="device == 'mobile'"
:title="$t('inventoryUnitOfMeasure.Warning_title')"
  :visible.sync="unitDeleteDialog"
  width="90%"
  center>
  <h3>{{ $t('inventoryUnitOfMeasure.Warning_Areyousure') }}</h3>
  <span>{{ $t('inventoryUnitOfMeasure.Warning_p_massage') }}</span>
  <span slot="footer" class="dialog-footer">
    <el-button class="el-button-is-plain" @click="unitDeleteDialog = false">{{ $t('inventoryUnitOfMeasure.Warning_Cancel') }}</el-button>
    <el-button type="danger" @click="handleDeleteUnitSetting(deleteRowData)">{{ $t('inventoryUnitOfMeasure.Warning_Yesdeleteit') }}</el-button>
  </span>
</el-dialog>

  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { getUnitOfMeasure, fetchPv, createUnitOfMeasure, updateUnitOfMeasure, deleteUnitOfMeasure } from '@/api/inventory'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import adminselectmerchant from '@/views/components/adminselectmerchant'

export default {
  name: 'UnitOfMeasure',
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
      // product_query:{
      //   token: getToken(),
      //   search: '',
      //   page: null,
      // },

      deleteRowData:null,
      unitDeleteDialog:false,
      tableKey: 0,
      list: {},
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
      // textMap: {
      //   update: 'Edit',
      //   create: 'Create'
      // },
      textMap: {
        update: 'Edit',
        create: this.$t('inventoryUnitOfMeasure.addUnitCreate')
      },

      dialogPvVisible: false,
      pvData: [],
      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        description: [{ required: true, message: 'Description is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },

  // watch: {
  //   "textMap.create": function(oldVal, newVal) {
  //     console.log(oldVal + " ------->" + newVal);
  //   }
  // },

  computed: {
    ...mapGetters([
      'device'
    ])
  },
  created() {

    this.$store.watch(
      (state)=>{
        return this.$store.getters.language
      },
      (newValue, oldValue)=>{
       
        this.reload_Data(newValue)
      }
    )

    this.getUnitOfMeasure()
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
        // this.getCustomerLists()
        
      }
      else{
        this.merchant={}
        this.merchantselected_id=0
        //this.userinfo.token=null
        this.product_query.token = null
      }
      console.log(merchant)
    },

    unitDeleteDialogVisible(row){
      console.log("unit of measure id",row)
      if(row){
        this.unitDeleteDialog = true
        this.deleteRowData = row
        
      }

    },

    reload_Data(newValue){
      // this.rules.dispose()
      this. textMap= {
        update: 'Edit',
        create: this.$t('inventoryUnitOfMeasure.addUnitCreate')
      }
    },
    
    getUnitOfMeasure(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.loading = false
      getUnitOfMeasure(page).then(response => {
        console.log(response.data.data)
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
      // this.dialogStatus = 'inventoryUnitOfMeasure.addUnitCreate'

      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },

    createData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"name":"' + this.temp.name + '","description":"' + this.temp.description + '"}'
          createUnitOfMeasure(data).then(() => {
            this.getUnitOfMeasure()
            this.dialogFormVisible = false
            this.$notify({
              title: this.$t('inventoryUnitOfMeasure.Saved'),
              message: this.$t('inventoryUnitOfMeasure.SuccessfullySaved'),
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

    // Unit Of Measure Edit
    handleEdit(row) {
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
          updateUnitOfMeasure(data, this.temp.id).then(() => {
            this.getUnitOfMeasure()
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
    },
    handleDelete(row) {
      this.$notify({
        title: 'Saved',
        message: 'Successfully Saved',
        type: 'success',
        duration: 2000
      })
      const index = this.list.indexOf(row)
      this.list.splice(index, 1)
    },

    async deleteItem(id) {
      try {
        const response = await axios.delete(`/items/${id}`);
        if (response.data.message === 'Item deleted successfully') {
          this.items = this.items.filter(item => item.id !== id);
        }
      } catch (error) {
        console.error(error);
      }
    },

    // handleDelete

    handleDeleteUnitSetting(row) {
      // console.log('delete------->',row)
      deleteUnitOfMeasure(row, row.id).then(() => {
        this.getUnitOfMeasure()
        this.$notify({
          title: this.$t('inventoryProduct.Delete'),
          message: this.$t('inventoryProduct.SuccessfullyDeleted'),
          type: 'success',
          duration: 2000
        })
        
      })
      this.unitDeleteDialog = false
      // const index = this.list.indexOf(row)
      // this.list.splice(index, 1)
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

<style scoped>
.wrapper-UnitOfMeasure {
  padding: 30px 30px 30px 30px;
  background-color: #fff;
  border-radius: 15px;
  box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
  transition: all .3s cubic-bezier(0, 0, .5, 1);

}

.wrapper-UnitOfMeasure:hover {
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01, 1.01, 1.01);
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

}</style>
