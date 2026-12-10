<template>
  <div class="login-container bg-white">
    <div
      v-if="headerView"
      class="card-body"
      style="height: 70px; padding-top:10px; "
    >
      <img
        src="../../assets/rtcLogo.png"
        alt=""
        style="float: left; width: 80px;height: 50px; "
      />
      <!-- <el-button @click="page = 'register'" style=" float: right; border: none;" class="logBottonColor" type="none">{{ $t('login.freeRegistration') }}</el-button> -->
      <el-button
        @click="page = 'login'"
        style=" float: right; border: none; margin-left: 10px;"
        class="logBottonColor"
        >{{ $t("login.login") }}</el-button
      >

      <div style=" float: right; margin-bottom: 0; margin-top: 5px;">
        <!-- v-if="device!=='mobile'" -->
        <el-radio-group v-model="lang" size="small">
          <!-- <el-radio label="bn" border>বাংলা</el-radio> -->
          <el-radio label="en" border>English</el-radio>
          <el-radio label="jp" border>日本語</el-radio>
        </el-radio-group>
        <error-log class="errLog-container right-menu-item" />

        <el-tooltip
          :content="$t('navbar.screenfull')"
          effect="dark"
          placement="bottom"
        >
          <screenfull class="screenfull right-menu-item" />
        </el-tooltip>

        <el-tooltip
          :content="$t('navbar.size')"
          effect="dark"
          placement="bottom"
        >
          <size-select class="international right-menu-item" />
        </el-tooltip>
      </div>

      <!-- <el-button @click="page = 'features'" style=" float: left; border: none;" class="logBottonColor">Features</el-button>
        <el-button @click="page = 'rateplan'" style=" float: left; border: none;" class="logBottonColor">Rate plan</el-button>
        <el-button @click="page = 'faq'" style=" float: left; border: none;" class="logBottonColor">FAQ</el-button>
        <el-button style=" float: left; border: none;" class="logBottonColor">Case study</el-button>
        <el-button style=" float: left; border: none;" class="logBottonColor">column</el-button>
        <el-button style=" float: left; border: none;" class="logBottonColor">Looking for collaborative partners</el-button> -->
    </div>

    <el-form
      style="background-color: white;"
      ref="loginForm"
      :model="loginForm"
      :rules="loginRules"
      class="login-form"
      auto-complete="on"
      label-position="left"
      @submit.prevent="onSubmit"
    >
      <div v-if="page == 'login'" class="title-container">
        <!-- <h3 class="title">{{ $t('login.title') }}</h3> -->
        <h3 class="title">{{ $t("login.title") }}</h3>
        <!-- <h3 class="title">Login to INVOY</h3> -->
      </div>

      <!-- forgotten password Header Section -->
      <div v-if="page == 'forgottenpassword'" class="title-container">
        <h3 class="password-reset-title">
          {{ $t("ResetPassword.ResetYourPassword") }}
        </h3>
        <p>{{ $t("ResetPassword.forgotenTag") }}</p>
      </div>

      <!-- OTP Header Section -->
      <div v-if="page == 'otp'" class="title-container">
        <h3 class="password-reset-title">
          {{ $t("ResetPassword.ResetYourPassword") }}
        </h3>
        <p>
          {{ $t("ResetPassword.otpTag1") }}
          <span style="color: #feac01;">{{ this.resetPassword.email }}</span> .
          {{ $t("ResetPassword.otpTag2") }}
        </p>
      </div>

      <!-- Password Reset Header Section -->
      <div v-if="page == 'passwordReset'" class="title-container">
        <h3 class="password-reset-title">
          {{ $t("ResetPassword.ResetYourPassword") }}
        </h3>
        <p>{{ $t("ResetPassword.resetPasswordTag") }}</p>
      </div>

      <div v-if="page == 'register'" class="title-container">
        <h3 class="title">{{ $t("register.title") }}</h3>
        <!-- <h3 class="title">Login to INVOY</h3> -->
      </div>

      <div v-if="page == 'SoleProprietor'" class="title-container">
        <h3 class="title">
          {{ $t("register.title") }}
        </h3>
      </div>

      <div v-if="page == 'Corporation'" class="title-container">
        <h3 class="title">
          {{ $t("register.title") }}
        </h3>
      </div>

      <!-- <template>
        <el-radio-group v-model="lang" size="small">
          <el-radio label="en" border>English</el-radio>
          <el-radio label="jp" border>日本語</el-radio>
        </el-radio-group>
        <error-log class="errLog-container right-menu-item" />

        <el-tooltip :content="$t('navbar.screenfull')" effect="dark" placement="bottom">
          <screenfull class="screenfull right-menu-item" />
        </el-tooltip>

        <el-tooltip :content="$t('navbar.size')" effect="dark" placement="bottom">
          <size-select class="international right-menu-item" />
        </el-tooltip>
      </template> -->

      <template v-if="page == 'login'">
        <div @keyup.enter="emailLogin">
          <!--
          <div class="field-label any-field__label">
            <font style="vertical-align: inherit;">
              <font style="vertical-align: inherit;">
                {{ $t("login.LogInas") }}
              </font>
            </font>
            <strong
              data-v-1b31b118=""
              class="RequiredBadge field-label__required"
            >
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">{{
                  $t("login.must")
                }}</font>
              </font>
            </strong>
          </div>
        
          <el-form-item prop="usertype" style=" background-color: white;">
           
            <el-radio-group
              v-model="usertypeselect"
              v-for="(item, index) in userType"
              :key="index"
            >
              <el-radio style="padding-right: 20px;" :label="item.usertype">
                {{ $t(item.name) }}
              </el-radio>
            </el-radio-group>
          </el-form-item>
        -->
          <div class="field-label any-field__label">
            <font style="vertical-align: inherit;"
              ><font style="vertical-align: inherit;">{{
                $t("login.mailaddress")
              }}</font></font
            >
            <strong
              data-v-05be02df=""
              data-v-1b31b118=""
              class="RequiredBadge field-label__required"
            >
              <font style="vertical-align: inherit;"
                ><font style="vertical-align: inherit;">{{
                  $t("login.must")
                }}</font></font
              >
            </strong>
          </div>
          <el-form-item prop="email" class="field-label-login">
            <span class="svg-container">
              <svg-icon icon-class="email" />
            </span>
            <el-input
              v-model="loginForm.email"
              :placeholder="$t('placeholder.emailExmp')"
              name="email"
              type="email"
              auto-complete="on"
            ></el-input>
          </el-form-item>

          <div class="field-label any-field__label">
            <font style="vertical-align: inherit;">
              <font style="vertical-align: inherit;">
                {{ $t("login.password1") }}
              </font>
            </font>
            <strong
              data-v-05be02df=""
              data-v-1b31b118=""
              class="RequiredBadge field-label__required"
            >
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">{{
                  $t("login.must")
                }}</font>
              </font>
            </strong>
          </div>

          <el-form-item prop="password" class="field-label-login">
            <span class="svg-container">
              <svg-icon icon-class="password" />
            </span>
            <el-input
              v-model="loginForm.password"
              :placeholder="$t('placeholder.password')"
              name="password"
              type="password"
              auto-complete="on"
            />
          </el-form-item>

          <!-- <div v-if="otp_data.error==1" style="color:red;margin-bottom: 20px;"> {{ otp_data.errormsg }}</div> -->

          <!-- <el-button :loading="loading" style="width:90px;margin-bottom:30px; color: white; background-color: #00b12c;"
          @click.native.prevent="emailLogin">{{ $t('login.login') }}</el-button> -->

          <el-button
            class="background_color_button"
            :loading="loading || login_working"
            @click="emailLogin"
            style=" border: 0px; border-radius: 5px; width:90px;margin-bottom:30px; color: white;"
            >{{ $t("login.login") }}</el-button
          >
          <!-- <button type="submitt" :loading="loading" @click.native.prevent="emailLogin" style=" border: 0px; border-radius: 5px; width:90px;margin-bottom:30px; color: white; background-color: #00b12c;">{{ $t('login.login') }}</button> -->
        </div>
      </template>

      <!-- forgottenpassword section -->
      <template v-if="page == 'forgottenpassword'">
        <el-form
          :model="resetPassword"
          status-icon
          :rules="forgottenpassword"
          ref="resetPassword"
        >
          <div class="field-label any-field__label">
            <font style="vertical-align: inherit;">
              <font style="vertical-align: inherit;">
                {{ $t("login.LogInas") }}
              </font>
            </font>
            <strong class="RequiredBadge field-label__required">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">{{
                  $t("login.must")
                }}</font>
              </font>
            </strong>
          </div>

          <!-- <el-form-item label="" prop="usertype" style=" background-color: white;"
        :rules="[
      { required: true, message: 'ResetPassword.usertypeisrequired'},
    ]"
        > -->
          <el-form-item
            label=""
            prop="usertype"
            style=" background-color: white;"
          >
            <!-- <span style=" margin-right:4px;">{{ $t('login.LogInas') }}</span> -->
            <el-radio-group
              v-model="resetPassword.usertype"
              v-for="(item, index) in userType"
              :key="index"
            >
              <el-radio style="padding-right: 20px;" :label="item.usertype">
                {{ $t(item.name) }}
              </el-radio>
            </el-radio-group>
          </el-form-item>
          <div class="field-label any-field__label">
            <font style="vertical-align: inherit;"
              ><font style="vertical-align: inherit;">{{
                $t("login.mailaddress")
              }}</font></font
            >
            <strong
              data-v-05be02df=""
              data-v-1b31b118=""
              class="RequiredBadge field-label__required"
            >
              <font style="vertical-align: inherit;"
                ><font style="vertical-align: inherit;">{{
                  $t("login.must")
                }}</font></font
              >
            </strong>
          </div>
          <el-form-item
            prop="email"
            class="field-label-login"
            :rules="[
              { required: true, message: $t('ResetPassword.emailIsRequired') }
            ]"
          >
            <span class="svg-container">
              <svg-icon icon-class="email" />
            </span>
            <el-input
              v-model="resetPassword.email"
              :placeholder="$t('placeholder.emailExmp')"
              name="email"
              type="email"
              auto-complete="on"
            ></el-input>
          </el-form-item>
          <!-- <el-button class="background_color_button" :loading="loading||login_working" @click="emailLogin" style=" border: 0px; border-radius: 5px; width:90px;margin-bottom:30px; color: white;">{{ $t('login.login') }}</el-button> -->
          <el-button
            @click="forgottenpasswordEmail"
            class="background_color_button"
            :loading="loading || login_working"
            style=" border: 0px; border-radius: 5px; width:90px;margin-bottom:30px; color: white;"
            >{{ $t("ResetPassword.next") }}</el-button
          >
        </el-form>
      </template>

      <!-- enter otp section -->
      <template v-if="page == 'otp'">
        <el-form :model="otp" status-icon :rules="rules" ref="otp">
          <div class="field-label any-field__label">
            <font style="vertical-align: inherit;"
              ><font style="vertical-align: inherit;">{{
                $t("ResetPassword.EnterOTP")
              }}</font></font
            >
            <strong
              data-v-05be02df=""
              data-v-1b31b118=""
              class="RequiredBadge field-label__required"
            >
              <font style="vertical-align: inherit;"
                ><font style="vertical-align: inherit;">{{
                  $t("login.must")
                }}</font></font
              >
            </strong>
          </div>
          <el-form-item
            prop="setOtp"
            class="field-label-login"
            :rules="[
              { required: true, message: $t('hhhhhh') }
              // { type: 'number', message: 'otp must be a number'}
            ]"
          >
            <el-input
              v-model="otp.setOtp"
              :placeholder="$t('ResetPassword.otpPlaceholder')"
              name="setOtp"
              auto-complete="on"
            ></el-input>
          </el-form-item>
          <el-button
            @click="handleOTP"
            class="background_color_button"
            :loading="loading || login_working"
            style=" border: 0px; border-radius: 5px; width:90px;margin-bottom:30px; color: white;"
            >{{ $t("ResetPassword.next") }}</el-button
          >
          <el-button @click="againSendOTP" class="el-button-is-plain">{{
            $t("ResetPassword.resendOTP")
          }}</el-button>
        </el-form>
      </template>

      <template v-if="page == 'passwordReset'">
        <el-form
          :model="passwordResetbyOTP"
          status-icon
          :rules="rules"
          ref="passwordResetbyOTP"
        >
          <div class="field-label any-field__label">
            <font style="vertical-align: inherit;"
              ><font style="vertical-align: inherit;">{{
                $t("ResetPassword.NewPassword")
              }}</font></font
            >
            <strong class="RequiredBadge field-label__required">
              <font style="vertical-align: inherit;"
                ><font style="vertical-align: inherit;">{{
                  $t("login.must")
                }}</font></font
              >
            </strong>
          </div>
          <el-form-item
            prop="newPassword"
            class="field-label-login"
            :rules="[
              {
                required: true,
                message: $t('ResetPassword.NewPasswordIsRequired')
              }
            ]"
          >
            <el-input
              v-model="passwordResetbyOTP.newPassword"
              :placeholder="$t('ResetPassword.placeholderEnterNewPassword')"
              name="newPassword"
              auto-complete="on"
            ></el-input>
          </el-form-item>
          <div class="field-label any-field__label">
            <font style="vertical-align: inherit;"
              ><font style="vertical-align: inherit;">{{
                $t("ResetPassword.ConfirmPassword")
              }}</font></font
            >
            <strong class="RequiredBadge field-label__required">
              <font style="vertical-align: inherit;"
                ><font style="vertical-align: inherit;">{{
                  $t("login.must")
                }}</font></font
              >
            </strong>
          </div>
          <el-form-item
            prop="confirmPassword"
            class="field-label-login"
            :rules="[
              {
                required: true,
                message: $t('ResetPassword.ConfirmPasswordIsRequired')
              }
            ]"
          >
            <el-input
              v-model="passwordResetbyOTP.confirmPassword"
              :placeholder="$t('ResetPassword.placeholderEnterConfirmPassword')"
              name="confirmPassword"
              auto-complete="on"
            ></el-input>
          </el-form-item>
          <el-button
            @click="handlePasswordResetbyOTP"
            class="background_color_button"
            :loading="loading || login_working"
            style=" border: 0px; border-radius: 5px; width:150px;margin-bottom:30px; color: white;"
            >{{ $t("ResetPassword.resetButton") }}</el-button
          >
          <p>{{ $t("ResetPassword.resetPasswordTag2") }}</p>
        </el-form>
      </template>

      <template v-if="page == 'register'">
        <div style="height:20px;width:100%"></div>

        <template>
          <el-form
            :model="corporationForm"
            status-icon
            :rules="rules"
            ref="corporationForm"
            class=""
            style=" margin: 0; padding: 0;"
          >
            <div class="field-label any-field__label">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  {{ $t("register.registerType") }}
                </font>
              </font>
              <strong class="RequiredBadge field-label__required">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">{{
                    $t("login.must")
                  }}</font>
                </font>
              </strong>
            </div>
            <el-form-item prop="merchant_company_type" class="register-type">
              <el-radio-group
                v-model="corporationForm.merchant_company_type"
                size="small"
              >
                <el-radio label="proprietor" border>{{
                  $t("Corporation.soleproprietor")
                }}</el-radio>
                <el-radio label="corporation" border>{{
                  $t("Corporation.corporation")
                }}</el-radio>
              </el-radio-group>
            </el-form-item>
            <div class="field-label any-field__label">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  {{ $t("Corporation.fullname") }}
                </font>
              </font>
              <strong class="RequiredBadge field-label__required">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">{{
                    $t("login.must")
                  }}</font>
                </font>
              </strong>
            </div>

            <!-- <el-form-item label="Activity name" prop="name">
            <el-input v-model="corporationForm.name"></el-input>
          </e l-form-item> -->

            <!-- <el-form-item prop="name" class="field-label-login" :rules="[
              { required: true, message: $t('errorMessage.FullName'), trigger: 'blur' },
            ]">
              <span class="svg-container">
                <svg-icon icon-class="user" />
              </span>
              <el-input v-model="corporationForm.name" :placeholder="$t('placeholder.FullName')" name="" type="text"
                auto-complete="on" />
            </el-form-item> -->

            <el-form-item
              prop="name"
              class="field-label-login"
              :rules="[
                {
                  required: true,
                  message: $t('errorMessage.FullName'),
                  trigger: 'blur'
                }
              ]"
            >
              <span class="svg-container">
                <svg-icon icon-class="user" />
              </span>
              <el-input
                v-model="corporationForm.name"
                :placeholder="$t('placeholder.FullName')"
                name="name"
                type="name"
                auto-complete="on"
              />
            </el-form-item>

            <div class="field-label any-field__label">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  {{ $t("Corporation.email") }}
                </font>
              </font>
              <strong class="RequiredBadge field-label__required">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">{{
                    $t("login.must")
                  }}</font>
                </font>
              </strong>
            </div>

            <el-form-item
              prop="email"
              class="field-label-login"
              :rules="[
                {
                  required: true,
                  message: $t('errorMessage.email'),
                  trigger: 'blur'
                },
                {
                  type: 'email',
                  message: $t('errorMessage.correctEmail'),
                  trigger: ['blur', 'change']
                }
              ]"
            >
              <span class="svg-container">
                <svg-icon icon-class="email" />
              </span>
              <el-input
                v-model="corporationForm.email"
                :placeholder="$t('placeholder.email')"
                name="mobile"
                type="text"
                auto-complete="on"
              />
            </el-form-item>

            <div class="field-label any-field__label">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  <!-- {{ $t('Corporation.password') }} -->
                  {{ $t("Corporation.password") }}
                </font>
              </font>
              <strong class="RequiredBadge field-label__required">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">{{
                    $t("login.must")
                  }}</font>
                </font>
              </strong>
            </div>

            <el-form-item
              prop="password"
              class="field-label-login"
              :rules="[
                {
                  required: true,
                  message: $t('errorMessage.password'),
                  trigger: 'blur'
                },
                {
                  min: 8,
                  message: $t('errorMessage.passwordLang'),
                  trigger: ['blur', 'change']
                }
              ]"
            >
              <span class="svg-container">
                <svg-icon icon-class="password" />
              </span>
              <el-input
                v-model="corporationForm.password"
                :placeholder="$t('placeholder.password')"
                name="mobile"
                type="password"
                auto-complete="on"
              />
            </el-form-item>
            <div class="field-label any-field__label">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  {{ $t("Corporation.retypepassword") }}
                </font>
              </font>
              <strong class="RequiredBadge field-label__required">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">{{
                    $t("login.must")
                  }}</font>
                </font>
              </strong>
            </div>
            <el-form-item
              prop="rePassword"
              class="field-label-login"
              :rules="[
                {
                  required: true,
                  message: $t('errorMessage.repassword'),
                  trigger: 'blur'
                },
                {
                  min: 8,
                  message: $t('errorMessage.passwordLang'),
                  trigger: ['blur', 'change']
                }
              ]"
            >
              <span class="svg-container">
                <svg-icon icon-class="password" />
              </span>
              <el-input
                v-model="corporationForm.rePassword"
                :placeholder="$t('placeholder.repassword')"
                name="mobile"
                type="password"
                auto-complete="on"
              />
            </el-form-item>

            <div class="field-label any-field__label">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  {{ $t("Corporation.ofcname") }}
                </font>
              </font>
              <strong class="RequiredBadge field-label__required">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">{{
                    $t("login.must")
                  }}</font>
                </font>
              </strong>
            </div>
            <el-form-item
              prop="shop_name"
              class="field-label-login"
              :rules="[
                {
                  required: true,
                  message: $t('errorMessage.companyName'),
                  trigger: 'blur'
                }
              ]"
            >
              <span class="svg-container" style="font-size: 18px;">
                <i class=" el-icon-s-management"></i>
              </span>

              <!-- <span class="svg-container">
                <svg-icon icon-class="email" />
              </span> -->
              <el-input
                v-model="corporationForm.shop_name"
                :placeholder="$t('placeholder.companyName')"
                name="mobile"
                type="text"
                auto-complete="on"
              />
            </el-form-item>

            <!-- post code -->
            <div class="field-label any-field__label">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  {{ $t("Corporation.PostCode") }}
                </font>
              </font>
              <strong class="RequiredBadge field-label__required">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">{{
                    $t("login.must")
                  }}</font>
                </font>
              </strong>
            </div>
            <el-form-item
              prop="post_code"
              class="field-label-login"
              :rules="[
                {
                  required: true,
                  message: $t('Corporation.postcodeisrequired'),
                  trigger: 'blur'
                }
              ]"
            >
              <el-input
                style=" min-width: 150px; max-width: 160px; margin-right: 20px;"
                v-model="corporationForm.post_code"
                :placeholder="$t('Corporation.enterpostcode')"
                name="mobile"
                type="text"
                auto-complete="on"
              />
              <el-button @click="getAutofillData" class="el-button-is-plain">{{
                $t("Corporation.Autofilladdress")
              }}</el-button>
            </el-form-item>

            <div class="field-label any-field__label">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  {{ $t("Corporation.officeAdd") }}
                </font>
              </font>
              <strong class="RequiredBadge field-label__required">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">{{
                    $t("login.must")
                  }}</font>
                </font>
              </strong>
            </div>
            <el-form-item
              prop="shop_address"
              class="field-label-login"
              :rules="[
                {
                  required: true,
                  message: $t('errorMessage.companyAddress'),
                  trigger: 'blur'
                }
              ]"
            >
              <span class="svg-container" style="font-size: 18px;">
                <i class="el-icon-location"></i>
              </span>

              <!-- <span class="svg-container">
                <svg-icon icon-class="email" />
              </span> -->
              <el-input
                v-model="corporationForm.shop_address"
                :placeholder="$t('placeholder.business_address')"
                name="mobile"
                type="text"
                auto-complete="on"
              />
            </el-form-item>

            <div class="field-label any-field__label">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  {{ $t("Corporation.numofemp") }}
                </font>
              </font>
              <strong class="RequiredBadge field-label__required">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">{{
                    $t("login.must")
                  }}</font>
                </font>
              </strong>
            </div>
            <el-form-item prop="no_of_employee" class="field-label-login">
              <span class="svg-container">
                <svg-icon icon-class="peoples" />
              </span>
              <!-- <el-input v-model="loginForm.email" placeholder="Example)example@invoy.jp" name="mobile" type="email"
                auto-complete="on" /> -->

              <!-- <el-select v-model="corporationForm.no_of_employee" :placeholder="$t('placeholder.numberOfEmploy')">
                <el-option label="management only" value="management only"></el-option>
                <el-option label="2~5 people" value="2~5 people"></el-option>
                <el-option label="6~10 people" value="6~10 people"></el-option>
                <el-option label="11~20 people" value="11~20 people"></el-option>
                <el-option label="21~50 people" value="21~50 people"></el-option>
                <el-option label="51~100 people" value="51~100 people"></el-option>
                <el-option label="101~300 people" value="101~300 people"></el-option>
                <el-option label="301~500 people" value="301~500 people"></el-option>
                <el-option label="501~1000 people" value="501~1000 people"></el-option>
                <el-option label="1001 or more" value="1001 or more"></el-option>
              </el-select> -->
              <el-select
                v-model="corporationForm.no_of_employee"
                :placeholder="$t('placeholder.numberOfEmploy')"
              >
                <el-option
                  v-for="item in optionformapower"
                  :key="item.label"
                  :label="$t('optionRegisterManpower.' + item.label)"
                  :value="$t(item.value)"
                >
                </el-option>
              </el-select>
            </el-form-item>

            <div class="field-label any-field__label">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  {{ $t("Corporation.establish") }}
                </font>
              </font>
              <strong class="RequiredBadge field-label__required">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">{{
                    $t("login.must")
                  }}</font>
                </font>
              </strong>
            </div>
            <el-form-item prop="years_established" class="field-label-login">
              <span class="svg-container">
                <svg-icon icon-class="peoples" />
              </span>
              <!-- <el-input v-model="loginForm.email" placeholder="Example)example@invoy.jp" name="mobile" type="email"
                auto-complete="on" /> -->
              <el-select
                v-model="corporationForm.years_established"
                :placeholder="$t('placeholder.numberOfEmploy')"
              >
                <el-option
                  v-for="item in optionYearEstablished"
                  :key="item"
                  :label="$t('optionYearEstablished.' + item)"
                  :value="item"
                >
                </el-option>
                <!-- <el-option label="Within 1 year of establishment" value="y_1"></el-option>
                <el-option label="2nd to 5th year of establishment" value="y_2"></el-option>
                <el-option label="6th to 10th year of establishment" value="y_3"></el-option>
                <el-option label="11th to 20th year of establishment" value="y_4"></el-option>
                <el-option label="21st year since establishment" value="y_5"></el-option> -->
              </el-select>
            </el-form-item>

            <div class="field-label any-field__label">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  {{ $t("Corporation.tel") }}
                </font>
              </font>
              <strong class="RequiredBadge field-label__required">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">{{
                    $t("login.must")
                  }}</font>
                </font>
              </strong>
            </div>

            <el-form-item
              prop="mobile"
              class="field-label-login"
              :rules="[
                {
                  required: true,
                  message: $t('errorMessage.mobile'),
                  trigger: 'blur'
                },
                {
                  min: 10,
                  message: $t('errorMessage.mobilelen'),
                  trigger: ['blur', 'change']
                },
                {
                  max: 11,
                  message: $t('errorMessage.mobilelen'),
                  trigger: ['blur', 'change']
                }
              ]"
            >
              <span class="svg-container">
                <svg-icon icon-class="phone" />
              </span>
              <el-input
                v-model="corporationForm.mobile"
                :placeholder="$t('placeholder.mobile')"
                name="mobile"
                type="text"
                auto-complete="on"
              />
            </el-form-item>

            <div class="field-label any-field__label">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  {{ $t("Corporation.businesstype") }}
                </font>
              </font>
              <strong class="RequiredBadge field-label__required">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">{{
                    $t("login.must")
                  }}</font>
                </font>
              </strong>
            </div>

            <el-form-item prop="shop_type_id" class="field-label-login">
              <!-- <span class="svg-container">
                <svg-icon icon-class="shop" />
              </span> -->
              <span class="svg-container" style="font-size: 17px;">
                <i class="el-icon-s-grid"></i>
              </span>
              <!-- <el-select v-model="corporationForm.shop_type_id" :placeholder="$t('placeholder.numberOfEmploy')">
                <el-option v-for="item in default_shop_type" :key="item.id" :label="item.shop_type" :value="item.id">
                </el-option>
              </el-select> -->

              <el-select
                v-model="corporationForm.shop_type_id"
                :placeholder="$t('placeholder.numberOfEmploy')"
              >
                <el-option
                  v-for="item in default_business_type"
                  :key="item.id"
                  :label="item.shop_type"
                  :value="$t(item.name)"
                >
                </el-option>
              </el-select>

              <!-- <el-select v-model="corporationForm.shop_type_id" :placeholder="$t('placeholder.numberOfEmploy')">
                <el-option v-for="item in default_business_type" :key="item.id" :label="$t(item.name)" :value="$t(item.name)">
                </el-option>
              </el-select> -->

              <!-- <el-input v-model="form.email" placeholder="please enter your phone number"
                name="mobile" type="text" auto-complete="on" /> -->
            </el-form-item>

            <!-- <el-form-item  prop="logo">
              <el-upload class="avatar-uploader" action="https://jsonplaceholder.typicode.com/posts/" :auto-upload="false"
                :show-file-list="false" :on-preview="handleAvatarSuccess" :on-success="handleAvatarSuccess"
                :on-change="handleAvatarSuccess">
                <img v-if="imageUrl" :src="imageUrl" class="avatar">
                <i v-else class="el-icon-plus avatar-uploader-icon"></i>
              </el-upload>
            </el-form-item> -->

            <!-- <el-upload
  action="#"
  list-type="picture-card"
  :auto-upload="false">
    <i slot="default" class="el-icon-plus"></i>
    <div slot="file" slot-scope="{file}">
      <img
        class="el-upload-list__item-thumbnail"
        :src="corporationForm.imageUrl" alt=""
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
</el-dialog> -->

            <!-- <div class="py15">
                <b class="mb5  mt8">{{ $t('invoiceCreation.card2Lbl11') }}</b>
                <div class="mb5">
    <el-form :model="files">

              <el-form-item  prop="logo">
                <el-upload class="avatar-uploader" action="https://jsonplaceholder.typicode.com/posts/" :auto-upload="false"
                  :show-file-list="false" :on-preview="handleAvatarSuccess" :on-success="handleAvatarSuccess"
                  :on-change="handleAvatarSuccess">
                  <img v-if="imageUrl" :src="imageUrl" class="avatar">
                  <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                </el-upload>
              </el-form-item>
      </el-form>

    <samp style=" font-weight: 100; font-size: smaller; line-height: 0%;">{{ $t('invoiceCreation.card2UploadInfo3') }}</samp><br/>
    <samp>{{ $t('invoiceCreation.card2UploadInfo4') }}</samp><br/>
    <img :src="temp.shop_logo" alt="logo" height="150" width="150">
  
                </div>
              </div> -->

            <div class="field-label any-field__label">
              <font style="vertical-align: inherit;">
                <font style="vertical-align: inherit;">
                  {{ $t("Corporation.Uploadalogo") }}
                </font>
              </font>
              <strong class="RequiredBadge field-label__required">
                <font style="vertical-align: inherit;">
                  <font style="vertical-align: inherit;">{{
                    $t("login.must")
                  }}</font>
                </font>
              </strong>
            </div>

            <!-- <div class="py15">
                <div class="mb5">
                <el-form :model="files">

                <el-form-item  prop="logo">
                <el-upload class="avatar-uploader" action="https://jsonplaceholder.typicode.com/posts/" :auto-upload="false"
                  :show-file-list="false" :on-preview="handleAvatarSuccess" :on-success="handleAvatarSuccess"
                  :on-change="handleAvatarSuccess">
                  <img v-if="imageUrl" :src="imageUrl" class="avatar">
                  <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                </el-upload>
                </el-form-item>
                </el-form>
                </div>
              </div> -->

            <div class="py15">
              <div class="mb5">
                <el-form :model="corporationForm">
                  <el-form-item prop="imageUrl">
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
                    </el-upload>
                  </el-form-item>
                </el-form>
              </div>
            </div>

            <div
              v-if="otp_data.error == 1"
              style="color:red;margin-bottom: 20px;"
            >
              {{ otp_data.errormsg }}
            </div>
            <div>
              <p>{{ $t("Corporation.agree") }}.</p>
            </div>
            <!-- this.dialogStatus = 'create' -->
            <el-button
              v-if="this.dialogStatus === 'create'"
              class="background_color_button"
              :loading="loading"
              style="width:90px;margin-bottom:30px; color: white;"
              @click.native.prevent="CorporationLogin"
              >{{ $t("Corporation.register") }}
            </el-button>

            <!-- updateUserData -->
            <el-button
              v-if="this.dialogStatus === 'update'"
              class="background_color_button"
              :loading="loading"
              style="width:90px;margin-bottom:30px; color: white;"
              @click.native.prevent="updateUserData"
              >{{ $t("Update") }}
            </el-button>
          </el-form>
        </template>
      </template>

      <!-- <template v-if="page=='otp_verify'">
        <div v-if="otp_data.return!=null" style="color:white"> OTP: {{ otp_data.return }}</div>
        <el-form-item prop="otp" style="margin-top: 20px;margin-bottom: 20px;">
          <span class="svg-container">
            <svg-icon icon-class="password" />
          </span>
          <el-input v-model="loginForm.otp" placeholder="Otp Code" name="otp" type="text" auto-complete="on" />
        </el-form-item>
        <div v-if="otp_data.error==1" style="color:white;font-weight: 700;margin-bottom: 20px;"> Otp Doesnot match</div>
        <el-button :loading="loading" type="primary" style="width:100%;margin-bottom:30px;"
          @click.native.prevent="veryfiyotp">{{ $t('login.Verify') }}</el-button>
      </template> -->

      <!-- <div v-if="page == 'register'" class="session-links"><a href="/password_reset/" class="text-link-primary button_tex_color">
          <font style="vertical-align: inherit;">
            <font style="vertical-align: inherit;">{{ $t('login.forgottenpassword') }}</font>
          </font>
        </a>
      </div> -->

      <!-- <div v-if="page == 'login'" class="session-links"><a href="/password_reset/" class="text-link-primary button_tex_color">
          <font style="vertical-align: inherit;">
            <font style="vertical-align: inherit;">for those who have forgotten their password</font>
            <font style="vertical-align: inherit;">{{ $t('login.forgottenpassword') }}</font>
            <el-button style="vertical-align: inherit;" @click="page = 'forgottenpassword'">{{ $t('login.forgottenpassword') }}</el-button>
          </font>
        </a>
      </div> -->

      <!-- forgottenpassword  button-->
      <div v-if="page == 'login'" class="session-links">
        <a
          style="vertical-align: inherit; border: none;"
          class="button_tex_color"
          @click="page = 'forgottenpassword'"
          >{{ $t("login.forgottenpassword") }}</a
        >
      </div>

      <hr v-if="page == 'register'" class="session-box__hr" />
      <hr v-if="page == 'login'" class="session-box__hr" />

      <template v-if="page == 'register'">
        <a
          v-if="footerView"
          @click="page == 'register' ? (page = 'login') : (page = 'register')"
          class=" button_tex_color"
          style=" padding-bottom: 60px;"
        >
          <font style="vertical-align: inherit;">
            <font style="vertical-align: inherit;">{{
              page == "register"
                ? $t("login.login")
                : $t("login.donothaveanaccount")
            }}</font>
          </font>
        </a>
      </template>
      <template v-if="page == 'login'">
        <a
          @click="page == 'register' ? (page = 'login') : (page = 'register')"
          class=" button_tex_color"
          style=" padding-bottom: 60px;"
        >
          <font style="vertical-align: inherit;">
            <font style="vertical-align: inherit;">{{
              page == "register"
                ? $t("login.login")
                : $t("login.donothaveanaccount")
            }}</font>
          </font>
        </a>
      </template>

      <!-- <template> 
                    <h6 class="font-weight-normal" style="padding-top: 38px; padding-bottom: 0; margin-bottom: 0;"> {{ $t('Copyright') }} © <span class="button_tex_color">{{ $t('Antares_corporation_LTD') }}</span>. 2023 <i class="mdi mdi-chart-line mdi-24px float-right"></i>
                    </h6>
        </template> -->
    </el-form>

    <div v-if="footerView" class="logFooter background_color_button">
      <!-- <p> {{ $t('Copyright') }} © <span>{{ $t('Antares_corporation_LTD') }}</span>. 2023 <i class="mdi mdi-chart-line mdi-24px float-right"></i>
      </p> -->

      <h6 style=" padding-top: 6px; padding-bottom: 4px;">
        {{ $t("Copyright") }} © <span>{{ $t("Antares_corporation_LTD") }}</span
        >. 2023 <i class="mdi mdi-chart-line mdi-24px float-right"></i>
      </h6>
    </div>
    <!-- <div class="d-md-none d-lg-block container-fluid login-form" >
  
		<div class="row main-content bg-success text-center">
			<div class="col-md-4 text-center company__info" style="padding:40px;">
				<span class="company__logo"><h2><svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 640 512"><path d="M36.8 192H603.2c20.3 0 36.8-16.5 36.8-36.8c0-7.3-2.2-14.4-6.2-20.4L558.2 21.4C549.3 8 534.4 0 518.3 0H121.7c-16 0-31 8-39.9 21.4L6.2 134.7c-4 6.1-6.2 13.2-6.2 20.4C0 175.5 16.5 192 36.8 192zM64 224V384v80c0 26.5 21.5 48 48 48H336c26.5 0 48-21.5 48-48V384 224H320V384H128V224H64zm448 0V480c0 17.7 14.3 32 32 32s32-14.3 32-32V224H512z"/></svg></h2></span>
				<h4 class="company_title">RTC Hubs Limited</h4>
			</div>
			<div class="col-md-8 col-xs-12 col-sm-12 login_form " style="padding:40px;">
				<div class="container-fluid">
					<div class="">

						<form control="" class="form-group">
							
              <el-form ref="loginForm" :model="loginForm" :rules="loginRules" class="loginForm" auto-complete="on" label-position="left">

    
<template v-if="device!=='mobile'">
                  <el-radio-group v-model="lang" size="small">
                    <el-radio label="bn" border>বাংলা</el-radio>
                    <el-radio label="en" border>English</el-radio>
                    <el-radio label="jp" border>日本</el-radio>
                  </el-radio-group>
                  <error-log class="errLog-container right-menu-item"/>

                  <el-tooltip :content="$t('navbar.screenfull')" effect="dark" placement="bottom">
                    <screenfull class="screenfull right-menu-item"/>
                  </el-tooltip>

                  <el-tooltip :content="$t('navbar.size')" effect="dark" placement="bottom">
                    <size-select class="international right-menu-item"/>
                  </el-tooltip>
                </template>
            

<div class="title-container">
  <h3 class="title">{{ $t('login.title') }}</h3>
</div>

<template v-if="page=='phone'">
  <el-form-item label="Log In as " prop="usertype" >
    <el-radio-group v-model="usertypeselect" v-for="(item, index) in userType" :key="index">
    <el-radio style="padding-right: 20px;" :label='item.id' > {{item.name}} </el-radio>
    </el-radio-group>
  </el-form-item> 
  <el-form-item prop="phone">
    <span class="svg-container">
      <svg-icon icon-class="phone" />
    </span>
    <el-input
      v-model="loginForm.phone"
      placeholder="Phone Number"
      name="mobile"
      type="text"
      auto-complete="on"
    />          
  </el-form-item>
  <div v-if="otp_data.error==1" style="color:red;margin-bottom: 20px;" > {{ otp_data.errormsg }}</div>
  
  <el-button :loading="loading"  style="width:100%;margin-bottom:30px; background-color: #1E3A8A; color: white;" @click.native.prevent="sendMobile_getOtp">{{ $t('Login') }}</el-button>

</template>
<template v-if="page=='otp_verify'">
  <div v-if="otp_data.return!=null" style="color:black" > OTP: {{ otp_data.return }}</div>
  <el-form-item prop="otp" style="margin-top: 20px;margin-bottom: 20px;">
    <span class="svg-container">
      <svg-icon icon-class="password" />
    </span>
    <el-input
      v-model="loginForm.otp"
      placeholder="Otp Code"
      name="otp"
      type="text"
      auto-complete="on"
    />
  </el-form-item>
  <div v-if="otp_data.error==1" style="color:white;font-weight: 700;margin-bottom: 20px;"> Otp Doesnot match</div>
  
  <el-button :loading="loading" type="primary" style="width:100%;margin-bottom:30px; background-color: #1E3A8A; color: white;" @click.native.prevent="veryfiyotp">{{ $t('Verify') }}</el-button>

</template>
</el-form>


						</form>

            


					</div>
					<div class="row">
						<p>Don't have an account? <a href="#">Register Here</a></p>
					</div>
				</div>
			</div>
		</div>
	</div> -->

    <!-- <div class="d-md-block d-lg-none container-fluid login-form" >
		<div class="row text-center ">
			<div class="col-md-4 text-center company__info" >
				<span class="company__logo"><h2><svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 640 512"><path d="M36.8 192H603.2c20.3 0 36.8-16.5 36.8-36.8c0-7.3-2.2-14.4-6.2-20.4L558.2 21.4C549.3 8 534.4 0 518.3 0H121.7c-16 0-31 8-39.9 21.4L6.2 134.7c-4 6.1-6.2 13.2-6.2 20.4C0 175.5 16.5 192 36.8 192zM64 224V384v80c0 26.5 21.5 48 48 48H336c26.5 0 48-21.5 48-48V384 224H320V384H128V224H64zm448 0V480c0 17.7 14.3 32 32 32s32-14.3 32-32V224H512z"/></svg></h2></span>
				<h4 class="company_title">RTC Hubs Limited</h4>
			</div>
			<div class="col-md-8 col-xs-12 col-sm-12 login_form ">
				<div class="container-fluid">
					<div class="">

						<form control="" class="form-group">
              <el-form ref="loginForm" :model="loginForm" :rules="loginRules" class="loginForm" auto-complete="on" label-position="left">

<div class="title-container">
  <h3 class="title">{{ $t('login.title') }}</h3>
</div>

<template v-if="page=='phone'">
  <el-form-item label="Log In as " prop="usertype" >
    <el-radio-group v-model="usertypeselect" v-for="(item, index) in userType" :key="index">
    <el-radio style="padding-right: 20px;" :label='item.id' > {{item.name}} </el-radio>
    </el-radio-group>
  </el-form-item> 
  <el-form-item prop="phone">
    <span class="svg-container">
      <svg-icon icon-class="phone" />
    </span>
    <el-input
      v-model="loginForm.phone"
      placeholder="Phone Number"
      name="mobile"
      type="text"
      auto-complete="on"
    />          
  </el-form-item>
  <div v-if="otp_data.error==1" style="color:red;margin-bottom: 20px;" > {{ otp_data.errormsg }}</div>
  <el-button :loading="loading"  style="width:100%;margin-bottom:30px; background-color: #1E3A8A; color: white;" @click.native.prevent="sendMobile_getOtp">{{ $t('Login') }}</el-button>

</template>
<template v-if="page=='otp_verify'">
  <div v-if="otp_data.return!=null" style="color:black" > OTP: {{ otp_data.return }}</div>
  <el-form-item prop="otp" style="margin-top: 20px;margin-bottom: 20px;">
    <span class="svg-container">
      <svg-icon icon-class="password" />
    </span>
    <el-input
      v-model="loginForm.otp"
      placeholder="Otp Code"
      name="otp"
      type="text"
      auto-complete="on"
    />
  </el-form-item>
  <div v-if="otp_data.error==1" style="color:white;font-weight: 700;margin-bottom: 20px;"> Otp Doesnot match</div>
  <el-button :loading="loading" type="primary" style="width:100%;margin-bottom:30px; background-color: #1E3A8A; color: white;" @click.native.prevent="veryfiyotp">{{ $t('Verify') }}</el-button>

</template>
</el-form>


						</form>

            


					</div>
					<div class="row">
						<p>Don't have an account? <a href="#">Register Here</a></p>
					</div>
				</div>
			</div>
		</div>
	</div> -->
  </div>
</template>

<script>
// import { isvalidUsername } from '@/utils/validate'
import { postJson, getPage } from "@/api/general";
import {
  MerchantRegister,
  ResetPasswordEmail,
  ResetPasswordOTP,
  ResetPasswordbyOTP
} from "@/api/login";
import { getAutofill, updateMerchant } from "@/api/merchant";

export default {
  name: "Login",
  // props: ['user'],
  // props: ['user', 'editCorporationForm'],
  props: {
    user: "",
    editCorporationForm: {
      type: Object,
      default: ""
    },
    dialogStatus: {
      default: "create"
    }
    // dialogFormVisibleFalse:false,
    // dialogVisibleFalse:Function
  },

  data() {
    const validateUsername = (rule, value, callback) => {
      callback();
    };
    const validatePassword = (rule, value, callback) => {
      if (value.length < 6) {
        callback(new Error("The password can not be less than 6 digits"));
      } else {
        callback();
      }
    };

    const validatePhone = (rule, value, callback) => {
      if (value.length < 10 || value.length > 11) {
        callback(new Error("The Phone can be 10 or 11 digits"));
      } else {
        callback();
      }
    };

    return {
      // editCorporationFormData: this.editCorporationForm,
      imageUrl: "",
      files: {
        logo: null,
        thumbnail: null
      },
      login_working: false,

      form: {
        region: "",
        YearsEstablished: "",
        email: ""
      },

      page: "login",
      subpage: "SoleProprietor",

      headerView: true,
      footerView: true,

      otp_data: {
        return: null,
        error: 0
      },
      loginForm: {
        email: "",
        password: "",
        userType: "0",
        url: ""
      },

      user: {
        email: "",
        password: "",
        name: "",
        phone: "",
        gender: ""
      },

      registerForm: {
        email: "",
        password: "",
        rePassword: "",
        url: ""
      },

      registerData: {
        name: "",
        number: "",
        attemptSubmit: false
      },
      optionformapower: [
        { label: "manOnly", value: "management only" },
        { label: "p2t5", value: "1~5 people" },
        { label: "p6t10", value: "6~10 people" },
        { label: "p11t20", value: "11~20 people" },
        { label: "p21t50", value: "21~50 people" },
        { label: "p51t100", value: "51~100 people" },
        { label: "p101t300", value: "101~300 people" },
        { label: "p301t500", value: "301~500 people" },
        { label: "p501t1000", value: "501~1000 people" },
        { label: "p1000p", value: "1001 or more" }
      ],
      optionYearEstablished: ["y_1", "y_2t5", "y_6t10", "y_11t20", "y_21p"],
      // corporationForm: {
      //   merchant_company_type: 'corporation',
      //   name: '',
      //   email: '',
      //   password: '',
      //   rePassword: '',
      //   shop_name: '',
      //   shop_address: '',
      //   no_of_employee: null,
      //   years_established: '',
      //   mobile: '',
      //   shop_type_id: null,

      // },

      // rules: {
      //   // name: [
      //   //   { required: true, message: 'Please input full name', trigger: 'blur' },
      //   //   // { required: true, message: this.placeholder.name, trigger: 'blur' },

      //   //   // { min: 3, max: 5, message: 'Length should be 3 to 5', trigger: 'blur' }
      //   // ],
      //   email: [
      //     { required: true, message: 'Please input email address', trigger: 'blur' },
      //     { type: 'email', message: 'Please input correct email address', trigger: ['blur', 'change'] }
      //   ],
      //   password: [
      //     { required: true, message: 'Please input password', trigger: 'blur' },
      //     { min: 8, message: '8 characters or more', trigger: 'blur' },
      //     // { type: 'alphabet', message: 'Contain both uppercase and lowercase letters', trigger: 'blur' },
      //     // { type: 'number', message: 'contains numbers or symbols', trigger: 'blur' },
      //     // { message: ' Avoid birthdays, email addresses, and easy-to-guess words', trigger: 'blur' },
      //   ],
      //   rePassword: [
      //   { required: true, message: 'Please input re-password', trigger: 'blur' },
      //     { min: 8, message: '8 characters or more', trigger: 'blur' },
      //   ],
      //   shop_name: [
      //   { required: true, message: 'Please input company name', trigger: 'blur' },
      //   ],
      //   shop_address: [
      //     { required: true, message: 'Please input company address', trigger: 'blur' }
      //   ],
      //   no_of_employee: [
      //     { required: true, message: 'Please input no of employee', trigger: 'blur' }
      //   ],
      //   years_established: [
      //     { required: true, message: 'Please input established years', trigger: 'blur' }
      //   ],
      //   mobile: [
      //     { required: true, message: 'Please input mobile number', trigger: 'blur' }
      //   ],
      //   shop_type_id: [
      //     { required: true, message: 'Please input business type', trigger: 'blur' }
      //   ]
      // },

      // <el-radio label="0" border>{{ $t('login.admin_1') }}</el-radio>
      //       <el-radio label="1" border>{{ $t('login.marchant_1') }}</el-radio>

      default_shop_type: [],

      default_business_type: [
        // { id: 0, name: 'login.admin_1', },
        // { id: 1, name: 'login.marchant_1',},
        { id: 0, name: "default_business_type.Mobile_business" },
        { id: 1, name: "default_business_type.Laptop_business" },
        { id: 2, name: "default_business_type.Food_business" },
        { id: 3, name: "default_business_type.Fashion_business" },
        { id: 4, name: "default_business_type.Resturant_business" },
        { id: 5, name: "default_business_type.Electronic_business" }
      ],

      usertypeselect: "Admin",
      //usertypeselect: "Shop Owner",

      userType: [
        { id: 0, name: "login.admin_1", url: "adminlogin", usertype: "Admin" },
        {
          id: 1,
          name: "login.marchant_1",
          url: "shoplogin",
          usertype: "Shop Owner"
        }
        // { id: 2, name: 'Mall Owner', url: 'malllogin' }
      ],
      userType2: [
        { id: 0, name: "Sole proprietor", url: "adminlogin" },
        { id: 1, name: "Corporation", url: "shoplogin" }
        // { id: 2, name: 'Mall Owner', url: 'malllogin' }
      ],

      corporationForm: {
        merchant_company_type: "corporation",
        name: "",
        email: "",
        password: "",
        rePassword: "",
        shop_name: "",
        shop_address: "",
        no_of_employee: null,
        years_established: "",
        mobile: "",
        shop_type_id: null,

        imageUrl: ""
      },

      // editCorporationForm
      // corporationForm: {
      //   merchant_company_type: 'corporation',
      //   name: this.editCorporationForm.name,
      //   email: this.editCorporationForm.email,
      //   password: '',
      //   rePassword: '',
      //   shop_name: this.editCorporationForm.shop_name,
      //   shop_address: this.editCorporationForm.shop_address,
      //   no_of_employee: this.editCorporationForm.no_of_employee,
      //   years_established: this.editCorporationForm.years_established,
      //   mobile: this.editCorporationForm.mobile,
      //   shop_type_id: this.editCorporationForm.shop_type_id,

      //   imageUrl:this.editCorporationForm.imageUrl

      // },

      resetPassword: {
        email: "",
        usertype: ""
      },
      otp: {
        setOtp: ""
      },
      passwordResetbyOTP: {
        newPassword: "",
        confirmPassword: ""
      },

      loginRules: {
        email: [
          {
            required: true,
            message: this.$t("alluserLogin.email"),
            trigger: "blur"
          }
          // { type: 'email', message: 'Please input correct email address', trigger: ['blur', 'change'] }
        ],
        phone: [
          {
            required: true,
            message: "addCustomerDialog.err_phone",
            trigger: "blur",
            validator: validatePhone
          }
        ],
        password: [
          {
            required: true,
            message: this.$t("alluserLogin.password"),
            trigger: "blur",
            validator: validatePassword
          }
        ]
      },

      // rules: {
      //   name: [{ required: true, message: this.$t('addCustomerDialog.errNameisRequired'), trigger: 'blur' }],
      //   departmentname: [{ required: true, message: this.$t('addCustomerDialog.errdepartmentname'), trigger: 'blur' }],
      //   contact_person: [{ required: true, message: this.$t('addCustomerDialog.err_contact_person'), trigger: 'blur' }],
      //   post_code:[{ required: true, message: 'addCustomerDialog.err_post_code', trigger: 'blur' }],
      //   address:[{ required: true, message: 'addCustomerDialog.err_address', trigger: 'blur' }],
      //   present_address:[{ required: true, message: 'addCustomerDialog.err_present_address', trigger: 'blur' }],
      //   phone:[{ required: true, message: 'addCustomerDialog.err_phone', trigger: 'blur' }],
      //   // address: [{ required: true, message: 'Address is required', trigger: 'blur' }],
      //   merchant_id: [{ required: true, message: 'Type is required', trigger: 'blur' }],

      // },

      url: {
        sendforotp: "otp/crt/ssl",
        verifyotp: "otp/verify"
      },
      passwordType: "password",
      loading: false,
      showDialog: false,
      redirect: undefined
    };
  },

  watch: {
    $route: {
      handler: function(route) {
        this.redirect = route.query && route.query.redirect;
      },
      immediate: true
    }
    // editCorporationForm(newVal,oldVal){
    //   this.editCorporationFormData = newVal
    // }
  },

  //Language Copy from here
  computed: {
    lang: {
      get() {
        return this.$store.state.app.language;
      },
      set(lang) {
        this.$i18n.locale = lang;
        this.$store.dispatch("setLanguage", lang);
      }
    },

    missingName: function() {
      return this.registerData.name === "";
    },
    wrongNumber: function() {
      return (
        this.isNumeric(this.registerData.number) === false ||
        this.registerData.number < 1 ||
        this.registerData.number > 10
      );
    }
  },
  //Language Copy til here

  created() {
    // this.$store.watch(
    //   (state)=>{
    //     return this.$store.getters.language
    //   },
    //   (newValue, oldValue)=>{
    //     //something changed do something
    //     // this.reinitchart(newValue)
    //     this.$refs.loginForm.validate(valid => {
    //       newValue
    //     })
    //   }
    // )

    this.$store.watch(
      state => {
        return this.$store.getters.language;
      },
      (newValue, oldValue) => {
        this.reloadLoginPage(newValue);
      }
    );

    //this.getMerchants()

    /*
    var kst=[]
    for (var k in this.optionYearEstablished){
      kst.push({label:k, value:this.optionYearEstablished[k]})
    }
    console.log(kst)*/
    this.getdefaultshoptype();
    // window.addEventListener('hashchange', this.afterQRScan)
  },
  destroyed() {
    // window.removeEventListener('hashchange', this.afterQRScan)
  },
  mounted() {
    this.AddUser();
    // if(this.editCorporationFormData){
    //   this.merchantEdit()
    // }
  },
  methods: {
    // merchantEdit(){
    //     this.corporationForm = {
    //     merchant_company_type: this.editCorporationFormData.merchant_company_type,
    //     name: this.editCorporationFormData.name,
    //     email: this.editCorporationFormData.email,
    //     password: this.editCorporationFormData.password,
    //     rePassword: this.editCorporationFormData.rePassword,
    //     shop_name: this.editCorporationFormData.shop_name,
    //     shop_address: this.editCorporationFormData.shop_address,
    //     no_of_employee: this.editCorporationFormData.no_of_employee,
    //     years_established: this.editCorporationFormData.years_established,
    //     mobile: this.editCorporationFormData.mobile,
    //     shop_type_id: this.editCorporationFormData.shop_type_id,
    //     imageUrl:this.editCorporationFormData.imageUrl
    //   },
    //   console.log("this.editCorporationFormData.name",this.editCorporationFormData.name,)
    // },

    merchantEdit() {
      setTimeout(() => {
        (this.corporationForm = {
          merchant_company_type: this.editCorporationForm.merchant_company_type,
          name: this.editCorporationForm.name,
          email: this.editCorporationForm.email,
          password: this.editCorporationForm.password,
          rePassword: this.editCorporationForm.rePassword,
          shop_name: this.editCorporationForm.shop_name,
          shop_address: this.editCorporationForm.shop_address,
          no_of_employee: this.editCorporationForm.no_of_employee,
          years_established: this.editCorporationForm.years_established,
          mobile: this.editCorporationForm.mobile,
          shop_type_id: this.editCorporationForm.shop_type_id,
          imageUrl: this.editCorporationForm.imageUrl
        }),
          console.log(
            "this.editCorporationForm.name",
            this.editCorporationForm.name
          );
      }, 2000);
    },

    merchantCrate() {
      this.corporationForm = {
        merchant_company_type: "corporation",
        name: "",
        email: "",
        password: "",
        rePassword: "",
        shop_name: "",
        shop_address: "",
        no_of_employee: "",
        years_established: "",
        mobile: "",
        shop_type_id: "",
        imageUrl: ""
      };
    },

    updateUserData() {
      const formData = new FormData();

      formData.append(
        "merchant_company_type",
        this.corporationForm.merchant_company_type
      );
      formData.append("name", this.corporationForm.name);
      formData.append("email", this.corporationForm.email);
      formData.append("password", this.corporationForm.password);
      formData.append("rePassword", this.corporationForm.rePassword);
      formData.append("shop_name", this.corporationForm.shop_name);
      formData.append("shop_address", this.corporationForm.shop_address);
      formData.append("no_of_employee", this.corporationForm.no_of_employee);
      formData.append(
        "years_established",
        this.corporationForm.years_established
      );
      formData.append("mobile", this.corporationForm.mobile);
      formData.append("shop_type_id", this.corporationForm.shop_type_id);
      formData.append("imageUrl", this.corporationForm.imageUrl);

      console.log("data", formData, this.corporationForm);
      // updateMerchant(formData, this.editCorporationFormData.merchant_type.merchant_id).then(() => {
      // editCorporationForm
      updateMerchant(
        formData,
        this.editCorporationForm.merchant_type.merchant_id
      ).then(() => {
        this.$emit("dialogVisibleFalse", false);
        this.$emit("getMerchantsAfterEdit", true);

        this.$notify({
          title: "Success",
          message: "Successfully Updated",
          type: "success",
          duration: 2000
        });
      });
    },
    AddUser() {
      if (this.user) {
        this.page = this.user;
        this.headerView = false;
        this.footerView = false;
      } else {
        this.page = "login";
      }
    },

    onClickButton(event) {
      this.$emit("clicked", "someValue");
    },

    // pageChange(){
    //   this.page = 'features';
    //   console.log('Page Change',this.page)
    // },

    // handleAvatarSuccess(file, filelist) {
    //   this.imageUrl = URL.createObjectURL(file.raw);
    //   this.files.logo = file.raw
    // },
    handleAvatarSuccess(file, filelist) {
      this.imageUrl = URL.createObjectURL(file.raw);
      this.corporationForm.imageUrl = file.raw;
    },

    isNumeric: function(n) {
      return !isNaN(parseFloat(n)) && isFinite(n);
    },

    validateForm: function(event) {
      this.attemptSubmit = true;
      if (this.missingName || this.wrongNumber) event.preventDefault();
    },

    getdefaultshoptype() {
      postJson("superadmin/shoptype/veiw", null, 0).then(response => {
        console.log("Shop Types=", response.data);
        this.default_shop_type = response.data.shoptype;
      });
    },

    showPwd() {
      if (this.passwordType === "password") {
        this.passwordType = "";
      } else {
        this.passwordType = "password";
      }
    },

    sendMobile_getOtp() {
      var a = this.usertypeselect;
      var b = null;
      this.userType.map(function(value, key) {
        if (value.id == a) {
          a = value.url;
          b = value.name;
        }
      });
      this.loginForm.url = a;
      this.loginForm.usertype = b;
      this.otp_data.return = null;
      this.otp_data.error = 0;
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          postJson(this.url.sendforotp, {
            usertype: this.loginForm.usertype,
            mobile: this.loginForm.phone
          }).then(res => {
            if (res.data.result) {
              if (res.data.otp_delete)
                this.otp_data.return = res.data.otp_delete;
              this.otp_data.error = 0;
              this.page = "otp_verify";
            } else {
              this.otp_data.error = 1;
              this.otp_data.errormsg = res.data.msg;
            }
            //console.log(res, res.data)
          });
        }
      });
    },
    veryfiyotp() {
      this.loading = true;
      this.otp_data.error = 0;
      if (this.loginForm.otp != null && this.loginForm.otp.length < 4) {
        this.$notify({
          title: "Not Complete",
          message: "Please enter 4 digit OTP",
          type: "error",
          duration: 3000
        });
        this.loading = false;
        this.otp_data.error = 1;
        this.otp_data.errormsg = "Please enter OTP";
        return;
      }
      console.log(this.loginForm);
      this.$store
        .dispatch("Login", this.loginForm)
        .then(() => {
          setTimeout(() => {
            this.loading = false;
          }, 1.5 * 1000);
          this.$router.push({ path: this.redirect || "/" });
        })
        .catch(() => {
          this.loading = false;
        });
    },

    emailLogin() {
      var a = this.usertypeselect;
      var b = null;
      this.userType.map(function(value, key) {
        if (value.usertype == a) {
          a = value.url;
          b = value.name;
        }
      });
      this.loginForm.url = a;
      this.loginForm.usertype = this.usertypeselect;

      this.$refs.loginForm.validate(valid => {
        if (valid) {
          this.login_working = true;
          console.log(this.loginForm, "login disabled", this.login_working);
          this.$store
            .dispatch("Login", this.loginForm)
            .then(() => {
              setTimeout(() => {
                this.loading = false;
                this.login_working = false;
              }, 1.5 * 1000);
              this.$router.push({ path: this.redirect || "/" });
            })
            .catch(error => {
              this.login_working = false;
              this.$notify({
                title: this.$t("errorMessage.title"),
                message: this.$t(error),
                type: "error"
              });
              this.loading = false;
            });
        } else {
          this.$notify({
            title: this.$t("errorMessage.title"),
            message: this.$t("errorMessage.messageAllFeilds"),
            type: "warning"
          });
        }
      });
    },

    CorporationLogin() {
      //console.log(this.corporationForm)
      this.$refs.corporationForm.validate(valid => {
        if (valid) {
          MerchantRegister(this.corporationForm).then(res => {
            console.log("this.corporationForm------->", this.corporationForm);
            if (res.data.code == 20000) {
              this.page = "login";
              this.$notify({
                title: this.$t("successMessage.title"),
                message: this.$t("successMessage.messageRegistered"),
                type: "success",
                duration: 2000
              });
            } else if (res.data.code == 40001) {
              //  this.page = 'login'
              this.$notify({
                title: this.$t("errorMessage.title"),
                message: this.$t("errorMessage.messageEmailTaken"),
                type: "error",
                duration: 5000
              });
            }
          });
          return;
        } else {
          this.$notify({
            title: this.$t("errorMessage.title"),
            // message:'Please input all the feilds',
            message: this.$t("errorMessage.messageAllFeilds"),
            duration: 5000,
            type: "error"
          });
          return;
        }
      });
      return;
      var a = this.usertypeselect;
      var b = null;
      this.userType.map(function(value, key) {
        if (value.id == a) {
          a = value.url;
          b = value.name;
        }
      });
      this.loginForm.url = a;
      this.loginForm.usertype = b;

      this.$refs.loginForm.validate(valid => {
        if (valid) {
          console.log(this.loginForm);
          this.$store
            .dispatch("Login", this.loginForm)
            .then(() => {
              setTimeout(() => {
                this.loading = false;
              }, 1.5 * 1000);
              this.$router.push({ path: this.redirect || "/" });
            })
            .catch(() => {
              this.loading = false;
            });
        }
      });
    },

    //  forgottenpassword
    forgottenpasswordEmail() {
      this.$refs.resetPassword.validate(valid => {
        if (valid) {
          ResetPasswordEmail(this.resetPassword).then(res => {
            if (res.data.result == "success") {
              this.page = "otp";
              this.$notify({
                title: this.$t("successMessage.title"),
                message: this.$t("ResetPassword.OTPsuccessfullySent"),
                type: "success",
                duration: 2000
              });
            } else if (res.data.result == false) {
              this.$notify({
                title: this.$t("errorMessage.title"),
                message: this.$t("ResetPassword.InvalidEmail"),
                type: "error",
                duration: 5000
              });
            }
          });
          return;
        } else {
          this.$notify({
            title: this.$t("errorMessage.title"),
            // message:'Please input all the feilds',
            message: this.$t("errorMessage.messageAllFeilds"),
            duration: 5000,
            type: "error"
          });
          return;
        }
      });
    },

    // againSendOTP
    againSendOTP() {
      const sendAgainOtp = new FormData();
      sendAgainOtp.append("email", this.resetPassword.email);
      sendAgainOtp.append("usertype", this.resetPassword.usertype);

      ResetPasswordEmail(sendAgainOtp).then(res => {
        if (res.data.code == 20000) {
          this.page = "otp";
          this.$notify({
            title: this.$t("successMessage.title"),
            message: this.$t("ResetPassword.AgainOTPSuccessfullySent"),
            type: "success",
            duration: 2000
          });
        } else if (res.data.code == 40001) {
          this.$notify({
            title: this.$t("errorMessage.title"),
            message: this.$t("ResetPassword.InvalidEmail"),
            type: "error",
            duration: 5000
          });
        }
      });
      return;
    },

    // handleOTP
    handleOTP() {
      const sendAgainOtp = new FormData();
      sendAgainOtp.append("email", this.resetPassword.email);
      sendAgainOtp.append("usertype", this.resetPassword.usertype);
      sendAgainOtp.append("otp", this.otp.setOtp);

      this.$refs.otp.validate(valid => {
        if (valid) {
          ResetPasswordOTP(sendAgainOtp).then(res => {
            // result == 'success'
            // code == 20000
            console.log("res.data.result", res.data.result);
            if (res.data.result == "success") {
              this.page = "passwordReset";
              this.$notify({
                title: this.$t("successMessage.title"),
                message: this.$t("ResetPassword.OTPsuccessfullyVerify"),
                type: "success",
                duration: 2000
              });
            } else if (res.data.result == "failed") {
              this.$notify({
                title: this.$t("errorMessage.title"),
                message: this.$t("ResetPassword.unverify"),
                type: "error",
                duration: 5000
              });
            }
          });
          return;
        } else {
          this.$notify({
            title: this.$t("errorMessage.title"),
            // message:'Please input all the feilds',
            message: this.$t("errorMessage.messageAllFeilds"),
            duration: 5000,
            type: "error"
          });
          return;
        }
      });
      // return
      // var a = this.usertypeselect
      // var b = null
      // this.userType.map(function (value, key) { if (value.id == a) { a = value.url; b = value.name } })
      // this.loginForm.url = a
      // this.loginForm.usertype = b

      // this.$refs.loginForm.validate(valid => {
      //   if (valid) {

      //     console.log(this.loginForm)
      //     this.$store.dispatch('Login', this.loginForm).then(() => {
      //       setTimeout(() => {
      //         this.loading = false
      //       }, 1.5 * 1000)
      //       this.$router.push({ path: this.redirect || '/' })
      //     }).catch(() => {
      //       this.loading = false
      //     })
      //   }
      // })
    },

    // handlePasswordResetbyOTP
    handlePasswordResetbyOTP() {
      const resetbyOTP = new FormData();
      resetbyOTP.append("email", this.resetPassword.email);
      resetbyOTP.append("usertype", this.resetPassword.usertype);
      resetbyOTP.append("otp", this.otp.setOtp);
      resetbyOTP.append("password", this.passwordResetbyOTP.newPassword);
      resetbyOTP.append(
        "retypepassword",
        this.passwordResetbyOTP.confirmPassword
      );

      this.$refs.passwordResetbyOTP.validate(valid => {
        if (valid) {
          ResetPasswordbyOTP(resetbyOTP).then(res => {
            if (res.data.result == true) {
              this.page = "login";
              this.$notify({
                title: this.$t("successMessage.title"),
                message: this.$t("ResetPassword.PasswordResetSuccessfullyDone"),
                type: "success",
                duration: 2000
              });
            } else if (res.data.code == 40001) {
              this.$notify({
                title: this.$t("errorMessage.title"),
                message: this.$t("error"),
                type: "error",
                duration: 5000
              });
            }
          });
          return;
        } else {
          this.$notify({
            title: this.$t("errorMessage.title"),
            // message:'Please input all the feilds',
            message: this.$t("errorMessage.messageAllFeilds"),
            duration: 5000,
            type: "error"
          });
          return;
        }
      });
    },

    getAutofillData() {
      var data = this.corporationForm.post_code;
      getAutofill(data).then(response => {
        var result = response.data.results[0];
        var address1 = result.address1;
        var address2 = result.address2;
        var address3 = result.address3;

        var address = address1.concat(address2, address3);
        this.corporationForm.shop_address = address;
        // console.log('address===>',address)
        // console.log('PostCode Data',result)
      });
    },

    handleLogin() {
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          this.loading = true;
          this.loginForm.usertype = this.usertypeselect;
          var a = this.usertypeselect;
          var b = null;
          this.userType.map(function(value, key) {
            if (value.id == a) {
              a = value.url;
              b = value.name;
            }
          });
          this.loginForm.url = a;
          this.loginForm.usertype = b;
          this.$store
            .dispatch("Login", this.loginForm)
            .then(() => {
              this.loading = false;
              this.$router.push({ path: this.redirect || "/" });
            })
            .catch(() => {
              this.loading = false;
            });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },

    reloadLoginPage(newValue) {
      // this.rules.dispose()
      this.loginRules = {
        email: [
          {
            required: true,
            message: this.$t("alluserLogin.email"),
            trigger: "blur"
          }
        ],
        password: [
          {
            required: true,
            message: this.$t("alluserLogin.password"),
            trigger: "blur"
          }
        ]
      };
    },

    afterQRScan() {
      // const hash = window.location.hash.slice(1)
      // const hashObj = getQueryObject(hash)
      // const originUrl = window.location.origin
      // history.replaceState({}, '', originUrl)
      // const codeMap = {
      //   wechat: 'code',
      //   tencent: 'code'
      // }
      // const codeName = hashObj[codeMap[this.auth_type]]
      // if (!codeName) {
      //   alert('第三方登录失败')
      // } else {
      //   this.$store.dispatch('LoginByThirdparty', codeName).then(() => {
      //     this.$router.push({ path: '/' })
      //   })
      // }
    }
  }
};
</script>

<style rel="stylesheet/scss" lang="scss">
/* 修复input 背景不协调 和光标变色 */
/* Detail see https://github.com/PanJiaChen/vue-element-admin/pull/927 */

/* $bg:#283443; */
$bg: #ffffff;
// $bg: none;

$light_gray: #eee;
$placeholder_Color: black;
$cursor: #000000;

@supports (-webkit-mask: none) and (not (cater-color: $cursor)) {
  // .login-container .el-input input {
  //   color: $cursor;
  //   &::first-line {
  //     color: $placeholder_Color;
  //   }
  // }

  .login-container .el-input input {
    background: transparent;
    -webkit-appearance: none;
    border-radius: 0px;
    padding: 12px 5px 12px 15px;
    color: black;
    height: 47px;
    width: 100% !important;
    caret-color: #000000;
  }
}

/* reset element-ui css */
.login-container {
  // .el-input {
  //   display: inline-block;
  //   height: 47px;
  //   width: 85%;

  //   input {
  //     background: transparent;
  //     border: 0px;
  //     -webkit-appearance: none;
  //     border-radius: 0px;
  //     padding: 12px 5px 12px 15px;
  //     // color: $light_gray;
  //     color: black;
  //     // height: 47px;
  //     caret-color: $cursor;

  //     &:-webkit-autofill {
  //       -webkit-box-shadow: 0 0 0px 1000px $bg inset !important;
  //       // -webkit-text-fill-color: $cursor !important;
  //     }
  //   }
  // }

  .el-input {
    display: inline-block;
    height: 47px;
    width: 85%;

    input {
      background: transparent;
      // border: 0px;
      -webkit-appearance: none;
      border-radius: 0px;
      padding: 12px 5px 12px 15px;
      // color: $light_gray;
      color: black;
      height: 47px;
      width: 395px;
      caret-color: $cursor;

      &:-webkit-autofill {
        -webkit-box-shadow: 0 0 0px 1000px $bg inset !important;
        // -webkit-text-fill-color: $cursor !important;
      }
    }
  }

  // .el-form-item {
  //   border: 1px solid rgba(255, 255, 255, 0.1);
  //   background: rgba(0, 0, 0, 0.1);
  //   border-radius: 5px;
  //   color: #454545;
  // }
}
</style>

<style rel="stylesheet/scss" lang="scss" scoped>
$bg: #2d3a4b;
$dark_gray: #889aa4;
$light_gray: #eee;

.login-container {
  /* position: fixed; */
  height: 100%;
  width: 100%;
  background-color: $bg;

  // .login-form {
  //   position: absolute;
  //   left: 0;
  //   right: 0;
  //   width: 520px;
  //   max-width: 100%;
  //   padding: 35px 35px 15px 35px;
  //   margin: 120px auto;
  // }
  // .login-form {
  //   position: absolute;
  //   left: 0;
  //   right: 0;
  //   /* width: 1680px; */
  //   width: 500px;
  //   max-width: 100%;
  //   padding: 35px 35px 15px 35px;
  //   margin: 120px auto;
  // }

  .login-form {
    position: absolute;
    left: 0;
    right: 0;
    /* width: 1680px; */
    width: 500px;
    max-width: 100%;
    padding: 35px 35px 15px 35px;
    margin: 0px auto;
  }
  .login-form-copyright {
    position: absolute;
    left: 0;
    right: 0;
    /* width: 1680px; */
    width: 500px;
    max-width: 100%;
    padding: 35px 35px 15px 35px;
    margin: 0px auto;
  }

  .tips {
    font-size: 14px;
    color: #fff;
    margin-bottom: 10px;

    span {
      &:first-of-type {
        margin-right: 16px;
      }
    }
  }

  .svg-container {
    padding: 6px 5px 6px 15px;
    color: $dark_gray;
    vertical-align: middle;
    width: 30px;
    display: inline-block;
  }

  // .title-container {
  //   position: relative;
  //   .title {
  //     font-size: 26px;
  //     color: $light_gray;
  //     margin: 0px auto 40px auto;
  //     text-align: center;
  //     font-weight: bold;
  //   }
  //   .set-language {
  //     color: #fff;
  //     position: absolute;
  //     top: 5px;
  //     right: 0px;
  //   }
  // }
  .title-container {
    position: relative;

    .title {
      font-size: 26px;
      color: $light_gray;
      margin: 0px auto 40px auto;
      text-align: center;
      font-weight: bold;
      color: #1e3a8a;
    }

    .password-reset-title {
      font-size: 26px;
      color: $light_gray;
      margin: 0px auto 40px auto;
      text-align: left;
      font-weight: bold;
      color: #1e3a8a;
    }

    .set-language {
      color: #1e3a8a;
      position: absolute;
      top: 5px;
      right: 0px;
    }
  }

  .show-pwd {
    position: absolute;
    right: 10px;
    top: 7px;
    font-size: 16px;
    color: $dark_gray;
    cursor: pointer;
    user-select: none;
  }

  .thirdparty-button {
    position: absolute;
    right: 35px;
    bottom: 28px;
  }

  .el-form-item__label {
    font-size: 20px !important;
    color: white !important;
    padding-top: 14px !important;
  }
}
</style>

<style scoped>
.main-content {
  width: 70%;
  border-radius: 20px;
  box-shadow: 0 5px 5px rgba(0, 0, 0, 0.4);
  margin: 5em auto;
  display: flex;
}

.company__info {
  /* background-color: #008080; */
  background-color: #1e3a8a;
  border-top-left-radius: 20px;
  border-bottom-left-radius: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: #fff;
}

.fa-android {
  font-size: 3em;
}

@media screen and (max-width: 640px) {
  .main-content {
    width: 90%;
  }

  .company__info {
    display: none;
  }

  .login_form {
    border-top-left-radius: 20px;
    border-bottom-left-radius: 20px;
  }
}

@media screen and (min-width: 642px) and (max-width: 800px) {
  .main-content {
    width: 70%;
  }
}

.row > h2 {
  color: #1e3a8a;
}

.login_form {
  background-color: #fff;
  border-top-right-radius: 20px;
  border-bottom-right-radius: 20px;
  border-top: 1px solid #ccc;
  border-right: 1px solid #ccc;
}

form {
  padding: 0 2em;
}

.form__input {
  width: 100%;
  border: 0px solid transparent;
  border-radius: 0;
  border-bottom: 1px solid #aaa;
  padding: 1em 0.5em 0.5em;
  padding-left: 2em;
  outline: none;
  margin: 1.5em auto;
  transition: all 0.5s ease;
}

.form__input:focus {
  border-bottom-color: #1e3a8a;
  box-shadow: 0 0 5px rgba(0, 80, 80, 0.4);
  border-radius: 4px;
}

.btn {
  transition: all 0.5s ease;
  width: 70%;
  border-radius: 30px;
  color: #1e3a8a;
  font-weight: 600;
  background-color: #fff;
  border: 1px solid #1e3a8a;
  margin-top: 1.5em;
  margin-bottom: 1em;
}

.btn:hover,
.btn:focus {
  background-color: #1e3a8a;
  color: #fff;
}

.required-class {
  display: inline-block;
  margin-bottom: 3px;
  border-radius: 4px;
  padding: 0 4px 1px 3px;
  background-color: #f8495e;
  color: #fff;
  vertical-align: middle;
  white-space: nowrap;
  font-weight: 400;
  font-size: 10px;
  line-height: 15px;
}

.email-title {
  display: inline-flex;
  position: relative;
  align-items: center;
  color: #000;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
}

.text-link-primary {
  /* color: #00b12c; */
  text-decoration: none;
  cursor: pointer;
}

.RequiredBadge {
  display: inline-block;
  margin-bottom: 3px;
  border-radius: 4px;
  padding: 0 4px 1px 3px;
  background-color: #f8495e;
  color: #fff;
  vertical-align: middle;
  white-space: nowrap;
  font-weight: 400;
  font-size: 10px;
  line-height: 15px;
}

.field-label {
  display: inline-flex;
  position: relative;
  align-items: center;
  color: #000;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
}
.field-label-new {
  position: relative;
  align-items: center;
  color: #000;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
}

.field-label .field-label__required {
  margin-top: 3px;
  margin-bottom: 2px;
  margin-left: 5px;
  padding-bottom: 0;
  line-height: 16px;
  vertical-align: top;
}

.login-comp {
  /* box-sizing: border-box; */
  /* border: 1px solid #ad1d1d; */
  -webkit-transition: 0.5s;
  transition: 0.5s;
  outline: none;
  background-color: white;
  /* border:1px solid red; */
  box-shadow: inset 0 0 0 1px #f8495e;
}

.login-comp:hover {
  box-shadow: inset 0 0 0 2px #000000;
  /* border: 3px solid #555; */
}

/* .login-comp:hover{
  box-shadow: inset 0 0 0 1px #302f2f;
} */

/* input[type=text] {
  
  box-sizing: border-box;
  border: 3px solid #bd1c1c;
  -webkit-transition: 0.5s;
  transition: 0.5s;
  outline: none;
}

input[type=text]:focus {
  border: 3px solid #555;
} */
.focus-change {
  background-color: #ffffff;
}

.focus-change:focus {
  background-color: #00b12c;
}

::placeholder {
  color: #411313db;
}

h2 {
  margin: 20px 0;
  text-align: center;
}

.form {
  /* max-width: 380px; */
  max-width: 580px;
  padding: 15px 35px 45px;
  margin: 0 auto;
  background-color: #fff;
  /* border: 1px solid rgba(0,0,0,0.1);   */
}

label {
  margin: 12px 0 2px 0;
}

button {
  margin: 15px 0 0 0;
}

.register-type {
  background-color: white;
}

.field-label-login {
  position: relative;
  align-items: center;
  color: #000;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
}

/* uplod section css */

.fontsr {
  font-size: smaller;
}
.fontm {
  font-size: medium;
}
.pl24 {
  padding-left: 24px;
}
.mt_6 {
  margin-top: -6px;
}
.py15 {
  padding-top: 15px;
  padding-bottom: 15px;
}
.mb5 {
  margin-bottom: 5px;
}
.mr40 {
  margin-right: 40px;
}
.floatleft {
  float: left;
}
.mt8 {
  margin-top: 8px;
}

.avatar-uploader {
  /* border: 1px dashed #d9d9d9; */
  border: 1px dashed #d9d9d9;
  width: 178px;
  height: 178px;
  /* border: 1px dashed #b02b2b; */

  background-color: white;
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

.logFooter {
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  text-align: center;
}
</style>
