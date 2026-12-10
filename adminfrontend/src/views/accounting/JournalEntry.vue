<template>
  <div class="app-container">
    <h1 class="contents-header__title">{{ $t('accJournalEntry.title') }}</h1>
    <p class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('accJournalEntry.tag') }}</p>
    <form ref="form">
<!--      {{list}}-->
      <!--{{currentRow}}-->
<!--      {{ allAccount }}-->
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <div style="display: flex;flex-flow: row;justify-content: flex-end;width: 100%;">
            <!-- <div>
              <span style="margin-left: 10px;color:#909399;font-weight: bold;">Date</span>
            </div> -->
            <el-form ref="ruleForm" :model="form" :rules="rules" label-width="120px" class="demo-ruleForm">
              <el-form-item :label="$t('accJournalEntry.date')" prop="current_date">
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

            <el-table-column :label="$t('accJournalEntry.tblCol1')" min-width="150px">
              <template slot-scope="scope" v-if=" Object.keys(accounts).length > 0">
<!--                <el-select v-model="scope.row.account" filterable name="products[]" placeholder="Select Account" style="width: 100%;" @change="ChangeDescription(scope.row)">-->
<!--                  <el-option-->
<!--                    v-for="item in accounts"-->
<!--                    :key="item.id"-->
<!--                    :label="item.Caption"-->
<!--                    :value="item.NomAccount"/>-->
<!--                </el-select>-->
                <el-select v-model="scope.row.account" filterable :placeholder="$t('accJournalEntry.tblCol2')" min-width="40%"  clearable @change="ChangeDescription(scope.row)">
                  <RecursiveNominalRecord v-for="(node, index) in accounts" :key="index" :node="node" min-width="40%"/>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column :label="$t('accJournalEntry.tblCol3')" min-width="150px">
              <template slot-scope="scope">
                <el-input v-model="scope.row.product_id" name="product_id[]" hidden type="hidden" placeholder="product_id" style="display: none;"/>
                <el-input :v-model="$t(scope.row.description)" name="description[]" :placeholder="$t('accJournalEntry.tblCol3')" class="remove-dot"/>
              </template>
            </el-table-column>
            <el-table-column :label="$t('accJournalEntry.tblCol4')" min-width="100px">
              <template slot-scope="scope">
                <el-input v-model="scope.row.Debit" placeholder="Debit" class="remove-dot" @blur="filedEmpty(scope.row)" @input="calculateDebitTotal(scope.row)" />
              </template>
            </el-table-column>
            <el-table-column :label="$t('accJournalEntry.tblCol5')" min-width="100px">
              <template slot-scope="scope">
                <!--{{temp.price}}-->
                <el-input v-model="scope.row.Credit" placeholder="Credit" class="remove-dot" @blur="filedEmpty(scope.row)" @input="calculateCreditTotal(scope.row)" />
              </template>
            </el-table-column>
            <el-table-column :label="$t('table.actions')" min-width="150px">
              <template slot-scope="scope">
                <el-button type="danger" @click="deleteRow(scope.row)">{{ $t('table.delete') }}</el-button>
                <el-button class="background_color_button" @click="addRow">{{ $t('table.add') }}</el-button>
              </template>
            </el-table-column>

          </el-table>
          <!--<el-button v-if="totalCredit==totalDebit" type="info" style="float: right;margin-top: 15px;" @click="createData">Save</el-button>-->
        </template>
      </el-card>

      <!--{{subtotal}}-->
      <!--{{test}}-->
      <!--{{ totalDebit }}-->
      <!--{{ totalCredit }}-->

      <el-row v-if="device !== 'mobile'" :gutter="20" style="margin-top: 20px;">
        <el-col :span="10" :offset="14">
          <div class="grid-content bg-purple">
            <el-form ref="ruleForm2" status-icon label-width="120px" class="demo-ruleForm">
              <el-form-item :label="$t('accJournalEntry.tblCol4')">
                <el-input v-model="totalDebit" disabled/>
              </el-form-item>
              <!--{{selectType}}-->
              <el-form-item :label="$t('accJournalEntry.tblCol5')">
                <el-input v-model="totalCredit" disabled/>
              </el-form-item>
              <el-form-item>
                <el-button :disabled="totalCredit!=totalDebit" class="background_color_button" @click="createData">{{ $t('table.submit') }}</el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-col>
      </el-row>

      <el-row v-if="device == 'mobile'" style="margin-top: 20px;">
        <el-col >
          <div class="grid-content bg-purple">
            <el-form ref="ruleForm2" status-icon label-width="120px" class="demo-ruleForm">
              <el-form-item :label="$t('accJournalEntry.tblCol4')">
                <el-input v-model="totalDebit" disabled/>
              </el-form-item>
              <!--{{selectType}}-->
              <el-form-item :label="$t('accJournalEntry.tblCol5')">
                <el-input v-model="totalCredit" disabled/>
              </el-form-item>
              <el-form-item>
                <el-button :disabled="totalCredit!=totalDebit" class="background_color_button" @click="createData">{{ $t('table.submit') }}</el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-col>
      </el-row>

    </form>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import RecursiveNominalRecord from '@/views/components/RecursiveNominalRecord.vue'
import { getNominalAccounts, createJournalEntry, getDataNominalRecord } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import moment from 'moment'

export default {
  name: 'Employee',
  components: { Pagination, RecursiveNominalRecord },
  directives: { waves },
  data() {
    return {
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
