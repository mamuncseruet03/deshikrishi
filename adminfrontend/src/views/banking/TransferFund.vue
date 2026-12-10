<template>
  <div class="app-container bank-accounts">
    <el-card class="box-card">
<!--      {{ ruleForm }}-->
      <div class="clearfix">
        <div style="display: flex;flex-flow: row;justify-content: center;width: 100%;">
          <h3>Transfer between accounts</h3>
        </div>
      </div>
      <div class="mt-4 mb-2">
        <el-form ref="ruleForm" :model="ruleForm" :rules="rules" label-width="170px">
          <el-row>
            <el-col :span="12">
              <el-form-item label="Transfer From" prop="FromNomAccount">
                <el-select v-model="ruleForm.FromNomAccount" filterable placeholder="Select a bank account">
                  <el-option
                    v-for="item in tableData"
                    :key="item.id"
                    :label="`${item.BankName} - ${item.AccountNumber}`"
                    :value="item.NomAccount">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="Transfer To" prop="ToNomAccount">
                <el-select v-model="ruleForm.ToNomAccount" filterable placeholder="Select a bank account">
                  <el-option
                    v-for="item in tableData"
                    :key="item.id"
                    :label="`${item.BankName} - ${item.AccountNumber}`"
                    :value="item.NomAccount">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="Date" prop="current_date">
                <el-date-picker
                  v-model="ruleForm.current_date"
                  type="date"
                  aria-required="true"
                  value-format="yyyy-MM-dd"
                  placeholder="Pick a date"
                  style="width: 100%;"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="Ref no" prop="referenceNumber">
                <el-input v-model="ruleForm.referenceNumber"></el-input>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="12">
              <el-form-item label="Amount" prop="amount">
                <el-input v-model="ruleForm.amount"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="Your Ref No" prop="YourReference">
                <el-input placeholder="Enter Sample Ref No" v-model.number="ruleForm.YourReference" size="small"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="Note" prop="note">
                <el-input
                  v-model="ruleForm.note"
                  :rows="4"
                  type="textarea"/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24" style="text-align: right">
              <el-form-item>
                <el-button type="primary" @click="submitForm('ruleForm')">Transfer</el-button>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
    </el-card>
  </div>
</template>

<script>
import { getNominalRecordByType, transactionHeadLineForTransferFund } from '../../api/accounting'
import banking from '../../api/banking';

var moment = require('moment')
export default {
  name: 'BankAccounts',
  components: {

  },
  data() {
    return {
      addBank: false,
      listLoading: false, //unused_now
      disableSubmitBtn: false,
      chartOfAccount: {},

      accountTypesArray: [],
      bankTypesArray: [],

      ruleForm: {
        BankName: '',
        current_date: moment().format('YYYY-MM-DD'),
        referenceNumber: 'REF-' + new Date().getTime(),
        YourReference: '',
        bank_type_id: '',
        FromNomAccount: '',
        ToNomAccount: '',
        note: '',
        bank_account_type_id: ''
      },
      rules: {
        current_date: [
          {required: true, message: 'Please select date', trigger: 'change'}
        ],
        FromNomAccount: [
          {required: true, message: 'Please select account', trigger: 'change'}
        ],
        amount: [
          {required: true, message: 'Please enter amount', trigger: 'blur'}
        ],
        YourReference: [
          {required: true, message: 'Please enter a sample reference number of your own.', trigger: 'blur'},
          {type: 'number', message: "Please enter only numbers"}
        ],
        ToNomAccount: [
          {required: true, message: 'Please select account', trigger: 'change'},
        ],
        bank_account_type_id: [
          {required: true, message: 'Please select bank account type', trigger: 'change'},
        ]
      },

      tableData: [
        {
          BankName: '2016-05-03',
          BankAccountName: 'Tom',
          AccountNumber: 'No. 189, Grove St, Los Angeles',
          bank_type_id: 'aaaaaaaaa',
          NomAccount: 'bbbbbbbbb',
          bank_account_type_id: 2222222
        },
        {
          BankName: '2016-05-03',
          BankAccountName: 'Tom',
          AccountNumber: 'No. 189, Grove St, Los Angeles',
          bank_type_id: 'aaaaaaaaa',
          NomAccount: 'bbbbbbbbb',
          bank_account_type_id: 2222222
        }
      ]
    }
  },
  created() {
    this.getNominalRecordByType()
    this.getBankTypes()
    this.getAccountTypes()
    this.getAllBankAccounts()
  },
  methods: {

    getBankTypes() {
      banking.BankTypes().then(response => {
        if (response.status === 200) {
          if (response.data.code === 200) {
            this.bankTypesArray = response.data.data['bank-types']
          }
        }
      })
    },

    getAccountTypes() {
      banking.AccountTypes().then(response => {
        if (response.status === 200) {
          if (response.data.code === 200) {
            this.accountTypesArray = response.data.data['account-types']
          }
        }
      })
    },

    getAllBankAccounts() {
      banking.BankAccounts().then(response => {
        if (response.status === 200) {
          if (response.data.code === 200) {
            this.tableData = response.data.data['bank-accounts']
          }
        }
      })
    },

    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          console.log('valid ====== ', valid);
          if (this.ruleForm.FromNomAccount === this.ruleForm.ToNomAccount) {
            this.$message({
              type: 'warning',
              message: 'From Account and To Account can not be same'
            });
            return false
          }
          const ledgerPayload = {
            NetAmount: this.ruleForm.amount,
            current_date: this.ruleForm.current_date,
            LineReference: this.ruleForm.referenceNumber,
            YourReference: this.ruleForm.YourReference,
            description: this.ruleForm.note,
            to_account: this.ruleForm.ToNomAccount,
            from_account: this.ruleForm.FromNomAccount
          }
          const payload = {
            NetAmount: this.ruleForm.amount,
            current_date: this.ruleForm.current_date,
            list: [
              {
                Debit: this.ruleForm.amount,
                Credit: 0,
                LineReference: this.ruleForm.referenceNumber,
                YourReference: this.ruleForm.YourReference,
                description: this.ruleForm.note,
                account: this.ruleForm.FromNomAccount,
                date: this.ruleForm.current_date
              },
              {
                Debit: 0,
                Credit: this.ruleForm.amount,
                LineReference: this.ruleForm.referenceNumber,
                YourReference: this.ruleForm.YourReference,
                description: this.ruleForm.note,
                account: this.ruleForm.ToNomAccount,
                date: this.ruleForm.current_date
              }
            ]
          }
          // console.log('test payyyyyyyyyyyyy',ledgerPayload)
          banking.TransferFund(payload).then(response => {
            if (response.status === 200) {
              transactionHeadLineForTransferFund(ledgerPayload).then(res => {
                if (res.status === 200) {
                  this.$notify({
                    title: 'Success',
                    message: res.data.message,
                    type: 'success'
                  })
                }
              })
            }
            // this.$message({
            //   type: 'success',
            //   message: 'Save completed'
            // })
            this.resetForm('ruleForm')
          }).catch(error => {
          })
        } else {
          // console.log('error submit!!');
          return false
        }
      })
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },

    getNominalRecordByType() {
      this.listLoading = true
      getNominalRecordByType(2).then(response => {
        this.chartOfAccount = Array.isArray(response.data.data) ? response.data.data[0] : []
        // console.log( ' now --------> ', response.data.data[0] )
        this.listLoading = false
      })
    },
    checkAccountNumber(rule, value, callback) {
      if (!value) {
        return callback(new Error('Please input the account number'));
      }
      setTimeout(() => {
        let patttern = /^[-+]?[0-9]+$/;  //  /^\d+$/ // /^[-+]?[0-9]+$/;
        if (value.toString().match(patttern) === null) {
          callback(new Error('Please input digits'));
        } else {
          if (value.toString().length < 5) {
            callback(new Error('Account number must be at least 5 digit'));
          } else {
            callback();
          }
        }
      }, 1000);
    }
  }
}
</script>

<style lang="scss">
  .bank-accounts {
    .el-form-item__error {
      line-height: 0 !important;
    }

    .el-select {
      width: 100%;
    }
  }
</style>
