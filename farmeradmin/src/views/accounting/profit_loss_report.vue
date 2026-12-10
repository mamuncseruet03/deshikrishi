<template>
  <div class="app-container">
    <h1 class="contents-header__title">{{ $t('Profit_and_loss_report.title') }}</h1>
    

    <el-card class="box-card" title="Search condition" style="background-color: #f7f5f5;">
      <span>{{ $t('Profit_and_loss_report.Search_condition') }}</span>
    <el-form v-if="device !== 'mobile'" ref="form" :model="form" label-width="120px" label-position="top" style=" display: flex;">
    <el-form-item :label="$t('Profit_and_loss_report.final_year')">
    <el-select v-model="value_year" :placeholder="$t('Profit_and_loss_report.select')" label="hello">
    <el-option-group
      v-for="group in final_year"
      :key="group.label"
      :label="group.label">
      <el-option
        v-for="item in group.final_year"
        :key="item.value"
        :label="item.label"
        :value="item.value">
      </el-option>
    </el-option-group>
  </el-select>
</el-form-item>

<el-form-item :label="$t('Profit_and_loss_report.last_month')">
    <el-select v-model="value_month" :placeholder="$t('Profit_and_loss_report.select')" label="hello">
    <el-option-group
      v-for="group in final_month"
      :key="group.label"
      :label="group.label">
      <el-option
        v-for="item in group.final_month"
        :key="item.value"
        :label="item.label"
        :value="item.value">
      </el-option>
    </el-option-group>
  </el-select>
</el-form-item>

<el-form-item :label="$t('Profit_and_loss_report.number_of_months')">
    <el-select v-model="value_numberofmonths" :placeholder="$t('Profit_and_loss_report.select')" label="hello">
    <el-option-group
      v-for="group in number_of_months"
      :key="group.label"
      :label="group.label">
      <el-option
        v-for="item in group.number_of_months"
        :key="item.value"
        :label="item.label"
        :value="item.value">
      </el-option>
    </el-option-group>
  </el-select>
</el-form-item>

<el-form-item :label="$t('Profit_and_loss_report.item')">
  <el-input placeholder="" v-model="input"></el-input>
</el-form-item>

<el-form-item style=" padding-left: 10px;" :label="$t('Profit_and_loss_report.department')">
  <el-input placeholder="" v-model="input"></el-input>
</el-form-item>

<el-form-item style=" padding-left: 10px;" :label="$t('Profit_and_loss_report.memo_tag')">
  <el-input placeholder="" v-model="input"></el-input>
</el-form-item>

<el-form-item style=" padding-left: 10px;" label=".">
  <el-button class="background_color_button">{{ $t('Profit_and_loss_report.narrow_down') }}</el-button>
</el-form-item>

</el-form>

<el-form v-if="device == 'mobile'" ref="form" :model="form" label-width="120px" label-position="top">
  <el-form-item :label="$t('Profit_and_loss_report.final_year')">
    <el-select v-model="value_year" :placeholder="$t('Profit_and_loss_report.select')" label="hello">
    <el-option-group
      v-for="group in final_year"
      :key="group.label"
      :label="group.label">
      <el-option
        v-for="item in group.final_year"
        :key="item.value"
        :label="item.label"
        :value="item.value">
      </el-option>
    </el-option-group>
  </el-select>
</el-form-item>

<el-form-item :label="$t('Profit_and_loss_report.last_month')">
    <el-select v-model="value_month" :placeholder="$t('Profit_and_loss_report.select')" label="hello">
    <el-option-group
      v-for="group in final_month"
      :key="group.label"
      :label="group.label">
      <el-option
        v-for="item in group.final_month"
        :key="item.value"
        :label="item.label"
        :value="item.value">
      </el-option>
    </el-option-group>
  </el-select>
</el-form-item>

<el-form-item :label="$t('Profit_and_loss_report.number_of_months')">
    <el-select v-model="value_numberofmonths" :placeholder="$t('Profit_and_loss_report.select')" label="hello">
    <el-option-group
      v-for="group in number_of_months"
      :key="group.label"
      :label="group.label">
      <el-option
        v-for="item in group.number_of_months"
        :key="item.value"
        :label="item.label"
        :value="item.value">
      </el-option>
    </el-option-group>
  </el-select>
</el-form-item>

<el-form-item :label="$t('Profit_and_loss_report.item')">
  <el-input placeholder="" v-model="input"></el-input>
</el-form-item>

<el-form-item style=" padding-left: 10px;" :label="$t('Profit_and_loss_report.department')">
  <el-input placeholder="" v-model="input"></el-input>
</el-form-item>

<el-form-item style=" padding-left: 10px;" :label="$t('Profit_and_loss_report.memo_tag')">
  <el-input placeholder="" v-model="input"></el-input>
</el-form-item>

<el-form-item style=" padding-left: 10px;" label=".">
  <el-button class="background_color_button">{{ $t('Profit_and_loss_report.narrow_down') }}</el-button>
</el-form-item>

</el-form>
</el-card>
<br/>
<el-form ref="form" :model="form" label-width="" label-position="left" style=" float: right; display: flex;">
    <el-form-item>
  <el-select v-model="value" :placeholder="$t('Profit_and_loss_report.export')">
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
<br/>


<template>
  <el-tabs v-model="activeName" @tab-click="handleClick">
    <el-tab-pane :label="$t('Profit_and_loss_report.by_business_partner')" name="first">
      <p>{{ $t('Profit_and_loss_report.by_business_partner') }}</p>

      <template>
  <el-table
    ref="multipleTable"
    :data="tableData2"
    style="width: 100%"
    @selection-change="handleSelectionChange">
    <el-table-column
      type="selection"
      width="55">
    </el-table-column>
    <el-table-column
      :label="$t('Profit_and_loss_report.suppliers')"
      width="130">
      <template slot-scope="scope">{{ scope.row.suppliers }}</template>
    </el-table-column>
    <el-table-column
      property="_02"
      label="2023-02"
      width="120">
    </el-table-column>
    <el-table-column
      property="_03"
      label="2023-03"
      show-overflow-tooltip>
    </el-table-column>
    <el-table-column
      property="_04"
      label="2023-04"
      show-overflow-tooltip>
    </el-table-column>
    <el-table-column
      property="_05"
      label="2023-05"
      show-overflow-tooltip>
    </el-table-column>

    <el-table-column
      property="_06"
      label="2023-06"
      show-overflow-tooltip>
    </el-table-column>
    <el-table-column
      property="_07"
      label="2023-07"
      show-overflow-tooltip>
    </el-table-column>

    <el-table-column
      property="_total"
      :label="$t('Profit_and_loss_report.total')"
      show-overflow-tooltip>
    </el-table-column>

  </el-table>
  <!-- <div style="margin-top: 20px">
    <el-button @click="toggleSelection([tableData[1], tableData[2]])">Toggle selection status of second and third rows</el-button>
    <el-button @click="toggleSelection()">Clear selection</el-button>
  </div> -->
</template>

    </el-tab-pane>
    <el-tab-pane :label="$t('Profit_and_loss_report.by_item')" name="second">
      <p>{{ $t('Profit_and_loss_report.by_item') }}</p>

      <template>
  <el-table
    ref="multipleTable"
    :data="tableData2"
    style="width: 100%"
    @selection-change="handleSelectionChange">
    <el-table-column
      type="selection"
      width="55">
    </el-table-column>
    <el-table-column
      :label="$t('Profit_and_loss_report.suppliers')"
      width="130">
      <template slot-scope="scope">{{ scope.row.suppliers }}</template>
    </el-table-column>
    <el-table-column
      property="_02"
      label="2023-02"
      width="120">
    </el-table-column>
    <el-table-column
      property="_03"
      label="2023-03"
      show-overflow-tooltip>
    </el-table-column>
    <el-table-column
      property="_04"
      label="2023-04"
      show-overflow-tooltip>
    </el-table-column>
    <el-table-column
      property="_05"
      label="2023-05"
      show-overflow-tooltip>
    </el-table-column>

    <el-table-column
      property="_06"
      label="2023-06"
      show-overflow-tooltip>
    </el-table-column>
    <el-table-column
      property="_07"
      label="2023-07"
      show-overflow-tooltip>
    </el-table-column>

    <el-table-column
      property="_total"
      :label="$t('Profit_and_loss_report.total')"
      show-overflow-tooltip>
    </el-table-column>

  </el-table>
</template>
    </el-tab-pane>
    <el-tab-pane :label="$t('Profit_and_loss_report.by_account')" name="third">
      <p>{{$t('Profit_and_loss_report.by_account')}}</p>

      <p></p>

      <template>
  <el-table
    ref="multipleTable"
    :data="tableData2"
    style="width: 100%"
    @selection-change="handleSelectionChange">
    <el-table-column
      type="selection"
      width="55">
    </el-table-column>
    <el-table-column
      :label="$t('Profit_and_loss_report.suppliers')"
      width="130">
      <template slot-scope="scope">{{ scope.row.suppliers }}</template>
    </el-table-column>
    <el-table-column
      property="_02"
      label="2023-02"
      width="120">
    </el-table-column>
    <el-table-column
      property="_03"
      label="2023-03"
      show-overflow-tooltip>
    </el-table-column>
    <el-table-column
      property="_04"
      label="2023-04"
      show-overflow-tooltip>
    </el-table-column>
    <el-table-column
      property="_05"
      label="2023-05"
      show-overflow-tooltip>
    </el-table-column>

    <el-table-column
      property="_06"
      label="2023-06"
      show-overflow-tooltip>
    </el-table-column>
    <el-table-column
      property="_07"
      label="2023-07"
      show-overflow-tooltip>
    </el-table-column>

    <el-table-column
      property="_total"
      :label="$t('Profit_and_loss_report.total')"
      show-overflow-tooltip>
    </el-table-column>

  </el-table>
</template>
    </el-tab-pane>
    <!-- <el-tab-pane label="Task" name="fourth">Task</el-tab-pane> -->
  </el-tabs>
</template>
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

      activeName: 'first',
      tableData2: [{
          suppliers: 'Suppliers Name',
          _02: '0',
          _03: '0',
          _04:'110',
          _05: '11,000',
          _06: '0',
          _07: '0',
          _total: '11,110'
        }, {
          suppliers: 'Unselected',
          _02: '0',
          _03: '0',
          _04:'0',
          _05: '0',
          _06: '0',
          _07: '-Ten',
          _total: '-Ten'
        }, {
          suppliers: 'total',
          _02: '0',
          _03: '0',
          _04:'110',
          _05: '11,000',
          _06: '0',
          _07: '-Ten',
          _total: '11,110'
        }],
        multipleSelection: [],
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

      final_year: [{
          label: 'final year',
          final_year: [{
            value: '2021',
            label: '2021'
          }, {
            value: '2022',
            label: '2022'
          },
          {
            value: '2023',
            label: '2023'
          },
          {
            value: '2024',
            label: '2024'
          }
        ]
        }],
        value_year: '',

        final_month: [{
          label: 'final year',
          final_month: [{
            value: '1',
            label: '1'
          }, {
            value: '2',
            label: '2'
          },
          {
            value: '3',
            label: '3'
          },
          {
            value: 'Four',
            label: 'Four'
          },
          {
            value: 'Five',
            label: 'Five'
          },
          {
            value: '6',
            label: '6'
          },
          {
            value: '7',
            label: '7'
          },
          {
            value: '8',
            label: '8'
          },
          {
            value: '9',
            label: '9'
          },
          {
            value: 'Ten',
            label: 'Ten'
          },
          {
            value: '11',
            label: '11'
          },
          {
            value: '12',
            label: '12'
          }
        ]
        }],
        value_month: '',

        number_of_months: [{
          label: 'final year',
          number_of_months: [{
            value: '1 month',
            label: '1 month'
          }, {
            value: '2 months',
            label: '2 months'
          },
          {
            value: '3 months',
            label: '3 months'
          },
          {
            value: '4 months',
            label: '4 months'
          },
          {
            value: '5 months',
            label: '5 months'
          },
          {
            value: '6 months',
            label: '6 months'
          },
          {
            value: '7 months',
            label: '7 months'
          },
          {
            value: '8 months',
            label: '8 months'
          },
          {
            value: '9 months',
            label: '9 months'
          },
          {
            value: '10 months',
            label: '10 months'
          },
          {
            value: '11 months',
            label: '11 months'
          },
          {
            value: '12 months',
            label: '12 months'
          }
        ]
        }],
        value_numberofmonths: '',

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

    toggleSelection(rows) {
        if (rows) {
          rows.forEach(row => {
            this.$refs.multipleTable.toggleRowSelection(row);
          });
        } else {
          this.$refs.multipleTable.clearSelection();
        }
      },
      handleSelectionChange(val) {
        this.multipleSelection = val;
      },
    

    handleClick(tab, event) {
        console.log(tab, event);
      },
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
