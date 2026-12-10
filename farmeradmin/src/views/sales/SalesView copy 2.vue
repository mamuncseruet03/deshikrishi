<template>
  <div class="app-container">
    <el-row>
      <el-col :span="24">
        <el-button
          v-waves
          icon="el-icon-tickets"
          style="
            background-color: #00b12c;
            color: white;
            float: right;
            margin-bottom: 10px;
          "
          @click="print"
          >{{ $t("invoicePdf.Print") }}</el-button
        >
        <el-button
          v-waves
          icon="el-icon-caret-left"
          style="
            background-color: #00b12c;
            color: white;
            float: left;
            margin-bottom: 10px;
          "
          @click="$router.back()"
          >{{ $t("invoicePdf.Back") }}</el-button
        >
      </el-col>
    </el-row>
    <!-- <div id="printMe" class="container" style=" width: 720px;"> -->

    <!-- <div v-if="device!=='mobile'" id="printMe" class="container" style=" width: 720px;">
      <div class="card">
        <div class="card-body" style="padding-bottom: 0px;">
          <div class="row" style="font-size: 14px">
          <div class="col-sm-4" style="padding-right: 135px">
            
          </div>
          <div class="col-sm-4" style=" margin-left: 220px; text-align: right;">
             <span>{{ list.merchant.email }}</span> <br>
              <span>{{ list.merchant.mobile }}</span><br>
          </div>

          


          </div>
        </div>
        <div class="card-body" style="padding: 0px;border-bottom-width: 1px;margin-left: 20px;margin-right: 20px;"><h2 style="text-align: center">{{ $t('invoicePdf.Invoice') }}</h2></div>
        

        <div class="card-body">
          <div class="row" style="font-size: 14px">
            <div class="col-sm-7" style="">
              
              <strong>{{ $t('invoicePdf.BillTo') }}</strong><br>
               
              <span>{{ list.customer.name }}</span><br>
              <span>{{ list.customer.phone }}</span><br>
              <span>{{ list.customer.contact_person }}</span><br>
              <span>{{ list.customer.address }}</span><br>
              <br>
            </div>
            
            <div id="invoiceViewTopRightTable" class="col-sm-5">
             
              <table class="table table-bordered">
                <tbody>
                  <tr>
                    <td style="padding-left: 10px">{{ $t('invoicePdf.InvoiceNumber') }}</td>
                    <td style="padding-left: 8px">{{ list.OurReference }}</td>
                  </tr>
                  <tr>
                    <td style="padding-left: 10px"> {{ $t('invoicePdf.InvoiceDate') }}</td>
                    <td style="padding-left: 8px">{{ list.date }}</td>
                  </tr>
                 
                  <tr>
                    <td style="padding-left: 10px">{{ $t('invoicePdf.InvoiceStatus') }}</td>
                    <td style="padding-left: 8px">{{ list.status }}</td>
                  </tr>
                  
                </tbody>
              </table>
            </div>
          </div>
          <div class="table-responsive-sm">
            <table class="table table-bordered">
              <thead style="font-size: 14px;padding: 1px;text-align: center; background-color: #757575; color: white;">
                <tr>
                  <th class="center">{{ $t('invoicePdf.SL') }}</th>
                  <th>{{ $t('invoicePdf.Description') }}</th>

                  <th class="right">{{ $t('invoicePdf.Qty') }}</th>
                  <th class="center">{{ $t('invoicePdf.Rate') }}</th>

                  <th class="center">{{ $t('invoicePdf.Disc') }}</th>

                  <th class="center">{{ $t('invoicePdf.VAT') }}</th>

                  <th class="right">{{ $t('invoicePdf.Amnt') }}</th>
                </tr>
              </thead>
              <tbody style="font-size: 13px;padding: 1px">
                <tr v-for="(detail, index) in list.details" :key="detail.id">
                  <td class="center">{{ ++index }}</td>
                  <td class="left strong">
                    <span>{{ detail.product.name}}</span><br>
                    


                  </td>

                  <td class="center" style="text-align: center">{{ detail.qty }}</td>
                  <td class="right" style="text-align: right">{{ detail.unit_price }}</td>
                  

                  <td class="center" style="text-align: center">{{ detail.discountType !== null ? (detail.discountType*detail.unit_price)/100:'0'}}</td>
                  <td class="center" style="text-align: center">{{ detail.taxType !==null ? (detail.taxType*detail.unit_price)/100:'0' }}</td>

                  <td class="right" style="text-align: right">{{ detail.sub_total |formatNumber }}</td>
                </tr>
              </tbody>



            </table>
          </div>
          <div class="row">
            <div class="col-lg-4 col-sm-5 ml-auto">
              <table class="table">
                <tbody style="font-size: 14px">
                  <tr>
                    <td class="left">
                      <span style="font-weight: 600">{{ $t('invoicePdf.Subtotal') }}</span>
                    </td>
                    <td class="right" style="text-align: right;font-weight: 600">{{ list.sub_total | formatNumber }}</td>
                    
                  </tr>
                  <tr>
                    <td class="left">
                      <span>{{ $t('invoicePdf.TotalDiscount') }}</span>
                    </td>
                    <td class="right" style="text-align: right">-{{ list.discount_type_total | formatNumber }}</td>
                  </tr>
                  <tr v-if="list.gift_id && list.gift_id > 0 ">
                    <td class="left">
                      <span>Gift Amount</span>
                    </td>
                    <td class="right" style="text-align: right">{{ list.gift_amount | formatNumber }}</td>
                  </tr>
                  <tr>
                    <td class="left">

                      <span>{{ $t('invoicePdf.TotalTAXVAT') }}</span>
                    </td>
                    <td class="right" style="text-align: right">+{{ list.tax_type_total | formatNumber }}</td>
                  </tr>
                 
                  <tr>
                    <td class="left">
                      <span style="font-weight: 600">{{ $t('invoicePdf.Total') }}</span>
                    </td>
                    <td class="right" style="text-align: right;font-weight: 600">
                      <span>{{ list.grand_total  | formatNumber }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="row" style="padding-left: 65px;">
            <span><strong>{{ $t('invoicePdf.TotalInWord') }} :</strong> {{ list.grand_total  | toWords }} ({{ $t('invoicePdf.Only') }})</span>
          </div>
          <div class="row mb-3" style="margin-top: 60px;">
            
            <div class="col-sm-4">
              <div class="right">
                <div style="border-top: 1px solid #000;width: fit-content;">{{ $t('invoicePdf.ReceiverSignature') }}</div>
              </div>
            </div>
            <div class="col-sm-4">
              <div class="">

              </div>
            </div>
            <div class="col-sm-4">
              <div class="right float-right">
               
                <div style="border-top: 1px solid #000;width: fit-content;">
                  <p class="mt-2" style=" font-size: medium;">
                    
                    {{list.merchant.name}},
                    {{list.merchant.shop_address}}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div> -->

    <div
      v-if="device !== 'mobile'"
      id="printMe"
      class="container"
      style="width: 720px"
    >
      <div class="card">
        <!-- <div>
          {{ list.tax_withholding }}<br/>
          {{ list.tax_value }}<br/>
          {{ list.sales_tax }}
        </div> -->
        <div class="card-body" style="padding-bottom: 0; margin-bottom: 0">
          <div
            class="row"
            style="font-size: 14px; padding-bottom: 0; margin-bottom: 0"
          >
            <div
              class="col-sm-4"
              style="padding-right: 135px; margin-left: 0; padding-bottom: 0"
            >
              <img
                :src="list.merchant.shop_logo"
                alt="thumbnail"
                height="150"
                width="150"
              /><br />
              <!-- <img :src="list.merchant.shop_logo" alt="company logo" height="50px" max-width="80%"><br> -->
            </div>
            <div
              class="col-sm-8"
              style="text-align: right; float: right; padding-bottom: 0"
            >
              <h2 style="text-transform: uppercase">
                {{ $t("invoicePdf.Invoice") }}
              </h2>
              <!-- <span>{{ list.merchant.shop_logo }}</span><br/> -->
              <span>{{ list.merchant.name }}</span
              ><br />
              <span>{{ list.merchant.email }}</span
              ><br />
              <span>{{ list.merchant.mobile }}</span
              ><br />
              <span style="padding-bottom: 0">{{ list.merchant.address }}</span>
            </div>

            <!-- <div class="col-sm-4" style="padding-right: 135px">
            <p>
              <span>{{ list.merchant.shop_address }}</span><br>
              <span>{{ list.merchant.address }}</span>
            </p>
          </div> -->
          </div>
          <hr style="border-width: 3px; padding-top: 0; margin-top: 0" />
        </div>
        <!-- <div class="card-body" style="padding: 0px;border-bottom-width: 1px;margin-left: 20px;margin-right: 20px;"><h2 style="text-align: center">{{ $t('invoicePdf.Invoice') }}</h2></div> -->
        <!-- <div class="card-body" style="padding: 0px;border-bottom-width: 1px;margin-left: 20px;margin-right: 20px;"><h2 style="text-align: center">Invoice</h2></div> -->

        <div class="card-body" style="padding-top: 0">
          <div class="row" style="font-size: 14px">
            <div class="col-sm-7" style="">
              <!-- <img :src="list.merchant.shop_logo" alt="thumbnail" height="50" width="50"><br/> -->

              <strong>{{ $t("invoicePdf.BillTo") }}</strong
              ><br />
              <!--              {{ list }}-->
              <span>{{ list.customer.name }}</span
              ><br />
              <span>{{ list.customer.phone }}</span
              ><br />
              <span>{{ list.customer.contact_person }}</span
              ><br />
              <span>{{ list.customer.address }}</span
              ><br />
              <br />
            </div>
            <!-- <div class="col-sm-4" style="padding-right: 135px">
                <div v-for="list in company">
                  <img :src="list.company_logo" alt="company logo" height="auto" width="150px"><br>
                  <span><strong>{{ list.company_name }}</strong></span><br>
                  <span>{{ list.company_email }}</span><br>
                  <span>{{ list.company_phone }}</span><br>
                  <span>{{ list.company_address }}</span><br><br>
                </div>
                <img :src="list.merchant.shop_logo" alt="company logo" height="auto" width="150px"><br>
                <span><strong>{{ list.merchant.shop_name }}</strong></span><br>
                <span>{{ list.merchant.email }}</span><br>
                <span>{{ list.merchant.mobile }}</span><br>
                <span>{{ list.merchant.address }}</span><br><br>
            </div> -->
            <div id="invoiceViewTopRightTable" class="col-sm-5">
              <!-- <h2 style="text-align: right">Invoice</h2> -->
              <table class="table table-bordered">
                <tbody>
                  <tr>
                    <td style="padding-left: 10px">
                      {{ $t("invoicePdf.InvoiceNumber") }}
                    </td>
                    <td style="padding-left: 8px">{{ list.OurReference }}</td>
                  </tr>
                  <tr>
                    <td style="padding-left: 10px">
                      {{ $t("invoicePdf.InvoiceDate") }}
                    </td>
                    <td style="padding-left: 8px">{{ list.date }}</td>
                  </tr>
                  <!-- <tr>
                    <td style="padding-left: 10px">Invoice Amount Type</td>
                    <td style="padding-left: 8px">{{ list.amount_are }}</td>
                  </tr> -->
                  <tr>
                    <td style="padding-left: 10px">
                      {{ $t("invoicePdf.InvoiceStatus") }}
                    </td>
                    <td style="padding-left: 8px">{{ list.status }}</td>
                  </tr>
                  <!-- <tr>
                    <td style="padding-left: 10px">Due Amount</td>
                    <td style="padding-left: 8px">{{ list.due_amount }}</td>
                  </tr> -->
                </tbody>
              </table>
            </div>
          </div>
          <div class="table-responsive-sm">
            <table class="table table-bordered">
              <thead
                style="
                  font-size: 14px;
                  padding: 1px;
                  text-align: center;
                  background-color: #757575;
                  color: white;
                "
              >
                <tr>
                  <th class="center">{{ $t("invoicePdf.SL") }}</th>
                  <th>{{ $t("invoicePdf.Description") }}</th>
                  <!--                  <th>Description</th>-->
                  <th class="right">{{ $t("invoicePdf.Qty") }}</th>
                  <th class="center">{{ $t("invoicePdf.Rate") }}</th>
                  <!--                  <th v-if="list.due_amount > 0" class="center">Return Quantity</th>-->
                  <th class="center">{{ $t("invoicePdf.Disc") }}</th>
                  <!--                  <th class="center">Amount</th>-->
                  <th class="center">{{ $t("invoicePdf.VAT") }}</th>
                  <!--                  <th class="center">Amount</th>-->
                  <th class="right">{{ $t("invoicePdf.Amnt") }}</th>
                </tr>
              </thead>
              <tbody style="font-size: 13px; padding: 1px">
                <tr v-for="(detail, index) in list.details" :key="detail.id">
                  <td class="center">{{ ++index }}</td>
                  <td class="left strong">
                    <span>{{ detail.product.name }}</span
                    ><br />
                    <!-- <span>{{ showattributes(detail.barcode)}}</span> -->
                    <!-- <VueBarcode id="bcrpr" :value="detail.barcode.barcode" marginTop="1" marginBottom="1" fontSize="11" height="10" width="1">
                    Show this if the rendering fails.
                  </VueBarcode> -->

                    <!-- <span>{{ showattributes(detail.barcode)}}</span> -->
                    <!-- <VueBarcode id="bcrpr" :value="detail.barcode.barcode" marginTop="1" marginBottom="1" fontSize="11" height="10" width="1">
                    Show this if the rendering fails.
                  </VueBarcode> -->
                  </td>
                  <!--                  <td class="left">{{ detail.product.description }}</td>-->
                  <td class="center" style="text-align: center">
                    {{ detail.qty }}
                  </td>
                  <td class="right" style="text-align: right">
                    {{ detail.unit_price }}
                  </td>

                  <!--                  <td v-if="list.due_amount > 0" class="center" style="text-align: center">{{ detail.return_qty }}</td>-->
                  <td class="center" style="text-align: center">
                    {{
                      detail.discountType !== null
                        ? (detail.discountType * detail.unit_price) / 100
                        : "0"
                    }}
                  </td>
                  <td class="center" style="text-align: center">
                    {{
                      detail.taxType !== null
                        ? (detail.taxType * detail.unit_price) / 100
                        : "0"
                    }}
                  </td>
                  <!--                  <td class="center" style="text-align: right">{{ detail.taxTypeValue | formatNumber }}</td>-->

                  <!--                  <td class="center" style="text-align: right">{{ detail.discountTypeValue | formatNumber }}</td>-->
                  <!--<td class="center">{{ singleDiscount(detail.qty, detail.unit_price, list.discount_type, list.discount_amount, list.cart_total) }}</td>-->
                  <td class="right" style="text-align: right">
                    {{ detail.sub_total | formatNumber }}
                  </td>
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
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Subtotal")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      {{ list.sub_total | formatNumber }}
                    </td>
                    <!-- cart_total -->
                  </tr>
                  <tr>
                    <td class="left">
                      <span>{{ $t("invoicePdf.TotalDiscount") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      -{{ list.discount_type_total | formatNumber }}
                    </td>
                  </tr>
                  <tr v-if="list.gift_id && list.gift_id > 0">
                    <td class="left">
                      <span>Gift Amount</span>
                    </td>
                    <td class="right" style="text-align: right">
                      {{ list.gift_amount | formatNumber }}
                    </td>
                  </tr>

                  <tr v-if="list.sales_tax == 'Display without tax'">
                    <td class="left">
                      <span>{{ $t("invoicePdf.TotalTAXVAT") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      +{{ list.tax_type_total | formatNumber }}
                    </td>
                  </tr>

                  <tr v-if="list.sales_tax == 'Display including tax'">
                    <td class="left">
                      <span>{{ $t("invoicePdf.TotalTAXVAT") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      +{{ list.tax_type_total | formatNumber }}
                    </td>
                  </tr>

                  <tr v-if="list.sales_tax == 'Including tax[tax exempt]'">
                    <td class="left">
                      <span>{{ $t("invoicePdf.TotalTAXVAT") }}</span>
                    </td>
                    <td class="right" style="text-align: right">+ 0.00</td>
                  </tr>

                  <!-- Display without tax -->
                  <tr
                    v-if="
                      list.sales_tax == 'Display without tax' &&
                      list.tax_withholding == null
                    "
                  ></tr>
                  <tr
                    v-if="
                      list.sales_tax == 'Display without tax' &&
                      list.tax_withholding == 'Yes (10.21% reconstruction tax)'
                    "
                  >
                    <td class="left">
                      <span>{{ $t("invoicePdf.Withholding_Tax") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      -{{ ((list.sub_total * 10.21) / 100) | formatNumber }}
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Display without tax' &&
                      list.tax_withholding == 'Yes (10%)'
                    "
                  >
                    <td class="left">
                      <span>{{ $t("invoicePdf.Withholding_Tax") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      -{{ ((list.sub_total * 10) / 100) | formatNumber }}
                    </td>
                  </tr>

                  <!-- Display including tax -->
                  <tr
                    v-if="
                      list.sales_tax == 'Display including tax' &&
                      list.tax_withholding == null
                    "
                  ></tr>
                  <tr
                    v-if="
                      list.sales_tax == 'Display including tax' &&
                      list.tax_withholding == 'Yes (10.21% reconstruction tax)'
                    "
                  >
                    <td class="left">
                      <span>{{ $t("invoicePdf.Withholding_Tax") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      -{{ ((list.sub_total * 10.21) / 100) | formatNumber }}
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Display including tax' &&
                      list.tax_withholding == 'Yes (10%)'
                    "
                  >
                    <td class="left">
                      <span>{{ $t("invoicePdf.Withholding_Tax") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      -{{ ((list.sub_total * 10) / 100) | formatNumber }}
                    </td>
                  </tr>

                  <!-- Including tax[tax exempt] -->
                  <tr
                    v-if="
                      list.sales_tax == 'Including tax[tax exempt]' &&
                      list.tax_withholding == null
                    "
                  ></tr>
                  <tr
                    v-if="
                      list.sales_tax == 'Including tax[tax exempt]' &&
                      list.tax_withholding == 'Yes (10.21% reconstruction tax)'
                    "
                  >
                    <td class="left">
                      <span>{{ $t("invoicePdf.Withholding_Tax") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      -{{ ((list.sub_total * 10.21) / 100) | formatNumber }}
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Including tax[tax exempt]' &&
                      list.tax_withholding == 'Yes (10%)'
                    "
                  >
                    <td class="left">
                      <span>{{ $t("invoicePdf.Withholding_Tax") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      -{{ ((list.sub_total * 10) / 100) | formatNumber }}
                    </td>
                  </tr>

                  <!--<tr>-->
                  <!--<td class="left">-->
                  <!--<strong>VAT ({{ list.tax }}%)</strong>-->
                  <!--</td>-->
                  <!--<td class="right">{{ list.tax_amount }}</td>-->
                  <!--</tr>-->
                  <!-- <tr>
                    <td class="left">
                      <span style="font-weight: 600">{{ $t('invoicePdf.Total') }}</span>
                    </td>
                    <td class="right" style="text-align: right;font-weight: 600">
                      <span>{{ (list.grand_total+list.tax_type_total)-(((list.grand_total+list.tax_type_total)*10.21)/100)  | formatNumber }}</span>
                    </td>
                  </tr> -->

                  <!-- Display without tax -->
                  <tr
                    v-if="
                      list.sales_tax == 'Display without tax' &&
                      list.tax_withholding == 'None'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{
                        (list.grand_total + list.tax_type_total) | formatNumber
                      }}</span>
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Display without tax' &&
                      list.tax_withholding == 'Yes (10.21% reconstruction tax)'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{
                        (list.grand_total +
                          list.tax_type_total -
                          (list.sub_total * 10.21) / 100)
                          | formatNumber
                      }}</span>
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Display without tax' &&
                      list.tax_withholding == 'Yes (10%)'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{
                        (list.grand_total +
                          list.tax_type_total -
                          (list.sub_total * 10) / 100)
                          | formatNumber
                      }}</span>
                    </td>
                  </tr>

                  <!-- Display including tax -->
                  <tr
                    v-if="
                      list.sales_tax == 'Display including tax' &&
                      list.tax_withholding == 'None'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{ list.grand_total | formatNumber }}</span>
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Display including tax' &&
                      list.tax_withholding == 'Yes (10.21% reconstruction tax)'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{
                        (list.grand_total - (list.sub_total * 10.21) / 100)
                          | formatNumber
                      }}</span>
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Display including tax' &&
                      list.tax_withholding == 'Yes (10%)'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{
                        (list.grand_total - (list.sub_total * 10) / 100)
                          | formatNumber
                      }}</span>
                    </td>
                  </tr>

                  <!-- Including tax[tax exempt] -->
                  <tr
                    v-if="
                      list.sales_tax == 'Including tax[tax exempt]' &&
                      list.tax_withholding == 'None'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{ list.grand_total | formatNumber }}</span>
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Including tax[tax exempt]' &&
                      list.tax_withholding == 'Yes (10.21% reconstruction tax)'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{
                        (list.grand_total - (list.sub_total * 10.21) / 100)
                          | formatNumber
                      }}</span>
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Including tax[tax exempt]' &&
                      list.tax_withholding == 'Yes (10%)'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{
                        (list.grand_total - (list.sub_total * 10) / 100)
                          | formatNumber
                      }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <!-- <div class="row" style="padding-left: 65px;">
            <span><strong>{{ $t('invoicePdf.TotalInWord') }} :</strong> {{ list.grand_total+list.tax_type_total  | toWords }} ({{ $t('invoicePdf.Only') }})</span>
          </div> -->

          <!-- Display without tax -->

          <div
            v-if="
              list.sales_tax == 'Display without tax' &&
              list.tax_withholding == 'None'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }} :</strong>
              {{ (list.grand_total + list.tax_type_total) | toWords }} ({{
                $t("invoicePdf.Only")
              }})</span
            >
          </div>

          <div
            v-if="
              list.sales_tax == 'Display without tax' &&
              list.tax_withholding == 'Yes (10.21% reconstruction tax)'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }} :</strong>
              {{
                (list.grand_total +
                  list.tax_type_total -
                  (list.sub_total * 10.21) / 100)
                  | toWords
              }}
              ({{ $t("invoicePdf.Only") }})</span
            >
          </div>

          <div
            v-if="
              list.sales_tax == 'Display without tax' &&
              list.tax_withholding == 'Yes (10%)'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }} :</strong>
              {{
                (list.grand_total +
                  list.tax_type_total -
                  (list.sub_total * 10) / 100)
                  | toWords
              }}
              ({{ $t("invoicePdf.Only") }})</span
            >
          </div>

          <!-- Display including tax -->

          <div
            v-if="
              list.sales_tax == 'Display including tax' &&
              list.tax_withholding == 'None'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }} :</strong>
              {{ list.grand_total | toWords }} ({{
                $t("invoicePdf.Only")
              }})</span
            >
          </div>

          <div
            v-if="
              list.sales_tax == 'Display including tax' &&
              list.tax_withholding == 'Yes (10.21% reconstruction tax)'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }}</strong>
              {{
                (list.grand_total - (list.sub_total * 10.21) / 100) | toWords
              }}
              ({{ $t("invoicePdf.Only") }})</span
            >
          </div>

          <div
            v-if="
              list.sales_tax == 'Display including tax' &&
              list.tax_withholding == 'Yes (10%)'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }}</strong>
              {{
                (list.grand_total - (list.sub_total * 10) / 100) | toWords
              }}
              ({{ $t("invoicePdf.Only") }})</span
            >
          </div>

          <!-- Including tax[tax exempt] -->
          <div
            v-if="
              list.sales_tax == 'Including tax[tax exempt]' &&
              list.tax_withholding == 'None'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }} :</strong>
              {{ list.grand_total | toWords }} ({{
                $t("invoicePdf.Only")
              }})</span
            >
          </div>

          <div
            v-if="
              list.sales_tax == 'Including tax[tax exempt]' &&
              list.tax_withholding == 'Yes (10.21% reconstruction tax)'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }} :</strong>
              {{
                (list.grand_total - (list.sub_total * 10.21) / 100) | toWords
              }}
              ({{ $t("invoicePdf.Only") }})</span
            >
          </div>

          <div
            v-if="
              list.sales_tax == 'Including tax[tax exempt]' &&
              list.tax_withholding == 'Yes (10%)'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }} :</strong>
              {{
                (list.grand_total - (list.sub_total * 10) / 100) | toWords
              }}
              ({{ $t("invoicePdf.Only") }})</span
            >
          </div>

          <div class="row mb-3" style="margin-top: 60px">
            <div class="col-sm-4">
              <div class="right">
                <div style="border-top: 1px solid #000; width: fit-content">
                  {{ $t("invoicePdf.ReceiverSignature") }}
                </div>
              </div>
            </div>
            <div class="col-sm-4">
              <div class="">
                <!--                <div>Prepared By : {{ list.salesman_name }}</div>-->
              </div>
            </div>
            <div class="col-sm-4">
              <div class="right float-right">
                <!-- <img src="../../assets/Dermahelthsign.png" alt=""> -->
                <!-- <h6 style="border-top: 1px solid #000">RTC Hubs Limited</h6>-->
                <div style="border-top: 1px solid #000; width: fit-content">
                  <p class="mt-2" style="font-size: medium">
                    <!-- Developed By RTC HUBS LTD  -->
                    {{ list.merchant.name }},
                    {{ list.merchant.shop_address }}
                  </p>
                </div>
                <!-- <button @click="getpdfData">pdf data</button> -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="device == 'mobile'" id="printMe" class="" style="width: 100%">
      <div class="card">
        <div class="card-body" style="padding-bottom: 0px">
          <div style="font-size: 14px; display: flex">
            <!-- <div class="col-sm-4" style="padding-right: 135px">
            <img :src="list.merchant.shop_logo" alt="company logo" height="50px" max-width="80%"><br>
          </div>
          <div class="col-sm-4" style=" margin-left: 220px; text-align: right;">
             <span>{{ list.merchant.email }}</span> <br>
              <span>{{ list.merchant.mobile }}</span><br>
          </div> -->

            <div
              class="col-sm-4"
              style="text-align: left; float: left; margin-right: 0"
            >
              <img
                :src="list.merchant.shop_logo"
                alt="thumbnail"
                height="100"
                width="100"
              /><br />
            </div>
            <div class="col-sm-8" style="text-align: right; float: right">
              <h2>{{ $t("invoicePdf.Invoice") }}</h2>

              <span>{{ list.merchant.name }}</span
              ><br />
              <span>{{ list.merchant.email }}</span
              ><br />
              <span>{{ list.merchant.mobile }}</span
              ><br />
              <span>{{ list.merchant.address }}</span>
            </div>

            <!-- <div class="col-sm-4" style="padding-right: 135px">
            <p>
              <span>{{ list.merchant.shop_address }}</span><br>
              <span>{{ list.merchant.address }}</span>
            </p>
          </div> -->
          </div>
          <hr style="border-width: 3px; padding-top: 0; margin-top: 5px" />
        </div>
        <!-- <div class="card-body" style="padding: 0px;border-bottom-width: 1px;margin-left: 20px;margin-right: 20px;"><h2 style="text-align: center">{{ $t('invoicePdf.Invoice') }}</h2></div> -->
        <!-- <div class="card-body" style="padding: 0px;border-bottom-width: 1px;margin-left: 20px;margin-right: 20px;"><h2 style="text-align: center">Invoice</h2></div> -->

        <div class="card-body" style="padding-top: 0">
          <div class="row" style="font-size: 14px">
            <div class="col-sm-7" style="">
              <strong>{{ $t("invoicePdf.BillTo") }}</strong
              ><br />
              <!--              {{ list }}-->
              <span>{{ list.customer.name }}</span
              ><br />
              <span>{{ list.customer.phone }}</span
              ><br />
              <span>{{ list.customer.contact_person }}</span
              ><br />
              <span>{{ list.customer.address }}</span
              ><br />
              <br />
            </div>
            <!-- <div class="col-sm-4" style="padding-right: 135px">
                <div v-for="list in company">
                  <img :src="list.company_logo" alt="company logo" height="auto" width="150px"><br>
                  <span><strong>{{ list.company_name }}</strong></span><br>
                  <span>{{ list.company_email }}</span><br>
                  <span>{{ list.company_phone }}</span><br>
                  <span>{{ list.company_address }}</span><br><br>
                </div>
                <img :src="list.merchant.shop_logo" alt="company logo" height="auto" width="150px"><br>
                <span><strong>{{ list.merchant.shop_name }}</strong></span><br>
                <span>{{ list.merchant.email }}</span><br>
                <span>{{ list.merchant.mobile }}</span><br>
                <span>{{ list.merchant.address }}</span><br><br>
            </div> -->
            <div id="invoiceViewTopRightTable" class="col-sm-5">
              <!-- <h2 style="text-align: right">Invoice</h2> -->
              <table class="table table-bordered">
                <tbody>
                  <tr>
                    <td style="padding-left: 10px">
                      {{ $t("invoicePdf.InvoiceNumber") }}
                    </td>
                    <td style="padding-left: 8px">{{ list.OurReference }}</td>
                  </tr>
                  <tr>
                    <td style="padding-left: 10px">
                      {{ $t("invoicePdf.InvoiceDate") }}
                    </td>
                    <td style="padding-left: 8px">{{ list.date }}</td>
                  </tr>
                  <!-- <tr>
                    <td style="padding-left: 10px">Invoice Amount Type</td>
                    <td style="padding-left: 8px">{{ list.amount_are }}</td>
                  </tr> -->
                  <tr>
                    <td style="padding-left: 10px">
                      {{ $t("invoicePdf.InvoiceStatus") }}
                    </td>
                    <td style="padding-left: 8px">{{ list.status }}</td>
                  </tr>
                  <!-- <tr>
                    <td style="padding-left: 10px">Due Amount</td>
                    <td style="padding-left: 8px">{{ list.due_amount }}</td>
                  </tr> -->
                </tbody>
              </table>
            </div>
          </div>
          <div class="table-responsive-sm">
            <table class="table table-bordered">
              <thead
                style="
                  font-size: 14px;
                  padding: 1px;
                  text-align: center;
                  background-color: #757575;
                  color: white;
                "
              >
                <tr>
                  <th style="min-width: 70px" class="center">
                    {{ $t("invoicePdf.SL") }}
                  </th>
                  <th style="min-width: 70px">
                    {{ $t("invoicePdf.Description") }}
                  </th>
                  <th style="min-width: 70px" class="right">
                    {{ $t("invoicePdf.Qty") }}
                  </th>
                  <th style="min-width: 70px" class="center">
                    {{ $t("invoicePdf.Rate") }}
                  </th>
                  <th style="min-width: 80px" class="center">
                    {{ $t("invoicePdf.Disc") }}
                  </th>
                  <th style="min-width: 80px" class="center">
                    {{ $t("invoicePdf.VAT") }}
                  </th>
                  <th class="right">{{ $t("invoicePdf.Amnt") }}</th>
                </tr>
              </thead>
              <tbody style="font-size: 13px; padding: 1px">
                <tr v-for="(detail, index) in list.details" :key="detail.id">
                  <td class="center">{{ ++index }}</td>
                  <td class="left strong">
                    <span>{{ detail.product.name }}</span
                    ><br />
                    <!-- <span>{{ showattributes(detail.barcode)}}</span> -->
                    <!-- <VueBarcode id="bcrpr" :value="detail.barcode.barcode" marginTop="1" marginBottom="1" fontSize="11" height="10" width="1">
                    Show this if the rendering fails.
                  </VueBarcode> -->
                  </td>
                  <!--                  <td class="left">{{ detail.product.description }}</td>-->
                  <td class="center" style="text-align: center">
                    {{ detail.qty }}
                  </td>
                  <td class="right" style="text-align: right">
                    {{ detail.unit_price }}
                  </td>

                  <!--                  <td v-if="list.due_amount > 0" class="center" style="text-align: center">{{ detail.return_qty }}</td>-->
                  <td class="center" style="text-align: center">
                    {{
                      detail.discountType !== null
                        ? (detail.discountType * detail.unit_price) / 100
                        : "0"
                    }}
                  </td>
                  <td class="center" style="text-align: center">
                    {{
                      detail.taxType !== null
                        ? (detail.taxType * detail.unit_price) / 100
                        : "0"
                    }}
                  </td>
                  <!--                  <td class="center" style="text-align: right">{{ detail.taxTypeValue | formatNumber }}</td>-->

                  <!--                  <td class="center" style="text-align: right">{{ detail.discountTypeValue | formatNumber }}</td>-->
                  <!--<td class="center">{{ singleDiscount(detail.qty, detail.unit_price, list.discount_type, list.discount_amount, list.cart_total) }}</td>-->
                  <td class="right" style="text-align: right">
                    {{ detail.sub_total | formatNumber }}
                  </td>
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
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Subtotal")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      {{ list.sub_total | formatNumber }}
                    </td>
                    <!-- cart_total -->
                  </tr>
                  <tr>
                    <td class="left">
                      <span>{{ $t("invoicePdf.TotalDiscount") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      -{{ list.discount_type_total | formatNumber }}
                    </td>
                  </tr>
                  <tr v-if="list.gift_id && list.gift_id > 0">
                    <td class="left">
                      <span>Gift Amount</span>
                    </td>
                    <td class="right" style="text-align: right">
                      {{ list.gift_amount | formatNumber }}
                    </td>
                  </tr>
                  <!-- <tr>
                    <td class="left">
                      <span>{{ $t('invoicePdf.TotalTAXVAT') }}</span>
                    </td>
                    <td class="right" style="text-align: right">{{ list.tax_type_total | formatNumber }}</td>
                  </tr> -->

                  <!-- <tr>
                    <td class="left">
                      <span style="font-weight: 600">{{ $t('invoicePdf.Total') }}</span>
                    </td>
                    <td class="right" style="text-align: right;font-weight: 600">
                      <span>{{ list.grand_total | formatNumber }}</span>
                    </td>
                  </tr> -->

                  <tr v-if="list.sales_tax == 'Display without tax'">
                    <td class="left">
                      <span>{{ $t("invoicePdf.TotalTAXVAT") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      +{{ list.tax_type_total | formatNumber }}
                    </td>
                  </tr>

                  <tr v-if="list.sales_tax == 'Display including tax'">
                    <td class="left">
                      <span>{{ $t("invoicePdf.TotalTAXVAT") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      +{{ list.tax_type_total | formatNumber }}
                    </td>
                  </tr>

                  <tr v-if="list.sales_tax == 'Including tax[tax exempt]'">
                    <td class="left">
                      <span>{{ $t("invoicePdf.TotalTAXVAT") }}</span>
                    </td>
                    <td class="right" style="text-align: right">+ 0.00</td>
                  </tr>

                  <!-- Display without tax -->
                  <tr
                    v-if="
                      list.sales_tax == 'Display without tax' &&
                      list.tax_withholding == null
                    "
                  ></tr>
                  <tr
                    v-if="
                      list.sales_tax == 'Display without tax' &&
                      list.tax_withholding == 'Yes (10.21% reconstruction tax)'
                    "
                  >
                    <td class="left">
                      <span>{{ $t("Withholding Tax") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      -{{ ((list.sub_total * 10.21) / 100) | formatNumber }}
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Display without tax' &&
                      list.tax_withholding == 'Yes (10%)'
                    "
                  >
                    <td class="left">
                      <span>{{ $t("Withholding Tax") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      -{{ ((list.sub_total * 10) / 100) | formatNumber }}
                    </td>
                  </tr>

                  <!-- Display including tax -->
                  <tr
                    v-if="
                      list.sales_tax == 'Display including tax' &&
                      list.tax_withholding == null
                    "
                  ></tr>
                  <tr
                    v-if="
                      list.sales_tax == 'Display including tax' &&
                      list.tax_withholding == 'Yes (10.21% reconstruction tax)'
                    "
                  >
                    <td class="left">
                      <span>{{ $t("Withholding Tax") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      -{{ ((list.sub_total * 10.21) / 100) | formatNumber }}
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Display including tax' &&
                      list.tax_withholding == 'Yes (10%)'
                    "
                  >
                    <td class="left">
                      <span>{{ $t("Withholding Tax") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      -{{ ((list.sub_total * 10) / 100) | formatNumber }}
                    </td>
                  </tr>

                  <!-- Including tax[tax exempt] -->
                  <tr
                    v-if="
                      list.sales_tax == 'Including tax[tax exempt]' &&
                      list.tax_withholding == null
                    "
                  ></tr>
                  <tr
                    v-if="
                      list.sales_tax == 'Including tax[tax exempt]' &&
                      list.tax_withholding == 'Yes (10.21% reconstruction tax)'
                    "
                  >
                    <td class="left">
                      <span>{{ $t("Withholding Tax") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      -{{ ((list.sub_total * 10.21) / 100) | formatNumber }}
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Including tax[tax exempt]' &&
                      list.tax_withholding == 'Yes (10%)'
                    "
                  >
                    <td class="left">
                      <span>{{ $t("Withholding Tax") }}</span>
                    </td>
                    <td class="right" style="text-align: right">
                      -{{ ((list.sub_total * 10) / 100) | formatNumber }}
                    </td>
                  </tr>

                  <!--<tr>-->
                  <!--<td class="left">-->
                  <!--<strong>VAT ({{ list.tax }}%)</strong>-->
                  <!--</td>-->
                  <!--<td class="right">{{ list.tax_amount }}</td>-->
                  <!--</tr>-->
                  <!-- <tr>
                    <td class="left">
                      <span style="font-weight: 600">{{ $t('invoicePdf.Total') }}</span>
                    </td>
                    <td class="right" style="text-align: right;font-weight: 600">
                      <span>{{ (list.grand_total+list.tax_type_total)-(((list.grand_total+list.tax_type_total)*10.21)/100)  | formatNumber }}</span>
                    </td>
                  </tr> -->

                  <!-- Display without tax -->
                  <tr
                    v-if="
                      list.sales_tax == 'Display without tax' &&
                      list.tax_withholding == 'None'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{
                        (list.grand_total + list.tax_type_total) | formatNumber
                      }}</span>
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Display without tax' &&
                      list.tax_withholding == 'Yes (10.21% reconstruction tax)'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{
                        (list.grand_total +
                          list.tax_type_total -
                          (list.sub_total * 10.21) / 100)
                          | formatNumber
                      }}</span>
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Display without tax' &&
                      list.tax_withholding == 'Yes (10%)'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{
                        (list.grand_total +
                          list.tax_type_total -
                          (list.sub_total * 10) / 100)
                          | formatNumber
                      }}</span>
                    </td>
                  </tr>

                  <!-- Display including tax -->
                  <tr
                    v-if="
                      list.sales_tax == 'Display including tax' &&
                      list.tax_withholding == 'None'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{ list.grand_total | formatNumber }}</span>
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Display including tax' &&
                      list.tax_withholding == 'Yes (10.21% reconstruction tax)'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{
                        (list.grand_total - (list.sub_total * 10.21) / 100)
                          | formatNumber
                      }}</span>
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Display including tax' &&
                      list.tax_withholding == 'Yes (10%)'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{
                        (list.grand_total - (list.sub_total * 10) / 100)
                          | formatNumber
                      }}</span>
                    </td>
                  </tr>

                  <!-- Including tax[tax exempt] -->
                  <tr
                    v-if="
                      list.sales_tax == 'Including tax[tax exempt]' &&
                      list.tax_withholding == 'None'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{ list.grand_total | formatNumber }}</span>
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Including tax[tax exempt]' &&
                      list.tax_withholding == 'Yes (10.21% reconstruction tax)'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{
                        (list.grand_total - (list.sub_total * 10.21) / 100)
                          | formatNumber
                      }}</span>
                    </td>
                  </tr>

                  <tr
                    v-if="
                      list.sales_tax == 'Including tax[tax exempt]' &&
                      list.tax_withholding == 'Yes (10%)'
                    "
                  >
                    <td class="left">
                      <span style="font-weight: 600">{{
                        $t("invoicePdf.Total")
                      }}</span>
                    </td>
                    <td
                      class="right"
                      style="text-align: right; font-weight: 600"
                    >
                      <span>{{
                        (list.grand_total - (list.sub_total * 10) / 100)
                          | formatNumber
                      }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <!-- <div class="row" style="padding-left: 65px;">
            <span><strong>{{ $t('invoicePdf.TotalInWord') }} :</strong> {{ list.grand_total | toWords }} ({{ $t('invoicePdf.Only') }})</span>
          </div> -->

          <div
            v-if="
              list.sales_tax == 'Display without tax' &&
              list.tax_withholding == 'None'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }} :</strong>
              {{ (list.grand_total + list.tax_type_total) | toWords }} ({{
                $t("invoicePdf.Only")
              }})</span
            >
          </div>

          <div
            v-if="
              list.sales_tax == 'Display without tax' &&
              list.tax_withholding == 'Yes (10.21% reconstruction tax)'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }} :</strong>
              {{
                (list.grand_total +
                  list.tax_type_total -
                  (list.sub_total * 10.21) / 100)
                  | toWords
              }}
              ({{ $t("invoicePdf.Only") }})</span
            >
          </div>

          <div
            v-if="
              list.sales_tax == 'Display without tax' &&
              list.tax_withholding == 'Yes (10%)'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }} :</strong>
              {{
                (list.grand_total +
                  list.tax_type_total -
                  (list.sub_total * 10) / 100)
                  | toWords
              }}
              ({{ $t("invoicePdf.Only") }})</span
            >
          </div>

          <!-- Display including tax -->

          <div
            v-if="
              list.sales_tax == 'Display including tax' &&
              list.tax_withholding == 'None'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }} :</strong>
              {{ list.grand_total | toWords }} ({{
                $t("invoicePdf.Only")
              }})</span
            >
          </div>

          <div
            v-if="
              list.sales_tax == 'Display including tax' &&
              list.tax_withholding == 'Yes (10.21% reconstruction tax)'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }}</strong>
              {{
                (list.grand_total - (list.sub_total * 10.21) / 100) | toWords
              }}
              ({{ $t("invoicePdf.Only") }})</span
            >
          </div>

          <div
            v-if="
              list.sales_tax == 'Display including tax' &&
              list.tax_withholding == 'Yes (10%)'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }}</strong>
              {{
                (list.grand_total - (list.sub_total * 10) / 100) | toWords
              }}
              ({{ $t("invoicePdf.Only") }})</span
            >
          </div>

          <!-- Including tax[tax exempt] -->
          <div
            v-if="
              list.sales_tax == 'Including tax[tax exempt]' &&
              list.tax_withholding == 'None'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }} :</strong>
              {{ list.grand_total | toWords }} ({{
                $t("invoicePdf.Only")
              }})</span
            >
          </div>

          <div
            v-if="
              list.sales_tax == 'Including tax[tax exempt]' &&
              list.tax_withholding == 'Yes (10.21% reconstruction tax)'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }} :</strong>
              {{
                (list.grand_total - (list.sub_total * 10.21) / 100) | toWords
              }}
              ({{ $t("invoicePdf.Only") }})</span
            >
          </div>

          <div
            v-if="
              list.sales_tax == 'Including tax[tax exempt]' &&
              list.tax_withholding == 'Yes (10%)'
            "
            class="row"
            style="padding-left: 65px"
          >
            <span
              ><strong>{{ $t("invoicePdf.TotalInWord") }} :</strong>
              {{
                (list.grand_total - (list.sub_total * 10) / 100) | toWords
              }}
              ({{ $t("invoicePdf.Only") }})</span
            >
          </div>

          <div class="row mb-3" style="margin-top: 60px">
            <div class="col-sm-4">
              <div class="right">
                <div style="border-top: 1px solid #000; width: fit-content">
                  {{ $t("invoicePdf.ReceiverSignature") }}
                </div>
              </div>
            </div>
            <div class="col-sm-4">
              <div class="">
                <!--                <div>Prepared By : {{ list.salesman_name }}</div>-->
              </div>
            </div>
            <div class="col-sm-4">
              <div class="right float-right">
                <!-- <img src="../../assets/Dermahelthsign.png" alt=""> -->
                <!-- <h6 style="border-top: 1px solid #000">RTC Hubs Limited</h6>-->
                <div style="border-top: 1px solid #000; width: fit-content">
                  <p class="mt-2" style="font-size: medium">
                    <!-- Developed By RTC HUBS LTD  -->
                    {{ list.merchant.name }},
                    {{ list.merchant.shop_address }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- <div>
      <div>
          {{ this.vatTaxSet }}
        </div>
  {{ this.saleTax_Setting_Set_pdf }}
</div> -->
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import { getCompany } from "@/api/userRole";
import { receivePayment, getSaleDetails } from "@/api/sales";
// import { getEmployeeInfo } from '@/api/hr'
import { transactionHeadLine } from "@/api/accounting";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import VueBarcode from "vue-barcode";
var converter = require("number-to-words");
var numeral = require("numeral");
export default {
  name: "Shipment",
  components: { VueBarcode, Pagination },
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
    toWords: function (value) {
      if (!value) return "";
      return converter.toWords(value);
    },
    formatNumber: function (value) {
      return numeral(value).format("0,0.00");
    },
  },

  props: {
    isDiscount: {
      type: Boolean,
      default: false,
    },
    vatTaxSet: {
      type: Object,
      default: { selected: null, items: [] },
    },
    saleTax_Setting_Set: {
      type: Object,
      default: { selected: null, items: [] },
    },

    TaxWithholding_Setting_Set: {
      type: Object,
      default: { selected: null, items: [] },
    },

    isVatAndTax: {
      type: Boolean,
      default: false,
    },
  },

  data() {
    return {
      company: null,
      tableKey: 0,
      list: { customer: {}, merchant: {} },
      total: 0,
      salesMan: {},
      listLoading: true,
      listQuery: {
        page: 1,
        limit: 20,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: "+id",
      },
      methods: [
        {
          name: "Cash",
          id: "1",
        },
        {
          name: "Check",
          id: "2",
        },
      ],
      tableData: [
        {
          product: "iphone 8",
          PQty: "3",
          RQty: "0",
          received: "0",
        },
        {
          product: "iphone 10",
          PQty: "5",
          RQty: "0",
          received: "0",
        },
      ],
      importanceOptions: [1, 2, 3],
      sortOptions: [
        { label: "ID Ascending", key: "+id" },
        { label: "ID Descending", key: "-id" },
      ],
      statusOptions: ["published", "draft", "deleted"],
      showReviewer: false,
      temp: {
        id: undefined,
        importance: 1,
        remark: "",
        timestamp: new Date(),
        title: "",
        type: "",
        OurReference: null,
        status: "published",
      },
      dialogPaymentFormVisible: false,
      dialogFormVisible: false,
      dialogStatus: "",
      textMap: {
        update: "Edit",
        addPayment: "Add Payment",
        create: "Create",
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        type: [
          { required: true, message: "type is required", trigger: "change" },
        ],
        timestamp: [
          {
            type: "date",
            required: true,
            message: "timestamp is required",
            trigger: "change",
          },
        ],
        title: [
          { required: true, message: "title is required", trigger: "blur" },
        ],
      },
      downloadLoading: false,
    };
  },

  computed: {
    ...mapGetters(["device"]),
  },

  created() {
    this.getCompany();
    this.getSaleDetails();

    this.token = getToken();
    this.getpdfData();
  },

  methods: {
    showattributes(barcode) {
      var str = "";
      var i = 0;
      if (barcode.attributes && Array.isArray(barcode.attributes)) {
        for (var k in barcode.attributes) {
          if (i) {
            str = str + ", ";
          }
          str = str + barcode.attributes[k].attrribute_value;
          i = 1;
        }
      }
      return str;
    },

    getpdfData() {
      console.log(
        "saleTax PDF Data---->",
        this.TaxWithholding_Setting_Set.selected
      );
    },
    getCompany() {
      this.loading = false;
      getCompany().then((response) => {
        this.company = response.data.data;
        // console.log('sdfsdfsdfsdfd')
        // console.log(this.company)
        setTimeout(() => {
          this.listLoading = false;
        }, 1.5 * 1000);
      });
    },
    print() {
      this.$htmlToPaper("printMe");
    },
    singleDiscount(qty, unitPrice, discountType, discountAmount, subtotal) {
      var eachDiscount = null;
      if (discountType === "percentage") {
        eachDiscount = subtotal / discountAmount;
        eachDiscount = unitPrice / eachDiscount;
        eachDiscount = qty * eachDiscount;
        return eachDiscount;
      }
    },
    getSaleDetails() {
      this.listLoading = true;
      var data = null;
      if (this.$route.params && this.$route.params.id) {
        data = parseInt(this.$route.params.id);
      }
      getSaleDetails(data).then((response) => {
        this.list = response.data.data;
        //console.log('sales details', this.list)

        setTimeout(() => {
          // getEmployeeInfo(this.list.salesman_id).then(res => {
          //   this.salesMan = res.data.data
          // })
          this.listLoading = false;
        }, 1.7 * 1000);
      });
    },
    handleFilter() {
      this.listQuery.page = 1;
      this.getCustomerType();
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
        importance: 1,
        remark: "",
        timestamp: new Date(),
        title: "",
        status: "published",
        type: "",
      };
    },
    handleCreate() {
      this.resetTemp();
      this.dialogStatus = "create";
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },
    createData() {
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          this.temp.id = parseInt(Math.random() * 100) + 1024; // mock a id
          var data1 =
            '{"value":{"GoodsReceivedNoteName":null,"IsFullReceive":true,"PurchaseOrderId":"1","GRNDate":"2018-11-05T18:00:00.000Z","VendorDONumber":"343","VendorInvoiceNumber":"453","WarehouseId":"1"},"table":null,"action":"insert","antiForgery":"","params":{}}';
          var data =
            '{"value":{"GoodsReceivedNoteName":' +
            null +
            ',"IsFullReceive":' +
            true +
            ',"PurchaseOrderId":"' +
            this.temp.PurchaseOrderId +
            '","GRNDate":"' +
            this.temp.GRNDate +
            '","VendorDONumber":"' +
            this.temp.VendorDONumber +
            '","VendorInvoiceNumber":"' +
            this.temp.VendorInvoiceNumber +
            '","WarehouseId":"' +
            this.temp.WarehouseId +
            '"},"table":null,"action":"insert","antiForgery":"","params":{}}';
          CreateGoodsReceivedNote(data).then(() => {
            this.list.unshift(this.temp);
            this.dialogFormVisible = false;
            this.$notify({
              title: "成功",
              message: "创建成功",
              type: "success",
              duration: 2000,
            });
          });
        }
      });
    },
    handleAddPayment(row) {
      this.temp = Object.assign({}, row); // copy obj
      this.dialogStatus = "addPayment";
      this.dialogPaymentFormVisible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },

    CreatePayment() {
      var data =
        "{" +
        '"id":"' +
        this.temp.id +
        '",' +
        '"method":"' +
        this.temp.payment_method +
        '",' +
        '"TransactionType":"3",' +
        '"OurReference":"' +
        this.temp.OurReference +
        '",' +
        '"YourReference":"' +
        this.temp.YourReference +
        '",' +
        '"date":"' +
        this.temp.date +
        '",' +
        '"BankName":"' +
        this.temp.BankName +
        '",' +
        '"BankAccountName":"' +
        this.temp.BankAccountName +
        '",' +
        '"BankAccountNumber":"' +
        this.temp.BankAccountNumber +
        '",' +
        '"Remarks":"' +
        this.temp.Remarks +
        '",' +
        '"Description":"' +
        this.temp.payment_method +
        '",' +
        '"amount":"' +
        this.temp.amount +
        '"}';
      transactionHeadLine(data).then((response) => {
        if (response.data.success === true) {
          receivePayment(data).then(() => {
            this.getSales();
            this.dialogPaymentFormVisible = false;
            this.$notify({
              title: "Completed",
              message: "Success",
              type: "success",
              duration: 2000,
            });
          });
          // console.log('resp' + response.data.success)
          // setTimeout(() => {
          //   this.listLoading = false
          //   // this.dialogPaymentFormVisible = true
          // }, 1.5 * 1000)
        }
      });
    },
    handleViewPayment() {
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          const tempData = Object.assign({}, this.temp);
          var data1 =
            '{"value":{"GoodsReceivedNoteId":1,"GoodsReceivedNoteName":"00001#GRN","IsFullReceive":true,"PurchaseOrderId":1,"GRNDate":"2018-10-30T18:00:00.000Z","VendorDONumber":"2","VendorInvoiceNumber":"3222","WarehouseId":1},"action":"update","keyColumn":"GoodsReceivedNoteId","key":1,"table":null,"antiForgery":"","params":{}}';
          var data =
            '{"value":{"GoodsReceivedNoteId":' +
            tempData.GoodsReceivedNoteId +
            ',"GoodsReceivedNoteName":"' +
            tempData.GoodsReceivedNoteName +
            '","IsFullReceive":"' +
            tempData.IsFullReceive +
            '","PurchaseOrderId":"' +
            tempData.PurchaseOrderId +
            '","GRNDate":"' +
            tempData.GRNDate +
            '","VendorDONumber":"' +
            tempData.VendorDONumber +
            '","VendorInvoiceNumber":"' +
            tempData.VendorInvoiceNumber +
            '","WarehouseId":"' +
            tempData.WarehouseId +
            '"},"action":"update","keyColumn":"GoodsReceivedNoteId","key":' +
            tempData.GoodsReceivedNoteId +
            ',"table":null,"antiForgery":"","params":{}}';
          console.log(data1);
          console.log(data);
          updateGoodsReceivedNote(data).then(() => {
            for (const v of this.list) {
              if (v.GoodsReceivedNoteId === this.temp.GoodsReceivedNoteId) {
                const index = this.list.indexOf(v);
                this.list.splice(index, 1, this.temp);
                break;
              }
            }
            this.dialogFormVisible = false;
            this.$notify({
              title: "成功",
              message: "更新成功",
              type: "success",
              duration: 2000,
            });
          });
        }
      });
    },
    handleUpdate(row) {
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
          const tempData = Object.assign({}, this.temp);
          var data1 =
            '{"value":{"GoodsReceivedNoteId":1,"GoodsReceivedNoteName":"00001#GRN","IsFullReceive":true,"PurchaseOrderId":1,"GRNDate":"2018-10-30T18:00:00.000Z","VendorDONumber":"2","VendorInvoiceNumber":"3222","WarehouseId":1},"action":"update","keyColumn":"GoodsReceivedNoteId","key":1,"table":null,"antiForgery":"","params":{}}';
          var data =
            '{"value":{"GoodsReceivedNoteId":' +
            tempData.GoodsReceivedNoteId +
            ',"GoodsReceivedNoteName":"' +
            tempData.GoodsReceivedNoteName +
            '","IsFullReceive":"' +
            tempData.IsFullReceive +
            '","PurchaseOrderId":"' +
            tempData.PurchaseOrderId +
            '","GRNDate":"' +
            tempData.GRNDate +
            '","VendorDONumber":"' +
            tempData.VendorDONumber +
            '","VendorInvoiceNumber":"' +
            tempData.VendorInvoiceNumber +
            '","WarehouseId":"' +
            tempData.WarehouseId +
            '"},"action":"update","keyColumn":"GoodsReceivedNoteId","key":' +
            tempData.GoodsReceivedNoteId +
            ',"table":null,"antiForgery":"","params":{}}';
          console.log(data1);
          console.log(data);
          updateGoodsReceivedNote(data).then(() => {
            for (const v of this.list) {
              if (v.GoodsReceivedNoteId === this.temp.GoodsReceivedNoteId) {
                const index = this.list.indexOf(v);
                this.list.splice(index, 1, this.temp);
                break;
              }
            }
            this.dialogFormVisible = false;
            this.$notify({
              title: "成功",
              message: "更新成功",
              type: "success",
              duration: 2000,
            });
          });
        }
      });
    },
    handleDelete(row) {
      this.$notify({
        title: "成功",
        message: "删除成功",
        type: "success",
        duration: 2000,
      });
      const index = this.list.indexOf(row);
      this.list.splice(index, 1);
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

<style rel="stylesheet/scss" lang="scss" scoped>
#invoiceViewTopRightTable table th,
#invoiceViewTopRightTable table td {
  padding: 0;
  /*border: none;*/
  /*text-align: right;*/
}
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
</style>
