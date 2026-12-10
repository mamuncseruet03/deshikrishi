<template>
  <div class="app-container bank-accounts">
      <el-card class="box-card">
          <div  class="clearfix">
              <div style="display: flex;flex-flow: row;justify-content: flex-end;width: 100%;">
                  <div >
                        <el-button type="primary" size="medium" @click="handleAddBank" >Add Bank Account</el-button>
                  </div>
              </div>
          </div>
          
          <el-collapse-transition>
          <div v-if="addBank" class="border mt-4 mb-2 transition-box">
              <div class="pt-4 px-3 pb-0">
              <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="140px" class="demo-ruleForm">
                  <el-row>
                      <el-col :span="12">
                          <el-form-item label="Account name" prop="BankAccountName">
                              <el-input v-model="ruleForm.BankAccountName"></el-input>
                          </el-form-item>
                      </el-col>
                      <el-col :span="12">
                          <el-form-item label="Account number" prop="AccountNumber">
                              <el-input v-model="ruleForm.AccountNumber"></el-input>
                          </el-form-item>
                      </el-col>
                  </el-row>

                  <el-row>
                      <el-col :span="12">
                          <el-form-item label="Bank name" prop="BankName">
                              <el-input v-model="ruleForm.BankName"></el-input>
                          </el-form-item>
                      </el-col>
                      <el-col :span="12">
                          <el-form-item label="Bank type" prop="bank_type_id">
                              <el-select v-model="ruleForm.bank_type_id" placeholder="Bank Type">
                                  <el-option v-for="(obj, index) in bankTypesArray" :key="index" :label="obj.name" :value="obj.id"></el-option>
                              </el-select>
                          </el-form-item>
                      </el-col>
                  </el-row>

                  <el-row>
                      <el-col :span="12">
                          <el-form-item label="Bank Account type" prop="bank_account_type_id">
                              <el-select v-model="ruleForm.bank_account_type_id" placeholder="Bank Account Type">
                                  <el-option v-for="(obj, index) in accountTypesArray" :key="index" :label="obj.name" :value="obj.id"></el-option>
                              </el-select>
                          </el-form-item>
                      </el-col>
                      <el-col :span="12">
                          <el-form-item label="Linked To" prop="NomAccount" v-if=" Object.keys(chartOfAccount).length > 0 ">
                              <el-select v-model="ruleForm.NomAccount" filterable placeholder="Chart of Accounts" >
                                  <RecursiveNominalRecord :node="{...chartOfAccount}"/>
                              </el-select>
                          </el-form-item>
                      </el-col>
                  </el-row>

                  <el-row>
                      <el-col :offset="12" >
                          <el-form-item>
                              <el-button type="danger" @click="resetForm('ruleForm')">Reset</el-button>
                              <el-button type="primary" :disabled="disableSubmitBtn" @click="submitForm('ruleForm')">
                                {{ this.actionMode === 'edit' ? 'Update' : 'Save' }}  
                                </el-button>
                          </el-form-item>
                      </el-col>
                  </el-row>
              </el-form>
              </div>
          </div>
          </el-collapse-transition>
          <div class="mt-2" v-if="bankAccountsFetched===true">
          <el-table
          :data="tableData"
          border
          style="width: 100%">
              <el-table-column
                  prop="BankName"
                  label="Bank Name"
                  width="180">
              </el-table-column>
              <el-table-column
                  prop="BankAccountName"
                  label="Account Name"
                  width="180">
              </el-table-column>
              <el-table-column
                  prop="AccountNumber"
                  label="Account Number"
                  >
              </el-table-column>
              <el-table-column
                  label="Bank Type"
                  width="180">
                   <template slot-scope="scope">
                       {{ scope.row.bank_type.name }}
                   </template>
              </el-table-column>
              <el-table-column
                  label="Bank Account Type"
                  width="180">
                   <template slot-scope="scope">
                       {{ scope.row.bank_account_type.name }}
                   </template>
              </el-table-column>
              <el-table-column
                  prop="NomAccount"
                  label="Linked To"
                  width="180">
              </el-table-column>
              <el-table-column label="Operations" >
                <template slot-scope="scope">
                    <el-button size="mini" @click="handleEdit(scope.$index, scope.row)">Edit</el-button>
                    <el-button size="mini" type="danger" @click="handleDelete(scope.$index, scope.row)">Delete</el-button>
                </template>
              </el-table-column>

          </el-table>
          </div>
      </el-card>
    </div>
</template>

<script>
import { getNominalRecordByType } from '../../api/accounting'
import banking from '../../api/banking';
import RecursiveNominalRecord from '../components/RecursiveNominalRecord';

export default {
    name: 'BankAccounts',
    components: {
        RecursiveNominalRecord,
    },
    data() {
        return {
            actionMode: 'add', 
            bankAccountsFetched: false, 
            addBank: false,
            listLoading: false, //unused_now
            disableSubmitBtn: false,
            chartOfAccount: {

            },

            accountTypesArray: [],
            bankTypesArray: [],

            ruleForm: {
                id: null,
                BankName: '',
                BankAccountName: '',
                AccountNumber: '',
                bank_type_id: '',
                NomAccount: '',
                bank_account_type_id: ''
            },
            rules: {
              BankName: [
                  { required: true, message: 'Please input bank name', trigger: 'change' },
              ],
              BankAccountName: [
                  { required: true, message: 'Please input account name', trigger: 'change' },
              ],
              AccountNumber: [
                  { validator: this.checkAccountNumber, trigger: 'blur' }
              ],
              bank_type_id: [
                  { required: true, message: 'Please select bank type', trigger: 'change' },
              ],
              NomAccount: [
                  { required: true, message: 'Please select link to', trigger: 'change' },
              ],
              bank_account_type_id: [
                  { required: true, message: 'Please select bank account type', trigger: 'change' },
              ]
            },

            tableData: [ ]
        }
    },
    created() {
        this.getNominalRecordByType();
        this.getBankTypes();
        this.getAccountTypes();
        this.getAllBankAccounts();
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
                        this.bankAccountsFetched = true; 
                        this.tableData = response.data.data['bank-accounts']
                    }
                }
            })
        },

        handleAddBank() {
            if( this.actionMode === 'edit') {
                this.ruleForm = {
                    id: null,
                    BankName: '',
                    BankAccountName: '',
                    AccountNumber: '',
                    bank_type_id: '',
                    NomAccount: '',
                    bank_account_type_id: ''
                }
                this.actionMode = 'add';
            } else {
                this.addBank = !this.addBank
            }

        }, 

        submitForm(formName) {
            this.$refs[formName].validate((valid) => {
            if (valid) {
                this.disableSubmitBtn = true;
                if (this.actionMode === 'add') {
                    this.addBankAccount();
                } else if (this.actionMode === 'edit') {
                    this.editBankAccount(); 
                }


            } else {
                // console.log('error submit!!');
                return false;
            }
            });
        },

        addBankAccount() {
            banking.StoreBankAccount(this.ruleForm)
            .then(response => {
                // this.$message({
                //     type: 'success',
                //     message: 'Save completed'
                // });
                this.$notify({
                    title: 'Success',
                    message: `Save Complete`,
                    type: 'success'
                });
                this.getAllBankAccounts();
                this.resetForm('ruleForm');
                this.disableSubmitBtn = false;
                setTimeout(() => this.addBank = false, 1000)
            }).catch(error => {
                this.disableSubmitBtn = false;
                // console.log('BankAccount Store Error --> ', error.response)
            })
        }, 

        editBankAccount() {
            banking.UpdateBankAccount(this.ruleForm)
            .then(response => {
                if (response.status === 200 ) {
                    if (response.data.code === 200) {
                        // this.$message({
                        //     type: 'success',
                        //     message: 'Update Successfully'
                        // });
                        this.$notify({
                            title: 'Success',
                            message: `Update Successfully`,
                            type: 'success'
                        });
                        this.getAllBankAccounts();
                        this.resetForm('ruleForm');
                        this.disableSubmitBtn = false;
                        this.actionMode = 'add';
                        setTimeout(() => this.addBank = false, 1000)
                    } else if (response.data.code === 400) {
                        // this.$message({
                        //     type: 'warning',
                        //     message: response.data.message
                        // });
                        this.$notify({
                            title: 'Not Found',
                            message: response.data.message,
                            type: 'warning'
                        });
                        
                        this.disableSubmitBtn = false;
                    }
                }


            }).catch(error => {
                this.disableSubmitBtn = false;
                // console.log('BankAccount Store Error --> ', error.response)
            })
        }, 
        resetForm(formName) {
            let id = null;
            if (Object.prototype.hasOwnProperty.call(this.ruleForm, 'id')) {
                id = this.ruleForm.id; 
            }
            this.ruleForm = {
                id: id, 
                BankName: '',
                BankAccountName: '',
                AccountNumber: '',
                bank_type_id: '',
                NomAccount: '',
                bank_account_type_id: ''
            }
            this.$refs[formName].resetFields();
        },

        getNominalRecordByType() {
            this.listLoading = true
            getNominalRecordByType(2).then(response => {
                this.chartOfAccount = Array.isArray( response.data.data ) ? response.data.data[0] : []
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
                if (value.toString().match(patttern) === null ) {
                    callback(new Error('Please input digits'));
                } else {
                    if (value.toString().length < 5) {
                        callback(new Error('Account number must be at least 5 digit'));
                    } else {
                        callback();
                    }
                }
            }, 1000);
        }, 

        handleEdit(index, row) {
            // console.log('handle Edit', index, row)
            this.ruleForm = {
                id: row.id,
                BankAccountName: row.BankAccountName, 
                AccountNumber: row.AccountNumber, 
                BankName: row.BankName,
                bank_type_id: row.bank_type_id, 
                bank_account_type_id: row.bank_account_type_id,
                NomAccount: row.NomAccount
            }
            this.addBank = true; 
            this.actionMode = 'edit'; 
        }, 

        handleDelete(index, row) {
        //console.log('handle Delete', index, row);  
        this.$confirm('This will permanently delete the bank account. Continue?', 'Warning', {
          confirmButtonText: 'OK',
          cancelButtonText: 'Cancel',
          type: 'warning'
        }).then(() => {

            banking.DeleteBankAccount(row.id).then(res => {
                if (res.status === 200) {
                    if (res.data.code === 200) {
                        // this.$message({
                        //     type: 'success',
                        //     message: res.data.message
                        // });
                        this.$notify({
                            title: 'Success',
                            message: res.data.message,
                            type: 'success'
                        });
                        this.getAllBankAccounts()
                    } else if (res.data.code === 400) {
                        // this.$message({
                        //     type: 'info',
                        //     message: res.data.message
                        // }); 
                        this.$notify({
                            title: 'Warning',
                            message: res.data.message,
                            type: 'warning'
                        });
                    }
                }
                //console.log('REsponse ======= ', res)
            }).catch(err => {
                //console.log('Error ----> ', err, err.response)
            })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: 'Delete canceled'
          });          
        });

        }


    }
}
</script>

<style lang="scss">
    .bank-accounts {
        .el-form-item__error {
            line-height: 0!important;
        }
        .el-select {
            width: 100%;
        }
    }
</style>
