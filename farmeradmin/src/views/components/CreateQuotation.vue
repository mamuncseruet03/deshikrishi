<template>
  <div class="app-container">
    <!--    {{ chartOfAccountForIncome }}-->
    <!--    {{ salesConfigList }}-->
    <!-- <el-dialog :visible.sync="dialogShow" title="Create new product" width="100%" :close-on-press-escape="false" :lock-scroll="true" :close-on-click-modal="false" :show-close="false" @close="handleClose"> -->
    <el-row>
      <!-- <el-button plain icon="el-icon-arrow-left" @click="handleBack"></el-button>  -->
      <i
        @click="handleBack"
        style=" padding: 8px; background-color: gainsboro; cursor: pointer; border-radius: 5px;"
        class="el-icon-back"
      ></i>
      <!-- <span style="position:relative; left:45%;">{{operationmode}} Product</span>  -->
      <span
        style="position:relative; left:5px; text-align: left;"
        class="contents-header__title"
      >
        {{
          editproduct
            ? $t("quotationCreation.EditQuote")
            : $t("quotationCreation.title")
        }}
      </span>
      <p
        style="position:relative; left:0px; text-align: left;"
        class="contents-header__text"
      >
        {{ $t("quotationCreation.tag") }}
      </p>
      <!-- <span style="float:right;">....</span>  -->

      <div style="float: right; margin-bottom: 10px;">
        <!-- <el-button @click="quotationToPdfDownload(quotationViewId)" class="filter-item"
          style="margin-left: 4px;  padding: 10px; margin-right: 0px; background-color: white;  color: gray;"
          icon="el-icon-download" :title="$t('salesRequest.btnDownloadInvoice')">
        </el-button> -->

        <!-- <el-button @click="quotationToPdfDownload(quotationViewId)" class="filter-item"
          style="margin-left: 4px;  padding: 10px; margin-right: 0px; background-color: white;  color: gray;"
          icon="el-icon-printer" :title="$t('salesRequest.btnPreviewInvoice')">
        </el-button> -->
        <el-button
          @click="convert2req(quotationViewId)"
          class="filter-item"
          style="margin-left: 4px;  padding: 10px; margin-right: 0px; background-color: white;  color: gray;"
          icon="el-icon-copy-document"
          :title="$t('salesRequest.btnCopyInvoice')"
        ></el-button>
        <!-- <el-button class="filter-item"
          style="margin-left: 0px;  padding: 10px; margin-right: 15px; background-color: white; color: gray;"
          icon="el-icon-delete" :title="$t('salesRequest.btnDeleteInvoice')">
        </el-button> -->
      </div>
    </el-row>

    <!-- <button @click="handleCreateCustomer">Click</button> -->

    <el-form
      ref="topForm"
      :rules="rules"
      :model="topForm"
      label-position="top"
      label-width="180px"
      style="width: 100%"
    >
      <!-- <el-form-item :label="$t('table.id')" prop="id" hidden>
        <el-input v-model="topForm.id" placeholder="id" />
      </el-form-item> -->
      <el-row :gutter="10">
        <el-col :xs="24" :sm="14" :md="15" :lg="17" :xl="18">
          <!-- left column  -->

          <!-- basic information Card -->
          <el-card class="box-card" style=" margin-bottom: 20px;">
            <div slot="header" class="clearfix">
              <span class="section-title__text">{{
                $t("invoiceCreation.card1Title")
              }}</span>
            </div>
            <!-- <div slot="header" class="clearfix">
                <span>Card name</span>
                <el-button style="float: right; padding: 3px 0" type="text">Operation button</el-button>
              </div> -->

            <el-form-item class="field-label" label="" prop="name">
              <!-- <el-input v-model="productTemp.name" :placeholder="$t('')"/> -->
              <!-- <create-suppliers /> -->
              <div class="InvoiceDetailsContainer">
                <el-row :gutter="20" class="InvoiceDetailsContainer-row">
                  <!-- <el-form ref="topForm" :model="topForm" :rules="rules" label-position="right" label-width="120px" size="mini"> -->
                  <!-- <el-col :span="8" class="companyDetails" style="padding-left: 20px">
                        <el-form-item label="Merchant" prop="selectedMerchant">
                          <el-select v-model="topForm.selectedMerchant" filterable placeholder="Select Merchant" @change="fillMerchantInformation(topForm.selectedMerchant)">
                            <el-option
                              v-for="item in merchants"
                              :key="item.id"
                              :label="item.name"
                              :value="item.id">
                              <span style="float: left">{{ item.name }}</span>
                              <span style="float: right; color: #8492a6; font-size: 13px">{{ item.discountAmount }}</span>
                            </el-option>
                          </el-select>
                        </el-form-item>

                      </el-col> -->
                  <el-col :span="12">
                    <span>
                      {{ $t("invoiceCreation.card1Lbl1") }}
                    </span>
                    <el-form-item
                      :label="$t('invoiceCreation.card1Lbl2')"
                      prop="selectedCustomer"
                    >
                      <el-select
                        v-model="topForm.selectedCustomer"
                        filterable
                        :placeholder="$t('invoiceCreation.card1Phdr1')"
                        @change="fillCustomerInformation()"
                      >
                        <el-option
                          :label="$t('invoiceCreation.card1Dd1')"
                          :disabled="true"
                        ></el-option>
                        <el-button
                          type="text"
                          icon="el-icon-plus"
                          style="padding-left: 15px"
                          @click="handleCreateCustomer"
                          >{{ $t("invoiceCreation.card1Dd2") }}
                        </el-button>
                        <el-option
                          v-for="item in customerLists"
                          :key="item.id"
                          :label="item.name"
                          :value="item.id"
                        >
                          <span style="float: left">{{ item.name }}</span>
                          <span
                            style="float: right; color: #8492a6; font-size: 13px"
                            >{{ item.discountAmount }}</span
                          >
                        </el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12" class="customerInfo">
                    <span
                      ><strong>{{
                        showCustomerDetails.customer_name
                      }}</strong></span
                    >
                    <span>{{ showCustomerDetails.customer_phone }}</span
                    ><br />
                    <!-- <span>{{ showCustomerDetails.customer_email }}</span><br> -->
                    <span>{{ showCustomerDetails.customer_address }}</span>
                    <span>{{ showCustomerDetails.postcode }}</span>
                    <!-- <span v-if="topForm.selectedCustomerReward>0" >Total Reward Point: <s v-if="topForm.rewardApply==true">{{topForm.selectedCustomerReward}}</s><b v-if="topForm.rewardApply==false">{{topForm.selectedCustomerReward}}</b>
                        <el-button v-if="topForm.rewardApply==false" type="success" @click="topForm.rewardApply=true">Apply Reward</el-button>
                        <el-button v-if="topForm.rewardApply==true" type="danger" @click="topForm.rewardApply=false">Remove Reward</el-button> -->
                    <!-- </span> -->
                  </el-col>
                  <!-- </el-form> -->
                </el-row>
              </div>
            </el-form-item>

            <el-form-item
              class="field-label"
              :label="$t('quotationCreation.card1Lbl3')"
              prop="name"
            >
              <el-input
                v-model="topForm.invoice_number"
                :placeholder="$t('20230412-1')"
              />
            </el-form-item>

            <el-form-item
              class="field-label"
              :label="$t('invoiceCreation.card1Lbl4')"
              prop="name"
            >
              <div class="block">
                <el-date-picker
                  v-model="topForm.date_of_issue"
                  type="date"
                  :placeholder="$t('invoiceCreation.card1Phdr2')"
                  @change="date_of_issue_changed"
                >
                </el-date-picker>
              </div>
            </el-form-item>

            <el-form-item
              class="field-label"
              :label="$t('quotationCreation.card1Lbl5')"
              prop="name"
            >
              <div class="block">
                <el-date-picker
                  v-model="topForm.payment_deadline_date"
                  type="date"
                  :placeholder="$t('invoiceCreation.card1Phdr2')"
                >
                </el-date-picker>
              </div>
            </el-form-item>

            <el-checkbox v-model="topForm.is_japancal">{{
              $t("invoiceCreation.card1Lbl6")
            }}</el-checkbox>

            <el-form-item
              class="field-label"
              :label="$t('invoiceCreation.card1Lbl7')"
              prop="subject"
            >
              <el-input
                v-model="topForm.subject"
                type="textarea"
                :rows="4"
                placeholder=""
              />
            </el-form-item>
          </el-card>

          <!-- Quotation source information card -->
          <el-card class="box-card" style=" margin-bottom: 20px;">
            <!-- Pricing -->
            <div slot="header" class="clearfix">
              <span class="section-title__text">{{
                $t("quotationCreation.card2Title1")
              }}</span>
            </div>
            <el-collapse v-model="activeNames" @change="handleChange">
              <el-collapse-item
                :title="$t('quotationCreation.card2Title2')"
                name="1"
              >
                <!-- <el-alert class="info-box" title="" type="text" show-icon>
                  <span style="font-size: 16px;"> <span style="color: #33c858;">The contents saved by editing company
                      information</span> are automatically entered.</span>
                </el-alert> -->

                <div class="info-box info-box--icon-color-default info-box--mb">
                  <div class="info-box__icon">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      class="info-box__icon"
                      style="display: inline-flex; fill: currentcolor; width: 20px; height: 20px; vertical-align: bottom;"
                    >
                      <path
                        d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 17C11.45 17 11 16.55 11 16V12C11 11.45 11.45 11 12 11C12.55 11 13 11.45 13 12V16C13 16.55 12.55 17 12 17ZM13 9H11V7H13V9Z"
                      ></path>
                    </svg>
                  </div>
                  <div class="info-box__message">
                    <p style=" margin-top: 15px; ">
                      <a
                        href="/company"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-link-primary"
                      >
                        <font style="vertical-align: inherit;">
                          <font style="vertical-align: inherit; color: #00b12c;"
                            >{{ $t("invoiceCreation.card2Tag1") }}
                          </font>
                        </font>
                      </a>
                      <font style="vertical-align: inherit;">
                        <font style="vertical-align: inherit;">{{
                          $t("invoiceCreation.card2Tag2")
                        }}</font>
                      </font>
                    </p>
                  </div>
                </div>

                <!-- <el-form-item class="field-label" :label="$t('invoiceCreation.card2Lbl1')" prop="name">
                  <el-input v-model="last_billing_address.representative_name"
                    :placeholder="$t('invoiceCreation.card2Phdr1')" />
                </el-form-item> -->

                <el-form-item
                  class="field-label"
                  :label="$t('invoiceCreation.card2Lbl1')"
                  prop="name"
                >
                  <el-input
                    v-model="company_merchant_info.name"
                    :placeholder="$t('invoiceCreation.card2Phdr1')"
                  />
                </el-form-item>

                <!-- <el-row :gutter="10">
                  <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                    <el-form-item class="field-label" :label="$t('invoiceCreation.card2Lbl2')" prop="sku">
                      <el-input v-model="last_billing_address.company_name"
                        :placeholder="$t('invoiceCreation.card2Phdr2')" />
                    </el-form-item>

                  </el-col>
                  <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                    <el-form-item class="field-label" :label="$t('invoiceCreation.card2Lbl3')" prop="barcode">
                      <el-input :controls="false" v-model="last_billing_address.department"
                        :placeholder="$t('invoiceCreation.card2Phdr3')" style="width:100%;" />
                    </el-form-item>
                  </el-col>
                </el-row> -->

                <el-row :gutter="10">
                  <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                    <el-form-item
                      class="field-label"
                      :label="$t('invoiceCreation.card2Lbl2')"
                      prop="sku"
                    >
                      <el-input
                        v-model="company_merchant_info.shop_name"
                        :placeholder="$t('invoiceCreation.card2Phdr2')"
                      />
                    </el-form-item>
                  </el-col>
                  <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                    <el-form-item
                      class="field-label"
                      :label="$t('invoiceCreation.card2Lbl3')"
                      prop="barcode"
                    >
                      <!-- <el-input :controls="false" v-model="last_billing_address.department"
                        :placeholder="$t('invoiceCreation.card2Phdr3')" style="width:100%;" /> -->
                      <el-input
                        :controls="false"
                        v-model="company_merchant_info.department_name"
                        :placeholder="$t('invoiceCreation.card2Phdr3')"
                        style="width:100%;"
                      />
                    </el-form-item>
                  </el-col>
                </el-row>

                <!-- <el-form-item class="field-label" :label="$t('invoiceCreation.card2Lbl4')" prop="name">
                  <el-input v-model="last_billing_address.post_code" :placeholder="$t('invoiceCreation.card2Phdr4')" />
                </el-form-item>

                <el-form-item class="field-label" :label="$t('invoiceCreation.card2Lbl5')" prop="name">
                  <el-input v-model="last_billing_address.address" :placeholder="$t('invoiceCreation.card2Phdr5')" />
                </el-form-item>

                <el-form-item class="field-label" :label="$t('invoiceCreation.card2Lbl6')" prop="name">
                  <el-input v-model="last_billing_address.address_specific"
                    :placeholder="$t('invoiceCreation.card2Phdr6')" />
                </el-form-item> -->

                <el-form-item
                  class="field-label"
                  :label="$t('invoiceCreation.card2Lbl4')"
                  prop="name"
                >
                  <el-input
                    v-model="company_merchant_info.post_code"
                    :placeholder="$t('invoiceCreation.card2Phdr4')"
                  />
                </el-form-item>

                <el-form-item
                  class="field-label"
                  :label="$t('invoiceCreation.card2Lbl5')"
                  prop="name"
                >
                  <el-input
                    v-model="company_merchant_info.address"
                    :placeholder="$t('invoiceCreation.card2Phdr5')"
                  />
                </el-form-item>

                <el-form-item
                  class="field-label"
                  :label="$t('invoiceCreation.card2Lbl6')"
                  prop="name"
                >
                  <el-input
                    v-model="company_merchant_info.building_name"
                    :placeholder="$t('invoiceCreation.card2Phdr6')"
                  />
                </el-form-item>

                <el-row :gutter="10">
                  <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                    <el-form-item
                      class="field-label"
                      :label="$t('invoiceCreation.card2Lbl7')"
                      prop="sku"
                    >
                      <el-input
                        v-model="company_merchant_info.mobile"
                        :placeholder="$t('invoiceCreation.card2Phdr7')"
                      />
                    </el-form-item>
                  </el-col>
                  <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                    <el-form-item
                      class="field-label"
                      :label="$t('invoiceCreation.card2Lbl8')"
                      prop="barcode"
                    >
                      <el-input
                        :controls="false"
                        v-model="company_merchant_info.fax"
                        :placeholder="$t('invoiceCreation.card2Phdr8')"
                        style="width:100%;"
                      />
                    </el-form-item>
                  </el-col>

                  <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                    <el-form-item
                      class="field-label"
                      :label="$t('invoiceCreation.card2Lbl9')"
                      prop="barcode"
                    >
                      <el-input
                        :controls="false"
                        v-model="company_merchant_info.email"
                        :placeholder="$t('invoiceCreation.card2Phdr9')"
                        style="width:100%;"
                      />
                    </el-form-item>
                  </el-col>
                </el-row>

                <!-- <el-form-item class="field-label" :label="$t('Registration number')" prop="name">
                <el-input v-model="last_billing_address.registration_numebr" :placeholder="$t('')"/>
              </el-form-item> -->

                <!-- <el-form-item class="field-label" :label="$t('invoiceCreation.card2Lbl11')" prop="image">
                  <el-upload class="avatar-uploader" action="https://jsonplaceholder.typicode.com/posts/"
                    :auto-upload="false" :show-file-list="false" :on-preview="handleAvatarSuccess"
                    :on-success="handleAvatarSuccess" :on-change="handleAvatarSuccess">
                    <br />
                    <div class="el-upload__text">{{ $t('invoiceCreation.card2UploadInfo1') }}</div>
                    
                    <div class="el-upload__text" style="color: #00b12c">
                      {{ $t('invoiceCreation.card2UploadInfo2') }}
                    </div>
                    <div class="el-upload__text" style="padding-left: 20px; padding-right: 20px">
                      {{ $t('invoiceCreation.card2UploadInfo3') }}
                    </div>
                  </el-upload>
                  <samp>{{ $t('invoiceCreation.card2UploadInfo4') }}</samp>
                </el-form-item>

                <el-form-item class="field-label" :label="$t('invoiceCreation.card2Lbl12')" prop="images">
                  <el-upload :auto-upload="false" action="https://jsonplaceholder.typicode.com/posts/"
                    list-type="picture-card" :on-preview="handlePictureCardPreview" :on-remove="handleRemove"
                    :on-change="handleimagechanged" :limit="5" ref="upload">
                    <i class="el-icon-plus"></i>
                  </el-upload>
                  <el-dialog :visible.sync="dialogVisible">
                    <img width="100%" :src="company_merchant_info.long" alt="">
                  </el-dialog>
                </el-form-item> -->

                <!-- <el-form-item class="field-label" :label="$t('invoiceCreation.card2Lbl11')" prop="image">
                  <el-upload
                    action="#"
                    list-type="picture-card"
                    :auto-upload="false">
                      <i slot="default" class="el-icon-plus"></i>
                      <div slot="company_merchant_info" slot-scope="{company_merchant_info}">
                        <img
                          class="el-upload-list__item-thumbnail"
                          :src="company_merchant_info.logo" alt=""
                        >
                        <span class="el-upload-list__item-actions">
                          <span
                            class="el-upload-list__item-preview"
                            @click="handlePictureCardPreview(file)"
                          >
                            <i class="el-icon-zoom-in"></i>
                          </span>
                          <span
                            v-if="!disabled"
                            class="el-upload-list__item-delete"
                            @click="handleDownload(file)"
                          >
                            <i class="el-icon-download"></i>
                          </span>
                          <span
                            v-if="!disabled"
                            class="el-upload-list__item-delete"
                            @click="handleRemove(file)"
                          >
                            <i class="el-icon-delete"></i>
                          </span>
                        </span>
                      </div>
                  </el-upload>
                  <el-dialog :visible.sync="dialogVisible">
                    <img width="100%" :src="dialogImageUrl" alt="">
                  </el-dialog>
                  <samp style=" font-weight: 100; font-size: smaller; line-height: 0%;">{{ $t('invoiceCreation.card2UploadInfo3') }}</samp><br/>
                  <samp>{{ $t('invoiceCreation.card2UploadInfo4') }}</samp>
                </el-form-item> -->

                <el-form-item
                  class="field-label"
                  :label="$t('invoiceCreation.card2Lbl11')"
                  prop="logo"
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
                    <img
                      v-if="company_merchant_info.shop_logo"
                      :src="company_merchant_info.shop_logo"
                      class="avatar"
                    />
                    <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                  </el-upload>
                  <samp
                    style=" font-weight: 100; font-size: smaller; line-height: 0%;"
                    >{{ $t("invoiceCreation.card2UploadInfo3") }}</samp
                  ><br />
                  <samp>{{ $t("invoiceCreation.card2UploadInfo4") }}</samp>
                </el-form-item>

                <el-form-item
                  class="field-label"
                  :label="$t('invoiceCreation.card2Lbl12')"
                  prop="image"
                >
                  <el-upload
                    action="#"
                    list-type="picture-card"
                    :auto-upload="false"
                  >
                    <i slot="default" class="el-icon-plus"></i>
                    <div
                      slot="company_merchant_info"
                      slot-scope="{ company_merchant_info }"
                    >
                      <img
                        class="el-upload-list__item-thumbnail"
                        :src="company_merchant_info.Imprint_being_set"
                        alt=""
                      />
                      <span class="el-upload-list__item-actions">
                        <span
                          class="el-upload-list__item-preview"
                          @click="handlePictureCardPreview(file)"
                        >
                          <i class="el-icon-zoom-in"></i>
                        </span>
                        <span
                          v-if="!disabled"
                          class="el-upload-list__item-delete"
                          @click="handleDownload(file)"
                        >
                          <i class="el-icon-download"></i>
                        </span>
                        <span
                          v-if="!disabled"
                          class="el-upload-list__item-delete"
                          @click="handleRemove(file)"
                        >
                          <i class="el-icon-delete"></i>
                        </span>
                      </span>
                    </div>
                  </el-upload>
                  <el-dialog :visible.sync="dialogVisible">
                    <img width="100%" :src="dialogImageUrl" alt="" />
                  </el-dialog>
                  <samp
                    style=" font-weight: 100; font-size: smaller; line-height: 0%;"
                    >{{ $t("invoiceCreation.card2UploadInfo3") }}</samp
                  ><br />
                  <samp>{{ $t("invoiceCreation.card2UploadInfo4_1") }}</samp>
                </el-form-item>
              </el-collapse-item>
            </el-collapse>
          </el-card>

          <!-- Item details card -->
          <el-card class="box-card" style=" margin-bottom: 20px;">
            <!-- Store and Stock -->
            <div slot="header" class="clearfix">
              <!-- <span>Item details</span> -->
              <!-- <p>{{ taxSetting[0].values[0].value }}</p> -->

              <div style="display: flex">
                <p class="section-title__text">
                  {{ $t("invoiceCreation.card3Title1") }}
                </p>
                <!-- <p style="margin-left: 80%">Taxation settings</p> -->
                <el-button
                  style="float:right;"
                  class="button_tex_color"
                  @click="getTaxSetting"
                  icon="el-icon-s-tools"
                  >{{ $t("invoiceCreation.card3Title2") }}</el-button
                >
              </div>

              <!-- <el-dialog v-if="device !== 'mobile'" :title="$t('invoiceCreation.card3Title2')" :visible.sync="dialogVisible"
                :before-close="handleClose" :close-on-click-modal="false" width="40%">
                <p v-if="!taxSetting.length">No item found</p>
                <template v-else>
                  <div v-for=" (taxset, index) in taxSetting" :key="index" style="margin-bottom: 20px">
                    <p class="field-label">{{ $t(taxset.name) }}</p>
                    <el-radio-group v-model="radio[taxset.name]" :title="$t('invoiceCreation.card3Tax1')"
                      @change="radiocahnge(taxset.name)">
                      <el-radio v-for=" (taxvalue, index2) in taxset.values" :key="index2" :label="taxvalue.id">{{
                        $t(taxvalue.value) }}</el-radio>
                    </el-radio-group>
                  </div>
                </template>
                <span slot="footer" class="dialog-footer">
                  <el-button @click="dialogVisible = false">{{ $t('table.cancel') }}</el-button>
                  <el-button class="background_color_button" @click="saveTaxSetting()">{{ $t('table.decide') }}</el-button>
                </span>
              </el-dialog> -->

              <el-dialog
                v-if="device !== 'mobile'"
                :title="$t('invoiceCreation.card3Title2')"
                :visible.sync="dialogVisible"
                :before-close="handleClose"
                width="40%"
              >
                <p v-if="!taxSetting.length">No item found</p>
                <template v-else>
                  <div
                    v-for="(taxset, index) in taxSetting"
                    :key="index"
                    style="margin-bottom: 20px"
                  >
                    <p class="field-label">{{ $t(taxset.name) }}</p>
                    <el-radio-group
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
                </template>
                <span slot="footer" class="dialog-footer">
                  <el-button
                    class="el-button-is-plain"
                    @click="dialogVisible = false"
                    >{{ $t("table.cancel") }}</el-button
                  >
                  <el-button
                    class="background_color_button"
                    @click="saveTaxSetting()"
                    >{{ $t("table.decide") }}</el-button
                  >
                </span>
              </el-dialog>

              <!-- <el-dialog v-if="device == 'mobile'" :title="$t('invoiceCreation.card3Title2')" :visible.sync="dialogVisible"
                :before-close="handleClose" :close-on-click-modal="false" width="90%">
                <p v-if="!taxSetting.length">No item found</p>
                <template v-else>
                  <div v-for=" (taxset, index) in taxSetting" :key="index" style="margin-bottom: 20px">
                    <p class="field-label">{{ $t(taxset.name) }}</p>
                    <el-radio-group v-model="radio[taxset.name]" :title="$t('invoiceCreation.card3Tax1')"
                      @change="radiocahnge(taxset.name)">
                      <el-radio v-for=" (taxvalue, index2) in taxset.values" :key="index2" :label="taxvalue.id">{{
                        $t(taxvalue.value) }}</el-radio>
                    </el-radio-group>
                  </div>
                </template>
                <span slot="footer" class="dialog-footer">
                  <el-button @click="dialogVisible = false">{{ $t('table.cancel') }}</el-button>
                  <el-button class="background_color_button" @click="saveTaxSetting()">{{ $t('table.decide') }}</el-button>
                </span>
              </el-dialog> -->

              <el-dialog
                v-if="device == 'mobile'"
                :title="$t('invoiceCreation.card3Title2')"
                :visible.sync="dialogVisible"
                :before-close="handleClose"
                :close-on-click-modal="false"
                width="90%"
              >
                <p v-if="!taxSetting.length">No item found</p>
                <template v-else>
                  <div
                    v-for="(taxset, index) in taxSetting"
                    :key="index"
                    style="margin-bottom: 20px"
                  >
                    <p class="field-label">{{ $t(taxset.name) }}</p>
                    <el-radio-group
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
                </template>
                <span slot="footer" class="dialog-footer">
                  <el-button
                    class="el-button-is-plain"
                    @click="dialogVisible = false"
                    >{{ $t("table.cancel") }}</el-button
                  >
                  <el-button
                    class="background_color_button"
                    @click="saveTaxSetting()"
                    >{{ $t("table.decide") }}</el-button
                  >
                </span>
              </el-dialog>

              <!-- <el-button style="float: right; padding: 3px 0" type="text">Operation button</el-button> -->
            </div>
            <!-- <create-invoice/> -->
            <div class="InvoiceLinesContainer">
              <el-row>
                <el-col :span="21" :offset="1" class="invoiceLinesContainerCol">
                  <invoice-table
                    @getallproducts="getallproducts"
                    :is-discount="isDiscount"
                    :is-vat-and-tax="isVatAndTax"
                    :items="items"
                    :products="filteredProductList"
                    :units="units"
                    :top-form="topForm"
                    :table-summary="tableSummary"
                    :tax-and-vat="taxAndVat"
                    :sales-config-list="salesConfigList"
                    :customer_id="topForm.selectedCustomer"
                    :vatTaxSet="vattax"
                    :saleTax_Setting_Set="saleTax_Setting"
                    :TaxWithholding_Setting_Set="TaxWithholding_Setting"
                    :ConsumptionTaxRounding_Setting_Set="
                      ConsumptionTaxRounding_Setting
                    "
                    :redeem_multiplier="redeem_multiplier"
                    @addedProduct="addedProduct"
                    v-on:child-method="updateParent"
                  />
                </el-col>
              </el-row>

              <div v-if="pdfPage">
                <sales-view
                  :saleTax_Setting_Set="saleTax_Setting"
                  :TaxWithholding_Setting_Set="TaxWithholding_Setting"
                />
              </div>
            </div>
            <!-- <div class="buttonsContainer" style="width: 100%">
              <el-row style="margin-bottom: 5px">
                <el-col :span="4" :offset="20" style="margin-left: 82.66%">
                  <el-button type="primary" size="mini" @click="createData()">Save</el-button>
                </el-col>
              </el-row>
            </div> -->
          </el-card>

          <el-card class="box-card" style=" margin-bottom: 20px;">
            <!-- Store and Stock -->
            <div slot="header" class="clearfix">
              <span class="section-title__text">{{
                $t("invoiceCreation.card4Lbl2")
              }}</span>
              <!-- <el-button style="float: right; padding: 3px 0" type="text">Operation button</el-button> -->
            </div>
            <el-form-item
              class="field-label"
              :label="$t('invoiceCreation.card4Lbl2')"
              prop="remarks"
            >
              <el-input
                v-model="topForm.remarks"
                type="textarea"
                :rows="4"
                placeholder=""
              />
            </el-form-item>
          </el-card>
        </el-col>
        <el-col :xs="24" :sm="10" :md="9" :lg="7" :xl="5">
          <!-- Right column  -->
          <el-card class="box-card">
            <!-- Product Status -->
            <div slot="header" class="clearfix">
              <span>
                <h6 class="status-box__label">
                  {{ $t("invoiceCreation.card6Title") }}
                </h6>
              </span>
              <!-- <el-button style="float: right; padding: 3px 0" type="text">Operation button</el-button> -->
            </div>
            <el-form-item size="small">
              <div class="status-item">
                <div class="status-item__inner">
                  <svg
                    v-if="!inputstatus1_is_ok()"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="status-item__icon status-item__icon--color-error"
                    style="
                          display: inline-flex;
                          fill: #f8495e;
                          width: 20px;
                          height: 20px;
                          vertical-align: bottom;
                        "
                  >
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 13C11.45 13 11 12.55 11 12V8C11 7.45 11.45 7 12 7C12.55 7 13 7.45 13 8V12C13 12.55 12.55 13 12 13ZM13 17H11V15H13V17Z"
                    ></path>
                  </svg>

                  <!-- <svg v-else version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="24" height="24" viewBox="0 0 117.72 117.72" style="enable-background:new 0 0 117.72 117.72" xml:space="preserve"><g><path class="st0" d="M58.86,0c9.13,0,17.77,2.08,25.49,5.79c-3.16,2.5-6.09,4.9-8.82,7.21c-5.2-1.89-10.81-2.92-16.66-2.92 c-13.47,0-25.67,5.46-34.49,14.29c-8.83,8.83-14.29,21.02-14.29,34.49c0,13.47,5.46,25.66,14.29,34.49 c8.83,8.83,21.02,14.29,34.49,14.29s25.67-5.46,34.49-14.29c8.83-8.83,14.29-21.02,14.29-34.49c0-3.2-0.31-6.34-0.9-9.37 c2.53-3.3,5.12-6.59,7.77-9.85c2.08,6.02,3.21,12.49,3.21,19.22c0,16.25-6.59,30.97-17.24,41.62 c-10.65,10.65-25.37,17.24-41.62,17.24c-16.25,0-30.97-6.59-41.62-17.24C6.59,89.83,0,75.11,0,58.86 c0-16.25,6.59-30.97,17.24-41.62S42.61,0,58.86,0L58.86,0z M31.44,49.19L45.8,49l1.07,0.28c2.9,1.67,5.63,3.58,8.18,5.74 c1.84,1.56,3.6,3.26,5.27,5.1c5.15-8.29,10.64-15.9,16.44-22.9c6.35-7.67,13.09-14.63,20.17-20.98l1.4-0.54H114l-3.16,3.51 C101.13,30,92.32,41.15,84.36,52.65C76.4,64.16,69.28,76.04,62.95,88.27l-1.97,3.8l-1.81-3.87c-3.34-7.17-7.34-13.75-12.11-19.63 c-4.77-5.88-10.32-11.1-16.79-15.54L31.44,49.19L31.44,49.19z"/></g></svg> -->
                  <svg
                    v-else
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="status-item__icon status-item__icon--color-done"
                    style="display: inline-flex; fill: currentcolor; width: 20px; height: 20px; vertical-align: bottom;"
                  >
                    <path
                      d="M9 16.2L5.5 12.7C5.11 12.31 4.49 12.31 4.1 12.7C3.71 13.09 3.71 13.71 4.1 14.1L8.29 18.29C8.68 18.68 9.31 18.68 9.7 18.29L20.3 7.70001C20.69 7.31001 20.69 6.69001 20.3 6.30001C19.91 5.91001 19.29 5.91001 18.9 6.30001L9 16.2Z"
                    ></path>
                  </svg>

                  <font style="vertical-align: inherit; margin-left: 8px;">
                    <font style="vertical-align: inherit">
                      {{ $t("invoiceCreation.card6Info1") }}
                    </font>
                  </font>
                </div>
              </div>
              <div class="status-item">
                <div class="status-item__inner">
                  <svg
                    v-if="!inputstatus2_is_ok()"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="status-item__icon status-item__icon--color-error"
                    style="
                          display: inline-flex;
                          fill: #f8495e;
                          width: 20px;
                          height: 20px;
                          vertical-align: bottom;
                        "
                  >
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 13C11.45 13 11 12.55 11 12V8C11 7.45 11.45 7 12 7C12.55 7 13 7.45 13 8V12C13 12.55 12.55 13 12 13ZM13 17H11V15H13V17Z"
                    ></path>
                  </svg>
                  <!-- <svg v-else version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="24" height="24" viewBox="0 0 117.72 117.72" style="enable-background:new 0 0 117.72 117.72" xml:space="preserve"><g><path class="st0" d="M58.86,0c9.13,0,17.77,2.08,25.49,5.79c-3.16,2.5-6.09,4.9-8.82,7.21c-5.2-1.89-10.81-2.92-16.66-2.92 c-13.47,0-25.67,5.46-34.49,14.29c-8.83,8.83-14.29,21.02-14.29,34.49c0,13.47,5.46,25.66,14.29,34.49 c8.83,8.83,21.02,14.29,34.49,14.29s25.67-5.46,34.49-14.29c8.83-8.83,14.29-21.02,14.29-34.49c0-3.2-0.31-6.34-0.9-9.37 c2.53-3.3,5.12-6.59,7.77-9.85c2.08,6.02,3.21,12.49,3.21,19.22c0,16.25-6.59,30.97-17.24,41.62 c-10.65,10.65-25.37,17.24-41.62,17.24c-16.25,0-30.97-6.59-41.62-17.24C6.59,89.83,0,75.11,0,58.86 c0-16.25,6.59-30.97,17.24-41.62S42.61,0,58.86,0L58.86,0z M31.44,49.19L45.8,49l1.07,0.28c2.9,1.67,5.63,3.58,8.18,5.74 c1.84,1.56,3.6,3.26,5.27,5.1c5.15-8.29,10.64-15.9,16.44-22.9c6.35-7.67,13.09-14.63,20.17-20.98l1.4-0.54H114l-3.16,3.51 C101.13,30,92.32,41.15,84.36,52.65C76.4,64.16,69.28,76.04,62.95,88.27l-1.97,3.8l-1.81-3.87c-3.34-7.17-7.34-13.75-12.11-19.63 c-4.77-5.88-10.32-11.1-16.79-15.54L31.44,49.19L31.44,49.19z"/></g></svg> -->
                  <svg
                    v-else
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="status-item__icon status-item__icon--color-done"
                    style="display: inline-flex; fill: currentcolor; width: 20px; height: 20px; vertical-align: bottom;"
                  >
                    <path
                      d="M9 16.2L5.5 12.7C5.11 12.31 4.49 12.31 4.1 12.7C3.71 13.09 3.71 13.71 4.1 14.1L8.29 18.29C8.68 18.68 9.31 18.68 9.7 18.29L20.3 7.70001C20.69 7.31001 20.69 6.69001 20.3 6.30001C19.91 5.91001 19.29 5.91001 18.9 6.30001L9 16.2Z"
                    ></path>
                  </svg>

                  <font style="vertical-align: inherit; margin-left: 8px;">
                    <font style="vertical-align: inherit">
                      {{ $t("quotationCreation.card6Info2") }}
                    </font>
                  </font>
                </div>
              </div>
              <div class="status-item">
                <div class="status-item__inner">
                  <svg
                    v-if="!inputstatus3_is_ok()"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="status-item__icon status-item__icon--color-error"
                    style="
                          display: inline-flex;
                          fill: #f8495e;
                          width: 20px;
                          height: 20px;
                          vertical-align: bottom;
                        "
                  >
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 13C11.45 13 11 12.55 11 12V8C11 7.45 11.45 7 12 7C12.55 7 13 7.45 13 8V12C13 12.55 12.55 13 12 13ZM13 17H11V15H13V17Z"
                    ></path>
                  </svg>
                  <!-- <svg v-else version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="24" height="24" viewBox="0 0 117.72 117.72" style="enable-background:new 0 0 117.72 117.72" xml:space="preserve"><g><path class="st0" d="M58.86,0c9.13,0,17.77,2.08,25.49,5.79c-3.16,2.5-6.09,4.9-8.82,7.21c-5.2-1.89-10.81-2.92-16.66-2.92 c-13.47,0-25.67,5.46-34.49,14.29c-8.83,8.83-14.29,21.02-14.29,34.49c0,13.47,5.46,25.66,14.29,34.49 c8.83,8.83,21.02,14.29,34.49,14.29s25.67-5.46,34.49-14.29c8.83-8.83,14.29-21.02,14.29-34.49c0-3.2-0.31-6.34-0.9-9.37 c2.53-3.3,5.12-6.59,7.77-9.85c2.08,6.02,3.21,12.49,3.21,19.22c0,16.25-6.59,30.97-17.24,41.62 c-10.65,10.65-25.37,17.24-41.62,17.24c-16.25,0-30.97-6.59-41.62-17.24C6.59,89.83,0,75.11,0,58.86 c0-16.25,6.59-30.97,17.24-41.62S42.61,0,58.86,0L58.86,0z M31.44,49.19L45.8,49l1.07,0.28c2.9,1.67,5.63,3.58,8.18,5.74 c1.84,1.56,3.6,3.26,5.27,5.1c5.15-8.29,10.64-15.9,16.44-22.9c6.35-7.67,13.09-14.63,20.17-20.98l1.4-0.54H114l-3.16,3.51 C101.13,30,92.32,41.15,84.36,52.65C76.4,64.16,69.28,76.04,62.95,88.27l-1.97,3.8l-1.81-3.87c-3.34-7.17-7.34-13.75-12.11-19.63 c-4.77-5.88-10.32-11.1-16.79-15.54L31.44,49.19L31.44,49.19z"/></g></svg> -->
                  <svg
                    v-else
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="status-item__icon status-item__icon--color-done"
                    style="display: inline-flex; fill: currentcolor; width: 20px; height: 20px; vertical-align: bottom;"
                  >
                    <path
                      d="M9 16.2L5.5 12.7C5.11 12.31 4.49 12.31 4.1 12.7C3.71 13.09 3.71 13.71 4.1 14.1L8.29 18.29C8.68 18.68 9.31 18.68 9.7 18.29L20.3 7.70001C20.69 7.31001 20.69 6.69001 20.3 6.30001C19.91 5.91001 19.29 5.91001 18.9 6.30001L9 16.2Z"
                    ></path>
                  </svg>

                  <font style="vertical-align: inherit; margin-left: 8px;">
                    <font style="vertical-align: inherit">
                      {{ $t("invoiceCreation.card6Info3") }}
                    </font>
                  </font>
                </div>
              </div>
              <div class="status-item">
                <div class="status-item__inner">
                  <svg
                    v-if="!inputstatus4_is_ok()"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="status-item__icon status-item__icon--color-error"
                    style="
                          display: inline-flex;
                          fill: #f8495e;
                          width: 20px;
                          height: 20px;
                          vertical-align: bottom;
                        "
                  >
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 13C11.45 13 11 12.55 11 12V8C11 7.45 11.45 7 12 7C12.55 7 13 7.45 13 8V12C13 12.55 12.55 13 12 13ZM13 17H11V15H13V17Z"
                    ></path>
                  </svg>
                  <!-- <svg v-else version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="24" height="24" viewBox="0 0 117.72 117.72" style="enable-background:new 0 0 117.72 117.72" xml:space="preserve"><g><path class="st0" d="M58.86,0c9.13,0,17.77,2.08,25.49,5.79c-3.16,2.5-6.09,4.9-8.82,7.21c-5.2-1.89-10.81-2.92-16.66-2.92 c-13.47,0-25.67,5.46-34.49,14.29c-8.83,8.83-14.29,21.02-14.29,34.49c0,13.47,5.46,25.66,14.29,34.49 c8.83,8.83,21.02,14.29,34.49,14.29s25.67-5.46,34.49-14.29c8.83-8.83,14.29-21.02,14.29-34.49c0-3.2-0.31-6.34-0.9-9.37 c2.53-3.3,5.12-6.59,7.77-9.85c2.08,6.02,3.21,12.49,3.21,19.22c0,16.25-6.59,30.97-17.24,41.62 c-10.65,10.65-25.37,17.24-41.62,17.24c-16.25,0-30.97-6.59-41.62-17.24C6.59,89.83,0,75.11,0,58.86 c0-16.25,6.59-30.97,17.24-41.62S42.61,0,58.86,0L58.86,0z M31.44,49.19L45.8,49l1.07,0.28c2.9,1.67,5.63,3.58,8.18,5.74 c1.84,1.56,3.6,3.26,5.27,5.1c5.15-8.29,10.64-15.9,16.44-22.9c6.35-7.67,13.09-14.63,20.17-20.98l1.4-0.54H114l-3.16,3.51 C101.13,30,92.32,41.15,84.36,52.65C76.4,64.16,69.28,76.04,62.95,88.27l-1.97,3.8l-1.81-3.87c-3.34-7.17-7.34-13.75-12.11-19.63 c-4.77-5.88-10.32-11.1-16.79-15.54L31.44,49.19L31.44,49.19z"/></g></svg> -->
                  <svg
                    v-else
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="status-item__icon status-item__icon--color-done"
                    style="display: inline-flex; fill: currentcolor; width: 20px; height: 20px; vertical-align: bottom;"
                  >
                    <path
                      d="M9 16.2L5.5 12.7C5.11 12.31 4.49 12.31 4.1 12.7C3.71 13.09 3.71 13.71 4.1 14.1L8.29 18.29C8.68 18.68 9.31 18.68 9.7 18.29L20.3 7.70001C20.69 7.31001 20.69 6.69001 20.3 6.30001C19.91 5.91001 19.29 5.91001 18.9 6.30001L9 16.2Z"
                    ></path>
                  </svg>

                  <font style="vertical-align: inherit; margin-left: 8px;">
                    <font style="vertical-align: inherit">
                      {{ $t("quotationCreation.card6Info4") }}
                    </font>
                  </font>
                </div>
              </div>

              <div class="status-box__label">
                <font style="vertical-align: inherit">
                  <font style="vertical-align: inherit">{{
                    $t("invoiceCreation.card6Info6")
                  }}</font>
                </font>
              </div>

              <table class="totals-table">
                <tr>
                  <td class="totals-table__label">
                    <strong>
                      <font style="vertical-align: inherit">
                        <font style="vertical-align: inherit">{{
                          $t("invoiceCreation.card6Info7")
                        }}</font>
                      </font>
                    </strong>
                  </td>
                  <td class="totals-table__value">
                    <strong data-test-id="total-amount">
                      <font style="vertical-align: inherit">
                        <font style="vertical-align: inherit">{{
                          $t("invoiceCreation.card6Info8")
                        }}</font>
                      </font>
                    </strong>
                  </td>
                </tr>
              </table>

              <div
                @click="createData()"
                style=" cursor: pointer;"
                class="status-box__submit"
              >
                <button
                  style="border: none; border-radius: 5px"
                  type="button"
                  ga-label="estimate_submit"
                  class="button button--blocked-true background_color_button button--disabled button--color-main button--variant-contained button--size-default"
                  data-test-id="document-edit-save"
                  disabled="disabled"
                >
                  <!---->
                  <!---->
                  <font style="vertical-align: inherit">
                    <font style="vertical-align: inherit;">{{
                      $t("table.save")
                    }}</font> </font
                  ><!---->
                </button>
              </div>
            </el-form-item>
          </el-card>
        </el-col>
      </el-row>
    </el-form>

    <!-- <div>
      {{ this.saleTax_Setting.selected }} <br/>
      {{ this.vattax.selected }}<br/>
      {{ this.TaxWithholding_Setting.selected, }}
    </div> -->

    <!-- <div slot="footer" class="dialog-footer">
        <el-button v-if="operationmode=='Create'" style="float:right;margin-left:10px;" type="primary" @click="createNewProduct()">Save</el-button>
        <el-button v-else="operationmode=='Edit'" style="float:right;margin-left:10px;" type="primary" @click="updateProduct()">Update</el-button>
        <el-button style="float:right;margin-right:10px;" type="warning" @click="handleClose">Cancel</el-button>
      </div> -->

    <!-- <AddCategory @handleDialogClose="newategoryclosed" :dialogFormVisible="categoryaddvisible" :token="token" :merchant="merchant"></AddCategory>
    <el-dialog title="Add Opening Stock" :visible.sync="dialogAddOpeningStatus" width="60%" >
      <addopeningstock v-if="dialogAddOpeningStatus" :optemp="openingTemp" :store="current_warehouseaddress" :stock="current_stock" :attribteEditable="productAttributesEditable" @close="dialogAddOpeningStatus=false" @add="addtoopeningstock" />      
    </el-dialog> -->
    <add-customer-dialog
      :dialog-customer="dialogCustomer"
      @handleDialogClose="handleDialog"
      @addedCustomer="addedCustomer"
      @addNewCustomer="addNewCustomer"
      :customerTemp="customerTemp"
    />
  </div>
</template>
<script>
import { mapGetters } from "vuex";
import {
  getProducts,
  getProductCategoriesForDialog,
  getCustomers,
  getAllMerchant,
  createInvoiceOrder,
  updateInvoiceOrder,
  getSalesInvoiceConfig
} from "@/api/sales";
import waves from "@/directive/waves"; // Waves directive
import pagination from "laravel-vue-pagination";
// import InvoiceTable from '@/views/components/invoice/InvoiceTable'
import InvoiceTable from "@/views/components/invoice/InvoiceTableNew";

import AddCustomerDialog from "@/views/components/AddCustomerDialog";
import banking from "../../api/banking";
import { getShopOwner } from "@/api/login";
import { getToken } from "@/utils/auth";
import { postJson, getPage } from "@/api/general";

import {
  getMallItemss,
  getMerchantByID,
  getMerchants,
  createMerchant,
  updateMerchant,
  deleteMerchant,
  getShoppingMall
} from "@/api/merchant";

import addopeningstock from "@/views/components/addopeningstock";
import AddCategory from "@/views/components/AddCategoryDialog";
import SalesView from "../sales/SalesView.vue";

var moment = require("moment/moment");

export default {
  name: "AddProductNew",
  components: {
    AddCategory,
    addopeningstock,
    AddCustomerDialog,
    InvoiceTable,
    SalesView
  },
  props: {
    editproduct: {
      type: Boolean,
      default: false
    },
    convert: {
      type: Boolean,
      default: false
    },
    product: {
      type: Object,
      default: function() {
        return {};
      }
    },
    quotationToPdfDownload: {
      type: Function
    },
    quotationId: "",
    convert2req: {
      type: Function
    }
  },
  data() {
    return {
      quoter_information: {
        family_name: "bizcloudmanager",
        company_name: "RTC Hubs Limited",
        department: "Software Development",
        post_code: "100-8959",
        address: "3-2-2, Kasumigaseki Chiyoda-Ward Tokyo 100-8959",
        building_name: "Tokyo Metropolitan Government Building",
        tel: "+81 (03) 1234-5678",
        fax: "+44 (161) 999 8888",
        mail_address: "tokusoou@ipaa.go.jp"
      },
      company_merchant_info: "",
      pdfPage: 0,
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

      // saletax: 3,
      // consumptionTaxRate: 3,
      // ConsumptionTaxRounding:3,
      // TaxWithholding:3,
      radio: {},
      merchant_tax_setting: {},

      saletax: this.$store.getters.userInfo.taxsettings[0]
        .tax_settings_value_id,
      consumptionTaxRate: this.$store.getters.userInfo.taxsettings[1]
        .tax_settings_value_id,
      ConsumptionTaxRounding: this.$store.getters.userInfo.taxsettings[2]
        .tax_settings_value_id,
      TaxWithholding: this.$store.getters.userInfo.taxsettings[3]
        .tax_settings_value_id,

      updateData: {},
      // saletax: this.$store.getters.userInfo.taxsettings[0].tax_settings_value_id,
      // consumptionTaxRate: this.$store.getters.userInfo.taxsettings[1],
      // ConsumptionTaxRounding:this.$store.getters.userInfo.taxsettings[2],
      // TaxWithholding:this.$store.getters.userInfo.taxsettings[3],

      // saletax: 1,
      // consumptionTaxRate: 5,
      // ConsumptionTaxRounding: 6,
      // TaxWithholding:9,

      previous_tax_settings: {
        saletax: this.saletax,
        consumptionTaxRate: this.consumptionTaxRate,
        ConsumptionTaxRounding: this.ConsumptionTaxRounding,
        TaxWithholding: this.TaxWithholding
      },
      inputstatus: {
        ok_1: false
      },
      checked: true,
      activeNames: [""],
      pickerOptions: {
        shortcuts: [
          {
            text: "Today",
            onClick(picker) {
              picker.$emit("pick", new Date());
            }
          },
          {
            text: "Yesterday",
            onClick(picker) {
              const date = new Date();
              date.setTime(date.getTime() - 3600 * 1000 * 24);
              picker.$emit("pick", date);
            }
          },
          {
            text: "A week ago",
            onClick(picker) {
              const date = new Date();
              date.setTime(date.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit("pick", date);
            }
          }
        ]
      },
      datevalue1: "",
      datevalue2: "",
      is_product_Selected: false,

      branches: [],
      current_stock: [],
      current_warehouseaddress: "",
      temp_attributes: [],
      ref_row: {},
      openingTemp: {
        quantity: 0,
        atr: []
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
        files: []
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
        unit_of_measure_id: null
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
          attribute_ids: ""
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
        { id: 14, type: "I Pad", parent: 2, attribute_ids: "1,2,3,5" }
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
        { id: 2, name: "Number of Back Camera", description: "Number or 0" }
      ],
      typemenu: [],
      merchant: {},

      isDiscount: false,
      isVatAndTax: false,
      company: null,
      productList: [],
      filteredProductList: [],
      merchants: [],
      filteredCustomers: [],
      categories: [],
      showCustomerDetails: {
        customer_name: "",
        customer_address: "",
        customer_phone: "",
        customer_email: "",
        postcode: ""
      },
      taxAndVat: [],
      description: "",
      customerLists: [],
      dialogCustomer: false,
      tableSummary: {
        noteOfCustomer: "",
        subTotal: 0,
        taxType: 0,
        discount: 0,
        total: 0,
        amountPaid: 0,
        amountDue: 0
      },
      items: [
        {
          product_id: null,
          description: null,
          unitType: "",
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0
        }
      ],
      customerTemp: {
        id: undefined,
        giveDiscount: false,
        discountBy: "selling_price",
        discountAmount: 0,
        dialogStatus: "add"
      },
      amountsAre: [
        {
          value: "inclusive",
          label: "TAX/VAT Type Inclusive"
        },
        {
          value: "exclusive",
          label: "TAX/VAT Type Exclusive"
        }
      ],
      topForm: {
        selectedCustomer: null,
        selectedMerchant: null,
        date: this.$store.getters.createInvoiceDate,
        invoiceNumber: "",
        purchaseOrder: "",
        amountAre: "",
        is_japancal: false
      },
      rules: {
        amountAre: [
          { required: true, message: "Field is required", trigger: "change" }
        ],
        invoiceNumber: [
          {
            required: true,
            message: "Invoice number is required",
            trigger: "blur"
          }
        ],
        selectedCustomer: [
          { required: true, message: "Customer is required", trigger: "change" }
        ],
        selectedMerchant: [
          { required: true, message: "Merchant is required", trigger: "change" }
        ]
      },
      billing_addresses: [],
      last_billing_address: {}
    };
  },
  watch: {},

  computed: {
    ...mapGetters(["device"])
  },

  created() {
    // this.getTaxSettingCall1st()

    console.log("topForm - created ", this.topForm);

    this.getMerchants_Quotation();
  },
  mounted() {
    console.log("topForm - mounted ", this.topForm);
    console.log("userInfo - mounted ", this.$store.getters.userInfo);
    console.log(
      "update TAX Settings - mounted ",
      this.$store.getters.userInfo.taxsettings
    );

    if (this.editproduct || this.convert) {
      this.topForm = { ...this.product };
      var ida = this.product.date;
      this.topForm.selectedCustomer = this.topForm.customer_id;
      this.topForm.invoice_number = this.topForm.OurReference;
      this.topForm.date_of_issue = ida;
      this.topForm.is_japancal = this.topForm.is_japancal == 1 ? true : false;
      this.items = [];
      for (var k in this.topForm.details) {
        var itm = { ...this.topForm.details[k] };
        itm.unitPrice = itm.unit_price;
        itm.unitValue = itm.sub_total / itm.unit_price;
        itm.discount = itm.discountType;
        itm.discountAmount = itm.discountTypeValue;
        itm.amount = itm.sub_total;
        this.items.push({ ...itm });
      }
      //this.topForm.details=[]
      console.log("edit topform = ", this.topForm, this.items);
    }
    //  var help = this.$store.getters.userInfo.taxsettings
    //  var a ={}
    // for(var k in help ){
    //   this.merchant_tax_setting[help[k].name] = {...help[k]}
    //   a[help[k].name]=help[k].tax_settings_value_id
    // }
    // this.radio = {...a}
    // this.getTaxSetting(false)
    // this.getmyid()

    var taxsettingsTemp = this.$store.getters.userInfo.taxsettings;
    var a = {};
    for (var k in taxsettingsTemp) {
      this.merchant_tax_setting[taxsettingsTemp[k].name] = {
        ...taxsettingsTemp[k]
      };
      a[taxsettingsTemp[k].name] = taxsettingsTemp[k].tax_settings_value_id;
    }
    this.radio = { ...a };
    this.getTaxSetting(false);
    this.getmyid();
  },
  methods: {
    getMerchants_Quotation() {
      var data = { id: this.$store.getters.userInfo.merchant_id };
      console.log("userinfo ===", this.$store.getters.userInfo.merchant_id);
      getMerchantByID(data).then(response => {
        this.company_merchant_info = response.data.data;
        console.log("Merchant Info---->", response.data.data);
        console.log("company_merchant_info", this.company_merchant_info);
        setTimeout(() => {
          this.listLoading = false;
        }, 1.5 * 1000);
      });
    },

    getallproducts(x) {
      this.getProductsLists();
    },
    radiocahnge(taxset_name) {
      this.merchant_tax_setting[taxset_name].tax_settings_value_id = this.radio[
        taxset_name
      ];
    },
    updateMerchantTaxSettings() {
      this.taxSetting.filter(setting => {
        return setting.values.filter(setvalue => {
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
    test_y() {},
    saveTaxSetting() {
      console.log(
        "new changed ==============>>>> ",
        this.merchant_tax_setting,
        this.taxSetting
      );

      /*    
          for (var k in this.taxSetting) {
            for (var ki in this.taxSetting[k].values) {
              if (this.taxSetting[ki].values[ki].id == this.merchant_tax_setting[this.taxSetting[k].name].tax_settings_value_id)
                this.merchant_tax_setting[this.taxSetting[ki].name].value = this.taxSetting[k].values[ki].value
            }
          }
    */
      this.updateMerchantTaxSettings();
      var data = { ...this.merchant_tax_setting };

      //if(setting_changed){
      //return

      console.log("update Data =========> ", data);
      // this.saveConsumptiontaxrate = this.merchant_tax_setting["consumption tax rate"]
      //return
      postJson("merchant/set/taxsetting", data).then(res => {
        if (res.data.status) {
          this.$notify({
            title: this.$t("quotationCreation.saveTaxSettingSuccess"),
            // message: res.data.message,
            message: this.$t("quotationCreation.DataUpdatedSuccessfully"),
            type: "success",
            duration: 2000
          });

          console.log(
            "SET_TAXSETTINGS ==============>>>>  merchant_tax_setting_ data",
            res.data.data
          );
          console.log(
            "SET_TAXSETTINGS ==============>>>> taxSetting",
            this.taxSetting
          );
          // this.taxAndVat = this.taxSetting[1].values
          this.$store.commit("SET_TAXSETTINGS", res.data.data);
          // this.updateData = data
          console.log("store data updateData----->", this.updateData);

          this.calcotaxsetting();

          console.log("data---->", data);
          console.log(
            "update Dataxxx from store new----> ",
            this.$store.getters.userInfo.taxsettings
          );

          // this.saletax= this.$store.getters.userInfo.taxsettings[0].tax_settings_value_id
          // this.consumptionTaxRate= this.$store.getters.userInfo.taxsettings[1].tax_settings_value_id
          // this.ConsumptionTaxRounding= this.$store.getters.userInfo.taxsettings[2].tax_settings_value_id
          // this.TaxWithholding= this.$store.getters.userInfo.taxsettings[3].tax_settings_value_id
        } else {
          this.$notify({
            title: this.$t("quotationCreation.Error"),
            message: this.$t("quotationCreation.SettingUpdateFailed"),
            type: "error",
            duration: 2000
          });
          this.merchant_tax_setting = { ...previous_merchant_tax_setting };
        }
      });
      //}
      this.dialogVisible = false;
    },

    getSelectedTaxSetting(setting_name) {
      var result = {};
      console.log("setting_name--------->", setting_name);
      console.log("taxSetting --------->", this.taxSetting);

      this.taxSetting.filter(setting => {
        if (setting.name == setting_name) {
          setting.values.filter(setvalue => {
            if (setvalue.id == this.radio[setting_name])
              result = { selected: setvalue.value, items: [...setting.values] };
            console.log("Result------>", result);

            return false;
          });
        }
        return false;
      });
      return result;
    },

    calcotaxsetting() {
      // var a_vattax = {}
      // for (var k in this.taxSetting) {
      //   if (this.taxSetting[k].name == this.tax_percent_setting_name) {
      //     for (var k1 in this.taxSetting[k].values) {
      //       if (this.taxSetting[k].values[k1].id == this.radio[this.tax_percent_setting_name])
      //         a_vattax = { selected: this.taxSetting[k].values[k1].value, items: [...this.taxSetting[k].values] }
      //     }
      //     break
      //   }
      // }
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
      console.log("Tax setting ---------->", this.vattax);
      console.log("Tax setting ---------->", this.saleTax_Setting);
      console.log("Tax setting ---------->", this.TaxWithholding_Setting);
      console.log(
        "Tax setting ---------->",
        this.ConsumptionTaxRounding_Setting
      );
    },

    getTaxSetting(call = true) {
      console.log(
        "TaxWithholding_setting_name----------",
        this.merchant_tax_setting
      );

      this.previous_merchant_tax_setting = { ...this.merchant_tax_setting };

      getPage("get/taxsettings", { token: getToken() }).then(response => {
        if (call) this.dialogVisible = true;
        this.taxSetting = response.data.data;

        console.log("get/taxsettings----------", response.data.data);
        this.previous_tax_settings = {
          saletax: this.saletax,
          consumptionTaxRate: this.consumptionTaxRate,
          ConsumptionTaxRounding: this.ConsumptionTaxRounding,
          TaxWithholding: this.TaxWithholding
        };
        this.calcotaxsetting();
      });
    },

    getTaxSettingCall1st() {
      this.previous_merchant_tax_setting = { ...this.merchant_tax_setting };
      getPage("get/taxsettings", { token: getToken() }).then(response => {
        this.taxSetting = response.data.data;
        this.previous_tax_settings = {
          saletax: this.saletax,
          consumptionTaxRate: this.consumptionTaxRate,
          ConsumptionTaxRounding: this.ConsumptionTaxRounding,
          TaxWithholding: this.TaxWithholding
        };
        this.calcotaxsetting();
        // this.calcotaxsetting_saleTax()
        // this.calcotaxsetting_TaxWithholding()
      });
    },

    date_of_issue_changed(ev) {
      console.log("date_of_issue_changed", this.topForm.date_of_issue, ev);
    },
    updateParent(selectedItems) {
      console.log(selectedItems);
      this.is_product_Selected = false;
      for (var item in selectedItems) {
        console.log(item);
        if (selectedItems[item].product_id != null) {
          this.is_product_Selected = true;
          console.log("Add");
        }
      }
    },
    inputstatus3_is_ok() {
      return this.is_product_Selected;
    },
    inputstatus1_is_ok() {
      if (
        this.topForm.selectedCustomer &&
        this.topForm.selectedCustomer > 0 &&
        this.topForm.invoice_number &&
        this.topForm.invoice_number.length > 0 &&
        this.topForm.date_of_issue &&
        this.topForm.payment_deadline_date &&
        this.topForm.subject &&
        this.topForm.subject.length > 0
      )
        return true;
      else return false;
    },

    inputstatus2_is_ok() {
      if (true) return true;
      else return false;
    },

    inputstatus4_is_ok() {
      if (this.topForm.remarks && this.topForm.remarks.length > 0) return true;
      else return false;
    },

    handleBack(val = false) {
      this.$emit("handleDialogClose", val);
    },
    getbillingaddress() {
      postJson("merchant/get/addresses", { token: getToken() }).then(
        response => {
          this.billing_addresses = response.data.data.adressess;
          if (this.billing_addresses[0])
            this.last_billing_address = this.billing_addresses[0];
          else this.last_billing_address = {};
        }
      );
    },
    getpointtomoney() {
      postJson("shopowner/get/point/to/money", { token: getToken() }).then(
        response => {
          var v = response.data.conversion;
          if (v != null) {
            this.pointToMoney = { ...v };
          }
          if (this.pointToMoney.multiplier > 0)
            this.redeem_multiplier = this.pointToMoney.multiplier;
          else this.redeem_multiplier = 0;
          console.log("redeem", v, this.redeem_multiplier, this.pointToMoney);
        }
      );
    },
    setcustomerid(cid) {
      console.log("setcustomerid");
      this.topForm.selectedCustomer = cid;
      //this.fillCustomerInformation()

      this.dialogCustomer = false;
      console.log(this.topForm.selectedCustomer);
    },
    getmyid() {
      getShopOwner(this.userinfo).then(response => {
        this.topForm.selectedMerchant = response.data.data.id;
        this.merchant = response.data.data;
        console.log(
          "sected 1 merchant",
          this.merchant,
          this.topForm.selectedMerchant
        );
        this.getbillingaddress();
        this.getpointtomoney();
        this.getCustomerLists();
        this.getInvoiceConfigList();
        this.generateData();
        this.getProductsLists();
        // this.getCompany()
        this.getTaxCode();
        //this.getMerchants()
        this.getProductCategories();

        // console.log(response.data)
      });
      //this.topForm.selectedMerchant
    },

    getInvoiceConfigList() {
      this.listLoading = true;
      getSalesInvoiceConfig().then(response => {
        // console.log('sales config list', response.data.data)
        this.salesConfigList = response.data.data;
        const discountObject = this.salesConfigList.find(
          element => element.item_name_value === "discount"
        );
        // console.log('Discountllllllcrete',discountObject)
        if (discountObject.default_value !== "0") {
          this.isDiscount = true;
          // console.log('inside loop',this.isDiscount)
        }
        const vatAndTaxObject = this.salesConfigList.find(
          element => element.item_name_value === "vatAndTax"
        );
        // console.log('Vat and Tax sfsdf',vatAndTaxObject)
        if (vatAndTaxObject.is_active === 1) {
          this.isVatAndTax = true;
        }
        for (let j = 0; j < this.salesConfigList.length; j++) {
          // console.log('ddsdffffffffff')
          // console.log(this.salesConfigList[j]);
          if (this.salesConfigList[j].item_name_value === "amount") {
            this.topForm.amountAre = this.salesConfigList[j].default_value;
          }
        }
        this.listLoading = false;
      });
    },
    getTaxCode() {
      banking.GetTaxCode().then(response => {
        if (response.status === 200) {
          if (response.data.code === 200) {
            this.taxAndVat = response.data.data["tax-code"].map(o => {
              let obj = {};
              obj.label = o.Code;
              obj.value = o.Amount;
              return obj;
            });
          }
        }
      });
    },
    reseTshowCustomerDetails() {
      this.showCustomerDetails.customer_name = "";
      this.showCustomerDetails.customer_email = "";
      this.showCustomerDetails.customer_phone = "";
      this.showCustomerDetails.customer_address = "";
      this.showCustomerDetails.postcode = "";
    },
    selectedAmountAre(data) {
      // console.log('amount are ', data)
      this.topForm.amountAre = data;
      // console.log('dddddd', this.topForm.amountAre)
    },
    handleDialog(option) {
      this.dialogCustomer = option;
    },
    generateData() {
      this.topForm.invoiceNumber = "IV-" + new Date().getTime();
    },
    addedProduct() {
      this.getProductsLists();
    },
    addedCustomer(customer) {
      this.customerLists.push(customer);
      this.topForm.selectedCustomer = customer.id;
      this.dialogCustomer = false;
      this.inputstatus1_is_ok();
    },
    getProductsLists() {
      getProducts().then(response => {
        this.productList = response.data.data.product;
        this.fillMerchantInformation();
      });
    },
    getMerchants() {
      this.loading = true;
      getAllMerchant().then(response => {
        this.merchants = response.data.data;
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000);
      });
    },
    getProductCategories() {
      this.listLoading = true;
      getProductCategoriesForDialog().then(response => {
        console.log("product category;;;;;;=>", response.data.data);
        this.categories = response.data.data;
        setTimeout(() => {
          this.listLoading = false;
        }, 1.5 * 1000);
      });
    },
    getCompany() {
      this.loading = false;
      getCompany().then(response => {
        this.company = response.data.data;
        // console.log('sdfsdfsdfsdfd')
        // console.log(this.company)
        setTimeout(() => {
          this.listLoading = false;
        }, 1.5 * 1000);
      });
    },
    fillCustomerInformation(row) {
      //console.log('sdfsadfsadfsdfas')
      //console.log('fillCustomerInformation', row)
      console.log("selectedCustomer", this.topForm.selectedCustomer);
      // this.topForm.selectedCustomerReward = 0
      // if (this.topForm.selectedCustomer !== null) {
      //   const result = this.customerLists.find(({ id }) => id === this.topForm.selectedCustomer)
      //   for (var k in result.reward) {
      //     this.topForm.selectedCustomerReward = this.topForm.selectedCustomerReward + result.reward[k].reward
      //   }
      //   this.topForm.rewardApply = false
      //   console.log('fillCustomerInformation(row).2', this.topForm, result)
      //    if (result.name === 'undefined' || result.name === 'null') {
      //     this.showCustomerDetails.customer_email = ''
      //   } else {
      //      this.showCustomerDetails.customer_name = result.name
      //   }
      //   this.showCustomerDetails.customer_address = result.present_address + ' \n ' + result.address
      //   this.showCustomerDetails.customer_phone = "( " + result.contact_person + " )" + result.phone
      //   if (result.email === 'undefined' || result.email === 'null') {
      //     this.showCustomerDetails.customer_email = ''
      //   }
      //   this.showCustomerDetails.customer_email = result.email
      //   this.showCustomerDetails.postcode = result.post_code
      // } else {
      //   return false
      // }
    },
    fillMerchantInformation() {
      // console.log('selected merchant',row)

      if (this.topForm.selectedMerchant !== null) {
        //const result = this.merchants.find(({ id }) => id === this.topForm.selectedMerchant)
        //this.merchant = result
        //this.merchant = this.topForm.selectedMerchant
        //this.topForm.selectedMerchant = this.topForm.selectedMerchant.id
        console.log("selected merchant", this.merchant);
        //this.topForm.selectedCustomer = null
        //this.reseTshowCustomerDetails()
        // this.showCustomerDetails = null

        const filterProduct = this.productList.filter(
          element => element.merchant_id === this.topForm.selectedMerchant
        );
        this.filteredProductList = filterProduct;
        console.log(
          "filterCustomer x",
          this.filteredCustomers,
          this.filteredProductList
        );
      } else {
        return false;
      }
    },
    resetTopForm() {
      this.topForm = {
        selectedCustomer: this.topForm.selectedCustomer,
        date: this.$store.getters.createInvoiceDate,
        invoiceNumber: "IV-" + new Date().getTime(),
        purchaseOrder: "",
        amountAre: this.topForm.amountAre
      };
    },
    resetProductTemp() {
      this.items = [
        {
          product_id: null,
          description: null,
          unitType: "",
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0
        },
        {
          product_id: null,
          description: null,
          unitType: "",
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0
        },
        {
          product_id: null,
          description: null,
          unitType: "",
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0
        },
        {
          product_id: null,
          description: null,
          unitType: "",
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0
        }
      ];
    },
    resetTableSummary() {
      this.tableSummary = {
        noteOfCustomer: "",
        subTotal: 0,
        taxType: 0,
        discount: 0,
        total: 0,
        amountPaid: 0,
        amountDue: 0
      };
    },
    resetCustomerInfoTemp() {
      this.showCustomerDetails = {
        customer_name: "",
        customer_address: "",
        customer_phone: "",
        customer_email: ""
      };
    },
    createData() {
      this.$refs["topForm"].validate(valid => {
        if (valid) {
          const filteredItems = [...this.items].filter(
            o => o.product_id !== null
          );
          const mapItemsWithProductDetails = filteredItems.map(obj => ({
            ...obj,
            product: this.productList.find(
              element => element.id === obj.product_id
            ),
            vatAndTax: null
          }));
          var branch_id = 0;
          if (this.merchant.branch) {
            branch_id = this.merchant.branch.id;
          }
          var bill_address = {};
          for (var k in this.last_billing_address) {
            if (
              k != "id" &&
              k != "logo_url" &&
              k != "created_at" &&
              k != "updated_at" &&
              k != "impression_urls"
            )
              bill_address[k] = this.last_billing_address[k];
          }
          bill_address.merchant_id = this.topForm.selectedMerchant;
          const data = {
            type: "quotation", // quotation, delivery_slip. invoice
            status: "draft", //[by default], billed, paid, sent, mistek, Order received
            customer_id: this.topForm.selectedCustomer,
            merchant_id: this.topForm.selectedMerchant,
            branch_id: branch_id,
            purchase_number: this.topForm.purchaseOrder,
            invoice_number: this.topForm.invoice_number,
            date_of_issue: this.topForm.date_of_issue,
            amount_are: this.topForm.amountAre,
            customer_note: this.tableSummary.noteOfCustomer,
            sub_total: this.tableSummary.subTotal,
            tax_type_total: this.tableSummary.taxType,

            sales_tax: this.saleTax_Setting.selected,
            tax_value: this.vattax.selected,
            tax_withholding: this.TaxWithholding_Setting.selected,

            discount_total: this.tableSummary.discount,
            total: this.tableSummary.total,
            amount_paid: this.tableSummary.amountPaid,
            amount_due: this.tableSummary.amountDue,
            status: "Draft",
            salse_medium: "pos",
            list: mapItemsWithProductDetails,
            payment_deadline_date: this.topForm.payment_deadline_date,
            subject: this.topForm.subject,
            remarks: this.topForm.remarks,
            payee: this.topForm.payee,
            bill_address: bill_address,
            is_japancal: this.topForm.is_japancal
          };
          if (this.tableSummary.code_amount) {
            data.gift_code = this.tableSummary.code;
            data.gift_code_id = this.tableSummary.code_id;
            data.gift_amount = this.tableSummary.code_amount;
          }
          if (this.tableSummary.rewardamount) {
            data.reward = 0 - this.topForm.selectedCustomerReward;
            data.rewardamount = this.tableSummary.rewardamount;
          }
          /*
          const firstDayOfMonth = moment().startOf('month').format('YYYY-MM-DD')
          if (this.topForm.date < firstDayOfMonth) {
            console.log('Invalid date')
            this.$notify({
              title: 'Error',
              message: 'Date must select within month or future',
              type: 'error',
              duration: 2000
            })
          } else*/ if (
            this.editproduct
          ) {
            // this.$notify({
            //       title: 'Under Constraction',
            //       message: 'Edit Update to database yet not finished',
            //       type: 'success',
            //       duration: 2000
            //     })
            //return
            updateInvoiceOrder(this.topForm.id, data).then(response => {
              if (response.data.status === 200) {
                //console.log(response)
                //return
                this.getmyid();
                // console.log('sssssssssssssssss')
                this.resetTopForm();
                this.resetProductTemp();
                this.resetTableSummary();
                this.getInvoiceConfigList();
                this.resetFile();
                this.topForm.selectedCustomer = null;
                this.topForm.rewardApply = false;
                this.resetCustomerInfoTemp();
                // this.$router.push({ path: 'all-invoices' })
                // this.$router.push({ path: this.redirect || '/sales/sales-list/view/' + response.data.data.sale.id })
                this.$notify({
                  title: this.$t("quotationCreation.Updated"),
                  message: this.$t(
                    "quotationCreation.InvoiceUpdatedSuccessfully"
                  ),
                  type: "success",
                  duration: 2000
                });
                this.handleBack(response.data.salse.id);
              }
            });
          } else {
            // date is future
            console.log("payLoadlllll=>", data);
            createInvoiceOrder(data).then(response => {
              if (response.status === 200) {
                this.getmyid();
                // console.log('sssssssssssssssss')
                this.resetTopForm();
                this.resetProductTemp();
                this.resetTableSummary();
                this.getInvoiceConfigList();
                this.resetFile();
                this.topForm.selectedCustomer = null;
                this.topForm.rewardApply = false;
                this.resetCustomerInfoTemp();
                // this.$router.push({ path: 'all-invoices' })
                // this.$router.push({ path: this.redirect || '/sales/sales-list/view/' + response.data.data.sale.id })
                this.$notify({
                  title: this.$t("quotationCreation.Saved"),
                  message: this.$t(
                    "quotationCreation.InvoiceCreatedSuccessfully"
                  ),
                  type: "success",
                  duration: 2000
                });
                this.handleBack(response.data.data.sale.id);
              }
            });
          }
        }
      });
    },
    resetFile() {
      this.files = {
        file: null
      };
    },
    getCustomerLists() {
      //this.loadding = true
      getCustomers(0, null, this.topForm.selectedMerchant).then(response => {
        this.customerLists = response.data.data.customer;
        //console.log('response.data.data.customer=>', response.data.data.customer)
        //const filterCustomer = this.customerLists.filter(element => element.merchant_id === this.topForm.selectedMerchant)
        //this.filteredCustomers = { ...this.customerLists }//filterCustomer
        // console.log("This is Customers section",this.filteredCustomers)
        //this.fillCustomerInformation()
        //this.loadding = true
        // setTimeout(() => {
        //     this.loadding = false
        //   }, 100)
      });
      // setTimeout(() => {
      //     this.loadding = false
      //   }, 5 * 1000)
    },
    remoteMethod(query) {
      this.loading = true;
      getCustomers(null, null, this.topForm.selectedMerchant).then(response => {
        this.customerLists = response.data.data.customer;

        this.options = this.customerLists;
        this.loading = false;
      });
    },
    getCustomerLists2() {
      console.log("called getcustomerlist2");
      //this.loadding = true
      //this.filteredCustomers=[]
      getCustomers(null, null, this.topForm.selectedMerchant).then(response => {
        this.customerLists = response.data.data.customer;
        this.filteredCustomers = [...this.customerLists];
        console.log(
          "response.data.data.customer=>",
          response.data.data.customer
        );
        //const filterCustomer = this.customerLists.filter(element => element.merchant_id === this.topForm.selectedMerchant)
        //this.filteredCustomers = {...this.customerLists}//filterCustomer
        //this.fillCustomerInformation()
        //this.loadding = true
        // setTimeout(() => {
        //     this.loadding = false
        //   }, 100)
      });
      // setTimeout(() => {
      //     this.loadding = false
      //   }, 5 * 1000)
    },
    resetTemp() {
      this.customerTemp = {
        id: undefined,
        giveDiscount: false,
        discountBy: "selling_price",
        discountAmount: 0,
        dialogStatus: "add"
      };
    },
    handleCreateCustomer() {
      console.log("Creating");
      // console.log('ssssssssss', this.dialogCustomer)
      this.resetTemp();
      this.customerTemp.dialogStatus = "add";
      this.addNewCustomer = true;
      // this.customerTemp = Object.assign({}, row)
      this.mobilesearched = false;
      this.dialogCustomer = true;
    }
  }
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

.button.button--color-main.button--disabled {
  /* background-color: #00b12c; */
  /* background-color: #00b12c; */

  box-shadow: none;
  color: #fff;
  pointer-events: none;
}

.button.button--blocked-true {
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

.status-item__inner {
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

.info-box {
  display: inline-flex;
  align-items: center;
  padding: 0 16px;
  border-radius: 4px;
  background-color: #f9f9f9;
  color: #000;
  margin-left: 12px;
  padding: 12px 0;
}

.info-box--mb {
  margin-bottom: 16px;
}

.info-box {
  display: inline-flex;
  align-items: center;
  padding: 0 16px;
  border-radius: 4px;
  background-color: #f9f9f9;
  color: #000;
}

.info-box__icon {
  color: #686868;
}

.info-box__message {
  margin-left: 12px;
  padding: 12px 0;
  font-size: 14px;
  white-space: pre-wrap;
}

.info-box .info-box__icon,
.info-box .info-box__message {
  display: flex;
  align-items: center;
}

.st0 {
  fill: #01a601;
}

.email-atta-back {
  background-color: #285ac8;
}

.email-atta-back:hover {
  background-color: #606368;
}

.status-item__icon--color-done {
  color: #00b12c;
}

/* .dailogViewSize{
 width:100%
} */

/* @element ".dailogViewSize" and ( max-width: 480px ) {
	.dailogViewSize{
 width:100%;
}
} */
</style>
