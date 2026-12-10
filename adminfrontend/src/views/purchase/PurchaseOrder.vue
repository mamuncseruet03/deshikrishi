<template>
  <div class="app-container">
    <form ref="form" action="http://103.54.150.38/erpLaravel/api/purchase" method="post">
      <div class="filter-container" style="display: inline-flex; margin-bottom: 50px;">
        <el-row :gutter="20">
          <!--{{vendor_id}}-->
          <el-col :span="24" >
            <div class="grid-content bg-purple">
              <el-table
                v-loading="listLoading"
                :key="tableKey"
                :data="vendor"
                border
                fit
                highlight-current-row
                style="width: 100%">
                <el-table-column :label="$t('Select Vendor')" min-width="250px">
                  <template slot-scope="scope">
                    <el-select @change="fillVendor(scope.row)" v-model="selectedVendor" filterable placeholder="Select Product" style="width: 100%;">
                      <el-option
                        v-for="item in vendors"
                        :key="item.id"
                        :label="item.name"
                        :value="item">
                      </el-option>
                    </el-select>
                  </template>
                </el-table-column>
                <el-table-column :label="$t('Address')" min-width="250px">
                  <template slot-scope="scope">
                    <el-input v-model="vendorAddress" placeholder="Description" class="remove-dot"></el-input>
                    <el-input name="vendor_id" hidden type="hidden" v-model="vendor_id" placeholder="vendor_id" style="display: none;"></el-input>
                  </template>
                </el-table-column>
                <el-table-column :label="$t('Email')" min-width="250px">
                  <template slot-scope="scope">
                    <el-input v-model="vendorEmail" placeholder="Description" class="remove-dot"></el-input>
                  </template>
                </el-table-column>
                <el-table-column :label="$t('Reference Number')" min-width="250px">
                  <template slot-scope="scope">
                    <el-input name="YourReference" v-model="YourReference" placeholder="Reference Number" class="remove-dot"></el-input>
                  </template>
                </el-table-column>
                <el-table-column :label="$t('Purchase order number')" min-width="250px">
                  <template slot-scope="scope">
                    <el-input name="OurReference" v-model="OurReference" placeholder="Sales order number" class="remove-dot"></el-input>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-col>
        </el-row>
        <!--{{datepicker[0]}}-->
        <!--<el-button type="success" @click="addRow">Add</el-button>-->
      </div>
      <br>
      <!--{{list}}-->
      <br>
      <!--list {{typeof(list)}}-->
      <!--{{list}}-->
      <!--returned {{returned}}-->
      <!--{{currentRow}}-->
      <template>
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="list"
          border
          fit
          @row-click="syncRow"
          highlight-current-row
          style="width: 100%">

          <el-table-column :label="$t('Select Product')" min-width="150px">
            <template slot-scope="scope">
              <el-select name="products[]" @change="fillRow(scope.row,scope.row.selectedProduct)" v-model="scope.row.selectedProduct" filterable placeholder="Select Product">
                <el-option
                  v-for="item in products"
                  :key="item.id"
                  :label="item.name"
                  :value="item">
                </el-option>
              </el-select>
              <el-button type="primary" icon="el-icon-plus" circle @click="handaleAddProduct(scope.row)"></el-button>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Description')" min-width="150px">
            <template slot-scope="scope">
              <el-input name="product_id[]" hidden type="hidden" v-model="scope.row.product_id" placeholder="product_id" style="display: none;"></el-input>
              <el-input name="description[]" v-model="scope.row.description" placeholder="Description" class="remove-dot"></el-input>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Quantity')" min-width="100px">
            <template scope="scope">
              <el-input name="quantity[]" v-on:input="calculateLineTotal(scope.row,scope.row.quantity)" v-model="scope.row.quantity" placeholder="Quantity" class="remove-dot"></el-input>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Price')" min-width="100px">
            <template slot-scope="scope">
              <!--{{temp.price}}-->
              <el-input name="price[]" @input="calculateLineTotal(scope.row)" v-model="scope.row.price"  placeholder="Price" class="remove-dot"></el-input>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Amount')" min-width="100px" prop="amount">
            <template slot-scope="scope">
              <!--{{scope.row.price*scope.row.quantity}}-->
              <el-input name="amount[]" v-model="scope.row.amount" readonly placeholder="Amount" class="remove-dot"></el-input>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Action')" min-width="150px">
            <template slot-scope="scope">
              <el-button type="danger" @click="deleteRow(scope.row)">Delete</el-button>
              <el-button type="success" @click="addRow">Add</el-button>
            </template>
          </el-table-column>

        </el-table>
      </template>
      <el-dialog title="Create new product" :visible.sync="dialogFormVisible">
        <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="100px" style="width: 400px; margin-left:50px;">

          <el-form-item :label="$t('table.id')" prop="id" hidden>
            <el-input v-model="temp.id" placeholder="id"/>
          </el-form-item>

          <el-form-item :label="$t('ProductName')" prop="name">
            <el-input v-model="temp.name" placeholder="Product Name"/>
          </el-form-item>
          <el-form-item :label="$t('Barcode')" prop="Barcode">
            <el-input v-model="temp.barcode" placeholder="Barcode"/>
          </el-form-item>
          <el-form-item :label="$t('Description')" prop="Barcode">
            <el-input v-model="temp.description" placeholder="description"/>
          </el-form-item>
          <el-form-item :label="$t('Price')" prop="DefaultBuyingPrice">
            <el-input v-model="temp.buying_price" placeholder="DefaultBuyingPrice"/>
          </el-form-item>
          <!--<el-form-item :label="$t('Default Selling Price')" prop="DefaultSellingPrice">-->
          <!--<el-input v-model="temp.selling_price" placeholder="DefaultSellingPrice"/>-->
          <!--</el-form-item>-->
          <el-form-item :label="$t('Category')" prop="category_id">
            <el-select v-model="temp.category_id" placeholder="Select Category">
              <el-option
                v-for="item in categories"
                :key="item.id"
                :label="item.name"
                :value="item.id">
              </el-option>
            </el-select>
          </el-form-item>
          <!--<el-form-item :label="$t('product type')" prop="product_type_id">-->
          <!--<el-select v-model="temp.product_type_id" placeholder="Select product type">-->
          <!--<el-option-->
          <!--v-for="item in productTypes"-->
          <!--:key="item.id"-->
          <!--:label="item.name"-->
          <!--:value="item.id">-->
          <!--</el-option>-->
          <!--</el-select>-->
          <!--</el-form-item>-->
          <el-form-item :label="$t('UOM')" prop="unit_of_measure_id">
            <el-select v-model="temp.unit_of_measure_id" placeholder="Select UOM">
              <el-option
                v-for="item in unitOfMeasures"
                :key="item.id"
                :label="item.name"
                :value="item.id">
              </el-option>
            </el-select>
          </el-form-item>
          <!--<el-form-item :label="$t('Warehouse')" prop="warehouse_id">-->
          <!--<el-select @change="getFilteredBranch" v-model="temp.warehouse_id" placeholder="Select Warehouse">-->
          <!--<el-option-->
          <!--v-for="item in warehouses"-->
          <!--:key="item.id"-->
          <!--:label="item.name"-->
          <!--:value="item.id">-->
          <!--</el-option>-->
          <!--</el-select>-->
          <!--</el-form-item>-->
          <!--{{temp.warehouse_id}}-->
          <!--{{temp.test}}-->
          <!--<el-form-item :label="$t('Branch')" prop="branch_id">-->
          <!--<el-select v-model="temp.branch_id" placeholder="Select Branch">-->
          <!--<el-option-->
          <!--v-for="item in branches"-->
          <!--:key="item.branches.id"-->
          <!--:label="item.branches.name"-->
          <!--:value="item.branches.id">-->
          <!--</el-option>-->
          <!--</el-select>-->
          <!--</el-form-item>-->
          <!--<el-form-item :label="$t('Currency')" prop="warehouse_id">-->
          <!--<el-select v-model="temp.currency_id" placeholder="Select Currency">-->
          <!--<el-option-->
          <!--v-for="item in currency"-->
          <!--:key="item.id"-->
          <!--:label="item.name"-->
          <!--:value="item.id">-->
          <!--</el-option>-->
          <!--</el-select>-->
          <!--</el-form-item>-->
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
          <el-button type="primary" @click="createProduct()">{{ $t('table.confirm') }}</el-button>
        </div>
      </el-dialog>
      <!--{{subtotal}}-->
      <!--{{test}}-->
      <el-row :gutter="20" style="margin-top: 20px;">
        <el-col :span="10" :offset="14">
          <div class="grid-content bg-purple">
            <el-form  status-icon  ref="ruleForm2" label-width="120px" class="demo-ruleForm">
              <el-form-item label="Subtotal">
                <el-input readonly v-model="subtotal"></el-input>
              </el-form-item>
              <!--{{selectType}}-->
              <el-form-item label="Discount">
                <el-input placeholder="Discount" @input="calculateTotal" v-model="discount" >
                  <el-select @change="calculateTotal" v-model="selectType" slot="append" style="width: 180px;">
                    <el-option label="Fixed amount" value="fixed"></el-option>
                    <el-option  label="% of subtotal" value="percentage"></el-option>
                  </el-select>
                </el-input>
                <!--<el-input @input="calculateTotal" v-model="discount"></el-input>-->
              </el-form-item>
              <el-form-item label="Grand Total">
                <el-input readonly v-model.number="grandtotal"></el-input>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="createData">Submit</el-button>
                <el-button >Cancel</el-button>
              </el-form-item>
            </el-form>
        </div>
        </el-col>
      </el-row>

      <!--{{selectType}}-->
      <el-input name="subtotal"  hidden type="hidden" v-model="subtotal" style="display: none;"></el-input>
      <el-input name="url"  hidden type="hidden" value="Purchase-List" style="display: none;"></el-input>
      <el-input name="discount_type"  hidden type="hidden" v-model="selectType" style="display: none;"></el-input>
      <el-input name="discount"  hidden type="hidden" v-model="discount" style="display: none;"></el-input>
      <el-input name="grandtotal" hidden type="hidden" v-model="grandtotal" style="display: none;"></el-input>
    </form>
  </div>
</template>

<script>
  import { createProduct, getCategory, getUnitOfMeasure } from '@/api/inventory'
  import { getProducts ,getVendor,createPurchaseOrder} from '@/api/purchase'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination

export default {
  name: 'Employee',
  components: { Pagination },
  directives: { waves },
  data() {
    return {
      currentRow: null,
      selectedRow: null,
      tableKey: 0,
      selectType: 'percentage',
      vendor_id: '',
      vendorEmail: '',
      vendorAddress: '',
      YourReference: '',
      OurReference: '',
      selectedVendor : '',
      discount : 0,
      subtotal: 0,
      grandtotal : '',
      vendor: [{
        vendor_id:'',
        email:'',
        address:'',
      }],
      vendors: null,
      description: [],
      product_id: [],
      list: [{
      }],
      products: [],
      total: 0,
      listLoading: true,
      temp: {
        startDate: '',
        price:'00'
      },
      data:{
        vendor_id:'',
        products:[],
      },
      dialogFormVisible: false,
      test: '00',
      returned: '',
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        create: 'Create'
      },
    }
  },
  computed: {
  },
  created() {
    this.getProducts()
    this.getVendor()
    this.generateData()
    this.getCategory()
    this.getUnitOfMeasure()
  },
  methods: {
    generateData() {
      this.OurReference = 'PO-' + new Date().getTime()
    },
    syncRow(){
      // this.currentRow = null
      this.calculateLineTotal(this.currentRow)
    },
    calculateTotal() {
      var subtotal, total;
      subtotal = this.list.reduce(function (sum, product) {
        var lineTotal = parseFloat(product.amount);
        if (!isNaN(lineTotal)) {
          return sum + lineTotal;
        }
      }, 0);

      this.subtotal = subtotal.toFixed(2);

      if (this.selectType == 'percentage') {
        this.test = (subtotal * (this.discount / 100))
        total = subtotal - (subtotal * (this.discount / 100)) ;
        total = parseFloat(total);
        if (!isNaN(total)) {
          this.grandtotal = total.toFixed(2);
        } else {
          this.grandtotal = '0.00'
        }
      }
      if (this.selectType == 'fixed') {
        total = subtotal-this.discount;
        total = parseFloat(total);
        if (!isNaN(total)) {
          this.grandtotal = total.toFixed(2);
        } else {
          this.grandtotal = '0.00'
        }
      }
    },
    calculateLineTotal(row,data) {
      this.currentRow = row
      var total = parseFloat(row.price) * parseFloat(data);
      if (!isNaN(total)) {
        row.amount = total.toFixed(2);
      }
      this.calculateTotal();
    },
    addRow(){
      this.list.push({})
      this.calculateTotal();
    },
    deleteRow(row){
      console.log('this.list.indexOf(row) ' + this.list.indexOf(row))
      if (this.list.indexOf(row) > 0) {
        this.list.splice(this.list.indexOf(row), 1)
        this.calculateTotal()
      }
      this.calculateTotal()
    },
    qtyAmount(row,qty){
      var old = row.quantity*row.price
      var amount =row.price*qty
      row.amount = old+qty
      this.subtotal += amount
    },
    fillRow(row,item){

      this.currentRow = row
      row.product_id= item.id
      row.description= item.description
      row.price= item.buying_price
      row.quantity = 1
      row.amount= row.price*row.quantity
      this.test = item.name
      row.selectedProduct = item.name
      this.calculateTotal();
      console.log('Row Index '+this.list.indexOf(row))
      this.data.products.push(
        {
          product_id:'1',
          qty:'1',
          price:'1',
          total:'1',
          type:'1',
        }
      )
    },
    fillVendor(row){
      this.vendor_id=this.selectedVendor.id
      this.data.vendor_id=this.selectedVendor.id
      this.vendorAddress= this.selectedVendor.address
      // this.vendorAddress= item[this.vendor.indexOf(row)].address
      this.vendorEmail= this.selectedVendor.email
      this.selectedVendor= this.selectedVendor.name
    },
    getVendor() {
      this.loading = false
      getVendor().then(response => {
        this.vendors = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getProducts() {
      this.loading = false
      getProducts().then(response => {
        this.products = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getCategory() {
      this.loading = true
      getCategory().then(response => {
        this.categories = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getUnitOfMeasure() {
      this.loading = true
      getUnitOfMeasure().then(response => {
        this.unitOfMeasures = response.data.data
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
      var form = this.$refs.form;
      form.submit()
      console.log('arr'+arr)
      var data = '{"type":"purchase","vendor_id":"'+this.vendor_id+'","product":"'+ Array.from(Object.keys(this.list).map(i => this.list[i]))+'","products":"'+JSON.stringify(this.list)+'","grand_total":"'+this.grandtotal+'"}'
      createPurchaseOrder(data).then(response => {
        this.returned=response
        this.$notify({
          title: 'Saved',
          message: 'Successfully Saved',
          type: 'success',
          duration: 2000
        })
      })
    },
    handaleAddProduct(row) {
      this.dialogFormVisible = true
      this.selectedRow = row
    },
    createProduct() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
          var data = '{"name":"' + this.temp.name + '",' +
            '"barcode":"' + this.temp.barcode + '",' +
            '"description":"' + this.temp.description + '",' +
            '"buying_price":"' + this.temp.buying_price + '",' +
            '"selling_price":"' + this.temp.selling_price + '",' +
            '"category_id":"' + this.temp.category_id + '",' +
            '"product_type_id":"' + this.temp.product_type_id + '",' +
            '"unit_of_measure_id":"' + this.temp.unit_of_measure_id + '",' +
            '"branch_id":"' + this.temp.branch_id + '",' +
            '"warehouse_id":"' + this.temp.warehouse_id + '",' +
            '"currency_id":"' + this.temp.currency_id + '"}'
          createProduct(data).then(response => {
            this.getProducts()
            // this.selectedRow.selectedProduct = response.data.data.id
            // this.fillRow(this.selectedRow, this.selectedRow.selectedProduct)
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
</style>
