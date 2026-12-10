<template>
  <div class="app-container spend-money">
    <el-card class="box-card">
      <el-row>
        <el-col class="mb-3" :span="24" style="padding-left: 84px"><h4>Spend Money</h4></el-col>
      </el-row>
      <el-form ref="ruleForm" :model="ruleForm" :rules="rules" label-width="170px" class="demo-ruleForm">
        <el-row :gutter="20">
          <el-col :span="10" style="padding-left: 2%">
            <el-form-item label="Pay from" prop="id">
              <el-select v-model="ruleForm.id" filterable placeholder="Chart of Accounts" size="small">
                <el-option
                  v-for="(obj, index) in bankAccounts"
                  :key="index"
                  :label="obj.BankName"
                  :value="obj.id">
                  <span style="float: left">{{ obj.BankName }} - {{obj.AccountNumber}}</span>
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="To" prop="selectedCustomer">
              <el-select v-model="ruleForm.selectedCustomer" filterable placeholder="Select Customer" size="small">
                <el-option
                  v-for="item in customerLists"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id">
                  <span style="float: left">{{ item.name }}</span>
                  <span style="float: right; color: #8492a6; font-size: 13px">{{ item.discountAmount }}</span>
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="Notes" prop="notes">
              <el-input v-model="ruleForm.notes" size="small" type="textarea"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8" :offset="6">
            <el-form-item label="Date" prop="date">
              <el-date-picker
                v-model="ruleForm.date"
                type="date"
                value-format="yyyy-MM-dd"
                placeholder="Select date" size="small">
              </el-date-picker>
            </el-form-item>
            <el-form-item label="Amounts are" prop="amountsAre">
              <el-select v-model="ruleForm.amountsAre" placeholder="Bank Account Type" size="small">
                <el-option label="Tax Inclusive" value="inclusive"></el-option>
                <el-option label="Tax Exclusive" value="exclusive"></el-option>
              </el-select>
            </el-form-item>

            <el-form-item label="Auto Reference Number" prop="referenceNumber">
              <el-input :readonly="true" v-model="ruleForm.referenceNumber" size="small"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8" :offset="6">
            <el-form-item label="Your Reference Number" prop="YourReference">
              <el-input placeholder="Enter Sample Ref No" v-model.number="ruleForm.YourReference" size="small"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="22" :offset="2">
            <SpendMoneyAccountingTable
              :items="items"
              :accounts="chartOfAccounts"
              :expenseObj="expenseObj"
              :topForm="ruleForm"
              :taxAndVat="taxAndVat"
              :tableSummary="tableSummary"
              @update-parent-tableSummary="updateTableSummary"
            />
          </el-col>
        </el-row>
        <el-row class="">
          <el-col :span="10" :offset="12" class="d-flex justify-content-end">
            <el-form-item class="mt-3">
              <el-button type="danger" size="small" @click="resetForm('ruleForm')">Reset</el-button>
              <el-button type="primary" size="small" @click="submitForm('ruleForm')">Create</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>
  </div>
</template>
<script>
import checkTableValidation from './checkTableValidation'
import { getDataNominalRecord, transactionHeadLineForSpendMoney } from '../../api/accounting'
import banking from '../../api/banking'
import { getCustomers } from '../../api/sales'
import SpendMoneyAccountingTable from './components/SpendMoneyAccountingTable'
import Vue from 'vue';
export default {
  name: 'SpendMoney',
  components: { SpendMoneyAccountingTable },
  data() {
    return {
      fileList: [], // unused, related_component_commented
      customerLists: [],
      chartOfAccounts: [],
      vatOrTaxNominalAccount: null,
      taxAndVat: [],
      tableSummary: {
        noteOfCustomer: '',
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
          amount: 0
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
          amount: 0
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
          amount: 0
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
          amount: 0
        }
      ],

      bankAccounts: [],
      bankingConfigList: [],
      ruleForm: {
        id: '',
        selectedCustomer: '',
        date: new Date(),
        YourReference: '',
        referenceNumber: '',
        notes: '',
        amountsAre: 'inclusive'

      },
      rules: {
        id: { required: true, message: 'Please input bank name', trigger: 'change' },
        selectedCustomer:  { required: true, message: 'Please select customer', trigger: 'change' },
        date: { required: true, message: 'Please select date ', trigger: 'blur' },
        YourReference: [
          {required: true, message: 'Please enter a sample reference number of your own.', trigger: 'blur'},
          {type: 'number', message: "Please enter only numbers"}
        ],
        referenceNumber: '',
        // notes: { required: true, message: 'Please enter notes.', trigger: 'change' },
        amountsAre: { required: true, message: 'Please select amounts.', trigger: 'change' }
      }

    }
  },
  created() {
    this.initialApiCall()
  },
  computed: {
    expenseObj() {
      if (this.chartOfAccounts.length > 0) {
        return this.chartOfAccounts[3]
      }
      return {}
    }
  },
  methods: {
    initialApiCall() {
      this.getDataNominalRecordFun()
      this.generateReference()
      this.getBankAccounts()
      this.getCustomerLists()
      this.getTaxCode()
      this.getBankingConfigList()
    },
    getTaxCode() {
      banking.GetTaxCode().then(response => {
        if (response.status === 200) {
          if (response.data.code === 200) {

            this.taxAndVat = response.data.data['tax-code'].map( o => {
              let obj = {}
              obj.label = o.Code
              obj.amount = o.Amount
              obj.value = o.id
              return obj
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
        const vatAndTaxObject = this.bankingConfigList.find(element => element.item_name_value === 'vatAndTaxSpend')
        // console.log('Vat and Tax sfsdf',vatAndTaxObject)
        this.vatOrTaxNominalAccount = vatAndTaxObject.nominal_account_value
        const spendMoney = this.bankingConfigList.find(element => element.item_name_value === 'spendMoney')
        // console.log('spend money sfsdf',spendMoney)
        this.items.forEach(element => {
          element.linkTo = spendMoney.nominal_account_value
        })
        this.listLoading = false
      })
    },
    async generateReference() {
      await this.$nextTick()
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
          if (response.data.code === 200) {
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

          // console.log(' this.items: ', this.items)
          const mandatoryFieldsAndLabelsObj = {
            linkTo: "Link To",
            taxType: 'Tax/VAT Type',
            amount: 'Amount'
          }
          for (let i=0; i<this.items.length; i++) {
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
          if (filteredItems.length <1 ) {
            this.$notify({
              title: 'Warning',
              message: 'Please Select At Least one row form below table. ',
              type: 'warning'
            });
            return;
          }
          console.log('filteredItems: ', filteredItems)
          //return;
          let copyItems = filteredItems.map(o => {
            let obj = {} ;
            obj.Debit = parseFloat( o.amount ) //same
            obj.Credit = 0
            obj.LineReference = submitData.referenceNumber
            obj.YourReference = submitData.YourReference
            obj.description = o.description
            obj.account = o.linkTo
            obj.VatCode = parseFloat( o.taxType )
            obj.VatAmount = parseFloat( o.taxAndVatAmount )
            obj.LineAmount = parseFloat( o.amount ) // same
            obj.NetAmount = parseFloat( o.amount ) + parseFloat( o.taxAndVatAmount ),
            obj.date = submitData.date
            return obj;
          })
          const newItem = [...copyItems]
          copyItems.push({
            Debit: 0,
            Credit: this.tableSummary.total,
            LineReference: submitData.referenceNumber,
            YourReference: submitData.YourReference,
            description: submitData.notes,
            account: submitData.NomAccount,
            VatCode: null,
            VatAmount: 0,
            LineAmount: this.tableSummary.total,
            NetAmount: this.tableSummary.total,
            date: submitData.date
          })
          const finalPayload = {
            NetAmount: this.tableSummary.total,
            current_date: submitData.date,
            list: copyItems
          }
          // console.log('typeeeeeeeeeeeof',typeof copyItems)
          // for (var i = 0; i < arrayOfObjects.length; i++) {
          //   var obj = arrayOfObjects[i];
          //
          //   if (listToDelete.indexOf(obj.id) !== -1) {
          //     arrayOfObjects.splice(i, 1);
          //   }
          // }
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
          console.log('ledger Payload..............: ', ledgerPayload)
          console.log('finalPayload: ', finalPayload)
          // return;
          this.sumbitToServer(finalPayload,ledgerPayload);
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },

    sumbitToServer(finalPayload, ledgerPayload) {
      banking.SpendMoney(finalPayload).then(res => {
        // console.log('POST response', res)
        if (res.status === 200) {
          if (res.data.code === 200) {
            transactionHeadLineForSpendMoney(ledgerPayload).then(res => {
              if (res.status === 200) {
                this.$notify({
                  title: 'Success',
                  message: res.data.message,
                  type: 'success'
                })
              }
            })
          }
          this.resetForm('ruleForm')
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
              amount: 0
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
              amount: 0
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
              amount: 0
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
              amount: 0
            }
          ]
          this.getBankingConfigList()
        }
      })
    },
    resetForm(formName) {
      this.generateReference();
      this.$refs[formName].resetFields();
    }
  }
}
</script>

<style lang="scss">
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
    .el-date-editor.el-input, .el-date-editor.el-input__inner {
      width: 206px;
    }

    .el-form-item__error {
      margin-top: -7px;
      padding-top: 2px;
    }

  }
</style>
