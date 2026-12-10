<template>
  <div class="app-container">
    <div class="filter-container">
      <!--<el-input v-model="search" placeholder="Title" style="width: 200px;" class="filter-item"/>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="getProductCategories()">Search</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="ClearSearch()">Clear Search</el-button>-->
      <el-select
        v-if="is_admin"
        filterable
        v-model="admin.merchant_id"
        @change="adminmerchantselected()"
      >
        <el-option
          v-for="item in merchantslist"
          :key="item.id"
          :label="
            item.name +
            ' - ' +
            item.shopping_mall.name +
            ' ' +
            getlevel(item.shopping_mall.levels, item.shopping_mall_level_id)
          "
          :value="item.id"
        >
          <span
            >{{ item.name }} - {{ item.shopping_mall.name }}
            {{
              getlevel(item.shopping_mall.levels, item.shopping_mall_level_id)
            }}</span
          >
        </el-option>
      </el-select>
      <el-button class="wrapper-shopOffer"
        ><el-button
          class="filter-item"
          style="margin-left: 10px"
          type="primary"
          icon="el-icon-plus"
          @click="handleCreate"
          >Add Offer</el-button
        ></el-button
      >
    </div>
    <el-table
      class="wrapper-shopOffer"
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 100%"
      ><!--@sort-change="sortChange"-->
      <el-table-column
        :label="$t('table.id')"
        prop="id"
        sortable="custom"
        align="center"
        width="65"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column
        v-if="is_admin"
        :label="$t('Shopping Mall')"
        min-width="200px"
      >
        <template slot-scope="scope">
          <span>{{
            shoppingmall(
              scope.row.shopping_mall_id,
              scope.row.shopping_mall_level_id
            )
          }}</span>
        </template>
      </el-table-column>
      <el-table-column v-if="is_admin" :label="$t('Shop ')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ showmerchant(scope.row.merchant) }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Product Name')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.product_title }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Description')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.product_descriptin }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Thumbnail')" min-width="80px">
        <template slot-scope="scope">
          <img :src="scope.row.product_thumbnail" width="40" height="40" />
        </template>
      </el-table-column>
      <el-table-column :label="$t('Offer Description')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.offer_description }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Discount')" min-width="80px">
        <template slot-scope="scope">
          <span>{{ scope.row.discount_percent }} %</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Valid From')" min-width="80px">
        <template slot-scope="scope">
          <span>{{ scope.row.valid_from }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Valid Till')" min-width="80px">
        <template slot-scope="scope">
          <span>{{ scope.row.valid_to }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Status')" min-width="80px">
        <template slot-scope="scope">
          <span>{{ scope.row.is_active == true ? "Active" : "Inactive" }}</span>
        </template>
      </el-table-column>
      <el-table-column
        :label="$t('Action')"
        align="center"
        width="230"
        class-name="small-padding fixed-width"
      >
        <template slot-scope="scope">
          <el-button
            type="primary"
            size="mini"
            @click="handleUpdate(scope.row)"
            >{{ $t("table.edit") }}</el-button
          >
          <el-button
            v-if="scope.row.is_active"
            type="danger"
            size="mini"
            @click="handledisable(scope.row)"
            >{{ $t("Inactive") }}</el-button
          >
          <el-button
            v-if="!scope.row.is_active"
            type="warning"
            size="mini"
            @click="handleenable(scope.row)"
            >{{ $t("Active") }}</el-button
          >
        </template>
      </el-table-column>
    </el-table>
    <pagination
      :data="list"
      :limit="10"
      style="float: right; margin-top: 15px"
      @pagination-change-page="getofferes"
    />
    <!--Dialog for create and edit-->
    <el-dialog :title="dialog.addtitle" :visible.sync="dialog.addvisible">
      <el-form
        ref="dataForm"
        :rules="rules"
        :model="temp"
        label-position="left"
        label-width="160px"
        style="width: 400px; margin-left: 50px"
      >
        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id" />
        </el-form-item>

        <el-form-item
          v-if="is_admin && dialog.addtype == 'create'"
          :label="$t('Shopping Mall')"
          prop="shopping_mall_id"
        >
          <el-select
            v-model="shopselect.shopping_mall_id"
            style="width: 100%"
            @change="shopselect_mallchanged"
            ><!--@change="productinfototemp"-->
            <el-option
              v-for="item in malls"
              :key="item.id"
              :label="item.name + ': ' + item.address"
              :value="item.id"
            >
              <img :src="item.thumbnail" width="40" height="40" />
              <span style="color: #8492a6; font-size: 13px">{{
                item.name + ": " + item.address
              }}</span>
            </el-option>
          </el-select>
        </el-form-item>

        <el-form-item
          v-if="is_admin && dialog.addtype == 'create'"
          :label="$t('Level')"
          prop="shopping_mall_level_id"
        >
          <el-select
            v-model="shopselectlevel"
            :disabled="!activelevelselect"
            style="width: 100%"
            @change="shopselect_levelchanged"
            ><!--@change="productinfototemp"-->
            <el-option
              v-for="item in mallslevel"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            >
              <span style="color: #0f3872; font-size: 13px">{{
                item.name
              }}</span>
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          v-if="is_admin && dialog.addtype == 'create'"
          :label="$t('Shop')"
          prop="merchant_id"
        >
          <el-select
            v-model="shopselectmerchant"
            :disabled="!activemerchantselect"
            style="width: 100%"
            @change="shopselected"
            ><!--@change="productinfototemp"-->
            <el-option
              v-for="item in shops"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            >
              <span style="color: #0f3872; font-size: 13px">{{
                item.name
              }}</span>
            </el-option>
          </el-select>
        </el-form-item>

        <el-form-item
          v-if="dialog.addtype == 'create'"
          :disabled="is_admin && !productenable"
          :label="$t('Product')"
          prop="prduct_id"
        >
          <el-select
            v-model="temp.product_id"
            multiple
            placeholder="Select Product"
            style="width: 100%"
            ><!--@change="productinfototempmultiple()"-->
            <el-option
              v-for="item in products"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            >
              <img :src="item.thumbnail" width="40" height="40" />
              <span style="color: #8492a6; font-size: 13px">{{
                item.name
              }}</span>
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item v-else :label="$t('Product')" prop="prduct_id">
          <el-select
            v-model="temp.product_id"
            :disabled="true"
            style="width: 100%"
            ><!--@change="productinfototemp"-->
            <el-option
              v-for="item in products"
              :key="item.id"
              :label="item.name + ': ' + item.description"
              :value="item.id"
            >
              <img :src="item.thumbnail" width="40" height="40" />
              <span style="color: #8492a6; font-size: 13px">{{
                item.name
              }}</span>
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Discount (%)')" prop="discount_percent">
          <el-input
            v-model="temp.discount_percent"
            type="number"
            max="99.99"
            placeholder="discount"
          />
        </el-form-item>
        <el-form-item :label="$t('Description')" prop="Offer Description">
          <el-input v-model="temp.offer_description" placeholder="Name" />
        </el-form-item>
        <el-form-item :label="$t('Valid From')" prop="valid_from">
          <el-date-picker
            v-model="temp.valid_from"
            type="date"
            placeholder="Select date"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item :label="$t('Valid Till')" prop="valid_to">
          <el-date-picker
            v-model="temp.valid_to"
            type="date"
            placeholder="Select date"
            style="width: 100%"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialog.addvisible = false">{{
          $t("table.cancel")
        }}</el-button>
        <el-button
          type="primary"
          @click="dialog.addtype === 'create' ? createData() : updateData()"
          >{{ $t("table.confirm") }}</el-button
        >
      </div>
    </el-dialog>
    <el-dialog :title="dialog.addtitle" :visible.sync="dialog.addvisibleadmin">
      <el-form
        ref="dataForm"
        :rules="rules"
        :model="temp"
        label-position="left"
        label-width="160px"
        style="width: 400px; margin-left: 50px"
      >
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialog.addvisibleadmin = false">{{
          $t("table.cancel")
        }}</el-button>
      </div>
    </el-dialog>
    <!-- <el-dialog :title="dialogAAStatus" :visible.sync="dialogAddAttributeVisible">
      <el-form ref="dataForm2" :rules="rules2" :model="temp2" label-position="left" label-width="180px" style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('Attribute')" prop="selectattribute_id">
            <el-select v-model="selectedAttributes"  multiple placeholder="Select attribute" style="width: 100%">
              <el-option
                v-for="item in atributes"
                :key="item.id"
                :label="item.name + ' : '+item.value"
                :value="item.id"/>
            </el-select>
          </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogAddAttributeVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="changeAttributes">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>   -->
  </div>
</template>

<script>
import {
  getshopProductCategories,
  getProductCategories,
  createProductCategory,
  updateProductCategory,
  deleteProductCategory,
  getMerchants,
} from "@/api/sales";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils";
import pagination from "laravel-vue-pagination";
import { getToken, getusertype } from "@/utils/auth";
import { postJson, getPage } from "@/api/general";

export default {
  name: "shopoffers",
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
      merchantslist: [],
      admin: {
        merchant_id: null,
      },
      listLoading: false,
      prducts: [],
      dialog: {
        addtitle: "",
        addvisible: false,
        addtype: "",
        addvisibleadmin: false,
      },
      list: {
        data: [],
      },
      rules: {},
      offerfillables: {
        // product_title:null,
        //  product_descriptin:null,
        //  product_thumbnail:null,
        offer_description: null,
        discount_percent: null,
        valid_from: null,
        valid_to: null,
        shopping_mall_id: null,
        shopping_mall_level_id: null,
        merchant_id: null,
        product_id: null,
      },
      merchant: {},
      temp: {},
      is_admin: false,
      previous: {},
      products: [],
      token: null,
      tableKey: null,
      urls: {
        getofferes: "getshopoffers",
        addoffer: "newshopoffer",
        updateoffer: "updateshopoffer",
        updatealloffer: "updateshopalloffer",
        deactivateoffer: "disableshopoffer",
        getshopproducts: "shop/products",
        allmalls: "shopping-malls", //get
        allshopsofamall: "/mallitems/mallshop/", //{mallowner_email} -> get ?allshop=1
      },
      unfilteredlist: [],
      malls: [],
      shops: [],
      mallbyid: [],
      levebyid: [],
      shopselect: [],
      mallslevel: [],
      shopselectlevel: null,
      activelevelselect: false,
      mallmerchant: [],
      activemerchantselect: false,
      shopselectmerchant: null,
      mallemail: null,
      productenable: false,
    };
  },
  computed: {},
  created() {
    //this.test()
    this.token = getToken();
    if (getusertype() == "Admin") {
      this.is_admin = true;
      this.getMerchants();
      this.getallmall();
    } else {
      this.getproducts();
    }
    this.getofferes();
    console.log("Is Admin: ", this.is_admin);
  },
  methods: {
    adminmerchantselected() {
      //this.list filter by merchant
      this.listLoading = true;
      var lst = { ...this.unfilteredlist.data };
      var nl = [];
      for (var k in lst)
        if (lst[k].merchant_id == this.admin.merchant_id)
          nl.push({ ...lst[k] });
      this.list.data = { ...nl };
      this.listLoading = false;
      console.log(this.list.data, this.unfilteredlist.data);
    },
    getMerchants() {
      getMerchants("all=yes&type=shop").then((response) => {
        this.merchantslist = response.data.data;
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000);
      });
    },
    getlevel(levels, id) {
      var level = null;
      if (levels && id)
        for (var k in levels)
          if (levels[k].id == id) level = "[Level: " + levels[k].name + "]";
      return level;
    },
    showmerchant(merchant) {
      if (merchant) if (merchant.name) return merchant.name;
      return "Error: MNF";
    },
    shopselected() {
      var merchant_id = this.shopselectmerchant;
      this.merchant = {};
      for (var k in this.shops)
        if (this.shops[k].id == merchant_id)
          this.merchant = { ...this.shops[k] };

      this.getproducts();
      this.productenable = true;
      this.temp.product_id = [];
      // this.dialog.addvisibleadmin=false
      //this.handleCreate(false)
    },
    shopselect_mallchanged() {
      this.shopselect.shopping_mall_level_id = null;
      this.shopselect.merchant_id = null;
      this.mallslevel = [];
      this.mallmerchant = [];
      this.activelevelselect = true;
      this.activemerchantselect = false;
      var mallid = this.shopselect.shopping_mall_id;
      this.merchant = {};
      for (var k in this.malls)
        if (this.malls[k].id == mallid) {
          this.mallslevel = { ...this.malls[k].levels };
          this.mallemail = this.malls[k].email;
        }
    },
    shopselect_levelchanged() {
      this.merchant = {};
      this.shopselect.merchant_id = null;
      this.activemerchantselect = true;
      var levelid = this.shopselectlevel;
      this.shopselect.shopping_mall_level_id = this.shopselectlevel;

      this.getshopsofamall(this.mallemail, levelid);
      console.log(levelid);
    },
    shoppingmall(mall_id, level_id) {
      var level = "";
      var mal = "";
      if (this.levebyid[level_id]) level = this.levebyid[level_id].name;
      if (this.mallbyid[mall_id]) mal = this.mallbyid[mall_id].name;

      return level + ", " + mal;
    },
    getallmall() {
      getPage(this.urls.allmalls).then((response) => {
        this.malls = response.data.data;
        this.mallbyid = [];
        this.levebyid = [];
        for (var km in this.malls) {
          this.mallbyid[this.malls[km].id] = { ...this.malls[km] };
          var a = { ...this.malls[km].levels };
          for (var kl in a) this.levebyid[a[kl].id] = { ...a[kl] };
        }
        console.log("sort", this.levebyid, this.mallbyid);
        //this.$notify()
      });
    },
    getshopsofamall(email, levelid) {
      this.shops = [];
      getPage(this.urls.allshopsofamall + email + "?allshop=1").then(
        (response) => {
          var a = response.data.data;
          for (var k in a)
            if (a[k].shopping_mall_level_id == levelid) this.shops.push(a[k]);
          //this.$notify()
        }
      );
    },
    updateData() {
      var data = { ...this.temp };
      if (this.is_admin) data.token = data.merchant.email;
      else data.token = this.token;
      postJson(this.urls.updateoffer, data).then((response) => {
        this.getofferes();
        this.dialog.addvisible = false;
        //this.$notify()
      });
    },
    createData() {
      this.fixedttemp();
      var data = { ...this.temp };
      if (this.is_admin) data.token = this.merchant.email;
      else data.token = this.token;

      postJson(this.urls.addoffer, data).then((response) => {
        this.getofferes();
        this.dialog.addvisible = false;
        //this.$notify()
      });
    },
    fixedttemp() {
      this.temp.shopping_mall_id = this.merchant.shopping_mall_id;
      this.temp.shopping_mall_level_id = this.merchant.shopping_mall_level_id;
      this.temp.merchant_id = this.merchant.id;
    },
    productinfototemp() {
      for (var k in this.products) {
        if (this.products[k].id == this.temp.product_id) {
          this.temp.product_thumbnail = this.products[k].thumbnail;
          this.temp.product_title = this.products[k].name;
          this.temp.product_descriptin = this.products[k].description;
        }
      }
    },
    productinfototempmultiple() {
      for (var key in this.temp.product_id)
        for (var k in this.products) {
          if (this.products[k].id == this.temp.product_id[key]) {
            this.temp.product_thumbnail[key] = this.products[k].thumbnail;
            this.temp.product_title[key] = this.products[k].name;
            this.temp.product_descriptin[key] = this.products[k].description;
          }
        }
    },
    handleCreate(frc = true) {
      this.temp = { ...this.offerfillables };
      this.fixedttemp();
      this.temp.product_id = [];
      //this.temp.product_thumbnail = []
      // this.temp.product_title = []
      // this.temp.product_descriptin=[]
      this.dialog.addtitle = "Create Product Offer";
      this.dialog.addtype = "create";
      if (this.is_admin) {
        //&&frc
        this.shopselect = [];
        // this.dialog.addvisibleadmin=true
        // this.dialog.addtitle="Select Shop"
        this.activelevelselect = false;
        this.activemerchantselect = false;
        this.shopselectlevel = null;
        this.shopselectmerchant = null;
        this.merchant = {};
        this.productenable = false;
      }
      //else
      this.dialog.addvisible = true;
      console.log("handle creat-> ", this.temp, this.dialog);
    },
    handledisable(rw) {
      this.temp = { ...rw };
      this.temp.is_active = false;
      this.updateData();
      console.log("handle update-> ", this.temp);
    },
    handleenable(rw) {
      this.$confirm(
        'This will Enable This offer. But it will also disable all other offer of this product. Are you sure to Enable only this Offer for this product: "' +
          rw.product_title +
          " : " +
          rw.product_descriptin +
          '" ?'
      )
        .then((_) => {
          this.EnableConfirmed(rw);
          done();
        })
        .catch((_) => {});
    },
    EnableConfirmed(rw) {
      this.temp = { ...rw };
      this.temp.is_active = true;
      this.updateData();
      console.log("handle update-> ", this.temp);
    },
    handleUpdate(rw) {
      this.temp = { ...rw };
      if (this.is_admin) {
        this.merchant = { ...this.temp.merchant };
        this.getproducts();
      }
      //  this.fixedttemp()
      // this.temp.product_id=null,
      //this.temp.product_thumbnail = []
      // this.temp.product_title = []
      // this.temp.product_descriptin=[]
      this.dialog.addtitle = "Update Product Offer";
      this.dialog.addtype = "update";
      this.dialog.addvisible = true;
      console.log("handle update-> ", this.temp);
    },
    getproducts() {
      if (this.is_admin) var tkn = this.merchant.email;
      else var tkn = this.token;
      postJson(this.urls.getshopproducts, { token: tkn }, "all").then(
        (response) => {
          this.products = response.data.data.product;
          console.log("Products=>", this.products);
        }
      );
    },
    getofferes(page) {
      if (typeof page === "undefined") page = 1;
      this.listLoading = true;
      var url = this.urls.getofferes;
      if (this.is_admin) {
        url = "/common/all/offers";
        getPage(url).then((response) => {
          console.log("Offers=>", response.data);
          this.list = { ...response.data };
          this.unfilteredlist = { ...response.data };
          //this.merchant = response.data.merchant
          setTimeout(() => {
            this.listLoading = false;
          }, 1.5 * 1000);
        });
      } else {
        postJson(url, { token: this.token }, page).then((response) => {
          console.log("Offers=>", response.data);
          this.list = response.data.data;
          this.merchant = response.data.merchant;
          setTimeout(() => {
            this.listLoading = false;
          }, 1.5 * 1000);
        });
      }
    },
  },
};
</script>

<style scoped>
.wrapper-shopOffer {
  padding: 25px 25px 15px 15px;
  background-color: #fff;
  border-radius: 15px;
  box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
  transition: all 0.3s cubic-bezier(0, 0, 0.5, 1);
}
.wrapper-shopOffer:hover {
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01, 1.01, 1.01);
}
</style>
