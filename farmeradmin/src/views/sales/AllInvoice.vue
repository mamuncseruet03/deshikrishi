<template>
  <div class="app-container">
    <el-row :gutter="40" class="panel-group">
      <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper">
            <img src="./../../assets/total_amount.png" alt="" />
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">Sub Total</div>
            <count-to
              :start-val="0"
              :end-val="statistic.amount"
              :duration="1600"
              :decimals="2"
              class="card-panel-num"
            />
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper">
            <img src="./../../assets/total_vat.png" alt="" />
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">Total Vat/Tax</div>
            <count-to
              :start-val="0"
              :end-val="statistic.vat"
              :duration="1200"
              :decimals="2"
              class="card-panel-num"
            />
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper">
            <img src="./../../assets/total_discount.png" alt="" />
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">Discount</div>
            <count-to
              :start-val="0"
              :end-val="statistic.discount"
              :duration="3200"
              :decimals="2"
              class="card-panel-num"
            />
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper">
            <img src="./../../assets/total.png" alt="" />
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">Grand Total</div>
            <count-to
              :start-val="0"
              :end-val="statistic.total"
              :duration="3600"
              :decimals="2"
              class="card-panel-num"
            />
          </div>
        </div>
      </el-col>
    </el-row>
    <div class="filter-container" style="display: grid; text-align: right">
      <div class="card-panel" style="float: right; margin-bottom: 20px">
        <el-date-picker
          v-model="filterDate.start_date"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="Start Date"
        />
        <el-date-picker
          v-model="filterDate.end_date"
          type="date"
          aria-required="true"
          value-format="yyyy-MM-dd"
          placeholder="End Date"
        />
        <el-button size="medium" @click="searchSalesByDate(1)"
          >Search</el-button
        >
      </div>
      <div class="card-panel" style="float: right; margin-bottom: 20px">
        <el-select
          v-model="orderNumber"
          :loading="loading"
          :remote-method="remoteMethod"
          filterable
          remote
          reserve-keyword
          placeholder="Search Orders"
          class="remove-dot"
          @change="filterBy(1, 'OurReference', orderNumber)"
        >
          <el-option
            v-for="item in orderNumbers"
            :key="item.id"
            :label="item.OurReference"
            :value="item.OurReference"
          />
        </el-select>
        <!--        {{salesman}}-->
        <!--        <el-select v-model="salesman" filterable placeholder="Select Salesman" class="statistic-select" @change="filterBy(1, 'salesman_id',salesman)">-->
        <!--          <el-option-->
        <!--            v-for="item in salesmanLists"-->
        <!--            :key="item.id"-->
        <!--            :label="item.display_name"-->
        <!--            :value="item.id"/>-->
        <!--        </el-select>-->
        <el-select
          v-model="customer"
          filterable
          placeholder="Select Customer"
          class="statistic-select"
          @change="filterBy(1, 'customer_id', customer)"
        >
          <el-option
            v-for="item in customerLists"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
        <el-select
          v-model="status"
          filterable
          placeholder="Select Status"
          class="statistic-select"
          @change="filterBy(1, 'status', status)"
        >
          <el-option
            v-for="status in statuses"
            :key="status.id"
            :label="status.title"
            :value="status.val"
          />
        </el-select>
        <el-select
          v-model="selectedBranch"
          filterable
          placeholder="Select Branch"
          class="statistic-select"
          @change="filterBy(1, 'branch_id', selectedBranch)"
        >
          <el-option
            v-for="item in branches"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
        <!--      <el-select v-model="selectedBranch" placeholder="Select Branch" class="statistic-select" @change="filterByBranch(selectedBranch)">-->
        <!--        <el-option-->
        <!--          v-for="item in branches"-->
        <!--          :key="item.id"-->
        <!--          :label="item.name"-->
        <!--          :value="item.id"/>-->
        <!--      </el-select>-->
        <el-button size="medium" @click="clearFilter">Clear Filter</el-button>
      </div>
    </div>
    <!--{{list}}-->
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 100%"
      @sort-change="sortChange"
    >
      <el-table-column :label="$t('ID')" min-width="50px">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Date')" min-width="80px">
        <template slot-scope="scope">
          <span>{{ scope.row.date }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Invoice ID')" min-width="120px">
        <template slot-scope="scope">
          <span>{{ scope.row.OurReference }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Customer')" min-width="130px">
        <template slot-scope="scope">
          <span>{{ scope.row.customer.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Sub Total')" min-width="80px">
        <template slot-scope="scope">
          <span>{{ scope.row.cart_total }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Type')" min-width="80px">
        <template slot-scope="scope">
          <span>{{ scope.row.amount_are }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('TAX/VAT')" min-width="90px">
        <template slot-scope="scope">
          <span>{{ scope.row.tax_type_total }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Discount')" min-width="90px">
        <template slot-scope="scope">
          <span>{{ scope.row.discount_total }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Grand Total')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.grand_total }}</span>
        </template>
      </el-table-column>
      <!--<el-table-column :label="$t('MRP')" min-width="100px">-->
      <!--<template slot-scope="scope">-->
      <!--<span>{{ scope.row.branch.name }}</span>-->
      <!--</template>-->
      <!--</el-table-column>-->
      <el-table-column :label="$t('status')" min-width="80px">
        <template slot-scope="scope">
          <span>{{ scope.row.status }}</span>
        </template>
      </el-table-column>

      <el-table-column
        :label="$t('table.actions')"
        align="center"
        width="120px"
        class-name="small-padding fixed-width"
      >
        <template slot-scope="scope">
          <el-dropdown>
            <el-button type="primary"
              >Action<i class="el-icon-arrow-down el-icon--right" />
            </el-button>
            <el-dropdown-menu slot="dropdown">
              <template v-if="scope.row.status == 'Due'">
                <router-link
                  :to="'/sales/sales-list/view/' + scope.row.id"
                  style="text-decoration: none"
                >
                  <el-dropdown-item>View</el-dropdown-item>
                </router-link>
                <el-dropdown-item>
                  <span @click="handleAddPayment(scope.row)"
                    >Receive Payment</span
                  >
                  <!--                  <span @click="handleAccept(scope.row)">Accept Order</span>-->
                </el-dropdown-item>
                <!--                <el-dropdown-item>-->
                <!--                  <span @click="handleReject(scope.row)">Reject Order</span>-->
                <!--                </el-dropdown-item>-->
                <!--                <el-dropdown-item v-if="superAdmin">-->
                <!--                  <span style="color: #f8452d;" @click="deleteSale(scope.row)">Delete</span>-->
                <!--                </el-dropdown-item>-->
              </template>
              <template v-else-if="scope.row.status == 'Pending'">
                <router-link
                  :to="'/sales/sales-list/view/' + scope.row.id"
                  style="text-decoration: none"
                >
                  <el-dropdown-item>View</el-dropdown-item>
                </router-link>
                <el-dropdown-item>
                  <span @click="handleAccept(scope.row)">Accept Order</span>
                </el-dropdown-item>
                <el-dropdown-item>
                  <span @click="handleReject(scope.row)">Reject Order</span>
                </el-dropdown-item>
                <el-dropdown-item v-if="superAdmin">
                  <span style="color: #f8452d" @click="deleteSale(scope.row)"
                    >Delete</span
                  >
                </el-dropdown-item>
              </template>
              <!--              <template v-else-if="scope.row.status=='Accepted'">-->
              <!--                <router-link :to="'/sales/sales-list/view/'+scope.row.id" style="text-decoration: none">-->
              <!--                  <el-dropdown-item>View</el-dropdown-item>-->
              <!--                </router-link>-->
              <!--                <el-dropdown-item>-->
              <!--                  <span @click="handleAddPayment(scope.row)">Receive Payment</span>-->
              <!--                </el-dropdown-item>-->
              <!--                &lt;!&ndash;                <el-dropdown-item>&ndash;&gt;-->
              <!--                &lt;!&ndash;                  <span v-if="scope.row.status!='Partial Paid'" @click="handleCreateDeliver(scope.row)">Delivery Product</span>&ndash;&gt;-->
              <!--                &lt;!&ndash;                </el-dropdown-item>&ndash;&gt;-->
              <!--                <el-dropdown-item>-->
              <!--                  <span @click="handleDueDeliver(scope.row)">Due Delivery</span>-->
              <!--                </el-dropdown-item>-->
              <!--                <el-dropdown-item>-->
              <!--                  <span @click="handleReject(scope.row)">Reject Order</span>-->
              <!--                </el-dropdown-item>-->

              <!--                <el-dropdown-item v-if="superAdmin">-->
              <!--                  <span style="color: #f8452d;" @click="deleteSale(scope.row)">Delete</span>-->
              <!--                </el-dropdown-item>-->
              <!--              </template>-->
              <template v-else-if="scope.row.status == 'Not Paid'">
                <router-link
                  :to="'/sales/sales-list/view/' + scope.row.id"
                  style="text-decoration: none"
                >
                  <el-dropdown-item>View</el-dropdown-item>
                </router-link>
                <el-dropdown-item>
                  <span @click="handleAddPayment(scope.row)"
                    >Receive Payment</span
                  >
                </el-dropdown-item>
                <!--                <el-dropdown-item>-->
                <!--                  <span v-if="scope.row.status!='Partial Paid'" @click="handleCreateDeliver(scope.row)">Delivery Product</span>-->
                <!--                </el-dropdown-item>-->
                <el-dropdown-item>
                  <span @click="handleDueDeliver(scope.row)">Due Delivery</span>
                </el-dropdown-item>
                <el-dropdown-item>
                  <span @click="handleReject(scope.row)">Reject Order</span>
                </el-dropdown-item>

                <el-dropdown-item v-if="superAdmin">
                  <span style="color: #f8452d" @click="deleteSale(scope.row)"
                    >Delete</span
                  >
                </el-dropdown-item>
              </template>
              <template v-else-if="scope.row.status == 'Rejected'">
                <router-link
                  :to="'/sales/sales-list/view/' + scope.row.id"
                  style="text-decoration: none"
                >
                  <el-dropdown-item>View Order</el-dropdown-item>
                </router-link>
                <el-dropdown-item>
                  <span @click="handleAccept(scope.row)">Accept Order</span>
                </el-dropdown-item>
              </template>
              <!--              <template v-else-if="scope.row.status=='Partial Paid'">-->
              <!--                <router-link :to="'sales-list/view/'+scope.row.id" style="text-decoration: none">-->
              <!--                  <el-dropdown-item>View</el-dropdown-item>-->
              <!--                </router-link>-->
              <!--                <el-dropdown-item>-->
              <!--                  <span @click="handleAddPayment(scope.row)">Receive Payment</span>-->
              <!--                </el-dropdown-item>-->
              <!--&lt;!&ndash;                <el-dropdown-item>&ndash;&gt;-->
              <!--&lt;!&ndash;                  <span @click="handleCreateDeliver(scope.row)">Delivery Product</span>&ndash;&gt;-->
              <!--&lt;!&ndash;                </el-dropdown-item>&ndash;&gt;-->
              <!--              </template>-->
              <template v-else-if="scope.row.status == 'Paid'">
                <router-link
                  :to="'/sales/sales-list/view/' + scope.row.id"
                  style="text-decoration: none"
                >
                  <el-dropdown-item>View</el-dropdown-item>
                </router-link>
                <el-dropdown-item>
                  <span @click="handleCreateDeliver(scope.row)"
                    >Delivery Product</span
                  >
                </el-dropdown-item>
              </template>
              <template v-else-if="scope.row.status == 'Delivered'">
                <router-link
                  :to="'/sales/sales-list/view/' + scope.row.id"
                  style="text-decoration: none"
                >
                  <el-dropdown-item>View</el-dropdown-item>
                </router-link>
                <!--                <el-dropdown-item>-->
                <!--                  <span @click="handleAddPayment(scope.row)">Receive Payment</span>-->
                <!--                </el-dropdown-item>-->
                <!--                <el-dropdown-item>-->
                <!--                  <span @click="handleAddPayment(scope.row)">Refund Order</span>-->
                <!--                </el-dropdown-item>-->
              </template>
              <!--<el-dropdown-item><span @click="handleCreateReturn(scope.row)">Return Product</span></el-dropdown-item>-->
            </el-dropdown-menu>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>
    <pagination
      :data="list"
      :limit="10"
      style="float: right; margin-top: 15px"
      @pagination-change-page="init"
    />
    <el-dialog
      :visible.sync="centerDialogVisible"
      title="Warning"
      width="30%"
      center
    >
      <el-form
        ref="dataForm"
        :rules="rules"
        :model="temp"
        label-position="top"
        label-width="150px"
      >
        <center><span>Do you want to Accept this order ?</span></center>
        <el-form-item
          :label="$t('Deliver To Customer date')"
          prop="accepted_date"
        >
          <el-date-picker
            v-model="temp.accepted_date"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="Delivery date"
            style="width: 100%"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="centerDialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="ChangeAction('Accepted')"
          >Accept</el-button
        >
      </div>
      <!--{{ temp.id }}-->
    </el-dialog>
    <el-dialog
      :visible.sync="centerDialogVisibleReject"
      title="Warning"
      width="30%"
      center
    >
      <center><span>Do you want to Reject this order ?</span></center>
      <!--{{ temp.id }}-->
      <span slot="footer" class="dialog-footer">
        <el-button @click="centerDialogVisibleReject = false">Cancel</el-button>
        <el-button type="primary" @click="ChangeAction('Rejected')"
          >Confirm</el-button
        >
      </span>
    </el-dialog>
    <el-dialog
      :visible.sync="dueDialogVisible"
      title="Warning"
      width="30%"
      center
    >
      <center><span>Do you want to make due ?</span></center>
      <!--{{ temp.id }}-->
      <span slot="footer" class="dialog-footer">
        <el-button @click="dueDialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="ChangeAction('Due')"
          >Confirm</el-button
        >
      </span>
    </el-dialog>
    <!--    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogPaymentFormVisible">-->
    <!--      <el-form ref="dataForm" :inline="true" :rules="rules" :model="temp" label-position="top" class="demo-form-inline" label-width="100px" style="width: 400px;display: inline;">-->
    <!--        &lt;!&ndash;{{temp}}&ndash;&gt;-->
    <!--        &lt;!&ndash;<el-form-item label="Payment date">&ndash;&gt;-->
    <!--        &lt;!&ndash;<el-date-picker type="date" placeholder="Payment date" v-model="temp.date" ></el-date-picker>&ndash;&gt;-->
    <!--        &lt;!&ndash;        </el-form-item>&ndash;&gt;-->
    <!--        &lt;!&ndash;        <el-form-item label="Total Buying Price">&ndash;&gt;-->
    <!--        &lt;!&ndash;          <el-input v-model="temp.buying_total" class="remove-dot"/>&ndash;&gt;-->
    <!--        &lt;!&ndash;        </el-form-item>&ndash;&gt;-->
    <!--        <el-form-item label="Amount">-->
    <!--          <el-input v-model="temp.amount" readonly="" class="remove-dot"/>-->
    <!--        </el-form-item>-->
    <!--        <el-form-item label="Remarks">-->
    <!--          <el-input v-model="temp.Remarks" placeholder="Remarks" class="remove-dot"/>-->
    <!--          <el-input v-model="temp.OurReference" type="hidden"/>-->
    <!--          <el-input v-model="temp.YourReference" type="hidden"/>-->
    <!--        </el-form-item>-->
    <!--        &lt;!&ndash;{{temp.payment_method}}&ndash;&gt;-->
    <!--        <el-form-item label="Payment Method" >-->
    <!--          <el-select v-model="temp.payment_method" placeholder="Select Payment Method">-->
    <!--            <el-option-->
    <!--              v-for="item in methods"-->
    <!--              :key="item.id"-->
    <!--              :label="item.name"-->
    <!--              :value="item.name"/>-->
    <!--          </el-select>-->
    <!--        </el-form-item>-->

    <!--        <template v-if="temp.payment_method=='Check'">-->
    <!--          <el-form-item label="Bank Name">-->
    <!--            <el-input v-model="temp.BankName" placeholder="Bank Name"/>-->
    <!--          </el-form-item>-->
    <!--          <el-form-item label="Account Name" >-->
    <!--            <el-input v-model="temp.BankAccountName" placeholder="Account Name"/>-->
    <!--          </el-form-item>-->
    <!--          <el-form-item label="Account Number">-->
    <!--            <el-input v-model="temp.BankAccountNumber" placeholder="Account Number"/>-->
    <!--          </el-form-item>-->
    <!--          <el-form-item label="Check Number" prop="CheckNumber">-->
    <!--            <el-input v-model="temp.CheckNumber" placeholder="Account Number"/>-->
    <!--          </el-form-item>-->
    <!--        </template>-->

    <!--      </el-form>-->
    <!--      <div slot="footer" class="dialog-footer">-->
    <!--        <el-button @click="dialogPaymentFormVisible = false">{{ $t('table.cancel') }}</el-button>-->
    <!--        <el-button type="primary" @click="CreatePayment()">{{ $t('table.confirm') }}</el-button>-->
    <!--      </div>-->
    <!--    </el-dialog>-->

    <el-dialog :visible.sync="dialogFormVisibleReturn" title="Return Product">
      <el-table
        v-loading="listLoading"
        :key="tableKey"
        :data="temp"
        border
        fit
        highlight-current-row
        style="width: 100%"
        @sort-change="sortChange"
      >
        <el-table-column :label="$t('Product')" min-width="150px">
          <template slot-scope="scope">
            <el-input v-model="scope.row.product.name" disabled />
          </template>
        </el-table-column>
        <el-table-column
          :label="$t('Ordered Quantity')"
          min-width="100px"
          class="remove-dot"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.qty }}</span>
          </template>
        </el-table-column>
        <el-table-column
          :label="$t('Return Quantity')"
          min-width="100px"
          class="remove-dot"
        >
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.receive" />
            <!--<span>{{ scope.row.qty }}</span>-->
          </template>
        </el-table-column>
        <el-table-column
          :label="$t('Amount')"
          min-width="100px"
          class="remove-dot"
        >
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.unit_price" />
            <!--<span>{{ scope.row.qty }}</span>-->
          </template>
        </el-table-column>
        <el-table-column
          :label="$t('Received')"
          min-width="100px"
          class="remove-dot"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.total_received }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleReturn = false">{{
          $t("table.cancel")
        }}</el-button>
        <el-button type="primary" @click="createData()">{{
          $t("table.confirm")
        }}</el-button>
      </div>
    </el-dialog>
    <el-dialog
      :visible.sync="dialogPaymentFormVisible"
      :title="textMap[dialogStatus]"
      width="80%"
    >
      <template v-if="showPaymentForm">
        <el-form
          ref="dataForm"
          :inline="true"
          :rules="rules"
          :model="temp.paymentForm"
          label-position="top"
          class="demo-form-inline"
          label-width="100px"
          style="width: 400px; display: inline"
        >
          <!--{{temp}}-->
          <el-form-item label="Payment date">
            <el-date-picker
              type="date"
              placeholder="Payment date"
              v-model="temp.date"
            ></el-date-picker>
          </el-form-item>
          <!--          <el-form-item label="Total Buying Price">-->
          <!--            <el-input v-model="temp.buying_total" class="remove-dot"/>-->
          <!--          </el-form-item>-->
          <el-form-item label="Amount" prop="amount">
            <el-input
              v-model="temp.paymentForm.amount"
              :placeholder="
                temp.paymentForm.grand_total - temp.paymentForm.paid_amount
              "
              readonly=""
              class="remove-dot"
            />
          </el-form-item>
          <el-form-item label="Remarks" prop="Remarks">
            <el-input
              v-model="temp.paymentForm.Remarks"
              placeholder="Remarks"
              class="remove-dot"
            />
            <el-input
              v-model="temp.paymentForm.OurReference"
              type="hidden"
              style="display: none"
            />
            <el-input
              v-model="temp.paymentForm.YourReference"
              type="hidden"
              style="display: none"
            />
          </el-form-item>
          <!--{{temp.payment_method}}-->
          <el-form-item label="Payment Type" prop="payment_type">
            <el-select
              v-model="temp.paymentForm.payment_type"
              placeholder="Select Payment Type"
            >
              <el-option
                v-for="item in paymentMethods"
                :key="item.id"
                :label="item.title"
                :value="item.title"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="Bank Account" prop="NomAccount">
            <el-select
              v-model="temp.paymentForm.NomAccount"
              filterable
              placeholder="Chart of Accounts"
            >
              <RecursiveNominalRecord :node="{ ...chartOfAccount }" />
            </el-select>
          </el-form-item>

          <template v-if="temp.paymentForm.payment_method == 'Check'">
            <el-form-item label="Bank Name" prop="BankName">
              <el-input
                v-model="temp.paymentForm.BankName"
                placeholder="Bank Name"
              />
            </el-form-item>
            <el-form-item label="Account Name" prop="BankAccountName">
              <el-input
                v-model="temp.paymentForm.BankAccountName"
                placeholder="Account Name"
              />
            </el-form-item>
            <el-form-item label="Account Number" prop="BankAccountNumber">
              <el-input
                v-model="temp.paymentForm.BankAccountNumber"
                placeholder="Account Number"
              />
            </el-form-item>
            <el-form-item label="Check Number" prop="CheckNumber">
              <el-input
                v-model="temp.paymentForm.CheckNumber"
                placeholder="Account Number"
              />
            </el-form-item>
          </template>
        </el-form>
      </template>
      <div slot="footer" class="dialog-footer">
        <!--        {{temp.paymentForm}}-->
        <el-button @click="dialogPaymentFormVisible = false">{{
          $t("table.cancel")
        }}</el-button>
        <!--        <el-button v-if="showPaymentForm" type="primary" @click="showPaymentForm = false">Back</el-button>-->
        <el-button
          v-if="!showDeliverBtn"
          type="primary"
          @click="createData()"
          >{{ showPaymentForm ? "Receive Payment" : "Continue" }}</el-button
        >
        <el-button v-if="showDeliverBtn" type="primary" @click="onlyDeliver()"
          >Deliver</el-button
        >
      </div>
    </el-dialog>
    <el-dialog
      :visible.sync="dialogFormVisibleDeliver"
      title="Delivery"
      width="80%"
    >
      <template>
        <!--{{temp.warehouse_id}}-->
        <el-select
          v-model="myWarehouse"
          filterable
          placeholder="Select Warehouse"
          style="width: 220px; float: right; margin-bottom: 20px"
        >
          <el-option
            v-for="item in warehouses"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
        <!--{{temp}}-->
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="temp"
          border
          fit
          highlight-current-row
          style="width: 100%"
          @sort-change="sortChange"
        >
          <el-table-column :label="$t('Product')" min-width="150px">
            <template slot-scope="scope">
              <el-input v-model="scope.row.product.name" disabled />
            </template>
          </el-table-column>
          <el-table-column :label="$t('Sales Quantity')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.qty }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Total')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.sub_total }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Delivery Quantity')" min-width="150px">
            <template slot-scope="scope">
              <!--              <el-input v-model="scope.row.receive" :disabled="scope.row.qty==scope.row.total_received" @change="scope.row.receive = Math.max(Math.min(Math.round(scope.row.receive), 9), 0)" @input="handleQtyChange(scope.row)"/>-->
              <el-input-number
                v-model="scope.row.receive"
                :max="scope.row.qty"
                min="0"
                disabled
                @input="handleQtyChange(scope.row)"
              />
              <!--              <el-input-number v-model="scope.row.receive" max="5"/>-->
              <!--              <input v-model.range="scope.row.receive" type="number" min="4" max="10" @change="handleValueChange(scope.row, scope.row.receive)" @input="handleQtyChange(scope.row)">-->
              <!--<span>{{ scope.row.qty }}</span>-->
            </template>
          </el-table-column>
          <el-table-column :label="$t('Return Quantity')" min-width="150px">
            <template slot-scope="scope">
              <el-input v-model.number="scope.row.return_qty" disabled />
            </template>
          </el-table-column>
          <el-table-column :label="$t('Return Amount')" min-width="150px">
            <template slot-scope="scope">
              <el-input v-model.number="scope.row.returnAmount" disabled />
            </template>
          </el-table-column>
          <el-table-column :label="$t('Receive Amount')" min-width="150px">
            <template slot-scope="scope">
              <el-input v-model.number="scope.row.receiveAmount" disabled />
            </template>
          </el-table-column>
          <!--          <el-table-column :label="$t('Delivered')" min-width="150px">-->
          <!--            <template slot-scope="scope">-->
          <!--              <span>{{ scope.row.total_received }}</span>-->
          <!--            </template>-->
          <!--          </el-table-column>-->
        </el-table>
      </template>
      <div slot="footer" class="dialog-footer">
        <!--        {{temp.paymentForm}}-->
        <el-button @click="dialogFormVisibleDeliver = false">{{
          $t("table.cancel")
        }}</el-button>
        <el-button @click="onlyDeliver()">Deliver</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  getSales,
  getAllSales,
  receivePayment,
  getWarehouseByBranch,
  deliverProducts,
  getFilterByBranch,
  getFilterBy,
  ChangeAction,
  searchSalesByDate,
  deleteSale,
  getSalesInvoiceConfig,
} from "@/api/sales";
// import { getAllSalesMan } from '@/api/hr'
import {
  transactionHeadLineSales,
  getAllPaymentMethod,
  getNominalRecordByType,
} from "@/api/accounting";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils";
import CountTo from "vue-count-to";
import pagination from "laravel-vue-pagination";
import { getCustomers } from "../../api/sales";
import RecursiveNominalRecord from "../components/RecursiveNominalRecord";

import { mapGetters } from "vuex";
var moment = require("moment");
export default {
  name: "AllInvoice",
  components: { CountTo, pagination, RecursiveNominalRecord },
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
      nominalConfigAccountHead: {
        receivingAccount: 0,
      },
      salesConfigList: [],
      form: {
        receive_payment_date: "",
      },
      isRuleFormValidated: false,
      tableKey: 0,
      list: {},
      currentPage: null,
      chartOfAccount: {},
      statistic: {
        amount: 0,
        vat: 0,
        total: 0,
        discount: 0,
      },
      superAdmin: this.$store.getters.roles.includes("super_admin"),
      showPaymentForm: false,
      meta: {},
      links: {},
      paymentMethods: [],
      showDeliverBtn: false,
      myWarehouse: null,
      warehouses: null,
      branches: null,
      // salesmanLists: null,
      customerLists: null,
      status: null,
      isDue: false,
      filterColumn: {
        status: null,
        OurReference: null,
        customer_id: null,
        salesman_id: null,
        branch_id: null,
      },
      branch_id: "",
      statuses: [
        {
          id: 1,
          title: "Paid",
          val: "Paid",
        },
        {
          id: 1,
          title: "Partial Paid",
          val: "Partial Paid",
        },
        {
          id: 2,
          title: "Not Paid",
          val: "Not Paid",
        },
        {
          id: 3,
          title: "Accepted",
          val: "Accepted",
        },
        {
          id: 4,
          title: "Rejected",
          val: "Rejected",
        },
        {
          id: 5,
          title: "Due",
          val: "Due",
        },
      ],
      customer: null,
      salesman: null,
      orderNumbers: null,
      loading: false,
      orderNumber: null,
      results: null,
      selectedBranch: null,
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
      SumTotalAmount: 0,
      salesInvoiceConfigList: null,
      temp: {
        // paymentForm: {
        //   NomAccount: null
        // },
        id: undefined,
        importance: 1,
        remark: "",
        timestamp: new Date(),
        title: "",
        type: "",
        accepted_date: null,
      },
      filterDate: this.$store.getters.filterDate,
      dialogPaymentFormVisible: false,
      dialogFormVisible: false,
      dialogFormVisibleReturn: false,
      dialogFormVisibleDeliver: false,
      centerDialogVisible: false,
      dueDialogVisible: false,
      centerDialogVisibleReject: false,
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
        accepted_date: [
          {
            required: true,
            message: "Customer date is required",
            trigger: "blur",
          },
        ],
        amount: [
          { required: true, message: "Amount is required", trigger: "blur" },
        ],
        Remarks: [
          { required: true, message: "Remarks is required", trigger: "blur" },
        ],
        payment_method: [
          { required: true, message: "Remarks is required", trigger: "change" },
        ],
        BankName: [
          { required: true, message: "Bank Name is required", trigger: "blur" },
        ],
        BankAccountNumber: [
          {
            required: true,
            message: "Bank Account Number is required",
            trigger: "blur",
          },
        ],
        CheckNumber: [
          {
            required: true,
            message: "Check Number is required",
            trigger: "blur",
          },
        ],
        title: [
          { required: true, message: "title is required", trigger: "blur" },
        ],
        receive_payment_date: {
          required: true,
          message: "Date is required",
          trigger: "blur",
        },
      },
      downloadLoading: false,
    };
  },
  computed: {
    // ...mapGetters([
    //   'filterDate',
    //   'orderNumber',
    //   'salesman',
    //   'selectedBranch',
    //   'status',
    //   'customer'
    // ])
  },
  created() {
    this.getCustomerLists();
    this.getInvoiceConfigList();
    // this.init()
    // console.log('salesman ', this.salesman)
  },
  mounted() {
    this.init();
    setTimeout(() => {}, 2.5 * 1000);
    // this.filterDate = this.$store.getters.filterDate
    // this.salesman = this.$store.getters.salesman
    // this.selectedBranch = this.$store.getters.selectedBranch
    // this.status = this.$store.getters.status
    // this.customer = this.$store.getters.customer
  },
  methods: {
    init(page) {
      if (typeof page === "undefined") {
        page = 1;
      }
      if (this.$route.params && this.$route.params.status) {
        this.status = this.$route.params.status;
        this.status =
          this.status.charAt(0).toUpperCase() + this.status.slice(1);
        if (this.status === "Due") {
          this.isDue = true;
        }
        this.filterBy(page, "status", this.status);
        console.log("this.$route.params.id ", this.status);
      } else {
        console.log("this.$route.params.id not getting ", this.status);

        this.searchSalesByDate(page);
      }
    },
    handleCurrentChange(val) {
      console.log("next page " + this.meta.path + "?page=" + val);
    },
    getAllPaymentMethod() {
      getAllPaymentMethod().then((res) => {
        if (res.data.code === 200) {
          this.paymentMethods = res.data.data.payment_methods;
        }
      });
    },
    getNominalRecordByType() {
      this.listLoading = true;
      getNominalRecordByType(2).then((response) => {
        this.chartOfAccount = Array.isArray(response.data.data)
          ? response.data.data[0]
          : [];
        // console.log( ' now --------> ', response.data.data[0] )
        this.listLoading = false;
      });
    },
    getInvoiceConfigList() {
      this.listLoading = true;
      getSalesInvoiceConfig().then((response) => {
        // console.log('sales config list', response.data.data)
        this.salesInvoiceConfigList = response.data.data;
        const accountReceiveabe = this.salesInvoiceConfigList.find(
          (element) => element.item_name_value === "receivingAccount"
        );
        this.nominalConfigAccountHead.receivingAccount =
          accountReceiveabe.nominal_account_value;
        // console.log('ddddddddddddddddd',this.nominalConfigAccountHead.receivingAccount)
        this.listLoading = false;
      });
    },
    remoteMethod(query) {
      if (query !== "") {
        // this.listLoading = true
        setTimeout(() => {
          // this.loading = false
          getAllSales().then((response) => {
            this.results = response.data.data;
          });
          console.log("results " + this.results);
          this.orderNumbers = this.results.filter((item) => {
            return (
              item.OurReference.toLowerCase().indexOf(query.toLowerCase()) > -1
            );
          });
        }, 200);
      } else {
        this.orderNumbers = [];
      }
    },
    maxMin(min, max, data) {
      if (data < min || data > max) {
        data = data.slice(0, 2);
        console.log("splice");
      } else {
        console.log("okk" + data);
      }
    },
    searchSalesByDate(page) {
      if (typeof page === "undefined") {
        page = 1;
      }
      this.listLoading = true;
      // this.filterDate = this.$store.getters.filterDate
      this.orderNumber = this.$store.getters.orderNumber;
      this.salesman = this.$store.getters.salesman;
      this.selectedBranch = this.$store.getters.selectedBranch;
      this.status = this.$store.getters.status;
      this.customer = this.$store.getters.customer;
      this.$store.dispatch("setFilterDate", this.filterDate);
      if (this.status !== null) {
        this.filterBy(page, "status", this.status);
      } else if (this.orderNumber !== null) {
        this.filterBy(page, "OurReference", this.orderNumber);
      } else if (this.salesman !== null) {
        this.filterBy(page, "salesman_id", this.salesman);
      } else if (this.selectedBranch !== null) {
        this.filterBy(page, "branch_id", this.selectedBranch);
      } else if (this.customer !== null) {
        this.filterBy(page, "customer_id", this.customer);
      } else {
        console.log("--------------");
        searchSalesByDate(
          page,
          this.filterDate.start_date,
          this.filterDate.end_date,
          this.isDue
        ).then((response) => {
          this.list = response.data.data.sales;
          this.statistic = response.data.data.total;
          this.branches = response.data.data.branches;
          // this.clearOnlyFilter()
          setTimeout(() => {
            this.listLoading = false;
          }, 1.5 * 1000);
        });
      }
    },
    filterByBranch(branch) {
      this.salesman = null;
      this.orderNumber = null;
      this.salesman = null;
      this.status = null;
      this.customer = null;

      this.listLoading = true;
      getFilterByBranch(branch).then((response) => {
        this.list = response.data;
        this.statistic = response.data.total;
        this.branches = response.data.branches;
        setTimeout(() => {
          this.listLoading = false;
        }, 1.5 * 1000);
      });
      console.log(branch);
    },
    clearFilter() {
      this.orderNumber = null;
      this.salesman = null;
      this.selectedBranch = null;
      this.status = null;
      this.customer = null;

      this.$store.dispatch("clearFilter");
      this.searchSalesByDate();
    },
    clearOnlyFilter() {
      this.orderNumber = null;
      this.salesman = null;
      this.selectedBranch = null;
      this.status = null;
      this.customer = null;
    },
    filterBy(page, column, data) {
      if (data === "Due") {
        this.isDue = true;
      } else {
        this.isDue = false;
      }
      if (column === "OurReference") {
        this.selectedBranch = null;
        this.salesman = null;
        this.status = null;
        this.customer = null;
        this.$store.dispatch("setOrderNumber", data);
      }
      if (column === "salesman_id") {
        this.selectedBranch = null;
        this.orderNumber = null;
        this.status = null;
        this.customer = null;
        this.$store.dispatch("setSalesman", data);
      }
      if (column === "status") {
        this.selectedBranch = null;
        this.orderNumber = null;
        this.salesman = null;
        this.customer = null;
        this.$store.dispatch("setStatus", data);
      }
      if (column === "branch_id") {
        this.orderNumber = null;
        this.salesman = null;
        this.customer = null;
        this.status = null;
        this.$store.dispatch("setSelectedBranch", data);
      }
      if (column === "customer_id") {
        this.selectedBranch = null;
        this.orderNumber = null;
        this.salesman = null;
        this.status = null;
        this.$store.dispatch("setCustomer", data);
      }
      this.listLoading = true;
      const response = {
        column,
        data,
        filterDate: this.filterDate,
        isDue: this.isDue,
      };
      if (column === "OurReference") {
        response.filterDate = null;
      }
      getFilterBy(page, response).then((response) => {
        console.log(response.data.data.sales);
        this.list = response.data.data.sales;
        this.statistic = response.data.data.total;
        this.branches = response.data.data.branches;
        setTimeout(() => {
          this.listLoading = false;
        }, 1.5 * 1000);
      });
      // console.log(branch)
    },
    getSales(page) {
      if (typeof page === "undefined") {
        page = 1;
      }

      // this.$http.get('/categories?page=' + page)
      //   .then(response => {
      //     return response.json();
      //   }).then(data => {
      //   this.laravelData = data;
      // })
      this.listLoading = true;
      getSales(page).then((response) => {
        this.showPaymentForm = false;
        console.log("response.data.data", response.data.data);
        this.list = response.data.data.sales;
        this.statistic = response.data.data.total;
        this.branches = response.data.data.branches;
        // this.links = response.data.links
        // this.meta = response.data.meta
        setTimeout(() => {
          this.listLoading = false;
        }, 1.5 * 1000);
      });
    },
    // getEmployees() {
    //   getAllSalesMan().then(response => {
    //     this.salesmanLists = response.data.data
    //   })
    // },
    getCustomerLists() {
      getCustomers().then((response) => {
        this.customerLists = response.data.data.customer;
      });
    },
    getWarehouseByBranch(branch) {
      this.listLoading = true;
      getWarehouseByBranch(branch).then((response) => {
        this.warehouses = response.data.data;
        this.myWarehouse = this.warehouses[0].id;
        setTimeout(() => {
          this.listLoading = false;
        }, 1.5 * 1000);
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
        // paymentForm: {
        //   NomAccount: null
        // },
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
    handleQtyChange(row) {
      row.return_qty = row.qty - row.receive;
      row.returnAmount = row.unit_price * row.return_qty;
      row.receiveAmount = row.unit_price * row.receive;
      const that = this;
      that.temp.paymentForm.amount = 0;
      that.SumTotalAmount = 0;
      console.log("calling...");
      that.temp.map(function (product) {
        that.temp.paymentForm.amount += product.unit_price * product.receive;
        that.SumTotalAmount += product.unit_price * product.receive;
      });
    },
    handleValueChange() {
      console.log("calling...");
      // const that = this
      // this.temp.paymentForm.amount = 0
      // this.temp.map(function(product) {
      //   that.SumTotalAmount += product.unit_price * product.receive
      // })
    },
    handleCreateDeliver(row) {
      console.log("row.branch_id " + row.branch_id);
      this.branch_id = row.branch_id;
      if (row.branch_id) {
        this.getWarehouseByBranch(row.branch_id);
      }
      // row.details =
      this.temp = row.details.map(function (row) {
        row.receive = row.total_received;
        row.returnQty = row.qty - row.receive;
        row.returnAmount = row.unit_price * row.returnQty;
        row.receiveAmount = row.unit_price * row.receive;
        // that.temp.paymentForm.amount = 0
        // that.temp.map(function(product) {
        //   that.temp.paymentForm.amount += product.unit_price * product.receive
        // })
        return row;
      });
      this.temp.paymentForm = row;
      this.dialogStatus = "Deliver";
      this.dialogFormVisibleDeliver = true;
      this.showDeliverBtn = true;
    },
    handleCreateReturn(row) {
      // this.getWarehouseByBranch(row.branch_id)
      this.temp = row.details;
      this.dialogFormVisibleReturn = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },
    createData() {
      const that = this;
      that.temp.paymentForm.amount = 0;
      that.temp.map(function (product) {
        that.temp.paymentForm.amount += product.unit_price * product.receive;
      });
      // console.log('that.temp.paymentForm', JSON.stringify(that.temp.paymentForm))
      const cart_total = this.temp.paymentForm.amount;
      const discount_amount =
        this.temp.paymentForm.amount * (this.temp.paymentForm.discount / 100);
      this.temp.paymentForm.amount =
        this.temp.paymentForm.amount - discount_amount;
      this.temp.paymentForm.discount_amount = discount_amount;
      this.temp.paymentForm.cart_total = cart_total;
      this.temp.paymentForm.details = [];
      console.log("this.temp ", this.temp);
      // this.temp.map(function(detail) {
      //   that.temp.paymentForm.details.push({
      //     id: detail.id
      //   })
      // })
      this.temp.paymentForm.details = this.temp;

      this.showPaymentForm = true;
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          this.CreateOnlyPayment(this.temp.paymentForm);
          this.showDeliverBtn = true;
          this.$notify({
            title: "Completed",
            message: "Payment Received",
            type: "success",
            duration: 2000,
          });
        }
      });
    },
    onlyDeliver() {
      const response = {
        extra: {
          warehouse_id: this.myWarehouse,
          branch_id: this.branch_id,
        },
        items: this.temp,
      };
      deliverProducts(response).then((res) => {
        if (res.data.code === 200) {
          this.init();
          this.dialogFormVisibleDeliver = false;
          if (this.dialogPaymentFormVisible) {
            this.dialogPaymentFormVisible = false;
          }
          this.$notify({
            title: "Completed",
            message: res.data.message,
            type: "success",
            duration: 2000,
          });
        } else if (res.data.code === 201) {
          this.$confirm(
            "Not enough quantity, Do you want to continue? ",
            "Warning",
            {
              confirmButtonText: "OK",
              cancelButtonText: "Cancel",
              type: "warning",
            }
          )
            .then(() => {
              response.forced = true;
              deliverProducts(response).then((res) => {
                if (res.data.code === 200) {
                  this.init();
                  this.dialogFormVisibleDeliver = false;
                  if (this.dialogPaymentFormVisible) {
                    this.dialogPaymentFormVisible = false;
                  }
                  this.$notify({
                    title: "Completed",
                    message: res.data.message,
                    type: "success",
                    duration: 2000,
                  });
                } else {
                  this.$notify({
                    title: "Error",
                    message: res.data.message,
                    type: "error",
                    duration: 2000,
                  });
                }
              });
            })
            .catch(() => {
              this.$message({
                type: "info",
                message: "Action canceled",
              });
            });
        } else {
          this.$notify({
            title: "Error",
            message: res.data.message,
            type: "error",
            duration: 2000,
          });
        }
      });
    },
    handleAddPayment(row) {
      // console.log('dddrwwwwwwwwww', row)
      // console.log('sdf config', this.salesInvoiceConfigList)
      this.branch_id = row.branch_id;
      if (row.branch_id) {
        this.getWarehouseByBranch(row.branch_id);
      }
      // row.details =
      this.temp = row.details.map(function (row) {
        row.receive = 0;
        row.returnQty = row.qty - row.receive;
        row.return_qty = row.qty - row.receive;
        row.returnAmount = row.unit_price * row.returnQty;
        row.receiveAmount = row.unit_price * row.receive;
        // that.temp.paymentForm.amount = 0
        // that.temp.map(function(product) {
        //   that.temp.paymentForm.amount += product.unit_price * product.receive
        // })
        return row;
      });
      this.temp.paymentForm = row;
      // const receivingAccount = this.salesInvoiceConfigList.find(element => element.item_name_value === 'bankAccount')
      // console.log('receiving account',receivingAccount)
      // this.temp.paymentForm.NomAccount = receivingAccount.nominal_account_value
      this.dialogStatus = "Receive Payment";
      this.dialogPaymentFormVisible = true;
      this.showPaymentForm = true;
      // this.form.receive_payment_date = null
      this.form.receive_payment_date = this.$store.getters.createInvoiceDate;
      this.temp.date = this.$store.getters.createInvoiceDate;
      // console.log('date of payment',this.form.receive_payment_date)
      this.showDeliverBtn = false;
      this.$nextTick(() => {
        this.$refs["ruleForm"].clearValidate();
      });
    },
    handleAddPayment1(row) {
      this.temp = Object.assign({}, row); // copy obj
      // this.temp.amount = row.details.map(function(row) {
      //   row.receive = 0
      //   row.returnQty = row.qty - row.receive
      //   row.returnAmount = row.unit_price * row.returnQty
      //   row.receiveAmount = row.unit_price * row.receive
      //   that.temp.paymentForm.amount = 0
      //
      //   return row
      // })
      const that = this;
      that.temp.amount = 0;
      that.temp.details.map(function (product) {
        that.temp.amount += product.unit_price * product.total_received;
      });
      this.dialogStatus = "addPayment";
      this.dialogPaymentFormVisible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },
    handleAccept(row) {
      this.temp = Object.assign({}, row); // copy obj
      this.dialogStatus = "addPayment";
      this.centerDialogVisible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },
    handleDueDeliver(row) {
      this.temp = Object.assign({}, row); // copy obj
      this.dialogStatus = "Due Delivery";
      this.dueDialogVisible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },
    handleReject(row) {
      this.temp = Object.assign({}, row); // copy obj
      this.dialogStatus = "addPayment";
      this.centerDialogVisibleReject = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },

    CreatePayment() {
      // var data = '{' +
      //     '"id":"' + this.temp.id + '",' +
      //     '"method":' + this.temp.payment_method + ',' +
      //     '"TransactionType":"3",' + // TransactionType sales
      //     '"OurReference":"' + this.temp.OurReference + '",' +
      //     '"YourReference":"' + this.temp.YourReference + '",' +
      //     '"date":"' + this.temp.date + '",' +
      //     '"BankName":"' + this.temp.BankName + '",' +
      //     '"BankAccountName":"' + this.temp.BankAccountName + '",' +
      //     '"BankAccountNumber":"' + this.temp.BankAccountNumber + '",' +
      //     '"CheckNumber":"' + this.temp.CheckNumber + '",' +
      //     '"Remarks":"' + this.temp.Remarks + '",' +
      //     '"Description":"' + this.temp.payment_method + '",' +
      //     '"buying_total":"' + this.temp.buying_total + '",' +
      //     '"amount":"' + this.temp.amount + '"}'
      // console.log('data lllllllllllllll',data)
      const payload = this.temp;
      payload.method = this.temp.payment_method;
      payload.TransactionType = 3;
      payload.Description = this.temp.payment_method;
      transactionHeadLineSales(payload).then((response) => {
        if (response.data.success === true) {
          receivePayment(payload).then(() => {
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
    CreateOnlyPayment(payment) {
      // var data = '{' +
      //     '"id":"' + payment.id + '",' +
      //     '"payment_type":"' + payment.payment_type + '",' +
      //     '"NomAccount":"' + payment.NomAccount + '",' +
      //     '"TransactionType":"3",' + // TransactionType sales
      //     '"OurReference":"' + payment.OurReference + '",' +
      //     '"YourReference":"' + payment.YourReference + '",' +
      //     '"date":"' + payment.date + '",' +
      //     '"BankName":"' + payment.BankName + '",' +
      //     '"BankAccountName":"' + payment.BankAccountName + '",' +
      //     '"BankAccountNumber":"' + payment.BankAccountNumber + '",' +
      //     '"CheckNumber":"' + payment.CheckNumber + '",' +
      //     '"Remarks":"' + payment.Remarks + '",' +
      //     '"Description":"' + payment.payment_method + '",' +
      //     '"buying_total":"' + payment.buying_total + '",' +
      //     '"cart_total":"' + payment.cart_total + '",' +
      //     '"discount_amount":"' + payment.discount_amount + '",' +
      //     '"details":' + payment.details + ',' +
      //     '"receive_payment_date":"' + this.form.receive_payment_date + '",' +
      //     '"amount":"' + payment.amount + '"}'
      payment.receive_payment_date = this.form.receive_payment_date;
      payment.account_receive = this.nominalConfigAccountHead.receivingAccount;
      transactionHeadLineSales(payment).then((response) => {
        if (response.data.code === 200) {
          receivePayment(payment).then(() => {
            this.init();
          });
          // console.log('resp' + response.data.success)
          // setTimeout(() => {
          //   this.listLoading = false
          //   // this.dialogPaymentFormVisible = true
          // }, 1.5 * 1000)
        }
      });
    },
    deleteSale(row) {
      this.$confirm("Do you want to delete?", "Warning", {
        confirmButtonText: "OK",
        cancelButtonText: "Cancel",
        type: "warning",
      })
        .then(() => {
          deleteSale(row.id).then((response) => {
            this.clearFilter();
            this.$notify({
              title: "Completed",
              message: "Delete completed",
              type: "success",
              duration: 2000,
            });
          });
        })
        .catch(() => {
          this.$notify({
            title: "Canceled",
            message: "Delete Canceled",
            type: "success",
            duration: 2000,
          });
        });
    },
    ChangeAction(action) {
      if (this.temp.accepted_date === undefined) {
        this.temp.accepted_date = null;
        var data =
          "{" +
          '"id":"' +
          this.temp.id +
          '",' +
          '"date":"' +
          this.temp.accepted_date +
          '",' +
          '"status":"' +
          action +
          '"}';
        ChangeAction(data).then((response) => {
          if (response.data.success === true) {
            this.getSales();
            if (action === "Rejected") {
              this.centerDialogVisibleReject = false;
            } else {
              this.centerDialogVisible = false;
              this.$router.push({
                path: this.redirect || "/sales/sales-list/view/" + this.temp.id,
              });
            }
            this.$notify({
              title: "Completed",
              message: "Success",
              type: "success",
              duration: 2000,
            });
          }
        });
      } else {
        this.$refs["dataForm"].validate((valid) => {
          if (valid) {
            var data =
              "{" +
              '"id":"' +
              this.temp.id +
              '",' +
              '"date":"' +
              this.temp.accepted_date +
              '",' +
              '"status":"' +
              action +
              '"}';
            ChangeAction(data).then((response) => {
              if (response.data.success === true) {
                this.getSales();
                if (action === "Rejected") {
                  this.centerDialogVisibleReject = false;
                } else {
                  this.centerDialogVisible = false;
                  this.$router.push({
                    path:
                      this.redirect || "/sales/sales-list/view/" + this.temp.id,
                  });
                }
                this.$notify({
                  title: "Completed",
                  message: "Success",
                  type: "success",
                  duration: 2000,
                });
              }
            });
          }
        });
      }
    },
    handleUpdate(row) {
      this.temp = Object.assign({}, row); // copy obj
      this.dialogStatus = "update";
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },
    handleDelete(row) {
      this.$notify({
        title: "Completed",
        message: "Deleted",
        type: "success",
        duration: 2000,
      });
      const index = this.list.indexOf(row);
      this.list.splice(index, 1);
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
.mr-top-10 {
  margin-top: 27px;
}
.remove-dot {
  width: auto !important;
}
.el-input-number--medium {
  width: 100%;
  line-height: 34px;
}
.form-date-picker .el-form-item__error {
  left: 50px !important;
}
</style>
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
</style>
