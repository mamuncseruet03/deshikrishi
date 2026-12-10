<template>
  <div>
    <h1 class="contents-header__title">{{ $t('accReceiptPayment.title') }}</h1>
    <p class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('accReceiptPayment.tag') }}</p>
    <div
      style="padding-left: 40px; overflow: auto; color: #686868;font-size: 13px;font-weight: 400;padding-right: 15px;"
      type="text"
      ><i class="el-icon-info" style="padding-right: 10px"></i>{{ $t('accReceiptPayment.note') }}
  </div>

    <div class="app-container">
      <!-- <h1 class="contents-header__title">{{$t('salesRequest.title')}}</h1> -->


      <el-tabs v-model="activeName" @tab-click="handleClickTab">
            <el-tab-pane :label="$t('accReceiptPayment.tabHeader1')" name="first">
                
                <el-card class="box-card-nav" style=" margin-top: 0px; padding-top: 0px;">
        
        <div class="text item">
          <div class="filter-container">
            <el-col
              style="width: 110px; float: left; margin-bottom: 25px"
              class=""
              ><el-button
                class="filter-item"
                style="padding: 17px; color: gray"
                type=""
                icon="el-icon-s-grid"
              >{{ $t('accReceiptPayment.condition') }}</el-button
            ></el-col>

            <el-col
              style="width: 95px;float: right;margin-bottom: 25px;margin-right: 30px;"
              class=""
              ><el-button
                class="filter-item background_color_button"
                style="border-style: solid;padding: 17px;"
                
              >
                <el-col :span="12">
                  <el-dropdown trigger="click">
                    <span class="el-dropdown-link" style=" color: white;">
                      {{ $t("table.download") }}
                      <i class="el-icon-caret-bottom el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item icon="el-icon-download"
                        ><samp style="color: gray">{{ $t('accReceiptPayment.downloadOption1') }}</samp></el-dropdown-item
                      >
                      <el-dropdown-item icon="el-icon-download"
                        ><samp style="color: gray">{{ $t('accReceiptPayment.downloadOption2') }}</samp></el-dropdown-item
                      >
                      <el-dropdown-item icon="el-icon-download"
                        ><samp style="color: gray">{{ $t('accReceiptPayment.downloadOption3') }}</samp></el-dropdown-item
                      >
                    </el-dropdown-menu>
                  </el-dropdown>
                </el-col>
              </el-button></el-col
            >
            <el-col
              style="width: 110px; float: right; margin-bottom: 25px"
              class=""
              ><el-button
                class="filter-item background_color_button"
                style="padding: 17px;"
                type=""
                icon="el-icon-upload"
                >{{ $t("table.upload") }}</el-button
              ></el-col
            >
          </div>
        </div>
      </el-card>


      <el-table
        class=""
        v-loading="listLoading"
        :key="tableKey"
        :data="list.data"
        border
        fit
        highlight-current-row
        style="width: 100%"
        @sort-change="sortChange"
      >
        <!-- <el-table-column :label="$t('table.id')" prop="id" sortable="custom" align="center" width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column> -->
        <el-table-column :label="$t('accReceiptPayment.tab1Col1')" min-width="90px">
          <template slot-scope="scope">
            <span>{{ scope.row.name }}</span>
          </template>
        </el-table-column>
        <!--<el-table-column :label="$t('Merchant Name')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.merchant.name }}</span>
        </template>
      </el-table-column>-->
        <el-table-column :label="$t('accReceiptPayment.tab1Col2')" min-width="135px">
          <template slot-scope="scope">
            <span>{{ scope.row.address }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('accReceiptPayment.tab1Col3')" min-width="100px">
          <template slot-scope="scope">
            <span>{{ scope.row.discountAmount }}%</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('accReceiptPayment.tab1Col4')" min-width="85px">
          <template slot-scope="scope">
            <span>{{ scope.row.city }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('table.status')" min-width="120px">
          <!-- <template slot-scope="scope">
          <span v-if="scope.row.state !=='undefined' && scope.row.state !=='null'">{{ scope.row.state }}</span>
        </template> -->
          <template slot-scope="scope">
            <span
              v-if="
                scope.row.state !== 'undefined' && scope.row.state !== 'null'
              "
            >
              <el-col>
                <el-select v-model="value" :placeholder="$t('table.select')">
                  <el-option
                    v-for="item in status"
                    :key="item.value"
                    :label="$t(item.label)"
                    :value="item.value"
                  >
                  </el-option>
                </el-select>
              </el-col>
            </span>
          </template>
          
        </el-table-column>

        <el-table-column
          :label="$t('table.actions')"
          align="center"
          min-width="210"
          class-name="small-padding fixed-width"
        >
          <template slot-scope="scope">
            

            <el-col type="" size="mini" @click="scope">
                
                

                <el-col :span="12" style=" display: flex;">
                <el-button  icon="el-icon-bank-card" class="background_color_button" style="margin-right: 25px;">{{ $t('accReceiptPayment.cardPayment') }}</el-button>

                <el-dropdown trigger="click">
                  
                  <span class="el-dropdown-link">
                    <i class="el-icon-more"></i>
                  </span>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item icon="el-icon-edit"
                      ><samp style="color: gray">{{ $t('accReceiptPayment.edit') }}</samp></el-dropdown-item
                    >
                    <el-dropdown-item style="color: red;" icon="el-icon-delete-solid"
                      ><samp
                        >{{ $t('accReceiptPayment.archive') }}
                      </samp></el-dropdown-item
                    >
                  </el-dropdown-menu>
                </el-dropdown>
              </el-col>

              

            </el-col>
          </template>
        </el-table-column>
      </el-table>
      <pagination
        :data="list"
        :limit="10"
        style="float: right; margin-top: 15px"
        @pagination-change-page="getCustomers"
      />
      <el-dialog
        :title="textMap[dialogStatus]"
        :visible.sync="dialogFormVisible"
      >
        <el-row style="margin-bottom: 10px">
          <h4>invoice creation</h4>
          <p>Enter the required information to create your invoice.</p>
        </el-row>

        <el-form
          ref="dataForm"
          :rules="rules"
          :model="temp"
          label-position="left"
          label-width="160px"
          style="width: 100%; margin-left: 0px"
        >
          <el-form-item :label="$t('id')" prop="id" hidden>
            <el-input v-model="temp.id" placeholder="id" />
          </el-form-item>
          <el-form-item :label="$t('Merchant')" prop="merchant_id" hidden>
            <el-input v-model="temp.merchant_id" />
          </el-form-item>
          <!--<el-form-item :label="$t('Merchant')" prop="merchant_id">

          <el-select v-model="temp.merchant_id" placeholder="Select Merchant" style="width: 100%">
            <el-option
              v-for="item in merchants"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>-->

          <!-- new -->
          <div
            v-if="mobilesearched"
            style="display: flex; margin-bottom: 100px"
          >
            <el-card
              v-if="mobilesearched"
              style="margin-right: 20px"
              class="box-card"
            >
              <div slot="header" class="clearfix">
                <span>basic information</span>
              </div>
              <div class="text item">
                <el-form ref="form" :model="form" label-width="120px">
                  <el-form-item label="Suppliers">
                    <el-input
                      v-model="form.suppliers"
                      placeholder="Company name/business name"
                    ></el-input>
                  </el-form-item>

                  <el-form-item label="invoice number">
                    <el-input placeholder="20230330-1"></el-input>
                  </el-form-item>

                  <el-form-item label="date of issue">
                    <!-- <el-input  placeholder="2023-03-30"></el-input> -->
                    <div class="block">
                      <el-date-picker
                        v-model="form.dateOfIssue"
                        type="date"
                        placeholder="Pick a day"
                      >
                      </el-date-picker>
                    </div>
                  </el-form-item>

                  <el-form-item label="payment deadline">
                    <el-input placeholder="2023-04-30"></el-input>
                  </el-form-item>

                  <el-form-item label="use">
                    <el-input placeholder="2023-04-30"></el-input>
                  </el-form-item>

                  <el-form-item label="subject">
                    <el-input placeholder=""></el-input>
                  </el-form-item>
                </el-form>
              </div>
            </el-card>

            <!-- right -->
            <el-card
              v-if="mobilesearched"
              class="box-card-right"
              style="height: 220px"
            >
              <div slot="header" class="clearfix">
                <span>Input status</span>
              </div>
              <div class="text item">
                <el-col
                  ><i class="el-icon-circle-check"></i> 1. Basic
                  Information</el-col
                >
                <el-col
                  ><i class="el-icon-circle-check"></i> 2. Request
                  meta-information</el-col
                >
                <el-col
                  ><i class="el-icon-circle-check"></i> 3. Item details</el-col
                >
                <el-col
                  ><i class="el-icon-circle-check"></i> 4. Payee/Remarks</el-col
                >
                <el-col
                  ><i class="el-icon-circle-check"></i> 5. Card billing</el-col
                >
              </div>
            </el-card>
          </div>

          <!-- new -->

          <el-form-item
            v-if="mobilesearched"
            :label="$t('Customer Name')"
            prop="name"
          >
            <el-input v-model="temp.name" placeholder="Customer Name" />
          </el-form-item>
          <el-form-item
            v-if="mobilesearched"
            :label="$t('Address')"
            prop="address"
          >
            <el-input v-model="temp.address" placeholder="Address" />
          </el-form-item>
          <el-form-item v-if="mobilesearched" :label="$t('City')" prop="city">
            <el-input v-model="temp.city" placeholder="City" />
          </el-form-item>
          <el-form-item v-if="mobilesearched" :label="$t('State')" prop="State">
            <el-input v-model="temp.state" placeholder="State" />
          </el-form-item>
          <el-form-item
            v-if="mobilesearched"
            :label="$t('ZipCode')"
            prop="ZipCode"
          >
            <el-input v-model="temp.zipcode" placeholder="ZipCode" />
          </el-form-item>
          <el-form-item :label="$t('Phone')" prop="phone">
            <el-input
              :disabled="mobilesearched"
              v-model="temp.phone"
              placeholder="Phone"
            />
          </el-form-item>
          <!--{{temp.email}}-->
          <el-form-item v-if="mobilesearched" :label="$t('Email')" prop="email">
            <el-input v-model="temp.email" placeholder="Email" />
          </el-form-item>
          <el-form-item
            v-if="mobilesearched"
            :label="$t('Contact Person')"
            prop="ContactPerson"
          >
            <el-input
              v-model="temp.contact_person"
              placeholder="Contact Person"
            />
          </el-form-item>
          <el-form-item
            v-if="mobilesearched"
            :label="$t('Discount Amount')"
            prop="discountAmount"
          >
            <el-input
              v-model="temp.discountAmount"
              type="number"
              placeholder="Discount Amount"
            />
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogFormVisible = false">{{
            $t("table.cancel")
          }}</el-button>
          <el-button
            v-if="dialogStatus === 'create' && !mobilesearched"
            type="primary"
            @click="search_mobile()"
            >{{ $t("table.Next") }}</el-button
          >
          <el-button
            v-if="mobilesearched"
            type="primary"
            @click="dialogStatus === 'create' ? createData() : updateData()"
            >{{ $t("table.confirm") }}</el-button
          >
        </div>
      </el-dialog>


            </el-tab-pane>
            <el-tab-pane :label="$t('accReceiptPayment.tabHeader2')" name="second">
                
                <el-table
        class=""
        v-loading="listLoading"
        :key="tableKey"
        :data="list.data"
        border
        fit
        highlight-current-row
        style="width: 100%"
        @sort-change="sortChange"
      >
        <!-- <el-table-column :label="$t('table.id')" prop="id" sortable="custom" align="center" width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column> -->
        <el-table-column :label="$t('accReceiptPayment.tab2Col1')" min-width="165px">
          <template >
            <span>2023/02/22 17:48</span>
          </template>
        </el-table-column>
        <!--<el-table-column :label="$t('Merchant Name')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.merchant.name }}</span>
        </template>
      </el-table-column>-->
        <el-table-column :label="$t('accReceiptPayment.tab2Col2')" min-width="130px">
          <template >
            <span>1 item</span>
          </template>
        </el-table-column>

       
        
        

        <el-table-column
          :label="$t('table.actions')"
          align="center"
          min-width="110"
          class-name="small-padding fixed-width"
        >
          <template slot-scope="scope">
            

            <el-col type="" size="mini" @click="scope">
                
                

                <el-col :span="12" style=" display: flex;">
                <!-- <el-button  icon="el-icon-bank-card" style=" border-color: #00b12c; color:#00b12c; margin-right: 25px;">card payment</el-button> -->

                <el-dropdown trigger="click">
                  
                  <span class="el-dropdown-link">
                    <i class="el-icon-more"></i>
                  </span>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item icon="el-icon-edit"
                      ><samp style="color: gray">{{ $t('accReceiptPayment.bulkEdit') }}</samp></el-dropdown-item
                    >
                    <el-dropdown-item style="color: red;" icon="el-icon-delete-solid"
                      ><samp>{{ $t('accReceiptPayment.bulkDelete') }}</samp></el-dropdown-item
                    >
                  </el-dropdown-menu>
                </el-dropdown>
              </el-col>

              

            </el-col>
          </template>
        </el-table-column>
      </el-table>
      <pagination
        :data="list"
        :limit="10"
        style="float: right; margin-top: 15px"
        @pagination-change-page="getCustomers"
      />
      <el-dialog
        :title="textMap[dialogStatus]"
        :visible.sync="dialogFormVisible"
      >
        <el-row style="margin-bottom: 10px">
          <h4>invoice creation</h4>
          <p>Enter the required information to create your invoice.</p>
        </el-row>

        <el-form
          ref="dataForm"
          :rules="rules"
          :model="temp"
          label-position="left"
          label-width="160px"
          style="width: 100%; margin-left: 0px"
        >
          <el-form-item :label="$t('id')" prop="id" hidden>
            <el-input v-model="temp.id" placeholder="id" />
          </el-form-item>
          <el-form-item :label="$t('Merchant')" prop="merchant_id" hidden>
            <el-input v-model="temp.merchant_id" />
          </el-form-item>
          <!--<el-form-item :label="$t('Merchant')" prop="merchant_id">

          <el-select v-model="temp.merchant_id" placeholder="Select Merchant" style="width: 100%">
            <el-option
              v-for="item in merchants"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>-->

          <!-- new -->
          <div
            v-if="mobilesearched"
            style="display: flex; margin-bottom: 100px"
          >
            <el-card
              v-if="mobilesearched"
              style="margin-right: 20px"
              class="box-card"
            >
              <div slot="header" class="clearfix">
                <span>basic information</span>
              </div>
              <div class="text item">
                <el-form ref="form" :model="form" label-width="120px">
                  <el-form-item label="Suppliers">
                    <el-input
                      v-model="form.suppliers"
                      placeholder="Company name/business name"
                    ></el-input>
                  </el-form-item>

                  <el-form-item label="invoice number">
                    <el-input placeholder="20230330-1"></el-input>
                  </el-form-item>

                  <el-form-item label="date of issue">
                    <!-- <el-input  placeholder="2023-03-30"></el-input> -->
                    <div class="block">
                      <el-date-picker
                        v-model="form.dateOfIssue"
                        type="date"
                        placeholder="Pick a day"
                      >
                      </el-date-picker>
                    </div>
                  </el-form-item>

                  <el-form-item label="payment deadline">
                    <el-input placeholder="2023-04-30"></el-input>
                  </el-form-item>

                  <el-form-item label="use">
                    <el-input placeholder="2023-04-30"></el-input>
                  </el-form-item>

                  <el-form-item label="subject">
                    <el-input placeholder=""></el-input>
                  </el-form-item>
                </el-form>
              </div>
            </el-card>

            <!-- right -->
            <el-card
              v-if="mobilesearched"
              class="box-card-right"
              style="height: 220px"
            >
              <div slot="header" class="clearfix">
                <span>Input status</span>
              </div>
              <div class="text item">
                <el-col
                  ><i class="el-icon-circle-check"></i> 1. Basic
                  Information</el-col
                >
                <el-col
                  ><i class="el-icon-circle-check"></i> 2. Request
                  meta-information</el-col
                >
                <el-col
                  ><i class="el-icon-circle-check"></i> 3. Item details</el-col
                >
                <el-col
                  ><i class="el-icon-circle-check"></i> 4. Payee/Remarks</el-col
                >
                <el-col
                  ><i class="el-icon-circle-check"></i> 5. Card billing</el-col
                >
              </div>
            </el-card>
          </div>

          <!-- new -->

          <el-form-item
            v-if="mobilesearched"
            :label="$t('Customer Name')"
            prop="name"
          >
            <el-input v-model="temp.name" placeholder="Customer Name" />
          </el-form-item>
          <el-form-item
            v-if="mobilesearched"
            :label="$t('Address')"
            prop="address"
          >
            <el-input v-model="temp.address" placeholder="Address" />
          </el-form-item>
          <el-form-item v-if="mobilesearched" :label="$t('City')" prop="city">
            <el-input v-model="temp.city" placeholder="City" />
          </el-form-item>
          <el-form-item v-if="mobilesearched" :label="$t('State')" prop="State">
            <el-input v-model="temp.state" placeholder="State" />
          </el-form-item>
          <el-form-item
            v-if="mobilesearched"
            :label="$t('ZipCode')"
            prop="ZipCode"
          >
            <el-input v-model="temp.zipcode" placeholder="ZipCode" />
          </el-form-item>
          <el-form-item :label="$t('Phone')" prop="phone">
            <el-input
              :disabled="mobilesearched"
              v-model="temp.phone"
              placeholder="Phone"
            />
          </el-form-item>
          <!--{{temp.email}}-->
          <el-form-item v-if="mobilesearched" :label="$t('Email')" prop="email">
            <el-input v-model="temp.email" placeholder="Email" />
          </el-form-item>
          <el-form-item
            v-if="mobilesearched"
            :label="$t('Contact Person')"
            prop="ContactPerson"
          >
            <el-input
              v-model="temp.contact_person"
              placeholder="Contact Person"
            />
          </el-form-item>
          <el-form-item
            v-if="mobilesearched"
            :label="$t('Discount Amount')"
            prop="discountAmount"
          >
            <el-input
              v-model="temp.discountAmount"
              type="number"
              placeholder="Discount Amount"
            />
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogFormVisible = false">{{
            $t("table.cancel")
          }}</el-button>
          <el-button
            v-if="dialogStatus === 'create' && !mobilesearched"
            type="primary"
            @click="search_mobile()"
            >{{ $t("table.Next") }}</el-button
          >
          <el-button
            v-if="mobilesearched"
            type="primary"
            @click="dialogStatus === 'create' ? createData() : updateData()"
            >{{ $t("table.confirm") }}</el-button
          >
        </div>
      </el-dialog>
            </el-tab-pane>
        </el-tabs>

      

      
    </div>
  </div>
</template>

<script>
import {
  getShopCustomers,
  getCustomers,
  getMerchants,
  fetchPv,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "@/api/sales";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils";
import pagination from "laravel-vue-pagination";
import { getToken } from "@/utils/auth";
import { postJson } from "@/api/general";



export default {
  name: "Customer",
  components: { pagination },
  directives: { waves },
  filters: {
    statusFilter(status) {
      const statusMap = {
        published: "success",
        draft: "info",
        deleted: "danger",
      };
      return statusMap[status];
    },
  },
  
  data() {
    return {
      activeName: "first",
      


      status: [
        {
          value: "accReceiptPayment.unpaid",
          label: "accReceiptPayment.unpaid",
        },
        {
          value: "accReceiptPayment.paying",
          label: "accReceiptPayment.paying",
        },
        {
          value: "accReceiptPayment.paid",
          label: "accReceiptPayment.paid",
        },
      ],
      value: "",

      form: {
        suppliers: "",
        invoiceNumber: "",

        pickerOptions: {
          disabledDate(time) {
            return time.getTime() > Date.now();
          },
          shortcuts: [
            {
              text: "Today",
              onClick(picker) {
                picker.$emit("pick", new Date());
              },
            },
            {
              text: "Yesterday",
              onClick(picker) {
                const date = new Date();
                date.setTime(date.getTime() - 3600 * 1000 * 24);
                picker.$emit("pick", date);
              },
            },
            {
              text: "A week ago",
              onClick(picker) {
                const date = new Date();
                date.setTime(date.getTime() - 3600 * 1000 * 24 * 7);
                picker.$emit("pick", date);
              },
            },
          ],
        },

        dateOfIssue: "",
        paymentDeadline: "",
        jpCalendar: "",
        subject: "",
        // delivery: false,
        // type: [],
        // resource: '',
        // desc: ''
      },

      mobilesearched: false,
      tableKey: 0,
      search: "",
      list: {},
      merchants: [],
      total: 0,
      listLoading: true,
      listQuery: {
        page: 1,
        limit: 20,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: "+id",
      },
      urls: {
        customerbyphone: "/get/customer/phone",
        customertomerchant: "/set/customer/merchant",
      },
      importanceOptions: [1, 2, 3],
      sortOptions: [
        { label: "ID Ascending", key: "+id" },
        { label: "ID Descending", key: "-id" },
      ],
      statusOptions: ["published", "draft", "deleted"],
      showReviewer: false,
      temp: {
        id: undefined,
        discountAmount: 0,
      },
      customer_query: {
        token: getToken(),
        search: "",
        page: null,
      },
      merchant: {
        id: null,
        name: null,
      },
      dialogFormVisible: false,
      dialogStatus: "",
      textMap: {
        update: "Edit Customer",
        // create: 'invoice creation'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        timestamp: [
          {
            type: "date",
            required: true,
            message: "timestamp is required",
            trigger: "change",
          },
        ],
        name: [
          { required: true, message: "Name is required", trigger: "blur" },
        ],
        address: [
          { required: true, message: "Address is required", trigger: "blur" },
        ],
        //merchant_id: [{ required: true, message: 'Type is required', trigger: 'blur' }]
      },
      downloadLoading: false,
    };
  },
  computed: {
    // filterCustomers: function() {
    //   return this.list.data.filter((item) => {
    //     return item.name.toLowerCase().match(this.search.toLowerCase())
    //   })
    // }
  },
  // computed: {
  //   ...mapGetters(["name", "userInfo"]),
  // },
  created() {
    this.getCustomers();
    //this.getMerchants()
  },
  methods: {
    handleClickTab(tab, event) {
      console.log("present tab:", tab, " & Event =", event);
    },

    getMerchants() {
      this.loading = true;
      getMerchants().then((response) => {
        this.merchants = response.data.data;
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000);
      });
    },
    getCustomers(page) {
      if (typeof page === "undefined") {
        page = 1;
      }
      this.customer_query.page = page;
      this.customer_query.search = this.search;
      this.listLoading = true;
      getShopCustomers(this.customer_query).then((response) => {
        //console.log('customer=>',response.data)
        this.list = response.data.data.customer;
        this.merchant = response.data.data.merchant;
        console.log("list=>", this.list, this.merchant);
        setTimeout(() => {
          this.listLoading = false;
        }, 1.5 * 1000);
      });
    },
    ClearSearch() {
      this.search = "";
      this.getCustomers();
    },
    handleFilter(name) {
      var filter = [];
      this.list.customer.map(function (customer) {
        if (customer.name.toLowerCase().includes(name.toLowerCase())) {
          filter.push(customer);
          return customer;
        }
      });
      this.list.customer = filter;
      console.log(filter);
      // console.log('this.list.customer[0].name.includes(\'Lazz Pharma ( Counter 1)\')',this.list.customer[0].name.includes('Laz'))
    },
    sortChange(data) {
      const { prop, order } = data;
      if (prop === "id") {
        this.sortByID(order);
      }
    },
    sortByID(order) {
      if (order === "ascending") {
        this.listQuery.sort = "+CustomerTypeId";
      } else {
        this.listQuery.sort = "-CustomerTypeId";
      }
      this.handleFilter();
    },
    resetTemp() {
      this.temp = {
        id: undefined,
        discountAmount: 0,
        merchant_id: this.merchant.id,
      };
    },
    customertomerchant(customer_id, merchant_id, customer_name) {
      this.dialogFormVisible = false;
      var datan = { token: getToken(), customer_id: customer_id };
      postJson(this.urls.customertomerchant, datan).then((response) => {
        this.$notify({
          title: "Customer Added",
          message: "Customer " + customer_name + " Added in your table",
          type: "warning",
          duration: 2000,
        });
        updateCustomer(this.temp, this.temp.id).then(() => {
          this.getCustomers();
          this.dialogFormVisible = false;
          this.$notify({
            title: "Success",
            message: "Successfully Saved ",
            type: "success",
            duration: 2000,
          });
        });
      });
      console.log("data=", datan);
      this.getCustomers();
    },
    search_mobile() {
      var phone = this.temp.phone;
      this.temp = {};
      this.temp.phone = phone;
      postJson(this.urls.customerbyphone, this.temp).then((response) => {
        if (response.data.code == 200) {
          if (response.data.own) {
            this.dialogFormVisible = false;
            this.$notify({
              title: "Customer Exist",
              message: "This Customer Existed in your table",
              type: "warning",
              duration: 2000,
            });
          } else if (!response.data.customer) {
            this.mobilesearched = true;
          } else {
            this.temp = response.data.customer;
            this.mobilesearched = true;
            this.dialogStatus = "update";
          }
          // console.log(response)
        }
      });
    },
    handleCreate() {
      this.mobilesearched = false;
      this.resetTemp();
      this.dialogStatus = "create";
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },
    createData() {
      console.log("before validate", this.temp);
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          this.temp.merchant_id = this.merchant.id;
          console.log("After validate", this.temp);
          createCustomer(this.temp).then(() => {
            this.getCustomers();
            this.dialogFormVisible = false;
            this.$notify({
              title: "Success",
              message: "Successfully Saved ",
              type: "success",
              duration: 2000,
            });
          });
        }
      });
    },

    handleUpdate(row) {
      this.mobilesearched = true;
      this.temp = Object.assign({}, row); // copy obj
      this.dialogStatus = "update";
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },
    updateData() {
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          this.customertomerchant(
            this.temp.id,
            this.merchant.id,
            this.temp.id.name
          );
        }
      });
    },
    handleDelete(row) {
      deleteCustomer(row.id).then(() => {
        this.getCustomers();
        this.$notify({
          title: "Delete",
          message: "Successfully Deleted",
          type: "success",
          duration: 2000,
        });
      });
      // const index = this.list.indexOf(row)
      // this.list.splice(index, 1)
    },
    handleFetchPv(pv) {
      fetchPv(pv).then((response) => {
        this.pvData = response.data.pvData;
        this.dialogPvVisible = true;
      });
    },
    handleDownload() {
      this.downloadLoading = true;
      import("@/vendor/Export2Excel").then((excel) => {
        const tHeader = ["timestamp", "title", "type", "importance", "status"];
        const filterVal = [
          "timestamp",
          "title",
          "type",
          "importance",
          "status",
        ];
        const data = this.formatJson(filterVal, this.list);
        excel.export_json_to_excel({
          header: tHeader,
          data,
          filename: "table-list",
        });
        this.downloadLoading = false;
      });
    },
    formatJson(filterVal, jsonData) {
      return jsonData.map((v) =>
        filterVal.map((j) => {
          if (j === "timestamp") {
            return parseTime(v[j]);
          } else {
            return v[j];
          }
        })
      );
    },
  },
};
</script>

<style>
</style>
<style scoped>
.contents-header__title {
  color: #000;
  font-size: 20px;
  font-weight: 700;
  line-height: 1;
  margin-left: 20px;
  margin-top: 15px;
}
.contents-header__text {
    color: #686868;
    font-size: 14px;
    margin-left: 20px;
}

.wrapper-customer {
  /* margin: 220px auto; */
  padding: 30px 30px 30px 30px;
  background-color: #fff;
  border-radius: 15px;
  /* box-shadow: 1px 1px 5px #cbced1, -1px -1px 5px rgb(231, 229, 229); */
  /* box-shadow: 1px 1px 5px #cbced1, -1px -1px 5px rgb(231, 229, 229); */
  box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
  transition: all 0.3s cubic-bezier(0, 0, 0.5, 1);
}
.wrapper-customer:hover {
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01, 1.01, 1.01);
  /* transition: all .3s cubic-bezier(0,0,.5,1); */
}

.el-dropdown-link {
  cursor: pointer;
  /* color: #409eff; */
}
.el-icon-arrow-down {
  font-size: 12px;
}
.demonstration {
  display: block;
  color: #8492a6;
  font-size: 14px;
  margin-bottom: 20px;
}
.contents-header__title {
  color: #000;
  font-size: 20px;
  font-weight: 700;
  line-height: 1;
}

.text {
  font-size: 14px;
}

.item {
  margin-bottom: 18px;
}

.clearfix:before,
.clearfix:after {
  display: table;
  content: "";
}
.clearfix:after {
  clear: both;
}

.box-card {
  width: 680px;
}
.box-card-right {
  width: 210px;
}

.box-card-nav {
  width: 100%;
}
</style>