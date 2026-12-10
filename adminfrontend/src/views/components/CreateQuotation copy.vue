<template>
  <div class="app-container">
    <!--    {{ chartOfAccountForIncome }}-->
    <!--    {{ salesConfigList }}-->
    <!-- <el-dialog :visible.sync="dialogShow" title="Create new product" width="100%" :close-on-press-escape="false" :lock-scroll="true" :close-on-click-modal="false" :show-close="false" @close="handleClose"> -->
    <el-row>
      <el-button plain icon="el-icon-arrow-left" @click="handleBack"></el-button>
      <!-- <span style="position:relative; left:45%;">{{operationmode}} Product</span>  -->
      <span style="position: relative; left: 10px; text-align: left" class="contents-header__title">{{ $t("make a quote")
      }}</span>
      <p style="position: relative; left: 0px; text-align: left" class="contents-header__text">
        Please enter the required information to create a quote.
      </p>
      <!-- <span style="float:right;">....</span>  -->
    </el-row>

    <el-form ref="dataForm" :rules="rules" :model="productTemp" label-position="top" label-width="180px"
      style="width: 100%">
      <el-form-item :label="$t('table.id')" prop="id" hidden>
        <el-input v-model="productTemp.id" placeholder="id" />
      </el-form-item>
      <el-row :gutter="10">
        <el-col :xs="24" :sm="14" :md="15" :lg="17" :xl="19">
          <!-- left column  -->

          <el-card class="box-card" style="margin-bottom: 20px">
            <div slot="header" class="clearfix">
              <span class="section-title__text">basic information</span>
            </div>

            <!-- <div slot="header" class="clearfix">
                <span>Card name</span>
                <el-button style="float: right; padding: 3px 0" type="text">Operation button</el-button>
              </div> -->

            <el-form-item class="field-label" :label="$t('Suppliers')" prop="name">
              <!-- <el-input v-model="productTemp.name" :placeholder="$t('')"/> -->
              <create-suppliers />
            </el-form-item>

            <el-form-item class="field-label" :label="$t('Quotation number')" prop="name">
              <el-input v-model="productTemp.name" :placeholder="$t('20230413-1')" />
            </el-form-item>

            <el-form-item class="field-label" :label="$t('date of issue')" prop="name">
              <div class="block">
                <el-date-picker v-model="datevalue1" type="datetime" placeholder="Select date and time">
                </el-date-picker>
              </div>
            </el-form-item>

            <el-form-item class="field-label" :label="$t('payment deadline')" prop="name">
              <div class="block">
                <el-date-picker v-model="datevalue2" type="datetime" placeholder="Select date and time">
                </el-date-picker>
              </div>
            </el-form-item>

            <el-checkbox v-model="checked">use the Japanese calendar</el-checkbox>

            <el-form-item class="field-label" :label="$t('subject')" prop="description">
              <el-input v-model="productTemp.description" type="textarea" :rows="2" placeholder="" />
            </el-form-item>
          </el-card>

          <el-card class="box-card" style="margin-bottom: 20px">
            <!-- Pricing -->
            <div slot="header" class="clearfix">
              <span class="section-title__text">Quotation source information</span>
            </div>
            <el-collapse v-model="activeNames" @change="handleChange">
              <el-collapse-item title="Change quoter information" name="1">
                <el-form-item class="field-label" :label="$t('family name')" prop="name">
                  <el-input v-model="productTemp.name" :placeholder="$t('')" />
                </el-form-item>

                <el-row :gutter="10">
                  <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                    <el-form-item class="field-label" :label="$t('Company name/brand name')" prop="sku">
                      <el-input v-model="productTemp.sku" :placeholder="productTemp.name" />
                    </el-form-item>
                  </el-col>
                  <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                    <el-form-item class="field-label" :label="$t('Department/Affiliation')" prop="barcode">
                      <el-input-number :controls="false" v-model="productTemp.barcode" placeholder="1209384468"
                        style="width: 100%" />
                    </el-form-item>
                  </el-col>
                </el-row>

                <el-form-item class="field-label" :label="$t('post code')" prop="name">
                  <el-input v-model="productTemp.name" :placeholder="$t('')" />
                </el-form-item>

                <el-form-item class="field-label" :label="$t('address')" prop="name">
                  <el-input v-model="productTemp.name" :placeholder="$t('')" />
                </el-form-item>

                <el-form-item class="field-label" :label="$t('Building name/floor/room number, etc.')" prop="name">
                  <el-input v-model="productTemp.name" :placeholder="$t('')" />
                </el-form-item>

                <el-row :gutter="10">
                  <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                    <el-form-item class="field-label" :label="$t('TEL')" prop="sku">
                      <el-input v-model="productTemp.sku" :placeholder="productTemp.name" />
                    </el-form-item>
                  </el-col>
                  <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                    <el-form-item class="field-label" :label="$t('FAX')" prop="barcode">
                      <el-input-number :controls="false" v-model="productTemp.barcode" placeholder=""
                        style="width: 100%" />
                    </el-form-item>
                  </el-col>

                  <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                    <el-form-item class="field-label" :label="$t('mail address')" prop="barcode">
                      <el-input-number :controls="false" v-model="productTemp.barcode" placeholder=""
                        style="width: 100%" />
                    </el-form-item>
                  </el-col>
                </el-row>

                <el-form-item class="field-label" :label="$t('Registration number')" prop="name">
                  <el-input v-model="productTemp.name" :placeholder="$t('')" />
                </el-form-item>

                <el-form-item class="field-label" :label="$t('logo')" prop="image">
                  <el-upload class="avatar-uploader" action="https://jsonplaceholder.typicode.com/posts/"
                    :auto-upload="false" :show-file-list="false" :on-preview="handleAvatarSuccess"
                    :on-success="handleAvatarSuccess" :on-change="handleAvatarSuccess">
                    <br />
                    <div class="el-upload__text">Drag and drop or select</div>
                    <!-- <img v-if="imageUrl" :src="imageUrl" class="avatar" />
                    <i v-else class="el-icon-plus avatar-uploader-icon"></i> -->

                    <div class="el-upload__text" style="color: #00b12c">
                      file
                    </div>
                    <div class="el-upload__text" style="padding-left: 20px; padding-right: 20px">
                      Supported extensions: .jpeg, .png, .gif
                    </div>
                  </el-upload>
                  <samp>Recommended size: 500px wide x 120px high</samp>
                </el-form-item>

                <el-form-item class="field-label" :label="$t('impression')" prop="image">
                  <el-upload class="avatar-uploader" action="https://jsonplaceholder.typicode.com/posts/"
                    :auto-upload="false" :show-file-list="false" :on-preview="handleAvatarSuccess"
                    :on-success="handleAvatarSuccess" :on-change="handleAvatarSuccess">
                    <br />
                    <div class="el-upload__text">Drag and drop or select</div>
                    <!-- <img v-if="imageUrl" :src="imageUrl" class="avatar" />
                    <i v-else class="el-icon-plus avatar-uploader-icon"></i> -->

                    <div class="el-upload__text" style="color: #00b12c">
                      file
                    </div>
                    <div class="el-upload__text" style="padding-left: 20px; padding-right: 20px">
                      Supported extensions: .jpeg, .png, .gif
                    </div>
                  </el-upload>
                  <samp>Recommended size: 150px wide x 150px high</samp>
                </el-form-item>
                <!-- <el-form-item
                  :label="$t('impression')"
                  prop="images"
                >
                  <el-upload
                    :auto-upload="false"
                    action="https://jsonplaceholder.typicode.com/posts/"
                    list-type="picture-card"
                    :on-preview="handlePictureCardPreview"
                    :on-remove="handleRemove"
                    :on-change="handleimagechanged"
                    :limit="5"
                    ref="upload"
                  >
                    <i class="el-icon-plus"></i>
                  </el-upload>
                  <el-dialog :visible.sync="dialogVisible">
                    <img width="100%" :src="dialogImageUrl" alt="" />
                  </el-dialog>
                </el-form-item> -->
              </el-collapse-item>
            </el-collapse>
          </el-card>

          <el-card class="box-card" style="margin-bottom: 20px">
            <!-- Store and Stock -->
            <div slot="header" class="clearfix">
              <!-- <span>Item details</span> -->
              <div style="display: flex">
                <p class="section-title__text">Item details</p>
                <!-- <p style="margin-left: 80%">Taxation settings</p> -->
                <el-button style="margin-left: 80%" type="button" @click="dialogVisible = true">Taxation
                  settings</el-button>
              </div>

              <el-dialog title="Taxation settings" :visible.sync="dialogVisible" width="40%" :before-close="handleClose">
                <!-- <span>This is a message</span> -->
                <div style="margin-bottom: 20px">
                  <p class="field-label">sale tax</p>
                  <el-radio-group v-model="radio" title="sale tax">
                    <el-radio :label="3">Display without tax</el-radio>
                    <el-radio :label="6">Display including tax</el-radio>
                    <el-radio :label="9">Including tax (tax exempt)</el-radio>
                  </el-radio-group>
                </div>

                <div style="margin-bottom: 20px">
                  <p class="field-label">consumption tax rate</p>
                  <el-radio-group v-model="radio2" title="sale tax">
                    <el-radio :label="3">8%</el-radio>
                    <el-radio :label="6">10%</el-radio>
                  </el-radio-group>
                </div>

                <div style="margin-bottom: 20px">
                  <p class="field-label">Consumption tax rounding</p>
                  <el-radio-group v-model="radio3" title="sale tax">
                    <el-radio :label="3">Truncation</el-radio>
                    <el-radio :label="6">rounding up</el-radio>
                    <el-radio :label="9">rounding</el-radio>
                  </el-radio-group>
                </div>

                <div style="margin-bottom: 20px">
                  <p class="field-label">Tax withholding</p>
                  <el-radio-group v-model="radio4" title="sale tax">
                    <el-radio :label="3">none</el-radio>
                    <el-radio :label="6">Yes (10.21% reconstruction tax)</el-radio>
                    <el-radio :label="9">Yes (10%)</el-radio>
                  </el-radio-group>
                </div>

                <span slot="footer" class="dialog-footer">
                  <el-button @click="dialogVisible = false">Cancel</el-button>
                  <el-button type="primary" @click="dialogVisible = false">Confirm</el-button>
                </span>
              </el-dialog>

              <!-- <el-button style="float: right; padding: 3px 0" type="text">Operation button</el-button> -->
            </div>
            <create-invoice />
          </el-card>

          <el-card class="box-card" style="margin-bottom: 20px">
            <!-- Store and Stock -->
            <div slot="header" class="clearfix">
              <span class="section-title__text">remarks</span>
              <!-- <el-button style="float: right; padding: 3px 0" type="text">Operation button</el-button> -->
            </div>
            <!-- <el-form-item :label="$t('Payee')" prop="description">
                <el-input v-model="productTemp.description" type="textarea" :rows="4" placeholder=""/>
              </el-form-item>  -->
            <el-form-item class="field-label" :label="$t('remarks')" prop="description">
              <el-input v-model="productTemp.description" type="textarea" :rows="4" placeholder="" />
            </el-form-item>
          </el-card>
        </el-col>
        <!-- <el-col :xs="24" :sm="10" :md="9" :lg="7" :xl="6"> -->
        <el-col style="margin-left: 20px" :xs="24" :sm="10" :md="9" :lg="7" :xl="4">
          <!-- Right column  -->
          <el-card class="box-card">
            <!-- Product Status -->
            <div slot="header" class="clearfix">
              <span>
                <h6 class="status-box__label">Input status</h6>
              </span>
              <!-- <el-button style="float: right; padding: 3px 0" type="text">Operation button</el-button> -->
            </div>
            <el-form-item size="small">
              <div data-v-afce179e="" class="status-item">
                <div data-v-afce179e="" class="status-item__inner">
                  <svg data-v-afce179e="" width="24" height="24" viewBox="0 0 24 24" fill="none"
                    xmlns="http://www.w3.org/2000/svg" class="status-item__icon status-item__icon--color-error" style="
                        display: inline-flex;
                        fill: currentcolor;
                        width: 20px;
                        height: 20px;
                        vertical-align: bottom;
                      ">
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 13C11.45 13 11 12.55 11 12V8C11 7.45 11.45 7 12 7C12.55 7 13 7.45 13 8V12C13 12.55 12.55 13 12 13ZM13 17H11V15H13V17Z">
                    </path>
                  </svg>
                  <font style="vertical-align: inherit">
                    <font style="vertical-align: inherit">
                      1. Basic Information
                    </font>
                  </font>
                </div>
              </div>
              <div data-v-afce179e="" class="status-item">
                <div data-v-afce179e="" class="status-item__inner">
                  <svg data-v-afce179e="" width="24" height="24" viewBox="0 0 24 24" fill="none"
                    xmlns="http://www.w3.org/2000/svg" class="status-item__icon status-item__icon--color-error" style="
                        display: inline-flex;
                        fill: currentcolor;
                        width: 20px;
                        height: 20px;
                        vertical-align: bottom;
                      ">
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 13C11.45 13 11 12.55 11 12V8C11 7.45 11.45 7 12 7C12.55 7 13 7.45 13 8V12C13 12.55 12.55 13 12 13ZM13 17H11V15H13V17Z">
                    </path>
                  </svg>
                  <font style="vertical-align: inherit">
                    <font style="vertical-align: inherit">
                      2. Quotation source information
                    </font>
                  </font>
                </div>
              </div>
              <div data-v-afce179e="" class="status-item">
                <div data-v-afce179e="" class="status-item__inner">
                  <svg data-v-afce179e="" width="24" height="24" viewBox="0 0 24 24" fill="none"
                    xmlns="http://www.w3.org/2000/svg" class="status-item__icon status-item__icon--color-error" style="
                        display: inline-flex;
                        fill: currentcolor;
                        width: 20px;
                        height: 20px;
                        vertical-align: bottom;
                      ">
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 13C11.45 13 11 12.55 11 12V8C11 7.45 11.45 7 12 7C12.55 7 13 7.45 13 8V12C13 12.55 12.55 13 12 13ZM13 17H11V15H13V17Z">
                    </path>
                  </svg>
                  <font style="vertical-align: inherit">
                    <font style="vertical-align: inherit">
                      3. Item details
                    </font>
                  </font>
                </div>
              </div>
              <div data-v-afce179e="" class="status-item">
                <div data-v-afce179e="" class="status-item__inner">
                  <svg data-v-afce179e="" width="24" height="24" viewBox="0 0 24 24" fill="none"
                    xmlns="http://www.w3.org/2000/svg" class="status-item__icon status-item__icon--color-error" style="
                        display: inline-flex;
                        fill: currentcolor;
                        width: 20px;
                        height: 20px;
                        vertical-align: bottom;
                      ">
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 13C11.45 13 11 12.55 11 12V8C11 7.45 11.45 7 12 7C12.55 7 13 7.45 13 8V12C13 12.55 12.55 13 12 13ZM13 17H11V15H13V17Z">
                    </path>
                  </svg>
                  <font style="vertical-align: inherit">
                    <font style="vertical-align: inherit">
                      4. Remarks
                    </font>
                  </font>
                </div>
              </div>

              <div class="status-box__label">
                <font style="vertical-align: inherit">
                  <font style="vertical-align: inherit">Request amount</font>
                </font>
              </div>

              <table class="totals-table">
                <tr>
                  <td class="totals-table__label">
                    <strong>
                      <font style="vertical-align: inherit">
                        <font style="vertical-align: inherit">total</font>
                      </font>
                    </strong>
                  </td>
                  <td class="totals-table__value">
                    <strong data-test-id="total-amount">
                      <font style="vertical-align: inherit">
                        <font style="vertical-align: inherit">circle</font>
                      </font>
                    </strong>
                  </td>
                </tr>
              </table>

              <div class="status-box__submit">
                <button style="border: none; border-radius: 5px" data-v-3d125562="" type="button"
                  ga-label="estimate_submit"
                  class="button button--blocked-true button--disabled button--color-main button--variant-contained button--size-default"
                  data-test-id="document-edit-save" disabled="disabled">
                  <!---->
                  <!---->
                  <font style="vertical-align: inherit">
                    <font style="vertical-align: inherit">save</font>
                  </font><!---->
                </button>
              </div>
            </el-form-item>
          </el-card>
        </el-col>
      </el-row>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button v-if="operationmode == 'Create'" style="float: right; margin-left: 10px" type="primary"
        @click="createNewProduct()">Save</el-button>
      <el-button v-else="operationmode == 'Edit'" style="float: right; margin-left: 10px" type="primary"
        @click="updateProduct()">Update</el-button>
      <el-button style="float: right; margin-right: 10px" type="warning" @click="handleClose">Cancel</el-button>
    </div>

    <AddCategory @handleDialogClose="newategoryclosed" :dialogFormVisible="categoryaddvisible" :token="token"
      :merchant="merchant"></AddCategory>
    <el-dialog title="Add Opening Stock" :visible.sync="dialogAddOpeningStatus" width="60%">
      <addopeningstock v-if="dialogAddOpeningStatus" :optemp="openingTemp" :store="current_warehouseaddress"
        :stock="current_stock" :attribteEditable="productAttributesEditable" @close="dialogAddOpeningStatus = false"
        @add="addtoopeningstock" />
    </el-dialog>
  </div>
</template>
<script>
import addopeningstock from "@/views/components/addopeningstock";
import { getPurchaseConfig } from "@/api/purchase";
import { getWarehouse, getBranch } from "@/api/inventory";
import { getSalesInvoiceConfig } from "@/api/sales";
import { createProduct, updateProduct } from "../../api/inventory";
import { postJson, getPage } from "@/api/general";
import AddCategory from "@/views/components/AddCategoryDialog";
// import NewPurchase from '../purchase/NewPurchase.vue'
import CreateInvoice from "../invoy_issue/CreateInvoice.vue";
import CreateSuppliers from "../sales/CreateSuppliers.vue";
// import CreateInvoice from '../sales/CreateInvoice.vue'

export default {
  name: "AddProductNew",
  components: { AddCategory, addopeningstock, CreateInvoice, CreateSuppliers },
  props: {
    dialogShow: {
      type: Boolean,
      default: false,
    },
    token: {
      type: String,
      default: "",
    },

    categories: {
      type: Array,
      default: function () {
        return [];
      },
    },
    editproduct: {
      type: Boolean,
      default: false,
    },
    product: {
      type: Object,
      default: function () {
        return {};
      },
    },
    merchants: {
      type: Array,
      default: function () {
        return [];
      },
    },
  },
  data() {
    return {
      dialogVisible: false,
      radio: 3,
      radio2: 3,
      radio3: 3,
      radio4: 3,

      checked: true,
      activeNames: [""],
      pickerOptions: {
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
      datevalue1: "",
      datevalue2: "",

      branches: [],
      current_stock: [],
      current_warehouseaddress: "",
      temp_attributes: [],
      ref_row: {},
      openingTemp: {
        quantity: 0,
        atr: [],
      },
      cat_selected: [],
      productattributes: [],
      dialogAddOpeningStatus: false,
      productcost: null,
      warehouses: [],
      productmargin: null,
      productprofit: null,
      operationmode: "Create",

      salesInvoiceConfigList: [],
      sedo: [],
      units: [],
      activeIndex: "0",
      imageUrl: "",
      delivery: false,
      dialogImageUrl: "",
      dialogVisible: false,
      categoryaddvisible: false,
      salesConfigList: [],
      purchaseConfigList: [],
      filteredCategories: [],
      files: {
        file: null,
        files: [],
      },
      image: [],
      fileList: [],
      precall: true,
      productTemp: {
        name: null,
        status: "Active",
        images: [],
        image: null,
        product_type: null,
        product_type_id: null,
        type_attributes: [],
        default_type_attributes: [],
        unit_of_measure_id: null,
      },
      noofimage: 1,
      tax: 4.0,
      productcategories: [],
      producttypes: [
        {
          id: 1,
          type: "Phone",
          shop_type: "mobile",
          parent: 0,
          attribute_ids: "",
        },
        { id: 2, type: "Tablet", parent: 0, attribute_ids: "" },
        { id: 3, type: "Battery", parent: 0, attribute_ids: "" },
        { id: 4, type: "Charger", parent: 0, attribute_ids: "" },
        { id: 5, type: "Headphone", parent: 0, attribute_ids: "" },
        { id: 6, type: "Data Cable", parent: 0, attribute_ids: "" },
        { id: 7, type: "Accessories", parent: 0, attribute_ids: "" },
        { id: 8, type: "I Phone", parent: 1, attribute_ids: "1,3,4,2,5" },
        { id: 9, type: "Android Phone", parent: 1, attribute_ids: "1,3,4,2,5" },
        { id: 10, type: "Featured Phone", parent: 1, attribute_ids: "" },
        { id: 11, type: "Java Enabled", parent: 10, attribute_ids: "1,3,5,4" },
        { id: 12, type: "Calling Phone", parent: 10, attribute_ids: "1,3" },
        { id: 13, type: "Android Tab", parent: 2, attribute_ids: "1,3,5,2" },
        { id: 14, type: "I Pad", parent: 2, attribute_ids: "1,2,3,5" },
      ],
      updatedatas: {},
      deleteimages: [],
      addimages: [],
      updatedattributes: [],
      deleteattribute: 0,
      cat_object: {},
      allatributes: [
        { id: 1, name: "warranty", description: "warranty in Month" },
        { id: 3, name: "Back Color", description: "Colors of Back side" },
        { id: 4, name: "Side Color", description: "Colors of Side bars" },
        { id: 5, name: "Back Camera", description: "Mega Pixel or 0" },
        { id: 2, name: "Number of Back Camera", description: "Number or 0" },
      ],
      typemenu: [],
      merchant: {},
      rules: {
        name: [
          { required: true, message: "Name is required", trigger: "blur" },
        ],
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
        status: [
          { required: true, message: "Status is required", trigger: "blur" },
        ],
        unit_of_measure_id: [
          { required: true, message: "Unit is required", trigger: "blur" },
        ],
        // product_type_id:[{ required: true, message: 'Product Type is required', trigger: 'blur' }]
      },
    };
  },
  watch: {
    // whenever question changes, this function will run
    // editproduct(n, o) {
    //   if (n) {
    //     this.edithandle()
    //   }
    //   else if(!n){
    //     this.createhandle()
    //   }
    // }
  },
  created() {
    console.log("Add Product Created");
    // this.getPurchaseConfigList()
    this.getInvoiceConfigList();
    this.getunits();
    this.init();
  },
  methods: {
    handleClose(done) {
      this.$confirm("Are you sure to close this dialog?")
        .then((_) => {
          done();
        })
        .catch((_) => { });
    },

    handleChange(val) {
      console.log(val);
    },

    getunits() {
      var data = { token: this.token };
      getPage("unit-of-measure", "all").then((res) => {
        //console.log('producttpes = ',res.data.data)
        this.units = [...res.data.data];
      });
    },
    delete_current_stock(index) {
      this.current_stock.splice(index, 1);
    },
    attributes(atrs) {
      console.log("atrs", atrs);
      var str = "";
      var i = 0;
      for (var k in atrs) {
        if (i) {
          str = str + ", ";
        }
        i++;
        str = str + atrs[k].attrribute_value;
      }
      return str;
    },
    addtocurrentstock() {
      var index = this.current_stock.length;
      if (this.openingTemp.quantity > 0) {
        this.current_stock.push({
          quantity: this.openingTemp.quantity,
          attributes: [],
        });
        for (var k in this.openingTemp.atr) {
          this.current_stock[index].attributes.push({
            ...this.openingTemp.atr[k],
          });
        }
      }
    },
    addtoopeningstock(cst) {
      console.log("from component: ", cst);
      this.current_stock = [...cst];
      this.ref_row.quantity = this.openingTemp.quantity;
      this.ref_row.attributes = [...this.openingTemp.atr];
      this.ref_row.opening_stocks = [];
      this.ref_row.quantity = 0;
      var index = 0;
      for (var k in this.current_stock) {
        this.ref_row.opening_stocks.push({
          branch_id: this.current_stock[k].branch_id,
          quantity: this.current_stock[k].quantity,
          title: this.current_stock[k].title,
          description: this.current_stock[k].description,
          attributes: [],
        });
        this.ref_row.quantity =
          this.ref_row.quantity + this.current_stock[k].quantity;
        for (var j in this.current_stock[k].attributes) {
          this.ref_row.opening_stocks[index].attributes.push({
            ...this.current_stock[k].attributes[j],
          });
        }
        index++;
      }
      console.log(
        "new product = ",
        this.productTemp,
        this.ref_row.opening_stocks
      );
      this.dialogAddOpeningStatus = false;
    },
    getbrances() {
      getBranch("all&merchant_id=" + this.$store.getters.userInfo.id).then(
        (res) => {
          this.branches = res.data.data;
          console.log("branches", this.branches);
          this.allbranch = [...res.data.data];
          //this.addopeningstock_handle_2(row,cats, cat_id )
        }
      );
    },
    addopeningstock_handle(row, cats, cat_id) {
      //this.openingTemp = {...row}
      this.current_stock = [];
      if (row.opening_stocks) this.current_stock = [...row.opening_stocks];
      this.openingTemp.quantity = row.quantity;
      this.openingTemp.atr = [];
      this.ref_row = row;
      if (
        this.productTemp.product_category_id &&
        this.productTemp.product_category_id != null
      ) {
        for (var k in cats) {
          if (cats[k].id === cat_id) {
            for (var j in cats[k].attributes) {
              var name = cats[k].attributes[j].attribute_name;
              var value = cats[k].attributes[j].attrribute_value;
              var merchant_id = cats[k].attributes[j].merchant_id;
              var attribute_id = cats[k].attributes[j].id;
              for (var jk in row.attributes)
                if (
                  row.attributes[jk].attribute_name ==
                  cats[k].attributes[j].attribute_name
                )
                  value = row.attributes[jk].attrribute_value;
              this.openingTemp.atr.push({
                attribute_id: attribute_id,
                merchant_id: merchant_id,
                attribute_name: name,
                attrribute_value: value,
              });
            }
            console.log("addopening", this.branches);
            this.openingTemp.branches = [...this.branches];
            this.ref_row = row;
          }
        }
        this.openingTemp.branches = [...this.allbranch];
        this.current_warehouseaddress = this.getwarehouseaddress(
          row.warehouse_id
        );
        this.openingTemp.atr = [...this.productattributes];
        console.log(
          "attributes",
          this.getwarehouseaddress(row.warehouse_id),
          cats,
          cat_id,
          "atr=",
          this.openingTemp.atr
        );
        this.dialogAddOpeningStatus = true;
      } else {
        this.$notify({
          title: "Warning",
          message: "Please Select Catagory to add Opening Stock",
          type: "warning",
          duration: 2000,
        });
      }
    },
    edithandle() {
      this.productTemp = { ...this.product };
      if (this.productTemp.stock && Array.isArray(this.productTemp.stock)) {
      } else {
        this.productTemp.stock = [];
      }
      this.operationmode = "Edit";
      this.productTemp.no_stock_sale = this.int2bolean(
        this.productTemp.no_stock_sale
      );
      this.productTemp.tax_active = this.int2bolean(
        this.productTemp.tax_active
      );
      this.productTemp.track_active = this.int2bolean(
        this.productTemp.track_active
      );
      this.profitcalco();

      if (this.editproduct) {
        this.cat_selected = [];
        this.cat_selected.push(this.productTemp.product_category_id);
      }
      console.log("Edit:", this.productTemp, this.operationmode);
    },
    createhandle() {
      (this.productTemp = {
        name: null,
        status: "Active",
        images: [],
        image: null,
        product_type: null,
        product_type_id: null,
        type_attributes: [],
        default_type_attributes: [],
        unit_of_measure_id: null,
        no_stock_sale: false,
        tax_active: false,
        track_active: false,
        stock: [],
      }),
        (this.operationmode = "Create");
      console.log("Create:", this.productTemp, this.operationmode);
    },
    init() {
      if (!this.editproduct) {
        this.createhandle();
      } else {
        this.edithandle();
      }
      console.log("in init", this.token);
      this.precall = false;
      this.getunits();
      this.getbrances();
      this.getInvoiceConfigList();
      this.getcategories();
      this.getproducttypes();
      //this.productTemp={...this.product}

      this.getwarehouses();
      //get this.allatributes,
      //get this.producttypes and then inside call this.typeMenuMaker()
    },
    getwarehouseaddress(id, withname = true) {
      var str = "";
      for (var kw in this.warehouses) {
        if (this.warehouses[kw].id == id) {
          str =
            str +
            this.warehouses[kw].name +
            " , " +
            this.warehouses[kw].address +
            ", " +
            this.warehouses[kw].city;
        }
      }
      if (str == "") str = "Not Fond - Data May deleted";
      return str;
    },
    getwarehouses() {
      console.log("getters", this.$store.getters);
      if (this.$store.getters.usertype == "Shop Owner") {
        getWarehouse("all&merchant_id=" + this.$store.getters.userInfo.id).then(
          (response) => {
            console.log(response.data.data);
            this.warehouses = response.data.data;
            for (var kw in this.warehouses) {
              var fond = false;
              for (var kp in this.productTemp.stock) {
                if (
                  this.warehouses[kw].id ==
                  this.productTemp.stock[kp].warehouse_id
                ) {
                  fond = true;
                }
              }
              if (!fond) {
                this.productTemp.stock.push({
                  warehouse_id: this.warehouses[kw].id,
                  quantity: 0,
                });
              }
            }
          }
        );
      }
    },
    profitcalco() {
      var bpo = parseFloat(this.productTemp.buying_price);
      var spo = parseFloat(this.productTemp.selling_price);
      if (
        !bpo ||
        bpo == "NaN" ||
        !spo ||
        bpo < 0.01 ||
        spo == "NaN" ||
        spo < 0.01
      ) {
        this.productcost = null;
        this.productmargin = null;
        this.productprofit = null;
      } else {
        var bp = bpo;
        var sp = spo;
        var tax = this.tax;
        if (this.productTemp.tax_active) {
          tax = (sp * tax) / 100;
          bp = bp + tax;
        }
        this.productcost = bp.toFixed(2);
        this.productprofit = sp - bp;
        this.productmargin = (this.productprofit * 100) / bpo;
      }
      console.log(bpo, spo, tax);
    },
    newategoryclosed(res) {
      this.categoryaddvisible = false;
      if (res) this.getcategories("last");
      //console.log("Category Created: ",res)
    },
    attributesoftype() {
      var x = {};
      if (this.productTemp.product_type_id) {
        for (var k in this.producttypes) {
          if (this.productTemp.product_type_id == this.producttypes[k].id) {
            this.productTemp.product_type_attributes = [
              ...this.producttypes[k].atributes_through,
            ];
          }
        }
      }
      //if(!this.productTemp.default_type_attributes){
      this.productTemp.default_type_attributes = [];
      //}
      for (var i in this.productTemp.product_type_attributes) {
        x = { ...this.productTemp.product_type_attributes[i] };
        this.productTemp.default_type_attributes.push({
          merchant_id: this.merchant.id,
          product_type_id: this.productTemp.product_type_id,
          pta_id: x.id,
          name: x.name,
          value: null,
        });
      }
    },
    showattribute() {
      if (this.productTemp.product_type_id) {
        for (var k in this.producttypes) {
          if (this.productTemp.product_type_id == this.producttypes[k].id) {
            return true;
          }
        }
      }
      return false;
    },
    getproducttypes() {
      var data = { token: this.token };
      postJson("shopowner/getproducttypes", data).then((res) => {
        //console.log('producttpes = ',res.data.data)
        this.producttypes = [...res.data.data];
        this.typeMenuMaker();
      });
    },

    getInvoiceConfigList() {
      console.log("tax before", this.tax);
      getSalesInvoiceConfig().then((response) => {
        // console.log('sales config list', response.data.data)
        this.salesInvoiceConfigList = response.data.data;
        for (var k in response.data.data) {
          if (response.data.data[k].item_type == "TAX") {
            this.tax = parseFloat(response.data.data[k].default_value);
            this.profitcalco();
            console.log("tax got", this.tax);
          }
        }
      });
    },
    categoryselected(value) {
      console.log("values", value, this.cat_selected);
      if (value.length) this.productTemp.category_id = value[value.length - 1];
      else this.productTemp.category_id = null;
      this.productTemp.product_category_id = this.productTemp.category_id;
      console.log("selected categoryid", this.productTemp);
    },
    getcategories(autoselect = "none") {
      var data = { token: this.token, page: "all" };
      if (this.editproduct) {
        data.edit_cat_id = this.productTemp.product_category_id;
      }
      console.log("Now EDIT or Not", this.editproduct, data);
      postJson("shop/product-category", data, "all").then((res) => {
        this.productcategories = [...res.data.data.categories];
        this.merchant = { ...res.data.data.merchant };

        if (this.editproduct) {
          this.cat_selected = [...res.data.data.catids];
        }
        if (autoselect == "last") {
          for (var k in this.productcategories) {
            this.productTemp.category_id = this.productcategories[k].id;
          }
        }
        console.log("producttcat = ", this.productcategories);
      });
      postJson("get/shopowner/productattribute", data, "all").then((res) => {
        this.productattributes = [...res.data.attributes];
        this.productAttributesEditable = res.data.editable;
        console.log(
          "producttatr = ",
          this.productattributes,
          this.productAttributesEditable
        );
      });
    },
    gettype() {
      if (this.precall) this.init();

      if (this.productTemp.product_type) return this.productTemp.product_type;
      else return "Select a Type";
    },
    handleSelect(key, keyPath) {
      var a = key.split("-");
      var id = null;
      if (a.length) id = a[a.length - 1];
      // console.log(id, a , key, keyPath);
      for (var k in this.producttypes) {
        if (this.producttypes[k].id == id) {
          this.productTemp.product_type = this.producttypes[k].type;
          this.productTemp.product_type_id = this.producttypes[k].id;
          this.productTemp.unit_of_measure_id =
            this.producttypes[k].unit_of_measure_id;
        }
      }
      this.attributesoftype();
    },
    typeMenuMaker() {
      var raw = [...this.producttypes];
      var k = 0,
        j = 0;
      var menu = [];
      //get main menus
      for (k in raw) {
        if (raw[k].parent_id == 0 || raw[k].parent_id == null) {
          raw[k].index = raw[k].id;
          menu.push({ ...raw[k] });
          raw.slice(raw.indexOf(raw[k]), 1);
        }
      }
      console.log(menu);
      for (k in menu) {
        menu[k].sub = this.getSubUnderme(menu[k].id, raw, menu[k].id);
      }
      console.log(menu);
      this.typemenu = [...menu];
    },
    getSubUnderme(id, raw, preidex) {
      var submenu = [];
      for (var k in raw) {
        if (raw[k].parent_id == id) {
          raw[k].index = preidex + "-" + raw[k].id;
          submenu.push({ ...raw[k] });
          raw.slice(raw.indexOf(raw[k]), 1);
        }
      }
      if (submenu.length > 0)
        for (k in submenu) {
          submenu[k].sub = this.getSubUnderme(
            submenu[k].id,
            raw,
            preidex + "-" + submenu[k].id
          );
        }
      return submenu;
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
    canaddimages(file) {
      return this.productTemp.images.length > 4 ? false : true;
    },
    handleAvatarSuccess(file, filelist) {
      this.imageUrl = URL.createObjectURL(file.raw);
      this.productTemp.image = file.raw;
    },
    handleRemove(file, fileList) {
      this.handleimagechanged(file, fileList);
    },
    handleimagechanged(file, fileList) {
      console.log("imagechanged filelist", fileList);
      this.productTemp.images = fileList;
      // for(var filedata in fileList){
      //   this.productTemp.images.push(filedata.raw)
      // }
      console.log(this.productTemp.images);
    },
    handlePictureCardPreview(file) {
      this.dialogImageUrl = file.url;
      this.dialogVisible = true;
    },
    handleBack() {
      this.$emit("handleDialogClose", false);
    },
    handleClose(emit = true) {
      this.precall = false;
      this.noofimage = 1;
      this.productTemp = {
        name: null,
        status: "Active",
        images: [],
        image: null,
        product_type: null,
        product_type_id: null,
        type_attributes: [],
        default_type_attributes: [],
        unit_of_measure_id: null,
      };
      this.operationmode = "Creat";
      if (emit) this.$emit("handleDialogClose", false);
      //this.dialogShow = false
    },
    int2bolean(val) {
      if (val) {
        return true;
      }
      return false;
    },
    boleantoint(val) {
      if (val) {
        return 1;
      }
      return 0;
    },

    handleCreateFile(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file = file.raw;
      console.log("fileeeeeeeeeeeees thumbnail", this.files.file);
    },
    handleCreateMultipleFile(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      // this.files.file = file.raw
      this.fileList = fileList;
      let fileRaws = [];
      for (let file of this.fileList) {
        fileRaws.push(file.raw);
      }
      this.files.files = fileRaws;
      // if (this.fileList.length > 0) {
      //   for (let file of this.fileList) {
      //     this.image.push(file.raw)
      //   }
      //   // fileName.join(", ")
      // }
      // console.log('fileeeeeeeeeeeeesList',this.fileList)
      console.log("file name", this.files.files);
    },
    handleExceed(files, fileList) {
      this.$message.warning(
        `The limit is 2, you selected ${files.length
        } files this time, add up to ${files.length + fileList.length} totally`
      );
    },

    filterCategory(id) {
      // console.log('merchant id', id)
      // console.log('categories id', this.categories)
      const result = this.categories.filter(
        (element) => element.merchant_id === id
      );
      // console.log('result id', result)
      this.filteredCategories = result;
    },
    getPurchaseConfigList() {
      this.listLoading = true;
      getPurchaseConfig().then((response) => {
        this.purchaseConfigList = response.data.data;
        this.listLoading = false;
      });
    },

    resetTemp() {
      this.productTemp = null;
    },
    checkChangedData() {
      this.updatedatas = {
        id: this.productTemp.id,
        merchant_id: this.productTemp.merchant_id,
      };
      for (var k in this.productTemp) {
        if (this.productTemp[k] != this.product[k]) {
          if (
            k == "no_stock_sale" ||
            k == "tax_active" ||
            k == "track_active"
          ) {
            this.updatedatas[k] = this.boleantoint(this.productTemp[k]);
          } else {
            this.updatedatas[k] = this.productTemp[k];
          }
        }
      }

      this.deleteimages = [];
      this.updatedattributes = [...this.productTemp.default_type_attributes];
      this.deleteattribute = 1;
      for (var k in this.productTemp.default_type_attributes) {
        if (
          this.product.default_type_attributes[0] &&
          this.productTemp.default_type_attributes[k].name ==
          this.product.default_type_attributes[0].name
        ) {
          this.deleteattribute = 0;
          break;
        }
      }
    },
    updateProduct() {
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          this.checkChangedData();
          var data = this.updatedatas;
          data.deleteattribute = this.deleteattribute;
          const formData = new FormData();
          for (var k in data) {
            if (
              k != "images" &&
              k != "image" &&
              k != "default_type_attributes"
            ) {
              formData.append(k, data[k]);
            }
          }
          this.buildFormData(
            formData,
            this.productTemp.default_type_attributes,
            "default_type_attributes"
          );
          formData.append("thumbnail", this.productTemp.image);
          updateProduct(formData, this.productTemp.id).then(() => {
            this.handleClose(false);
            this.$emit("handleDialogClose", true);
          });
          //console.log(this.updatedatas,this.deleteimages,this.addimages,this.updatedattributes,this.deleteattribute)
        } else {
          this.$notify({
            title: "Error",
            message: "Please fill all items",
            type: "warning",
            duration: 2000,
          });
        }
      });
    },
    branchstocconverter(stock, warehouse_id) {
      var bst = {};
      bst.branchids = [];
      bst.ids = [];

      for (var k in stock) {
        var branchfond = false;
        for (var i in bst.branchids) {
          if (bst.branchids[i].branch_id == stock[k].branch_id) {
            bst.branchids[i].opening_stocks.push({
              quantity: stock[k].quantity,
              attributes: [...stock[k].attributes],
            });
            bst.branchids[i].quantity =
              bst.branchids[i].quantity + stock[k].quantity;
            branchfond = true;
          }
        }
        if (!branchfond) {
          bst.branchids.push({
            branch_id: stock[k].branch_id,
            quantity: stock[k].quantity,
            opening_stocks: null,
            warehouse_id: warehouse_id,
          });
          bst.ids.push(stock[k].branch_id);
          for (i in bst.branchids) {
            if (bst.branchids[i].opening_stocks == null) {
              bst.branchids[i].opening_stocks = [];
              bst.branchids[i].opening_stocks.push({
                description: stock[k].description,
                title: stock[k].title,
                quantity: stock[k].quantity,
                attributes: [...stock[k].attributes],
              });
            }
          }
        }
      }
      return bst;
    },
    createNewProduct() {
      //this.productTemp.product_typeattributejson=JSON.stringify(this.productTemp.product_type_attributes)
      console.log("entryitems:", this.productTemp);
      var stock_branch = [];
      for (var ka in this.productTemp.stock) {
        console.log(ka, this.productTemp.stock[ka]);
        if (this.productTemp.stock[ka].opening_stocks) {
          var a = {
            ...this.branchstocconverter(
              [...this.productTemp.stock[ka].opening_stocks],
              this.productTemp.stock[ka].warehouse_id
            ),
          };
          for (var bid in a.branchids) {
            stock_branch.push({ ...a.branchids[bid] });
          }
          console.log(
            "inside",
            this.productTemp.stock[ka].opening_stocks,
            a,
            stock_branch
          );
        }
      }

      console.log(stock_branch);
      //return
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          const formData = new FormData();
          formData.append("barcode", this.productTemp.barcode);
          formData.append("buying_price", this.productTemp.buying_price);
          var cat_id = this.productTemp.category_id;
          for (var k_cat in this.productcategories) {
            if (
              this.productcategories[k_cat].id == this.productTemp.category_id
            ) {
              cat_id = this.productcategories[k_cat].product_category_id;
            }
          }
          formData.append("product_category_id", cat_id);
          formData.append("description", this.productTemp.description);
          formData.append("thumbnail", this.productTemp.image);

          var k = 0;
          for (var i in this.productTemp.images) {
            k++;
            formData.append(
              "product_image" + k,
              this.productTemp.images[i].raw
            );
          }
          k = 0;
          for (i in stock_branch) {
            k++;
            formData.append(
              "stock[" + k + "][warehouse_id]",
              stock_branch[i].warehouse_id
            );
            formData.append(
              "stock[" + k + "][quantity]",
              stock_branch[i].quantity
            );
            formData.append(
              "stock[" + k + "][branch_id]",
              stock_branch[i].branch_id
            );
            var kok = 0;
            for (var ko in stock_branch[i].opening_stocks) {
              formData.append(
                "stock[" + k + "][details][" + kok + "][quantity]",
                stock_branch[i].opening_stocks[ko].quantity
              );
              formData.append(
                "stock[" + k + "][details][" + kok + "][title]",
                stock_branch[i].opening_stocks[ko].title
              );
              formData.append(
                "stock[" + k + "][details][" + kok + "][description]",
                stock_branch[i].opening_stocks[ko].description
              );
              if (stock_branch[i].opening_stocks[ko].attributes) {
                var ak = 0;
                for (var ai in stock_branch[i].opening_stocks[ko].attributes) {
                  formData.append(
                    "stock[" +
                    k +
                    "][details][" +
                    kok +
                    "][attributes][" +
                    ak +
                    "][attribute_name]",
                    stock_branch[i].opening_stocks[ko].attributes[ai].name
                  );
                  formData.append(
                    "stock[" +
                    k +
                    "][details][" +
                    kok +
                    "][attributes][" +
                    ak +
                    "][attrribute_value]",
                    stock_branch[i].opening_stocks[ko].attributes[ai]
                      .attrribute_value
                  );
                  formData.append(
                    "stock[" +
                    k +
                    "][details][" +
                    kok +
                    "][attributes][" +
                    ak +
                    "][merchant_id]",
                    stock_branch[i].opening_stocks[ko].attributes[ai]
                      .merchant_id
                  );
                  formData.append(
                    "stock[" +
                    k +
                    "][details][" +
                    kok +
                    "][attributes][" +
                    ak +
                    "][attribute_id]",
                    stock_branch[i].opening_stocks[ko].attributes[ai]
                      .product_attribute_id
                  );
                  ak++;
                }
              }
              kok++;
            }
          }
          formData.append("selling_price", this.productTemp.selling_price);
          formData.append("name", this.productTemp.name);
          formData.append(
            "unit_of_measure_id",
            this.productTemp.unit_of_measure_id
          );

          formData.append("merchant_id", this.merchant.id);

          //formData.append('default_type_attributesjson', JSON.stringify(this.productTemp.default_type_attributes))
          this.buildFormData(
            formData,
            this.productTemp.default_type_attributes,
            "default_type_attributes"
          );
          formData.append("status", this.productTemp.status);
          formData.append("product_type", this.productTemp.product_type);
          formData.append("product_type_id", this.productTemp.product_type_id);
          formData.append(
            "no_stock_sale",
            this.boleantoint(this.productTemp.no_stock_sale)
          );
          formData.append("sku", this.productTemp.sku);
          formData.append(
            "tax_active",
            this.boleantoint(this.productTemp.tax_active)
          );
          formData.append(
            "track_active",
            this.boleantoint(this.productTemp.track_active)
          );

          formData.append("mrp", this.productTemp.mrp);
          formData.append("expired_date", this.productTemp.expired_date);

          createProduct(formData).then((response) => {
            this.handleClose(false);
            this.$emit("handleDialogClose", true);
          });
        } else {
          this.$notify({
            title: "Error",
            message: "Please fill all items",
            type: "warning",
            duration: 2000,
          });
        }
      });
    },
  },
};
</script>
<style>
.el-form-item__label {
  padding-bottom: 0px !important;
  margin-bottom: 0px !important;
}

.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.avatar-uploader .el-upload:hover {
  border-color: #409eff;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
}

.midle_add_button {
  padding-top: 0px;
}

@media only screen and (min-width: 992px) {
  .midle_add_button {
    padding-top: 150px;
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

.totals-table {
  width: 100%;
}

table {
  text-indent: 0;
  border-color: inherit;
  border-collapse: collapse;
}

table {
  border-spacing: 0;
  border-collapse: collapse;
}

.totals-table .totals-table__label {
  padding-right: 8px;
}

.totals-table td {
  padding: 4px 0;
}

.totals-table .totals-table__value {
  min-width: 100px;
  padding-right: 8px;
  text-align: right;
}

.totals-table td {
  padding: 4px 0;
}

.status-box .status-box__submit {
  margin-top: 16px;
}

.button.button--color-main.button--disabled[data-v-3d125562] {
  background-color: #ddd;
  box-shadow: none;
  color: #fff;
  pointer-events: none;
}

.button.button--blocked-true[data-v-3d125562] {
  display: flex;
  justify-content: center;
  width: 100%;
}

.status-box__label {
  margin-top: 26px;
  color: #757575;
  font-size: 12px;
  font-weight: 700;
  line-height: 18px;
}

.status-item__inner[data-v-afce179e] {
  display: flex;
  align-items: center;
  margin: 8px 0;
  font-size: 14px;
}

.field-label {
  position: relative;
  align-items: center;
  color: #000;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
}

.section-title__text {
  flex: 1;
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
}

.el-dialog__title {
  line-height: 24px;
  font-size: 16px;
  font-weight: 700;
  color: #000;
}
</style>

