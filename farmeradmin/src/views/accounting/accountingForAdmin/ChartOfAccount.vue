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


    <h1 v-if="merchantselected_id > 0" class="contents-header__title">{{ $t('accChartOfAccounts.title') }}</h1>
    <p v-if="merchantselected_id > 0" class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('accChartOfAccounts.tag') }}</p>

    <el-tree v-if="merchantselected_id > 0" v-loading="listLoading" :expand-on-click-node="false" :data="nominalRecords" node-key="id"
      @node-click="handleNodeClick" style="overflow: auto;">
      <div slot-scope="{ node, nominalRecords }" class="custom-tree-node" style="overflow: auto;">
        <!-- <span v-for="(nominalRecord, index) in nominalRecords" :key="index" class="custom-tree-node" style="margin: 5px;" > -->
        <!-- <template slot-scope="{ node, nominalRecords }"> -->
        <span>{{ node.label }}</span>
        <!--<span >{{ currentData.IsRoot }}</span>-->
        <span v-if="currentData.label == node.label" style="margin-left: 50px;">
          <el-button size="mini" class="background_color_button" icon="el-icon-edit" @click="handleUpdate(node)">Edit</el-button>
          <el-button size="mini" class="background_color_button" icon="el-icon-plus" @click="handleAddChild(node)">Add
            Child</el-button>
          <router-link v-if="currentData.IsRoot != 1" :to="'GeneralLedger/show/' + currentData.NominalAccount.id">
            <el-button size="mini" type="info" plain icon="el-icon-edit">Show Ledger</el-button>
          </router-link>

          <!--<el-button size="mini" type="danger" plain icon="el-icon-delete">Delete</el-button>-->
        </span>
        <!-- </template> -->
      </div>
    </el-tree>
    <el-dialog v-if="device !== 'mobile'" :visible.sync="dialogFormVisible" :title="$t('accChartOfAccounts.Edit')" width="40%">
      <!--      <el-form ref="dataForm" :rules="rules" :model="currentData" label-position="left" label-width="120px" style="width: 400px; margin-left:50px;">-->
      <!--        <el-form-item :label="$t('Label')" prop="Caption">-->
      <!--          <el-input v-model="currentData.Caption" placeholder="Label Name"/>-->
      <!--        </el-form-item>-->
      <!--        <el-form-item :label="$t('Department')" prop="customer_type_id">-->
      <!--          <el-select v-model="temp.customer_type_id" placeholder="Select Customer Type">-->
      <!--            <el-option-->
      <!--              v-for="item in customerTypes"-->
      <!--              :key="item.id"-->
      <!--              :label="item.name"-->
      <!--              :value="item.id">-->
      <!--            </el-option>-->
      <!--          </el-select>-->
      <!--        </el-form-item>-->
      <!--      </el-form>-->
      <el-form ref="updateDataForm" :model="currentData" label-position="left" label-width="130px" style="width: 100%;">
        <!--( {{currentData.id}} ) {{currentData.label}}-->
        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="NominalAccount.id" placeholder="id" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.Edit_AccountName')" prop="Name">
          <el-input v-model="currentData.Caption" :placeholder="$t('accChartOfAccounts.Edit_AccountNameCaption')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.Edit_Code')" prop="Code">
          <el-input v-model="NominalAccount.Code" :placeholder="$t('accChartOfAccounts.Code')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.Edit_AltNomCode')" prop="AltNomCode">
          <el-input v-model="NominalAccount.AltNomCode" :placeholder="$t('accChartOfAccounts.AltNomCode')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.Edit_OpeningBalance')" prop="OpeningBalance">
          <el-input v-model="NominalAccount.OpeningBalance" :placeholder="$t('accChartOfAccounts.Edit_OpeningBalance')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.Edit_Description')" prop="Description">
          <el-input v-model="NominalAccount.Description" :placeholder="$t('accChartOfAccounts.Edit_Description')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.Edit_AccountType')" prop="AccountType">
          <!--          :disabled="!currentData.HighestCode || !currentData.LowestCode"-->
          <el-select v-model="NominalAccount.AccountType" disabled :placeholder="$t('accChartOfAccounts.Edit_SelectAccountType')">
            <el-option v-for="item in nominalAccountTypes" :key="item.id" :label="item.Description" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item v-show="currentData.HighestCode" :label="$t('accChartOfAccounts.Edit_HighestCode')" prop="HighestCode">
          <el-input v-model="currentData.HighestCode" :placeholder="$t('accChartOfAccounts.Edit_HighestCode')" />
        </el-form-item>
        <el-form-item v-show="currentData.LowestCode" :label="$t('accChartOfAccounts.Edit_LowestCode')" prop="LowestCode">
          <el-input v-model="currentData.LowestCode" :placeholder="$t('accChartOfAccounts.Edit_LowestCode')" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="updateNominalAccountsData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

    <el-dialog v-if="device == 'mobile'" :visible.sync="dialogFormVisible" :title="$t('accChartOfAccounts.Edit')" width="90%">
      <!--      <el-form ref="dataForm" :rules="rules" :model="currentData" label-position="left" label-width="120px" style="width: 400px; margin-left:50px;">-->
      <!--        <el-form-item :label="$t('Label')" prop="Caption">-->
      <!--          <el-input v-model="currentData.Caption" placeholder="Label Name"/>-->
      <!--        </el-form-item>-->
      <!--        <el-form-item :label="$t('Department')" prop="customer_type_id">-->
      <!--          <el-select v-model="temp.customer_type_id" placeholder="Select Customer Type">-->
      <!--            <el-option-->
      <!--              v-for="item in customerTypes"-->
      <!--              :key="item.id"-->
      <!--              :label="item.name"-->
      <!--              :value="item.id">-->
      <!--            </el-option>-->
      <!--          </el-select>-->
      <!--        </el-form-item>-->
      <!--      </el-form>-->
      <el-form ref="updateDataForm" :model="currentData" label-position="left" label-width="120px" style="width: 100%;">
        <!--( {{currentData.id}} ) {{currentData.label}}-->
        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="NominalAccount.id" placeholder="id" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.Edit_AccountName')" prop="Name">
          <el-input v-model="currentData.Caption" :placeholder="$t('accChartOfAccounts.Edit_AccountNameCaption')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.Edit_Code')" prop="Code">
          <el-input v-model="NominalAccount.Code" :placeholder="$t('accChartOfAccounts.Code')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.Edit_AltNomCode')" prop="AltNomCode">
          <el-input v-model="NominalAccount.AltNomCode" :placeholder="$t('accChartOfAccounts.AltNomCode')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.Edit_OpeningBalance')" prop="OpeningBalance">
          <el-input v-model="NominalAccount.OpeningBalance" :placeholder="$t('accChartOfAccounts.Edit_OpeningBalance')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.Edit_Description')" prop="Description">
          <el-input v-model="NominalAccount.Description" :placeholder="$t('accChartOfAccounts.Edit_Description')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.Edit_AccountType')" prop="AccountType">
          <!--          :disabled="!currentData.HighestCode || !currentData.LowestCode"-->
          <el-select v-model="NominalAccount.AccountType" disabled :placeholder="$t('accChartOfAccounts.Edit_SelectAccountType')">
            <el-option v-for="item in nominalAccountTypes" :key="item.id" :label="item.Description" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item v-show="currentData.HighestCode" :label="$t('accChartOfAccounts.Edit_HighestCode')" prop="HighestCode">
          <el-input v-model="currentData.HighestCode" :placeholder="$t('accChartOfAccounts.Edit_HighestCode')" />
        </el-form-item>
        <el-form-item v-show="currentData.LowestCode" :label="$t('accChartOfAccounts.Edit_LowestCode')" prop="LowestCode">
          <el-input v-model="currentData.LowestCode" :placeholder="$t('accChartOfAccounts.Edit_LowestCode')" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="updateNominalAccountsData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

    <el-dialog v-if="device !== 'mobile'" :visible.sync="dialogAddChildFormVisible" :title="$t('accChartOfAccounts.AddChild')" width="40%">
      <!--{{ children }}-->
      <el-form ref="dataForm" :rules="rules" :model="children" label-position="left" label-width="130px"
        style="width: 100%; ">
        <!--( {{currentData.id}} ) {{currentData.label}}-->
        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="currentData.id" placeholder="id" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.AddChild_AccountName')" prop="Name">
          <el-input v-model="children.Name" :placeholder="$t('accChartOfAccounts.AddChild_AccountNameCaption')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.AddChild_Code')" prop="Code">
          <el-input v-model="children.Code" :placeholder="$t('accChartOfAccounts.AddChild_Code')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.AddChild_AltNomCode')" prop="AltNomCode">
          <el-input v-model="children.AltNomCode" :placeholder="$t('accChartOfAccounts.AddChild_AltNomCode')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.AddChild_OpeningBalance')" prop="OpeningBalance">
          <el-input v-model="children.OpeningBalance" :placeholder="$t('accChartOfAccounts.AddChild_OpeningBalance')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.AddChild_Description')" prop="Description">
          <el-input v-model="children.Description" :placeholder="$t('accChartOfAccounts.AddChild_Description')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.AddChild_AccountType')" prop="AccountType">
          <el-select v-model="children.AccountType" disabled :placeholder="$t('accChartOfAccounts.AddChild_SelectAccountType')">
            <el-option v-for="item in nominalAccountTypes" :key="item.id" :label="item.Description" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <!--<el-form-item :label="$t('Is Group')" prop="IsGroup">-->
        <!--<el-checkbox v-model="isGrouped"> </el-checkbox>-->
        <!--</el-form-item>-->
        <!--<el-form-item v-if="isGrouped" :label="$t('Root Type')" prop="parent">-->
        <!--<el-select v-model="children.parent_id" placeholder="Select Root Type">-->
        <!--<el-option-->
        <!--v-for="item in nominalRecords"-->
        <!--:key="item.id"-->
        <!--:label="item.label"-->
        <!--:value="item.id">-->
        <!--</el-option>-->
        <!--</el-select>-->
        <!--</el-form-item>-->

        <!--<el-form-item :label="$t('NetBalance')" prop="NetBalance">-->
        <!--<el-input v-model="children.NetBalance" placeholder="NetBalance"/>-->
        <!--</el-form-item>-->
        <!--<el-form-item :label="$t('CreditAmount')" prop="CreditAmount">-->
        <!--<el-input v-model="children.CreditAmount" placeholder="CreditAmount"/>-->
        <!--</el-form-item>-->
        <!--<el-form-item :label="$t('DebitAmount')" prop="DebitAmount">-->
        <!--<el-input v-model="children.DebitAmount" placeholder="DebitAmount"/>-->
        <!--</el-form-item>-->
        <el-form-item :label="$t('accChartOfAccounts.AddChild_HighestCode')" prop="HighestCode">
          <el-input v-model="children.HighestCode" :placeholder="$t('accChartOfAccounts.AddChild_HighestCode')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.AddChild_LowestCode')" prop="LowestCode">
          <el-input v-model="children.LowestCode" :placeholder="$t('accChartOfAccounts.AddChild_LowestCode')" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" @click="dialogAddChildFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="createData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

    <el-dialog v-if="device == 'mobile'" :visible.sync="dialogAddChildFormVisible" :title="$t('accChartOfAccounts.AddChild')" width="90%">

      <el-form ref="dataForm" :rules="rules" :model="children" label-position="left" label-width="130px"
        style="width: 100%; ">
        <!--( {{currentData.id}} ) {{currentData.label}}-->
        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="currentData.id" placeholder="id" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.AddChild_AccountName')" prop="Name">
          <el-input v-model="children.Name" :placeholder="$t('accChartOfAccounts.AddChild_AccountNameCaption')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.AddChild_Code')" prop="Code">
          <el-input v-model="children.Code" :placeholder="$t('accChartOfAccounts.AddChild_Code')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.AddChild_AltNomCode')" prop="AltNomCode">
          <el-input v-model="children.AltNomCode" :placeholder="$t('accChartOfAccounts.AddChild_AltNomCode')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.AddChild_OpeningBalance')" prop="OpeningBalance">
          <el-input v-model="children.OpeningBalance" :placeholder="$t('accChartOfAccounts.AddChild_OpeningBalance')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.AddChild_Description')" prop="Description">
          <el-input v-model="children.Description" :placeholder="$t('accChartOfAccounts.AddChild_Description')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.AddChild_AccountType')" prop="AccountType">
          <el-select v-model="children.AccountType" disabled :placeholder="$t('accChartOfAccounts.AddChild_SelectAccountType')">
            <el-option v-for="item in nominalAccountTypes" :key="item.id" :label="item.Description" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.AddChild_HighestCode')" prop="HighestCode">
          <el-input v-model="children.HighestCode" :placeholder="$t('accChartOfAccounts.AddChild_HighestCode')" />
        </el-form-item>
        <el-form-item :label="$t('accChartOfAccounts.AddChild_LowestCode')" prop="LowestCode">
          <el-input v-model="children.LowestCode" :placeholder="$t('accChartOfAccounts.AddChild_LowestCode')" />
        </el-form-item>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" @click="dialogAddChildFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="createData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<style>
.el-button--mini,
.el-button--mini.is-round {
  padding: 3px 5px;
}
</style>
<script>
import { mapGetters } from 'vuex'
import { getDataNominalAccountType, getDataNominalRecordMerchant, getSingleRecord, CreateNominalRecord, changeNominalAccountsData } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import { getToken } from '@/utils/auth'
import adminselectmerchant from '@/views/components/adminselectmerchant'


export default {
  name: 'Customer',
  components: { Pagination, adminselectmerchant },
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

      isGrouped: false,
      tableKey: 0,
      list: null,
      currentData: '',
      NominalAccount: '',
      nominalRecords: [],
      children: {
        Name: null,
        AltNomCode: null
      },
      nominalAccountTypes: [],
      data: [
        {
          label: 'Assets',
          children: [{
            label: 'Cash'
          }, {
            label: 'Accounts Receivable'
          }, {
            label: 'Service Equipment'
          }]
        }, {
          label: 'Liabilities',
          children: [{
            label: 'Accounts Payable'
          }, {
            label: 'Notes Payable'
          }, {
            label: 'Salaries Payable'
          }, {
            label: 'Rent Payable'
          }]
        }, {
          label: 'Equity',
          children: [{
            label: 'Mr. Gray, Capital'
          }, {
            label: 'Mr. Gray, Drawing'
          }]
        }, {
          label: 'Expenses',
          children: [{
            label: 'Rent Expense'
          }, {
            label: 'Salaries Expense'
          }, {
            label: 'Supplies Expense'
          }, {
            label: 'Utilities Expense'
          }]
        }, {
          label: 'Revenues',
          children: [{
            label: 'Service Revenue'
          }, {
            label: 'Interest Income'
          }, {
            label: 'Income Summary'
          }]
        }],
      customerTypes: [],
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
      },
      dialogFormVisible: false,
      dialogAddChildFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        create: 'Create'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        Caption: [{ required: true, message: 'Caption is required', trigger: 'blur' }],
        Name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        Code: [{ required: true, message: 'Code is required', trigger: 'blur' }],
        AltNomCode: [{ required: true, message: 'AltNomCode is required', trigger: 'blur' }],
        OpeningBalance: [{ required: true, message: 'OpeningBalance is required', trigger: 'blur' }],
        Description: [{ required: true, message: 'Description is required', trigger: 'blur' }],
        AccountType: [{ required: true, message: 'AccountType is required', trigger: 'blur' }],
        HighestCode: [{ required: true, message: 'HighestCode is required', trigger: 'blur' }],
        LowestCode: [{ required: true, message: 'LowestCode is required', trigger: 'blur' }]
      },
      downloadLoading: false,
      token: getToken(),
      merchant_id: this.$store.getters.userInfo.merchant_id,
    }
  },
  computed: {
    ...mapGetters([
      'device'
    ])
  },
  created() {
    this.getDataNominalRecordMerchant()
    this.getDataNominalAccountType()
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
        this.getDataNominalRecordMerchant()
        
      }
      else{
        this.merchant={}
        this.merchantselected_id=0
        //this.userinfo.token=null
        this.product_query.token = null
      }
      console.log(merchant)
    },

    handleNodeClick(data) {
      // console.log('data by click', data)
      this.currentData = data
      this.NominalAccount = data.NominalAccount
      // console.log(data.Caption)
      console.log('nominal', this.NominalAccount)
    },
    getDataNominalRecordMerchant() {
      this.listLoading = true
      
      // getDataNominalRecordMerchant(this.merchant_id).then(response => {
      //   console.log('chart of account', response.data.data)
      //   this.nominalRecords = response.data.data
      //   if (response) {
      //     console.log('response got1')
      //     this.listLoading = false
      //   }
      // })
      // merchantselected_id
      getDataNominalRecordMerchant(this.merchantselected_id).then(response => {
        console.log('chart of account', response.data.data)
        this.nominalRecords = response.data.data
        if (response) {
          console.log('response got1')
          this.listLoading = false
        }
      })
    },
    getDataNominalAccountType() {
      // this.listLoading = true
      getDataNominalAccountType().then(response => {
        console.log(response.data.data)
        this.nominalAccountTypes = response.data.data
        if (response) {
          console.log('response got 2')
          // this.listLoading = false
        }
      })
    },
    getSingleRecord(accoint_id) {
      this.listLoading = true
      getSingleRecord(accoint_id).then(response => {
        console.log(response.data.data)
        this.temp = response.data.data
        this.listLoading = false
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
      this.children = {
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
    childrenNodeAccountType() {
      // console.log('dddddddddddssssssss')
      if (this.currentData.NominalAccount.AccountType === 1) {
        this.children.AccountType = 1
      } else if (this.currentData.NominalAccount.AccountType === 2) {
        this.children.AccountType = 2
      } else if (this.currentData.NominalAccount.AccountType === 3) {
        this.children.AccountType = 3
      } else if (this.currentData.NominalAccount.AccountType === 4) {
        this.children.AccountType = 4
      } else if (this.currentData.NominalAccount.AccountType === 5) {
        this.children.AccountType = 5
      } else if (this.currentData.NominalAccount.AccountType === 6) {
        this.children.AccountType = 6
      } else if (this.currentData.NominalAccount.AccountType === 8) {
        this.children.AccountType = 8
      } else if (this.currentData.NominalAccount.AccountType === 9) {
        this.children.AccountType = 9
      } else {
        this.children.AccountType = 10
      }
    },
    createData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"Name":"' + this.children.Name + '",' +
            '"Code":"' + this.children.Code + '",' +
            '"AltNomCode":"' + this.children.AltNomCode + '",' +
            '"OpeningBalance":"' + this.children.OpeningBalance + '",' +
            '"Description":"' + this.children.Description + '",' +
            '"AccountType":"' + this.children.AccountType + '",' +
            '"isGrouped":"' + this.isGrouped + '",' +
            '"NetBalance":"' + this.children.NetBalance + '",' +
            '"CreditAmount":"' + this.children.CreditAmount + '",' +
            '"DebitAmount":"' + this.children.DebitAmount + '",' +
            '"HighestCode":"' + this.children.HighestCode + '",' +
            '"LowestCode":"' + this.children.LowestCode + '",' +
            '"parent_id":"' + this.currentData.id + '"}'
          CreateNominalRecord(data).then(() => {
            this.getDataNominalRecordMerchant()
            this.dialogAddChildFormVisible = false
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
    updateNominalAccountsData() {
      this.$refs['updateDataForm'].validate((valid) => {
        if (valid) {
          var data = '{"Name":"' + this.currentData.Caption + '",' +
            '"Code":"' + this.NominalAccount.Code + '",' +
            '"nomiNalAccountId":"' + this.NominalAccount.id + '",' +
            '"AltNomCode":"' + this.NominalAccount.AltNomCode + '",' +
            '"OpeningBalance":"' + this.NominalAccount.OpeningBalance + '",' +
            '"Description":"' + this.NominalAccount.Description + '",' +
            '"HighestCode":"' + this.currentData.HighestCode + '",' +
            '"LowestCode":"' + this.currentData.LowestCode + '",' +
            '"AccountType":"' + this.NominalAccount.AccountType + '"}'
          changeNominalAccountsData(data, this.currentData.id).then(() => {
            // console.log('dataaaaaaaaaaaa', data)
            this.getDataNominalRecordMerchant()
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

    handleUpdate(data) {
      // console.log('ssssssssssssdddddddd')
      // console.log(this.currentData)
      // console.log(this.NominalAccount)
      // this.temp = Object.assign({}, data) // copy obj
      // this.temp = data // copy obj
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['updateDataForm'].clearValidate()
      })
    },
    handleAddChild(data) {
      // this.temp = data // copy obj
      // this.getSingleRecord(data.id)
      this.resetTemp()
      this.childrenNodeAccountType()
      this.dialogStatus = 'update'
      this.dialogAddChildFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const tempData = Object.assign({}, this.temp)
          var data1 = '{"value":{"VendorId":1,"VendorName":"Exotic Liquids","VendorTypeId":1,"Address":"49 Gilbert St.","City":"ccc","State":"ccc","ZipCode":"ccc","Phone":"ccc","Email":"cc","ContactPerson":"ccc"},"action":"update","keyColumn":"VendorId","key":1,"table":null,"antiForgery":"","params":{}}'
          var data = '{"value":{"VendorId":' + tempData.VendorId + ',"VendorName":"' + tempData.VendorName + '","VendorTypeId":"' + tempData.VendorTypeId + '","Address":"' + tempData.Address + '","City":"' + tempData.City + '","State":"' + tempData.State + '","ZipCode":"' + tempData.ZipCode + '","Phone":"' + tempData.Phone + '","Email":"' + tempData.Email + '","ContactPerson":"' + tempData.ContactPerson + '"},"action":"update","keyColumn":"VendorId","key":' + tempData.VendorId + ',"table":null,"antiForgery":"","params":{}}'
          console.log(data1)
          console.log(data)
          updateVendor(data).then(() => {
            for (const v of this.list) {
              if (v.VendorId === this.temp.VendorId) {
                const index = this.list.indexOf(v)
                this.list.splice(index, 1, this.temp)
                break
              }
            }
            this.dialogFormVisible = false
            this.$notify({
              title: '成功',
              message: '更新成功',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleDelete(row) {
      this.$notify({
        title: '成功',
        message: '删除成功',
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
    }
  }
}
</script>
<style scoped>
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
