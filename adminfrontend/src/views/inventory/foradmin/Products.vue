<template>
  <div class="app-container">
    <div v-show="!pageid">
      <!-- main page -->

      <!-- <div class="filter-container">
      <span>Select Merchant: </span>
      <adminselectmerchant @change="merhantselected" :working="working"></adminselectmerchant>
      <el-button v-if="merchantselected_id > 0" class="filter-item" style="float: right;" type="primary" icon="el-icon-plus" @click="handleCreate2">Add Product</el-button>
      <div style="width: 300px;float:right;margin-right: 4px;" class="filter-item">
      <el-input clearable v-if="merchantselected_id > 0" :placeholder="$t('table.title')" v-model="search"  @keyup.enter.native="getProduct()" @clear="ClearSearch()">
        <el-button slot="append" v-waves  type="primary" icon="el-icon-search" @click="getProduct()">{{ $t('table.search') }}</el-button>
      </el-input>
      </div>
    </div> -->

      <div class="filter-container">
        <span>Select Merchant: </span>
        <adminselectmerchant
          @change="merhantselected"
          :working="working"
        ></adminselectmerchant>
        <!-- <el-button v-if="merchantselected_id > 0" class="filter-item"  type="primary" icon="el-icon-edit" @click="handleCreate">{{ $t('table.add') }}</el-button>       -->
        <el-button
          v-if="merchantselected_id > 0"
          class="filter-item"
          style="float: right"
          type="primary"
          icon="el-icon-plus"
          @click="handleCreate2"
          >Add Product</el-button
        >
        <div
          style="width: 300px; float: right; margin-right: 4px"
          class="filter-item"
        >
          <el-input
            clearable
            v-if="merchantselected_id > 0"
            :placeholder="$t('table.title')"
            v-model="search"
            @keyup.enter.native="getProduct()"
            @clear="ClearSearch()"
          >
            <el-button
              slot="append"
              v-waves
              type="primary"
              icon="el-icon-search"
              @click="getProduct()"
              >{{ $t("table.search") }}</el-button
            >
          </el-input>
        </div>
      </div>

      <!-- <div class="filter-container" style="float: right;">   
        <el-input :placeholder="$t('Search here')" v-model="search" style="width: 200px;" class="filter-item" />
        <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="getProduct()">Search</el-button>
        <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="ClearSearch()">Clear Search</el-button>
        <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-plus" @click="handleCreate2">Add Product</el-button>
      </div> -->
      <el-table
        v-if="merchantselected_id > 0"
        v-loading="listLoading"
        :key="tableKey"
        :data="list.data"
        border
        fit
        show-summary
        highlight-current-row
        style="width: 100%"
        @sort-change="sortChange"
      >
        <el-table-column :label="$t('Thumbnail')" width="110px">
          <template slot-scope="scope">
            <img
              :src="scope.row.thumbnail"
              alt="thumbnail"
              height="70"
              width="100"
            />
          </template>
        </el-table-column>
        <el-table-column :label="$t('Product Name')" min-width="250px">
          <template slot-scope="scope">
            <span>{{ scope.row.name }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Product Category')" min-width="160px">
          <template slot-scope="scope">
            <span>{{
              allmycatsparent(scope.row.product_category_id, true)
            }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Unit')" width="60px">
          <template slot-scope="scope">
            <span>{{ scope.row.unit != null ? scope.row.unit.name : "" }}</span>
          </template>
        </el-table-column>
        <el-table-column
          :label="$t('Buying Price')"
          width="110px"
          prop="buying_price"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.buying_price }}</span>
          </template>
        </el-table-column>
        <el-table-column
          :label="$t('Selling Price')"
          width="110px"
          prop="selling_price"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.selling_price }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Status')" width="90px">
          <template slot-scope="scope">
            <span>{{ scope.row.status }}</span>
          </template>
        </el-table-column>

        <el-table-column
          :label="$t('table.actions')"
          align="center"
          width="180px"
          class-name="small-padding fixed-width"
        >
          <template slot-scope="scope">
            <el-button
              type="primary"
              size="mini"
              @click="handleEdit2(scope.row)"
              >{{ $t("table.edit") }}</el-button
            >
            <el-button
              type="danger"
              size="mini"
              @click="handleDelete(scope.row)"
              >{{ $t("table.delete") }}</el-button
            >
          </template>
        </el-table-column>
      </el-table>

      <!-- <p class="split-para">{{ $t('table.totalAmount') }} <span>{{ sumTotal | money }}</span></p> -->

      <pagination
        :data="list"
        style="float: right; margin-top: 15px"
        @pagination-change-page="getProduct"
      />
    </div>
    <!-- end of main page -->
    <div v-if="pageid">
      <div class="filter-container">
        <h4>Merchant: {{ merchant.name }} email:{{ merchant.email }}</h4>
      </div>
      <AddProductNew
        @handleDialogClose="handleDialogClose"
        :token="product_query.token"
        :editproduct="editproduct"
        :product="selectedprodct"
      ></AddProductNew
      ><!--:dialogShow="showaddproductdialog" @handleDialogClose="handleDialogClose"-->
    </div>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form
        ref="dataForm"
        :rules="rules"
        :model="temp"
        label-position="left"
        label-width="180px"
        style="width: 400px; margin-left: 50px"
      >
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
              <el-select
                v-model="selectedcatagory"
                placeholder="Select Category"
                style="width: 100%"
                @change="temp.category_id = selectedcatagory"
              >
                <el-option
                  v-for="item in catagories"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
            <el-form-item :label="$t('Product Name')" prop="name">
              <el-input v-model="temp.name" placeholder="Product Name" />
            </el-form-item>
            <el-form-item
              :label="$t('Measuring Unit')"
              prop="unit_of_measure_id"
            >
              <el-select
                v-model="selectedunit"
                placeholder="Select Measuring Unit"
                style="width: 100%"
                @change="temp.unit_of_measure_id = selectedunit"
              >
                <el-option
                  v-for="item in units"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
            <el-form-item :label="$t('3D Model')" prop="barcode">
              <el-input
                v-model="temp.url_3d_model"
                placeholder="URL For 3D Model"
              />
            </el-form-item>
            <el-form-item :label="$t('Barcode')" prop="barcode">
              <el-input v-model="temp.barcode" placeholder="Barcode" />
            </el-form-item>
            <el-form-item :label="$t('Description')" prop="description">
              <el-input v-model="temp.description" placeholder="Description" />
            </el-form-item>
            <el-form-item :label="$t('Buying Price')" prop="buying_price">
              <el-input
                v-model="temp.buying_price"
                type="number"
                placeholder="Buying Price"
              />
            </el-form-item>
            <el-form-item :label="$t('Selling Price')" prop="selling_price">
              <el-input
                v-model="temp.selling_price"
                type="number"
                placeholder="Selling Price"
              />
            </el-form-item>
            <el-form-item :label="$t('MRP')" prop="mrp">
              <el-input v-model="temp.mrp" type="number" placeholder="MRP" />
            </el-form-item>
            <el-form-item
              :label="$t('Expired Date')"
              prop="expired_date"
              style="width: 100%"
            >
              <el-date-picker
                v-model="temp.expired_date"
                class="remove-dot"
                type="date"
                aria-required="true"
                value-format="yyyy-MM-dd"
                placeholder="Expired Date"
              />
            </el-form-item>
          </el-collapse-item>
          <el-collapse-item name="2">
            <template slot="title">
              <i class="header-icon el-icon-picture"></i> Images
            </template>
            <el-form-item :label="$t('Thumbnail')" prop="thumbnail">
              <el-upload
                :auto-upload="false"
                class="upload-demo"
                ref="upload"
                action="https://jsonplaceholder.typicode.com/posts/"
                :show-file-list="true"
                :on-change="handleCreateFile"
                :on-success="handleCreateFile"
              >
                <el-button type="primary" size="mini" style="width: 120px"
                  >Click to Upload <i class="el-icon-upload el-icon-right"></i
                ></el-button>
              </el-upload>
            </el-form-item>
            <el-form-item :label="$t('Product Image_1')" prop="thumbnail">
              <el-upload
                :auto-upload="false"
                class="upload-demo"
                ref="upload"
                action="https://jsonplaceholder.typicode.com/posts/"
                :show-file-list="true"
                :on-change="handleCreateFile_1"
                :on-success="handleCreateFile_1"
              >
                <el-button type="primary" size="mini" style="width: 120px"
                  >Click to Upload <i class="el-icon-upload el-icon-right"></i
                ></el-button>
              </el-upload>
            </el-form-item>
            <el-form-item :label="$t('Product Image_2')" prop="thumbnail">
              <el-upload
                :auto-upload="false"
                class="upload-demo"
                ref="upload"
                action="https://jsonplaceholder.typicode.com/posts/"
                :show-file-list="true"
                :on-change="handleCreateFile_2"
                :on-success="handleCreateFile_2"
              >
                <el-button type="primary" size="mini" style="width: 120px"
                  >Click to Upload <i class="el-icon-upload el-icon-right"></i
                ></el-button>
              </el-upload>
            </el-form-item>
            <el-form-item :label="$t('Product Image_3')" prop="thumbnail">
              <el-upload
                :auto-upload="false"
                class="upload-demo"
                ref="upload"
                action="https://jsonplaceholder.typicode.com/posts/"
                :show-file-list="true"
                :on-change="handleCreateFile_3"
                :on-success="handleCreateFile_3"
              >
                <el-button type="primary" size="mini" style="width: 120px"
                  >Click to Upload <i class="el-icon-upload el-icon-right"></i
                ></el-button>
              </el-upload>
            </el-form-item>
            <el-form-item :label="$t('Product Image_4')" prop="thumbnail">
              <el-upload
                :auto-upload="false"
                class="upload-demo"
                ref="upload"
                action="https://jsonplaceholder.typicode.com/posts/"
                :show-file-list="true"
                :on-change="handleCreateFile_4"
                :on-success="handleCreateFil_4"
              >
                <el-button type="primary" size="mini" style="width: 120px"
                  >Click to Upload <i class="el-icon-upload el-icon-right"></i
                ></el-button>
              </el-upload>
            </el-form-item>
            <el-form-item :label="$t('Product Image_5')" prop="thumbnail">
              <el-upload
                :auto-upload="false"
                class="upload-demo"
                ref="upload"
                action="https://jsonplaceholder.typicode.com/posts/"
                :show-file-list="true"
                :on-change="handleCreateFile_5"
                :on-success="handleCreateFile_5"
              >
                <el-button type="primary" size="mini" style="width: 120px"
                  >Click to Upload <i class="el-icon-upload el-icon-right"></i
                ></el-button>
              </el-upload>
            </el-form-item>
          </el-collapse-item>
          <el-collapse-item name="3">
            <template slot="title">
              <i class="header-icon el-icon-document"></i> Attributes2
            </template>
            <el-button
              type="primary"
              size="mini"
              style="width: 120px; float: right"
              @click="handleAddAttribute(temp.atributes)"
              >Add / Remove Atribute <i class="el-icon-document-add"></i
            ></el-button>
            <el-table
              v-loading="listLoading2"
              :data="temp.attributes"
              height="250"
              style="width: 100%"
            >
              <el-table-column label="Name" width="180">
                <template slot-scope="scope">
                  <span>{{ scope.row.attribute_name }}</span>
                </template>
              </el-table-column>
              <!-- <el-table-column
              prop="attrribute_value"
              label="Value"
              width="180">
            </el-table-column> -->
              <el-table-column prop="id" label="ID"> </el-table-column>
            </el-table>
          </el-collapse-item>
        </el-collapse>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{
          $t("table.cancel")
        }}</el-button>
        <el-button
          type="primary"
          @click="dialogStatus === 'create' ? createData() : updateData()"
          >{{ $t("table.confirm") }}</el-button
        >
      </div>
    </el-dialog>
    <el-dialog
      :title="dialogAAStatus"
      :visible.sync="dialogAddAttributeVisible"
    >
      <el-form
        ref="dataForm2"
        :rules="rules2"
        :model="temp2"
        label-position="left"
        label-width="180px"
        style="width: 400px; margin-left: 50px"
      >
        <el-form-item :label="$t('Attribute')" prop="selectattribute_id">
          <el-select
            v-model="selectedAttributes"
            multiple
            placeholder="Select attribute"
            style="width: 100%"
          >
            <el-option
              v-for="item in atributes"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogAddAttributeVisible = false">{{
          $t("table.cancel")
        }}</el-button>
        <el-button type="primary" @click="changeAttributes">{{
          $t("table.confirm")
        }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  getProductCategories,
  getMerchants,
  getAllMerchant,
} from "@/api/sales";
import {
  getShopProduct,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from "@/api/inventory";
import waves from "@/directive/waves"; // Waves directive
import CountTo from "vue-count-to";
import { parseTime } from "@/utils";
import pagination from "laravel-vue-pagination";
import { getToken } from "@/utils/auth";
import { postJson } from "@/api/general";
import AddProductNew from "@/views/components/AddProductNew";
import adminselectmerchant from "@/views/components/adminselectmerchant";
export default {
  name: "Product",
  components: { CountTo, pagination, AddProductNew, adminselectmerchant },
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
      back_disable: false,
      rules: [],
      taxSettingDialogVisible: false,
      taxSetting: [],
      // sumTotal:'',
      merchantNameGet: "",

      merchantselected_id: 0,
      working: true,
      merchant: {},
      listLoading2: false,
      editproduct: false,
      selectedprodct: {},
      showaddproductdialog: false,
      atributes: [],
      selectedAttributes: [],
      selectedAttribute: null,
      dialogAddAttributeVisible: false,
      dialogAAStatus: "",
      dialgAAcreate: false,
      activeName: 1,
      search: "",
      pageid: 0,
      attributes: [],
      tableKey: 0,
      cat_object: {},
      extra: {
        total_buying_price: 0,
        total_selling_price: 0,
        total_mrp: 0,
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
        files: [],
      },
      image: [],
      fileList: [],
      list: {},
      total: 0,
      listLoading: true,
      listQuery: {
        page: 1,
        limit: 10,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: "+ProductId",
      },
      importanceOptions: [1, 2, 3],
      sortOptions: [
        { label: "ID Ascending", key: "+ProductId" },
        { label: "ID Descending", key: "-ProductId" },
      ],
      statusOptions: ["published", "draft", "deleted"],
      showReviewer: false,
      units: [],
      selectedunit: 1,
      temp: {
        category_id: null,
        details: [{}],
      },
      temp2: {},
      rules2: {},
      dialogFormVisible: false,
      dialogStatus: "",
      textMap: {
        update: "Edit Product",
        create: "Create Product",
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        name: [
          { required: true, message: "Name is required", trigger: "blur" },
        ],
        // barcode: [{ required: true, message: 'Barcode is required', trigger: 'blur' }],
        description: [
          {
            required: true,
            message: "Description is required",
            trigger: "blur",
          },
        ],
        buying_price: [
          {
            required: true,
            message: "Buying price is required",
            trigger: "blur",
          },
        ],
        selling_price: [
          {
            required: true,
            message: "Selling price is required",
            trigger: "blur",
          },
        ],
        category_id: [
          { required: true, message: "Category is required", trigger: "blur" },
        ],
        mrp: [{ required: true, message: "MRP is required", trigger: "blur" }],
        expired_date: [
          {
            required: true,
            message: "Expired Date is required",
            trigger: "blur",
          },
        ],
        merchant_id: [
          { required: true, message: "Warehouse is required", trigger: "blur" },
        ],
      },
      product_query: {
        token: getToken(),
        search: "",
        page: null,
      },
      idwiseattributes: [],
      merchant: {
        id: null,
        name: null,
      },
      catagories: [],
      downloadLoading: false,
    };
  },
  computed: {
    // filterProducts: function() {
    //   return this.list.product.filter((item) => {
    //     return item.name.toLowerCase().match(this.search.toLowerCase())
    //   })
    // }
  },
  created() {
    console.log("i am here");
    //this.init_create()
  },
  mounted: function () {},
  methods: {
    merhantselected(merchant) {
      console.log("merchant clicked");
      if (merchant.id && merchant.id > 0) {
        this.merchant = merchant;
        this.merchantselected_id = merchant.id;
        //this.userinfo.token = merchant.email
        console.log("this.merchantselected_id", this.merchantselected_id);
        this.product_query.token = merchant.email;
        this.working = true;
        this.search = "";
        this.init_create();
      } else {
        this.merchant = {};
        this.merchantselected_id = 0;
        //this.userinfo.token=null
        this.product_query.token = null;
      }
      console.log("selected merchant :", this.merchant);
    },

    //     getMerchantsByChild(merchantNameGet){
    //       // alert(merchantNameGet)
    //       this.merchantNameGet = merchantNameGet
    //       console.log("this.merchantNameGet",this.merchantNameGet)
    // },

    parentcat(cat_id) {
      return this.cat_object[cat_id];
    },
    allmycatsparent(product_category_id, separete) {
      //return 'cat'
      var cats = [];
      var cat = this.cat_object[product_category_id];
      if (!cat) {
        return "Error";
      }
      cats.push(cat);
      console.log("first cat", cats);
      while (cat.parent && cat.parent != null && cat.parent != null) {
        cat = this.parentcat(cat.parent.parent_product_category_id);
        console.log("then cat", cats);
        cats.push(cat);
      }
      cats = cats.reverse();
      console.log(cats);
      if (separete) {
        var str = "";
        var i = 0;
        for (var k in cats) {
          if (i) str = str + "/";
          str = str + cats[k].label;
          i = 1;
        }
        return str;
      } else return cats;
    },
    init_create() {
      //this.getattributes()
      this.getProduct();
      this.getProductCategories();
      this.getattributes();
      //this.getMerchants()
    },
    handleCreate2() {
      this.editproduct = false;
      this.pageid = 1;
      this.selectedprodct = {
        name: null,
        status: "Active",
        images: [],
        image: null,
        product_type: null,
        product_type_id: null,
        type_attributes: [],
        no_stock_sale: false,
        default_type_attributes: [],
        unit_of_measure_id: null,
      };
      console.log("form handlecreate2 : ", this.selectedprodct);
      this.showaddproductdialog = true;
    },
    handleEdit2(rw) {
      this.showaddproductdialog = true;
      this.editproduct = true;
      this.pageid = 1;
      this.selectedprodct = { ...rw };
      console.log("form handlecreate2 : ", this.selectedprodct);
    },
    handleDialogClose(val) {
      this.showaddproductdialog = false;
      this.pageid = 0;
      this.editproduct = false;
      if (val) {
        this.$notify({
          title: "New Product Added",
          message: "Successfully Saved",
          type: "success",
          duration: 2000,
        });
        this.init_create();
      }
    },
    changeAttributes() {
      this.listLoading2 = true;
      if (!this.temp.attributes) this.temp.attributes = [];
      var r = [];
      var a = this.idwiseattributes;
      var b = 0;
      var gotid = null;
      for (var k in this.selectedAttributes) {
        b = this.selectedAttributes[k];
        gotid = null;
        for (var key in this.temp.originalattributes)
          if (this.temp.originalattributes[key].attribute_id == b) {
            gotid = this.temp.originalattributes[key].id;
          }
        r.push({
          id: gotid,
          product_id: this.temp.id,
          attribute_id: a[b].id,
          attribute_name: a[b].name,
          attrribute_value: a[b].value,
          merchant_id: getToken(),
        });
      }
      this.temp.attributes = r;
      console.log(this.temp, this.selectedAttributes, this.idwiseattributes);
      this.dialogAddAttributeVisible = false;
      this.listLoading2 = false;
    },
    getattributes() {
      postJson("getartibutes", { token: getToken() }, "all").then(
        (response) => {
          this.atributes = response.data.data;
          this.idwiseattributes = [];
          for (var k in this.atributes)
            this.idwiseattributes[this.atributes[k].id] = {
              ...this.atributes[k],
            };
          console.log("attributes - ", this.atributes, this.idwiseattributes);
        }
      );
    },
    handleAddAttribute(atr) {
      atr = { ...this.temp };
      this.selectedAttribute = null;
      this.selectedAttributes = [];
      for (var k in this.temp.attributes)
        this.selectedAttributes.push(this.temp.attributes[k].attribute_id);
      console.log(this.selectedAttributes);
      this.dialogAAStatus = "Add Attribute for Product " + this.temp.name;
      this.dialgAAcreate = true;
      this.dialogAddAttributeVisible = true;
    },
    handleCreateFile(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file = file.raw;
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_5(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file5 = file.raw;
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_1(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file1 = file.raw;
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_2(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file2 = file.raw;
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_3(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file3 = file.raw;
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_4(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file4 = file.raw;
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
      if (typeof page === "undefined") {
        page = 1;
      }
      this.listLoading = true;
      // getProductCategories(page, this.search).then(response => {
      //   console.log('product category=>',response.data.data)
      //   this.categories = response.data.data.productCategory.data
      //   setTimeout(() => {
      //     this.listLoading = false
      //   }, 1.5 * 1000)
      // })
      var data = { token: this.product_query.token, page: "all" };
      postJson("shop/product-category", data, "all").then((res) => {
        var catwithparent = [...res.data.data.categorieswithparent];
        this.cat_object = {};
        for (var k in catwithparent) {
          this.cat_object[catwithparent[k].product_category_id] = {
            ...catwithparent[k],
          };
        }
        console.log("object", this.cat_object);
        setTimeout(() => {
          this.listLoading = false;
        }, 1.5 * 1000);
      });
    },
    getMerchants() {
      this.loading = true;
      getAllMerchant().then((response) => {
        this.merchants = response.data.data;
        var helpingmerchantvar = { ...this.merchants };
        var key = 0,
          key2 = 0;
        var a = { id: null, name: "ALL Merchant" };
        this.merchanttofilter[key] = a;
        for (var k in helpingmerchantvar) {
          if (helpingmerchantvar[k].type == "shop") {
            key++;
            this.merchanttofilter[key] = helpingmerchantvar[k];
            this.shops[key2] = helpingmerchantvar[k];
            key2++;
          }
        }
        console.log("marchant datas", this.merchants, this.merchanttofilter);
        /*setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)*/
      });
    },
    handleCreateFil_4() {},
    filterCategory(id) {
      this.temp.category_id = null;
      this.selectedcatagory = null;
      console.log("merchant id", id);
      const result = this.categories.filter(
        (element) => element.merchant_id === id
      );
      console.log("result id", result);
      this.filteredCategories = result;
    },
    getProduct(page) {
      if (typeof page === "undefined") {
        page = 1;
      }
      this.product_query.page = page;
      this.product_query.search = this.search;
      //this.listLoading = true
      console.log("Quarrey inside this.getProduct", this.product_query);
      getShopProduct(this.product_query).then((response) => {
        this.list = response.data.data.product;
        // this.sumTotal = res.data.data.total.total
        this.merchant = response.data.data.merchant;
        this.catagories = response.data.data.catagories;
        this.units = response.data.data.units;
        console.log("Merchant=>", this.merchant);
        // this.extra = response.data.extra
        //this.listLoading = false
        setTimeout(() => {}, 12.5 * 1000);
      });
    },
    ClearSearch() {
      this.search = "";
      this.getProduct();
    },
    handleFilter() {
      this.listQuery.page = 1;
      this.getProduct();
    },
    sortChange(data) {
      const { prop, order } = data;
      if (prop === "ProductId") {
        this.sortByID(order);
      }
    },
    sortByID(order) {
      if (order === "ascending") {
        this.listQuery.sort = "+ProductId";
      } else {
        this.listQuery.sort = "-ProductId";
      }
      this.handleFilter();
    },
    resetTemp() {
      this.temp = {};
      this.selectedcatagory = null;
    },
    handleCreate() {
      this.activeName = "1";
      this.resetTemp();
      this.temp.merchant_id = this.merchant.id;
      this.selectedunit = 1;
      this.temp.unit_of_measure_id = 1;
      this.temp.originalattributes = [];
      // console.log('add product')
      this.dialogStatus = "create";
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },
    createData() {
      console.log("temp=", this.temp);
      console.log("catagory", this.selectedcatagory);
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          const formData = new FormData();
          formData.append("thumbnail", this.files.file);
          // for (let file of this.fileList) {
          //   this.files.files.push(file.raw)
          //   // formData.append('product_image', image)
          // }
          formData.append("product_image1", this.files.file1);
          formData.append("product_image2", this.files.file2);
          formData.append("product_image3", this.files.file3);
          formData.append("product_image4", this.files.file4);
          formData.append("product_image5", this.files.file5);
          formData.append("name", this.temp.name);
          formData.append("url_3d_model", this.temp.url_3d_model);
          formData.append("barcode", this.temp.barcode);
          formData.append("description", this.temp.description);
          formData.append("buying_price", this.temp.buying_price);
          formData.append("selling_price", this.temp.selling_price);
          formData.append("mrp", this.temp.mrp);
          formData.append("expired_date", this.temp.expired_date);
          formData.append("category_id", this.temp.category_id);
          formData.append("merchant_id", this.temp.merchant_id);
          formData.append("unit_of_measure_id", this.temp.unit_of_measure_id);
          this.buildFormData(formData, this.temp.attributes, "attributes");
          createProduct(formData).then(() => {
            console.log("dataaaaaaa", formData);
            this.fileList = null;
            this.getProduct();
            this.dialogFormVisible = false;
            this.$notify({
              title: "Saved",
              message: "Successfully Saved",
              type: "success",
              duration: 2000,
            });
          });
        }
      });
    },

    handleUpdate(row) {
      this.activeName = "1";
      console.log("product lsdfdf", row);
      this.temp = Object.assign({}, row); // copy obj
      this.temp.originalattributes = { ...row.attributes };
      console.log("update data", this.temp);
      this.selectedcatagory = this.temp.category_id;
      this.selectedunit = this.temp.unit_of_measure_id;
      const result = this.categories.filter(
        (element) => element.merchant_id === this.temp.merchant_id
      );
      this.filteredCategories = result;
      this.dialogStatus = "update";
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },
    updateData() {
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          const formData = new FormData();
          formData.append("thumbnail", this.files.file);
          // for (let i = 0; i < this.files.files.length; i++) {
          //   const file = this.files.files[i]
          //   console.log('multiple data', file)
          //   formData.append('product_image[' + i + ']', file)
          // }
          // formData.append('product_image', this.files.files)
          formData.append("name", this.temp.name);
          formData.append("barcode", this.temp.barcode);
          formData.append("description", this.temp.description);
          formData.append("buying_price", this.temp.buying_price);
          formData.append("selling_price", this.temp.selling_price);
          formData.append("url_3d_model", this.temp.url_3d_model);
          formData.append("mrp", this.temp.mrp);
          formData.append("expired_date", this.temp.expired_date);
          formData.append("category_id", this.temp.category_id);
          formData.append("merchant_id", this.temp.merchant_id);
          formData.append("unit_of_measure_id", this.temp.unit_of_measure_id);
          this.buildFormData(formData, this.temp.attributes, "attributes");
          //formData.append('attributes', JSON.stringify(this.temp.attributes))
          updateProduct(formData, this.temp.id).then(() => {
            this.getProduct();
            this.dialogFormVisible = false;
            this.$notify({
              title: "Saved",
              message: "Successfully Updated",
              type: "success",
              duration: 2000,
            });
          });
        }
      });
    },
    buildFormData(formData, data, parentKey) {
      if (
        data &&
        typeof data === "object" &&
        !(data instanceof Date) &&
        !(data instanceof File)
      ) {
        Object.keys(data).forEach((key) => {
          this.buildFormData(
            formData,
            data[key],
            parentKey ? `${parentKey}[${key}]` : key
          );
        });
      } else {
        const value = data == null ? "" : data;

        formData.append(parentKey, value);
      }
    },
    handleDelete(row) {
      // console.log('delete',row)
      deleteProduct(row.id).then(() => {
        this.getProduct();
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
    // handleFetchPv(pv) {
    //   fetchPv(pv).then(response => {
    //     this.pvData = response.data.pvData
    //     this.dialogPvVisible = true
    //   })
    // },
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
        background: #34bfa3;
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
      color: #34bfa3;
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

.split-para {
  display: block;
  margin: 10px;
  font-weight: bold;
  color: gray;
}
.split-para span {
  display: block;
  float: right;
  width: 44%;
  margin-left: 10px;
}
</style>
