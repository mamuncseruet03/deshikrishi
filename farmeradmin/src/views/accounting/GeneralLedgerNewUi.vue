<template>
  <div class="app-container">
    <h1 class="contents-header__title">{{ $t('accGeneralLedger.title') }}</h1>
    <p class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('accGeneralLedger.tag') }}</p>
    
    <div class="">
  <div class="filter-header">
    <h2 tabindex="-1" class="sc-bcXHqe sc-gswNZR sc-eDvSVe sc-jSUZER sc-ftTHYK cbJwHJ jMhPc chLGiP eHGTMz">
      <div style="vertical-align: inherit;">
        <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.Searchcondition') }}</div>
      </div></h2>
      
    </div>
    <div class="filters-group">
          <div class="vb-formControl vb-mb100 vb-mr100">
            <fieldset class="vb-formControl__fieldset">
              <legend class="vb-formControl__legend">
                <div class="vb-formControl__labelArea">
                  <label id="vb-formControl_10" for="targetFY" class="vb-formControlLabel">
                    <span class="vb-formControlLabel__text">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.DisplayYear') }}</div>
                      </div>
                    </span>
                  </label>
                </div>
              </legend>
              <div class="vb-formControl__formArea">
                <div class="vb-select vb-select--widthMedium">
                  <select name="fiscal_year" class="vb-select__body" id="targetFY" aria-label="Display year">
                    <option value="7431533">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accGeneralLedger.FY2023nextyear') }}</div>
                      </div></option>

                      <option value="7431533">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accGeneralLedger._2022currentfiscalyear') }}</div>
                      </div></option>
                    </select>
                  </div>
                </div>
              </fieldset>
            </div>
            <div class="vb-formControl vb-mb100 vb-mr100">
              <fieldset class="vb-formControl__fieldset">
                <legend class="vb-formControl__legend">
                  <div class="vb-formControl__labelArea">
                    <label id="vb-formControl_12" for="partnerName" class="vb-formControlLabel">
                      <span class="vb-formControlLabel__text">
                        <div style="vertical-align: inherit;">
                          <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.displayPeriod') }}</div>
                        </div>
                      </span>
                    </label>
                  </div>
                </legend>
                <div class="block">
                <el-date-picker
                 v-model="value1"
                 type="date"
                 placeholder="Pick a day">
                </el-date-picker>
              </div>
              </fieldset>  
            </div>
            <div class="vb-formControl vb-mb100 vb-mr100">
              <fieldset class="vb-formControl__fieldset">
                <div class="block">
                 <el-date-picker
                  v-model="value2"
                  type="date"
                  placeholder="Pick a day">
                  </el-date-picker>
                  </div>
              </fieldset>
            </div>
            <div class="vb-formControlGroup vb-formControlGroup--block">

            </div>
            <div class="vb-formControl vb-mb100 vb-mr100">
              <fieldset class="vb-formControl__fieldset">
                <legend class="vb-formControl__legend">
                  <div class="vb-formControl__labelArea">
                    <label id="vb-formControl_13" for="itemName" class="vb-formControlLabel">
                      <span class="vb-formControlLabel__text">
                        <div style="vertical-align: inherit;">
                          <div style="vertical-align: inherit;">{{ $t('accGeneralLedger.FinancialstatementsdisplaynameFY2022') }}</div>
                        </div>
                      </span>
                    </label>
                  </div>
                </legend>
                <div class="vb-formControl__formArea">
                  <input name="item_name" type="hidden" value="">
                  <input name="itemId" type="hidden" value="">
                  <div class="tags-combobox    tags-combobox--with-division-tag">
                    <div class="tags-combobox__tagify-tag-container">

                    </div>
                    <div class="tags-combobox__tag-input-container">
                      <input id="itemName" class="tags-combobox__tag-input " type="text" value="">
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>




            <div class="vb-formControl vb-mb100 vb-mr100">
            <fieldset class="vb-formControl__fieldset">
              <legend class="vb-formControl__legend">
                <div class="vb-formControl__labelArea">
                  <label id="vb-formControl_10" for="targetFY" class="vb-formControlLabel">
                    <span class="vb-formControlLabel__text">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accGeneralLedger.Taxclassification') }}</div>
                      </div>
                    </span>
                  </label>
                </div>
              </legend>
              <div class="vb-formControl__formArea">
                <div class="vb-select vb-select--widthMedium">
                  <select name="fiscal_year" class="vb-select__body" id="targetFY" aria-label="Display year">
                    <option value="7431533">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accGeneralLedger.taxablesales') }}</div>
                      </div>
                    </option>
                    <option value="7431533">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accGeneralLedger.Sectionversuspurchase') }}</div>
                      </div>
                    </option>
                    <option value="7431533">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accGeneralLedger.Notapplicable') }}</div>
                      </div>
                    </option>
                    <option value="7431533">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accGeneralLedger.taxfree') }}</div>
                      </div>
                    </option>
                    <option value="7431533">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accGeneralLedger.unchargedsales') }}</div>
                      </div>
                    </option>
                    <option value="7431533">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accGeneralLedger.nonchargeablepurchase') }}</div>
                      </div>
                    </option>
                    </select>
                  </div>
                </div>
              </fieldset>
            </div>

            <div class="vb-formControl vb-mb100 vb-mr100">
            <fieldset class="vb-formControl__fieldset">
              <legend class="vb-formControl__legend">
                <div class="vb-formControl__labelArea">
                  <label id="vb-formControl_10" for="targetFY" class="vb-formControlLabel">
                    <span class="vb-formControlLabel__text">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accGeneralLedger.taxrate') }}</div>
                      </div>
                    </span>
                  </label>
                </div>
              </legend>
              <div class="vb-formControl__formArea">
                <div class="vb-select vb-select--widthMedium">
                  <select name="fiscal_year" class="vb-select__body" id="targetFY" aria-label="Display year">
                    <option value="7431533">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accGeneralLedger.all') }}</div>
                      </div>
                    </option>
                    <option value="7431533">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accGeneralLedger.Five') }}</div>
                      </div>
                    </option>
                    <option value="7431533">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accGeneralLedger._8') }}</div>
                      </div>
                    </option>
                    <option value="7431533">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accGeneralLedger._8Light') }}</div>
                      </div>
                    </option>
                    <option value="7431533">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accGeneralLedger.Ten') }}</div>
                      </div>
                    </option>
                    </select>
                  </div>
                </div>
              </fieldset>
            </div>
            
            <div class="vb-formControl vb-mb100 vb-mr100">
              <fieldset class="vb-formControl__fieldset">
                <legend class="vb-formControl__legend">
                  <div class="vb-formControl__labelArea">
                    <label id="vb-formControl_14" for="sectionName" class="vb-formControlLabel">
                      <span class="vb-formControlLabel__text">
                        <div style="vertical-align: inherit;">
                          <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.Suppliers') }}</div>
                        </div>
                      </span>
                    </label>
                  </div>
                </legend>
                <div class="vb-formControl__formArea">
                  <input name="section_name" type="hidden" value="">
                  <input name="sectionId" type="hidden" value="">
                  <div class="tags-combobox    tags-combobox--with-division-tag">
                    <div class="tags-combobox__tagify-tag-container">

                    </div>
                    <div class="tags-combobox__tag-input-container">
                      <input id="sectionName" class="tags-combobox__tag-input " type="text" value="">
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>
            <div class="vb-formControl vb-mb100 vb-mr100">
              <fieldset class="vb-formControl__fieldset">
                <legend class="vb-formControl__legend">
                  <div class="vb-formControl__labelArea">
                    <label id="vb-formControl_15" for="tag_name" class="vb-formControlLabel">
                      <span class="vb-formControlLabel__text">
                        <div style="vertical-align: inherit;">
                          <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.item') }}</div>
                        </div>
                      </span>
                    </label>
                  </div>
                </legend>
                <div class="vb-formControl__formArea">
                  <input name="tag_name" type="hidden" value="">
                  <input name="tagId" type="hidden" value="">
                  <div class="tags-combobox    tags-combobox--with-division-tag">
                    <div class="tags-combobox__tagify-tag-container">

                    </div>
                    <div class="tags-combobox__tag-input-container">
                      <input id="tag_name" class="tags-combobox__tag-input " type="text" value="">
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>

            <div class="vb-formControl vb-mb100 vb-mr100">
              <fieldset class="vb-formControl__fieldset">
                <legend class="vb-formControl__legend">
                  <div class="vb-formControl__labelArea">
                    <label id="vb-formControl_15" for="tag_name" class="vb-formControlLabel">
                      <span class="vb-formControlLabel__text">
                        <div style="vertical-align: inherit;">
                          <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.Department') }}</div>
                        </div>
                      </span>
                    </label>
                  </div>
                </legend>
                <div class="vb-formControl__formArea">
                  <input name="tag_name" type="hidden" value="">
                  <input name="tagId" type="hidden" value="">
                  <div class="tags-combobox    tags-combobox--with-division-tag">
                    <div class="tags-combobox__tagify-tag-container">

                    </div>
                    <div class="tags-combobox__tag-input-container">
                      <input id="tag_name" class="tags-combobox__tag-input " type="text" value="">
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>

            <div class="vb-formControl vb-mb100 vb-mr100">
              <fieldset class="vb-formControl__fieldset">
                <legend class="vb-formControl__legend">
                  <div class="vb-formControl__labelArea">
                    <label id="vb-formControl_15" for="tag_name" class="vb-formControlLabel">
                      <span class="vb-formControlLabel__text">
                        <div style="vertical-align: inherit;">
                          <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.memoTag') }}</div>
                        </div>
                      </span>
                    </label>
                  </div>
                </legend>
                <div class="vb-formControl__formArea">
                  <input name="tag_name" type="hidden" value="">
                  <input name="tagId" type="hidden" value="">
                  <div class="tags-combobox    tags-combobox--with-division-tag">
                    <div class="tags-combobox__tagify-tag-container">

                    </div>
                    <div class="tags-combobox__tag-input-container">
                      <input id="tag_name" class="tags-combobox__tag-input " type="text" value="">
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>


            <span class="submit-button">
              <button class="vb-button vb-button--appearancePrimary background_color_button vb-mr100">
                <div style="vertical-align: inherit;">
                  <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.Narrowdown') }}</div>
                </div>
              </button>
              <button class="vb-button vb-button--appearanceTertiary">
                <div style="vertical-align: inherit;">
                  <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.clearConditios') }}</div>
                </div>
              </button>
            </span>
          </div>
        </div>

        <span class="gl_list_table___StyledSpan-sc-13gufbk-0 Zxpzp">
          <h2 tabindex="-1" class="sc-bcXHqe sc-gswNZR sc-eDvSVe sc-jSUZER sc-ftTHYK daAnco jMhPc chLGiP eHGTMz">
            <div style="vertical-align: inherit;">
              <div style="vertical-align: inherit;">2022 (current fiscal year)</div></div></h2>
              <div class="gl_list_table___StyledDiv-sc-13gufbk-1 ehIepD">
                <p class="sc-bcXHqe sc-gswNZR sc-eDvSVe btlTCD jMhPc">
                  <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">Displayed items </font>
                  <font style="vertical-align: inherit;">: </font>
                  </font>
                  <font style="vertical-align: inherit;">
                    <font style="vertical-align: inherit;">0</font>
                  </font>
                  <font style="vertical-align: inherit;">
                    </font>
                  </p>
                  <span class="vb-dropdownButton">
                    <span class="vb-withPopup">
                      <span class="vb-withPopup__contentWrapper">
                        <button type="button" aria-expanded="false" aria-controls="vb-withPopup_12__popup" aria-haspopup="true" class="vb-button vb-button--appearanceSecondary vb-button--rightIcon">
                          <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" class="vb-button__icon vb-button__icon--right" focusable="false" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M7 10l5 5 5-5z"></path></svg>
                          <font style="vertical-align: inherit;">
                            <font style="vertical-align: inherit;">export</font>
                          </font>
                        </button>
                      </span>
                    </span>
                  </span>
                </div>
              </span>

        <!-- new section added end -->
    
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('table.id')" prop="BillTypeId" sortable="custom" align="center" width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('accGeneralLedger.tblCol1')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.date }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('accGeneralLedger.tblCol2')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.NLAccount.Name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('accGeneralLedger.tblCol3')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.Description }}</span>
        </template>
      </el-table-column>
      <!--      <el-table-column :label="$t('Remark')" min-width="150px">-->
      <!--        <template slot-scope="scope">-->
      <!--          <span>{{ scope.row.Head.Remarks }}</span>-->
      <!--        </template>-->
      <!--      </el-table-column>-->
      <el-table-column :label="$t('accGeneralLedger.debit')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.IsDebit==1">{{ scope.row.NetAmount }}</span>
          <span v-else>0.00</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('accGeneralLedger.credit')" min-width="150px">
        <template slot-scope="scope">
          <span v-if="scope.row.IsDebit==0">{{ scope.row.NetAmount }}</span>
          <span v-else>0.00</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('accGeneralLedger.tblCol4')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.VatAmount }}</span>
        </template>
      </el-table-column>
    </el-table>

    <pagination :data="paginations" style="float:right;margin-top: 15px;" @pagination-change-page="searchLedger"/>

  </div>
</template>

<script>
import { getNominalAccounts, searchLedger } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import CountTo from 'vue-count-to'
var moment = require('moment')

export default {
  name: 'Employee',
  components: { pagination, CountTo },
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


      pickerOptions: {
          disabledDate(time) {
            return time.getTime() > Date.now();
          },
          shortcuts: [{
            text: 'Today',
            onClick(picker) {
              picker.$emit('pick', new Date());
            }
          }, {
            text: 'Yesterday',
            onClick(picker) {
              const date = new Date();
              date.setTime(date.getTime() - 3600 * 1000 * 24);
              picker.$emit('pick', date);
            }
          }, {
            text: 'A week ago',
            onClick(picker) {
              const date = new Date();
              date.setTime(date.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit('pick', date);
            }
          }]
        },
        value1: '',
        value2: '',

      tableKey: 0,
      data: null,
      paginations: null,
      employee_id: null,
      balance: null,
      debit: null,
      credit: null,
      shift_id: null,
      shifts: null,
      employeeList: null,
      datepicker: [],
      accountList: null,
      offDay: null,
      officeHours: null,
      leaveCategory: null,
      salarySetting: null,
      branch: null,
      employType: null,
      employeeRole: null,
      presentAddress: null,
      parmanentAddress: null,
      salarySettingField: false,
      list: null,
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
        startDate: '',
        start_date: moment().startOf('month').format('YYYY-MM-DD'),
        end_date: moment().endOf('month').format('YYYY-MM-DD'),
        nominal_account: null
      },
      dialogFormVisible: false,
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
        title: [{ required: true, message: 'title is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  created() {
    this.getNominalAccounts()
  },
  methods: {
    getNominalAccounts() {
      this.listLoading = true
      getNominalAccounts().then(response => {
        this.accountList = response.data.data
        setTimeout(() => {
          this.listLoading = false
          if (this.$route.params && this.$route.params.id) {
            this.temp.nominal_account = parseInt(this.$route.params.id)
            console.log(moment().endOf('month').format('YYYY-MM-DD'))
            this.searchLedger()
          }
        }, 1.5 * 1000)
      })
    },
    searchLedger(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.data = '{"start_date":"' + this.temp.start_date + '","end_date":"' + this.temp.end_date + '","nominal_account":"' + this.temp.nominal_account + '"}'
      searchLedger(this.data, page).then(response => {
        this.list = response.data.data
        this.paginations = response.data
        this.balance = response.data.extra.balance
        this.debit = response.data.extra.debit
        this.credit = response.data.extra.credit
        this.$notify({
          title: 'Generated',
          message: 'Successfully generated ',
          type: 'success',
          duration: 2000
        })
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
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
          this.temp.author = 'vue-element-admin'
          createArticle(this.temp).then(() => {
            this.list.unshift(this.temp)
            this.dialogFormVisible = false
            this.$notify({
              title: '成功',
              message: '创建成功',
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
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const tempData = Object.assign({}, this.temp)
          var data1 = '{"value":{"WarehouseId":1,"WarehouseName":"Default","Description":"aaa","BranchId":1},"action":"update","keyColumn":"WarehouseId","key":1,"table":null,"antiForgery":"","params":{}}'
          var data = '{"value":{"BillTypeId":' + tempData.BillTypeId + ',"BillTypeName":"' + tempData.BillTypeName + '","Description":"' + tempData.Description + '"},"action":"update","keyColumn":"BillTypeId","key":' + tempData.BillTypeId + ',"table":null,"antiForgery":"","params":{}}'
          console.log(data1)
          console.log(data)
          updateBillType(data).then(() => {
            for (const v of this.list) {
              if (v.BillTypeId === this.temp.BillTypeId) {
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

<style rel="stylesheet/scss" lang="scss" scoped>
  .panel-group {
    margin-top: 18px;
    .card-panel-col{
      margin-bottom: 32px;
    }
    .card-panel {
      height: 108px;
      cursor: pointer;
      font-size: 12px;
      position: relative;
      overflow: hidden;
      color: #666;
      background: #fff;
      box-shadow: 4px 4px 40px rgba(0, 0, 0, .05);
      border-color: rgba(0, 0, 0, .05);
      &:hover {
        .card-panel-icon-wrapper {
          color: #fff;
        }
        .icon-people {
          background: #40c9c6;
        }
        .icon-message {
          background: #36a3f7;
        }
        .icon-money {
          background: #f4516c;
        }
        .icon-shopping {
          background: #34bfa3
        }
      }
      .icon-people {
        color: #40c9c6;
      }
      .icon-message {
        color: #36a3f7;
      }
      .icon-money {
        color: #f4516c;
      }
      .icon-shopping {
        color: #34bfa3
      }
      .card-panel-icon-wrapper {
        float: left;
        margin: 14px 0 0 14px;
        padding: 16px;
        transition: all 0.38s ease-out;
        border-radius: 6px;
      }
      .card-panel-icon {
        float: left;
        font-size: 48px;
      }
      .card-panel-description {
        float: right;
        font-weight: bold;
        margin: 26px;
        margin-left: 0px;
        .card-panel-text {
          line-height: 18px;
          color: rgba(0, 0, 0, 0.45);
          font-size: 16px;
          margin-bottom: 12px;
        }
        .card-panel-num {
          font-size: 20px;
        }
      }
    }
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
.vb-formControl__fieldset {
    border: 0;
    margin: 0;
    padding: 0;
    min-inline-size: 0;
    max-width: 100%;
}

// new
.Zxpzp {
    display: flex;
    margin-top: 1rem;
    margin-bottom: 1rem;
    -webkit-box-pack: justify;
    justify-content: space-between;
}
.eHGTMz {
    color: rgb(37, 37, 37);
    font: bold 1rem / 1.5 -apple-system, BlinkMacSystemFont, "Helvetica Neue", "ヒラギノ角ゴ ProN", "Hiragino Kaku Gothic ProN", Arial, メイリオ, Meiryo, sans-serif;
}
.jMhPc {
    padding: 0px;
    display: block;
    text-align: inherit;
    overflow-wrap: break-word;
    border-radius: 0.25rem;
}
.daAnco {
    font: 0.875rem / 1.5 -apple-system, BlinkMacSystemFont, "Helvetica Neue", "ヒラギノ角ゴ ProN", "Hiragino Kaku Gothic ProN", Arial, メイリオ, Meiryo, sans-serif;
    color: rgb(37, 37, 37);
    margin: 0.5rem 0px 0px;
}
.ehIepD {
    display: flex;
}
.jMhPc {
    padding: 0px;
    display: block;
    text-align: inherit;
    overflow-wrap: break-word;
    border-radius: 0.25rem;
}
.btlTCD {
    font: 0.875rem / 1.5 -apple-system, BlinkMacSystemFont, "Helvetica Neue", "ヒラギノ角ゴ ProN", "Hiragino Kaku Gothic ProN", Arial, メイリオ, Meiryo, sans-serif;
    color: rgb(37, 37, 37);
    margin: 0.5rem 1rem 0px 0px;
}
.jMhPc {
    padding: 0px;
    display: block;
    text-align: inherit;
    overflow-wrap: break-word;
    border-radius: 0.25rem;
}
.vb-dropdownButton {
    display: inline-block;
}
.vb-withPopup {
    display: inline-block;
}
.vb-withPopup__contentWrapper {
    display: block;
}
.vb-button--rightIcon {
    padding-right: 2.75em;
    position: relative;
    text-align: left;
}
.vb-iconOnlyButton--appearanceSecondary, .vb-pagerButton, .vb-button--appearanceSecondary {
    background-color: #fff;
    color: #323232;
    border: 1px solid #dcdcdc;
    font-weight: bold;
}
.vb-listButton, .vb-tabButton, .vb-button {
    display: inline-block;
    margin: 0;
    padding: 0 1rem;
    text-align: center;
    text-decoration: none;
    box-sizing: border-box;
    min-width: 6rem;
    border-radius: 0.4em;
    border: 0;
    cursor: pointer;
    transition-duration: .2s;
    transition-property: background-color,color,box-shadow,border-color;
    font-family: "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
    font-size: .875rem;
    height: 2.25rem;
    vertical-align: middle;
    white-space: nowrap;
    line-height: calc(2.25rem - 2px);
}
.vb-button__icon--right {
    right: 0.625em;
}
.vb-button__icon {
    width: 1.5em;
    height: 1.5em;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
}
</style>

<style>
  .salesReport{
    background: #fcfdd6;
    padding: 15px 30px;
    border-radius: 5px;
    display: flex;
    height: 80px;
    justify-content: space-between;
  }
  .salesReport svg {
    width: 51px;
    height: 51px;
  }
  .salesReport .el-progress__text{
    font-size: 12px !important;
  }
  .salesReport .el-progress--circle .el-progress__text {
    top: 50%;
    left: -27%;
  }
  .text {
    font-size: 14px;
  }

  .item {
    margin-bottom: 18px;
  }
  .item2,.item3 {
    margin-bottom: 18px;
    margin-top: 10px;
  }

  .clearfix:before,
  .clearfix:after {
    display: table;
    content: "";
  }
  .clearfix:after {
    clear: both
  }

  .box-card {
    width: 100%;
    margin-bottom: 40px;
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

/* ------------- */

.vb-columnBase {
    box-sizing: border-box;
    padding: 1.5rem;
    background-color: #f7f5f5;
}
.inner .filter-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
}
.eHGTMz {
    color: rgb(37, 37, 37);
    font: bold 1rem / 1.5 -apple-system, BlinkMacSystemFont, "Helvetica Neue", "ヒラギノ角ゴ ProN", "Hiragino Kaku Gothic ProN", Arial, メイリオ, Meiryo, sans-serif;
}
.jMhPc {
    padding: 0px;
    display: block;
    text-align: inherit;
    overflow-wrap: break-word;
    border-radius: 0.25rem;
}


.filters-group {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
}
.vb-formControl {
    max-width: 100%;
}
.vb-mr100 {
    margin-right: 1rem;
}
.vb-mb100 {
    margin-bottom: 1rem;
}
.vb-formControl__labelArea {
    display: flex;
    align-items: flex-end;
    min-height: 1.5rem;
    margin-bottom: 0.25rem;
}
legend {
    display: block;
    width: 100%;
    padding: 0;
    margin-bottom: 20px;
    font-size: 21px;
    line-height: 40px;
    color: #333;
    border: 0;
    border-bottom: 1px solid #e5e5e5;
}
.vb-formControlLabel__text {
    display: inline-block;
    vertical-align: middle;
    overflow-wrap: break-word;
    color: #323232;
    font: normal 0.75rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
}
.vb-formControlLabel__text {
    display: inline-block;
    vertical-align: middle;
    overflow-wrap: break-word;
    color: #323232;
    font: normal 0.75rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
}
.contents-area {
    margin: 16px auto 12px;
    padding: 0;
    width: 1152px;
}


.vb-dropdownButton {
    display: inline-block;
}

.vb-withPopup {
    display: inline-block;
}
.vb-withPopup__contentWrapper {
    display: block;
}
.vb-button--appearanceTertiary.vb-button:not(.vb-button--leftIcon) {
    padding-left: 0.5rem;
}
.vb-button--appearanceTertiary {
    min-width: auto;
    background-color: rgba(0,0,0,0);
    color: #323232;
    font-weight: bold;
    border: 1px solid rgba(0,0,0,0);
}
.vb-button--rightIcon {
    padding-right: 2.75em;
    position: relative;
    text-align: left;
}
.vb-listButton, .vb-tabButton, .vb-button {
    display: inline-block;
    margin: 0;
    padding: 0 1rem;
    text-align: center;
    text-decoration: none;
    box-sizing: border-box;
    min-width: 6rem;
    border-radius: 0.4em;
    border: 0;
    cursor: pointer;
    transition-duration: .2s;
    transition-property: background-color,color,box-shadow,border-color;
    font-family: "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
    font-size: .875rem;
    height: 2.25rem;
    vertical-align: middle;
    white-space: nowrap;
    line-height: calc(2.25rem - 2px);
}

div {
    display: block;
}

.filter-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
}
.eHGTMz {
    color: rgb(37, 37, 37);
    font: bold 1rem / 1.5 -apple-system, BlinkMacSystemFont, "Helvetica Neue", "ヒラギノ角ゴ ProN", "Hiragino Kaku Gothic ProN", Arial, メイリオ, Meiryo, sans-serif;
}
.jMhPc {
    padding: 0px;
    display: block;
    text-align: inherit;
    overflow-wrap: break-word;
    border-radius: 0.25rem;
}
.cbJwHJ {
    font: 0.875rem / 1.5 -apple-system, BlinkMacSystemFont, "Helvetica Neue", "ヒラギノ角ゴ ProN", "Hiragino Kaku Gothic ProN", Arial, メイリオ, Meiryo, sans-serif;
    color: rgb(37, 37, 37);
    margin: 0px;
}
.vb-button__icon--right {
    right: 0.625em;
}
.vb-button__icon {
    width: 1.5em;
    height: 1.5em;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
}
svg {
    vertical-align: middle;
}
.vb-button--appearanceTertiary {
    min-width: auto;
    background-color: rgba(0,0,0,0);
    color: #323232;
    font-weight: bold;
    border: 1px solid rgba(0,0,0,0);
}
.vb-button--rightIcon {
    padding-right: 2.75em;
    position: relative;
    text-align: left;
}
.vb-listButton, .vb-tabButton, .vb-button {
    display: inline-block;
    margin: 0;
    padding: 0 1rem;
    text-align: center;
    text-decoration: none;
    box-sizing: border-box;
    min-width: 6rem;
    border-radius: 0.4em;
    border: 0;
    cursor: pointer;
    transition-duration: .2s;
    transition-property: background-color,color,box-shadow,border-color;
    font-family: "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
    font-size: .875rem;
    height: 2.25rem;
    vertical-align: middle;
    white-space: nowrap;
    line-height: calc(2.25rem - 2px);
}
.vb-button--appearanceTertiary {
    min-width: auto;
    background-color: rgba(0,0,0,0);
    color: #323232;
    font-weight: bold;
    border: 1px solid rgba(0,0,0,0);
}

.vb-button--appearanceTertiary {
    min-width: auto;
    background-color: rgba(0,0,0,0);
    color: #323232;
    font-weight: bold;
    border: 1px solid rgba(0,0,0,0);
}
.vb-button--rightIcon {
    padding-right: 2.75em;
    position: relative;
    text-align: left;
}
.vb-listButton, .vb-tabButton, .vb-button {
    display: inline-block;
    margin: 0;
    padding: 0 1rem;
    text-align: center;
    text-decoration: none;
    box-sizing: border-box;
    min-width: 6rem;
    border-radius: 0.4em;
    border: 0;
    cursor: pointer;
    transition-duration: .2s;
    transition-property: background-color,color,box-shadow,border-color;
    font-family: "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
    font-size: .875rem;
    height: 2.25rem;
    vertical-align: middle;
    white-space: nowrap;
    line-height: calc(2.25rem - 2px);
}
.filters-group {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
}
.vb-formControl {
    max-width: 100%;
}
.vb-mr100 {
    margin-right: 1rem;
}
.vb-mb100 {
    margin-bottom: 1rem;
}
.filters-group legend {
    font-size: inherit;
    border-bottom: none;
    margin-bottom: 0;
}
.vb-formControl__legend {
    padding: 0;
}
legend {
    display: block;
    width: 100%;
    padding: 0;
    margin-bottom: 20px;
    font-size: 21px;
    line-height: 40px;
    color: #333;
    border: 0;
    border-bottom: 1px solid #e5e5e5;
}
.vb-formControl__labelArea {
    margin-bottom: 0.25em;
}
.vb-formControl__labelArea {
    display: flex;
    align-items: flex-end;
    min-height: 1.5rem;
    margin-bottom: 0.25rem;
}
.filters-group label {
    margin-bottom: 0;
}
.vb-formControlLabel {
    display: inline-block;
}
label, input, button, select, textarea {
    font-size: 13px;
    font-weight: normal;
    line-height: 18px;
}
.vb-formControlLabel__text {
    display: inline-block;
    vertical-align: middle;
    overflow-wrap: break-word;
    color: #323232;
    font: normal 0.75rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
}

.filters-group .btn-group .btn.active {
    background-color: #f0eded;
    box-shadow: none;
}
.filters-group .btn-group button:first-of-type {
    border-radius: 0.4rem 0 0 0.4rem;
    border-width: 1px;
}
.filters-group .btn-group .btn {
    padding: 0 10px;
    height: 2.25rem;
    box-sizing: border-box;
    background-color: #fff;
    border: 1px solid #e9e7e7;
    border-radius: 0;
}
.btn-group .btn.active {
    background-color: #f0eded;
    box-shadow: 0px 3px 8px rgba(0,0,0,.2) inset;
    z-index: auto;
}
.btn-group .btn {
    padding: 4px 10px 4px;
    margin-bottom: 0;
    font-size: 13px;
    line-height: 18px;
    color: #333;
    text-align: center;
    text-shadow: 0 1px 1px rgba(255,255,255,.75);
    vertical-align: middle;
    background-color: #f7f5f5;
    border-color: rgba(0,0,0,.1) rgba(0,0,0,.1) fadein(rgba(0, 0, 0, 0.1), 15%);
    border: 1px solid #f0eded;
}
.btn.active, .btn:active {
    background-image: none;
    outline: 0;
    -webkit-box-shadow: inset 0 2px 4px rgba(0,0,0,.15), 0 1px 2px rgba(0,0,0,.05);
    -moz-box-shadow: inset 0 2px 4px rgba(0,0,0,.15),0 1px 2px rgba(0,0,0,.05);
    box-shadow: inset 0 2px 4px rgba(0,0,0,.15), 0 1px 2px rgba(0,0,0,.05);
}
.btn-group .btn {
    padding: 4px 10px 4px;
    margin-bottom: 0;
    font-size: 13px;
    line-height: 18px;
    color: #333;
    text-align: center;
    text-shadow: 0 1px 1px rgba(255,255,255,.75);
    vertical-align: middle;
    background-color: #f7f5f5;
    border-color: rgba(0,0,0,.1) rgba(0,0,0,.1) fadein(rgba(0, 0, 0, 0.1), 15%);
    border: 1px solid #f0eded;
}
.filters-group .btn-group button:last-of-type {
    border-radius: 0 0.4rem 0.4rem 0;
}
.filters-group .btn-group .btn {
    padding: 0 10px;
    height: 2.25rem;
    box-sizing: border-box;
    background-color: #fff;
    border: 1px solid #e9e7e7;
    border-radius: 0;
}
.btn-group>.btn+.btn {
    margin-left: -1px;
}
.filters-group legend {
    font-size: inherit;
    border-bottom: none;
    margin-bottom: 0;
}
.vb-formControl__legend {
    padding: 0;
}
legend {
    display: block;
    width: 100%;
    padding: 0;
    margin-bottom: 20px;
    font: 21px;
    line-height: 40px;
    color: #333;
    border: 0;
    border-bottom: 1px solid #e5e5e5;
}
.filters-group .vb-formControl .vb-formControl__labelArea {
    margin-bottom: 0.25em;
}
.vb-formControl__labelArea {
    display: flex;
    align-items: flex-end;
    min-height: 1.5rem;
    margin-bottom: 0.25rem;
}
.filters-group label {
    margin-bottom: 0;
}
.vb-formControlLabel__text {
    display: inline-block;
    vertical-align: middle;
    overflow-wrap: break-word;
    color: #323232;
    font: normal 0.75rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
}
.vb-select--widthMedium {
    width: 11rem;
}
.vb-select {
    display: inline-block;
    position: relative;
    min-width: 4rem;
    max-width: 100%;
}
.vb-select::before {
    border-bottom: 0.315em solid #323232;
    bottom: 50%;
    transform: translateY(-0.08em);
}
.vb-select::before, .vb-select::after {
    content: "";
    display: block;
    /* width: 0; */
    border-left: 0.1875em solid rgba(0,0,0,0);
    border-right: 0.1875em solid rgba(0,0,0,0);
    position: absolute;
    right: 0.5em;
    pointer-events: none;
    z-index: 1;
}
.vb-select::after {
    border-top: 0.315em solid #323232;
    top: 50%;
    transform: translateY(0.08em);
}
select::after {
    content: "";
    display: block;
    /* width: 0; */
    border-left: 0.1875em solid rgba(0,0,0,0);
    border-right: 0.1875em solid rgba(0,0,0,0);
    position: absolute;
    right: 0.5em;
    pointer-events: none;
    z-index: 1;
}
.vb-select__body {
    padding-right: 1rem;
    width: 100%;
    text-overflow: ellipsis;
}
.vb-textField, .vb-select__body, .vb-searchField .vb-searchField__input, .vb-textarea {
    height: 2.25rem;
    padding: 0 0.5rem;
    border: 1px solid #dcdcdc;
    border-radius: 0.4em;
    background-color: #fff;
    transition-duration: .2s;
    transition-property: border-color,background-color,color;
}
.vb-radio, .vb-checkbox, .vb-textField, .vb-select__body, .vb-searchField .vb-searchField__input, .vb-textarea {
    display: inline-flex;
    padding: 0;
    margin: 0;
    border: none;
    box-shadow: none;
    box-sizing: border-box;
    font: normal 0.875rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
    vertical-align: inherit;
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    -ms-appearance: none;
}
.vb-radio, .vb-checkbox, .vb-textField, .vb-select__body, .vb-searchField .vb-searchField__input, .vb-textarea {
    display: inline-flex;
    padding: 0;
    margin: 0;
    border: none;
    box-shadow: none;
    box-sizing: border-box;
    font: normal 0.875rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
    vertical-align: inherit;
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    -ms-appearance: none;
}
option {
    font: normal;
    display: block;
    white-space-collapse: collapse;
    text-wrap: nowrap;
    min-height: 1.2em;
    padding: 0px 2px 1px;
}
.vb-select::after {
    border-top: 0.315em solid #323232;
    top: 50%;
    transform: translateY(0.08em);
}
.vb-formControl__fieldset {
    border: 0;
    margin: 0;
    padding: 0;
    min-inline-size: 0;
    max-width: 100%;
}
fieldset {
    display: block;
    margin-inline-start: 2px;
    margin-inline-end: 2px;
    padding-block-start: 0.35em;
    padding-inline-start: 0.75em;
    padding-inline-end: 0.75em;
    padding-block-end: 0.625em;
    min-inline-size: min-content;
    border-width: 2px;
    border-style: groove;
    border-color: rgb(192, 192, 192);
    border-image: initial;
}
.filters-group legend {
    font: inherit;
    border-bottom: none;
    margin-bottom: 0;
}
.vb-formControl__legend {
    padding: 0;
}
legend {
    display: block;
    width: 100%;
    padding: 0;
    margin-bottom: 20px;
    font: 21px;
    line-height: 40px;
    color: #333;
    border: 0;
    border-bottom: 1px solid #e5e5e5;
}
.filters-group .vb-formControl .vb-formControl__labelArea {
    margin-bottom: 0.25em;
}
.vb-formControl__labelArea {
    display: flex;
    align-items: flex-end;
    min-height: 1.5rem;
    margin-bottom: 0.25rem;
}

.filters-group legend {
    font-size: inherit;
    border-bottom: none;
    margin-bottom: 0;
}
legend {
    display: block;
    width: 100%;
    padding: 0;
    margin-bottom: 20px;
    font-size: 21px;
    line-height: 40px;
    color: #333;
    border: 0;
    border-bottom: 1px solid #e5e5e5;
}
.vb-formControlLabel__text {
    display: inline-block;
    vertical-align: middle;
    overflow-wrap: break-word;
    color: #323232;
    font: normal 0.75rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
}
.cBaoHy:first-child {
    border-bottom-left-radius: 0.4em;
    border-top-left-radius: 0.4em;
    margin-left: 0px;
}
.cBaoHy {
    background-color: rgb(255, 255, 255);
    border: 1px solid rgb(233, 231, 231);
    box-sizing: border-box;
    cursor: pointer;
    display: inline-block;
    font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "ヒラギノ角ゴ ProN", "Hiragino Kaku Gothic ProN", Arial, メイリオ, Meiryo, sans-serif;
    font-size: 0.875rem;
    height: 2.25rem;
    line-height: 2.25rem;
    margin-left: -1px;
    min-width: 2.5rem;
    padding: 0px 0.75rem;
    transition-duration: 0.2s;
    transition-property: background-color, color, border-color;
    vertical-align: middle;
}
label, input, button, select, textarea {
    font-size: 13px;
    font-weight: normal;
    line-height: 18px;
}
.cBaoHy {
    background-color: rgb(255, 255, 255);
    border: 1px solid rgb(233, 231, 231);
    box-sizing: border-box;
    cursor: pointer;
    display: inline-block;
    font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "ヒラギノ角ゴ ProN", "Hiragino Kaku Gothic ProN", Arial, メイリオ, Meiryo, sans-serif;
    font-size: 0.875rem;
    height: 2.25rem;
    line-height: 2.25rem;
    margin-left: -1px;
    min-width: 2.5rem;
    padding: 0px 0.75rem;
    transition-duration: 0.2s;
    transition-property: background-color, color, border-color;
    vertical-align: middle;
}
.cBaoHy[aria-pressed="true"] {
    background-color: rgb(240, 237, 237);
}
.cBaoHy:last-child {
    border-bottom-right-radius: 0.4em;
    border-top-right-radius: 0.4em;
}
.vb-formControl__fieldset {
    border: 0;
    margin: 0;
    padding: 0;
    min-inline-size: 0;
    max-width: 100%;
}
.filters-group legend {
    font-size: inherit;
    border-bottom: none;
    margin-bottom: 0;
}
.vb-formControl__legend {
    padding: 0;
}
.filters-group .vb-formControl .vb-formControl__labelArea {
    margin-bottom: 0.25em;
}
.vb-formControl__labelArea {
    display: flex;
    align-items: flex-end;
    min-height: 1.5rem;
    margin-bottom: 0.25rem;
}
.vb-formControlLabel__text {
    display: inline-block;
    vertical-align: middle;
    overflow-wrap: break-word;
    color: #323232;
    font: normal 0.75rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
}
input {
    height: 18px;
}
input, textarea {
    padding: 4px;
    box-shadow: inset 0 1px 1px rgba(0,0,0,.075);
    -webkit-transition: border linear .2s,box-shadow linear .2s;
    transition: border linear .2s,box-shadow linear .2s;
}
input, textarea, select {
    display: inline-block;
    font-size: 13px;
    line-height: 18px;
    color: #555;
    background-color: #fff;
    border: 1px solid #ccc;
    border-radius: 3px;
}
.filters-group .tags-combobox {
    display: inline-block;
    height: 36px;
    min-width: 11em;
    margin: 0;
    border-radius: 0.4em;
    border: 1px solid #e9e7e7;
    box-sizing: border-box;
    vertical-align: top;
}
.tags-combobox {
    border-radius: 4px;
    min-height: 26px;
    box-shadow: inset 0 1px 1px rgba(0,0,0,.075);
    border: 1px solid #f0eded;
    background: #fff;
    font-size: 12px;
    text-align: left;
    color: #323232;
}

.filters-group .tags-combobox .tags-combobox__tagify-tag-container {
    min-width: 11rem;
}
.tags-combobox .tags-combobox__tagify-tag-container {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
}
.tags-combobox {
    border-radius: 4px;
    min-height: 26px;
    box-shadow: inset 0 1px 1px rgba(0,0,0,.075);
    border: 1px solid #f0eded;
    background: #fff;
    font-size: 12px;
    text-align: left;
    color: #323232;
}
.filters-group .tags-combobox .tags-combobox__tag-input-container {
    height: 34px;
}
.tags-combobox .tags-combobox__tag-input-container {
    width: 100%;
    display: inline-block;
    box-sizing: border-box;
}
.filters-group .tags-combobox .tags-combobox__tag-input-container .tags-combobox__tag-input {
    height: 34px;
    width: 11rem;
}
.tags-combobox .tags-combobox__tag-input-container input {
    width: 100%;
    height: 26px;
    margin: 0;
    padding: 4px;
    border: none;
    box-shadow: none;
    box-sizing: border-box;
}
.filters-group .tags-combobox .tags-combobox__tag-input-container .tags-combobox__tag-input {
    height: 34px;
    width: 11rem;
}
.filters-group .submit-button {
    margin-bottom: 1rem;
}
.vb-mr100 {
    margin-right: 1rem;
}
.vb-iconOnlyButton--appearancePrimary, .vb-button--appearancePrimary {
    border: 0;
    font-weight: bold;
}
.vb-listButton, .vb-tabButton, .vb-button {
    display: inline-block;
    margin: 0;
    padding: 0 1rem;
    text-align: center;
    text-decoration: none;
    box-sizing: border-box;
    min-width: 6rem;
    border-radius: 0.4em;
    border: 0;
    cursor: pointer;
    transition-duration: .2s;
    transition-property: background-color,color,box-shadow,border-color;
    font-family: "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
    font-size: .875rem;
    height: 2.25rem;
    vertical-align: middle;
    white-space: nowrap;
    line-height: calc(2.25rem - 2px);
}
.vb-iconOnlyButton--appearancePrimary, .vb-button--appearancePrimary {
    border: 0;
    font-weight: bold;
}
.vb-listButton, .vb-tabButton, .vb-button {
    display: inline-block;
    margin: 0;
    padding: 0 1rem;
    text-align: center;
    text-decoration: none;
    box-sizing: border-box;
    min-width: 6rem;
    border-radius: 0.4em;
    border: 0;
    cursor: pointer;
    transition-duration: .2s;
    transition-property: background-color,color,box-shadow,border-color;
    font-family: "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
    font-size: .875rem;
    height: 2.25rem;
    vertical-align: middle;
    white-space: nowrap;
    line-height: calc(2.25rem - 2px);
}
.vb-iconOnlyButton--appearancePrimary, .vb-button--appearancePrimary {
    border: 0;
    font-weight: bold;
}
/* ------------------- */
.vb-withSideContent__sideContent {
    flex-shrink: 0;
}
.cimvEv {
    font: inherit;
}
.gqApFk {
    font: 0.875rem / 1.5 -apple-system, BlinkMacSystemFont, "Helvetica Neue", "ヒラギノ角ゴ ProN", "Hiragino Kaku Gothic ProN", Arial, メイリオ, Meiryo, sans-serif;
    color: rgb(37, 37, 37);
    margin: 0px 0px 0.5rem;
}
.vb-formControlLabel {
    display: inline-block;
}
label, input, button, select, textarea {
    font-size: 13px;
    font-weight: normal;
    line-height: 18px;
}
.vb-formControlLabel__text {
    display: inline-block;
    vertical-align: middle;
    overflow-wrap: break-word;
    color: #323232;
    font: normal 0.75rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
}
.vb-ml100 {
    margin-left: 1rem;
}
.vb-withSideContent__sideContent {
    flex-shrink: 0;
}
.vb-select--widthFull {
    width: 100%;
}
.vb-select {
    display: inline-block;
    position: relative;
    min-width: 4rem;
    max-width: 120px;
}
.vb-withSideContent {
    display: flex;
    justify-content: space-between;
}

.vb-select__body {
    padding-right: 1rem;
    width: 100%;
    text-overflow: ellipsis;
}
.vb-textField, .vb-select__body, .vb-searchField .vb-searchField__input, .vb-textarea {
    height: 2.25rem;
    padding: 0 0.5rem;
    border: 1px solid #dcdcdc;
    border-radius: 0.4em;
    background-color: #fff;
    transition-duration: .2s;
    transition-property: border-color,background-color,color;
}
.vb-radio, .vb-checkbox, .vb-textField, .vb-select__body, .vb-searchField .vb-searchField__input, .vb-textarea {
    display: inline-flex;
    padding: 0;
    margin: 0;
    border: none;
    box-shadow: none;
    box-sizing: border-box;
    font: normal 0.875rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
    vertical-align: inherit;
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    -ms-appearance: none;
}
/* option {
    div-weight: normal;
    display: block;
    white-space-collapse: collapse;
    text-wrap: nowrap;
    min-height: 1.2em;
    padding: 0px 2px 1px;
} */
.vb-select::before {
    border-bottom: 0.315em solid #323232;
    bottom: 50%;
    transform: translateY(-0.08em);
}
.vb-select::before, .vb-select::after {
    content: "";
    display: block;
    width: 0;
    border-left: 0.1875em solid rgba(0,0,0,0);
    border-right: 0.1875em solid rgba(0,0,0,0);
    position: absolute;
    right: 0.5em;
    pointer-events: none;
    z-index: 1;
}





</style>
