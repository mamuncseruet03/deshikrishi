<template>
  <div class="app-container">

    <div v-if="!pageid && !pdfPage"><!-- main page -->
      <!-- <el-button class="background_color_button" v-waves  icon="el-icon-caret-left" style=" float: left; margin-bottom: 10px; " @click="$router.back()">{{ $t('invoicePdf.Back') }}</el-button> -->
      <i @click="$router.back()" style=" padding: 8px; background-color: gainsboro; cursor: pointer; border-radius: 5px;"
        class="el-icon-back"></i>
        <span style="position:relative; left:5px; text-align: left;" class="contents-header__title">
          {{ $t('Overdue') }}
      </span>
        <!-- <h1 class="contents-header__title">{{ $t('Overdue') }}</h1> -->
      <p class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('salesRequest.tag') }}</p>
      <div class="filter-container" style="float: right;">


        <el-col style="width: 95px; float: right; " class=""><el-button class="filter-item"
            style="border-style: solid;border-color: #00b12c;padding: 17px;color: gray;" type="">
            <el-col :span="12">
              <el-dropdown trigger="click">
                <span class="el-dropdown-link">
                  {{ $t('salesRequest.other') }} <i class="el-icon-caret-bottom el-icon--right"></i>
                </span>
                <el-dropdown-menu slot="dropdown">
                  <el-dropdown-item icon="el-icon-upload"><samp
                      style="color: gray">{{ $t('salesRequest.csvUpload') }}</samp></el-dropdown-item>
                  <el-dropdown-item icon="el-icon-download"><samp
                      style="color: gray">{{ $t('salesRequest.csvDownload') }}</samp></el-dropdown-item>
                </el-dropdown-menu>
              </el-dropdown>
            </el-col>
          </el-button></el-col>



        <!-- <el-button class="filter-item"
          style="margin-left: 10px; padding: 17px; margin-right: 15px; background-color: #00b12c; color: white;"
          icon="el-icon-circle-plus" @click="handleCreate2">{{ $t('salesRequest.create') }}</el-button> -->

          <el-button class="filter-item background_color_button"
          style="margin-left: 10px; padding: 17px; margin-right: 15px; color: white;"
          icon="el-icon-circle-plus" @click="handleCreate2">{{ $t('salesRequest.create') }}</el-button>

        <!-- <el-input :placeholder="$t('inventoryProduct.search')" v-model="search" style="width: 200px;" class="filter-item" />
        <el-button class="filter-item" style="margin-left: 10px; background-color: #00b12c; color: white;"  icon="el-icon-search" @click="getProduct()">{{$t('inventoryProduct.button_search')}}</el-button>
        <el-button class="filter-item" style="margin-left: 10px; background-color: #00b12c; color: white;"  icon="el-icon-search" @click="ClearSearch()">{{$t('inventoryProduct.button_clearSearch')}}</el-button> -->

      </div>





      <el-table v-if="device !== 'mobile'" v-loading="listLoading" :key="tableKey" :data="this.list" border fit show-summary
        highlight-current-row style="width: 100%; cursor:pointer;" @sort-change="sortChange">

        <el-table-column :label="$t('salesRequest.suppliers')" min-width="350px">
          <template slot-scope="scope">
            <span class="block-link" @click.prevent="requestHandleView(scope.row, scope.row.id)">
              <span @click.prevent="requestHandleView(scope.row, scope.row.id)">{{ scope.row.customer.name }}</span>
              <!-- <span  @click.prevent = "requestHandleView(scope.row, scope.row.id)">{{ scope.row.customer.phone }}</span> -->
            </span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('salesRequest.amountOfMoney')" min-width="60px">
          <template slot-scope="scope">
            <span @click="requestHandleView(scope.row, scope.row.id)">{{ scope.row.grand_total | money }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('salesRequest.dateOfIssue')" min-width="60px">
          <template slot-scope="scope">
            <span @click="requestHandleView(scope.row, scope.row.id)">{{ scope.row.date != null ? scope.row.date : '' }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('salesRequest.dueDate')" min-width="60px" prop="buying_price">
          <template slot-scope="scope">
            <span @click="requestHandleView(scope.row, scope.row.id)">{{ scope.row.payment_deadline_date }}</span>
          </template>
        </el-table-column>
        <!-- <el-table-column :label="$t('salesRequest.status')" min-width="250px" prop="selling_price">
          <template slot-scope="scope">
            <span>{{ scope.row.selling_price }}</span>
          </template>
        </el-table-column> -->

        <el-table-column :label="$t('salesRequest.status')" min-width="60px">
          <template slot-scope="scope">
            <el-select v-model="scope.row.status" placeholder="Select" @change="changestatus(scope.row, scope.row.status)"
              size="mini">
              <el-option v-for="item in sync_options(scope.row.status)" :key="item.value" :label="$t(item.label)"
                :value="item.value" :disabled="item.disable">
              </el-option>
            </el-select>
          </template>

        </el-table-column>

        <!-- <el-table-column :label="$t('inventoryProduct.status')" width="90px">
          <template slot-scope="scope">
            <span>{{scope.row.status}}</span>
          </template>
        </el-table-column> -->

        <!-- <el-table-column :label="$t('inventoryProduct.actions')" align="center" width="180px" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" @click="handleEdit2(scope.row)">{{ $t('inventoryProduct.actions_edit') }}</el-button>
            <el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('inventoryProduct.action_delete') }}</el-button>
          </template>
        </el-table-column> -->

        <el-table-column :label="$t('table.actions')" align="center" width="80" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <!-- @click="scope" -->
            <el-col type="" size="mini"><el-col :span="12">
                <el-dropdown trigger="click">

                  <span class="el-dropdown-link">
                    <i class="el-icon-more"></i>
                  </span>
                  <el-dropdown-menu slot="dropdown">
                    <!-- <el-dropdown-item icon="el-icon-edit"
                    > <span @click = "handleEdit2(scope.row)"><samp style="color: gray">{{$t('table.edit')}}</samp></span></el-dropdown-item
                  > -->

                    <el-dropdown-item> <span @click.prevent="handleEdit2(scope.row)" class="block-link"><i
                          class="el-icon-edit"></i><samp
                          style="color: gray">{{ $t('table.edit') }}</samp></span></el-dropdown-item>
                    <!-- icon="el-icon-upload" -->
                    <!-- <el-dropdown-item><samp @click.prevent="topdf(scope.row.id)" class="block-link"><i
                          class="el-icon-upload"></i><samp
                          style="color: gray">{{ $t('table.pdf') }}</samp></samp>
                    </el-dropdown-item> -->

                    <el-dropdown-item>
                        <span class="block-link" @click = "handleTopdf(scope.row.id)"><i class="el-icon-upload"></i><samp style="color: gray">{{ $t('table.pdf') }}</samp></span>
                    </el-dropdown-item>

                    <el-dropdown-item icon="el-icon-copy-document"><samp
                        style="color: gray">{{ $t('table.copy') }}</samp></el-dropdown-item>
                    <el-dropdown-item icon="el-icon-connection"><samp
                        style="color: gray">{{ $t('table.reservation') }}</samp></el-dropdown-item>

                    <el-dropdown-item icon="el-icon-connection"><span @click="convert2quo(scope.row.id)"><samp
                          style="color: gray">{{ $t('table.convQuote') }}</samp></span></el-dropdown-item>

                    <el-dropdown-item icon="el-icon-connection"><span @click="convert2del(scope.row.id)"><samp
                          style="color: gray">{{ $t('table.convSlip') }}</samp></span></el-dropdown-item>

                    <el-dropdown-item icon="el-icon-connection"><span @click="convert2rec(scope.row.id)"><samp
                          style="color: gray">{{ $t('table.convReceipt') }}</samp></span></el-dropdown-item>

                    <!-- <el-dropdown-item icon="el-icon-connection"
                    ><samp style="color: gray">{{$t('salesRequest.conToInv')}}</samp></el-dropdown-item
                  > -->
                    <!-- <el-dropdown-item icon="el-icon-delete-solid"><samp
                        style="color: gray">{{ $t('table.archive') }}</samp></el-dropdown-item> -->
                    
                  <el-dropdown-item style="color: red; background-image: red;" icon="el-icon-delete-solid">
                    <samp>{{ $t('table.archive') }}</samp>
                  </el-dropdown-item>

                  </el-dropdown-menu>
                </el-dropdown>
              </el-col>
            </el-col>
          </template>
        </el-table-column>

      </el-table>

      <el-table v-if="device == 'mobile'" v-loading="listLoading" :key="tableKey" :data="this.list" border fit show-summary
        highlight-current-row style="width: 100%; cursor:pointer;" @sort-change="sortChange">

        <el-table-column :label="$t('salesRequest.suppliers')" min-width="100%">
          <template slot-scope="scope">
            <span class="block-link" @click.prevent="requestHandleView(scope.row, scope.row.id)">
              <span @click.prevent="requestHandleView(scope.row, scope.row.id)">{{ scope.row.customer.name }}</span>
              
            </span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('salesRequest.amountOfMoney')" min-width="100%">
          <template slot-scope="scope">
            <span @click="requestHandleView(scope.row, scope.row.id)">{{ scope.row.grand_total | money }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('salesRequest.dateOfIssue')" min-width="110px">
          <template slot-scope="scope">
            <span @click="requestHandleView(scope.row, scope.row.id)">{{ scope.row.date != null ? scope.row.date : '' }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('salesRequest.dueDate')" min-width="100%" prop="buying_price">
          <template slot-scope="scope">
            <span @click="requestHandleView(scope.row, scope.row.id)">{{ scope.row.payment_deadline_date }}</span>
          </template>
        </el-table-column>
        <!-- <el-table-column :label="$t('salesRequest.status')" min-width="250px" prop="selling_price">
          <template slot-scope="scope">
            <span>{{ scope.row.selling_price }}</span>
          </template>
        </el-table-column> -->

        <el-table-column :label="$t('salesRequest.status')" min-width="120px">
          <template slot-scope="scope">
            <el-select v-model="scope.row.status" placeholder="Select" @change="changestatus(scope.row, scope.row.status)"
              size="mini">
              <el-option v-for="item in sync_options(scope.row.status)" :key="item.value" :label="$t(item.label)"
                :value="item.value" :disabled="item.disable">
              </el-option>
            </el-select>
          </template>

        </el-table-column>

        <!-- <el-table-column :label="$t('inventoryProduct.status')" width="90px">
          <template slot-scope="scope">
            <span>{{scope.row.status}}</span>
          </template>
        </el-table-column> -->

        <!-- <el-table-column :label="$t('inventoryProduct.actions')" align="center" width="180px" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" @click="handleEdit2(scope.row)">{{ $t('inventoryProduct.actions_edit') }}</el-button>
            <el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('inventoryProduct.action_delete') }}</el-button>
          </template>
        </el-table-column> -->

        <el-table-column :label="$t('table.actions')" align="center" width="80" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <!-- @click="scope" -->
            <el-col type="" size="mini"><el-col :span="12">
                <el-dropdown trigger="click">

                  <span class="el-dropdown-link">
                    <i class="el-icon-more"></i>
                  </span>
                  <el-dropdown-menu slot="dropdown">
                    <!-- <el-dropdown-item icon="el-icon-edit"
                    > <span @click = "handleEdit2(scope.row)"><samp style="color: gray">{{$t('table.edit')}}</samp></span></el-dropdown-item
                  > -->

                    <el-dropdown-item> <span @click.prevent="handleEdit2(scope.row)" class="block-link"><i
                          class="el-icon-edit"></i><samp
                          style="color: gray">{{ $t('table.edit') }}</samp></span></el-dropdown-item>
                    <!-- icon="el-icon-upload" -->
                    <!-- <el-dropdown-item><samp @click.prevent="topdf(scope.row.id)" class="block-link"><i
                          class="el-icon-upload"></i><samp
                          style="color: gray">{{ $t('table.pdf') }}</samp></samp>
                    </el-dropdown-item> -->

                    <el-dropdown-item>
                        <span class="block-link" @click = "handleTopdf(scope.row.id)"><i class="el-icon-upload"></i><samp style="color: gray">{{ $t('table.pdf') }}</samp></span>
                      </el-dropdown-item>

                    <el-dropdown-item icon="el-icon-copy-document"><samp
                        style="color: gray">{{ $t('table.copy') }}</samp></el-dropdown-item>
                    <el-dropdown-item icon="el-icon-connection"><samp
                        style="color: gray">{{ $t('table.reservation') }}</samp></el-dropdown-item>

                    <el-dropdown-item icon="el-icon-connection"><span @click="convert2quo(scope.row.id)"><samp
                          style="color: gray">{{ $t('table.convQuote') }}</samp></span></el-dropdown-item>

                    <el-dropdown-item icon="el-icon-connection"><span @click="convert2del(scope.row.id)"><samp
                          style="color: gray">{{ $t('table.convSlip') }}</samp></span></el-dropdown-item>

                    <el-dropdown-item icon="el-icon-connection"><span @click="convert2rec(scope.row.id)"><samp
                          style="color: gray">{{ $t('table.convReceipt') }}</samp></span></el-dropdown-item>

                    <!-- <el-dropdown-item icon="el-icon-connection"
                    ><samp style="color: gray">{{$t('salesRequest.conToInv')}}</samp></el-dropdown-item
                  > -->
                    <el-dropdown-item icon="el-icon-delete-solid"><samp
                        style="color: gray">{{ $t('table.archive') }}</samp></el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
              </el-col>
            </el-col>
          </template>
        </el-table-column>

      </el-table>



      <pagination :data="list" style="float:right;margin-top: 15px;" @pagination-change-page="getProduct" />
    </div><!-- end of main page -->
    <div v-if="pageid">
      <AddProductNew @handleDialogClose="handleDialogClose" :token="product_query.token" :editproduct="editproduct"
        :product="selectedprodct" :convert="convert" :requestDownload="requestDownload" :requestId="requestId">
      </AddProductNew><!--:dialogShow="showaddproductdialog" @handleDialogClose="handleDialogClose"-->
    </div>

    <div v-if="pdfPage">
        <sales-view :pdfRowId="pdfRowId" @handleDialogClose="handleDialogClose"/>
    </div>

    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="180px"
        style="width: 400px; margin-left:50px;">
        <el-collapse v-model="activeName" accordion>
          <el-collapse-item name="1">
            <template slot="title">
              <i class="header-icon el-icon-info"></i> Information
            </template>
            <!--{{temp}}-->
            <!--{{temp.unit_of_measure_id}}-->
            <el-form-item :label="$t('table.id')" prop="id" hidden>
              <el-input v-model="temp.id" placeholder="id" />
            </el-form-item>
            <el-form-item :label="$t('Merchant')" prop="merchant_id" hidden>
              <el-input v-model="temp.merchant_id" />
            </el-form-item>
            <!--<el-form-item :label="$t('Merchant')" prop="merchant_id">
            <el-select v-model="temp.merchant_id" placeholder="Select Merchant" style="width: 100%" @change="filterCategory(temp.merchant_id)">
              <el-option
                v-for="item in shops"
                :key="item.id"
                :label="item.name"
                :value="item.id"/>
            </el-select>
          </el-form-item>-->
            <el-form-item :label="$t('Category')" prop="category_id">
              <el-select v-model="selectedcatagory" placeholder="Select Category" style="width: 100%"
                @change="temp.category_id = selectedcatagory">
                <el-option v-for="item in catagories" :key="item.id" :label="item.name" :value="item.id" />
              </el-select>
            </el-form-item>
            <el-form-item :label="$t('Product Name')" prop="name">
              <el-input v-model="temp.name" placeholder="Product Name" />
            </el-form-item>
            <el-form-item :label="$t('Measuring Unit')" prop="unit_of_measure_id">
              <el-select v-model="selectedunit" placeholder="Select Measuring Unit" style="width: 100%"
                @change="temp.unit_of_measure_id = selectedunit">
                <el-option v-for="item in units" :key="item.id" :label="item.name" :value="item.id" />
              </el-select>
            </el-form-item>
            <el-form-item :label="$t('3D Model')" prop="barcode">
              <el-input v-model="temp.url_3d_model" placeholder="URL For 3D Model" />
            </el-form-item>
            <el-form-item :label="$t('Barcode')" prop="barcode">
              <el-input v-model="temp.barcode" placeholder="Barcode" />
            </el-form-item>
            <el-form-item :label="$t('Description')" prop="description">
              <el-input v-model="temp.description" placeholder="Description" />
            </el-form-item>
            <el-form-item :label="$t('Buying Price')" prop="buying_price">
              <el-input v-model="temp.buying_price" type="number" placeholder="Buying Price" />
            </el-form-item>
            <el-form-item :label="$t('Selling Price')" prop="selling_price">
              <el-input v-model="temp.selling_price" type="number" placeholder="Selling Price" />
            </el-form-item>
            <el-form-item :label="$t('MRP')" prop="mrp">
              <el-input v-model="temp.mrp" type="number" placeholder="MRP" />
            </el-form-item>
            <el-form-item :label="$t('Expired Date')" prop="expired_date" style="width: 100%">
              <el-date-picker v-model="temp.expired_date" class="remove-dot" type="date" aria-required="true"
                value-format="yyyy-MM-dd" placeholder="Expired Date" />
            </el-form-item>
          </el-collapse-item>
          <el-collapse-item name="2">
            <template slot="title">
              <i class="header-icon el-icon-picture"></i> Images
            </template>
            <el-form-item :label="$t('Thumbnail')" prop="thumbnail">
              <el-upload :auto-upload="false" class="upload-demo" ref="upload"
                action="https://jsonplaceholder.typicode.com/posts/" :show-file-list="true" :on-change="handleCreateFile"
                :on-success="handleCreateFile">
                <el-button type="primary" size="mini" style="width: 120px;">Click to Upload <i
                    class="el-icon-upload el-icon-right"></i></el-button>
              </el-upload>
            </el-form-item>
            <el-form-item :label="$t('Product Image_1')" prop="thumbnail">
              <el-upload :auto-upload="false" class="upload-demo" ref="upload"
                action="https://jsonplaceholder.typicode.com/posts/" :show-file-list="true"
                :on-change="handleCreateFile_1" :on-success="handleCreateFile_1">
                <el-button type="primary" size="mini" style="width: 120px;">Click to Upload <i
                    class="el-icon-upload el-icon-right"></i></el-button>
              </el-upload>
            </el-form-item>
            <el-form-item :label="$t('Product Image_2')" prop="thumbnail">
              <el-upload :auto-upload="false" class="upload-demo" ref="upload"
                action="https://jsonplaceholder.typicode.com/posts/" :show-file-list="true"
                :on-change="handleCreateFile_2" :on-success="handleCreateFile_2">
                <el-button type="primary" size="mini" style="width: 120px;">Click to Upload <i
                    class="el-icon-upload el-icon-right"></i></el-button>
              </el-upload>
            </el-form-item>
            <el-form-item :label="$t('Product Image_3')" prop="thumbnail">
              <el-upload :auto-upload="false" class="upload-demo" ref="upload"
                action="https://jsonplaceholder.typicode.com/posts/" :show-file-list="true"
                :on-change="handleCreateFile_3" :on-success="handleCreateFile_3">
                <el-button type="primary" size="mini" style="width: 120px;">Click to Upload <i
                    class="el-icon-upload el-icon-right"></i></el-button>
              </el-upload>
            </el-form-item>
            <el-form-item :label="$t('Product Image_4')" prop="thumbnail">
              <el-upload :auto-upload="false" class="upload-demo" ref="upload"
                action="https://jsonplaceholder.typicode.com/posts/" :show-file-list="true"
                :on-change="handleCreateFile_4" :on-success="handleCreateFil_4">
                <el-button type="primary" size="mini" style="width: 120px;">Click to Upload <i
                    class="el-icon-upload el-icon-right"></i></el-button>
              </el-upload>
            </el-form-item>
            <el-form-item :label="$t('Product Image_5')" prop="thumbnail">
              <el-upload :auto-upload="false" class="upload-demo" ref="upload"
                action="https://jsonplaceholder.typicode.com/posts/" :show-file-list="true"
                :on-change="handleCreateFile_5" :on-success="handleCreateFile_5">
                <el-button type="primary" size="mini" style="width: 120px;">Click to Upload <i
                    class="el-icon-upload el-icon-right"></i></el-button>
              </el-upload>
            </el-form-item>
          </el-collapse-item>
          <el-collapse-item name="3">
            <template slot="title">
              <i class="header-icon el-icon-document"></i> Attributes2
            </template>
            <el-button type="primary" size="mini" style="width: 120px;float: right;"
              @click='handleAddAttribute(temp.atributes)'>Add / Remove Atribute <i
                class="el-icon-document-add"></i></el-button>
            <el-table v-loading="listLoading2" :data="temp.attributes" height="250" style="width: 100%">
              <el-table-column label="Name" width="180">
                <template slot-scope="scope">
                  <span>{{ scope.row.attribute_name }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="id" label="ID">
              </el-table-column>
            </el-table>
          </el-collapse-item>
        </el-collapse>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus === 'create' ? createData() : updateData()">{{ $t('table.confirm')
        }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="dialogAAStatus" :visible.sync="dialogAddAttributeVisible">
      <el-form ref="dataForm2" :rules="rules2" :model="temp2" label-position="left" label-width="180px"
        style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('Attribute')" prop="selectattribute_id">
          <el-select v-model="selectedAttributes" multiple placeholder="Select attribute" style="width: 100%">
            <el-option v-for="item in atributes" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogAddAttributeVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="changeAttributes">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>



  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { getProductCategories, getMerchants, dueSales, getAllMerchant, getSale } from '@/api/sales'
import { getShopProduct, getProduct, createProduct, updateProduct, deleteProduct } from '@/api/inventory'
import waves from '@/directive/waves' // Waves directive
import CountTo from 'vue-count-to'
import { parseTime, money } from '@/utils'
import pagination from 'laravel-vue-pagination'
import { getToken } from '@/utils/auth'
import { postJson, getPage } from '@/api/general'
import AddProductNew from '@/views/components/CreateRequest'
import SalesView from '../sales/SalesView.vue'

export default {
  name: 'Product',
  components: { CountTo, pagination, AddProductNew, SalesView },
  directives: { waves },
  // filters: {
  //   statusFilter(status) {
  //     const statusMap = {
  //       published: 'success',
  //       draft: 'info',
  //       deleted: 'danger'
  //     }
  //     return statusMap[status]
  //   }
  // },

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
      pdfRowId:'',
      dueData:{},

      requestId: '',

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
      value1_date: '',

      // dialogVisible_depositR: false,
      convert: false,
      editproduct: false,
      selectedprodct: {},
      options: [{
        value: 'draft',
        label: 'table.draft',
        disable: false
      }, {
        value: 'billed',
        label: 'salesRequest.billed',
        disable: false
      }, {
        value: 'paid',
        label: 'salesRequest.paid',
        disable: false
      }],
      value: 'table.draft',


      listLoading2: false,
      editproduct: false,
      selectedprodct: {},
      showaddproductdialog: false,
      atributes: [],
      selectedAttributes: [],
      selectedAttribute: null,
      dialogAddAttributeVisible: false,
      dialogAAStatus: '',
      dialgAAcreate: false,
      activeName: 1,
      search: '',
      pageid: 0,
      attributes: [],
      tableKey: 0,
      cat_object: {},
      extra: {
        total_buying_price: 0,
        total_selling_price: 0,
        total_mrp: 0
      },
      salesInvoiceConfigList: null,
      purchaseConfigList: null,
      categories: [],
      filteredCategories: [],
      shops: [],
      merchants: [],
      searchmerchant: null,
      merchanttofilter: [],
      selectedcatagory: null,
      files: {
        file: null,
        file1: null,
        file2: null,
        file3: null,
        file4: null,
        file5: null,
        files: []
      },
      image: [],
      fileList: [],
      list: [],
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
      importanceOptions: [1, 2, 3],
      sortOptions: [{ label: 'ID Ascending', key: '+ProductId' }, { label: 'ID Descending', key: '-ProductId' }],
      statusOptions: ['published', 'draft', 'deleted'],
      showReviewer: false,
      units: [],
      selectedunit: 1,
      temp: {
        category_id: null,
        details: [{}]
      },
      temp2: {},
      rules2: {},
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit Product',
        create: 'Create Product'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        // barcode: [{ required: true, message: 'Barcode is required', trigger: 'blur' }],
        description: [{ required: true, message: 'Description is required', trigger: 'blur' }],
        buying_price: [{ required: true, message: 'Buying price is required', trigger: 'blur' }],
        selling_price: [{ required: true, message: 'Selling price is required', trigger: 'blur' }],
        category_id: [{ required: true, message: 'Category is required', trigger: 'blur' }],
        mrp: [{ required: true, message: 'MRP is required', trigger: 'blur' }],
        expired_date: [{ required: true, message: 'Expired Date is required', trigger: 'blur' }],
        merchant_id: [{ required: true, message: 'Warehouse is required', trigger: 'blur' }]
      },
      product_query: {
        token: getToken(),
        search: '',
        page: null,
      },
      idwiseattributes: [],
      merchant: {
        id: null,
        name: null,
      },
      catagories: [

      ],
      downloadLoading: false,
      backupinvoice: {},
      from_page: 'request',
    }
  },

  computed: {
    ...mapGetters([
      'device'
    ])
  },

  created() {

  },
  
  mounted: function () {
    this.checkConvert()
    this.init_create()
    this.getSales()
    // this.getinvoices()
  },
  methods: {

    getSales(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.listLoading = true
      dueSales(page).then(response => {
        console.log('DueSales22-------->',response.data)

        if (response.data.data.sales != null) {
            this.list = response.data.data.sales
        }
       
        //this.statistic = response.data.data.total
        //this.branches = response.data.data.branches
        // this.links = response.data.links
        // this.meta = response.data.meta
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },

    convert2quo(id) {
      this.$router.push({ name: 'Quotation2', params: { id: id, from: this.from_page, type: 'convert' } })
    },
    convert2req(id) {
      this.$router.push({ name: 'CreateInvoice', params: { id: id, from: this.from_page, type: 'convert' } })
    },
    convert2del(id) {
      this.$router.push({ name: 'Delivery-slip', params: { id: id, from: this.from_page, type: 'convert' } })
    },
    convert2rec(id) {
      this.$router.push({ name: 'Receipt', params: { id: id, from: this.from_page, type: 'convert' } })
    },
    checkConvert() {
      if (this.$route.params && this.$route.params.type) {
        if (this.$route.params.type == 'convert') {
          this.convert = true
          this.getsale(this.$route.params.id)
        }
      }
      console.log('params', this.$route.params)
    },
    getsale(id) {
      getSale(id).then(res => {
        var sale = res.data.data
        this.selectedprodct = { ...sale }
        this.handleCreate2()
        console.log('gt sale', res)
      })
    },
    sync_options(status) {
      var a = []
      a['draft'] = status == 'draft' ? false : true
      a['billed'] = status == 'paid' ? true : false
      a['paid'] = false
      if (status == "..sync") {
        a['draft'] = true
        a['billed'] = true
        a['paid'] = true
      }
      var ar = []

      for (var k in this.options) {
        var ax = { ...this.options[k] }
        ax.disable = a[ax.value]
        ar.push({ ...ax })
      }
      return ar
    },
    changestatus(raw, status) {
      raw.status = "..sync"
      var prev_value = this.backupinvoice[raw.id].status
      var data = {
        convert_type: raw.type,
        id: raw.id,
        status: status
      }
      postJson('sales/change_status', data).then(res => {
        console.log(res.data)
        if (res.data.status) {
          raw.status = status
        }
        else {
          raw.status = prev_value
        }
        this.$notify({
          title: this.$t('changestatus.ChangingStatus'),
          message: res.data.message=='success'? this.$t('changestatus.successMessage'):'Error',
          type: res.data.status ? 'success' : 'error',
          duration: 2000
        })
      })
    },
    changeconvert(raw, status) {
      var data = {
        convert_type: raw.type,
        id: raw.id,
        status: status
      }
      postJson('sales/convert', data).then(res => {
        console.log(res.data)
      })

    },
    getinvoices(data) {
      var url = "sale\?"
      for (var k in data) {
        url = url + k + "=" + data[k] + "&"
      }
      getPage(url).then(res => {
        console.log(res.data)
        this.list = res.data.data.sales
        var a = {}
        for (var k in this.list.data) {
          a[this.list.data[k].id] = { ...this.list.data[k] }
        }
        this.backupinvoice = { ...a }
        this.listLoading = false
      })
    },
    parentcat(cat_id) {
      return this.cat_object[cat_id]
    },
    allmycatsparent(product_category_id, separete) {
      //return 'cat'
      var cats = []
      var cat = this.cat_object[product_category_id]
      if (!cat) { return 'Error' }
      cats.push(cat)
      console.log('first cat', cats)
      while (cat.parent && cat.parent != null && cat.parent != null) {
        cat = this.parentcat(cat.parent.parent_product_category_id)
        console.log('then cat', cats)
        cats.push(cat)
      }
      cats = cats.reverse()
      console.log(cats)
      if (separete) {
        var str = ''
        var i = 0
        for (var k in cats) {
          if (i)
            str = str + '/'
          str = str + cats[k].label
          i = 1
        }
        return str
      }
      else
        return cats
    },
    init_create() {
      this.getinvoices({ type: 'request' })


      //this.getattributes()
      //this.getProduct()
      // this.getProductCategories()
      //this.getattributes()
      //this.getMerchants()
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
      },
        this.showaddproductdialog = true
    },
    handleEdit2(rw) {
      this.showaddproductdialog = true
      this.editproduct = true
      this.pageid = 1
      this.selectedprodct = { ...rw }
    },

    requestHandleView(rw, id) {
      this.showaddproductdialog = true
      this.editproduct = true
      this.pageid = 1
      this.selectedprodct = { ...rw }
      this.requestId = id
      console.log("Rewuest Handle View/", this.requestId)
    },

    topdf(saleid) { this.$router.push({ path: this.redirect || '/sales/sales-list/view/' + saleid }) },

    requestDownload(saleid) { this.$router.push({ path: this.redirect || '/sales/sales-list/view/' + saleid }) },


    // handleDialogClose(val) {
    //   this.showaddproductdialog = false
    //   this.pageid = 0
    //   this.editproduct = false
    //   this.init_create()
    //   if (val && val > 0) {
    //     this.$router.push({ path: this.redirect || '/sales/sales-list/view/' + val })
    //   }
    //   // if(val){
    //   //   this.$notify({
    //   //     title: 'New Product Added',
    //   //     message: 'Successfully Saved',
    //   //     type: 'success',
    //   //     duration: 2000
    //   //   })
    //   //   this.init_create()
    //   // }
    // },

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
      this.getSales()
      if(val && val > 0){
        this.pdfRowId = val
        this.pdfPage = 1
      }
    },

    changeAttributes() {
      this.listLoading2 = true
      if (!this.temp.attributes)
        this.temp.attributes = []
      var r = []
      var a = this.idwiseattributes
      var b = 0
      var gotid = null
      for (var k in this.selectedAttributes) {
        b = this.selectedAttributes[k]
        gotid = null
        for (var key in this.temp.originalattributes)
          if (this.temp.originalattributes[key].attribute_id == b) {
            gotid = this.temp.originalattributes[key].id
          }
        r.push({ id: gotid, product_id: this.temp.id, attribute_id: a[b].id, attribute_name: a[b].name, attrribute_value: a[b].value, merchant_id: getToken() })
      }
      this.temp.attributes = r
      console.log(this.temp, this.selectedAttributes, this.idwiseattributes)
      this.dialogAddAttributeVisible = false
      this.listLoading2 = false
    },
    getattributes() {
      postJson('getartibutes', { token: getToken() }, 'all').then(response => {
        this.atributes = response.data.data
        this.idwiseattributes = []
        for (var k in this.atributes)
          this.idwiseattributes[this.atributes[k].id] = { ...this.atributes[k] }
        console.log('attributes - ', this.atributes, this.idwiseattributes)
      })
    },
    handleAddAttribute(atr) {
      atr = { ...this.temp }
      this.selectedAttribute = null
      this.selectedAttributes = []
      for (var k in this.temp.attributes)
        this.selectedAttributes.push(this.temp.attributes[k].attribute_id)
      console.log(this.selectedAttributes)
      this.dialogAAStatus = 'Add Attribute for Product ' + this.temp.name
      this.dialgAAcreate = true
      this.dialogAddAttributeVisible = true
    },
    handleCreateFile(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_5(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file5 = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_1(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file1 = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_2(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file2 = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_3(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file3 = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_4(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file4 = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    // handleCreateMultipleFile(file, fileList) {
    //   // this.file = URL.createObjectURL(file.raw)
    //   // this.files.file = file.raw
    //   this.fileList = fileList
    //   let fileRaws = []
    //   for (let file of this.fileList){
    //     fileRaws.push(file.raw)
    //   }
    //   this.files.files = fileRaws
    //   // if (this.fileList.length > 0) {
    //   //   for (let file of this.fileList) {
    //   //     this.image.push(file.raw)
    //   //   }
    //   //   // fileName.join(", ")
    //   // }
    //   // console.log('fileeeeeeeeeeeeesList',this.fileList)
    //   console.log('file name',this.files.files)
    // },
    // handleExceed(files, fileList) {
    //   this.$message.warning(`The limit is 2, you selected ${files.length} files this time, add up to ${files.length + fileList.length} totally`)
    // },
    getProductCategories(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.listLoading = true
      // getProductCategories(page, this.search).then(response => {
      //   console.log('product category=>',response.data.data)
      //   this.categories = response.data.data.productCategory.data
      //   setTimeout(() => {
      //     this.listLoading = false
      //   }, 1.5 * 1000)
      // })
      var data = { token: this.product_query.token, page: 'all' }
      postJson('shop/product-category', data, 'all').then(res => {
        var catwithparent = [...res.data.data.categorieswithparent]
        this.cat_object = {}
        for (var k in catwithparent) {
          this.cat_object[catwithparent[k].product_category_id] = { ...catwithparent[k] }
        }
        console.log('object', this.cat_object)
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getMerchants() {
      this.loading = true
      getAllMerchant().then(response => {
        this.merchants = response.data.data
        var helpingmerchantvar = { ...this.merchants }
        var key = 0, key2 = 0;
        var a = { id: null, name: "ALL Merchant" }
        this.merchanttofilter[key] = a
        for (var k in helpingmerchantvar) {
          if (helpingmerchantvar[k].type == "shop") {
            key++
            this.merchanttofilter[key] = helpingmerchantvar[k]
            this.shops[key2] = helpingmerchantvar[k]
            key2++
          }
        }
        console.log('marchant datas', this.merchants, this.merchanttofilter)
        /*setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)*/
      })
    },
    handleCreateFil_4() { },
    filterCategory(id) {
      this.temp.category_id = null
      this.selectedcatagory = null
      console.log('merchant id', id)
      const result = this.categories.filter(element => element.merchant_id === id)
      console.log('result id', result)
      this.filteredCategories = result;

    },
    getProduct(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.product_query.page = page
      this.product_query.search = this.search
      //this.listLoading = true
      console.log('Quarrey inside this.getProduct', this.product_query)
      getShopProduct(this.product_query).then(response => {
        this.list = response.data.data.product
        this.merchant = response.data.data.merchant
        this.catagories = response.data.data.catagories
        this.units = response.data.data.units
        console.log('Merchant=>', this.merchant)
        // this.extra = response.data.extra
        //this.listLoading = false
        setTimeout(() => {
        }, 12.5 * 1000)
      })
    },
    ClearSearch() {
      this.search = ''
      this.getProduct()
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
    handleCreate() {
      this.activeName = '1'
      this.resetTemp()
      this.temp.merchant_id = this.merchant.id
      this.selectedunit = 1
      this.temp.unit_of_measure_id = 1
      this.temp.originalattributes = []
      // console.log('add product')
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createData() {
      console.log('temp=', this.temp)
      console.log('catagory', this.selectedcatagory)
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const formData = new FormData()
          formData.append('thumbnail', this.files.file)
          // for (let file of this.fileList) {
          //   this.files.files.push(file.raw)
          //   // formData.append('product_image', image)
          // }
          formData.append('product_image1', this.files.file1)
          formData.append('product_image2', this.files.file2)
          formData.append('product_image3', this.files.file3)
          formData.append('product_image4', this.files.file4)
          formData.append('product_image5', this.files.file5)
          formData.append('name', this.temp.name)
          formData.append('url_3d_model', this.temp.url_3d_model)
          formData.append('barcode', this.temp.barcode)
          formData.append('description', this.temp.description)
          formData.append('buying_price', this.temp.buying_price)
          formData.append('selling_price', this.temp.selling_price)
          formData.append('mrp', this.temp.mrp)
          formData.append('expired_date', this.temp.expired_date)
          formData.append('category_id', this.temp.category_id)
          formData.append('merchant_id', this.temp.merchant_id)
          formData.append('unit_of_measure_id', this.temp.unit_of_measure_id)
          this.buildFormData(formData, this.temp.attributes, 'attributes');
          createProduct(formData).then(() => {
            console.log('dataaaaaaa', formData)
            this.fileList = null
            this.getProduct()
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
      this.activeName = '1'
      console.log('product lsdfdf', row)
      this.temp = Object.assign({}, row) // copy obj
      this.temp.originalattributes = { ...row.attributes }
      console.log('update data', this.temp)
      this.selectedcatagory = this.temp.category_id
      this.selectedunit = this.temp.unit_of_measure_id
      const result = this.categories.filter(element => element.merchant_id === this.temp.merchant_id)
      this.filteredCategories = result;
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const formData = new FormData()
          formData.append('thumbnail', this.files.file)
          // for (let i = 0; i < this.files.files.length; i++) {
          //   const file = this.files.files[i]
          //   console.log('multiple data', file)
          //   formData.append('product_image[' + i + ']', file)
          // }
          // formData.append('product_image', this.files.files)
          formData.append('name', this.temp.name)
          formData.append('barcode', this.temp.barcode)
          formData.append('description', this.temp.description)
          formData.append('buying_price', this.temp.buying_price)
          formData.append('selling_price', this.temp.selling_price)
          formData.append('url_3d_model', this.temp.url_3d_model)
          formData.append('mrp', this.temp.mrp)
          formData.append('expired_date', this.temp.expired_date)
          formData.append('category_id', this.temp.category_id)
          formData.append('merchant_id', this.temp.merchant_id)
          formData.append('unit_of_measure_id', this.temp.unit_of_measure_id)
          this.buildFormData(formData, this.temp.attributes, 'attributes');
          //formData.append('attributes', JSON.stringify(this.temp.attributes))
          updateProduct(formData, this.temp.id).then(() => {
            this.getProduct()
            this.dialogFormVisible = false
            this.$notify({
              title: 'Saved',
              message: 'Successfully Updated',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    buildFormData(formData, data, parentKey) {
      if (data && typeof data === 'object' && !(data instanceof Date) && !(data instanceof File)) {
        Object.keys(data).forEach(key => {
          this.buildFormData(formData, data[key], parentKey ? `${parentKey}[${key}]` : key);
        });
      } else {
        const value = data == null ? '' : data;

        formData.append(parentKey, value);
      }
    },
    handleDelete(row) {
      // console.log('delete',row)
      deleteProduct(row.id).then(() => {
        this.getProduct()
        this.$notify({
          title: 'Delete',
          message: 'Successfully Deleted',
          type: 'success',
          duration: 2000
        })
      })
      // const index = this.list.indexOf(row)
      // this.list.splice(index, 1)
    },
    // handleFetchPv(pv) {
    //   fetchPv(pv).then(response => {
    //     this.pvData = response.data.pvData
    //     this.dialogPvVisible = true
    //   })
    // },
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

.email-atta-back {
  background-color: #285ac8;

}

.email-atta-back:hover {
  background-color: #606368;
}

.block-link {
  display: block;
}
</style>
