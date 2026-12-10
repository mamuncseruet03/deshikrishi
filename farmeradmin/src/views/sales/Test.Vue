<template>
  <div class="pageContents">
    <div class="pageContentHeader">
      <el-container >
        <el-header>Invoice</el-header>
      </el-container>
    </div>
    <div class="invoiceContainer">
      <div class="InvoiceDetailsContainer">
        <el-row class="InvoiceDetailsContainer-row">
          <el-form ref="form" :label-position="right" :model="sizeForm" label-width="120px" size="mini">
            <el-col :span="10">
              <el-form-item label="Customer">
                <el-select v-model="sizeForm.value" placeholder="Select Customer">
                  <el-button type="text" icon="el-icon-plus" style="padding-left: 15px" @click="handleCreateCustomer">Add Customer</el-button>
                  <el-option
                    v-for="item in customerLists"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id">
                    <span style="float: left">{{ item.name }}</span>
                    <span style="float: right; color: #8492a6; font-size: 13px">{{ item.discountAmount }}</span>
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6" :offset="6">
              <el-form-item label="Invoice number">
                <el-input v-model="sizeForm.name"></el-input>
              </el-form-item>
              <el-form-item label="Purchase order">
                <el-input v-model="sizeForm.name"></el-input>
              </el-form-item>
              <el-form-item label="Date of issue">
                <el-date-picker type="date" placeholder="Pick a date" style="width: 100%;"></el-date-picker>
              </el-form-item>
              <el-form-item label="Amounts are">
                <el-select v-model="sizeForm.region" placeholder="Please Select">
                  <el-option label="Tax Type Inclusive" value="inclusive"></el-option>
                  <el-option label="Tax Type Exclusive" value="exclusive"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-form>
        </el-row>
      </div>
      <div class="InvoiceLinesContainer">
        <el-row>
          <el-col :span="21" :offset="1" class="invoiceLinesContainerCol">
            <table id="invoiceLinesTable" class="table table-bordered table-condensed">
              <thead>
              <tr style="padding: 0;">
                <th>&nbsp;</th>
                <th class="text-center">Items</th>
                <th class="text-center">Description</th>
                <th class="text-center">Allocate to</th>
                <th class="text-center" colspan="2">Units</th>
                <th class="text-center">Unit price</th>
                <th class="text-center">Tax type</th>
                <th class="text-center">Amount</th>
                <th>&nbsp;</th>
              </tr>
              </thead>
              <tbody id="invoiceLines">
              <tr style="padding: 0;">
                <td style="padding-top: 1px">
                  <el-button icon="el-icon-plus" size="mini" circle style="padding: 6px"></el-button>
                </td>
                <td style="width: 147px">
                  <el-select v-model="sizeForm.value" class="tableLines" placeholder="Select Product" size="mini">
                    <el-button type="text" icon="el-icon-plus" style="padding-left: 15px" @click="handleAddProduct()">Add Product</el-button>
                    <!--                  <h6 style="color: #8492a6; font-size: 13px"><i class="el-icon-plus"/> Add Customer </h6>-->
                    <el-option
                      v-for="item in productList"
                      :key="item.id"
                      :label="item.name"
                      :value="item.id">
                      <span style="float: left">{{ item.name }}</span>
                      <span style="float: right; color: #8492a6; font-size: 13px">{{ item.actual_qty }}</span>
                    </el-option>
                  </el-select>
                </td>
                <td id="description" style="width: 250px">
                  <el-input v-model="description" class="tableLines" placeholder="Description" size="mini" ></el-input>
                </td>
                <td style="width: 147px">
                  <el-select v-model="allocateTo" placeholder="Chart of Accounts" class="tableLines" size="mini">
                    <el-option-group
                      v-for="group in chartOfAccount"
                      :key="group.label"
                      :label="group.label">
                      <el-option
                        v-for="chart in group.children"
                        :key="chart.label"
                        :label="chart.label"
                        :value="chart.label">
                        <span style="float: left">{{ chart.label }}</span>
                      </el-option>
                    </el-option-group>
                  </el-select>
                </td>
                <td style="width: 70px">
                  <el-select slot="prepend" placeholder="Select" class="tableLines" size="mini">
                    <el-option label="Qty" value="qty"></el-option>
                    <el-option label="Hrs" value="hrs"></el-option>
                  </el-select>
                </td>
                <td style="width: 110px">
                  <el-input type="number" class="tableLines" size="mini">
                  </el-input>
                </td>
                <td style="width: 110px">
                  <el-input type="number" class="tableLines" size="mini">
                  </el-input>
                </td>
                <td style="width: 100px">
                  <el-select v-model="value" placeholder="Select" class="tableLines" size="mini">
                    <el-option
                      v-for="item in taxAndVat"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value">
                      <span style="float: left">{{ item.label }}</span>
                      <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{{ item.name }}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
                      <span style="float: right; color: #8492a6; font-size: 13px">{{ item.value }}</span>
                    </el-option>
                  </el-select>
                </td>
                <td style="width: 110px">
                  <el-input type="number" class="tableLines" size="mini">
                  </el-input>
                </td>
                <td style="padding-left: 1px;padding-top: 1px">
                  <el-button icon="el-icon-close" size="mini" circle style="padding: 6px"></el-button>
                </td>
              </tr>
              <tr style="padding: 0;">
                <td style="padding-top: 1px">
                  <el-button icon="el-icon-plus" size="mini" circle style="padding: 6px"></el-button>
                </td>
                <td style="width: 147px">
                  <el-select v-model="sizeForm.value" class="tableLines" placeholder="Select Product" size="mini">
                    <el-button type="text" icon="el-icon-plus" style="padding-left: 15px" @click="handleAddProduct()">Add Product</el-button>
                    <!--                  <h6 style="color: #8492a6; font-size: 13px"><i class="el-icon-plus"/> Add Customer </h6>-->
                    <el-option
                      v-for="item in productList"
                      :key="item.id"
                      :label="item.name"
                      :value="item.id">
                      <span style="float: left">{{ item.name }}</span>
                      <span style="float: right; color: #8492a6; font-size: 13px">{{ item.actual_qty }}</span>
                    </el-option>
                  </el-select>
                </td>
                <td id="description" style="width: 250px">
                  <el-input v-model="description" class="tableLines" placeholder="Description" size="mini" ></el-input>
                </td>
                <td style="width: 147px">
                  <el-select v-model="allocateTo" placeholder="Chart of Accounts" class="tableLines" size="mini">
                    <el-option-group
                      v-for="group in chartOfAccount"
                      :key="group.label"
                      :label="group.label">
                      <el-option
                        v-for="chart in group.children"
                        :key="chart.label"
                        :label="chart.label"
                        :value="chart.label">
                        <span style="float: left">{{ chart.label }}</span>
                      </el-option>
                    </el-option-group>
                  </el-select>
                </td>
                <td style="width: 70px">
                  <el-select slot="prepend" placeholder="Select" class="tableLines" size="mini">
                    <el-option label="Qty" value="qty"></el-option>
                    <el-option label="Hrs" value="hrs"></el-option>
                  </el-select>
                </td>
                <td style="width: 110px">
                  <el-input type="number" class="tableLines" size="mini">
                  </el-input>
                </td>
                <td style="width: 110px">
                  <el-input type="number" class="tableLines" size="mini">
                  </el-input>
                </td>
                <td style="width: 100px">
                  <el-select v-model="value" placeholder="Select" class="tableLines" size="mini">
                    <el-option
                      v-for="item in taxAndVat"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value">
                      <span style="float: left">{{ item.label }}</span>
                      <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{{ item.name }}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
                      <span style="float: right; color: #8492a6; font-size: 13px">{{ item.value }}</span>
                    </el-option>
                  </el-select>
                </td>
                <td style="width: 110px">
                  <el-input type="number" class="tableLines" size="mini">
                  </el-input>
                </td>
                <td style="padding-left: 1px;padding-top: 1px">
                  <el-button icon="el-icon-close" size="mini" circle style="padding: 6px"></el-button>
                </td>
              </tr>
              <tr style="padding: 0;">
                <td style="padding-top: 1px">
                  <el-button icon="el-icon-plus" size="mini" circle style="padding: 6px"></el-button>
                </td>
                <td style="width: 147px">
                  <el-select v-model="sizeForm.value" class="tableLines" placeholder="Select Product" size="mini">
                    <el-button type="text" icon="el-icon-plus" style="padding-left: 15px" @click="handleAddProduct()">Add Product</el-button>
                    <!--                  <h6 style="color: #8492a6; font-size: 13px"><i class="el-icon-plus"/> Add Customer </h6>-->
                    <el-option
                      v-for="item in productList"
                      :key="item.id"
                      :label="item.name"
                      :value="item.id">
                      <span style="float: left">{{ item.name }}</span>
                      <span style="float: right; color: #8492a6; font-size: 13px">{{ item.actual_qty }}</span>
                    </el-option>
                  </el-select>
                </td>
                <td id="description" style="width: 250px">
                  <el-input v-model="description" class="tableLines" placeholder="Description" size="mini" ></el-input>
                </td>
                <td style="width: 147px">
                  <el-select v-model="allocateTo" placeholder="Chart of Accounts" class="tableLines" size="mini">
                    <el-option-group
                      v-for="group in chartOfAccount"
                      :key="group.label"
                      :label="group.label">
                      <el-option
                        v-for="chart in group.children"
                        :key="chart.label"
                        :label="chart.label"
                        :value="chart.label">
                        <span style="float: left">{{ chart.label }}</span>
                      </el-option>
                    </el-option-group>
                  </el-select>
                </td>
                <td style="width: 70px">
                  <el-select slot="prepend" placeholder="Select" class="tableLines" size="mini">
                    <el-option label="Qty" value="qty"></el-option>
                    <el-option label="Hrs" value="hrs"></el-option>
                  </el-select>
                </td>
                <td style="width: 110px">
                  <el-input type="number" class="tableLines" size="mini">
                  </el-input>
                </td>
                <td style="width: 110px">
                  <el-input type="number" class="tableLines" size="mini">
                  </el-input>
                </td>
                <td style="width: 100px">
                  <el-select v-model="value" placeholder="Select" class="tableLines" size="mini">
                    <el-option
                      v-for="item in taxAndVat"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value">
                      <span style="float: left">{{ item.label }}</span>
                      <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{{ item.name }}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
                      <span style="float: right; color: #8492a6; font-size: 13px">{{ item.value }}</span>
                    </el-option>
                  </el-select>
                </td>
                <td style="width: 110px">
                  <el-input type="number" class="tableLines" size="mini">
                  </el-input>
                </td>
                <td style="padding-left: 1px;padding-top: 1px">
                  <el-button icon="el-icon-close" size="mini" circle style="padding: 6px"></el-button>
                </td>
              </tr>
              <tr style="padding: 0;">
                <td style="padding-top: 1px">
                  <el-button icon="el-icon-plus" size="mini" circle style="padding: 6px"></el-button>
                </td>
                <td style="width: 147px">
                  <el-select v-model="sizeForm.value" class="tableLines" placeholder="Select Product" size="mini">
                    <el-button type="text" icon="el-icon-plus" style="padding-left: 15px" @click="handleAddProduct()">Add Product</el-button>
                    <!--                  <h6 style="color: #8492a6; font-size: 13px"><i class="el-icon-plus"/> Add Customer </h6>-->
                    <el-option
                      v-for="item in productList"
                      :key="item.id"
                      :label="item.name"
                      :value="item.id">
                      <span style="float: left">{{ item.name }}</span>
                      <span style="float: right; color: #8492a6; font-size: 13px">{{ item.actual_qty }}</span>
                    </el-option>
                  </el-select>
                </td>
                <td id="description" style="width: 250px">
                  <el-input v-model="description" class="tableLines" placeholder="Description" size="mini" ></el-input>
                </td>
                <td style="width: 147px">
                  <el-select v-model="allocateTo" placeholder="Chart of Accounts" class="tableLines" size="mini">
                    <el-option-group
                      v-for="group in chartOfAccount"
                      :key="group.label"
                      :label="group.label">
                      <el-option
                        v-for="chart in group.children"
                        :key="chart.label"
                        :label="chart.label"
                        :value="chart.label">
                        <span style="float: left">{{ chart.label }}</span>
                      </el-option>
                    </el-option-group>
                  </el-select>
                </td>
                <td style="width: 70px">
                  <el-select slot="prepend" placeholder="Select" class="tableLines" size="mini">
                    <el-option label="Qty" value="qty"></el-option>
                    <el-option label="Hrs" value="hrs"></el-option>
                  </el-select>
                </td>
                <td style="width: 110px">
                  <el-input type="number" class="tableLines" size="mini">
                  </el-input>
                </td>
                <td style="width: 110px">
                  <el-input type="number" class="tableLines" size="mini">
                  </el-input>
                </td>
                <td style="width: 100px">
                  <el-select v-model="value" placeholder="Select" class="tableLines" size="mini">
                    <el-option
                      v-for="item in taxAndVat"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value">
                      <span style="float: left">{{ item.label }}</span>
                      <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{{ item.name }}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
                      <span style="float: right; color: #8492a6; font-size: 13px">{{ item.value }}</span>
                    </el-option>
                  </el-select>
                </td>
                <td style="width: 110px">
                  <el-input type="number" class="tableLines" size="mini">
                  </el-input>
                </td>
                <td style="padding-left: 1px;padding-top: 1px">
                  <el-button icon="el-icon-close" size="mini" circle style="padding: 6px"></el-button>
                </td>
              </tr>
              </tbody>
              <tfoot id="invoiceFooter">
              <tr style="padding: 0;">
                <td class="invoiceNotesContainer" colspan="6" rowspan="6">
                  <el-row style="margin-top: 19px">
                    <el-col :span="14">
                      <span style="font-size: 14px">Notes to customer</span>
                    </el-col>
                  </el-row>
                  <el-row style="margin-top: 6px">
                    <el-col :span="14">
                      <el-input
                        :rows="3"
                        type="textarea">
                      </el-input>

                    </el-col>
                  </el-row>
                </td>
                <td class="subTotalLabel" colspan="2">
                  <span class="tableLineCalculation">Subtotal</span>
                </td>
                <td class="subTotalAmount">
                  <span class="tableLineCalculation">$100.00</span>
                </td>
                <td class="deleteAction">&nbsp;</td>
              </tr>
              <tr style="padding: 0;">
                <td class="subTotalLabel" colspan="2">
                  <span class="tableLineCalculation">Tax Type</span>
                </td>
                <td class="subTotalAmount">
                  <span class="tableLineCalculation">$100.00</span>
                </td>
                <td class="deleteAction">&nbsp;</td>
              </tr>
              <tr style="padding: 0;">
                <td class="subTotalLabel" colspan="2">
                  <span class="tableLineCalculation" style="font-weight: 600">Total</span>
                </td>
                <td class="subTotalAmount">
                  <span class="tableLineCalculation" style="font-weight: 600">$100.00</span>
                </td>
                <td class="deleteAction">&nbsp;</td>
              </tr>
              <tr style="padding: 0;">
                <td class="subTotalLabel" colspan="2">
                  <span class="tableLineCalculation">Amount paid</span>
                </td>
                <td class="subTotalAmount">
                  <span class="tableLineCalculation">$100.00</span>
                </td>
                <td class="deleteAction">&nbsp;</td>
              </tr>
              <tr style="padding: 0;">
                <td class="subTotalLabel" colspan="2">
                  <span class="tableLineCalculation" style="font-weight: 600">Amount due</span>
                </td>
                <td class="subTotalAmount">
                  <span class="tableLineCalculation" style="font-weight: 600">$1200.00</span>
                </td>
                <td class="deleteAction">&nbsp;</td>
              </tr>
              </tfoot>
            </table>

          </el-col>
        </el-row>
      </div>
      <div class="buttonsContainer">
        <el-row>
          <el-col :span="24" style="margin-left: 1098px;margin-top: 10px">
            <el-button type="primary" size="mini">Save</el-button>
          </el-col>
        </el-row>
      </div>

    </div>
    <!--    This modal for Add customer-->
    <el-dialog :visible.sync="dialogFormVisibleForCustomer" title="Add New Customer" width="40%">
      <el-form ref="dataForm" :rules="rules" :model="customerTemp" label-position="right" label-width="160px" style="width: 400px">

        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="customerTemp.id" placeholder="id"/>
        </el-form-item>

        <el-form-item :label="$t('Customer Name')" prop="name">
          <el-input v-model="customerTemp.name" placeholder="Customer Name"/>
        </el-form-item>
        <el-form-item :label="$t('Address')" prop="address">
          <el-input v-model="customerTemp.address" placeholder="Address"/>
        </el-form-item>
        <el-form-item :label="$t('City')" prop="city">
          <el-input v-model="customerTemp.city" placeholder="City"/>
        </el-form-item>
        <el-form-item :label="$t('State')" prop="State">
          <el-input v-model="customerTemp.state" placeholder="State"/>
        </el-form-item>
        <el-form-item :label="$t('ZipCode')" prop="ZipCode">
          <el-input v-model="customerTemp.zipcode" placeholder="ZipCode"/>
        </el-form-item>
        <el-form-item :label="$t('Phone')" prop="phone">
          <el-input v-model="customerTemp.phone" placeholder="Phone"/>
        </el-form-item>
        <!--{{temp.email}}-->
        <el-form-item :label="$t('Email')" prop="email">
          <el-input v-model="customerTemp.email" placeholder="Email"/>
        </el-form-item>
        <el-form-item :label="$t('ContactPerson')" prop="ContactPerson">
          <el-input v-model="customerTemp.contact_person" placeholder="ContactPerson"/>
        </el-form-item>
        <el-form-item :label="$t('Customer Type')" prop="customer_type_id">
          <el-select v-model="customerTemp.customer_type_id" placeholder="Select Customer Type" style="width: 100%">
            <el-option
              v-for="item in customerTypes"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <!--        {{temp.giveDiscount}}-->
        <el-form-item :label="$t('Give Discount')" prop="giveDicount">
          <el-checkbox v-model="customerTemp.giveDiscount">Yes</el-checkbox>
        </el-form-item>
        <el-form-item v-if="customerTemp.giveDiscount" :label="$t('Discount By')" prop="discountBy">
          <el-radio v-model="customerTemp.discountBy" label="selling_price">By TP</el-radio>
          <el-radio v-model="customerTemp.discountBy" label="mrp">By MRP</el-radio>
        </el-form-item>
        <el-form-item v-if="customerTemp.giveDiscount" :label="$t('Discount Amount')" prop="discountAmount">
          <el-input v-model="customerTemp.discountAmount" placeholder="Discount Amount"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="createNewCustomer()">Save</el-button>
        <el-button @click="dialogFormVisibleForCustomer = false">Cancel</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogPvVisible" title="Reading statistics">
      <el-table :data="pvData" border fit highlight-current-row style="width: 100%">
        <el-table-column prop="key" label="Channel"/>
        <el-table-column prop="pv" label="Pv"/>
      </el-table>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogPvVisible = false">Save</el-button>
      </span>
    </el-dialog>

    <!--      This modal for Add product-->
    <el-dialog :visible.sync="dialogFormVisibleForProduct" title="Create new product" width="40%">
      <el-form ref="dataForm" :rules="rules" :model="productTemp" label-position="right" label-width="160px" style="width: 400px">
        <!--{{temp}}-->
        <!--{{temp.unit_of_measure_id}}-->
        <el-form-item :label="$t('table.id')" prop="id" hidden>
          <el-input v-model="productTemp.id" placeholder="id"/>
        </el-form-item>

        <el-form-item :label="$t('ProductName')" prop="name">
          <el-input v-model="productTemp.name" placeholder="Product Name"/>
        </el-form-item>
        <el-form-item :label="$t('Barcode')" prop="barcode">
          <el-input v-model="productTemp.barcode" placeholder="Barcode"/>
        </el-form-item>
        <el-form-item :label="$t('Description')" prop="description">
          <el-input v-model="productTemp.description" placeholder="description"/>
        </el-form-item>
        <el-form-item :label="$t('Buying Price')" prop="buying_price">
          <el-input v-model="productTemp.buying_price" placeholder="DefaultBuyingPrice"/>
        </el-form-item>
        <el-form-item :label="$t('Selling Price')" prop="selling_price">
          <el-input v-model="productTemp.selling_price" placeholder="DefaultSellingPrice"/>
        </el-form-item>
        <el-form-item :label="$t('MRP')" prop="mrp">
          <el-input v-model="productTemp.mrp" placeholder="MRP"/>
        </el-form-item>
        <el-form-item :label="$t('Re Order Level')" prop="re_order_level">
          <el-input v-model="productTemp.re_order_level" placeholder="Re Order Level"/>
        </el-form-item>
        <el-form-item :label="$t('Expired Date')" prop="expired_date" style="width: 100%">
          <el-date-picker
            v-model="productTemp.expired_date"
            class="remove-dot"
            type="date"
            aria-required="true"
            value-format="yyyy-MM-dd"
            placeholder="Expired Date"/>
        </el-form-item>
        <el-form-item :label="$t('Category')" prop="category_id">
          <el-select v-model="productTemp.category_id" placeholder="Select Category" style="width: 100%" @change="temp.category_id=temp.category_id">
            <el-option
              v-for="item in categories"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('product type')" prop="product_type_id">
          <el-select v-model="productTemp.product_type_id" placeholder="Select product type">
            <el-option
              v-for="item in productTypes"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('UOM')" prop="unit_of_measure_id">
          <el-select v-model="productTemp.unit_of_measure_id" placeholder="Select UOM">
            <el-option
              v-for="item in unitOfMeasures"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Warehouse')" prop="warehouse_id">
          <el-select v-model="productTemp.warehouse_id" placeholder="Select Warehouse">
            <el-option
              v-for="item in warehouses"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Branch')" prop="branch_id">
          <el-select v-model="productTemp.branch_id" placeholder="Select Branch">
            <el-option
              v-for="item in branches"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <!--<el-form-item :label="$t('Currency')" prop="currency_id">-->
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
        <el-button type="primary" @click="createNewProduct()">Save</el-button>
        <el-button @click="dialogFormVisibleForProduct = false">Cancel</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import { getDataNominalRecord } from '../../api/accounting'
  import { createProduct, getCategory, getProductType, getUnitOfMeasure, getWarehouse, getBranches } from '../../api/inventory'
  import { getProducts, getCustomers, getCustomerType, fetchPv, createCustomer } from '../../api/sales'
  import waves from '@/directive/waves' // Waves directive
  import pagination from 'laravel-vue-pagination'
  export default {
    name: 'CreateInvoice',
    components: { pagination },
    directives: { waves },
    filters: {
      statusFilter(status) {
        const statusMap = {
          published: 'success',
          draft: 'info',
          deleted: 'danger'
        }
        return statusMap[status]
      }
    },
    data() {
      return {
        taxAndVat: [{
          name: 'TAX',
          value: '10%',
          label: 'TAX'
        }, {
          name: 'Value Added Tax',
          value: '10%',
          label: 'VAT'
        }],
        chartOfAccount: [],
        allocateTo: '',
        unitOfMeasures: null,
        productTypes: [],
        currency: [],
        warehouses: [],
        branches: [],
        categories: null,
        description: '',
        productList: null,
        customerLists: null,
        customerTypes: [],
        dialogFormVisibleForCustomer: false,
        dialogFormVisibleForProduct: false,
        dialogPvVisible: false,
        pvData: [],
        productTemp: {
        },
        customerTemp: {
          id: undefined,
          giveDiscount: false,
          discountBy: 'selling_price',
          discountAmount: 0
        },
        sizeForm: {
          name: '',
          region: '',
          date1: '',
          date2: '',
          delivery: false,
          type: [],
          resource: '',
          desc: ''
        },
        rules: {
          type: [{ required: true, message: 'type is required', trigger: 'change' }],
          timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
          name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
          city: [{ required: true, message: 'City is required', trigger: 'blur' }],
          phone: [{ required: true, message: 'Phone is required', trigger: 'blur' }],
          address: [{ required: true, message: 'Address is required', trigger: 'blur' }],
          customer_type_id: [{ required: true, message: 'Type is required', trigger: 'blur' }],
          title: [{ required: true, message: 'title is required', trigger: 'blur' }]
        }
      }
    },
    created() {
      this.getCustomerLists()
      this.getCustomerType()
      this.getProductsLists()
      this.getDataNominalRecord()
      // this.getCustomer()
      this.allUsers()
      this.getBranch()
    },
    methods: {
      getDataNominalRecord() {
        this.listLoading = true
        getDataNominalRecord().then(response => {
          this.chartOfAccount = response.data.data
          console.log(this.chartOfAccount)
          this.listLoading = false
        })
      },
      handleAddProduct() {
        this.getCategory()
        this.getUnitOfMeasure()
        this.getProductType()
        this.getWarehouse()
        this.getBranch()
        this.dialogFormVisibleForProduct = true
        // this.selectedRow = row
      },
      // getProducts() {
      //   this.loading = false
      //   var stock = 1
      //   getProducts(stock).then(response => {
      //     this.products = response.data.data.product
      //     this.listLoading = false
      //   })
      // },

      getCategory() {
        this.listLoading = true
        getCategory().then(response => {
          this.categories = response.data.data
          this.listLoading = false
        })
      },

      getProductType() {
        this.listLoading = true
        getProductType().then(response => {
          this.productTypes = response.data.data
          this.listLoading = false
        })
      },
      getUnitOfMeasure() {
        this.listLoading = true
        getUnitOfMeasure().then(response => {
          this.unitOfMeasures = response.data.data
          this.listLoading = false
        })
      },
      getWarehouse() {
        this.listLoading = true
        getWarehouse().then(response => {
          this.warehouses = response.data.data
          this.listLoading = false
        })
      },
      getBranch() {
        this.listLoading = true
        getBranches().then(response => {
          this.branches = response.data.data
          this.listLoading = false
        })
      },
      createNewProduct() {
        this.$refs['dataForm'].validate((valid) => {
          if (valid) {
            this.productTemp.id = parseInt(Math.random() * 100) + 1024 // mock a id
            const data = `{ "name":"${this.productTemp.name}",
          "barcode":"${this.productTemp.name}",
          "description":"${this.productTemp.description}",
          "buying_price":"${this.productTemp.buying_price}",
          "selling_price":"${this.productTemp.selling_price}",
          "category_id":"${this.productTemp.category_id}",
          "product_type_id":"${this.productTemp.product_type_id}",
          "unit_of_measure_id":"${this.productTemp.unit_of_measure_id}",
          "branch_id":"${this.productTemp.branch_id}",
          "mrp":"${this.productTemp.mrp}",
          "expired_date":"${this.productTemp.expired_date}",
          "re_order_level":"${this.productTemp.re_order_level}",
          "warehouse_id":"${this.productTemp.warehouse_id}",
          "currency_id":"${this.productTemp.currency_id}"
          }`
            createProduct(data).then(response => {
              this.getProductsLists()
              // this.selectedRow.selectedProduct = response.data.data.id
              // this.fillRow(this.selectedRow, this.selectedRow.selectedProduct)
              this.dialogFormVisibleForProduct = false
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
      getProductsLists() {
        getProducts().then(response => {
          this.productList = response.data.data.product
        })
      },
      getCustomerLists() {
        getCustomers().then(response => {
          this.customerLists = response.data.data.customer
        })
      },
      resetTemp() {
        this.customerTemp = {
          id: undefined,
          giveDiscount: false,
          discountBy: 'selling_price',
          discountAmount: 0
        }
      },
      getCustomerType() {
        getCustomerType().then(response => {
          console.log(response.data.data)
          this.customerTypes = response.data.data.customerType
          setTimeout(() => {
          }, 1.5 * 1000)
        })
      },
      handleCreateCustomer() {
        this.resetTemp()
        this.dialogFormVisibleForCustomer = true
        this.$nextTick(() => {
          this.$refs['dataForm'].clearValidate()
        })
      },
      handleFetchPv(pv) {
        fetchPv(pv).then(response => {
          this.pvData = response.data.pvData
          this.dialogPvVisible = true
        })
      },
      createNewCustomer() {
        this.$refs['dataForm'].validate((valid) => {
          if (valid) {
            var data = `{ "name":"${this.customerTemp.name}",
            "address":"${this.customerTemp.address}",
            "city":"${this.customerTemp.city}",
            "state":"${this.customerTemp.state}",
            "zipcode":"${this.customerTemp.zipcode}",
            "phone":"${this.customerTemp.phone}",
            "email":"${this.customerTemp.email}",
            "customer_type_id":"${this.customerTemp.customer_type_id}",
            "giveDiscount":"${this.customerTemp.giveDiscount}",
            "discountBy":"${this.customerTemp.discountBy}",
            "discountAmount":"${this.customerTemp.discountAmount}",
            "contact_person":"${this.customerTemp.contact_person}" }`
            createCustomer(data).then(() => {
              this.getCustomerLists()
              this.dialogFormVisibleForCustomer = false
              this.$notify({
                title: 'Success',
                message: 'Successfully Saved ',
                type: 'success',
                duration: 2000
              })
            })
          }
        })
      }
    }
  }

  methods: {
    // newProduct(data) {
    //
    // },
    resetTemp: {
    },
    keyListener(event) {
      window.addEventListener('keydown', (event) => {

        /**
         38 - up
         40 - down
         37 - Left
         39 - Right
         9 - tab
         13 - enter
         */
        const code = event.which || event.keyCode
        if (code == '38') {
          // Up
        } else if (code == '40') {
          // Down
        } else if (code == '37') {
          // Left
          this.handleKeyLeft(e)
        } else if (code == '39') {
          // Right
        }
      })
    },
    handleKeyLeft(e) {

    },
    handleAddItem() {
      this.items.push({
        product_id: null,
        description: null,
        allocatedTo: null,
        unitType: 'qty',
        unitValue: 1,
        unitPrice: 0,
        taxType: null,
        amount: 0
      })
    },
    handleDeleteItem(item) {
      if (this.items.length > 1) {
        this.items.splice(this.items.indexOf(item), 1)
        // this.calculateTotal()
      }
      // this.calculateTotal()
    }
  }
</script>
<style>
  .tableLines .el-input__inner {
    padding: 5px !important;
    border-radius: 0;
    border: 1px solid white;
  }
  .tableLines .el-input__inner:hover {
    border-color:white;
  }
  .tableLines.el-input.is-active .el-input__inner, .el-input__inner:focus {
    border-color: #409EFF;
    outline: 0;
  }
</style>
<style scoped>
  .pageContentHeader {
    font-size: 23px;
  }
  .InvoiceDetailsContainer-row.el-row {
    /*margin-left: 40px;*/
    margin-left: 10px;
    /*margin-right: 5px;*/
    margin-bottom: 29px;
  }
  .input-group-left {
    position: relative;
    display: table;
    border-collapse: separate;
  }
  /*td, th {*/
  /*  border:none;*/
  /*}*/
  .table-bordered thead th, .table-bordered thead td {
    border-bottom-width: 1px;
  }
  #invoiceContainer #invoiceLinesTable {
    border-width: 0;
    font-size: 13px;
  }
  .table-bordered {
    border-top-color: transparent;
  }
  .table-bordered {
    border: 1px solid #dcdfe1;
  }
  table {
    /*border-collapse: collapse;*/
    /*border-spacing: 0;*/
  }
  table {
    background-color: transparent;
  }
  th{
    font-weight: 400;
    font-size: 14px;
  }
  .table th, table td {
    padding: 0;
  }
  .el-input, .el-select {
    margin-right: 0;
  }
  td.invoiceNotesContainer {
    border-bottom-color: white;
    border-left-color: white;
  }
  .tableLineCalculation {
    float: right;
    padding-right: 8px;
  }
</style>

<!--sales config-->
<template>
  <div class="app-container">
    <el-tabs type="border-card">
      <el-tab-pane label="Sales Invoice Settings">
        <div class="filter-container">
          <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search">{{ $t('table.search') }}</el-button>
          <!--          <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreateGeneral">{{ $t('table.add') }}</el-button>-->
        </div>
        <!--        {{ updateTemp }}-->
        <!--        {{taxAndVat}}-->
        <!--        {{ chartOfAccount }}-->
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="salesConfigList"
          border
          fit
          highlight-current-row
          style="width: 100%;">
          <el-table-column :label="$t('Item Name')" min-width="180px">
            <template slot-scope="scope">
              <span>{{ scope.row.item_name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Item Type')" min-width="180px">
            <template slot-scope="scope">
              <span>{{ scope.row.item_type }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Default Value')" min-width="180px">
            <template slot-scope="scope">
              <span v-if="scope.row.item_name_value =='discount'">{{ `${scope.row.default_value}%` }}</span>
              <span v-else-if="scope.row.item_name_value =='vatAndTax'">{{ `${scope.row.default_value}%` }}</span>
              <span v-else>{{ scope.row.default_value }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Is Active')" min-width="180px">
            <template slot-scope="scope">
              <span v-show="scope.row.item_name_value =='vatAndTax'">{{ scope.row.isActive }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
              <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">Default</el-button>-->
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
    </el-tabs>
    <el-dialog :visible.sync="dialogFormVisibleUpdate" title="Update">
      <el-form ref="dataForm" :rules="rules" :model="updateTemp" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">
        <!--        {{updateTemp}}-->
        <el-form-item :label="$t('Item Name')" prop="item_name">
          <el-input v-model="updateTemp.item_name" placeholder="Item name"/>
        </el-form-item>
        <el-form-item :label="$t('Type')" v-show="updateTemp.item_name_value !=='linkTo'">
          <el-select v-model="updateTemp.item_type" placeholder="Type" @change="getFilteredTypeValue">
            <template v-if="updateTemp.item_name_value =='amount'">
              <el-option
                v-for="item in amountsAre"
                :key="item.id"
                :label="item.label"
                :value="item"/>
            </template>
            <template v-else-if="updateTemp.item_name_value =='unit'">
              <el-option
                v-for="item in units"
                :key="item.id"
                :label="item.label"
                :value="item"/>
            </template>
            <template v-else-if="updateTemp.item_name_value =='discount'">
              <el-option
                v-for="item in discount"
                :key="item.id"
                :label="item.label"
                :value="item"/>
            </template>
            <template v-else="updateTemp.item_name_value =='vatAndTax'">
              <el-option
                v-for="item in taxAndVat"
                :key="item.id"
                :label="item.label"
                :value="item"/>
            </template>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Default value(%)')" prop="default_value" v-show="updateTemp.item_name_value =='discount'">
          <el-input
            v-model="updateTemp.default_value"
            :disabled="updateTemp.default_value ==0"
            placeholder="Default value"/>
        </el-form-item>
        <el-form-item :label="$t('Default value(%)')" prop="default_value" v-show="updateTemp.item_name_value =='vatAndTax'">
          <el-input
            v-model="updateTemp.default_value"
            disabled
            placeholder="Default value"/>
        </el-form-item>
        <el-form-item :label="$t('Is active')" prop="is_active" v-show="updateTemp.item_name_value =='vatAndTax'">
          <el-select v-model="updateTemp.isActive" placeholder="VAT/TAX is active">
            <template>
              <el-option
                v-for="item in isActive"
                :key="item.id"
                :label="item.label"
                :value="item.val"/>
            </template>
          </el-select>
        </el-form-item>
        <el-form-item label="Linked To" prop="NomAccount" v-if=" Object.keys(chartOfAccount).length > 0 " v-show="updateTemp.item_name_value =='linkTo'">
          <el-select v-model="updateTemp.default_value" filterable placeholder="Chart of Accounts" @change="chartOfAccountLabel">
            <RecursiveNominalRecord :node="{...chartOfAccount}"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleUpdate = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import RecursiveNominalRecord from '../components/RecursiveNominalRecord';
  import { getNominalRecordByType } from '../../api/accounting'
  import { getSalesInvoiceConfig, updateSalesInvoiceConfig } from '@/api/sales'
  import banking from '../../api/banking'
  import waves from '@/directive/waves' // Waves directive
  import { parseTime } from '@/utils'
  import Pagination from '@/components/Pagination' // Secondary package based on el-pagination

  export default {
    name: 'UnitOfMeasure',
    components: { Pagination, RecursiveNominalRecord },
    directives: { waves },
    filters: {
      statusFilter(status) {
        const statusMap = {
          published: 'success',
          draft: 'info',
          deleted: 'danger'
        }
        return statusMap[status]
      }
    },
    data() {
      return {
        units: [
          {
            label: 'QTY',
            val: 'qty'
          },
          {
            label: 'HRS',
            val: 'hrs'
          }
        ],
        isActive: [
          {
            label: 'YES',
            val: 'YES'
          },
          {
            label: 'NO',
            val: 'NO'
          }
        ],
        discount: [
          {
            label: 'YES',
            val: null
          },
          {
            label: 'NO',
            val: 0
          }
        ],
        amountsAre: [{
          val: 'inclusive',
          label: 'TAX/VAT Type Inclusive'
        }, {
          val: 'exclusive',
          label: 'TAX/VAT Type Exclusive'
        }],
        tableKey: 0,
        taxAndVat: [],
        chartOfAccount: {},
        salesConfigList: null,
        listQuery: {
          page: 1,
          limit: 20,
          importance: undefined,
          title: undefined,
          type: undefined,
          sort: '+id'
        },
        showReviewer: false,
        temp: {
          id: undefined
        },
        updateTemp: {
          id: null
        },
        dialogFormVisibleGeneral: false,
        dialogFormVisibleOffDay: false,
        dialogFormVisibleOfficeHour: false,
        dialogFormVisibleLeave: false,
        dialogFormVisibleSalarySetting: false,
        dialogFormVisibleHoliday: false,
        dialogFormVisibleDepartment: false,
        dialogFormVisibleEmploymentStatus: false,
        dialogFormVisibleUpdate: false,
        dialogStatus: '',
        textMap: {
          update: 'Edit',
          create: 'Create'
        },
        dialogPvVisible: false,
        pvData: [],
        rules: {
          // type: [{ required: true, message: 'type is required', trigger: 'change' }],
          // timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
          // TransactionType: [{ required: true, message: 'TransactionType is required', trigger: 'blur' }]
        },
        downloadLoading: false
      }
    },
    created() {
      this.getInvoiceConfigList()
      this.getTaxCode()
      this.getNominalRecordByType()
    },
    methods: {
      getTaxCode() {
        banking.GetTaxCode().then(response => {
          if (response.status === 200) {
            if (response.data.code === 200) {

              this.taxAndVat = response.data.data['tax-code'].map( o => {
                let obj = {}
                obj.label = o.Code
                obj.val = o.Amount
                return obj
              })
            }
          }
        })
      },
      getNominalRecordByType() {
        this.listLoading = true
        getNominalRecordByType(3).then(response => {
          this.chartOfAccount = Array.isArray(response.data.data) ? response.data.data[0] : []
          // console.log( ' now --------> ', response.data.data[0] )
          this.listLoading = false
        })
      },
      getFilteredTypeValue(item){
        console.log('sssssssssssss Others',item)
        this.updateTemp.default_value = item.val
      },
      chartOfAccountLabel(item){
        console.log('sssssssssssssLink T',item)
        // const linkTo = this.chartOfAccount.children
        // const obj = linkTo.find(element => element.id == item)
        // const obj = linkTo.find(element => element.id == item)
        // console.log('link To', linkTo)
        // console.log('object', obj)
        // this.updateTemp.default_value = item.val
      },
      getInvoiceConfigList() {
        this.listLoading = true
        getSalesInvoiceConfig().then(response => {
          // console.log('sales config list', response.data.data)
          this.salesConfigList = response.data.data
          this.listLoading = false
        })
      },
      resetTemp() {
        this.temp = {
        }
      },
      // handleCreateGeneral() {
      //   this.resetTemp()
      //   this.dialogStatus = 'create'
      //   this.dialogFormVisibleGeneral = true
      //   this.$nextTick(() => {
      //     this.$refs['dataForm'].clearValidate()
      //   })
      // },
      // handleCreate() {
      //   this.resetTemp()
      //   this.dialogStatus = 'create'
      //   this.dialogFormVisible = true
      //   this.$nextTick(() => {
      //     this.$refs['dataForm'].clearValidate()
      //   })
      // },

      // createData() {
      //   this.$refs['dataForm'].validate((valid) => {
      //     if (valid) {
      //       var data = '{"TransactionType":"' + this.temp.TransactionType + '",' +
      //         '"PLDebitControl":"' + this.temp.PLDebitControl + '",' +
      //         '"PLCreditControl":"' + this.temp.PLCreditControl + '",' +
      //         '"BSCreditControl":"' + this.temp.BSCreditControl + '",' +
      //         '"BSDebitControl":"' + this.temp.BSDebitControl + '",' +
      //         '"BankDebitControl":"' + this.temp.BankDebitControl + '",' +
      //         '"BankCreditControl":"' + this.temp.BankCreditControl + '"}'
      //       createTransactionPostingMatrix(data).then(() => {
      //         this.getTransactionPostingMatrix()
      //         this.dialogFormVisibleGeneral = false
      //         this.$notify({
      //           title: 'Saved',
      //           message: 'Successfully Saved',
      //           type: 'success',
      //           duration: 2000
      //         })
      //       })
      //     }
      //   })
      // },
      updateData() {
        this.$refs['dataForm'].validate((valid) => {
          if (valid) {
            const data = `{ "item_name":"${this.updateTemp.item_name}",
      "item_type":"${this.updateTemp.item_type.label}",
      "is_active":"${this.updateTemp.isActive}",
      "default_value":"${this.updateTemp.default_value}" }`
            // console.log('data',data)
            // console.log('data',this.updateTemp.id)
            updateSalesInvoiceConfig(data, this.updateTemp.id).then(() => {
              this.getInvoiceConfigList()
              this.dialogFormVisibleUpdate = false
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
        // console.log('dssssssssss', row)
        this.updateTemp = Object.assign({}, row) // copy obj
        this.dialogStatus = 'update'
        this.dialogFormVisibleUpdate = true
        this.$nextTick(() => {
          this.$refs['dataForm'].clearValidate()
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
