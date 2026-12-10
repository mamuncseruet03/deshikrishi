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


    <h1 v-if="merchantselected_id > 0" class="contents-header__title" style=" margin-bottom: 15px;">{{ $t('accConfig.title') }}</h1>
    <p v-if="merchantselected_id > 0" class="contents-header__tag" style=" margin-bottom: 15px;">{{ $t('accConfig.tag') }}</p>

    <el-tabs v-if="merchantselected_id > 0" class="tabsColor" type="border-card">
      <el-tab-pane :label="$t('accConfig.header')" class="lableColor">
        <div class="filter-container">
          <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-button v-waves class="filter-item background_color_button" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
          <el-button class="filter-item background_color_button" style="margin-left: 10px;" icon="el-icon-edit" @click="handleCreateGeneral">{{ $t('table.add') }}</el-button>
        </div>
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="list"
          border
          fit
          highlight-current-row
          style="width: 100%;"
          @sort-change="sortChange">
          <el-table-column :label="$t('accConfig.tblCol1')" min-width="180px">
            <template slot-scope="scope">
              <span>{{ scope.row.TransactionType.Name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('accConfig.tblCol2')" min-width="180px">
            <template slot-scope="scope">
              <span>{{ scope.row.PLDebitControl==null? 'Null': scope.row.PLDebitControl.Name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('accConfig.tblCol3')" min-width="180px">
            <template slot-scope="scope">
              <span>{{ scope.row.PLCreditControl ==null? 'Null': scope.row.PLCreditControl.Name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('accConfig.tblCol4')" min-width="180px">
            <template slot-scope="scope">
              <span>{{ scope.row.BSCreditControl ==null? 'Null': scope.row.BSCreditControl.Name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('accConfig.tblCol5')" min-width="180px">
            <template slot-scope="scope">
              <span>{{ scope.row.BSDebitControl ==null? 'Null': scope.row.BSDebitControl.Name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('accConfig.tblCol6')" min-width="180px">
            <template slot-scope="scope">
              <span>{{ scope.row.BankDebitControl ==null? 'Null': scope.row.BankDebitControl.Name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('accConfig.tblCol7')" min-width="180px">
            <template slot-scope="scope">
              <span>{{ scope.row.BankCreditControl ==null? 'Null': scope.row.BankCreditControl.Name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
              <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">Default</el-button>-->
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>


      <el-tab-pane :label="$t('AccountingConfig.PayableSetting')">
        <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 100%; ">

        <el-form-item :label="$t('AccountingConfig.TransactionType')" prop="TransactionType">
          <el-select v-model="temp.TransactionType" :placeholder="$t('AccountingConfig.TransactionType')">
            <el-option
              v-for="item in transactionType"
              :key="item.id"
              :label="item.Name"
              :value="item.id"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('AccountingConfig.PLDebitControl')">
          <el-select v-model="temp.PLDebitControl" clearable :placeholder="$t('AccountingConfig.SelectNominalAccount')">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('AccountingConfig.PLCreditControl')">
          <el-select v-model="temp.PLCreditControl" clearable :placeholder="$t('AccountingConfig.SelectNominalAccount')">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('AccountingConfig.BSDebitControl')">
          <el-select v-model="temp.BSDebitControl" clearable :placeholder="$t('AccountingConfig.SelectNominalAccount')">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('AccountingConfig.BSCreditControl')">
          <el-select v-model="temp.BSCreditControl" clearable :placeholder="$t('AccountingConfig.SelectNominalAccount')">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('AccountingConfig.BankDebitControl')">
          <el-select v-model="temp.BankDebitControl" clearable :placeholder="$t('AccountingConfig.SelectNominalAccount')">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('AccountingConfig.BankCreditControl')">
          <el-select v-model="temp.BankCreditControl" clearable :placeholder="$t('AccountingConfig.SelectNominalAccount')">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>

      </el-form>
      <!-- <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleGeneral = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div> -->
      <div  class="dialog-footer">
        <el-button @click="dialogFormVisibleGeneral = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="dialogStatus==='create'?createData():updateData()">{{ $t('keep') }}</el-button>
      </div>
      
      </el-tab-pane>

      <el-tab-pane :label="$t('AccountingConfig.ReceivableSetting')">
        <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 100%; ">

<el-form-item :label="$t('AccountingConfig.TransactionType')" prop="TransactionType">
  <el-select v-model="temp.TransactionType" :placeholder="$t('AccountingConfig.TransactionType')">
    <el-option
      v-for="item in transactionType"
      :key="item.id"
      :label="item.Name"
      :value="item.id"/>
  </el-select>
</el-form-item>

<el-form-item :label="$t('AccountingConfig.PLDebitControl')">
  <el-select v-model="temp.PLDebitControl" clearable :placeholder="$t('AccountingConfig.SelectNominalAccount')">
    <el-option
      v-for="item in nominalAccounts"
      :key="item.id"
      :label="item.Caption"
      :value="item.NomAccount"/>
  </el-select>
</el-form-item>
<el-form-item :label="$t('AccountingConfig.PLCreditControl')">
  <el-select v-model="temp.PLCreditControl" clearable :placeholder="$t('AccountingConfig.SelectNominalAccount')">
    <el-option
      v-for="item in nominalAccounts"
      :key="item.id"
      :label="item.Caption"
      :value="item.NomAccount"/>
  </el-select>
</el-form-item>

<el-form-item :label="$t('AccountingConfig.BSDebitControl')">
  <el-select v-model="temp.BSDebitControl" clearable :placeholder="$t('AccountingConfig.SelectNominalAccount')">
    <el-option
      v-for="item in nominalAccounts"
      :key="item.id"
      :label="item.Caption"
      :value="item.NomAccount"/>
  </el-select>
</el-form-item>
<el-form-item :label="$t('AccountingConfig.BSCreditControl')">
  <el-select v-model="temp.BSCreditControl" clearable :placeholder="$t('AccountingConfig.SelectNominalAccount')">
    <el-option
      v-for="item in nominalAccounts"
      :key="item.id"
      :label="item.Caption"
      :value="item.NomAccount"/>
  </el-select>
</el-form-item>

<el-form-item :label="$t('AccountingConfig.BankDebitControl')">
  <el-select v-model="temp.BankDebitControl" clearable :placeholder="$t('AccountingConfig.SelectNominalAccount')">
    <el-option
      v-for="item in nominalAccounts"
      :key="item.id"
      :label="item.Caption"
      :value="item.NomAccount"/>
  </el-select>
</el-form-item>
<el-form-item :label="$t('AccountingConfig.BankCreditControl')">
  <el-select v-model="temp.BankCreditControl" clearable :placeholder="$t('AccountingConfig.SelectNominalAccount')">
    <el-option
      v-for="item in nominalAccounts"
      :key="item.id"
      :label="item.Caption"
      :value="item.NomAccount"/>
  </el-select>
</el-form-item>

</el-form>
      <!-- <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleGeneral = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div> -->
      <div  class="dialog-footer">
        <el-button @click="dialogFormVisibleGeneral = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="dialogStatus==='create'?createData():updateData()">{{ $t('keep') }}</el-button>
      </div>
      
      </el-tab-pane>


    </el-tabs>
    <!-- <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisibleGeneral" width="90%">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 100%; ">

        <el-form-item :label="$t('Transaction Type')" prop="TransactionType">
          <el-select v-model="temp.TransactionType" placeholder="Type">
            <el-option
              v-for="item in transactionType"
              :key="item.id"
              :label="item.Name"
              :value="item.id"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('PLDebitControl')">
          <el-select v-model="temp.PLDebitControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('PLCreditControl')">
          <el-select v-model="temp.PLCreditControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('BSDebitControl')">
          <el-select v-model="temp.BSDebitControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('BSCreditControl')">
          <el-select v-model="temp.BSCreditControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('BankDebitControl')">
          <el-select v-model="temp.BankDebitControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('BankCreditControl')">
          <el-select v-model="temp.BankCreditControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleGeneral = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog> -->

    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisibleGeneral" width="65%">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 100%;">

       <div style=" display: flex;">
        <el-form-item :label="$t('Transaction Type')" prop="TransactionType">
          <el-select v-model="temp.TransactionType" placeholder="Type">
            <el-option
              v-for="item in transactionType"
              :key="item.id"
              :label="item.Name"
              :value="item.id"/>
          </el-select>
        </el-form-item>

        <el-form-item style="margin-left: 10%;" :label="$t('PLDebitControl')">
          <el-select v-model="temp.PLDebitControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
      </div>

      <div style=" display: flex;">
        <el-form-item :label="$t('PLCreditControl')">
          <el-select v-model="temp.PLCreditControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>

        <el-form-item style="margin-left: 10%;" :label="$t('BSDebitControl')">
          <el-select v-model="temp.BSDebitControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
      </div>
        
      <div style="display: flex;">
        <el-form-item :label="$t('BSCreditControl')">
          <el-select v-model="temp.BSCreditControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>

        <el-form-item style="margin-left: 10%;" :label="$t('BankDebitControl')">
          <el-select v-model="temp.BankDebitControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
      </div>

        <el-form-item :label="$t('BankCreditControl')">
          <el-select v-model="temp.BankCreditControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleGeneral = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

    <!-- <el-dialog :visible.sync="dialogFormVisibleUpdate" title="Update" width="90%">
      <el-form ref="dataForm" :rules="rules" :model="updateTemp" label-position="left" label-width="140px" style="width: 100%;">
        <el-form-item :label="$t('Transaction Type')">
          <el-select v-model="updateTemp.TransactionType" placeholder="Type">
            <el-option
              v-for="item in transactionType"
              :key="item.id"
              :label="item.Name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('PLDebitControl')">
          <el-select v-model="updateTemp.PLDebitControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('PLCreditControl')">
          <el-select v-model="updateTemp.PLCreditControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('BSDebitControl')">
          <el-select v-model="updateTemp.BSDebitControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('BSCreditControl')">
          <el-select v-model="updateTemp.BSCreditControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('BankDebitControl')">
          <el-select v-model="updateTemp.BankDebitControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('BankCreditControl')">
          <el-select v-model="updateTemp.BankCreditControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleUpdate = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog> -->
  
    <el-dialog :visible.sync="dialogFormVisibleUpdate" title="Update" width="40%">
      <el-form ref="dataForm" :rules="rules" :model="updateTemp" label-position="left" label-width="140px" style="width: 100%;">
        <el-form-item :label="$t('Transaction Type')">
          <el-select v-model="updateTemp.TransactionType" placeholder="Type">
            <el-option
              v-for="item in transactionType"
              :key="item.id"
              :label="item.Name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('PLDebitControl')">
          <el-select v-model="updateTemp.PLDebitControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('PLCreditControl')">
          <el-select v-model="updateTemp.PLCreditControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('BSDebitControl')">
          <el-select v-model="updateTemp.BSDebitControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('BSCreditControl')">
          <el-select v-model="updateTemp.BSCreditControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('BankDebitControl')">
          <el-select v-model="updateTemp.BankDebitControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('BankCreditControl')">
          <el-select v-model="updateTemp.BankCreditControl" clearable placeholder="Select Nominal Account">
            <el-option
              v-for="item in nominalAccounts"
              :key="item.id"
              :label="item.Caption"
              :value="item.NomAccount"/>
          </el-select>
        </el-form-item>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleUpdate = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>
import { getNominalAccounts, getTransactionType, getTransactionPostingMatrix, createTransactionPostingMatrix, updateTransactionPostingMatrix } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import { getToken } from '@/utils/auth'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import adminselectmerchant from '@/views/components/adminselectmerchant'

export default {
  name: 'UnitOfMeasure',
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

      tableKey: 0,
      list: null,
      nominalAccounts: null,
      transactionType: null,
      departments: null,
      offDay: null,
      officeHours: null,
      leaveCategory: null,
      salarySetting: null,
      holidays: null,
      total: 0,
      listLoading: true,
      checkDates: [],
      dates: ['Shanghai', 'Beijing', 'Guangzhou', 'Shenzhen'],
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
        id: undefined
      },
      updateTemp: {
        id: null,
        TransactionType: null,
        PLDebitControl: null,
        PLCreditControl: null,
        BSCreditControl: null,
        BSDebitControl: null,
        BankDebitControl: null,
        BankCreditControl: null
        // this.updateTemp.TransactionType = row.TransactionType ? row.TransactionType.id : row.TransactionType
        // this.updateTemp.PLDebitControl = row.PLDebitControl ? row.PLDebitControl.id : row.PLDebitControl
        // this.updateTemp.PLCreditControl = row.PLCreditControl ? row.PLCreditControl.id : row.PLCreditControl
        // this.updateTemp.BSCreditControl = row.BSCreditControl ? row.BSCreditControl.id : row.BSCreditControl
        // this.updateTemp.BSDebitControl = row.BSDebitControl ? row.BSDebitControl.id : row.BSDebitControl
        // this.updateTemp.BankDebitControl = row.BankDebitControl ? row.BankDebitControl.id : row.BankDebitControl
        // this.updateTemp.BankCreditControl = row.BankCreditControl ? row.BankCreditControl.id : row.BankCreditControl
      },
      dialogFormVisibleGeneral: false,
      dialogFormVisibleOffDay: false,
      dialogFormVisibleOfficeHour: false,
      dialogFormVisibleLeave: false,
      dialogFormVisibleSalarySetting: false,
      dialogFormVisibleHoliday: false,
      dialogFormVisibleDepartment: false,
      dialogFormVisibleEmploymentStatus: false,
      dialogFormVisibleUpdate: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        create: 'Create'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        TransactionType: [{ required: true, message: 'TransactionType is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  created() {
    this.getNominalAccounts()
    this.getTransactionType()
    this.getTransactionPostingMatrix()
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
        this.getTransactionPostingMatrix()
        
        
      }
      else{
        this.merchant={}
        this.merchantselected_id=0
        //this.userinfo.token=null
        this.product_query.token = null
      }
      console.log(merchant)
    },

    getTransactionPostingMatrix() {
      this.listLoading = true
      getTransactionPostingMatrix().then(response => {
        console.log(response.data.data)
        this.list = response.data.data
        this.listLoading = false
      })
    },

    // getTransactionPostingMatrix() {
    //   this.listLoading = true
    //   getTransactionPostingMatrix(this.merchantselected_id).then(response => {
    //     console.log(response.data.data)
    //     this.list = response.data.data
    //     console.log('getTransactionPostingMatrix',this.merchantselected_id,this.list)
    //     this.listLoading = false
    //   })
    // },

    getNominalAccounts() {
      getNominalAccounts().then(response => {
        this.nominalAccounts = response.data.data
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getTransactionType() {
      this.loading = false
      getTransactionType().then(response => {
        this.transactionType = response.data.data
        setTimeout(() => {
          // this.listLoading = false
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
      }
    },
    handleCreateGeneral() {
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisibleGeneral = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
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
          var data = '{"TransactionType":"' + this.temp.TransactionType + '",' +
            '"PLDebitControl":"' + this.temp.PLDebitControl + '",' +
            '"PLCreditControl":"' + this.temp.PLCreditControl + '",' +
            '"BSCreditControl":"' + this.temp.BSCreditControl + '",' +
            '"BSDebitControl":"' + this.temp.BSDebitControl + '",' +
            '"BankDebitControl":"' + this.temp.BankDebitControl + '",' +
            '"BankCreditControl":"' + this.temp.BankCreditControl + '"}'
          createTransactionPostingMatrix(data).then(() => {
            this.getTransactionPostingMatrix()
            this.dialogFormVisibleGeneral = false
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
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"TransactionType":"' + this.updateTemp.TransactionType + '",' +
            '"id":"' + this.updateTemp.id + '",' +
            '"PLDebitControl":"' + this.updateTemp.PLDebitControl + '",' +
            '"PLCreditControl":"' + this.updateTemp.PLCreditControl + '",' +
            '"BSCreditControl":"' + this.updateTemp.BSCreditControl + '",' +
            '"BSDebitControl":"' + this.updateTemp.BSDebitControl + '",' +
            '"BankDebitControl":"' + this.updateTemp.BankDebitControl + '",' +
            '"BankCreditControl":"' + this.updateTemp.BankCreditControl + '"}'
          updateTransactionPostingMatrix(data, this.updateTemp.id).then(() => {
            this.getTransactionPostingMatrix()
            this.dialogFormVisibleUpdate = false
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

    handleUpdate(row) {
      // this.updateTemp = Object.assign({}, row)
      this.dialogStatus = 'edit'
      this.dialogFormVisibleUpdate = true
      // this.updateTemp = row // copy obj
      this.updateTemp.id = row.id
      this.updateTemp.TransactionType = row.TransactionType ? row.TransactionType.id : row.TransactionType
      this.updateTemp.PLDebitControl = row.PLDebitControl ? row.PLDebitControl.id : row.PLDebitControl
      this.updateTemp.PLCreditControl = row.PLCreditControl ? row.PLCreditControl.id : row.PLCreditControl
      this.updateTemp.BSCreditControl = row.BSCreditControl ? row.BSCreditControl.id : row.BSCreditControl
      this.updateTemp.BSDebitControl = row.BSDebitControl ? row.BSDebitControl.id : row.BSDebitControl
      this.updateTemp.BankDebitControl = row.BankDebitControl ? row.BankDebitControl.id : row.BankDebitControl
      this.updateTemp.BankCreditControl = row.BankCreditControl ? row.BankCreditControl.id : row.BankCreditControl
      // this.dialogFormVisibleUpdate = true
    },
    // updateData() {
    //   this.$refs['dataForm'].validate((valid) => {
    //     if (valid) {
    //       const tempData = Object.assign({}, this.temp)
    //       var data1 = '{"value":{"WarehouseId":1,"WarehouseName":"Default","Description":"aaa","BranchId":1},"action":"update","keyColumn":"WarehouseId","key":1,"table":null,"antiForgery":"","params":{}}'
    //       var data = '{"value":{"CashBankId":' + tempData.CashBankId + ',"CashBankName":"' + tempData.CashBankName + '","Description":"' + tempData.Description + '"},"action":"update","keyColumn":"CashBankId","key":' + tempData.CashBankId + ',"table":null,"antiForgery":"","params":{}}'
    //       console.log(data1)
    //       console.log(data)
    //       updateCashBank(data).then(() => {
    //         for (const v of this.list) {
    //           if (v.CashBankId === this.temp.CashBankId) {
    //             const index = this.list.indexOf(v)
    //             this.list.splice(index, 1, this.temp)
    //             break
    //           }
    //         }
    //         this.dialogFormVisible = false
    //         this.$notify({
    //           title: '成功',
    //           message: '更新成功',
    //           type: 'success',
    //           duration: 2000
    //         })
    //       })
    //     }
    //   })
    // },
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
.contents-header__tag {
  color: #000;
  font-size: 14px;
  font-weight: 400;
  line-height: 1;
}

/* .el-tabs__item.is-active {
    color: #000000 !important;
} */


</style>
<style>
.el-tabs {
  color: black;
}
.el-tab-pane{
  color: black;
}
.lableColor .el-tab-pane{
  color: red;
}

/* .el-tabs__header .el-tabs__item.is-active {
    color: #f3a706;
    background-color: #fff;
    border-right-color: #dcdfe6;
    border-left-color: #dcdfe6;
} */

.el-tabs__item.is-active{
    color: #f3a706 !important;
}
.el-tabs__item:hover{
    color: #f3a706 !important;
}
</style>
