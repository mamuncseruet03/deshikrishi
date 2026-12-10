<template>
  <div class="app-container spend-money">
    <el-card class="box-card">
      <el-row>
        <el-col :span="24" class="mb-3" style="padding-left: 45px"><h4>Receive Money</h4></el-col>
      </el-row>
      <el-form ref="ruleForm" :model="ruleForm" :rules="rules" label-width="140px" class="demo-ruleForm">
        <el-row>
          <el-col :span="10">
            <el-form-item label="Deposit into" prop="id">
              <el-select v-model="ruleForm.id" filterable placeholder="Select a bank Account" size="small">
                <el-option
                  v-for="(obj, index) in bankAccounts"
                  :key="index"
                  :label="obj.BankName"
                  :value="obj.id">
                  <span style="float: left">{{ obj.BankName }}</span>
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="Receive Type" prop="receiveType">
              <el-select v-model="ruleForm.receiveType" filterable placeholder="Select Receive Type" size="small">
                <el-option
                  v-for="(obj, index) in options"
                  :key="index"
                  :label="obj.label"
                  :value="obj.value">
                  <span style="float: left">{{ obj.label }}</span>
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="Notes" prop="notes">
              <el-input v-model="ruleForm.notes" type="textarea" :rows="3" size="small"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8" :offset="6">
            <el-form-item label="Date" prop="date">
              <el-date-picker
                v-model="ruleForm.date"
                type="date"
                size="small"
                value-format="yyyy-MM-dd"
                placeholder="Select date">
              </el-date-picker>
            </el-form-item>
            <el-form-item label="Amounts are" prop="amountsAre">
              <el-select v-model="ruleForm.amountsAre" placeholder="Bank Account Type" size="small">
                <el-option label="Tax Inclusive" value="inclusive"></el-option>
                <el-option label="Tax Exclusive" value="exclusive"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="Reference Number" prop="referenceNumber">
              <el-input :readonly="true" v-model="ruleForm.referenceNumber" size="small"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="23" :offset="1">
            <ReceiveMoneyAccountingTable
              :items="items"
              :accounts="chartOfAccounts"
              @addedCustomer="addedCustomer"
              :expenseObj="expenseObj"
              :topForm="ruleForm"
              @update-parent-tableSummary="updateTableSummary"
              :taxAndVat="taxAndVat"
              :customerLists="customerLists"
              :customer-types="customerTypes"
              :tableSummary="tableSummary"
            />
          </el-col>
        </el-row>
        <el-row class="">
          <el-col :span="12" :offset="11" class="d-flex justify-content-end">
            <el-form-item class="mt-3">
              <el-button type="danger" size="mini" @click="resetForm('ruleForm')">Reset</el-button>
              <el-button type="primary" size="mini" @click="submitForm('ruleForm')">Create</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>
  </div>
</template>
<script>
import { getDataNominalRecord, transactionHeadLineForReceiveMoney } from '../../api/accounting'
import banking from '../../api/banking'
import { getCustomers, getCustomerType } from '../../api/sales'
import ReceiveMoneyAccountingTable from './components/ReceiveMoneyAccountingTable'
import checkTableValidation from './checkTableValidation'

export default {
  name: 'ReceiveMoney',
  components: { ReceiveMoneyAccountingTable },
  data() {
    return {
      fileList: [], // unused, related_component_commented
      customerLists: [],
      chartOfAccounts: [],
      taxAndVat: [],
      tableSummary: {
        noteOfCustomer: "",
        subTotal: 0,
        taxType: 0,
        total: 0,
        amountPaid: 0,
        amountDue: 0
      },
      items: [
        {
          product_id: null,
          description: null,
          linkTo: null,
          unitType: 'qty',
          unitValue: 1,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          amount: 0,
          cheque_no: null,
          bank_name: null,
          date: null,
          customer_id: null

        },
        {
          product_id: null,
          description: null,
          linkTo: null,
          unitType: 'qty',
          unitValue: 1,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          amount: 0,
          cheque_no: null,
          bank_name: null,
          date: null,
          customer_id: null
        },
        {
          product_id: null,
          description: null,
          linkTo: null,
          unitType: 'qty',
          unitValue: 1,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          amount: 0,
          cheque_no: null,
          bank_name: null,
          date: null,
          customer_id: null
        },
        {
          product_id: null,
          description: null,
          linkTo: null,
          unitType: 'qty',
          unitValue: 1,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          amount: 0,
          cheque_no: null,
          bank_name: null,
          date: null,
          customer_id: null
        }
      ],

      bankAccounts: [],
      customerTypes: [],
      vatOrTaxNominalAccount: null,
      bankingConfigList: [],
      ruleForm: {
        id: '',
        receiveType: 'cash',
        date: new Date(),
        referenceNumber: '',
        notes: '',
        amountsAre: 'inclusive'
      },
      options: [{
        value: 'cash',
        label: 'Cash'
      },
      {
        value: 'check',
        label: 'Check'
      }],
      rules: {
        id:  { required: true, message: 'Please input bank name', trigger: 'change' },
        receiveType:  { required: true, message: 'Please select Receive Type', trigger: 'change' },
        date:  { required: true, message: 'Please select date ', trigger: 'blur' },
        referenceNumber: '',
        notes:  { required: true, message: 'Please enter notes.', trigger: 'change' },
        amountsAre: { required: true, message: 'Please select amounts.', trigger: 'change' }
      }

    }
  },
  created() {
    this.initialApiCall();
  },
  computed: {
    expenseObj() {
      if (this.chartOfAccounts.length > 0) {
        return this.chartOfAccounts[4]
      }
      return {};
    }
  },
  methods: {
    initialApiCall() {
      this.getDataNominalRecordFun();
      this.generateReference();
      this.getBankAccounts();
      this.getCustomerLists();
      this.getTaxCode()
      this.getBankingConfigList()
      this.getCustomerType()
    },
    getCustomerType() {
      getCustomerType().then(response => {
        console.log(response.data.data)
        this.customerTypes = response.data.data.customerType
        setTimeout(() => {
        }, 1.5 * 1000)
      })
    },
    addedCustomer() {
      this.getCustomerLists()
    },
    getTaxCode() {
      banking.GetTaxCode().then(response => {
        if (response.status === 200) {
          if (response.data.code === 200) {

            this.taxAndVat = response.data.data['tax-code'].map( o => {
              let obj = {};
              obj.label = o.Code
              obj.amount = o.Amount
              obj.value = o.id
              return obj;
            })

          }
        }
      })
    },
    getBankingConfigList() {
      this.listLoading = true
      banking.GetBankingConfig().then(response => {
        // console.log('banking config list', response.data.data)
        this.bankingConfigList = response.data.data
        const vatAndTaxObject = this.bankingConfigList.find(element => element.item_name_value === 'vatAndTaxReceive')
        // console.log('Vat and Tax sfsdf',vatAndTaxObject)
        this.vatOrTaxNominalAccount = vatAndTaxObject.nominal_account_value
        // console.log('vatOrTaxNominalAccount', this.vatOrTaxNominalAccount)
        const receiveMoney = this.bankingConfigList.find(element => element.item_name_value === 'receiveMoney')
        // console.log('spend money sfsdf',spendMoney)
        this.items.forEach(element => {
          element.linkTo = receiveMoney.nominal_account_value
        })
        this.listLoading = false
      })
    },
    async generateReference() {
      await this.$nextTick();
      this.ruleForm.referenceNumber = 'REF-' + new Date().getTime()
    },
    handlePreview(file) { // unused, related_component_commented
      //console.log('handlePreview: ', file)
    },
    handleRemove(file, fileList) { // unused, related_component_commented
      //console.log('handleRemove: ', file, fileList)
    },

    updateTableSummary(param) {
      this.tableSummary = param;
      //console.log('tableSummary -----###-------> ', param)
    },
    getDataNominalRecordFun() {
      this.listLoading = true
      getDataNominalRecord().then(response => { // We only get the asset types.
        if (response.status === 200) {
          this.chartOfAccounts = Array.isArray( response.data.data ) ? response.data.data : []
        }
        this.listLoading = false
      })
    },
    getBankAccounts() {
      banking.BankAccounts().then(response => {
        if (response.status === 200) {
          if(response.data.code === 200) {
            this.bankAccounts = response.data.data['bank-accounts']
          }
        }
        // console.log(' this.bankAccounts === ', this.bankAccounts)
      })
    },
    getCustomerLists() {
      getCustomers().then(response => {
        this.customerLists = response.data.data.customer
      })
    },

    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          const postition =  this.bankAccounts.map(o => o.id).indexOf(this.ruleForm.id) // .filter(elem => elem === this.ruleForm.id)
          const selectedAccount = this.bankAccounts[postition];
          let submitData = { ...this.ruleForm };
          delete submitData.id;
          submitData["NomAccount"] = selectedAccount.NomAccount;
          const mandatoryFieldsAndLabelsObj = {
            date: 'Date',
            customer_id: 'Payer',
            linkTo: "Allocate To",
            taxType: 'Tax/VAT Type',
            amount: 'Amount'
          }
          console.log(' this.items : ', this.items)
          for (let i = 0; i < this.items.length; i++) {
            const obj = this.items[i];
            const fieldObj = checkTableValidation(mandatoryFieldsAndLabelsObj, i, obj)
            if (fieldObj !== null) {
              this.$notify({
                title: 'Warning',
                message: `Please Select "${fieldObj.label}" of row "${i+1}" form below table. `,
                type: 'warning'
              });
              return;
            }
          }
          let filteredItems = [...this.items].filter(o => o.linkTo !== null)
          if (filteredItems.length < 1) {
            this.$notify({
              title: 'Warning',
              message: 'Please Select At Least one row form below table. ',
              type: 'warning'
            });
            return;
          }
          let copyItems = filteredItems.map(o => {
            let obj = {}
            obj.Credit = parseFloat(o.amount)
            obj.Debit = 0
            obj.LineReference = submitData.referenceNumber
            obj.description = o.description
            obj.account = o.linkTo
            obj.VatCode = parseFloat( o.taxType )
            obj.VatAmount = parseFloat( o.taxAndVatAmount )
            obj.LineAmount = parseFloat( o.amount ) // same
            obj.NetAmount = parseFloat( o.amount ) + parseFloat( o.taxAndVatAmount )
            obj.date = o.date
            obj.cheque_no = o.cheque_no
            obj.bank_name = o.bank_name
            obj.customer_id = o.customer_id
            return obj;
          })
          const newItem = [...copyItems]
          copyItems.push({
            Credit: 0,
            Debit: this.tableSummary.total,
            LineReference: submitData.referenceNumber,
            description: submitData.notes,
            account: submitData.NomAccount,
            VatCode: null,
            VatAmount: 0,
            LineAmount: this.tableSummary.total,
            NetAmount: this.tableSummary.total,
            date: submitData.date,
            cheque_no: null,
            bank_name: null,
            customer_id: null,
          })
          const finalPayload = {
            NetAmount: this.tableSummary.total,
            current_date: submitData.date,
            list: copyItems
          }
          const ledgerPayload = {
            grandTotal: this.tableSummary.total,
            subTotal: this.tableSummary.subTotal,
            vatAndTaxTotal: this.tableSummary.taxType,
            LineReference: submitData.referenceNumber,
            YourReference: submitData.YourReference,
            vatOrTaxNominalAccount: this.vatOrTaxNominalAccount,
            description: submitData.notes,
            current_date: submitData.date,
            nominalAccount: submitData.NomAccount,
            list: newItem
          }
          // console.log('finalPayload ==== ', ledgerPayload)
          // return;
          this.sumbitToServer(finalPayload, ledgerPayload)
        } else {
          console.log('error submit!!')
          return false
        }
      });
    },

    sumbitToServer(finalPayload, ledgerPayload) {
      banking.ReceiveMoney(finalPayload).then(res => {
        // console.log('POST response', res)
        if (res.status === 200) {
          if (res.data.code === 200) {
            transactionHeadLineForReceiveMoney(ledgerPayload).then(res => {
              if (res.status === 200) {
                this.$notify({
                  title: 'Success',
                  message: res.data.message,
                  type: 'success'
                })
              }
            })
          }
          this.resetForm('ruleForm');
          this.tableSummary = {
            noteOfCustomer: "",
            subTotal: 0,
            taxType: 0,
            total: 0,
            amountPaid: 0,
            amountDue: 0
          }
          // This assignment is really vital.
          this.items = [
            {
              product_id: null,
              description: null,
              linkTo: null,
              unitType: 'qty',
              unitValue: 1,
              unitPrice: 0,
              taxType: null,
              taxTypeValue: 0,
              amount: 0,
              cheque_no: null,
              bank_name: null,
              date: null,
              customer_id: null
            },
            {
              product_id: null,
              description: null,
              linkTo: null,
              unitType: 'qty',
              unitValue: 1,
              unitPrice: 0,
              taxType: null,
              taxTypeValue: 0,
              amount: 0,
              cheque_no: null,
              bank_name: null,
              date: null,
              customer_id: null
            },
            {
              product_id: null,
              description: null,
              linkTo: null,
              unitType: 'qty',
              unitValue: 1,
              unitPrice: 0,
              taxType: null,
              taxTypeValue: 0,
              amount: 0,
              cheque_no: null,
              bank_name: null,
              date: null,
              customer_id: null
            },
            {
              product_id: null,
              description: null,
              linkTo: null,
              unitType: 'qty',
              unitValue: 1,
              unitPrice: 0,
              taxType: null,
              taxTypeValue: 0,
              amount: 0,
              cheque_no: null,
              bank_name: null,
              date: null,
              customer_id: null
            }
          ]
          this.initialApiCall()
        }
      })
    },
    resetForm(formName) {
      this.generateReference()
      this.$refs[formName].resetFields()
    }
  }
}
</script>

<style lang="scss" scoped>
  .spend-money {
    .accordionOpen {
      color: white;
      background: #515E6D;
    }

    .accordionClose {
      background: rgba(232, 235, 234, 0.589)
    }

    // .el-form-item__error {
    //     line-height: 0!important;
    // }

    .el-select {
      width: 100%;
    }

  }
</style>
