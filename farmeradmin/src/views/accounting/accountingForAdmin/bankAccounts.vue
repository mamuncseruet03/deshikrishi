<template>
  <div>

    <div class="filter-container">
      <span>Select Merchant: </span>
      <adminselectmerchant @change="merhantselected" :working="working"></adminselectmerchant>
      <el-button v-if="merchantselected_id > 0" class="filter-item" style="float: right;" type="primary" icon="el-icon-plus" @click="handleCreate2">Add Product</el-button>
      <div style="width: 300px;float:right;margin-right: 4px;" class="filter-item">
      <el-input clearable v-if="merchantselected_id > 0" :placeholder="$t('table.title')" v-model="search"  @keyup.enter.native="getProduct()" @clear="ClearSearch()">
        <el-button slot="append" v-waves  type="primary" icon="el-icon-search" @click="getProduct()">{{ $t('table.search') }}</el-button>
      </el-input>
      </div>
    </div>

    

    <h1 v-if="merchantselected_id > 0" class="contents-header__title" style="padding: 20px;">{{ $t('accBankAccounts.title') }}</h1>
    <p v-if="merchantselected_id > 0" class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('accBankAccounts.tag') }}</p>

    <el-card v-if="merchantselected_id > 0" class="box-card">
      <div slot="header" class="clearfix">

        <el-tabs v-model="activeName" @tab-click="handleClickTab">
          <el-tab-pane :label="$t('accBankAccounts.title')" name="first">
            <div class="text item">
              <el-card class="box-card">
                <div slot="header" class="clearfix">
                  <span style="color: #686868; font-size: 13px; font-weight: 400; padding-right: 15px;" type="text"><i
                      class="el-icon-info" style="padding-right: 10px"></i>
                    {{ $t('accBankAccounts.tab1Det1') }}
                  </span>
                  
                  <!-- <el-button style="float: right; padding: 13px 15px" icon="el-icon-search">Operation button</el-button> -->
                  <el-button class="background_color_button" v-if="device !== 'mobile'" style="float: right; padding: 13px 15px;"
                    icon="el-icon-circle-plus" @click="addcash_accountHandle()">{{ $t('accBankAccounts.tab1Det3') }}</el-button>
                  <el-button class="background_color_button" v-if="device !== 'mobile'" style="float: right; padding: 13px 15px;"
                    icon="el-icon-circle-plus" @click="addbankaccountHandle()">{{ $t('accBankAccounts.tab1Det2')
                    }}</el-button>
                  
                  <el-button class="background_color_button" v-if="device == 'mobile'" style="float: left;margin-top: 15px; padding: 13px 15px;"
                    icon="el-icon-circle-plus" @click="addcash_accountHandle()">{{ $t('accBankAccounts.tab1Det3') }}</el-button>
                  <el-button class="background_color_button" v-if="device == 'mobile'" style="float: left; margin-top: 15px;padding: 13px 15px;"
                    icon="el-icon-circle-plus" @click="addbankaccountHandle()">{{ $t('accBankAccounts.tab1Det2')
                    }}</el-button>
                </div>
                <el-table :data="bank_accounts">
                  <el-table-column min-width="100px" :label="$t('accBankAccounts.BankName')">
                    <template slot-scope="scope">{{ scope.row.BankName }}, {{ scope.row.Branch }} Branch</template>
                  </el-table-column>

                  <el-table-column min-width="120px" :label="$t('accBankAccounts.AccountName')">
                    <template slot-scope="scope">{{ scope.row.BankAccountName }}</template>
                  </el-table-column>
                  <el-table-column min-width="135px" :label="$t('accBankAccounts.AccountNumber')">
                    <template slot-scope="scope">{{ scope.row.AccountNumber }}</template>
                  </el-table-column>
                  <el-table-column min-width="135px" :label="$t('accBankAccounts.NominalAccount')">
                    <template slot-scope="scope">{{ scope.row.nominal_account.Description }}</template>
                  </el-table-column>
                  <el-table-column min-width="120px" :label="$t('accBankAccounts.AccountType')">
                    <template slot-scope="scope">{{ getbankaccounttype(scope.row.AccountType) }}</template>
                  </el-table-column>
                  <el-table-column min-width="100px" :label="$t('accBankAccounts.Action')">
                    <template slot-scope="scope">
                      <el-button size="mini" @click="updatebankaccountHandle(scope.row)">Edit</el-button>
                    </template>
                  </el-table-column>
                </el-table>
                <div class="text item">
                  <el-empty :description="$t('accBankAccounts.tab1Det4')"></el-empty>
                </div>
              </el-card>
            </div>
            <el-pagination style="margin-top: 20px" small layout="prev, pager, next" :total="10">
            </el-pagination>
          </el-tab-pane>

          <el-tab-pane :label="$t('accBankAccounts.tabHeader2')" name="second">
            <div class="text item">
              <el-card class="box-card">
                <div slot="header" class="clearfix">
                  <el-button class="background_color_button" style="height: 100px;margin-bottom: 10px;"
                    icon="el-icon-circle-plus">
                    <br />
                    {{ $t('accBankAccounts.tab2Det1') }}
                  </el-button>
                  <br />
                  <el-button class="" style=" color: gray; font-size: 16px;font-weight: 500;padding-right: 15px;" type="text"><i
                      class="el-icon-s-grid button_tex_color" style="padding-right: 10px"></i>
                    {{ $t('accBankAccounts.tab2Det2') }}
                  </el-button>

                  <el-col style="width: 95px; float: right; margin-bottom: 25px"><el-button class="filter-item background_color_button"
                      style="border-style: solid;padding: 13px;">
                      <el-col :span="12">
                        <el-dropdown trigger="click">
                          <span style="color: white;">
                            {{ $t('accBankAccounts.tab2Det3') }}
                            <i class="el-icon-caret-bottom el-icon--right"></i>
                          </span>
                          <el-dropdown-menu slot="dropdown">
                            <el-dropdown-item icon="el-icon-circle-plus"><samp style="color: gray">{{
                              $t('accBankAccounts.tab2Det1') }}</samp></el-dropdown-item>
                            <el-dropdown-item icon="el-icon-download"><samp style="color: gray">{{
                              $t('accBankAccounts.tab2Det5') }}</samp></el-dropdown-item>
                          </el-dropdown-menu>
                        </el-dropdown>
                      </el-col>
                    </el-button></el-col>
                </div>
                <div class="text item">
                  <el-empty :description="$t('accBankAccounts.tab2Det4')"></el-empty>
                </div>
              </el-card>
            </div>
            <el-pagination style="margin-top: 20px" small layout="prev, pager, next" :total="10">
            </el-pagination>
          </el-tab-pane>
          <el-tab-pane :label="$t('accBankAccounts.tabHeader3')" name="third">
            <el-empty :description="$t('accBankAccounts.tab3Det2')"></el-empty>
          </el-tab-pane>
          <el-tab-pane :label="$t('accBankAccounts.tabHeader4')" name="fourth">
            <div class="text item">
              <el-card class="box-card">
                <div v-if="device !== 'mobile'" class="clearfix">
                  <el-button class="background_color_button" style="font-size: 16px;font-weight: 500;padding-right: 15px;"
                    @click="addcreditaccountHandle()">
                    {{ $t('accBankAccounts.tab4Det1') }}
                  </el-button>

                  <el-button class="background_color_button" style="font-size: 16px;font-weight: 500;padding-right: 15px;float: right;">
                    {{ $t('accBankAccounts.tab4Det2') }}
                  </el-button>
                </div>

                <div v-if="device == 'mobile'" class="clearfix" style=" ">
                  <el-button class="background_color_button"
                    style="font-size: 16px;font-weight: 500; margin-left: 0px; margin-bottom: 15px;"
                    @click="addcreditaccountHandle()">
                    {{ $t('accBankAccounts.tab4Det1') }}
                  </el-button>

                  <el-button class="background_color_button" style="font-size: 16px;font-weight: 500; margin-left: 0px;">
                    {{ $t('accBankAccounts.tab4Det2') }}
                  </el-button>
                </div>

                <el-table :data="credit_accounts">
                  <el-table-column min-width="110px" :label="$t('accBankAccounts.RelatedBank')">
                    <template slot-scope="scope">{{ scope.row.BankName }}, {{ scope.row.Branch }} Branch</template>
                  </el-table-column>
                  <el-table-column min-width="90px" :label='$t("accBankAccounts.CardType")'>
                    <template slot-scope="scope">{{ scope.row.AccountType }}</template>
                  </el-table-column>
                  <el-table-column min-width="115px" :label="$t('accBankAccounts.HollderName')">
                    <template slot-scope="scope">{{ scope.row.BankAccountName }}</template>
                  </el-table-column>
                  <el-table-column min-width="110px" :label="$t('accBankAccounts.CardNumber')">
                    <template slot-scope="scope">{{ scope.row.AccountNumber }}</template>
                  </el-table-column>
                  <el-table-column min-width="135px" :label="$t('accBankAccounts.NominalAccount')">
                    <template slot-scope="scope">{{ scope.row.nominal_account.Description +
                      '[' + scope.row.nominal_account.Code + ']' }}</template>
                  </el-table-column>
                  <el-table-column :label="$t('accBankAccounts.Action')">
                    <template slot-scope="scope">
                      <el-button size="mini" @click="updatecreditaccountHandle(scope.row)">Edit</el-button>
                    </template>
                  </el-table-column>
                </el-table>
                <div class="text item">
                  <el-row style="background-color: #f7f5f5; margin-top: 20px">
                    <el-col :span="24">
                      <div class="grid-content bg-purple-dark" style="padding: 5px; display: flex; overflow:auto">
                        <span style="margin-right: 150px; min-width: 80px; font-size: 12px">{{
                          $t('accBankAccounts.tab4Det3') }}</span>
                        <span style="margin-right: 20px; font-size: 12px; min-width: 120px;">{{
                          $t('accBankAccounts.tab4Det4') }} <i class="el-icon-warning"></i></span>
                        <span style="margin-right: 100px; font-size: 12px; min-width: 100px;">{{
                          $t('accBankAccounts.tab4Det5') }}</span>
                        <span style="margin-right: 20px; font-size: 12px; min-width: 130px;">{{
                          $t('accBankAccounts.tab4Det6') }} <i class="el-icon-warning"></i></span>
                        <span style="margin-right: 100px; font-size: 12px; min-width: 120px;">{{
                          $t('accBankAccounts.tab4Det7') }}</span>
                        <span style="margin-right: 100px; font-size: 12px; min-width: 130px;">{{
                          $t('accBankAccounts.tab4Det8') }}</span>
                        <span style="font-size: 12px">{{ $t('table.status') }}</span>
                      </div>
                    </el-col>
                  </el-row>

                  <el-row style="margin-top: 30px" :gutter="24">
                    <el-col :span="12" :offset="8">

                      <div class="demo-image__placeholder" style=" max-width: 350px;">
                        <div class="block">
                          <span class="demonstration"></span>
                          <el-image :src="src"></el-image>
                          <!-- <el-image src="../img/credit_card_empty.dcb286a46ebc6f1e0202.png"></el-image> -->
                        </div>
                      </div>

                      <div class="grid-content bg-purple-dark" style="padding: 5px">
                        <h1 class="vb-sectionTitle">
                          {{ $t('accBankAccounts.tab4Det9') }}
                        </h1>

                        <p class="vb-paragraph" style="max-width: 350px; text-align: center">
                          {{ $t('accBankAccounts.tab4Det10') }}
                        </p>
                      </div>
                    </el-col>
                  </el-row>

                  <el-row style="margin-top: 20px; overflow: auto; display: flex" :gutter="24">
                    <el-col style="width: 340px;" :span="4" :offset="6">
                      <div class="grid-content bg-purple-dark"
                        style="padding: 1.5rem;background-color: #f7f5f5;border-radius: 5px;">
                        <h1 class="vb-sectionTitle" style="text-align: center">
                          {{ $t('accBankAccounts.tab4Det11') }}
                        </h1>

                        <p class="vb-paragraph" style="max-width: 350px; text-align: center">
                          {{ $t('accBankAccounts.tab4Det12') }}
                        </p>

                        <el-button style="">{{ $t('accBankAccounts.tab4Det13') }}</el-button>
                      </div>
                    </el-col>

                    <el-col :span="4" :offset="0"
                      style="width: 330px;border-radius: 5px;padding: 1.5rem;background-color: #f7f5f5;">
                      <div class="grid-content bg-purple-dark" style="align-items: center">
                        <h1 class="vb-sectionTitle" style="text-align: center">
                          {{ $t('accBankAccounts.tab4Det14') }}
                        </h1>

                        <p class="vb-paragraph" style="max-width: 350px; text-align: left">
                          {{ $t('accBankAccounts.tab4Det15') }}
                        </p>

                        <el-button style="">{{ $t('accBankAccounts.tab4Det16') }}
                          <i class="el-icon-top-right"></i></el-button>
                      </div>
                    </el-col>
                  </el-row>
                </div>
              </el-card>
            </div>
          </el-tab-pane>

          <el-tab-pane :label="$t('accBankAccounts.tabHeader5')" name="five">

            <div class="text item">
              <el-card class="box-card">
                <div v-if="device !== 'mobile'" class="clearfix">
                  <el-button class="background_color_button" style="font-size: 16px;font-weight: 500;padding-right: 15px;">
                    {{ $t('accBankAccounts.tab5Det1') }}
                  </el-button>

                  <el-button class="background_color_button" style="font-size: 16px;font-weight: 500;padding-right: 15px;float: right;">
                    {{ $t('accBankAccounts.tab5Det2') }}
                  </el-button>
                  <el-button class="background_color_button" style="font-size: 16px;font-weight: 500;padding-right: 15px;float: right;">
                    {{ $t('accBankAccounts.tab5Det3') }} <i class="el-icon-top-right"></i>
                  </el-button>

                </div>
                <div v-if="device == 'mobile'" class="clearfix">
                  <el-button
                  class="background_color_button" style="font-size: 16px;font-weight: 500;margin-left: 0px;margin-bottom: 15px;">
                    {{ $t('accBankAccounts.tab5Det1') }}
                  </el-button>

                  <el-button
                  class="background_color_button" style="font-size: 16px;font-weight: 500;margin-left: 0px;margin-bottom: 15px;">
                    {{ $t('accBankAccounts.tab5Det2') }}
                  </el-button>
                  <el-button class="background_color_button" style="font-size: 16px;font-weight: 500;margin-left: 0px;">
                    {{ $t('accBankAccounts.tab5Det3') }} <i class="el-icon-top-right"></i>
                  </el-button>

                </div>



                <div class="text item">
                  <el-row style="background-color: #f7f5f5; margin-top: 20px">
                    <el-col :span="24">
                      <!-- <div class="grid-content bg-purple-dark" style="padding: 5px; display: flex; overflow: auto;">
                        <span style="margin-right: 150px; font-size: 12px; min-width: 80px;">{{
                          $t('accBankAccounts.tab5Det4') }}</span>
                        <span style="margin-right: 20px; font-size: 12px; min-width: 110px;">{{
                          $t('accBankAccounts.tab5Det5') }}</span>
                        <span style="margin-right: 100px; font-size: 12px; min-width: 130px;">{{
                          $t('accBankAccounts.tab5Det6') }}</span>
                        <span style="font-size: 12px; min-width: 90px;">{{ $t('table.status') }}</span>
                      </div> -->
                      <div class="grid-content bg-purple-dark">
                        <el-table :data="tableData" style="width: 100%;">
                          <el-table-column prop="date" :label="$t('accBankAccounts.tab5Det4')" min-width="120px">
                          </el-table-column>
                          <el-table-column prop="name" :label="$t('accBankAccounts.tab5Det5')" min-width="150px">
                          </el-table-column>
                          <el-table-column prop="address" min-width="190px" :label="$t('accBankAccounts.tab5Det6')">
                          </el-table-column>
                          <el-table-column prop="address" min-width="100px" :label="$t('table.status')">
                          </el-table-column>
                        </el-table>
                      </div>

                    </el-col>
                  </el-row>

                  <!-- <el-row style="margin-top: 30px" :gutter="24">
                    <el-col :span="14" :offset="4">
                      
                      <el-col :span="14" :offset="8">
                      <div class="demo-image__placeholder"  style="">
                        <div class="block">
                          <span class="demonstration"></span>
                          <el-image :src="src2"></el-image>
                        </div>
                      </div>
                    </el-col>

                      <div
                        class="grid-content bg-purple-dark"
                        style="padding: 5px"
                      >
                        <h1 class="vb-sectionTitle" style=" text-align: center;">
                          {{ $t('accBankAccounts.tab5Det7') }}
                        </h1>
                        <p
                          class="vb-paragraph"
                          style=" text-align: center"
                        >
                        {{ $t('accBankAccounts.tab5Det8') }}
                        </p>
                      </div>

                      <el-col :span="20" :offset="9">
                      <el-button style="background-color: #285ac8; color: #fff; font-weight: bold;">{{ $t('accBankAccounts.tab5Det9') }}</el-button>
                    </el-col> <br><br>
                    


                    <p
                          class="vb-paragraph"
                          style=" text-align: center"
                        >
                        {{ $t('accBankAccounts.tab5Det10') }}
                        </p>

                        <p
                          class="vb-paragraph"
                          style=" text-align: center"
                        >
                        {{ $t('accBankAccounts.tab5Det11') }} <i class="el-icon-top-right"></i>
                        </p>

                    </el-col>
                  </el-row> -->


                  <el-row style="margin-top: 30px" :gutter="24">
                    <el-col>

                      <div style=" align-items: center; float: center; text-align: center;">

                        <el-image :src="src2"></el-image>

                        <h1 class="vb-sectionTitle">
                          {{ $t('accBankAccounts.tab5Det7') }}
                        </h1>
                        <p class="vb-paragraph">
                          {{ $t('accBankAccounts.tab5Det8') }}
                        </p>

                        <el-button class="background_color_button"
                          style="font-weight: bold; margin-bottom: 15px;">{{
                            $t('accBankAccounts.tab5Det9') }}</el-button>

                        <p class="vb-paragraph">
                          {{ $t('accBankAccounts.tab5Det10') }}
                        </p>

                        <p class="vb-paragraph">
                          {{ $t('accBankAccounts.tab5Det11') }} <i class="el-icon-top-right"></i>
                        </p>

                      </div>

                    </el-col>
                  </el-row>



                </div>
              </el-card>
            </div>

          </el-tab-pane>
          <el-tab-pane :label="$t('accBankAccounts.tabHeader6')" name="six">
            <div class="text item">
              <el-card class="box-card">
                <div v-if="device !== 'mobile'" class="clearfix">
                  <el-button class="background_color_button" style="font-size: 16px;font-weight: 500;padding-right: 15px;"
                    @click="addcashassetaccountHandle()">
                    {{ $t('accBankAccounts.tab6Det1') }}
                  </el-button>
                  <el-button class="background_color_button" style="font-size: 16px;font-weight: 500;padding-right: 15px;"
                    @click="addcashliableaccountHandle()">
                    {{ $t('accBankAccounts.tab6Det2') }}
                  </el-button>

                  <el-button class="background_color_button" style="font-size: 16px;font-weight: 500;padding-right: 15px;float: right;">
                    {{ $t('accBankAccounts.tab6Det3') }}
                  </el-button>            
                </div>

                <div v-if="device == 'mobile'" class="clearfix" style=" overflow: auto;">
                  <el-button class="background_color_button" style="font-size: 16px;font-weight: 500; margin-left: 0px; margin-bottom: 15px;"
                    @click="addcashassetaccountHandle()">
                    {{ $t('accBankAccounts.tab6Det1') }}
                  </el-button>
                  <el-button class="background_color_button" style="font-size: 16px;font-weight: 500; margin-left: 0px; margin-bottom: 15px;"
                    @click="addcashliableaccountHandle()">
                    {{ $t('accBankAccounts.tab6Det2') }}
                  </el-button>

                  <el-button class="background_color_button" style="font-size: 16px;font-weight: 500; margin-left: 0px; margin-bottom: 15px;">
                    {{ $t('accBankAccounts.tab6Det3') }}
                  </el-button>            
                </div>


                <el-table :data="cashother_accounts">
                    <el-table-column min-width="110px" :label="$t('accBankAccounts.AccountName')">
                      <template slot-scope="scope">{{ scope.row.BankAccountName }}</template>
                    </el-table-column>
                    <el-table-column min-width="110px" :label="$t('accBankAccounts.Accounttype')">
                      <template slot-scope="scope">{{ getcashtype(scope.row.bank_type) }}</template>
                    </el-table-column>

                    <el-table-column :label="$t('accBankAccounts.Action')">
                      <template slot-scope="scope">
                        <el-button size="mini" @click="updatecashaccountHandle(scope.row)">Edit</el-button>
                      </template>
                    </el-table-column>
                  </el-table>

                <div class="text item">
                  <el-row style="background-color: #f7f5f5; margin-top: 20px">
                    <el-col :span="24">
                      <!-- <div class="grid-content bg-purple-dark" style="padding: 5px; display: flex; overflow: auto;">
                        <span style="margin-right: 150px; font-size: 12px">{{ $t('accBankAccounts.tab6Det4') }}</span>
                        <span style="margin-right: 20px; font-size: 12px">{{ $t('accBankAccounts.tab6Det5') }}</span>
                        <span style="margin-right: 100px; font-size: 12px">{{ $t('accBankAccounts.tab6Det6') }}</span>
                        <span style="font-size: 12px">{{ $t('table.status') }}</span>
                      </div> -->
                      <el-table
      :data="tableData"
      style="width: 100%">
      <el-table-column
        prop="date"
        :label="$t('accBankAccounts.tab6Det4')"
        min-width="120px">
      </el-table-column>
      <el-table-column
        prop="name"
        :label="$t('accBankAccounts.tab6Det5')"
        min-width="150px">
      </el-table-column>
      <el-table-column
        prop="address"
        min-width="190px"
        :label="$t('accBankAccounts.tab6Det6')">
      </el-table-column>
      <el-table-column
        prop="address"
        min-width="90px"
        :label="$t('table.status')">
      </el-table-column>
    </el-table>

                    </el-col>
                  </el-row>

                  <el-empty :description="$t('accBankAccounts.tab6Det7')"></el-empty>


                </div>
              </el-card>
            </div>
          </el-tab-pane>
        </el-tabs>

      </div>

    </el-card>

    <!--Dialog to create bank account-->
    <!--
      dialogAccount.title = 
         {addBankAccount,}
      dialogAccount.type =   {bank_account_add,}
    -->
    <el-dialog v-if="device !== 'mobile'" :title="$t(dialogAccount.header)" :visible.sync="dialogAccount.visible" width="40%">
      <!-- <h4>{{ dialogAccount.header }}</h4> -->
      <h6>{{ dialogAccount.input_headers.header }}</h6>
      <el-form ref="dataForm" :rules="rules" :model="temp_account" style="width: 100%">
        <!-- label-position="top" label-width="180px" -->
        <el-row :gutter="20">
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.NomAccount }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="NomAccount">
              <el-select v-model="temp_account.NomAccount" filterable :placeholder="$t('Select Nominal Account')"
                style="width:100%;" @change="NomAccountChanged()">
                <el-option v-for="unit in nominal_accounts" :key="unit.id"
                  :label="unit.Description + ' [' + unit.Code + ']'" :value="unit.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.BankAccountName }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="BankAccountName">
              <el-input v-model="temp_account.BankAccountName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :xs="0" :sm="0" :md="6" :lg="6" :xl="6"> </el-col>
          <el-col :xs="0" :sm="0" :md="6" :lg="6" :xl="6"> </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col v-if="!is_dialog_cash()" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.Branch }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="Branch">
              <el-input v-model="temp_account.Branch"></el-input>
            </el-form-item>
          </el-col>
          <el-col v-if="!is_dialog_cash()" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.BankName }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="BankName">
              <el-input v-model="temp_account.BankName"></el-input>
            </el-form-item>
          </el-col>
          </el-row>

          <el-row :gutter="20">
          <el-col v-if="!is_dialog_cash()" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.AccountType }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="AccountType">
              <el-select v-if="is_dialog_bank()" v-model="temp_account.AccountType" filterable
                :placeholder="$t('Select Nominal Account')" style="width:100%;">
                <el-option v-for="unit in bankaccountTypes" :key="unit.label" :label="unit.label" :value="unit.value">
                </el-option>
              </el-select>
              <el-select v-if="is_dialog_credit()" v-model="temp_account.AccountType" filterable
                :placeholder="$t('Select Nominal Account')" style="width:100%;">
                <el-option v-for="unit in creditaccountTypes" :key="unit" :label="unit" :value="unit">
                </el-option>
              </el-select>
              <el-input v-model="sedo_account_Type" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
          <el-col v-if="!is_dialog_cash()" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.AccountNumber }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="AccountNumber">
              <el-input v-model="temp_account.AccountNumber"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogAccount.visible = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="addBankAccount()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

    <el-dialog v-if="device == 'mobile'" :title="$t(dialogAccount.header)" :visible.sync="dialogAccount.visible" width="90%">
      <!-- <h4>{{ dialogAccount.header }}</h4> -->
      <h6>{{ dialogAccount.input_headers.header }}</h6>
      <el-form ref="dataForm" :rules="rules" :model="temp_account" style="width: 100%">
        <!-- label-position="top" label-width="180px" -->
        <el-row :gutter="20">
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.NomAccount }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="NomAccount">
              <el-select v-model="temp_account.NomAccount" filterable :placeholder="$t('Select Nominal Account')"
                style="width:100%;" @change="NomAccountChanged()">
                <el-option v-for="unit in nominal_accounts" :key="unit.id"
                  :label="unit.Description + ' [' + unit.Code + ']'" :value="unit.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.BankAccountName }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="BankAccountName">
              <el-input v-model="temp_account.BankAccountName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :xs="0" :sm="0" :md="6" :lg="6" :xl="6"> </el-col>
          <el-col :xs="0" :sm="0" :md="6" :lg="6" :xl="6"> </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col v-if="!is_dialog_cash()" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.Branch }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="Branch">
              <el-input v-model="temp_account.Branch"></el-input>
            </el-form-item>
          </el-col>
          <el-col v-if="!is_dialog_cash()" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.BankName }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="BankName">
              <el-input v-model="temp_account.BankName"></el-input>
            </el-form-item>
          </el-col>
          </el-row>

          <el-row :gutter="20">
          <el-col v-if="!is_dialog_cash()" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.AccountType }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="AccountType">
              <el-select v-if="is_dialog_bank()" v-model="temp_account.AccountType" filterable
                :placeholder="$t('Select Nominal Account')" style="width:100%;">
                <el-option v-for="unit in bankaccountTypes" :key="unit.label" :label="unit.label" :value="unit.value">
                </el-option>
              </el-select>
              <el-select v-if="is_dialog_credit()" v-model="temp_account.AccountType" filterable
                :placeholder="$t('Select Nominal Account')" style="width:100%;">
                <el-option v-for="unit in creditaccountTypes" :key="unit" :label="unit" :value="unit">
                </el-option>
              </el-select>
              <el-input v-model="sedo_account_Type" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
          <el-col v-if="!is_dialog_cash()" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.AccountNumber }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="AccountNumber">
              <el-input v-model="temp_account.AccountNumber"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogAccount.visible = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="addBankAccount()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

    <el-dialog v-if="device !== 'mobile'" :title="$t(dialogAccount.header)" :visible.sync="dialogAccount.add_cash" width="40%">
      <!-- <h4>{{ dialogAccount.header }}</h4> -->
      <h6>{{ dialogAccount.input_headers.cash_header }}</h6>
      <el-form ref="dataForm" :rules="rules" :model="temp_account" style="width: 100%">
        <!-- label-position="top" label-width="180px" -->
        <el-row :gutter="20">
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.NomAccount }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="NomAccount">
              <el-select v-model="temp_account.NomAccount" filterable :placeholder="$t('Select Nominal Account')"
                style="width:100%;" @change="NomAccountChanged()">
                <el-option v-for="unit in nominal_accounts" :key="unit.id"
                  :label="unit.Description + ' [' + unit.Code + ']'" :value="unit.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.BankAccountName }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="BankAccountName">
              <el-input v-model="temp_account.BankAccountName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :xs="0" :sm="0" :md="6" :lg="6" :xl="6"> </el-col>
          <el-col :xs="0" :sm="0" :md="6" :lg="6" :xl="6"> </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col v-if="!is_dialog_cash()" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.Branch }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="Branch">
              <el-input v-model="temp_account.Branch"></el-input>
            </el-form-item>
          </el-col>
          <el-col v-if="!is_dialog_cash()" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.BankName }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="BankName">
              <el-input v-model="temp_account.BankName"></el-input>
            </el-form-item>
          </el-col>
          </el-row>

          <el-row :gutter="20">
          <el-col v-if="!is_dialog_cash()" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.AccountType }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="AccountType">
              <el-select v-if="is_dialog_bank()" v-model="temp_account.AccountType" filterable
                :placeholder="$t('Select Nominal Account')" style="width:100%;">
                <el-option v-for="unit in bankaccountTypes" :key="unit.label" :label="unit.label" :value="unit.value">
                </el-option>
              </el-select>
              <el-select v-if="is_dialog_credit()" v-model="temp_account.AccountType" filterable
                :placeholder="$t('Select Nominal Account')" style="width:100%;">
                <el-option v-for="unit in creditaccountTypes" :key="unit" :label="unit" :value="unit">
                </el-option>
              </el-select>
              <el-input v-model="sedo_account_Type" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
          <el-col v-if="!is_dialog_cash()" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.AccountNumber }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="AccountNumber">
              <el-input v-model="temp_account.AccountNumber"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogAccount.add_cash = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="addBankAccount()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

    <el-dialog v-if="device == 'mobile'" :title="$t(dialogAccount.header)" :visible.sync="dialogAccount.add_cash" width="90%">
      <!-- <h4>{{ dialogAccount.header }}</h4> -->
      <h6>{{ dialogAccount.input_headers.cash_header }}</h6>
      <el-form ref="dataForm" :rules="rules" :model="temp_account" style="width: 100%">
        <!-- label-position="top" label-width="180px" -->
        <el-row :gutter="20">
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.NomAccount }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="NomAccount">
              <el-select v-model="temp_account.NomAccount" filterable :placeholder="$t('Select Nominal Account')"
                style="width:100%;" @change="NomAccountChanged()">
                <el-option v-for="unit in nominal_accounts" :key="unit.id"
                  :label="unit.Description + ' [' + unit.Code + ']'" :value="unit.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.BankAccountName }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="BankAccountName">
              <el-input v-model="temp_account.BankAccountName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :xs="0" :sm="0" :md="6" :lg="6" :xl="6"> </el-col>
          <el-col :xs="0" :sm="0" :md="6" :lg="6" :xl="6"> </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col v-if="!is_dialog_cash()" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.Branch }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="Branch">
              <el-input v-model="temp_account.Branch"></el-input>
            </el-form-item>
          </el-col>
          <el-col v-if="!is_dialog_cash()" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.BankName }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="BankName">
              <el-input v-model="temp_account.BankName"></el-input>
            </el-form-item>
          </el-col>
          </el-row>

          <el-row :gutter="20">
          <el-col v-if="!is_dialog_cash()" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.AccountType }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="AccountType">
              <el-select v-if="is_dialog_bank()" v-model="temp_account.AccountType" filterable
                :placeholder="$t('Select Nominal Account')" style="width:100%;">
                <el-option v-for="unit in bankaccountTypes" :key="unit.label" :label="unit.label" :value="unit.value">
                </el-option>
              </el-select>
              <el-select v-if="is_dialog_credit()" v-model="temp_account.AccountType" filterable
                :placeholder="$t('Select Nominal Account')" style="width:100%;">
                <el-option v-for="unit in creditaccountTypes" :key="unit" :label="unit" :value="unit">
                </el-option>
              </el-select>
              <el-input v-model="sedo_account_Type" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
          <el-col v-if="!is_dialog_cash()" :xs="24" :sm="12" :md="12" :lg="12" :xl="12">
            <p><span>{{ dialogAccount.input_headers.AccountNumber }}</span><span class="warning_col">must</span></p>
            <el-form-item prop="AccountNumber">
              <el-input v-model="temp_account.AccountNumber"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogAccount.add_cash = false">{{ $t('table.cancel') }}</el-button>
        <el-button class="background_color_button" @click="addBankAccount()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>
import { mapGetters } from "vuex";

import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils";
import pagination from "laravel-vue-pagination";
import { postJson, getPage } from '@/api/general'
import adminselectmerchant from '@/views/components/adminselectmerchant'

var moment = require("moment");

export default {
  name: "contractPlan",
  components: { pagination, adminselectmerchant },
  data() {
    return {

      merchantselected_id:0,
      working:true,
      // product_query:{
      //   token: getToken(),
      //   search: '',
      //   page: null,
      // },

      src2: 'https://accounting-assets.freee.co.jp/assets/images/walletables//service_empty.63b8f9bf9d69b63c0f85.png',
      src: 'https://accounting-assets.freee.co.jp/assets/images/walletables//credit_card_empty.dcb286a46ebc6f1e0202.png',

      activeName: "first",
      rules_basic: {},
      temp_basic: {},
      rules_mail: {},
      temp_mail: {},
      rules_psd: {},
      temp_psd: {},
      rules_with: {},
      temp_with: {},
      temp_account: {},
      rules: {
        NomAccount: [{ required: true, message: ' is required', trigger: 'blur' }],
        BankAccountName: [{ required: true, message: ' is required', trigger: 'blur' }],
        Branch: [{ required: true, message: ' is required', trigger: 'blur' }],
        BankName: [{ required: true, message: ' is required', trigger: 'blur' }],
        AccountNumber: [{ required: true, message: ' is required', trigger: 'blur' }],
        AccountType: [{ required: true, message: ' is required', trigger: 'blur' }],
      },
      url: {
        getall: 'mechant/get/accounts',
        create: 'mechant/create/bankAccount',
        update: 'mechant/updatet/accounts',
      },
      bankaccountTypes: [
        { label: 'Usual Account', value: 'savingAccount' },
        { label: 'Current Account', value: 'currentAccount' }
      ],
      creditaccountTypes: ['freee MasterCard Wide', 'freee MasterCard', 'free eVISA card', 'freee Saison Platinum Business Card', 'saison card', 'Rakuten card', 'Sumitomo Mitsui VISA Card', 'JCB card (API)', 'JCB card', 'American Express - Business Card (API)', 'american express', 'DC card', 'VIEW card', 'Orico', 'AEON Credit Service', 'JACCS card', 'MUFGCard', 'NICOS card', 'life card', 'UC card', 'epos card', 'Cedyna (OMC Plus)'],
      sedo_account_Type: '',
      nominal_accounts: [],
      cashother_accounts: [],
      credit_accounts: [],
      bank_accounts: [],
      dialogAccount: {
        visible: false, title: '', type: 'bank_account_add',
        add_cash: false, title:'', type:'add_cash',
        header: 'account information',
        cash_header:'information',
        input_headers: {
          header: 'Account Information',
          cash_header: 'Cash Information',
          NomAccount: 'consigner code',
          BankAccountName: 'consigner Name',
          Branch: 'Branch Name',
          BankName: 'Bank Name',
          AccountNumber: 'account number',
          AccountType: 'Account Type',
        },
      },
    };
  },
  computed: {
    ...mapGetters(["name", "userInfo"]),
    ...mapGetters(['device']),
  },
  created() {
    this.init()
  },
  methods: {

    merhantselected(merchant){
      if(merchant.id && merchant.id > 0){
        this.merchant = merchant
        this.merchantselected_id=merchant.id
        //this.userinfo.token = merchant.email
        console.log('this.merchantselected_id',this.merchantselected_id)
        this.product_query.token = merchant.email
        this.working = true
        this.search = ""
        this.init_create()
      }
      else{
        this.merchant={}
        this.merchantselected_id=0
        //this.userinfo.token=null
        this.product_query.token = null
      }
      console.log(merchant)
    },

    getbankaccounttype(type) {
      var val = 'NA'
      for (var k in this.bankaccountTypes) {
        if (this.bankaccountTypes[k].value == type)
          val = this.bankaccountTypes[k].label
      }
      return val
    },
    NomAccountChanged() {
      this.temp_account.NomAccount = this.temp_account.NomAccount
      // for(var k in this.nominal_accounts){
      //   if(this.nominal_accounts[k].id == this.temp_account.NomAccount){
      //     this.temp_account.AccountType = this.nominal_accounts[k].type.id?this.nominal_accounts[k].type.id:0
      //     this.sedo_account_Type = this.nominal_accounts[k].type.id?this.nominal_accounts[k].type.Description:'NA'
      //   }
      // }
    },

    addBankAccount() {
      //console.log(this.temp_account)
      var url = this.dialogAccount.title == 'edit' ? this.url.update : this.url.create
      postJson(url, this.temp_account).then(res => {
        var type = 'success'
        var msg = res.data.message ? res.data.message : 'Success'
        var title = 'warning'
        if (res.data.status) {
          this.init()
          this.dialogAccount.visible = false
          title = 'success'
        }
        else {
          type = 'warning'
        }
        this.$notify({
          title: title,
          message: msg,
          type: type,
          duration: 2000
        })
      })

    },
    updatebankaccountHandle(row) {
      this.defaultdialog()
      this.temp_account = { ...row }
      this.dialogAccount.visible = true
      this.dialogAccount.title = 'edit'
      this.dialogAccount.header = "Edit " + this.dialogAccount.header

    },
    updatecreditaccountHandle(row) {
      this.defaultdialog()
      this.dialogAccount = {
        visible: false, title: '', type: 'credit_account_add',
        header: 'account information',
        input_headers: {
          header: 'Account Information',
          NomAccount: 'consigner code',
          BankAccountName: 'Card Holder Name',
          Branch: "Related Bank's Branch Name",
          BankName: 'Related Bank Name',
          AccountNumber: 'Card Number',
          AccountType: 'Account Type',
        },
      }
      this.temp_account = { ...row }
      this.dialogAccount.visible = true
      this.dialogAccount.title = 'edit'
      this.dialogAccount.header = "Edit " + this.dialogAccount.header

    },
    updatecashaccountHandle(row) {
      this.defaultdialog()
      this.dialogAccount = {
        visible: false, title: '', type: 'cash_account_add',
        header: 'account information',
        input_headers: {
          header: 'Account Information',
          NomAccount: 'consigner code',
          BankAccountName: 'Account Name',
          Branch: "Related Bank's Branch Name",
          BankName: 'Related Bank Name',
          AccountNumber: 'Card Number',
          AccountType: 'Account Type',
        },
      }
      this.temp_account = { ...row }
      this.dialogAccount.visible = true
      this.dialogAccount.title = 'edit'
      this.dialogAccount.header = "Edit " + this.dialogAccount.header
    },
    addbankaccountHandle() {
      this.defaultdialog()
      this.dialogAccount.visible = true
      this.dialogAccount.title = 'add'
      this.dialogAccount.header = "Add " + this.dialogAccount.header
      this.temp_account = {}
      this.temp_account.bank_type = 'bankAccount'//'creditCard','cashOnly', 'cashOther'
      //console.log(this.dialogAccount)
      //"merchant_id", "AccountType", "AccountNumber", "BankName", "ChequeName", "Branch", "BankAccountName", "BACSRef", "IBAN", "SwiftCode", "bank_type", "IsCompany", "NomAccount", "created_at", "updated_at"
    },

    addcash_accountHandle(){
      this.defaultdialog()
      this.dialogAccount.add_cash = true
      this.dialogAccount.title = 'add cash'
      this.dialogAccount.header = "Add cash " + this.dialogAccount.cash_header
      this.temp_account = {}
      this.temp_account.bank_type = 'bankAccount'//'creditCard','cashOnly', 'cashOther'
    },

    addcreditaccountHandle() {
      this.defaultdialog()
      this.dialogAccount = {
        visible: false, title: '', type: 'credit_account_add',
        header: 'account information',
        input_headers: {
          header: 'Account Information',
          NomAccount: 'consigner code',
          BankAccountName: 'Card Holder Name',
          Branch: "Related Bank's Branch Name",
          BankName: 'Related Bank Name',
          AccountNumber: 'Card Number',
          AccountType: 'Account Type',
        },
      }
      this.dialogAccount.visible = true
      this.dialogAccount.title = 'add'
      this.dialogAccount.header = "Add " + this.dialogAccount.header
      this.temp_account = {}
      this.temp_account.bank_type = 'creditCard'//'creditCard','cashOnly', 'cashOther'
      //console.log(this.dialogAccount)
      //"merchant_id", "AccountType", "AccountNumber", "BankName", "ChequeName", "Branch", "BankAccountName", "BACSRef", "IBAN", "SwiftCode", "bank_type", "IsCompany", "NomAccount", "created_at", "updated_at"
    },
    addcashassetaccountHandle() {
      this.addcashliableaccountHandle();
      this.temp_account.bank_type = 'cashOtherasset'//'creditCard','cashOnly', 'cashOther'
    },
    addcashliableaccountHandle() {
      this.defaultdialog()
      this.dialogAccount = {
        visible: false, title: '', type: 'cash_account_add',
        header: 'account information',
        input_headers: {
          header: 'Account Information',
          NomAccount: 'consigner code',
          BankAccountName: 'Account Name',
          Branch: "Related Bank's Branch Name",
          BankName: 'Related Bank Name',
          AccountNumber: 'Card Number',
          AccountType: 'Account Type',
        },
      }
      this.dialogAccount.visible = true
      this.dialogAccount.title = 'add'
      this.dialogAccount.header = "Add " + this.dialogAccount.header
      this.temp_account = {}
      this.temp_account.bank_type = 'cashOtherliable'//'creditCard','cashOnly', 'cashOther'
      this.temp_account.BankName = "NA"
      this.temp_account.Branch = "NA"
      this.temp_account.AccountNumber = "NA"
      this.temp_account.AccountType = "NA"
    },
    defaultdialog(is_visible = false) {
      this.sedo_account_Type = ''
      this.dialogAccount = {
        visible: is_visible, title: '', type: 'bank_account_add',
        add_cash: false, title:'', type:'add_cash',
        header: 'account information',
        cash_header:'information',
        input_headers: {
          header: 'Account Information',
          cash_header: 'Cash Information',
          NomAccount: 'consigner code',
          BankAccountName: 'consigner Name',
          Branch: 'Branch Name',
          BankName: 'Bank Name',
          AccountNumber: 'account number',
          AccountType: 'Account Type',
        },
      }
    },
    is_dialog_cash() {
      if (typeof this.temp_account.bank_type === 'string' || this.temp_account.bank_type instanceof String) { }
      else
        this.temp_account.bank_type = " "
      if (this.temp_account.bank_type.indexOf('cash') >= 0)
        return true
      return false
    },
    is_dialog_credit() {
      if (typeof this.temp_account.bank_type === 'string' || this.temp_account.bank_type instanceof String) { }
      else
        this.temp_account.bank_type = " "
      if (this.temp_account.bank_type.indexOf('credit') >= 0)
        return true
      return false
    },
    is_dialog_bank() {
      if (typeof this.temp_account.bank_type === 'string' || this.temp_account.bank_type instanceof String) { }
      else
        this.temp_account.bank_type = " "
      if (this.temp_account.bank_type.indexOf('bank') >= 0)
        return true
      return false
    },
    getcashtype(str) {
      if (str.indexOf("liable") >= 0)
        return "Liable"
      else
        return "Asset"
    },



    handleClickTab(tab, event) {
      //console.log("present tab:", tab, " & Event =", event);
    },
    init() {
      postJson(this.url.getall, {}).then(res => {
        this.nominal_accounts = res.data.nomaccounts
        var accounts = res.data.Accounts
        this.bank_accounts = accounts.bank
        this.credit_accounts = accounts.credit
        this.cashother_accounts = accounts.cashOther
        //console.log('Get all : ', this.nominal_accounts, accounts)
      })
    },
    upgradeplan() {
      if (this.present_status.plan == "free") {
        this.present_status.plan = "standard";
        this.present_status.pay_hz = this.payment_schedule;
        this.present_status.pay_date = moment().format("YYYY-MM-DD");
        this.present_status.pay_amount = this.getpriceschedule("price");
      } else if (this.present_status.pay_hz != this.payment_schedule) {
        this.present_status.pay_hz = this.payment_schedule;
        this.present_status.pay_date = moment().format("YYYY-MM-DD");
        this.present_status.pay_amount = this.getpriceschedule("price");
      }
      this.tableData[0].payment_date = this.present_status.pay_date;
      this.tableData[0].next_payment_amount = this.present_status.pay_amount;
      //console.log(this.tableData, this.present_status);
    },
    getpriceschedule(type) {
      var price = this.payment_schedule == "monthly" ? 800 : 8000;
      var text = this.payment_schedule == "monthly" ? "month" : "year";
      if (type == "schedule") {
        return text;
      }
      if (type == "price") {
        return price;
      }
      return false;
    },
  },
};
</script>

<style></style>
<style scoped>
.contents-header__title {
  color: #000;
  font-size: 20px;
  font-weight: 700;
  line-height: 1;
}

.contents-header__text {
  color: #686868;
  font-size: 14px;
  margin-left: 20px;
}

.pageNavText {
  display: block;
  margin: 0 12px;
  padding: 8px 0 13px;
  color: #686868;
  font-size: 14px;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
}

.vb-sectionTitle {
  color: #323232;
  font: bold 1rem/1.5 "-apple-system", BlinkMacSystemFont, "Helvetica Neue",
    "\30D2\30E9\30AE\30CE\89D2\30B4 ProN", Hiragino Kaku Gothic ProN, Arial,
    "\30E1\30A4\30EA\30AA", Meiryo, sans-serif;
}

.vb-paragraph {
  display: block;
  font: normal 0.875rem/1.5 "-apple-system", BlinkMacSystemFont,
    "Helvetica Neue", "\30D2\30E9\30AE\30CE\89D2\30B4 ProN",
    Hiragino Kaku Gothic ProN, Arial, "\30E1\30A4\30EA\30AA", Meiryo, sans-serif;
  color: #323232;
}

.appearancePrimary {
  border: 0;
  background-color: #285ac8;
  color: #fff;
  font-weight: bold;
}

.warning_col {
  color: white;
  background-color: red;
  border-radius: 8px;
  padding-left: 3px;
  padding-right: 3px;
  margin-left: 4px;
}
</style>