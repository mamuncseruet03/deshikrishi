<template>
  <div class="app-container">
    <el-row>
      <el-col :span="24">
        <el-button v-waves type="primary" icon="el-icon-tickets" style="float: right; margin-bottom: 10px;" @click="print">Print</el-button>
      </el-col>
    </el-row>
    <div id="printMe" class="container">
      <div class="card">
        <div class="card-header">
          Date:
          <strong style="font-size: 14px">{{ list.updated_at }}</strong>
          <span class="float-right">#{{ list.OurReference }}<br>@{{list.YourReference}}</span>

        </div>
        <div class="card-body">
          <div class="row mb-4">
            <div class="col-sm-6">
              <h6 class="mb-3">To:</h6>
              <img :src="list.shop.shop_logo" alt="company logo" height="auto" width="150px"><br>
              <div>
                <strong>{{list.shop.shop_name}}</strong>
              </div>
              
              <!--<div>{{ list.branch.city }} {{ list.branch.zipcode }}</div>-->
              <div>Email: {{ list.shop.email }}</div>
              <div>Phone: {{ list.shop.mobile }}</div>
              <div>{{ list.shop.shop_address }}</div>
            </div>
            <div class="col-sm-6" style="font-size: 13px">
              <div class="right float-right">
                <h6 class="mb-3">Form:</h6>
                <div>
                  <strong>{{ list.vendor.name }}</strong>
                </div>
                <div>{{ list.vendor.address }}</div>
                <div>{{ list.vendor.city }} {{ list.vendor.zipcode }}</div>
                <div>Email: {{ list.vendor.email }}</div>
                <div>Phone: {{ list.vendor.phone }}</div>
              </div>
            </div>
          </div>
          <el-button v-if="list.file_name != 'default.png'" type="primary" size="mini" style="width: 140px;" @click="downloadfile(list.file_name)">Click to Download File <i class="el-icon-download el-icon-right"></i></el-button>
          <div class="table-responsive-sm">
            <table class="table table-bordered">
              <thead style="font-size: 14px;padding: 1px;text-align: center">
                <tr>
                  <th class="center">SL</th>
                  <th>Product Name</th>
                  <!--                  <th>Description</th>-->
                  <th class="right">Unit Price</th>
                  <th class="center">Ordered Quantity</th>
                  <!--                  <th v-if="list.due_amount > 0" class="center">Return Quantity</th>-->
                  <th class="center">TAX/VAT</th>
                  <!--                  <th class="center">Amount</th>-->
                  <th class="center">Discount</th>
                  <!--                  <th class="center">Amount</th>-->
                  <th class="right">Amount</th>
                </tr>
              </thead>
              <tbody style="font-size: 13px;padding: 1px">
                <tr v-for="(detail, index) in list.details" :key="detail.id">
                  <td class="center">{{ ++index }}</td>
                  <td class="left strong">{{ detail.product.name }}</td>
                  <!--                  <td class="left">{{ detail.product.description }}</td>-->
                  <td class="right" style="text-align: right">{{ detail.unit_price }}</td>
                  <td class="center" style="text-align: center">{{ detail.qty }}</td>
                  <!--                  <td v-if="list.due_amount > 0" class="center" style="text-align: center">{{ detail.return_qty }}</td>-->
                  <td class="center" style="text-align: center">{{ detail.taxType }}</td>
                  <!--                  <td class="center" style="text-align: right">{{ detail.taxTypeValue | formatNumber }}</td>-->
                  <td class="center" style="text-align: center">{{ detail.discountType !== null ? detail.discountType +'%' : '' }}</td>
                  <!--                  <td class="center" style="text-align: right">{{ detail.discountTypeValue | formatNumber }}</td>-->
                  <!--<td class="center">{{ singleDiscount(detail.qty, detail.unit_price, list.discount_type, list.discount_amount, list.cart_total) }}</td>-->
                  <td class="right" style="text-align: right">{{ detail.sub_total |formatNumber }}</td>
                </tr>
              </tbody>
              <!--              <tfoot>-->
              <!--                <tr style="padding: 0;">-->
              <!--                  <td colspan="6" rowspan="4" style="border-left-color: white;border-bottom-color: white">-->
              <!--                  </td>-->
              <!--                  <td class="subTotalLabel">-->
              <!--                    <span>Subtotal</span>-->
              <!--                  </td>-->
              <!--                  <td class="subTotalAmount" colspan="2">-->
              <!--                  </td>-->
              <!--                </tr>-->
              <!--                <tr style="padding: 0;">-->
              <!--                  <td class="subTotalLabel">-->
              <!--                    <span>Discount Total</span>-->
              <!--                  </td>-->
              <!--                  <td class="subTotalAmount" colspan="2">-->

              <!--                  </td>-->
              <!--                </tr>-->
              <!--                <tr style="padding: 0;">-->
              <!--                  <td class="subTotalLabel">-->
              <!--                    <span>TAX/VAT Total</span>-->
              <!--                  </td>-->
              <!--                  <td class="subTotalAmount" colspan="2">-->

              <!--                  </td>-->
              <!--                </tr>-->
              <!--                <tr style="padding: 0;">-->
              <!--                  <td class="subTotalLabel">-->
              <!--                    <span style="font-weight: 600">Total</span>-->
              <!--                  </td>-->
              <!--                  <td class="subTotalAmount" colspan="2">-->

              <!--                  </td>-->
              <!--                </tr>-->
              <!--              </tfoot>-->
            </table>
          </div>
          <div class="row">
            <div class="col-lg-4 col-sm-5 ml-auto">
              <table class="table">
                <tbody style="font-size: 14px">
                  <tr>
                    <td class="left">
                      <span style="font-weight: 600">Subtotal</span>
                    </td>
                    <td class="right" style="text-align: right;font-weight: 600">{{ list.cart_total | formatNumber }}</td>
                  </tr>
                  <tr>
                    <td class="left">
                      <span>Total Discount</span>
                    </td>
                    <td class="right" style="text-align: right">{{ list.discount_total | formatNumber }}</td>
                  </tr>
                  <tr>
                    <td class="left">
                      <!--                      <strong>Discount <template v-if="list.discount_type=='percentage'"> ({{ list.discount }}%)</template></strong>-->
                      <span>Total TAX/VAT</span>
                    </td>
                    <td class="right" style="text-align: right">{{ list.tax_type_total | formatNumber }}</td>
                  </tr>
                  <!--<tr>-->
                  <!--<td class="left">-->
                  <!--<strong>VAT ({{ list.tax }}%)</strong>-->
                  <!--</td>-->
                  <!--<td class="right">{{ list.tax_amount }}</td>-->
                  <!--</tr>-->
                  <tr>
                    <td class="left">
                      <span style="font-weight: 600">Total</span>
                    </td>
                    <td class="right" style="text-align: right;font-weight: 600">
                      <span>{{ list.grand_total | formatNumber }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getPurchaseDetails, downloadfile } from '@/api/purchase'
import { transactionHeadLine } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import {getToken} from '@/utils/auth'
import { getShopOwner} from '@/api/login'
import BASEURL from '@/utils/baseUrl'
var numeral = require('numeral')

export default {
  name: 'Shipment',
  components: { Pagination },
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
    formatNumber: function(value) {
      return numeral(value).format('0,0.00')
    }
  },
  data() {
    return {
      tableKey: 0,
      list: null,
      ownshop:{},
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
      methods: [{
        name: 'Cash',
        id: '1'
      }, {
        name: 'Check',
        id: '2'
      }
      ],
      tableData: [{
        product: 'iphone 8',
        PQty: '3',
        RQty: '0',
        received: '0',
      },{
        product: 'iphone 10',
        PQty: '5',
        RQty: '0',
        received: '0'
      }
      ],
      importanceOptions: [1, 2, 3],
      sortOptions: [{ label: 'ID Ascending', key: '+id' }, { label: 'ID Descending', key: '-id' }],
      statusOptions: ['published', 'draft', 'deleted'],
      showReviewer: false,
      temp: {
        id: undefined,
        importance: 1,
        remark: '',
        timestamp: new Date(),
        title: '',
        type: '',
        status: 'published'
      },
      dialogPaymentFormVisible: false,
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        addPayment: 'Add Payment',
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
    this.getPurchaseDetails()
  },
  methods: {
    downloadfile(file_name){
      var data = {filename:file_name, path:'purchase/newPurchase'}
      
window.open(BASEURL+'/public/purchase/newPurchase/'+file_name, '_blank');
      // downloadfile(data).then(res=>{
      //   this.saveFile(res, file_name)
      // })
    },
    saveFile(response, filename) {
      // It is necessary to create a new blob object with mime-type explicitly set
      // otherwise only Chrome works like it should
      var newBlob = new Blob([response.body], {type: 'image/png'})
      console.log(response)
      // IE doesn't allow using a blob object directly as link href
      // instead it is necessary to use msSaveOrOpenBlob
      if (window.navigator && window.navigator.msSaveOrOpenBlob) {
        window.navigator.msSaveOrOpenBlob(newBlob)
        return
      }

      // For other browsers:
      // Create a link pointing to the ObjectURL containing the blob.
      const data = window.URL.createObjectURL(newBlob)
      var link = document.createElement('a')
      link.href = data
      link.download = filename
      link.click()
      setTimeout(function () {
        // For Firefox it is necessary to delay revoking the ObjectURL
        window.URL.revokeObjectURL(data)
      }, 100)
    },
    print() {
      this.$htmlToPaper('printMe')
    },
    singleDiscount(qty, unitPrice, discountType, discountAmount,subtotal) {
      var eachDiscount = null
      if (discountType === 'percentage') {
        eachDiscount = subtotal / discountAmount
        eachDiscount = unitPrice / eachDiscount
        eachDiscount = qty * eachDiscount
        return eachDiscount
      }
    },
    getPurchaseDetails() {
      this.loading = false
      var data = null
      if (this.$route.params && this.$route.params.id) {
        data = parseInt(this.$route.params.id)
      }
      //getShopOwner({token:getToken()}).then(response1=>{ 
        //var shop = response1.data.data
      getPurchaseDetails(data).then(response => {
        this.list = response.data.data
        this.list.shop=response.data.data.merchant
        console.log('list in purchase view', this.list)
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
      //})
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
          var data1 = '{"value":{"GoodsReceivedNoteName":null,"IsFullReceive":true,"PurchaseOrderId":"1","GRNDate":"2018-11-05T18:00:00.000Z","VendorDONumber":"343","VendorInvoiceNumber":"453","WarehouseId":"1"},"table":null,"action":"insert","antiForgery":"","params":{}}'
          var data = '{"value":{"GoodsReceivedNoteName":' + null + ',"IsFullReceive":' + true + ',"PurchaseOrderId":"' + this.temp.PurchaseOrderId + '","GRNDate":"' + this.temp.GRNDate + '","VendorDONumber":"' + this.temp.VendorDONumber + '","VendorInvoiceNumber":"' + this.temp.VendorInvoiceNumber + '","WarehouseId":"' + this.temp.WarehouseId + '"},"table":null,"action":"insert","antiForgery":"","params":{}}'
          CreateGoodsReceivedNote(data).then(() => {
            this.list.unshift(this.temp)
            this.dialogFormVisible = false
            this.$notify({
              title: 'Saved',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleAddPayment(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'addPayment'
      this.dialogPaymentFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },

    CreatePayment() {
      var data = '{' +
        '"id":"' + this.temp.id + '",' +
        '"method":"' + this.temp.payment_method + '",' +
        '"TransactionType":"3",' +
        '"OurReference":"' + this.temp.OurReference + '",' +
        '"YourReference":"' + this.temp.YourReference + '",' +
        '"date":"' + this.temp.date + '",' +
        '"BankName":"' + this.temp.BankName + '",' +
        '"BankAccountName":"' + this.temp.BankAccountName + '",' +
        '"BankAccountNumber":"' + this.temp.BankAccountNumber + '",' +
        '"Remarks":"' + this.temp.Remarks + '",' +
        '"Description":"' + this.temp.payment_method + '",' +
        '"amount":"' + this.temp.amount + '"}'
      transactionHeadLine(data).then(response => {
        if (response.data.success === true) {
          receivePayment(data).then(() => {
            this.getSales()
            this.dialogPaymentFormVisible = false
            this.$notify({
              title: 'Completed',
              message: 'Success',
              type: 'success',
              duration: 2000
            })
          })
          // console.log('resp' + response.data.success)
          // setTimeout(() => {
          //   this.listLoading = false
          //   // this.dialogPaymentFormVisible = true
          // }, 1.5 * 1000)
        }
      })
    },
    handleViewPayment() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const tempData = Object.assign({}, this.temp)
          var data1 = '{"value":{"GoodsReceivedNoteId":1,"GoodsReceivedNoteName":"00001#GRN","IsFullReceive":true,"PurchaseOrderId":1,"GRNDate":"2018-10-30T18:00:00.000Z","VendorDONumber":"2","VendorInvoiceNumber":"3222","WarehouseId":1},"action":"update","keyColumn":"GoodsReceivedNoteId","key":1,"table":null,"antiForgery":"","params":{}}'
          var data = '{"value":{"GoodsReceivedNoteId":' + tempData.GoodsReceivedNoteId + ',"GoodsReceivedNoteName":"' + tempData.GoodsReceivedNoteName + '","IsFullReceive":"' + tempData.IsFullReceive + '","PurchaseOrderId":"' + tempData.PurchaseOrderId + '","GRNDate":"' + tempData.GRNDate + '","VendorDONumber":"' + tempData.VendorDONumber + '","VendorInvoiceNumber":"' + tempData.VendorInvoiceNumber + '","WarehouseId":"' + tempData.WarehouseId + '"},"action":"update","keyColumn":"GoodsReceivedNoteId","key":' + tempData.GoodsReceivedNoteId + ',"table":null,"antiForgery":"","params":{}}'
          console.log(data1)
          console.log(data)
          updateGoodsReceivedNote(data).then(() => {
            for (const v of this.list) {
              if (v.GoodsReceivedNoteId === this.temp.GoodsReceivedNoteId) {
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
          var data1 = '{"value":{"GoodsReceivedNoteId":1,"GoodsReceivedNoteName":"00001#GRN","IsFullReceive":true,"PurchaseOrderId":1,"GRNDate":"2018-10-30T18:00:00.000Z","VendorDONumber":"2","VendorInvoiceNumber":"3222","WarehouseId":1},"action":"update","keyColumn":"GoodsReceivedNoteId","key":1,"table":null,"antiForgery":"","params":{}}'
          var data = '{"value":{"GoodsReceivedNoteId":' + tempData.GoodsReceivedNoteId + ',"GoodsReceivedNoteName":"' + tempData.GoodsReceivedNoteName + '","IsFullReceive":"' + tempData.IsFullReceive + '","PurchaseOrderId":"' + tempData.PurchaseOrderId + '","GRNDate":"' + tempData.GRNDate + '","VendorDONumber":"' + tempData.VendorDONumber + '","VendorInvoiceNumber":"' + tempData.VendorInvoiceNumber + '","WarehouseId":"' + tempData.WarehouseId + '"},"action":"update","keyColumn":"GoodsReceivedNoteId","key":' + tempData.GoodsReceivedNoteId + ',"table":null,"antiForgery":"","params":{}}'
          console.log(data1)
          console.log(data)
          updateGoodsReceivedNote(data).then(() => {
            for (const v of this.list) {
              if (v.GoodsReceivedNoteId === this.temp.GoodsReceivedNoteId) {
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

