<template>
  <div class="app-container">
      <div v-if="!pageid && !pdfPage"><!-- main page -->
        <h1 class="contents-header__title" style=" margin-bottom: 10px;">{{ $t('purchaseNew.title') }}</h1>
        <p class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('purchaseNew.tag') }}</p>
        <div class="filter-container" style="float: left;">
            <el-button class="filter-item background_color_button"
            style="margin-left: 10px; padding: 17px; margin-right: 15px; color: white;"
            icon="el-icon-circle-plus" @click="handleCreate2">{{ $t('table.create') }}</el-button>
        </div>
          <div v-if="device == 'mobile'"><br/><br/><br></div>
        <div class="filter-container" v-bind:class = "(device !== 'mobile') ? 'SearchSectionFordesktop' : 'SearchSectionForMobile'" >
        
          <div class="filter-container" v-bind:class = "(device !== 'mobile') ? 'SearchSectionFordesktop' : 'SearchSectionForMobile'" style=" margin-left: 10px;">
              <el-select v-model="statusSearchValue" :placeholder="$t('select status')">
                <el-option
                v-for="item in statusSearchOptions"
                :key="item.value"
                :label="$t(item.label)"
                :value="item.value">
                </el-option>
              </el-select>
            </div>
              
          
          <div class="filter-container" v-bind:class = "(device !== 'mobile') ? 'SearchSectionFordesktop' : 'SearchSectionForMobile'" style=" margin-left: 10px;">
              <el-select v-model="searchValue" :placeholder="$t('QuotationSearchSection.select')">
                <el-option
                v-for="item in searchOptions"
                :key="item.value"
                :label="$t('QuotationSearchSection.' + item.label)"
                :value="item.value">
                </el-option>
              </el-select>
            </div>

            

          <div v-if="searchValue === 'Search conditions'" class="filter-container" v-bind:class = "(device !== 'mobile') ? 'SearchSectionFordesktop' : 'SearchSectionForMobile'"  style="  margin-left: 10px;" >
            <div class="block">
              <el-date-picker
              v-model="dateFrom"
              type="date"
              :placeholder="$t('QuotationSearchSection.Pickaday')"
              value-format="yyyy-MM-dd">
              </el-date-picker>
            </div>
            {{ $t('QuotationSearchSection.to') }}
            <div class="block">
              <el-date-picker
              v-model="dateTo"
              type="date"
              :placeholder="$t('QuotationSearchSection.Pickaday')"
              value-format="yyyy-MM-dd">
              </el-date-picker>
            </div>
            <el-button @click="filterDataByDate" class="background_color_button" v-bind:class = "(device !== 'mobile') ? 'SearchSectionFordesktop' : 'SearchSectionForMobile'">{{ $t('QuotationSearchSection.search') }}</el-button>
          </div>
          <div>
          <el-button v-if="searchValue != 'Search conditions'" @click="filterData" class="background_color_button" v-bind:class = "(device !== 'mobile') ? 'SearchSectionFordesktop' : 'SearchSectionForMobile'" style=" margin-left: 10px;">{{ $t('QuotationSearchSection.search') }}</el-button>
        </div>
        </div>
      <el-table v-loading="listLoading" :key="tableKey" :data="list.data" border fit
           highlight-current-row style="width: 100%;" @sort-change="sortChange">
          <el-table-column :label="$t('salesRequest.suppliers')" min-width="250px">
            <template slot-scope="scope">
              <span @click="PurchaseOrderHandleView(scope.row, scope.row.id)" class="block-link">{{ scope.row.customer.name
              }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('salesRequest.amountOfMoney')" min-width="100%" prop="grand_total">
            <template slot-scope="scope">
              <span @click="PurchaseOrderHandleView(scope.row, scope.row.id)" class="block-link">{{ scope.row.grand_total | money }}
              </span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('salesRequest.dateOfIssue')" min-width="100%">
            <template slot-scope="scope">
              <span @click="PurchaseOrderHandleView(scope.row, scope.row.id)" class="block-link">{{ scope.row.date }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('salesRequest.dueDate')" min-width="100%" prop="buying_price">
            <template slot-scope="scope">
              <span @click="PurchaseOrderHandleView(scope.row, scope.row.id)" class="block-link">{{
                scope.row.payment_deadline_date }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('salesRequest.status')" min-width="100%">
            <template slot-scope="scope">
              <el-select v-model="scope.row.status" placeholder="Select" @change="changestatus(scope.row, scope.row.status)"
                size="mini">
                <el-option v-for="item in options" :key="item.value" :label="$t(item.label)" :value="item.value"
                  :disabled="is_disabled(item.value, scope.row.status)">
                </el-option>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column :label="$t('table.actions')" align="center" width="80" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-col type="" size="mini" @click="scope"><el-col :span="12">
                  <el-dropdown trigger="click">
                    <span class="el-dropdown-link">
                      <i class="el-icon-more"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item v-if="scope.row.type_status != 'orderRecived'" icon="el-icon-edit"><span
                          @click="handleEdit2(scope.row)"><samp style="color: gray">{{ $t('table.edit')
                          }}</samp></span></el-dropdown-item>
                      
                      <el-dropdown-item>
                        <span class="block-link" @click = "handleTopdf(scope.row.id)"><i class="el-icon-upload"></i><samp style="color: gray">{{ $t('table.pdf') }}</samp></span>
                      </el-dropdown-item>

                      <el-dropdown-item icon="el-icon-copy-document"><samp style="color: gray">{{ $t('table.copy')
                      }}</samp></el-dropdown-item>
                    <el-dropdown-item style="color:#f56c6c" icon="el-icon-delete-solid">
                         <span @click="warningDeleteDialogVisible(scope.row)">
                          <samp style="color: red">{{ $t('purchaseNew.PleaseDeleteIt') }}</samp>
                         </span>
                      </el-dropdown-item>

                    </el-dropdown-menu>
                  </el-dropdown>
                </el-col>
              </el-col>
            </template>
          </el-table-column>

      </el-table>

        <p v-bind:class = "(device !== 'mobile') ? 'split-para' : 'split-para-mobile'">{{ $t('table.totalAmount') }} <span>{{ sumTotal | money }}</span></p>
      
        <pagination :data="list" style="float:right;margin-top: 15px;" @pagination-change-page="loadData" />
      </div><!-- end of main page -->
      <div v-if="pageid">
        <create-purchase-order @handleDialogClose="handleDialogClose" :token="product_query.token"
          :editproduct="editproduct" :product="selectedprodct" :purchaseOrderToPdfDownload="purchaseOrderToPdfDownload"
          :purchaseOrderId="purchaseOrderId" />
      </div>

      <div v-if="pdfPage">
        <sales-view :pdfRowId="pdfRowId" @handleDialogClose="handleDialogClose"/>
      </div>

    <el-dialog v-if="device !== 'mobile'"
      :title="$t('inventoryUnitOfMeasure.Warning_title')"
      :visible.sync="warningDeleteDialog"
      width="40%"
      center>
      <h3>{{ $t('inventoryUnitOfMeasure.Warning_Areyousure') }}</h3>
      <span>{{ $t('inventoryUnitOfMeasure.Warning_p_massage') }}</span>
      <span slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" @click="warningDeleteDialog = false">{{ $t('inventoryUnitOfMeasure.Warning_Cancel') }}</el-button>
        <el-button type="danger" @click="handleDelete(deleteRowData)">{{ $t('inventoryUnitOfMeasure.Warning_Yesdeleteit') }}</el-button>
      </span>
    </el-dialog>

    <el-dialog v-if="device == 'mobile'"
      :title="$t('inventoryUnitOfMeasure.Warning_title')"
      :visible.sync="warningDeleteDialog"
      width="90%"
      center>
      <h3>{{ $t('inventoryUnitOfMeasure.Warning_Areyousure') }}</h3>
      <span>{{ $t('inventoryUnitOfMeasure.Warning_p_massage') }}</span>
      <span slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" @click="warningDeleteDialog = false">{{ $t('inventoryUnitOfMeasure.Warning_Cancel') }}</el-button>
        <el-button type="danger" @click="handleDelete(deleteRowData)">{{ $t('inventoryUnitOfMeasure.Warning_Yesdeleteit') }}</el-button>
      </span>
    </el-dialog>
  

    </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { deleteSale, getSalesData } from '@/api/sales'

import waves from '@/directive/waves' // Waves directive
import CountTo from 'vue-count-to'
import { parseTime, money } from '@/utils'
import pagination from 'laravel-vue-pagination'
import { getToken } from '@/utils/auth'
import { postJson, getPage } from '@/api/general'
// import AddProductNew from '@/views/components/CreateQuotation'
import CreatePurchaseOrder from '../components/CreatePurchaseOrder.vue'
import SalesView from '../sales/SalesView.vue'
export default {
  name: 'Product',
  // components: { CountTo, pagination, AddProductNew, CreatePurchaseOrder },
  components: { CountTo, pagination, CreatePurchaseOrder, SalesView },
  directives: { waves },
  filters: {
    statusFilter(status) {
      const statusMap = {
        published: 'success',
        draft: 'info',
        deleted: 'danger'
      }
      return statusMap[status]
    },
    money
  },
  data() {
    return {
      pdfPage:0,
      warningDeleteDialog:false,
      deleteRowData:null,
      sumTotal:'',
      customSearch:'',
      searchData: {   
        type: 'purchase',
      duration: 'lastmonth',
      status: 'all'
      },
      searchOptions: [{
          value: 'lastmonth',
          label: 'last1months'
        }, {
          value: '6month',
          label: 'last6months'
        }, {
          value: 'year',
          label: '_2023'
        }, {
          value: 'Search conditions',
          label: 'Customsearch'
        }],  
      statusSearchOptions:[
        {
          value: 'all',
          label: 'table.All'
        },  
        {
        value: 'draft',
        label: 'salesStatus.draft',
        disable: false
      }, {
        value: 'ordered',
        label: 'salesStatus.ordered',
        disable: false
      }, {
        value: 'canceled',
        label: 'salesStatus.canceled',
        disable: false
      }, {
        value: 'converttodeliverynote',
        label: 'salesStatus.converttodeliverynote',
        disable: false
      },
      ], 
      statusSearchValue:'all',

      searchValue: 'lastmonth',
        dateFrom: '',
        dateTo: '',
      purchaseOrderId: '',
      previous_row_status: 'draft',
      branch_warehouse_selected: 0,
      temp: {
        branch_id: null,
        warehouse_id: null,
      },
      editproduct: false,
      options: [ {
        value: 'draft',
        label: 'salesStatus.draft',
        disable: false
      }, {
        value: 'ordered',
        label: 'salesStatus.ordered',
        disable: false
      }, {
        value: 'canceled',
        label: 'salesStatus.canceled',
        disable: false
      }, {
        value: 'converttodeliverynote',
        label: 'salesStatus.converttodeliverynote',
        disable: false
      },],
      value: 'draft',
      editproduct: false,
      selectedprodct: {},
      showaddproductdialog: false,
      activeName: 1,
      search: '',
      pageid: 0,
      attributes: [],
      tableKey: 0,
      extra: {
        total_buying_price: 0,
        total_selling_price: 0,
        total_mrp: 0
      },
      selectedcatagory: null,
      list: {},
      total: 0,
      listLoading: true,
      listQuery: {
        page: 1,
        limit: 10,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: '+ProductId'
      },
      units: [],
      selectedunit: 1,
      dialogFormVisible: false,
      dialogStatus: '',
      product_query: {
        token: getToken(),
        search: '',
        page: null,
      },
      merchant: {
        id: null,
        name: null,
      },
      warehouses: [],
      branches: [],
      catagories: [

      ],
      backupinvoice: {},
      copy_raw: {},
      dialog_selectbranch: false
    }
  },
  computed: {
    ...mapGetters([
      'device'
    ])
  },
  created() {
    this.searchData = {
      type: 'purchase',
      duration: 'lastmonth',
      status: 'all'
    }
    this.loadData()
  },

  mounted: function () {

  },
  methods: {
    warningDeleteDialogVisible(row){
      console.log("warningDeleteDialogVisible id",row)
      if(row){
        this.warningDeleteDialog = true
        this.deleteRowData = row
      }
    },

    // branchselected() {
    //   this.temp.branch_id = this.temp.branch_id
    //   this.temp.warehouse_id = this.temp.warehouse_id
    // },
    is_disabled(status_me, type_status) {
      var x = { draft: false, sent: false, mistake: false, orderRecived: false }
      x.draft = (type_status == 'orderReceived' || type_status == 'sent') ? true : false
      x.sent = (type_status == 'orderReceived' || type_status == 'mistake') ? true : false
      x.mistake = type_status == 'orderReceived' ? true : false
      x.orderRecived = type_status == 'sent' ? false : true
      console.log(x, status_me)
      return x[status_me]
    },
    sync_options(type_status) {
      var rt = [...this.options]
      var result = []
      var x = { draft: false, sent: false, mistake: false, orderRecived: false }
      x.draft = (type_status == 'orderReceived' || type_status == 'sent') ? true : false
      x.sent = (type_status == 'orderReceived' || type_status == 'mistake') ? true : false
      x.mistake = type_status == 'orderReceived' ? true : false
      x.orderRecived = type_status == 'sent' ? false : true

      for (var k in rt) {
        rt[k].disable = x[this.options[k].value]
        result.push({ ...rt[k] }) 
      }
      return result //ar
    },

    changestatus(raw, status, f_time = 1) {
      console.log('change = ', f_time, status, raw.status)
      raw.status = "..sync"
      this.previous_row_status = this.backupinvoice[raw.id].status
      if (f_time && status == 'orderRecived') {
        this.copy_raw = raw
        this.temp = {
          branch_id: null,
          warehouse_id: null,
        }
        this.branch_warehouse_selected = 0;
        this.dialog_selectbranch = true
        return
      }

      var data = {
        convert_type: raw.type,
        id: raw.id,
        status: status
      }
      if (!f_time) {
        data.branch_id = this.temp.branch_id
        data.warehouse_id = this.temp.warehouse_id
      }
      postJson('sales/change_status', data).then(res => {
        console.log(res.data)
        if (res.data.status) {
          raw.status = status
          this.backupinvoice[raw.id].status = status
        }
        else {
          raw.status = this.previous_row_status
        }
        this.$notify({
          title: this.$t('receiveOrder.ChangingStatus'),
          message: this.$t('receiveOrder.success'),
          type: res.data.status ? 'success' : 'error',
          duration: 2000
        })
      })
    },

    loadData(page) {

      if (typeof page === 'undefined') {
        page = 1
      }

      var query = 'page=' + page + '&'

      for (var k in this.searchData) {
        query = query + k + "=" + this.searchData[k] + "&"
      }

      getSalesData(query).then(res => {
        console.log(res.data)
        this.list = res.data.data.sales
        var a = {}
        for (var k in this.list.data) {
          a[this.list.data[k].id] = { ...this.list.data[k] }
        }
        this.sumTotal = res.data.data.total.total
        this.backupinvoice = { ...a }
        this.listLoading = false
      })
    },

    filterDataByDate() {
      console.log("filterDataByDate")
      this.searchData = {
        type: 'purchase',
        fromDate: this.dateFrom,
        toDate: this.dateTo,
        status: this.statusSearchValue
      }
      this.loadData()
    },

    filterData() {
      this.searchData = {
        type: 'purchase',
        duration: this.searchValue,
        status: this.statusSearchValue
      }
      this.loadData()
    },

    handleCreate2() {
      this.editproduct = false
      this.pageid = 1
      this.selectedproduct = {
        selectedCustomer: null,
        selectedMerchant: null,
        date: this.$store.getters.createInvoiceDate,
        invoiceNumber: '',
        purchaseOrder: '',
        amountAre: ''
      }
      this.showaddproductdialog = true
    },
    handleEdit2(rw) {
      this.showaddproductdialog = true
      this.editproduct = true
      this.pageid = 1
      this.selectedprodct = { ...rw }
    },

    PurchaseOrderHandleView(rw, id) {
      this.showaddproductdialog = true
      this.editproduct = true
      this.pageid = 1
      this.selectedprodct = { ...rw }
      this.purchaseOrderId = id
    },

    topdf(saleid) { this.$router.push({ path: this.redirect || '/sales/sales-list/view/' + saleid }) },
   
    handleTopdf(id){
      console.log('pdf id',id)
      this.pdfRowId = id
      this.showaddproductdialog=true
      this.pdfPage = 1
    },
   
    handleDialogClose(val){
      this.showaddproductdialog=false
      this.pageid = 0
      this.pdfPage = 0
      this.editproduct=false
      this.filterData()
      if(val && val > 0){
        this.pdfRowId = val
        this.pdfPage = 1
      }
    },
    
    handleFilter() {
      this.listQuery.page = 1
      this.getProduct()
    },
    sortChange(data) {
      const { prop, order } = data
      if (prop === 'ProductId') {
        this.sortByID(order)
      }
    },
    sortByID(order) {
      if (order === 'ascending') {
        this.listQuery.sort = '+ProductId'
      } else {
        this.listQuery.sort = '-ProductId'
      }
      this.handleFilter()
    },
    resetTemp() {
      this.temp = {
      }
      this.selectedcatagory = null
    },
    handleDelete(row) {
      deleteSale(row.id).then(() => {
        this.loadData()
        this.$notify({
          title: this.$t('salesQuotation.Delete'),
          message: this.$t('salesQuotation.SuccessfullyDeleted'),
          type: 'success',
          duration: 2000
        })
      })
      this.warningDeleteDialog = false
    },
  }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.panel-group {
  margin-top: 18px;

  .card-panel-col {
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
    box-shadow: 4px 4px 40px rgba(100, 139, 212, 0.27);
    border-color: rgba(41, 41, 41, 0.97);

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
</style>

<style scoped>
.wrapper-products {
  /* margin: 220px auto; */
  padding: 20px 20px 10px 10px;
  background-color: #fff;
  border-radius: 15px;
  /* box-shadow: 1px 1px 5px #cbced1, -1px -1px 5px rgb(231, 229, 229); */
  /* box-shadow: 1px 1px 5px #cbced1, -1px -1px 5px rgb(231, 229, 229); */
  box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
  transition: all .3s cubic-bezier(0, 0, .5, 1);

}

.wrapper-products:hover {
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01, 1.01, 1.01);
  /* transition: all .3s cubic-bezier(0,0,.5,1); */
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

.block-link {
  display: block;
  cursor: pointer;
}

.split-para { 
  display:block;
  margin:10px; 
  font-weight: bold; 
  color: gray;
}
.split-para span { 
  display:block;
  float:right;
  width:64%;
  margin-left:10px;
  }

  .split-para-mobile { 
  display:block;
  margin:10px; 
  font-weight: bold; 
  color: gray;
}
.split-para-mobile span { 
  display:block;
  float:right;
  text-align: right;
  width:44%;
  margin-left:10px;
  }
  .SearchSectionFordesktop{
    float: right; 
    display: flex;
    margin-left: 10px;
    
  }
  .SearchSectionForMobile{
    float: left; 
    margin-top: 10px;
  }
  .warningDeleteDialogDesktop{ 
    width: 40%;
  }
  .warningDeleteDialogMobile{ 
    width: 90%;
  }

</style>
