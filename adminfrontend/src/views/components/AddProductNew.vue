<template>
  <div class="app-container">
    <el-row>
      <el-button
        class="el-button-is-plain"
        :disabled="back_disable"
        plain
        icon="el-icon-arrow-left"
        @click="handleBack"
      ></el-button>
      <!-- <span style="position:relative; left:45%;">{{ $t('inventoryaddProduct.page_header') }}</span> -->
      <span style="float: right">....</span>
    </el-row>

    <el-form
      ref="dataForm"
      :rules="rules"
      :model="productTemp"
      label-position="top"
      label-width="180px"
      style="width: 100%"
    >
      <el-form-item :label="$t('table.id')" prop="id" hidden>
        <el-input v-model="productTemp.id" placeholder="id" />
      </el-form-item>
      <el-row :gutter="10">
        <el-col :xs="24" :sm="14" :md="15" :lg="17" :xl="18">
          <!-- left column  -->
          <el-card class="box-card">
            <el-form-item :label="$t('inventoryaddProduct.title')" prop="name">
              <el-input
                v-model="productTemp.name"
                :placeholder="$t('inventoryaddProduct.placeholder_title')"
              />
            </el-form-item>
            <el-form-item
              :label="$t('inventoryaddProduct.description')"
              prop="description"
            >
              <el-input
                v-model="productTemp.description"
                type="textarea"
                :rows="8"
                :placeholder="$t('inventoryaddProduct.placeholder_description')"
              />
            </el-form-item>
          </el-card>

          <el-card class="box-card">
            <!-- Pricing -->
            <div slot="header" class="clearfix">
              <span>{{ $t("inventoryaddProduct.pricing") }}</span>
            </div>
            <el-row :gutter="10">
              <!-- <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                <el-form-item :label="$t('inventoryaddProduct.purchase_price')" prop="buyingprice">
                  <el-input-number :precision="2" :step="0.1" :min="0" v-model="productTemp.buying_price"
                    :placeholder="$t('inventoryaddProduct.placeholder_purchase_price')" @change='profitcalco()' />
                </el-form-item>
                <el-switch v-model="productTemp.tax_active" :active-text="$t('inventoryaddProduct.apply_tax')"
                  @change='profitcalco()'></el-switch>
              </el-col> -->

              <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                <!-- <el-form-item :label="$t('inventoryaddProduct.purchase_price')" prop="buyingprice">
                  <el-input-number :precision="2" :step="0.1" :min="0" v-model="productTemp.buying_price"
                    :placeholder="$t('inventoryaddProduct.placeholder_purchase_price')" @change='profitcalco()' />
                </el-form-item> -->

                <!--<el-form-item :label="$t('inventoryaddProduct.purchase_price')" prop="buyingprice">
                  <el-input-number :precision="2" :step="0.1" :min="0" v-model="productTemp.buying_price"
                    :placeholder="$t('inventoryaddProduct.placeholder_purchase_price')" @change='profitcalco()' />
                </el-form-item> -->

                <!-- change event to click event -->
                <el-form-item
                  :label="$t('inventoryaddProduct.purchase_price')"
                  prop="buyingprice"
                >
                  <el-input-number
                    :precision="2"
                    :step="0.1"
                    :min="0"
                    v-model="productTemp.buying_price"
                    :placeholder="
                      $t('inventoryaddProduct.placeholder_purchase_price')
                    "
                    @click="profitcalco()"
                  />
                </el-form-item>

                <!-- <el-switch v-model="productTemp.tax_active" :active-text="this.product.tax_value+'% '+$t('inventoryaddProduct.apply_tax')"
                  @change='profitcalco()'>{{ product.tax_value }}</el-switch> -->

                <!-- <el-switch v-model="productTemp.tax_active" :active-text="$t('inventoryaddProduct.apply_tax')"
                  @change='profitcalco()'>{{ product.tax_value }}</el-switch> -->

                <el-switch
                  v-model="productTemp.tax_active"
                  :active-text="$t('inventoryaddProduct.apply_tax')"
                  @change="profitcalco()"
                  >{{ product.tax_value }}</el-switch
                >

                <!-- <el-button v-model="productTemp.tax_active" active :active-text="$t('inventoryaddProduct.apply_tax')"
                  @click='profitcalco()'>{{ product.tax_value }}</el-button> -->
              </el-col>

              <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                <!-- <el-form-item :label="$t('inventoryaddProduct.selling_price')" prop="sellingprice">
                  <el-input-number :precision="2" :step="0.1" :min="0" v-model="productTemp.selling_price"
                    :placeholder="$t('inventoryaddProduct.placeholder_selling_price')" @change='profitcalco()' />
                </el-form-item> -->

                <!-- <el-form-item :label="$t('inventoryaddProduct.selling_price')" prop="sellingprice">
                  <el-input-number :precision="2" :step="0.1" :min="0" v-model="productTemp.selling_price"
                    :placeholder="$t('inventoryaddProduct.placeholder_selling_price')" @change='profitcalco()' />
                </el-form-item> -->

                <!-- change event to click event -->
                <el-form-item
                  :label="$t('inventoryaddProduct.selling_price')"
                  prop="sellingprice"
                >
                  <el-input-number
                    :precision="2"
                    :step="0.1"
                    :min="0"
                    v-model="productTemp.selling_price"
                    :placeholder="
                      $t('inventoryaddProduct.placeholder_selling_price')
                    "
                    @click="profitcalco()"
                  />
                </el-form-item>

                <el-button
                  class="background_color_button"
                  style="float: right"
                  @click="getTaxSetting"
                  icon="el-icon-s-tools"
                >
                  {{ $t("invoiceCreation.card3Title2") }}</el-button
                >
              </el-col>
            </el-row>
            <!-- <el-dialog v-if="device !== 'mobile'" :title="$t('invoiceCreation.card3Title2')" :visible.sync="taxSettingDialogVisible"
              :before-close="handleClose" :close-on-click-modal="false" width="40%" append-to-body>
              <p v-if="!taxSetting.length">No item found</p>
              <div v-else>
                <div v-for=" (taxset, index) in taxSetting" :key="index" style="margin-bottom: 20px;">
                  <p v-if="taxset.name == 'consumption_tax_rate' || taxset.name == 'Tax_withholding'" class="field-label">{{ $t(taxset.name) }}</p>
                  <el-radio-group v-if="taxset.name == 'consumption_tax_rate' || taxset.name == 'Tax_withholding'" v-model="radio[taxset.name]" :title="$t('invoiceCreation.card3Tax1')"
                    @change="radiocahnge(taxset.name)">
                    <el-radio  v-for=" (taxvalue, index2) in taxset.values" :key="index2" :label="taxvalue.id">{{
                      $t(taxvalue.value) }}</el-radio>
                  </el-radio-group>
                </div>
              </div>
              <span slot="footer" class="dialog-footer">
                <el-button @click="taxSettingDialogVisible = false">{{ $t('table.cancel') }}</el-button>
                <el-button class="background_color_button" @click="saveTaxSetting()">
                  {{ $t('table.decide') }}
                </el-button>
              </span>
            </el-dialog> -->

            <el-dialog
              v-if="device !== 'mobile'"
              :title="$t('invoiceCreation.card3Title2')"
              :visible.sync="taxSettingDialogVisible"
              :close-on-click-modal="false"
              width="40%"
              append-to-body
            >
              <p v-if="!taxSetting.length">No item found</p>
              <div v-else>
                <div
                  v-for="(taxset, index) in taxSetting"
                  :key="index"
                  style="margin-bottom: 20px"
                >
                  <p
                    v-if="
                      taxset.name == 'consumption_tax_rate' ||
                      taxset.name == 'Tax_withholding'
                    "
                    class="field-label"
                  >
                    {{ $t(taxset.name) }}
                  </p>
                  <el-radio-group
                    v-if="
                      taxset.name == 'consumption_tax_rate' ||
                      taxset.name == 'Tax_withholding'
                    "
                    v-model="radio[taxset.name]"
                    :title="$t('invoiceCreation.card3Tax1')"
                    @change="radiocahnge(taxset.name)"
                  >
                    <el-radio
                      v-for="(taxvalue, index2) in taxset.values"
                      :key="index2"
                      :label="taxvalue.id"
                      >{{ $t(taxvalue.value) }}</el-radio
                    >
                  </el-radio-group>
                </div>
              </div>
              <span slot="footer" class="dialog-footer">
                <el-button
                  class="el-button-is-plain"
                  @click="taxSettingDialogVisible = false"
                  >{{ $t("table.cancel") }}</el-button
                >
                <el-button
                  class="background_color_button"
                  @click="saveTaxSetting()"
                >
                  {{ $t("table.decide") }}
                </el-button>
              </span>
            </el-dialog>

            <!-- <el-dialog v-if="device == 'mobile'" :title="$t('invoiceCreation.card3Title2')" :visible.sync="taxSettingDialogVisible"
              :before-close="handleClose" :close-on-click-modal="false" width="90%" append-to-body>
              <p v-if="!taxSetting.length">No item found</p>
              <div v-else>
                <div v-for=" (taxset, index) in taxSetting" :key="index" style="margin-bottom: 20px;">
                  
                  <p v-if="taxset.name == 'consumption_tax_rate' || taxset.name == 'Tax_withholding'" class="field-label">{{ $t(taxset.name) }}</p>
                  <el-radio-group v-if="taxset.name == 'consumption_tax_rate' || taxset.name == 'Tax_withholding'" v-model="radio[taxset.name]" :title="$t('invoiceCreation.card3Tax1')"
                    @change="radiocahnge(taxset.name)">
                    <el-radio  v-for=" (taxvalue, index2) in taxset.values" :key="index2" :label="taxvalue.id">{{
                      $t(taxvalue.value) }}</el-radio>
                  </el-radio-group>
                </div>
              </div>
              <span slot="footer" class="dialog-footer">
                <el-button @click="taxSettingDialogVisible = false">{{ $t('table.cancel') }}</el-button>
                <el-button class="background_color_button" @click="saveTaxSetting()">{{ $t('table.decide') }}</el-button>
              </span>
            </el-dialog> -->

            <el-dialog
              v-if="device == 'mobile'"
              :title="$t('invoiceCreation.card3Title2')"
              :visible.sync="taxSettingDialogVisible"
              :before-close="handleClose"
              :close-on-click-modal="false"
              width="90%"
              append-to-body
            >
              <p v-if="!taxSetting.length">No item found</p>
              <div v-else>
                <div
                  v-for="(taxset, index) in taxSetting"
                  :key="index"
                  style="margin-bottom: 20px"
                >
                  <p
                    v-if="
                      taxset.name == 'consumption_tax_rate' ||
                      taxset.name == 'Tax_withholding'
                    "
                    class="field-label"
                  >
                    {{ $t(taxset.name) }}
                  </p>
                  <el-radio-group
                    v-if="
                      taxset.name == 'consumption_tax_rate' ||
                      taxset.name == 'Tax_withholding'
                    "
                    v-model="radio[taxset.name]"
                    :title="$t('invoiceCreation.card3Tax1')"
                    @change="radiocahnge(taxset.name)"
                  >
                    <el-radio
                      v-for="(taxvalue, index2) in taxset.values"
                      :key="index2"
                      :label="taxvalue.id"
                      >{{ $t(taxvalue.value) }}</el-radio
                    >
                  </el-radio-group>
                </div>
              </div>
              <span slot="footer" class="dialog-footer">
                <el-button
                  class="el-button-is-plain"
                  @click="taxSettingDialogVisible = false"
                  >{{ $t("table.cancel") }}</el-button
                >
                <el-button
                  class="background_color_button"
                  @click="saveTaxSetting()"
                  >{{ $t("table.decide") }}</el-button
                >
              </span>
            </el-dialog>

            <div
              style="
                height: 2px;
                width: 100%;
                background-color: #e5e2e2;
                margin-top: 8px;
              "
            ></div>
            <el-row :gutter="10">
              <!-- <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                <el-form-item :label="$t('inventoryaddProduct.product_cost')" prop="Productcost">
                  <el-input v-model="productcost" :disabled="true" />
                </el-form-item>
              </el-col> -->

              <!-- <el-col :xs="24" :sm="8" :md="8" :lg="8" :xl="8">
                <el-form-item :label="$t('inventoryaddProduct.product_cost')" prop="Productcost">
                  <el-input v-model="productcost" :disabled="true" />
                </el-form-item>
              </el-col> -->

              <el-col :xs="24" :sm="8" :md="8" :lg="8" :xl="8">
                <el-form-item
                  :label="$t('inventoryaddProduct.Total')"
                  prop="Productcost"
                >
                  <!-- <el-input v-model="productcost" :disabled="true" /> -->
                  <span>{{ productcost | money }}</span>
                </el-form-item>
              </el-col>

              <el-col :xs="24" :sm="8" :md="8" :lg="8" :xl="8">
                <el-form-item
                  :label="$t('inventoryaddProduct.ConsumptionTax')"
                  prop="Productcost"
                >
                  <!-- <el-input v-model="this.activeTax" :disabled="true" /> -->
                  <span>{{ activeTax | money }}</span>
                </el-form-item>
              </el-col>

              <!-- <el-col :xs="24" :sm="8" :md="8" :lg="8" :xl="8">
                <el-form-item :label="$t('Tax withholding')+'%'" prop="Productcost">
                  <el-input v-model="this.TaxWithholding_Setting.selected" :disabled="true" />
                </el-form-item>
              </el-col> -->

              <!-- Yes_10_value -->
              <el-col
                v-if="this.TaxWithholding_Setting.selected === 'Yes_10'"
                :xs="24"
                :sm="8"
                :md="8"
                :lg="8"
                :xl="8"
              >
                <el-form-item
                  :label="$t('inventoryaddProduct.Taxwithholding')"
                  prop="Productcost"
                >
                  <!-- <el-input v-model="this.Yes_10_value" :disabled="true" /> -->
                  <span>{{ Yes_10_value | money }}</span>
                </el-form-item>
              </el-col>

              <!-- Yes_10_value -->
              <el-col
                v-if="
                  this.TaxWithholding_Setting.selected ===
                  'Yes_10_reconstruction_tax'
                "
                :xs="24"
                :sm="8"
                :md="8"
                :lg="8"
                :xl="8"
              >
                <el-form-item
                  :label="$t('inventoryaddProduct.Taxwithholding')"
                  prop="Productcost"
                >
                  <!-- <el-input v-model="this.Yes_10_reconstruction_tax_value" :disabled="true" /> -->
                  <span>{{ Yes_10_reconstruction_tax_value | money }}</span>
                </el-form-item>
              </el-col>

              <!-- <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                <div v-if="productmargin > 0" style="width:30%;float:left;padding-top: 15px;margin-left: 20px;">{{
                  $t('inventoryaddProduct.margin') }}<br><span>{{ productmargin.toFixed(2) }}%</span></div>
                <div v-if="productmargin < 0" style="width:30%;float:left;padding-top: 15px;margin-left: 20px;color:red">{{
                  $t('inventoryaddProduct.margin') }}<br><span>{{ productmargin.toFixed(2) }}%</span></div>
                <div v-if="productprofit > 0" style="width:30%;float:right;padding-top: 15px;">{{
                  $t('inventoryaddProduct.profit') }}<br>{{ productprofit.toFixed(2) }} {{ $t('money_symbole') }}</div>
                <div v-if="productprofit < 0" style="width:30%;float:right;padding-top: 15px;color:red">{{
                  $t('inventoryaddProduct.loss') }}<br>{{ -productprofit.toFixed(2) }} {{ $t('money_symbole') }}</div>
              </el-col> -->
            </el-row>
            <el-row :gutter="10">
              <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
                <div
                  v-if="productmargin > 0"
                  style="
                    width: 30%;
                    float: left;
                    padding-top: 15px;
                    margin-left: 20px;
                  "
                >
                  {{ $t("inventoryaddProduct.margin") }}<br /><span
                    >{{ productmargin.toFixed(2) }}%</span
                  >
                </div>
                <div
                  v-if="productmargin < 0"
                  style="
                    width: 30%;
                    float: left;
                    padding-top: 15px;
                    margin-left: 20px;
                    color: red;
                  "
                >
                  {{ $t("inventoryaddProduct.margin") }}<br /><span
                    >{{ productmargin.toFixed(2) }}%</span
                  >
                </div>

                <!-- <div v-if="productprofit > 0" style="width:30%;float:right;padding-top: 15px;">{{
                  $t('inventoryaddProduct.profit') }}<br>{{ productprofit.toFixed(2) | money}} {{ $t('money_symbole') }}</div>
                <div v-if="productprofit < 0" style="width:30%;float:right;padding-top: 15px;color:red">{{
                  $t('inventoryaddProduct.loss') }}<br>{{ -productprofit.toFixed(2) | money }} {{ $t('money_symbole') }}</div> -->

                <div
                  v-if="productprofit > 0"
                  style="width: 30%; float: right; padding-top: 15px"
                >
                  {{ $t("inventoryaddProduct.profit") }}<br />{{
                    productprofit.toFixed(2) | money
                  }}
                </div>
                <div
                  v-if="productprofit < 0"
                  style="
                    width: 30%;
                    float: right;
                    padding-top: 15px;
                    color: red;
                  "
                >
                  {{ $t("inventoryaddProduct.loss") }}<br />{{
                    -productprofit.toFixed(2) | money
                  }}
                </div>
              </el-col>
            </el-row>
          </el-card>
          <el-card class="box-card">
            <!-- Store and Stock -->
            <div slot="header" class="clearfix">
              <span>{{ $t("inventoryaddProduct.store_stock") }}</span>
            </div>
            <el-row :gutter="10">
              <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                <el-form-item
                  :label="$t('inventoryaddProduct.unit')"
                  prop="unit_of_measure_id"
                >
                  <el-select
                    v-model="productTemp.unit_of_measure_id"
                    :placeholder="$t('inventoryaddProduct.placeholder_unit')"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="unit in units"
                      :key="unit.id"
                      :label="unit.name"
                      :value="unit.id"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                <el-form-item :label="$t('inventoryaddProduct.sku')" prop="sku">
                  <el-input
                    v-model="productTemp.sku"
                    :placeholder="productTemp.name"
                  />
                </el-form-item>
                <!-- <el-switch v-model="productTemp.track_active" :active-text="$t('inventoryaddProduct.track_inv')"></el-switch>
                  <el-switch v-model="productTemp.no_stock_sale" :active-text="$t('inventoryaddProduct.continue_sale')"></el-switch> -->
              </el-col>
              <!-- <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                  <el-form-item :label="$t('inventoryaddProduct.barcode')" prop="barcode">
                    <el-input-number :controls="false" v-model="productTemp.barcode" placeholder="1209384468" style="width:100%;"/>
                  </el-form-item>
                </el-col>                 -->
            </el-row>
            <!-- <div style="height:2px;width:100%;background-color: #e5e2e2;margin-top: 8px;margin-bottom: 18px;"></div> -->
            <!-- for opening stock-->
            <div v-if="operationmode == 'Create'">
              <span>{{ $t("inventoryaddProduct.quantity") }}</span>
              <el-table :data="productTemp.stock">
                <el-table-column :label="$t('inventoryaddProduct.location')">
                  <template slot-scope="scope">
                    {{ getwarehouseaddress(scope.row.warehouse_id) }}
                  </template>
                </el-table-column>
                <el-table-column label="Quantity" width="120px;">
                  <template slot-scope="scope">
                    <el-input
                      v-model="scope.row.quantity"
                      :readonly="true"
                      type="Number"
                      :min="0"
                      :step="1"
                      :placeholder="$t('inventoryaddProduct.quantity')"
                    ></el-input>
                  </template>
                </el-table-column>
                <el-table-column :label="$t('inventoryaddProduct.add_action')">
                  <template slot-scope="scope">
                    <el-button
                      type="success"
                      @click="
                        addopeningstock_handle(
                          scope.row,
                          productcategories,
                          productTemp.category_id
                        )
                      "
                      >{{ $t("inventoryaddProduct.button_add") }}</el-button
                    >
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-card>
        </el-col>
        <el-col :xs="24" :sm="10" :md="9" :lg="7" :xl="6">
          <!-- Right column  -->
          <el-card class="box-card">
            <!-- Product Status -->
            <div slot="header" class="clearfix">
              <span>
                <h6>{{ $t("inventoryaddProduct.product_status") }}</h6>
              </span>
            </div>
            <el-form-item size="small">
              <el-select
                v-model="productTemp.status"
                placeholder="Select Catagory"
                style="width: 100%"
              >
                <el-option
                  :label="$t('inventoryaddProduct.option_active')"
                  value="Active"
                ></el-option>
                <el-option
                  :label="$t('inventoryaddProduct.option_inactive')"
                  value="Inactive"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-card>
          <el-card class="box-card"
            ><!-- Product Category -->
            <div slot="header" class="clearfix">
              <span>
                <h6>{{ $t("inventoryaddProduct.product_category") }}</h6>
              </span>
            </div>
            <el-form-item size="small" prop="category_id">
              <div class="block">
                <el-cascader
                  v-model="productTemp.product_category_id"
                  :options="productcategories"
                  :placeholder="`select`"
                  :props="{
                    checkStrictly: true,
                    expandTrigger: 'hover',
                    value: 'product_category_id',
                  }"
                  clearable
                  @change="categoryselected"
                >
                </el-cascader>
              </div>
            </el-form-item>
          </el-card>
          <el-card class="box-card">
            <!-- Media -->
            <div slot="header" class="clearfix">
              <h6>{{ $t("inventoryaddProduct.media") }}</h6>
            </div>
            <el-form-item
              :label="$t('inventoryaddProduct.thumbnail')"
              prop="image"
            >
              <el-upload
                class="avatar-uploader"
                action="https://jsonplaceholder.typicode.com/posts/"
                :auto-upload="false"
                :show-file-list="false"
                :on-preview="handleAvatarSuccess"
                :on-success="handleAvatarSuccess"
                :on-change="handleAvatarSuccess"
              >
                <img v-if="imageUrl" :src="imageUrl" class="avatar" />
                <i v-else class="el-icon-plus avatar-uploader-icon"></i>
              </el-upload> </el-form-item
            ><el-form-item
              :label="$t('inventoryaddProduct.other_images')"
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
            </el-form-item>
          </el-card>
        </el-col>
      </el-row>
    </el-form>
    <!-- <div slot="footer" class="dialog-footer">
      <el-button class="background_color_button" v-if="operationmode == 'Create'" style="float:right;margin-left:10px;" 
        @click="createNewProduct()">{{ $t('table.save') }}</el-button>
      <el-button class="background_color_button" v-else="operationmode=='Edit'" style="float:right;margin-left:10px;"
        @click="updateProduct()">Update</el-button>
      <el-button style="float:right;margin-right:10px;" @click="handleClose">{{ $t('table.cancel') }}</el-button>
    </div> -->

    <div slot="footer" style="margin-top: 1%" class="dialog-footer">
      <el-button
        class="background_color_button"
        v-if="operationmode == 'Create'"
        style="float: right; margin-left: 10px"
        @click="createNewProduct()"
        >{{ $t("table.save") }}</el-button
      >
      <el-button
        class="background_color_button"
        v-else="operationmode == 'Edit'"
        style="float: right; margin-left: 10px"
        @click="updateProduct()"
        >Update</el-button
      >
      <el-button
        class="el-button-is-plain"
        style="float: right; margin-right: 10px"
        @click="handleClose"
        >{{ $t("table.cancel") }}</el-button
      >
    </div>

    <AddCategory
      @handleDialogClose="newategoryclosed"
      :dialogFormVisible="categoryaddvisible"
      :token="token"
      :merchant="merchant"
    ></AddCategory>
    <el-dialog
      :title="$t('inventoryaddProduct.dialog_add_opening_stock')"
      :visible.sync="dialogAddOpeningStatus"
      width="60%"
    >
      <addopeningstock
        v-if="dialogAddOpeningStatus"
        :optemp="openingTemp"
        :store="current_warehouseaddress"
        :stock="current_stock"
        :attribteEditable="productAttributesEditable"
        @close="dialogAddOpeningStatus = false"
        @add="addtoopeningstock"
      />
    </el-dialog>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
import addopeningstock from "@/views/components/addopeningstock";
import { getPurchaseConfig } from "@/api/purchase";
import { getWarehouse, getBranch } from "@/api/inventory";
import { getSalesInvoiceConfig } from "@/api/sales";
import { createProduct, updateProduct } from "../../api/inventory";
import { getToken } from "@/utils/auth";
import { money } from "@/utils";
import { postJson, getPage } from "@/api/general";
import AddCategory from "@/views/components/AddCategoryDialog";
export default {
  name: "AddProductNew",
  components: { AddCategory, addopeningstock },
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
    back_disable: {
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
  filters: {
    statusFilter(status) {
      const statusMap = {
        published: "success",
        draft: "info",
        deleted: "danger",
      };
      return statusMap[status];
    },
    money,
  },
  data() {
    return {
      Yes_10_value: "",
      Yes_10_reconstruction_tax_value: "",
      activeTax: "",

      quotationViewId: this.quotationId,
      taxSetting: {},

      // tax_percent_setting_name: 'consumption tax rate',
      // saleTax_setting_name: 'sale tax',
      // TaxWithholding_setting_name: 'Tax withholding',
      // ConsumptionTaxRounding_setting_name: 'Consumption tax rounding',

      tax_percent_setting_name: "consumption_tax_rate",
      saleTax_setting_name: "sale_tax",
      TaxWithholding_setting_name: "Tax_withholding",
      ConsumptionTaxRounding_setting_name: "Consumption_tax_rounding",

      vattax: {},

      saleTax_Setting: {},
      TaxWithholding_Setting: {},
      ConsumptionTaxRounding_Setting: {},

      saveConsumptiontaxrate: {},

      taxSetting: {},
      radio: {},
      merchant_tax_setting: {},
      // saletax: this.$store.getters.userInfo.taxsettings[0].tax_settings_value_id,
      // consumptionTaxRate: this.$store.getters.userInfo.taxsettings[1].tax_settings_value_id,
      // this.product.tax_value
      /*consumptionTaxRate:
        this.$store.getters.userInfo.taxsettings[1].tax_settings_value_id,

      // ConsumptionTaxRounding: this.$store.getters.userInfo.taxsettings[2].tax_settings_value_id,
      TaxWithholding:
        this.$store.getters.userInfo.taxsettings[3].tax_settings_value_id,
        */
      updateData: {},

      previous_tax_settings: {
        saletax: this.saletax,
        consumptionTaxRate: this.consumptionTaxRate,
        ConsumptionTaxRounding: this.ConsumptionTaxRounding,
        TaxWithholding: this.TaxWithholding,
      },

      branches: [],
      current_stock: [],
      current_warehouseaddress: "",
      temp_attributes: [],
      ref_row: {},
      openingTemp: {
        quantity: 0,
        atr: [],
      },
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
      imageUrl: this.product.thumbnail || "",
      delivery: false,
      dialogImageUrl: "",
      dialogVisible: false,
      taxSettingDialogVisible: false,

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
        tax_value: null,
        tax_withholding: null,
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
        // category_id: [{ required: true, message: 'Category is required', trigger: 'blur' }],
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
    productcategories(newCategories) {},
  },

  computed: {
    ...mapGetters(["device"]),
  },

  created() {
    console.log("Add Product Created");
    console.log(
      "inside handlecreate2 then inside addproductnew",
      this.back_disable
    );
    // this.getPurchaseConfigList()
    this.getInvoiceConfigList();
    this.getunits();
    this.init();
    console.log("from created");
  },
  mounted() {
    // this.profitcalco();
    /*var taxsettingsTemp = this.$store.getters.userInfo.taxsettings;
    var a = {};
    for (var k in taxsettingsTemp) {
      this.merchant_tax_setting[taxsettingsTemp[k].name] = {
        ...taxsettingsTemp[k],
      };
      a[taxsettingsTemp[k].name] = taxsettingsTemp[k].tax_settings_value_id;
    }
    this.radio = { ...a };
    this.getTaxSetting(false);
    this.getmyid();
    console.log("from mounted");*/
  },

  methods: {
    radiocahnge(taxset_name) {
      this.merchant_tax_setting[taxset_name].tax_settings_value_id =
        this.radio[taxset_name];
    },

    updateMerchantTaxSettings() {
      this.taxSetting.filter((setting) => {
        return setting.values.filter((setvalue) => {
          var currentsetting = this.merchant_tax_setting[setting.name];
          currentsetting.value =
            currentsetting.tax_settings_value_id == setvalue.id
              ? setvalue.value
              : currentsetting.value;
          this.merchant_tax_setting[setting.name] = currentsetting;
          return false;
        });
      });
    },

    getSelectedTaxSetting(setting_name) {
      var result = {};
      this.taxSetting.filter((setting) => {
        if (setting.name == setting_name) {
          setting.values.filter((setvalue) => {
            if (setvalue.id == this.radio[setting_name])
              result = { selected: setvalue.value, items: [...setting.values] };
            return false;
          });
        }
        return false;
      });
      return result;
    },

    calcotaxsetting() {
      console.log("tax_percent_setting_name", this.tax_percent_setting_name);
      this.vattax = this.getSelectedTaxSetting(this.tax_percent_setting_name);
      this.saleTax_Setting = this.getSelectedTaxSetting(
        this.saleTax_setting_name
      );
      this.TaxWithholding_Setting = this.getSelectedTaxSetting(
        this.TaxWithholding_setting_name
      );
      this.ConsumptionTaxRounding_Setting = this.getSelectedTaxSetting(
        this.ConsumptionTaxRounding_setting_name
      );
      console.log("Quotation Tax Setting vattax:", this.vattax);
    },

    getTaxSetting(call = true) {
      console.log(
        "TaxWithholding_setting_name----------",
        this.merchant_tax_setting
      );
      this.previous_merchant_tax_setting = { ...this.merchant_tax_setting };
      //getPage('get/taxsettings', { token: getToken() }).then(response => {
      if (call) this.taxSettingDialogVisible = true;
      //this.taxSetting = response.data.data;
      // console.log("get/taxsettings---------->>", response.data.data);
      this.taxSetting = {
        saletax: this.saletax,
        // consumptionTaxRate: this.consumptionTaxRate,
        consumptionTaxRate: this.consumptionTaxRate,
        ConsumptionTaxRounding: this.ConsumptionTaxRounding,
        // TaxWithholding: this.TaxWithholding,
        TaxWithholding: this.TaxWithholding,
      };
      this.calcotaxsetting();
      // this.profitcalco()

      //})
    },

    getTaxSettingCall1st() {
      this.previous_merchant_tax_setting = { ...this.merchant_tax_setting };
      getPage("get/taxsettings", { token: getToken() }).then((response) => {
        this.taxSetting = response.data.data;
        this.previous_tax_settings = {
          saletax: this.saletax,
          consumptionTaxRate: this.consumptionTaxRate,
          ConsumptionTaxRounding: this.ConsumptionTaxRounding,
          TaxWithholding: this.TaxWithholding,
        };
        this.calcotaxsetting();
      });
    },

    saveTaxSetting() {
      console.log(
        "new changed ==============>>>> ",
        this.merchant_tax_setting,
        this.taxSetting
      );

      this.updateMerchantTaxSettings();
      var data = { ...this.merchant_tax_setting };

      // this.profitcalco()
      // this.calcotaxsetting()

      console.log("update Data =========> ", data);
      postJson("merchant/set/taxsetting", data).then((res) => {
        if (res.data.status) {
          // this.profitcalco()
          this.$notify({
            title: this.$t("quotationCreation.saveTaxSettingSuccess"),
            message: this.$t("quotationCreation.DataUpdatedSuccessfully"),
            type: "success",
            duration: 2000,
          });
          console.log(
            "SET_TAXSETTINGS ==============>>>>  merchant_tax_setting_ data",
            res.data.data
          );
          console.log(
            "SET_TAXSETTINGS ==============>>>> taxSetting",
            this.taxSetting
          );
          this.$store.commit("SET_TAXSETTINGS", res.data.data);
          console.log("store data updateData----->", this.updateData);
          this.calcotaxsetting();
          console.log("data---->", data);
          console.log(
            "update Dataxxx from store new----> ",
            this.$store.getters.userInfo.taxsettings
          );
        } else {
          this.$notify({
            title: this.$t("quotationCreation.Error"),
            message: this.$t("quotationCreation.SettingUpdateFailed"),
            type: "error",
            duration: 2000,
          });
          this.merchant_tax_setting = { ...previous_merchant_tax_setting };
        }
        this.profitcalco();
      });
      this.taxSettingDialogVisible = false;
      // this.profitcalco()
    },

    getunits() {
      var data = { token: this.token };
      console.log(data);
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
      }
      this.openingTemp.branches = [...this.branches];
      this.ref_row = row;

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
      //}
      // else{
      //   this.$notify({
      //     title: 'Warning',
      //     message: 'Please Select Catagory to add Opening Stock',
      //     type: 'warning',
      //     duration: 2000
      //   })
      // }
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
      // this.profitcalco()
      this.editProfitcalco();

      if (this.editproduct) {
        this.cat_selected = [];
        this.cat_selected.push(this.productTemp.product_category_id);
      }
      console.log(
        "Edit:",
        this.productTemp,
        this.operationmode,
        this.cat_selected
      );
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
    profitcalcoTestEdit() {
      console.log("vat tax =-------->", this.vattax.selected);
      // this.productTemp.tax_active
      var bpo = parseFloat(this.productTemp.buying_price);
      var spo = parseFloat(this.productTemp.selling_price);
      this.tax = this.vattax.selected;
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
        // var tax = this.vattax.selected
        console.log("vat tax =-------->", tax);

        // this.productTemp.tax_value = this.vattax.selected
        this.productTemp.tax_value = this.vattax.selected;
        this.productTemp.tax_withholding = this.TaxWithholding_Setting.selected;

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

    profitcalcoNewCopy() {
      console.log("vat tax =-------->", this.vattax.selected);

      // this.productTemp.tax_active
      var bpo = parseFloat(this.productTemp.buying_price);
      var spo = parseFloat(this.productTemp.selling_price);
      this.tax = this.vattax.selected;
      var TaxWithholding = this.TaxWithholding_Setting.selected;
      console.log("TaxWithholding =-------->", TaxWithholding);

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
        // var tax = this.vattax.selected
        console.log("vat tax =-------->", tax);
        console.log("TaxWithholding =-------->", this.taxSetting);

        // this.productTemp.tax_value = this.vattax.selected
        this.productTemp.tax_value = tax;
        this.productTemp.tax_withholding = TaxWithholding;

        if (this.productTemp.tax_active) {
          tax = (sp * tax) / 100;
          this.activeTax = tax;
          bp = bp + tax;
        }
        // this.productcost = bp.toFixed(2)
        // this.productprofit = sp - (bp)
        // this.productmargin = this.productprofit * 100 / bpo
        if (TaxWithholding === "Yes_10") {
          // this.productcost = bp.toFixed(2)
          // this.productprofit = (sp - bp) - ((sp * 10)/100)
          // this.productmargin = this.productprofit * 100 / bpo

          this.productcost = bp.toFixed(2) - (sp * 10) / 100;
          this.productprofit = sp - this.productcost;
          this.productmargin = (this.productprofit * 100) / bpo;
          this.Yes_10_value = (sp * 10) / 100;
        } else if (TaxWithholding === "Yes_10_reconstruction_tax") {
          // this.productcost = bp.toFixed(2)
          // this.productprofit = (sp - bp) - ((sp * 10.21)/100)
          // this.productmargin = this.productprofit * 100 / bpo

          this.productcost = bp.toFixed(2) - (sp * 10.21) / 100;
          this.productprofit = sp - this.productcost;
          this.productmargin = (this.productprofit * 100) / bpo;
          this.Yes_10_reconstruction_tax_value = (sp * 10.21) / 100;
        } else {
          this.productcost = bp.toFixed(2);
          this.productprofit = sp - bp;
          this.productmargin = (this.productprofit * 100) / bpo;
        }
      }
      console.log("---------bpo spo tax", bpo, spo, tax);
    },

    // profitcalco() {
    //   var bpo = parseFloat(this.productTemp.buying_price)
    //   var spo = parseFloat(this.productTemp.selling_price)
    //   this.tax = this.vattax.selected
    //   var TaxWithholding = this.TaxWithholding_Setting.selected
    //   if (!bpo || bpo == 'NaN' || !spo || bpo < 0.01 || spo == 'NaN' || spo < 0.01) {
    //     this.productcost = null
    //     this.productmargin = null
    //     this.productprofit = null
    //   }
    //   else {
    //     var bp = bpo
    //     var sp = spo
    //     var tax = this.tax
    //     this.productTemp.tax_value = tax
    //     this.productTemp.tax_withholding = TaxWithholding
    //     if (this.productTemp.tax_active) {
    //       tax = sp * tax / 100
    //       this.activeTax = tax
    //       bp = bp + tax
    //     }

    //     if(this.productTemp.tax_active && TaxWithholding === 'Yes_10'){
    //       this.productcost = (bp.toFixed(2))- ((sp * 10)/100)
    //       this.productprofit =  sp - this.productcost
    //       this.productmargin = this.productprofit * 100 / bpo
    //       this.Yes_10_value = ((sp * 10)/100)
    //     }
    //     else if(this.productTemp.tax_active && TaxWithholding === 'Yes_10_reconstruction_tax'){
    //       this.productcost = bp.toFixed(2) - ((sp * 10.21)/100)
    //       this.productprofit = sp - this.productcost
    //       this.productmargin = this.productprofit * 100 / bpo
    //       this.Yes_10_reconstruction_tax_value = ((sp * 10.21)/100)

    //     }
    //     else{
    //       this.productcost = bp.toFixed(2)
    //       this.productprofit = sp - bp
    //       this.productmargin = this.productprofit * 100 / bpo
    //     }
    //   }
    // },

    profitcalco() {
      var bpo = parseFloat(this.productTemp.buying_price);
      var spo = parseFloat(this.productTemp.selling_price);
      this.tax = this.vattax.selected;
      var TaxWithholding = this.TaxWithholding_Setting.selected;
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
        this.productTemp.tax_value = tax;
        this.productTemp.tax_withholding = TaxWithholding;
        if (this.productTemp.tax_active) {
          tax = (sp * tax) / 100;
          this.activeTax = tax;
          sp = sp + tax;
        }

        // if(this.productTemp.tax_active && TaxWithholding === 'Yes_10'){
        //   this.productcost = (sp.toFixed(2))- ((sp * 10)/100)
        //   this.productprofit =  this.productcost - bp
        //   this.productmargin = this.productprofit * 100 / bpo
        //   this.Yes_10_value = ((sp * 10)/100)
        // }

        if (this.productTemp.tax_active && TaxWithholding === "Yes_10") {
          this.productcost = sp.toFixed(2) - (spo * 10) / 100;
          this.productprofit = this.productcost - bp;
          // this.productmargin = this.productprofit * 100 / bpo
          this.productmargin = (this.productprofit / this.productcost) * 100;

          this.Yes_10_value = (spo * 10) / 100;
          // this.Yes_10_value = spo
        }
        // else if(this.productTemp.tax_active && TaxWithholding === 'Yes_10_reconstruction_tax'){
        //   this.productcost = sp.toFixed(2) - ((sp * 10.21)/100)
        //   this.productprofit = sp - this.productcost
        //   this.productmargin = this.productprofit * 100 / bpo
        //   this.Yes_10_reconstruction_tax_value = ((sp * 10.21)/100)
        // }
        else if (
          this.productTemp.tax_active &&
          TaxWithholding === "Yes_10_reconstruction_tax"
        ) {
          this.productcost = (sp - (spo * 10.21) / 100).toFixed(2);
          this.productprofit = this.productcost - bp;
          // this.productmargin = this.productprofit * 100 / bpo
          this.productmargin = (this.productprofit / this.productcost) * 100;
          this.Yes_10_reconstruction_tax_value = (spo * 10.21) / 100;
        } else {
          this.productcost = sp.toFixed(2);
          this.productprofit = sp - bp;
          // this.productmargin = this.productprofit * 100 / bpo
          this.productmargin = (this.productprofit / this.productcost) * 100;
        }
      }
    },

    editProfitcalco() {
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
        // var tax = this.tax
        // var tax = this.vattax.selected
        // var tax = this.product.tax_value
        var tax = this.product.tax_value;

        this.productTemp.tax_value = this.product.tax_value;
        this.productTemp.tax_withholding = this.TaxWithholding_Setting.selected;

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
            // this.profitcalco()
            this.editProfitcalco();
            console.log("tax got", this.tax);
          }
        }
      });

      console.log("tax Edit ", this.product);
      console.log("tax Edit ", this.product.tax_value);
      console.log("tax Edit ", this.product.tax_withholding);
      // this.product.tax_value
      // this.product.tax_withholding
      // tax_withholding"Yes (10.21% reconstr
      //
    },
    categoryselected(value) {
      console.log("values", value, this.cat_selected);
      if (value.length)
        this.productTemp.product_category_id = value[value.length - 1];
      else this.productTemp.product_category_id = null;
      this.productTemp.product_category_id =
        this.productTemp.product_category_id;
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
      this.productTemp.thumbnail = file.raw;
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
        `The limit is 2, you selected ${
          files.length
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
            // title: 'Error',
            // message: 'Please fill all items',
            title: this.$t("createNewProduct.Error"),
            message: this.$t("createNewProduct.Pleasefillallitems"),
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

          formData.append("tax_value", this.productTemp.tax_value);

          formData.append("tax_withholding", this.productTemp.tax_withholding);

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
            this.$emit("handleDialogClose", response.data.data.id);
          });
        } else {
          this.$notify({
            title: this.$t("createNewProduct.Error"),
            message: this.$t("createNewProduct.Pleasefillallitems"),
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
.field-label {
  position: relative;
  align-items: center;
  color: #000;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
}

@media only screen and (min-width: 992px) {
  .midle_add_button {
    padding-top: 150px;
  }
}
</style>
