<template>
  <div class="app-container">
    <h1 class="contents-header__title">{{ $t('cash_report.cash_report') }}</h1>
    

    <el-card class="box-card" title="Search condition" style="background-color: #f7f5f5;">
      <span>{{ $t('cash_report.search_condition') }}</span>
    <el-form v-if="device !== 'mobile'" ref="form" :model="form" label-width="120px" label-position="top" style=" display: flex;">
    <el-form-item :label="$t('cash_report.account_name')">
    <el-select v-model="value_account_name" :placeholder="$t('cash_report.all_cash')" label="hello">
    <el-option-group
      v-for="group in account_name"
      :key="group.label"
      :label="group.label">
      <el-option
        v-for="item in group.account_name"
        :key="item.value"
        :label="item.label"
        :value="item.value">
      </el-option>
    </el-option-group>
  </el-select>
</el-form-item>

<el-form-item class="block" :label="$t('cash_report.target_period')">
    
  <el-date-picker
      v-model="value1"
      type="date"
      :placeholder="$t('cash_report.Select_date_and_time')">
    </el-date-picker>
    <span>~</span>
    <el-date-picker
      v-model="value1"
      type="datetime"
      :placeholder="$t('cash_report.Select_date_and_time')">
    </el-date-picker>

    <el-button class="background_color_button" @click="onSubmit">{{ $t('cash_report.narrow_down') }}</el-button>
</el-form-item>

<!-- <el-form-item label=" jj">
    <el-button type="primary" @click="onSubmit">Narrow down</el-button>
  </el-form-item> -->

</el-form>

<el-form v-if="device == 'mobile'" ref="form" :model="form" label-width="120px" label-position="top">
    <el-form-item :label="$t('cash_report.account_name')">
    <el-select v-model="value_account_name" :placeholder="$t('cash_report.all_cash')" label="hello">
    <el-option-group
      v-for="group in account_name"
      :key="group.label"
      :label="group.label">
      <el-option
        v-for="item in group.account_name"
        :key="item.value"
        :label="item.label"
        :value="item.value">
      </el-option>
    </el-option-group>
  </el-select>
</el-form-item>

<el-form-item class="block" :label="$t('cash_report.target_period')">
    
  <el-date-picker
      v-model="value1"
      type="date"
      :placeholder="$t('cash_report.Select_date_and_time')">
    </el-date-picker>
    <span>~</span>
    <el-date-picker style=" margin-top: 15px;"
      v-model="value1"
      type="datetime"
      :placeholder="$t('cash_report.Select_date_and_time')">
    </el-date-picker>

    <el-button class="background_color_button" style=" margin-top: 15px;" @click="onSubmit">{{ $t('cash_report.narrow_down') }}</el-button>
</el-form-item>
</el-form>
</el-card>
<br/>
<el-form v-if="device !== 'mobile'" ref="form" :model="form" label-width="120px" label-position="left" style=" float: right; display: flex;">
    <el-form-item :label="$t('cash_report.displayed_results')">
    <el-select v-model="value" :placeholder="$t('cash_report.select')" label="hello">
    <el-option-group
      v-for="group in options"
      :key="group.label"
      :label="group.label">
      <el-option
        v-for="item in group.options"
        :key="item.value"
        :label="item.label"
        :value="item.value">
      </el-option>
    </el-option-group>
  </el-select>

  <el-select v-model="value" :placeholder="$t('cash_report.export')">
    <el-option-group
      v-for="group in options"
      :key="group.label"
      :label="group.label">
      <el-option
        v-for="item in group.options"
        :key="item.value"
        :label="item.label"
        :value="item.value">
      </el-option>
    </el-option-group>
  </el-select>
</el-form-item>
</el-form>

<el-form v-if="device == 'mobile'" ref="form" :model="form" label-width="120px" label-position="top">
    <el-form-item :label="$t('cash_report.displayed_results')">
    <el-select style=" width: 100%;" v-model="value" :placeholder="$t('cash_report.select')" label="hello">
    <el-option-group
      v-for="group in options"
      :key="group.label"
      :label="group.label">
      <el-option
        v-for="item in group.options"
        :key="item.value"
        :label="item.label"
        :value="item.value">
      </el-option>
    </el-option-group>
  </el-select>

  <el-select style=" width: 100%; margin-top: 15px;" v-model="value" :placeholder="$t('cash_report.export')">
    <el-option-group
      v-for="group in options"
      :key="group.label"
      :label="group.label">
      <el-option
        v-for="item in group.options"
        :key="item.value"
        :label="item.label"
        :value="item.value">
      </el-option>
    </el-option-group>
  </el-select>
</el-form-item>

</el-form>

<template>
  <el-table
    :data="tableData"
    height="250"
    style="width: 100%">
    <el-table-column
      prop="date"
      :label="$t('cash_report.settlement_data')"
      min-width="150">
    </el-table-column>
    <el-table-column
      prop="name"
      :label="$t('cash_report.account_name')"
      min-width="150"
      >
    </el-table-column>
    <el-table-column
      prop="address"
      :label="$t('cash_report.transaction_classification')"
      min-width="200">
    </el-table-column>
    <el-table-column
      prop="address"
      :label="$t('cash_report.account')"
      min-width="100">
    </el-table-column>
    <el-table-column
      prop="address"
      :label="$t('cash_report.description_details_of_transaction')"
      min-width="250">
    </el-table-column>
    <el-table-column
      prop="address"
      :label="$t('cash_report.deposit_withdrawal_amount')"
      min-width="230">
    </el-table-column>
    <el-table-column
      prop="address"
      :label="$t('cash_report.registered_balance')"
      min-width="150">
    </el-table-column>
  </el-table>
</template>

    <!-- <form ref="form">
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <div style="display: flex;flex-flow: row;justify-content: flex-end;width: 100%;">
            <div>
              <span style="margin-left: 10px;color:#909399;font-weight: bold;">{{ $t('Account_transfer.transfer_date') }}</span>
            </div>
            <el-form ref="ruleForm" :model="form" :rules="rules" label-width="120px" class="demo-ruleForm">
              <el-form-item prop="current_date">
                <el-date-picker
                  v-model="form.current_date"
                  type="date"
                  value-format="yyyy-MM-dd"
                  :placeholder="$t('accJournalEntry.date')"
                  style="float: right"
                />
              </el-form-item>
            </el-form>

          </div>
        </div>
        <template>
          <el-table
            v-loading="listLoading"
            :key="tableKey"
            :data="list"
            border
            fit
            highlight-current-row
            style="width: 100%"
            @row-click="syncRow">

            <el-table-column :label="$t('Account_transfer.Source_account')" min-width="150px">
              <template slot-scope="scope" v-if=" Object.keys(accounts).length > 0">

                <el-select v-model="scope.row.account" filterable :placeholder="$t('Account_transfer.Source_account')" min-width="40%"  clearable @change="ChangeDescription(scope.row)">
                  <RecursiveNominalRecord v-for="(node, index) in accounts" :key="index" :node="node" min-width="40%"/>
                </el-select>
              </template>
            </el-table-column>

            <el-table-column :label="$t('Account_transfer.transfer_destination_account')" min-width="220px">
              <template slot-scope="scope" v-if=" Object.keys(accounts).length > 0">
                <el-select v-model="scope.row.transfer_account" filterable :placeholder="$t('Account_transfer.transfer_destination_account')" min-width="40%"  clearable @change="ChangeDescription(scope.row)">
                  <RecursiveNominalRecord v-for="(node, index) in accounts" :key="index" :node="node" min-width="40%"/>
                </el-select>
              </template>
            </el-table-column>

            <el-table-column :label="$t('Account_transfer.remarks')" min-width="150px">
              <template slot-scope="scope">
                <el-input v-model="scope.row.product_id" name="product_id[]" hidden type="hidden" placeholder="product_id" style="display: none;"/>
                <el-input :v-model="$t(scope.row.description)" name="description[]" :placeholder="$t('Account_transfer.remarks')" class="remove-dot"/>
              </template>
            </el-table-column>
            <el-table-column :label="$t('Account_transfer.Amount_of_money')" min-width="150px">
              <template slot-scope="scope">
                <el-input v-model="scope.row.Debit" :placeholder="$t('Account_transfer.Amount_of_money')" class="remove-dot" @blur="filedEmpty(scope.row)" @input="calculateDebitTotal(scope.row)" />
              </template>
            </el-table-column>
            <el-table-column :label="$t('Account_transfer.commission')" min-width="100px">
              <template slot-scope="scope">
    
                <el-input v-model="scope.row.Credit" :placeholder="$t('Account_transfer.commission')" class="remove-dot" @blur="filedEmpty(scope.row)" @input="calculateCreditTotal(scope.row)" />
              </template>
            </el-table-column>

          </el-table>
          <el-button style="float: left;margin-top: 15px; margin-bottom: 15px; background-color: #73a5ff; color: white;">{{ $t('Account_transfer.transfer') }}</el-button>

        </template>
      </el-card>

      <div style="width: 100%; position: absolute; bottom: 10px;">
      <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 100%; "
      @sort-change="sortChange">

      <el-table-column :label="$t('Account_transfer.transfer_date')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.created_at }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Account_transfer.Source_account')" min-width="150px">
        <template slot-scope="scope">
          <span v-for="tLine in scope.row.line" :key="tLine.id">{{ tLine.Description.length > 120 ? tLine.Description.substring(0, 120) + '...' : tLine.Description }} , </span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Account_transfer.transfer_destination_account')" min-width="220px">
        <template slot-scope="scope">
          <span>{{ scope.row.NetAmount }}</span>
        </template>
      </el-table-column>

      <el-table-column :label="$t('Account_transfer.remarks')" min-width="130px">
        <template slot-scope="scope">
          <span>{{ scope.row.NetAmount }}</span>
        </template>
      </el-table-column>

      <el-table-column :label="$t('Account_transfer.Amount_of_money')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.NetAmount }}</span>
        </template>
      </el-table-column>

      <el-table-column :label="$t('Account_transfer.Payment_fee_etc')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.NetAmount }}</span>
        </template>
      </el-table-column>

      <el-table-column :label="$t('Account_transfer.Interest_received_etc')" min-width="170px">
        <template slot-scope="scope">
          <span>{{ scope.row.NetAmount }}</span>
        </template>
      </el-table-column>
   
    </el-table>
  </div>

    </form> -->
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import RecursiveNominalRecord from '@/views/components/RecursiveNominalRecord.vue'
import { getNominalAccounts, createJournalEntry, getDataNominalRecord } from '@/api/accounting'
import waves from '@/directive/waves' 
import Pagination from '@/components/Pagination' 
import moment from 'moment'

export default {
  name: 'Employee',
  components: { Pagination, RecursiveNominalRecord },
  directives: { waves },
  data() {
    return {

      tableData: [
        // {
        //   date: '2016-05-03',
        //   name: 'Tom',
        //   address: 'No. 189, Grove St, Los Angeles'
        // }, {
        //   date: '2016-05-02',
        //   name: 'Tom',
        //   address: 'No. 189, Grove St, Los Angeles'
        // }, {
        //   date: '2016-05-04',
        //   name: 'Tom',
        //   address: 'No. 189, Grove St, Los Angeles'
        // }, {
        //   date: '2016-05-01',
        //   name: 'Tom',
        //   address: 'No. 189, Grove St, Los Angeles'
        // }, {
        //   date: '2016-05-08',
        //   name: 'Tom',
        //   address: 'No. 189, Grove St, Los Angeles'
        // }, {
        //   date: '2016-05-06',
        //   name: 'Tom',
        //   address: 'No. 189, Grove St, Los Angeles'
        // }, {
        //   date: '2016-05-07',
        //   name: 'Tom',
        //   address: 'No. 189, Grove St, Los Angeles'
        // }
      ],

      account_name: [{
          label: 'account name',
          account_name: [{
            value: 'all cash',
            label: 'all cash'
          }, {
            value: 'Mitsubishi UFJ (API)',
            label: 'Mitsubishi UFJ (API)'
          },
          {
            value: 'Uucho (API)',
            label: 'Uucho (API)'
          },
          {
            value: 'freee MasterCard wide',
            label: 'freee MasterCard wide'
          },
          {
            value: 'Cedyna (one plus)',
            label: 'Cedyna (one plus)'
          },
          {
            value: 'freee eVISA Card',
            label: 'freee eVISA Card'
          },
          {
            value: 'cash',
            label: 'cash'
          },
          {
            value: 'Petty cash',
            label: 'Petty cash'
          },
          
        ]
        }],
        value_account_name: '',

      currentRow: null,
      tableKey: 0,
      selectType: 'percentage',
      taxType: 'tax',
      customer_id: '',
      customerEmail: '',
      customerAddress: '',
      selectedCustomer: '',
      discount: '',
      subtotal: 0,
      totalDebit: 0,
      totalCredit: 0,
      grandtotal: '',
      customer: [{
        customer_id: '',
        email: '',
        address: ''
      }],
      rules: {
        current_date: { required: true, message: 'Date is required', trigger: 'blur' }
      },
      customers: null,
      description: [],
      product_id: [],
      list: [{
        Debit: 0,
        Credit: 0,
        description: 'accJournalEntry.tblCol6'
      }],
      accounts: [],
      allAccount: [],
      form: {
        current_date: moment().format('YYYY-MM-DD')
      },

      total: 0,
      listLoading: true,
      temp: {
        startDate: '',
        price: '00'
      },
      dialogFormVisible: false,
      test: '00',
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        create: 'Create'
      }
    }
  },
  
  computed: {
    ...mapGetters([
      'device'
    ])
  },
  created() {
    this.getAccounts()
    this.getDataNominalRecord()
  },
  methods: {
    syncRow() {
      // this.currentRow = null
      // this.calculateLineTotal(this.currentRow)
    },
    getDataNominalRecord() {
      this.listLoading = true
      getDataNominalRecord().then(response => {
        if (response.status === 200) {
          this.accounts = Array.isArray( response.data.data ) ? response.data.data : []
        }
        // this.chartOfAccount = response.data.data
        // console.log(this.chartOfAccount)
        this.listLoading = false
      })
    },
    filedEmpty(row) {
      if (row.Debit === '') {
        row.Debit = 0
      }
      if (row.Credit === '') {
        row.Credit = 0
      }
      this.calculateCreditTotal()
      this.calculateDebitTotal()
    },
    addRow() {
      this.list.push({
        Debit: 0,
        Credit: 0,
        description: 'Empty'
      })
      // this.calculateTotal()
    },
    ChangeDescription(row) {
      // console.log('test llllllll', row.account)
      const result = this.allAccount.find(({ id }) => id === row.account)
      // console.log('nominal account', result)
      row.description = result.Description
      // this.allAccount.map(function(acc) {
      //   console.log('nominal account', acc.NomAccount)
      //   if (acc.NomAccount === row.account) {
      //     row.description = acc.Caption
      //   }
      // })
      // console.log('row.description', row.description)
    },
    deleteRow(row) {
      console.log('this.list.indexOf(row) ' + this.list.indexOf(row))
      if (this.list.indexOf(row) > 0) {
        this.list.splice(this.list.indexOf(row), 1)
      }
      this.calculateCreditTotal()
      this.calculateDebitTotal()
    },
    calculateCreditTotal(row) {
      let sum = 0
      this.list.forEach(function(item) {
        if (isNaN(item.Credit)) {
          item.Credit = 0
        }
        sum += parseFloat(item.Credit)
      })
      this.totalCredit = sum
    },
    calculateDebitTotal(row) {
      let sum = 0
      this.list.forEach(function(item) {
        if (isNaN(item.Debit)) {
          item.Debit = 0
        }
        sum += parseFloat(item.Debit)
      })
      this.totalDebit = sum
    },
    getAccounts() {
      this.loading = false
      getNominalAccounts().then(response => {
        this.allAccount = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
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
      this.$refs['ruleForm'].validate((valid) => {
        if (valid) {
          // !list[0].account
          if (!this.list[0].account) {
            this.$notify.error({
              title: 'Error',
              message: 'Please Select An Account'
            })
            return
          }
          if (!this.list[0].description) {
            this.$notify.error({
              title: 'Error',
              message: 'Please Enter Description'
            })
            return
          }
          if (this.list[0].Debit == null || this.list[0].Credit == null) {
            this.$notify.error({
              title: 'Error',
              message: 'Please Enter Debit Or Credit Amount'
            })
            return
          }
          // if (!this.list[0].Debit) {
          //   console.log(this.list[0].Debit)
          //   this.$notify.error({
          //     title: 'Error',
          //     message: 'Please Enter Debit Amount'
          //   })
          //   return
          // }
          // if (!this.list[0].Credit) {
          //   console.log(this.list[0].Credit)
          //   this.$notify.error({
          //     title: 'Error',
          //     message: 'Please Enter Credit Amount'
          //   })
          //   return
          // }
          const response = {
            list: this.list,
            current_date: this.form.current_date,
            NetAmount: this.totalCredit
          }
          console.log('this.list.NetAmount', this.list.NetAmount)
          createJournalEntry(response).then(() => {
            this.$notify({
              title: 'Success',
              message: 'Successfully Journal Created ',
              type: 'success',
              duration: 2000
            })

            this.$router.push({ path: this.redirect || 'JournalList' })
            // window.location.reload()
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
          const tempData = Object.assign({}, this.temp)
          var data1 = '{"value":{"WarehouseId":1,"WarehouseName":"Default","Description":"aaa","BranchId":1},"action":"update","keyColumn":"WarehouseId","key":1,"table":null,"antiForgery":"","params":{}}'
          var data = '{"value":{"BillTypeId":' + tempData.BillTypeId + ',"BillTypeName":"' + tempData.BillTypeName + '","Description":"' + tempData.Description + '"},"action":"update","keyColumn":"BillTypeId","key":' + tempData.BillTypeId + ',"table":null,"antiForgery":"","params":{}}'
          console.log(data1)
          console.log(data)
          // updateBillType(data).then(() => {
          //   for (const v of this.list) {
          //     if (v.BillTypeId === this.temp.BillTypeId) {
          //       const index = this.list.indexOf(v)
          //       this.list.splice(index, 1, this.temp)
          //       break
          //     }
          //   }
          //   this.dialogFormVisible = false
          //   this.$notify({
          //     title: '成功',
          //     message: '更新成功',
          //     type: 'success',
          //     duration: 2000
          //   })
          // })
        }
      })
    },
    handleDelete(row) {
      this.$notify({
        title: 'success',
        message: 'Deleted',
        type: 'success',
        duration: 2000
      })
      const index = this.list.indexOf(row)
      this.list.splice(index, 1)
    }
  }
}
</script>
<style >
  .cell {
    display: inline-flex;
  }
  .el-input,.el-select{
    margin-right: 10px;
  }
  tbody.has-gutter {
    display: none;
  }
  .remove-dot{
    width: auto!important;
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
