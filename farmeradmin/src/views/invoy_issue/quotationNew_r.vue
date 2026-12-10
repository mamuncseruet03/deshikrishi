<template>
  <div class="app-container">
      <div v-if="!pageid && !pdfPage"><!-- main page -->
        <h1 class="contents-header__title">{{ $t('salesQuotation.title') }}</h1>
        <p class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('salesQuotation.tag') }}</p>
        <div class="filter-container" style="float: left;">   
          <el-button class="filter-item background_color_button" style="margin-left: 10px; padding: 17px; margin-right: 15px; color: white;"  icon="el-icon-circle-plus" @click="handleCreate2">{{ $t('salesRequest.create') }}</el-button>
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

        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="list.data"
          border
          fit
          highlight-current-row
          style="width: 100%;"
          @sort-change="sortChange">
       
          <el-table-column  :label="$t('salesRequest.suppliers')" min-width="250px">
            <template slot-scope="scope">
              <span @click="quotationHandleView(scope.row, scope.row.id)"  class="block-link">
              <span>{{ scope.row.customer.name }}</span>
            </span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('salesRequest.amountOfMoney')" min-width="100%" prop="grand_total">
            <template slot-scope="scope">
              <span @click="quotationHandleView(scope.row, scope.row.id)" class="block-link">{{ scope.row.grand_total | money }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('salesRequest.dateOfIssue')" min-width="100%">
            <template slot-scope="scope">
              <span @click="quotationHandleView(scope.row, scope.row.id)" class="block-link">{{ scope.row.date != null ? scope.row.date : '' }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('salesRequest.dueDate')" min-width="100%" prop="buying_price">
            <template slot-scope="scope">
              <span @click="quotationHandleView(scope.row, scope.row.id)" class="block-link">{{ scope.row.payment_deadline_date }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('salesRequest.status')" min-width="100%">
          <template slot-scope="scope">
            <el-select v-model="scope.row.status" placeholder="Select" @change="changestatus(scope.row, scope.row.status)" size="mini">
      <el-option
        v-for="item in sync_options(scope.row.status)"
        :key="item.value"
        :label="$t(item.label)"
        :value="item.value"
        :disabled="item.disable">
      </el-option>
    </el-select>
          </template>
        </el-table-column>
          <el-table-column
          :label="$t('table.actions')"
          align="center"
          width="80"
          class-name="small-padding fixed-width"
        >
          <template slot-scope="scope">
            <el-col type="" size="mini" @click="scope"
              ><el-col :span="12">
                <el-dropdown trigger="click">
                  <span class="el-dropdown-link">
                    <i class="el-icon-more"></i>
                  </span>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item
                      ><span class="block-link" @click = "handleEdit2(scope.row)"><i class="el-icon-edit"></i><samp style="color: gray">{{ $t('table.edit') }}</samp></span></el-dropdown-item
                    >

                      <!-- <el-dropdown-item>
                        <span class="block-link" @click = "topdf(scope.row.id)"><i class="el-icon-upload"></i><samp style="color: gray">{{ $t('table.pdf') }}</samp></span>
                      </el-dropdown-item> -->

                      <el-dropdown-item>
                        <span class="block-link" @click = "handleTopdf(scope.row.id)"><i class="el-icon-upload"></i><samp style="color: gray">{{ $t('table.pdf') }}</samp></span>
                      </el-dropdown-item>

                    <el-dropdown-item icon="el-icon-copy-document"
                      ><samp style="color: gray">{{ $t('table.copy') }}</samp></el-dropdown-item
                    >
                    <el-dropdown-item icon="el-icon-connection"
                      ><span @click = "convert2req(scope.row.id)"><samp style="color: gray">{{ $t('salesRequest.conToInv') }}</samp></span></el-dropdown-item
                    >
                    <el-dropdown-item icon="el-icon-connection"
                      ><span @click = "convert2del(scope.row.id)"><samp style="color: gray">{{ $t('table.convSlip') }}</samp></span></el-dropdown-item
                    >
                    <el-dropdown-item  style="color: red; background-image: red;" icon="el-icon-delete-solid"
                      >
                       <span @click="warningDeleteDialogVisible(scope.row)">
                      <samp >{{ $t('salesQuotation.Delete') }}</samp>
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
        <pagination :data="list" style="float:right;margin-top: 15px;" @pagination-change-page="loadData"/>
      </div><!-- end of main page -->
      <div v-if="pageid" >
        <AddProductNew @handleDialogClose="handleDialogClose" :token="product_query.token" :editproduct="editproduct" :product="selectedprodct"  :convert="convert" :quotationToPdfDownload="quotationToPdfDownload" :quotationId="quotationId" :convert2req="convert2req"></AddProductNew><!--:dialogShow="showaddproductdialog" @handleDialogClose="handleDialogClose"-->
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

    <!-- <el-dialog
      :title="$t('inventoryUnitOfMeasure.Warning_title')"
      :visible.sync="warningDeleteDialog"
      :width="widthValue"
      center>
      <h3>{{ $t('inventoryUnitOfMeasure.Warning_Areyousure') }}</h3>
      <span>{{ $t('inventoryUnitOfMeasure.Warning_p_massage') }}</span>
      <span slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" @click="warningDeleteDialog = false">{{ $t('inventoryUnitOfMeasure.Warning_Cancel') }}</el-button>
        <el-button type="danger" @click="handleDelete(deleteRowData)">{{ $t('inventoryUnitOfMeasure.Warning_Yesdeleteit') }}</el-button>
      </span>
    </el-dialog> -->
  
    </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { deleteSale, getSale, getSalesData} from '@/api/sales'
import { getShopProduct, getProduct, createProduct, updateProduct, deleteProduct } from '@/api/inventory'
import waves from '@/directive/waves' // Waves directive
import CountTo from 'vue-count-to'
import { parseTime, money } from '@/utils'
import pagination from 'laravel-vue-pagination'
import {getToken} from '@/utils/auth'
import {postJson, getPage} from '@/api/general'
import AddProductNew from '@/views/components/CreateQuotation'
import SalesView from '../sales/SalesView.vue'
export default {
  name: 'Product',
  components: { CountTo, pagination, AddProductNew, SalesView },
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
      warningDeleteDialog:false,
      deleteRowData:null,
      sumTotal:'',
      widthValue:'',
      customSearch:'',
      searchData:{ 
         type: 'quotation',
      duration: 'lastmonth',
      status: 'all'
      },
      searchByDate:{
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
        searchValue: 'lastmonth',
        dateFrom: '',
        dateTo: '',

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
      }
      ], 
      statusSearchValue:'all',
      pdfPage:0,

      quotationId:'',
      convert:false,
      editproduct:false,
      selectedprodct:{},
      options: [{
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
      editproduct:false,
      selectedprodct:{},
      showaddproductdialog:false,
      selectedAttribute:null,    
      search: '',
      pageid:0,
      attributes:[],
      tableKey: 0,
      selectedcatagory:null,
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
      temp: {
        category_id: null,
        details: [{}]
      },
      product_query:{
        token: getToken(),
        search: '',
        page: null,
      },
      merchant:{
        id:null,
        name:null,
      },
      
      backupinvoice:{},
      from_page:'quotation',
    }
  },

  computed: {
    ...mapGetters([
      'device'
    ])
  },
  
  created() {
    this.searchData = {
      type: 'quotation',
      duration: 'lastmonth',
      status: 'all'
    }
    this.loadData()
  },
  mounted: function() {
    this.checkConvert()
    this.filterData()
  },
  methods: {
    warningDeleteDialogVisible(row){
      console.log("warningDeleteDialogVisible id",row)
      if(row){
        this.warningDeleteDialog = true
        this.deleteRowData = row
      }
      },
      convert2req(id){
      this.$router.push({ name: 'CreateInvoice', params: { id:id, from:this.from_page, type:'convert' }})
    },
    convert2del(id){
      this.$router.push({ name: 'Delivery-slip', params: { id:id, from:this.from_page, type:'convert' }})
    },
    checkConvert(){
      if(this.$route.params && this.$route.params.type){
        if(this.$route.params.type == 'convert'){
          this.convert = true          
          this.getsale(this.$route.params.id)
        }
      }
    console.log('params',this.$route.params)
    },
    getsale(id){
      getSale(id).then(res=>{
        var sale = res.data.data
        this.selectedprodct={...sale}
        this.handleCreate2()
        console.log('gt sale', res)
      })
    },
    sync_options(status){
      
      return this.options //ar
    },
    changestatus(raw,status){
      raw.status = "..sync"
      var prev_value = this.backupinvoice[raw.id].status
      var data={
        convert_type:raw.type,
        id:raw.id,
        status:status
      }
      postJson('sales/change_status',data).then(res=>{
        console.log(res.data)
        if(res.data.status){
          raw.status = status
        }
        else{
          raw.status = prev_value
        }
        this.$notify({
          // title: 'Changing Status',
          title: this.$t('changestatus.ChangingStatus'),
          // message: res.data.message,
          message: res.data.message=='success'? this.$t('changestatus.successMessage'):'Error',
          type: res.data.status?'success':'error',
          duration: 2000
        })
      })
    },
    // getinvoices(data){
    //   var url = "sale\?"
    //   for (var k in data){
    //     url = url + k+"="+data[k]+"&"
    //   }
    //   getPage(url).then(res=>{
    //     console.log(res.data)
    //     this.list = res.data.data.sales
    //     console.log('list ========>',this.list)
    //     this.sumTotal = res.data.data.total.total
    //     console.log("this.sumTotal",this.sumTotal)
    //     var a = {}
    //     for(var k in this.list.data){
    //       a[this.list.data[k].id] = {...this.list.data[k]}
    //     }
    //     this.backupinvoice = {...a}
    //     this.listLoading = false
    //   })
    // },
    
    loadData(page){
      if (typeof page === 'undefined') {
        page = 1
      }

      var query = 'page=' + page + '&'

      for (var k in this.searchData) {
        query = query + k + "=" + this.searchData[k] + "&"
      }
      getSalesData(query).then(res =>{
        console.log(res.data)
        this.list = res.data.data.sales
        console.log('list ========>',this.list)
        this.sumTotal = res.data.data.total.total
        console.log("this.sumTotal",this.sumTotal)
        var a = {}
        for(var k in this.list.data){
          a[this.list.data[k].id] = {...this.list.data[k]}
        }
        this.backupinvoice = {...a}
        this.listLoading = false
      })
    },

    filterData(){
      var searchDataValue = this.searchData = {
        type:'quotation',
        duration: this.searchValue,
        status: this.statusSearchValue
      }
      this.loadData(searchDataValue)
    },
    filterDataByDate(){
      var searchDataValue = this.searchByDate = {
        type:'quotation',
        fromDate:this.dateFrom,
        toDate: this.dateTo,
        status: this.statusSearchValue
      }
      this.loadData(searchDataValue)
      console.log('this.searchData',this.searchByDate)

    },
    handleCreate2(){
      this.editproduct=false
      this.pageid = 1
      this.selectedproduct={
        selectedCustomer: null,
        selectedMerchant: null,
        date: this.$store.getters.createInvoiceDate,
        invoiceNumber: '',
        purchaseOrder: '',
        amountAre: ''
      },
      this.showaddproductdialog=true
    },
    handleEdit2(rw){
      this.showaddproductdialog=true
      this.editproduct=true
      this.pageid = 1
      this.selectedprodct={...rw}
    },

    handleTopdf(id){
      console.log('pdf id',id)
      this.pdfRowId = id
      this.showaddproductdialog=true
      this.pdfPage = 1
    },

    quotationHandleView(rw, id){
      this.showaddproductdialog=true
      this.editproduct=true
      this.pageid = 1
      this.selectedprodct={...rw}
      this.quotationId = id
    },
    topdf(saleid){this.$router.push({ path: this.redirect || '/sales/sales-list/view/' + saleid })},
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
      this.loadData()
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
      this.selectedcatagory=null
    },
    handleDelete(row) {
      deleteSale(row.id).then(() => {
        this.filterData()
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
.wrapper-products{
    padding: 20px 20px 10px 10px;
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);
}
.wrapper-products:hover{
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01,1.01,1.01);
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
    cursor:pointer;
}
.el-table__cell {
    background-color: #041a3b !important;
    color: #0652eb !important;
}
.el-table__footer-wrapper tbody td.el-table__cell, .el-table__header-wrapper tbody td.el-table__cell {
    background-color: #041a3b !important;
    color: #0652eb !important;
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
