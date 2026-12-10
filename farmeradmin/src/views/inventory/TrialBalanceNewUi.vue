<template>
  <div class="app-container">
    <h1 class="contents-header__title">{{ $t('accBalanceSheet.TrialBalance') }}</h1>
    <p class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('accBalanceSheet.TrialBalanceTag') }}</p>
    <!-- <div class="filter-container">
      <el-date-picker
        v-model="temp.fromDate"
        type="date"
        value-format="yyyy-MM-dd"
        placeholder="From Date">
      </el-date-picker>
    <el-date-picker
        v-model="temp.toDate"
        type="date"
        aria-required="true"
        value-format="yyyy-MM-dd"
        placeholder="To Date">
      </el-date-picker>
      <el-button v-waves style=" background-color: #00b12c; color: white;" icon="el-icon-search" @click="getOverviewReport">{{ $t('inventoryTrialBalance.generate') }}</el-button>
    </div> -->
<!-- New Section -->

<!-- <div class="vb-columnBase">
  <div class="filter-header">
    <h2 tabindex="-1" class="sc-bcXHqe sc-gswNZR sc-eDvSVe sc-jSUZER sc-ftTHYK cbJwHJ jMhPc chLGiP eHGTMz">
      <div style="vertical-align: inherit;">
        <div style="vertical-align: inherit;">Search condition</div>
      </div></h2>
      <span class="vb-dropdownButton">
        <span class="vb-withPopup">
          <span class="vb-withPopup__contentWrapper">
            <button type="button" aria-expanded="false" aria-controls="vb-withPopup_1__popup" aria-haspopup="true" class="vb-button vb-button--appearanceTertiary vb-button--rightIcon">
              <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" class="vb-button__icon vb-button__icon--right" focusable="false" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path fill="none" d="M0 0h24v24H0z">

                </path>
                <path d="M7 10l5 5 5-5z">

                </path>
              </svg>
              <div style="vertical-align: inherit;">
                <div style="vertical-align: inherit;">Search condition options</div>
              </div>
            </button>
          </span>
        </span>
      </span>
    </div>
    <div class="filters-group">
      <div class="vb-formControl vb-mb100 vb-mr100">
        <fieldset class="vb-formControl__fieldset">
          <legend class="vb-formControl__legend">
            <div class="vb-formControl__labelArea">
              <label id="vb-formControl_6" for="display_group_name" class="vb-formControlLabel">
                <span class="vb-formControlLabel__text">
                  <div style="vertical-align: inherit;">
                    <div style="vertical-align: inherit;">View Accounts</div>
                  </div></span>
                </label>
              </div>
            </legend>
            <div class="vb-formControl__formArea">
              <div class="btn-group">
                <button class="btn active">
                  <div style="vertical-align: inherit;">
                    <div style="vertical-align: inherit;">account</div>
                  </div></button><button class="btn ">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">Statement Display Name (Minor Category)</div>
                    </div>
                  </button>
                </div>
              </div>
            </fieldset>
          </div>
          <div class="vb-formControl vb-mb100 vb-mr100">
            <fieldset class="vb-formControl__fieldset">
              <legend class="vb-formControl__legend">
                <div class="vb-formControl__labelArea">
                  <label id="vb-formControl_7" for="display" class="vb-formControlLabel">
                    <span class="vb-formControlLabel__text">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">the tag to display</div>
                      </div>
                    </span>
                  </label>
                </div>
              </legend>
              <div class="vb-formControl__formArea">
                <div class="btn-group">
                  <button class="btn active">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">none</div>
                    </div>
                  </button>
                  <button class="btn ">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">Suppliers</div>
                    </div>
                  </button>
                  <button class="btn ">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">item</div>
                    </div>
                  </button>
                  <button class="btn ">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">Department</div>
                    </div>
                  </button>
                </div>
              </div>
            </fieldset>
          </div>
          <div class="vb-formControl vb-mb100 vb-mr100">
            <fieldset class="vb-formControl__fieldset">
              <legend class="vb-formControl__legend">
                <div class="vb-formControl__labelArea">
                  <label id="vb-formControl_8" for="compare_type" class="vb-formControlLabel">
                    <span class="vb-formControlLabel__text">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">comparison</div>
                      </div>
                    </span>
                  </label>
                </div>
              </legend>
              <div class="vb-formControl__formArea">
                <div class="btn-group">
                  <button class="btn btn-small active">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">none</div>
                    </div>
                  </button>
                  <button class="btn btn-small ">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">Year-on-year comparison</div>
                    </div>
                  </button>
                  <button class="btn btn-small ">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">3 period comparison</div>
                    </div>
                  </button>
                </div>
              </div>
            </fieldset>
          </div>
          <div class="vb-formControl vb-mb100 vb-mr100">
            <fieldset class="vb-formControl__fieldset">
              <legend class="vb-formControl__legend">
                <div class="vb-formControl__labelArea">
                  <label id="vb-formControl_9" for="term_type" class="vb-formControlLabel">
                    <span class="vb-formControlLabel__text">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">display increments</div>
                      </div>
                    </span>
                  </label>
                </div>
              </legend>
              <div class="vb-formControl__formArea">
                <div class="btn-group">
                  <button class="btn btn-small active">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">Monthly</div>
                    </div>
                  </button>
                  <button class="btn btn-small ">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">Daily</div>
                    </div>
                  </button>
                </div>
              </div>
            </fieldset>
          </div>
          <div class="vb-formControl vb-mb100 vb-mr100">
            <fieldset class="vb-formControl__fieldset">
              <legend class="vb-formControl__legend">
                <div class="vb-formControl__labelArea">
                  <label id="vb-formControl_10" for="targetFY" class="vb-formControlLabel">
                    <span class="vb-formControlLabel__text">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">Display year</div>
                      </div>
                    </span>
                  </label>
                </div>
              </legend>
              <div class="vb-formControl__formArea">
                <div class="vb-select vb-select--widthMedium">
                  <select name="fiscal_year" class="vb-select__body" id="targetFY" aria-label="Display year">
                    <option value="7431533">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">2022 (current fiscal year)</div>
                      </div></option>
                    </select>
                  </div>
                </div>
              </fieldset>
            </div>
            <div class="vb-formControl vb-mb100 vb-mr100">
              <fieldset class="vb-formControl__fieldset">
                <legend class="vb-formControl__legend">
                  <div class="vb-formControl__labelArea">
                    <span id="vb-formControl_11" class="vb-formControlLabel">
                      <span class="vb-formControlLabel__text">
                        <div style="vertical-align: inherit;">
                          <div style="vertical-align: inherit;">display period</div>
                        </div>
                      </span>
                    </span>
                  </div>
                </legend>
                <div class="vb-formControl__formArea">
                  <div title="2022-03-01〜2022-03-31" class="MonthPicker___StyledDiv-gy917x-0">
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">1</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">2</div>
                      </div>
                    </button>
                    <button aria-pressed="true" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">3</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">Four</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">Five</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">6</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">7</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">8</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">9</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">Ten</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">11</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">12</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">whole period</div>
                      </div>
                    </button>
                  </div>
                </div>
              </fieldset>
            </div>
            <div class="vb-formControl vb-mb100 vb-mr100">
              <fieldset class="vb-formControl__fieldset">
                <legend class="vb-formControl__legend">
                  <div class="vb-formControl__labelArea">
                    <label id="vb-formControl_12" for="partnerName" class="vb-formControlLabel">
                      <span class="vb-formControlLabel__text">
                        <div style="vertical-align: inherit;">
                          <div style="vertical-align: inherit;">Suppliers</div>
                        </div>
                      </span>
                    </label>
                  </div>
                </legend>
                <div class="vb-formControl__formArea">
                  <input name="partner_name" type="hidden" value="">
                  <input name="partnerId" type="hidden" value="">
                  <div class="tags-combobox    tags-combobox--with-division-tag">
                    <div class="tags-combobox__tagify-tag-container">

                    </div>
                    <div class="tags-combobox__tag-input-container">
                      <input id="partnerName" class="tags-combobox__tag-input " type="text" value="">
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>
            <div class="vb-formControlGroup vb-formControlGroup--block">

            </div>
            <div class="vb-formControl vb-mb100 vb-mr100">
              <fieldset class="vb-formControl__fieldset">
                <legend class="vb-formControl__legend">
                  <div class="vb-formControl__labelArea">
                    <label id="vb-formControl_13" for="itemName" class="vb-formControlLabel">
                      <span class="vb-formControlLabel__text">
                        <div style="vertical-align: inherit;">
                          <div style="vertical-align: inherit;">item</div>
                        </div>
                      </span>
                    </label>
                  </div>
                </legend>
                <div class="vb-formControl__formArea">
                  <input name="item_name" type="hidden" value="">
                  <input name="itemId" type="hidden" value="">
                  <div class="tags-combobox    tags-combobox--with-division-tag">
                    <div class="tags-combobox__tagify-tag-container">

                    </div>
                    <div class="tags-combobox__tag-input-container">
                      <input id="itemName" class="tags-combobox__tag-input " type="text" value="">
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>
            <div class="vb-formControl vb-mb100 vb-mr100">
              <fieldset class="vb-formControl__fieldset">
                <legend class="vb-formControl__legend">
                  <div class="vb-formControl__labelArea">
                    <label id="vb-formControl_14" for="sectionName" class="vb-formControlLabel">
                      <span class="vb-formControlLabel__text">
                        <div style="vertical-align: inherit;">
                          <div style="vertical-align: inherit;">Department</div>
                        </div>
                      </span>
                    </label>
                  </div>
                </legend>
                <div class="vb-formControl__formArea">
                  <input name="section_name" type="hidden" value="">
                  <input name="sectionId" type="hidden" value="">
                  <div class="tags-combobox    tags-combobox--with-division-tag">
                    <div class="tags-combobox__tagify-tag-container">

                    </div>
                    <div class="tags-combobox__tag-input-container">
                      <input id="sectionName" class="tags-combobox__tag-input " type="text" value="">
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>
            <div class="vb-formControl vb-mb100 vb-mr100">
              <fieldset class="vb-formControl__fieldset">
                <legend class="vb-formControl__legend">
                  <div class="vb-formControl__labelArea">
                    <label id="vb-formControl_15" for="tag_name" class="vb-formControlLabel">
                      <span class="vb-formControlLabel__text">
                        <div style="vertical-align: inherit;">
                          <div style="vertical-align: inherit;">memo tag</div>
                        </div>
                      </span>
                    </label>
                  </div>
                </legend>
                <div class="vb-formControl__formArea">
                  <input name="tag_name" type="hidden" value="">
                  <input name="tagId" type="hidden" value="">
                  <div class="tags-combobox    tags-combobox--with-division-tag">
                    <div class="tags-combobox__tagify-tag-container">

                    </div>
                    <div class="tags-combobox__tag-input-container">
                      <input id="tag_name" class="tags-combobox__tag-input " type="text" value="">
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>
            <span class="submit-button">
              <button class="vb-button vb-button--appearancePrimary vb-mr100">
                <div style="vertical-align: inherit;">
                  <div style="vertical-align: inherit;">Narrow down</div>
                </div>
              </button>
              <button class="vb-button vb-button--appearanceTertiary">
                <div style="vertical-align: inherit;">
                  <div style="vertical-align: inherit;">Clear conditions</div>
                </div>
              </button>
            </span>
          </div>
        </div> -->


        <div class="">
  <div class="filter-header">
    <h2 tabindex="-1" class="sc-bcXHqe sc-gswNZR sc-eDvSVe sc-jSUZER sc-ftTHYK cbJwHJ jMhPc chLGiP eHGTMz">
      <div style="vertical-align: inherit;">
        <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.Searchcondition') }}</div>
      </div></h2>
      <span class="vb-dropdownButton">
        <span class="vb-withPopup">
          <span class="vb-withPopup__contentWrapper">
            <button type="button" aria-expanded="false" aria-controls="vb-withPopup_1__popup" aria-haspopup="true" class="vb-button vb-button--appearanceTertiary vb-button--rightIcon">
              <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" class="vb-button__icon vb-button__icon--right" focusable="false" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path fill="none" d="M0 0h24v24H0z">

                </path>
                <path d="M7 10l5 5 5-5z">

                </path>
              </svg>
              <div style="vertical-align: inherit; margin-right: 15px;">
                <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.Searchconditionoptions') }}</div>
              </div>
            </button>
          </span>
        </span>
      </span>
    </div>
    <div class="filters-group">
      <div class="vb-formControl vb-mb100 vb-mr100">
        <fieldset class="vb-formControl__fieldset">
          <legend class="vb-formControl__legend">
            <div class="vb-formControl__labelArea">
              <label id="vb-formControl_6" for="display_group_name" class="vb-formControlLabel">
                <span class="vb-formControlLabel__text">
                  <div style="vertical-align: inherit;">
                    <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.ViewAccounts') }}</div>
                  </div></span>
                </label>
              </div>
            </legend>
            <div class="vb-formControl__formArea">
              <div class="btn-group">
                <button class="btn active">
                  <div style="vertical-align: inherit;">
                    <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.account') }}</div>
                  </div></button><button class="btn ">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.StatementDisplayName') }}</div>
                    </div>
                  </button>
                </div>
              </div>
            </fieldset>
          </div>
          <div class="vb-formControl vb-mb100 vb-mr100">
            <fieldset class="vb-formControl__fieldset">
              <legend class="vb-formControl__legend">
                <div class="vb-formControl__labelArea">
                  <label id="vb-formControl_7" for="display" class="vb-formControlLabel">
                    <span class="vb-formControlLabel__text">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.thetagtodisplay') }}</div>
                      </div>
                    </span>
                  </label>
                </div>
              </legend>
              <div class="vb-formControl__formArea">
                <div class="btn-group">
                  <button class="btn active">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.none') }}</div>
                    </div>
                  </button>
                  <button class="btn ">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.Suppliers') }}</div>
                    </div>
                  </button>
                  <button class="btn ">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.item') }}</div>
                    </div>
                  </button>
                  <button class="btn ">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.Department') }}</div>
                    </div>
                  </button>
                </div>
              </div>
            </fieldset>
          </div>
          <div class="vb-formControl vb-mb100 vb-mr100">
            <fieldset class="vb-formControl__fieldset">
              <legend class="vb-formControl__legend">
                <div class="vb-formControl__labelArea">
                  <label id="vb-formControl_8" for="compare_type" class="vb-formControlLabel">
                    <span class="vb-formControlLabel__text">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.comparison') }}</div>
                      </div>
                    </span>
                  </label>
                </div>
              </legend>
              <div class="vb-formControl__formArea">
                <div class="btn-group">
                  <button class="btn btn-small active">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.none') }}</div>
                    </div>
                  </button>
                  <button class="btn btn-small ">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.YearOnYearComparison') }}</div>
                    </div>
                  </button>
                  <button class="btn btn-small ">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">{{ $t('accBalanceSheet._3PeriodComparison') }}</div>
                    </div>
                  </button>
                </div>
              </div>
            </fieldset>
          </div>
          <div class="vb-formControl vb-mb100 vb-mr100">
            <fieldset class="vb-formControl__fieldset">
              <legend class="vb-formControl__legend">
                <div class="vb-formControl__labelArea">
                  <label id="vb-formControl_9" for="term_type" class="vb-formControlLabel">
                    <span class="vb-formControlLabel__text">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.displayincrements') }}</div>
                      </div>
                    </span>
                  </label>
                </div>
              </legend>
              <div class="vb-formControl__formArea">
                <div class="btn-group">
                  <button class="btn btn-small active">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.Monthly') }}</div>
                    </div>
                  </button>
                  <button class="btn btn-small ">
                    <div style="vertical-align: inherit;">
                      <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.Daily') }}</div>
                    </div>
                  </button>
                </div>
              </div>
            </fieldset>
          </div>
          <div class="vb-formControl vb-mb100 vb-mr100">
            <fieldset class="vb-formControl__fieldset">
              <legend class="vb-formControl__legend">
                <div class="vb-formControl__labelArea">
                  <label id="vb-formControl_10" for="targetFY" class="vb-formControlLabel">
                    <span class="vb-formControlLabel__text">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.DisplayYear') }}</div>
                      </div>
                    </span>
                  </label>
                </div>
              </legend>
              <div class="vb-formControl__formArea">
                <div class="vb-select vb-select--widthMedium">
                  <select name="fiscal_year" class="vb-select__body" id="targetFY" aria-label="Display year">
                    <option value="7431533">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">2022 (current fiscal year)</div>
                      </div></option>
                    </select>
                  </div>
                </div>
              </fieldset>
            </div>
            <div class="vb-formControl vb-mb100 vb-mr100">
              <fieldset class="vb-formControl__fieldset">
                <legend class="vb-formControl__legend">
                  <div class="vb-formControl__labelArea">
                    <span id="vb-formControl_11" class="vb-formControlLabel">
                      <span class="vb-formControlLabel__text">
                        <div style="vertical-align: inherit;">
                          <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.displayPeriod') }}</div>
                        </div>
                      </span>
                    </span>
                  </div>
                </legend>
                <div class="vb-formControl__formArea">
                  <div title="2022-03-01〜2022-03-31" class="MonthPicker___StyledDiv-gy917x-0">
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">1</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">2</div>
                      </div>
                    </button>
                    <button aria-pressed="true" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">3</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.Four') }}</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.Five') }}</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">6</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">7</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">8</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">9</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.Ten') }}</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">11</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">12</div>
                      </div>
                    </button>
                    <button aria-pressed="false" class="Button___StyledButton-sc-1921an5-0 cBaoHy">
                      <div style="vertical-align: inherit;">
                        <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.wholePeriod') }}</div>
                      </div>
                    </button>
                  </div>
                </div>
              </fieldset>
            </div>
            <div class="vb-formControl vb-mb100 vb-mr100">
              <fieldset class="vb-formControl__fieldset">
                <legend class="vb-formControl__legend">
                  <div class="vb-formControl__labelArea">
                    <label id="vb-formControl_12" for="partnerName" class="vb-formControlLabel">
                      <span class="vb-formControlLabel__text">
                        <div style="vertical-align: inherit;">
                          <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.Suppliers') }}</div>
                        </div>
                      </span>
                    </label>
                  </div>
                </legend>
                <div class="vb-formControl__formArea">
                  <input name="partner_name" type="hidden" value="">
                  <input name="partnerId" type="hidden" value="">
                  <div class="tags-combobox    tags-combobox--with-division-tag">
                    <div class="tags-combobox__tagify-tag-container">

                    </div>
                    <div class="tags-combobox__tag-input-container">
                      <input id="partnerName" class="tags-combobox__tag-input " type="text" value="">
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>
            <div class="vb-formControlGroup vb-formControlGroup--block">

            </div>
            <div class="vb-formControl vb-mb100 vb-mr100">
              <fieldset class="vb-formControl__fieldset">
                <legend class="vb-formControl__legend">
                  <div class="vb-formControl__labelArea">
                    <label id="vb-formControl_13" for="itemName" class="vb-formControlLabel">
                      <span class="vb-formControlLabel__text">
                        <div style="vertical-align: inherit;">
                          <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.item') }}</div>
                        </div>
                      </span>
                    </label>
                  </div>
                </legend>
                <div class="vb-formControl__formArea">
                  <input name="item_name" type="hidden" value="">
                  <input name="itemId" type="hidden" value="">
                  <div class="tags-combobox    tags-combobox--with-division-tag">
                    <div class="tags-combobox__tagify-tag-container">

                    </div>
                    <div class="tags-combobox__tag-input-container">
                      <input id="itemName" class="tags-combobox__tag-input " type="text" value="">
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>
            <div class="vb-formControl vb-mb100 vb-mr100">
              <fieldset class="vb-formControl__fieldset">
                <legend class="vb-formControl__legend">
                  <div class="vb-formControl__labelArea">
                    <label id="vb-formControl_14" for="sectionName" class="vb-formControlLabel">
                      <span class="vb-formControlLabel__text">
                        <div style="vertical-align: inherit;">
                          <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.Department') }}</div>
                        </div>
                      </span>
                    </label>
                  </div>
                </legend>
                <div class="vb-formControl__formArea">
                  <input name="section_name" type="hidden" value="">
                  <input name="sectionId" type="hidden" value="">
                  <div class="tags-combobox    tags-combobox--with-division-tag">
                    <div class="tags-combobox__tagify-tag-container">

                    </div>
                    <div class="tags-combobox__tag-input-container">
                      <input id="sectionName" class="tags-combobox__tag-input " type="text" value="">
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>
            <div class="vb-formControl vb-mb100 vb-mr100">
              <fieldset class="vb-formControl__fieldset">
                <legend class="vb-formControl__legend">
                  <div class="vb-formControl__labelArea">
                    <label id="vb-formControl_15" for="tag_name" class="vb-formControlLabel">
                      <span class="vb-formControlLabel__text">
                        <div style="vertical-align: inherit;">
                          <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.memoTag') }}</div>
                        </div>
                      </span>
                    </label>
                  </div>
                </legend>
                <div class="vb-formControl__formArea">
                  <input name="tag_name" type="hidden" value="">
                  <input name="tagId" type="hidden" value="">
                  <div class="tags-combobox    tags-combobox--with-division-tag">
                    <div class="tags-combobox__tagify-tag-container">

                    </div>
                    <div class="tags-combobox__tag-input-container">
                      <input id="tag_name" class="tags-combobox__tag-input " type="text" value="">
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>
            <span class="submit-button">
              <button class="vb-button vb-button--appearancePrimary background_color_button vb-mr100">
                <div style="vertical-align: inherit;">
                  <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.Narrowdown') }}</div>
                </div>
              </button>
              <button class="vb-button vb-button--appearanceTertiary">
                <div style="vertical-align: inherit;">
                  <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.clearConditios') }}</div>
                </div>
              </button>
            </span>
          </div>
        </div>
<!-- New Section -->

<el-tabs v-model="activeName" @tab-click="handleClick">
    <el-tab-pane :label=" $t('accBalanceSheet.Profitandlossstatement') " name="first">
      <!-- Profit and loss statement -->
      <div style="width: 100%; height: 80px;">
      <div class="vb-withSideContent__sideContent"  style=" float: right; ">
        <div class="sc-bcXHqe sc-gswNZR sc-hLBbgP gqApFk cimvEv">
          <label for="monetary-scale-select" class="vb-formControlLabel">
            <span class="vb-formControlLabel__text">
              <div style="vertical-align: inherit;">
                <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.displayUnit') }}</div>
              </div>
            </span>
          </label>
          <div class="vb-select vb-select--widthFull vb-ml100">
            <select class="vb-select__body" id="monetary-scale-select" aria-label="text field">
              <option value="1">
                <div style="vertical-align: inherit;">
                  <div style="vertical-align: inherit;">{{ $t('accBalanceSheet.cirele') }}</div>
                </div>
              </option>
              <option value="1000">
                <div style="vertical-align: inherit;">
                  <div style="vertical-align: inherit;">1,000 yen</div>
                </div>
              </option>
            </select>
          </div>
        </div>
      </div>
    </div>



    <el-table
      :data="tableData"
      style="width: 100%">
      <el-table-column
        prop="name"
        label=""
        width="380px">
      </el-table-column>
      
      <el-table-column
        prop="_202202"
        :label="$t('accBalanceSheet._202303end')">
      </el-table-column>
      <el-table-column
        prop="debitAmount"
        :label="$t('accBalanceSheet.debitamount')">
      </el-table-column>
      <el-table-column
        prop="creditAmount"
        :label="$t('accBalanceSheet.creditamount')">
      </el-table-column>
      <el-table-column
        prop="totalBalance"
        :label="$t('accBalanceSheet.totalbalance')">
      </el-table-column>
      <el-table-column
        prop="EndofMarch2022"
        :label="$t('accBalanceSheet.endofmarch2023')">
      </el-table-column>
      <el-table-column
        prop="compositionRatio"
        :label="$t('accBalanceSheet.compositionratio')">
      </el-table-column>
    </el-table>
    
    <!-- <el-collapse accordion>
  <el-collapse-item name="1">
    <template slot="title">
       Income amount
    </template>
    <el-table
      :data="tableData2"
      style="width: 100%">
      <el-table-column
        prop="name"
        
        width="380px">
      </el-table-column>
      
      <el-table-column
        prop="_202202"
        >
      </el-table-column>
      <el-table-column
        prop="debitAmount"
        >
      </el-table-column>
      <el-table-column
        prop="creditAmount"
       >
      </el-table-column>
      <el-table-column
        prop="totalBalance"
        >
      </el-table-column>
      <el-table-column
        prop="EndofMarch2022"
        >
      </el-table-column>
      <el-table-column
        prop="compositionRatio"
        >
      </el-table-column>
    </el-table>
  </el-collapse-item>
  </el-collapse> -->


      <!-- <el-collapse accordion>
  <el-collapse-item name="1">
    <template slot="title">
       Income amount
    </template>
    
  </el-collapse-item>

  <el-collapse-item name="2">
    <template slot="title">
       Income amount total
    </template>
  </el-collapse-item>

  <el-collapse-item name="3">
    <template slot="title">
       Cost of sales
    </template>
  </el-collapse-item>
  <el-collapse-item name="4">
    <template slot="title">
       Total cost of sales
    </template>
  </el-collapse-item>
  <el-collapse-item name="5">
    <template slot="title">
       gross profit
    </template>
  </el-collapse-item>
  <el-collapse-item name="6">
    <template slot="title">
       expense
    </template>
  </el-collapse-item>
  <el-collapse-item name="7">
    <template slot="title">
       Expense
    </template>
  </el-collapse-item>
  <el-collapse-item name="8">
    <template slot="title">
       Expense total
    </template>
  </el-collapse-item>

  <el-collapse-item name="9">
    <template slot="title">
       Operation profit and loss
    </template>
  </el-collapse-item>
  <el-collapse-item name="10">
    <template slot="title">
       Carry-back amount, etc.
    </template>
  </el-collapse-item>
  <el-collapse-item name="11">
    <template slot="title">
       Carry-back amount, etc. Total
    </template>
  </el-collapse-item>
  <el-collapse-item name="12">
    <template slot="title">
       Transfer amount, etc.
    </template>
  </el-collapse-item>
  <el-collapse-item name="13">
    <template slot="title">
       Transferred amount, etc. Total
    </template>
  </el-collapse-item>
  <el-collapse-item name="14">
    <template slot="title">
       Net profit and loss calculation
    </template>
  </el-collapse-item>
  
</el-collapse> -->

    </el-tab-pane>






    <el-tab-pane :label="$t('accBalanceSheet.Balancesheet')" name="second">
      
       <!-- Profit and loss statement -->
       <div style="width: 100%; height: 80px;">
      <div class="vb-withSideContent__sideContent"  style=" float: right; ">
        <div class="sc-bcXHqe sc-gswNZR sc-hLBbgP gqApFk cimvEv">
          <label for="monetary-scale-select" class="vb-formControlLabel">
            <span class="vb-formControlLabel__text">
              <div style="vertical-align: inherit;">
                <div style="vertical-align: inherit;">display unit</div>
              </div>
            </span>
          </label>
          <div class="vb-select vb-select--widthFull vb-ml100">
            <select class="vb-select__body" id="monetary-scale-select" aria-label="text field">
              <option value="1">
                <div style="vertical-align: inherit;">
                  <div style="vertical-align: inherit;">circle</div>
                </div>
              </option>
              <option value="1000">
                <div style="vertical-align: inherit;">
                  <div style="vertical-align: inherit;">1,000 yen</div>
                </div>
              </option>
            </select>
          </div>
        </div>
      </div>
    </div>



    <el-table
      :data="tableDataBalanceSheet"
      style="width: 100%">
      <el-table-column
        prop="name"
        label=""
        width="380px">
      </el-table-column>
      
      <el-table-column
        prop="_202202"
        :label="$t('accBalanceSheet._202303end')">
      </el-table-column>
      <el-table-column
        prop="debitAmount"
        :label="$t('accBalanceSheet.debitamount')">
      </el-table-column>
      <el-table-column
        prop="creditAmount"
        :label="$t('accBalanceSheet.creditamount')">
      </el-table-column>
      <el-table-column
        prop="totalBalance"
        :label="$t('accBalanceSheet.totalbalance')">
      </el-table-column>
      <el-table-column
        prop="EndofMarch2022"
        :label="$t('accBalanceSheet.endofmarch2023')">
      </el-table-column>
      <el-table-column
        prop="compositionRatio"
        :label="$t('accBalanceSheet.compositionratio')">
      </el-table-column>
    </el-table>
    </el-tab-pane>
  </el-tabs>
    
    <!-- <el-row v-loading="listLoading" :gutter="20" element-loading-text="Loading..." element-loading-spinner="el-icon-loading">
      <el-col :span="16" :offset="4">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>{{ $t('inventoryTrialBalance.expenses') }}</span>
            <span style="float: right; padding: 3px 0" type="text">{{ $t('inventoryTrialBalance.total') }}</span>
          </div>
          <div v-for="(expense, index) in report.expense" :key="index" class="text item">
            <span style="">{{ expense.nominal_account.nominal_record.Caption }}</span>
            <span style="float:right;">{{ expense.sum ? expense.sum.toLocaleString():0 }}</span>
          </div>

          <div class="footer" style="border-top: 1px solid #dddddd;padding-top: 18px;">
            <span>{{ $t('inventoryTrialBalance.total_expenses') }}</span>
            <el-button style="float: right; padding: 3px 0" type="text">{{ Sum(report.expense).toLocaleString() }}</el-button>
          </div>
        </el-card>
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>{{ $t('inventoryTrialBalance.revenue') }}</span>
            <span style="float: right; padding: 3px 0" type="text">{{ $t('inventoryTrialBalance.total_revenue') }}</span>
          </div>
          <div v-for="(revenue, index) in report.revenue" :key="index" class="text item">
            <span style="">{{ revenue.nominal_account.nominal_record.Caption }}</span>
            <span style="float:right;">{{ revenue.sum ? revenue.sum.toLocaleString(): 0 }}</span>
          </div>

          <div class="footer" style="border-top: 1px solid #dddddd;padding-top: 18px;">
            <span>{{ $t('inventoryTrialBalance.total_revenue') }}</span>
            <el-button style="float: right; padding: 3px 0" type="text">{{ Sum(report.revenue).toLocaleString() }}</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row> -->
    <!-- <el-row :gutter="20">
      <el-col :span="16" :offset="4">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>{{ $t('inventoryTrialBalance.profit') }}</span>
            <span style="float: right; padding: 3px 0" type="text">{{ $t('inventoryTrialBalance.total') }}</span>
          </div>
          <div class="text item">
            <span style="">{{ $t('inventoryTrialBalance.profit_total_revenue') }}</span>
            <span style="float:right;">{{ revenue.toLocaleString() }}</span>
          </div>
          <div class="text item">
            <span style="">{{ $t('inventoryTrialBalance.profit_total_expense') }}</span>
            <span style="float:right;">{{ expense.toLocaleString() }}</span>
          </div>
          <div class="text item">
            <span style="">{{ $t('inventoryTrialBalance.profit_total_purchase') }}</span>
            <span style="float:right;">{{ purchase.toLocaleString() }}</span>
          </div>


          <div class="footer" style="border-top: 1px solid #dddddd;padding-top: 18px;">
            <span>{{ $t('inventoryTrialBalance.total_profit') }}</span>
            <el-button style="float: right; padding: 3px 0" type="text">{{ profit }}</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row> -->
 
 
 
 
 </div>
</template>

<script>
import { overviewReport } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
var moment = require('moment')
export default {
  name: 'Employee',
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
      activeName: 'first',

      tableData: [{
            name: 'Income amount',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00',

          }, {
            name: 'Income amount total',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          }, {
            name: 'Cost of sales',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          }, {
            name: 'Total cost of sales',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          }, {
            name: 'gross profit',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          }, {
            name: 'expense',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          }, {
            name: 'Expense total',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          }, {
            name: 'Operating profit and loss',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          }, {
            name: 'Carry-back amount, etc.',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          }, {
            name: 'Carry-back amount, etc. Total',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          }, {
            name: 'Transfer amount, etc.',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          }, {
            name: 'Transferred amount, etc. Total',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          }, {
            name: 'Net profit and loss calculation',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          }, 
        ],

        tableDataBalanceSheet: [{
            name: 'Current assets',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00',

          }, {
            name: 'Fixed assets',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          },{
            name: 'Business owner Icon',
            _202202: '',
            debitAmount: '',
            creditAmount:'',
            totalBalance:'',
            EndofMarch2022:'',
            compositionRatio:''
          },{
            name: 'Not Set',
            _202202: '',
            debitAmount: '',
            creditAmount:'',
            totalBalance:'',
            EndofMarch2022:'',
            compositionRatio:''
          },{
            name: 'assets',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          },{
            name: '',
            _202202: '',
            debitAmount: 'Liabilities section',
            creditAmount:'',
            totalBalance:'',
            EndofMarch2022:'',
            compositionRatio:''
          },{
            name: 'Current Liabilities',
            _202202: '',
            debitAmount: '',
            creditAmount:'',
            totalBalance:'',
            EndofMarch2022:'',
            compositionRatio:''
          },{
            name: 'Current Liabilities',
            _202202: '',
            debitAmount: '',
            creditAmount:'',
            totalBalance:'',
            EndofMarch2022:'',
            compositionRatio:''
          }, {
            name: 'fixed liability',
            _202202: '',
            debitAmount: '',
            creditAmount:'',
            totalBalance:'',
            EndofMarch2022:'',
            compositionRatio:''
          },{
            name: 'business owner',
            _202202: '',
            debitAmount: '',
            creditAmount:'',
            totalBalance:'',
            EndofMarch2022:'',
            compositionRatio:''
          },{
            name: 'liabilities',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          },{
            name: '',
            _202202: '',
            debitAmount: 'capital',
            creditAmount:'',
            totalBalance:'',
            EndofMarch2022:'',
            compositionRatio:''
          }, {
            name: 'Net Profit and Loss Calculation (Real Estate)',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          }, {
            name: 'Net profit and loss calculation',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          }, {
            name: 'capital',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00'
          }
        ],


        tableData2: [{
            name: 'Income amount',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00',

          }
        ],

        currentAssetsData: [{
            name: 'current assets',
            _202202: '0',
            debitAmount: '0',
            creditAmount:'0',
            totalBalance:'0',
            EndofMarch2022:'0',
            compositionRatio:'0.00',

          }
        ],

        tableDataForBalanceSheet:[{
            name: '',
            _202202: '',
            debitAmount: 'assets',
            creditAmount:'',
            totalBalance:'',
            EndofMarch2022:'',
            compositionRatio:'',

          }
        ],



      temp: {
        fromDate: moment().format('YYYY-MM-DD'),
        toDate: moment().format('YYYY-MM-DD')
      },
      lists: [],
      extra: {},
      listLoading: false,
      total_buying: 0,
      profit: 0,
      revenue: 0,
      expense: 0,
      purchase: 0,
      report: {
        expense: [
          {
            nominal_account: {
              nominal_record: {}
            }
          }
        ],
        revenue: [
          {
            nominal_account: {
              nominal_record: {}
            }
          }
        ]
      },
      rules: {
        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        title: [{ required: true, message: 'title is required', trigger: 'blur' }]
      }
    }
  },
  created() {
  },
  methods: {
    getOverviewReport() {
      this.listLoading = true
      overviewReport(this.temp).then(response => {
        this.report.expense = response.data.data.report.expense
        this.report.revenue = response.data.data.report.revenue
        this.revenue = this.Sum(this.report.revenue)
        this.expense = this.Sum(this.report.expense)
        this.purchase = this.PurchaseSum(this.report.revenue)
        // const totalExpense = parseFloat(this.expense) + parseFloat(this.purchase)
        const totalExpense = parseFloat(this.expense)
        this.profit = parseFloat(this.revenue - totalExpense).toLocaleString()
        this.listLoading = false
      })
    },
    getOverviewReport2() {
      this.listLoading = true
      const vm = this
      vm.profit = 0
      vm.revenue = 0
      vm.expense = 0
      vm.total_buying = 0
      overviewReport(this.temp).then(response => {
        this.lists = response.data.data.map(function(list) {
          if (list.NominalAccount.id == '33') {
            // list.child.push(response.data.extra)
            list.total = parseFloat(list.total)
            vm.expense = list.total
          }

          vm.revenue = list.total
          if (isNaN(list.totalBuying)) {
            list.totalBuying = 0
          }
          const TotalExpense = parseFloat(vm.expense) + parseFloat(list.totalBuying)
          const profit = parseFloat(vm.revenue - TotalExpense).toFixed(2)
          vm.profit = parseFloat(profit).toLocaleString()
          vm.total_buying = parseFloat(list.totalBuying).toLocaleString()
          list.total = parseFloat(list.total).toLocaleString()
          return list
        })
        this.listLoading = false
      })
    },
    getOverviewReport1() {
      this.listLoading = true
      const vm = this
      vm.profit = 0
      overviewReport(this.temp).then(response => {
        let expense = null
        let revenue = null
        this.lists = response.data.data.map(function(list) {
          if (list.NominalAccount == '33') {
            // list.child.push(response.data.extra)
            list.total = parseFloat(list.total).toLocaleString()
            expense = list.total
          }

          revenue = list.total
          const profit = parseFloat(revenue - expense).toFixed(2)
          vm.profit = parseFloat(profit).toLocaleString()
          vm.total_buying = parseFloat(list.totalBuying).toLocaleString()
          list.total = parseFloat(list.total).toLocaleString()
          return list
        })
        this.listLoading = false
      })
    },
    /**
     * @return {number}
     */
    Sum(items) {
      let sum = 0
      items.map(function(item) {
        sum += item.sum
      })
      return isNaN(sum) ? 0 : parseFloat(sum)
    },
    /**
     * @return {number}
     */
    PurchaseSum(items) {
      let sum = 0
      items.map(function(item) {
        sum += item.buying_total_sum
      })
      return isNaN(sum) ? 0 : parseFloat(sum)
    }
  }
}
</script>
<style>
  .salesReport{
    background: #fcfdd6;
    padding: 15px 30px;
    border-radius: 5px;
    display: flex;
    height: 80px;
    justify-content: space-between;
  }
  .salesReport svg {
    width: 51px;
    height: 51px;
  }
  .salesReport .el-progress__text{
    div-size: 12px !important;
  }
  .salesReport .el-progress--circle .el-progress__text {
    top: 50%;
    left: -27%;
  }
  .text {
    div-size: 14px;
  }

  .item {
    margin-bottom: 18px;
  }
  .item2,.item3 {
    margin-bottom: 18px;
    margin-top: 10px;
  }

  .clearfix:before,
  .clearfix:after {
    display: table;
    content: "";
  }
  .clearfix:after {
    clear: both
  }

  .box-card {
    width: 100%;
    margin-bottom: 40px;
  }
  .contents-header__title {
    color: #000;
    div-size: 20px;
    div-weight: 700;
    line-height: 1;
}
.contents-header__text {
    color: #686868;
    div-size: 14px;
    
}

/* ------------- */

/* .vb-columnBase {
    box-sizing: border-box;
    padding: 1.5rem;
    background-color: #f7f5f5;
} */
.inner .filter-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
}
.eHGTMz {
    color: rgb(37, 37, 37);
    font: bold 1rem / 1.5 -apple-system, BlinkMacSystemFont, "Helvetica Neue", "ヒラギノ角ゴ ProN", "Hiragino Kaku Gothic ProN", Arial, メイリオ, Meiryo, sans-serif;
}
.jMhPc {
    padding: 0px;
    display: block;
    text-align: inherit;
    overflow-wrap: break-word;
    border-radius: 0.25rem;
}


.filters-group {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
}
.vb-formControl {
    max-width: 100%;
}
.vb-mr100 {
    margin-right: 1rem;
}
.vb-mb100 {
    margin-bottom: 1rem;
}
.vb-formControl__labelArea {
    display: flex;
    align-items: flex-end;
    min-height: 1.5rem;
    margin-bottom: 0.25rem;
}
legend {
    display: block;
    width: 100%;
    padding: 0;
    margin-bottom: 20px;
    font-size: 21px;
    line-height: 40px;
    color: #333;
    border: 0;
    border-bottom: 1px solid #e5e5e5;
}
.vb-formControlLabel__text {
    display: inline-block;
    vertical-align: middle;
    overflow-wrap: break-word;
    color: #323232;
    font: normal 0.75rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
}
.vb-formControlLabel__text {
    display: inline-block;
    vertical-align: middle;
    overflow-wrap: break-word;
    color: #323232;
    font: normal 0.75rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
}
.contents-area {
    margin: 16px auto 12px;
    padding: 0;
    width: 1152px;
}


.vb-dropdownButton {
    display: inline-block;
}

.vb-withPopup {
    display: inline-block;
}
.vb-withPopup__contentWrapper {
    display: block;
}
.vb-button--appearanceTertiary.vb-button:not(.vb-button--leftIcon) {
    padding-left: 0.5rem;
}
.vb-button--appearanceTertiary {
    min-width: auto;
    background-color: rgba(0,0,0,0);
    color: #323232;
    font-weight: bold;
    border: 1px solid rgba(0,0,0,0);
}
.vb-button--rightIcon {
    padding-right: 2.75em;
    position: relative;
    text-align: left;
}
.vb-listButton, .vb-tabButton, .vb-button {
    display: inline-block;
    margin: 0;
    padding: 0 1rem;
    text-align: center;
    text-decoration: none;
    box-sizing: border-box;
    min-width: 6rem;
    border-radius: 0.4em;
    border: 0;
    cursor: pointer;
    transition-duration: .2s;
    transition-property: background-color,color,box-shadow,border-color;
    font-family: "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
    font-size: .875rem;
    height: 2.25rem;
    vertical-align: middle;
    white-space: nowrap;
    line-height: calc(2.25rem - 2px);
}

div {
    display: block;
}

.filter-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
}
.eHGTMz {
    color: rgb(37, 37, 37);
    font: bold 1rem / 1.5 -apple-system, BlinkMacSystemFont, "Helvetica Neue", "ヒラギノ角ゴ ProN", "Hiragino Kaku Gothic ProN", Arial, メイリオ, Meiryo, sans-serif;
}
.jMhPc {
    padding: 0px;
    display: block;
    text-align: inherit;
    overflow-wrap: break-word;
    border-radius: 0.25rem;
}
.cbJwHJ {
    font: 0.875rem / 1.5 -apple-system, BlinkMacSystemFont, "Helvetica Neue", "ヒラギノ角ゴ ProN", "Hiragino Kaku Gothic ProN", Arial, メイリオ, Meiryo, sans-serif;
    color: rgb(37, 37, 37);
    margin: 0px;
}
.vb-button__icon--right {
    right: 0.625em;
}
.vb-button__icon {
    width: 1.5em;
    height: 1.5em;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
}
svg {
    vertical-align: middle;
}
.vb-button--appearanceTertiary {
    min-width: auto;
    background-color: rgba(0,0,0,0);
    color: #323232;
    font-weight: bold;
    border: 1px solid rgba(0,0,0,0);
}
.vb-button--rightIcon {
    padding-right: 2.75em;
    position: relative;
    text-align: left;
}
.vb-listButton, .vb-tabButton, .vb-button {
    display: inline-block;
    margin: 0;
    padding: 0 1rem;
    text-align: center;
    text-decoration: none;
    box-sizing: border-box;
    min-width: 6rem;
    border-radius: 0.4em;
    border: 0;
    cursor: pointer;
    transition-duration: .2s;
    transition-property: background-color,color,box-shadow,border-color;
    font-family: "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
    font-size: .875rem;
    height: 2.25rem;
    vertical-align: middle;
    white-space: nowrap;
    line-height: calc(2.25rem - 2px);
}
.vb-button--appearanceTertiary {
    min-width: auto;
    background-color: rgba(0,0,0,0);
    color: #323232;
    font-weight: bold;
    border: 1px solid rgba(0,0,0,0);
}

.vb-button--appearanceTertiary {
    min-width: auto;
    background-color: rgba(0,0,0,0);
    color: #323232;
    font-weight: bold;
    border: 1px solid rgba(0,0,0,0);
}
.vb-button--rightIcon {
    padding-right: 2.75em;
    position: relative;
    text-align: left;
}
.vb-listButton, .vb-tabButton, .vb-button {
    display: inline-block;
    margin: 0;
    padding: 0 1rem;
    text-align: center;
    text-decoration: none;
    box-sizing: border-box;
    min-width: 6rem;
    border-radius: 0.4em;
    border: 0;
    cursor: pointer;
    transition-duration: .2s;
    transition-property: background-color,color,box-shadow,border-color;
    font-family: "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
    font-size: .875rem;
    height: 2.25rem;
    vertical-align: middle;
    white-space: nowrap;
    line-height: calc(2.25rem - 2px);
}
.filters-group {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
}
.vb-formControl {
    max-width: 100%;
}
.vb-mr100 {
    margin-right: 1rem;
}
.vb-mb100 {
    margin-bottom: 1rem;
}
.filters-group legend {
    font-size: inherit;
    border-bottom: none;
    margin-bottom: 0;
}
.vb-formControl__legend {
    padding: 0;
}
legend {
    display: block;
    width: 100%;
    padding: 0;
    margin-bottom: 20px;
    font-size: 21px;
    line-height: 40px;
    color: #333;
    border: 0;
    border-bottom: 1px solid #e5e5e5;
}
.vb-formControl__labelArea {
    margin-bottom: 0.25em;
}
.vb-formControl__labelArea {
    display: flex;
    align-items: flex-end;
    min-height: 1.5rem;
    margin-bottom: 0.25rem;
}
.filters-group label {
    margin-bottom: 0;
}
.vb-formControlLabel {
    display: inline-block;
}
label, input, button, select, textarea {
    font-size: 13px;
    font-weight: normal;
    line-height: 18px;
}
.vb-formControlLabel__text {
    display: inline-block;
    vertical-align: middle;
    overflow-wrap: break-word;
    color: #323232;
    font: normal 0.75rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
}

.filters-group .btn-group .btn.active {
    background-color: #f0eded;
    box-shadow: none;
    border: none;
}
.filters-group .btn-group button:first-of-type {
    border-radius: 0.4rem 0 0 0.4rem;
    border-width: 1px;
}
.filters-group .btn-group .btn {
    padding: 0 10px;
    height: 2.25rem;
    box-sizing: border-box;
    background-color: #fff;
    border: 1px solid #e9e7e7;
    border-radius: 0;
}
.btn-group .btn.active {
    background-color: #f0eded;
    box-shadow: 0px 3px 8px rgba(0,0,0,.2) inset;
    z-index: auto;
}
.btn-group .btn {
    padding: 4px 10px 4px;
    margin-bottom: 0;
    font-size: 13px;
    line-height: 18px;
    color: #333;
    text-align: center;
    text-shadow: 0 1px 1px rgba(255,255,255,.75);
    vertical-align: middle;
    background-color: #f7f5f5;
    border-color: rgba(0,0,0,.1) rgba(0,0,0,.1) fadein(rgba(0, 0, 0, 0.1), 15%);
    border: 1px solid #f0eded;
}
.btn.active, .btn:active {
    background-image: none;
    outline: 0;
    -webkit-box-shadow: inset 0 2px 4px rgba(0,0,0,.15), 0 1px 2px rgba(0,0,0,.05);
    -moz-box-shadow: inset 0 2px 4px rgba(0,0,0,.15),0 1px 2px rgba(0,0,0,.05);
    box-shadow: inset 0 2px 4px rgba(0,0,0,.15), 0 1px 2px rgba(0,0,0,.05);
}
.btn-group .btn {
    padding: 4px 10px 4px;
    margin-bottom: 0;
    font-size: 13px;
    line-height: 18px;
    color: #333;
    text-align: center;
    text-shadow: 0 1px 1px rgba(255,255,255,.75);
    vertical-align: middle;
    background-color: #f7f5f5;
    border-color: rgba(0,0,0,.1) rgba(0,0,0,.1) fadein(rgba(0, 0, 0, 0.1), 15%);
    border: 1px solid #f0eded;
}
.filters-group .btn-group button:last-of-type {
    border-radius: 0 0.4rem 0.4rem 0;
}
.filters-group .btn-group .btn {
    padding: 0 10px;
    height: 2.25rem;
    box-sizing: border-box;
    background-color: #fff;
    border: 1px solid #e9e7e7;
    border-radius: 0;
}
.btn-group>.btn+.btn {
    margin-left: -1px;
}
.filters-group legend {
    font-size: inherit;
    border-bottom: none;
    margin-bottom: 0;
}
.vb-formControl__legend {
    padding: 0;
}
legend {
    display: block;
    width: 100%;
    padding: 0;
    margin-bottom: 20px;
    font: 21px;
    line-height: 40px;
    color: #333;
    border: 0;
    border-bottom: 1px solid #e5e5e5;
}
.filters-group .vb-formControl .vb-formControl__labelArea {
    margin-bottom: 0.25em;
}
.vb-formControl__labelArea {
    display: flex;
    align-items: flex-end;
    min-height: 1.5rem;
    margin-bottom: 0.25rem;
}
.filters-group label {
    margin-bottom: 0;
}
.vb-formControlLabel__text {
    display: inline-block;
    vertical-align: middle;
    overflow-wrap: break-word;
    color: #323232;
    font: normal 0.75rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
}
.vb-select--widthMedium {
    width: 11rem;
}
.vb-select {
    display: inline-block;
    position: relative;
    min-width: 4rem;
    max-width: 100%;
}
.vb-select::before {
    border-bottom: 0.315em solid #323232;
    bottom: 50%;
    transform: translateY(-0.08em);
}
.vb-select::before, .vb-select::after {
    content: "";
    display: block;
    /* width: 0; */
    border-left: 0.1875em solid rgba(0,0,0,0);
    border-right: 0.1875em solid rgba(0,0,0,0);
    position: absolute;
    right: 0.5em;
    pointer-events: none;
    z-index: 1;
}
.vb-select::after {
    border-top: 0.315em solid #323232;
    top: 50%;
    transform: translateY(0.08em);
}
select::after {
    content: "";
    display: block;
    /* width: 0; */
    border-left: 0.1875em solid rgba(0,0,0,0);
    border-right: 0.1875em solid rgba(0,0,0,0);
    position: absolute;
    right: 0.5em;
    pointer-events: none;
    z-index: 1;
}
.vb-select__body {
    padding-right: 1rem;
    width: 100%;
    text-overflow: ellipsis;
}
.vb-textField, .vb-select__body, .vb-searchField .vb-searchField__input, .vb-textarea {
    height: 2.25rem;
    padding: 0 0.5rem;
    border: 1px solid #dcdcdc;
    border-radius: 0.4em;
    background-color: #fff;
    transition-duration: .2s;
    transition-property: border-color,background-color,color;
}
.vb-radio, .vb-checkbox, .vb-textField, .vb-select__body, .vb-searchField .vb-searchField__input, .vb-textarea {
    display: inline-flex;
    padding: 0;
    margin: 0;
    border: none;
    box-shadow: none;
    box-sizing: border-box;
    font: normal 0.875rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
    vertical-align: inherit;
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    -ms-appearance: none;
}
.vb-radio, .vb-checkbox, .vb-textField, .vb-select__body, .vb-searchField .vb-searchField__input, .vb-textarea {
    display: inline-flex;
    padding: 0;
    margin: 0;
    border: none;
    box-shadow: none;
    box-sizing: border-box;
    font: normal 0.875rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
    vertical-align: inherit;
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    -ms-appearance: none;
}
option {
    font: normal;
    display: block;
    white-space-collapse: collapse;
    text-wrap: nowrap;
    min-height: 1.2em;
    padding: 0px 2px 1px;
}
.vb-select::after {
    border-top: 0.315em solid #323232;
    top: 50%;
    transform: translateY(0.08em);
}
.vb-formControl__fieldset {
    border: 0;
    margin: 0;
    padding: 0;
    min-inline-size: 0;
    max-width: 100%;
}
fieldset {
    display: block;
    margin-inline-start: 2px;
    margin-inline-end: 2px;
    padding-block-start: 0.35em;
    padding-inline-start: 0.75em;
    padding-inline-end: 0.75em;
    padding-block-end: 0.625em;
    min-inline-size: min-content;
    border-width: 2px;
    border-style: groove;
    border-color: rgb(192, 192, 192);
    border-image: initial;
}
.filters-group legend {
    font: inherit;
    border-bottom: none;
    margin-bottom: 0;
}
.vb-formControl__legend {
    padding: 0;
}
legend {
    display: block;
    width: 100%;
    padding: 0;
    margin-bottom: 20px;
    font: 21px;
    line-height: 40px;
    color: #333;
    border: 0;
    border-bottom: 1px solid #e5e5e5;
}
.filters-group .vb-formControl .vb-formControl__labelArea {
    margin-bottom: 0.25em;
}
.vb-formControl__labelArea {
    display: flex;
    align-items: flex-end;
    min-height: 1.5rem;
    margin-bottom: 0.25rem;
}

.filters-group legend {
    font-size: inherit;
    border-bottom: none;
    margin-bottom: 0;
}
legend {
    display: block;
    width: 100%;
    padding: 0;
    margin-bottom: 20px;
    font-size: 21px;
    line-height: 40px;
    color: #333;
    border: 0;
    border-bottom: 1px solid #e5e5e5;
}
.vb-formControlLabel__text {
    display: inline-block;
    vertical-align: middle;
    overflow-wrap: break-word;
    color: #323232;
    font: normal 0.75rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
}
.cBaoHy:first-child {
    border-bottom-left-radius: 0.4em;
    border-top-left-radius: 0.4em;
    margin-left: 0px;
}
.cBaoHy {
    background-color: rgb(255, 255, 255);
    border: 1px solid rgb(233, 231, 231);
    box-sizing: border-box;
    cursor: pointer;
    display: inline-block;
    font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "ヒラギノ角ゴ ProN", "Hiragino Kaku Gothic ProN", Arial, メイリオ, Meiryo, sans-serif;
    font-size: 0.875rem;
    height: 2.25rem;
    line-height: 2.25rem;
    margin-left: -1px;
    min-width: 2.5rem;
    padding: 0px 0.75rem;
    transition-duration: 0.2s;
    transition-property: background-color, color, border-color;
    vertical-align: middle;
}
label, input, button, select, textarea {
    font-size: 13px;
    font-weight: normal;
    line-height: 18px;
}
.cBaoHy {
    background-color: rgb(255, 255, 255);
    border: 1px solid rgb(233, 231, 231);
    box-sizing: border-box;
    cursor: pointer;
    display: inline-block;
    font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "ヒラギノ角ゴ ProN", "Hiragino Kaku Gothic ProN", Arial, メイリオ, Meiryo, sans-serif;
    font-size: 0.875rem;
    height: 2.25rem;
    line-height: 2.25rem;
    margin-left: -1px;
    min-width: 2.5rem;
    padding: 0px 0.75rem;
    transition-duration: 0.2s;
    transition-property: background-color, color, border-color;
    vertical-align: middle;
}
.cBaoHy[aria-pressed="true"] {
    background-color: rgb(240, 237, 237);
}
.cBaoHy:last-child {
    border-bottom-right-radius: 0.4em;
    border-top-right-radius: 0.4em;
}
.vb-formControl__fieldset {
    border: 0;
    margin: 0;
    padding: 0;
    min-inline-size: 0;
    max-width: 100%;
}
.filters-group legend {
    font-size: inherit;
    border-bottom: none;
    margin-bottom: 0;
}
.vb-formControl__legend {
    padding: 0;
}
.filters-group .vb-formControl .vb-formControl__labelArea {
    margin-bottom: 0.25em;
}
.vb-formControl__labelArea {
    display: flex;
    align-items: flex-end;
    min-height: 1.5rem;
    margin-bottom: 0.25rem;
}
.vb-formControlLabel__text {
    display: inline-block;
    vertical-align: middle;
    overflow-wrap: break-word;
    color: #323232;
    font: normal 0.75rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
}
input {
    height: 18px;
}
input, textarea {
    padding: 4px;
    box-shadow: inset 0 1px 1px rgba(0,0,0,.075);
    -webkit-transition: border linear .2s,box-shadow linear .2s;
    transition: border linear .2s,box-shadow linear .2s;
}
input, textarea, select {
    display: inline-block;
    font-size: 13px;
    line-height: 18px;
    color: #555;
    background-color: #fff;
    border: 1px solid #ccc;
    border-radius: 3px;
}
.filters-group .tags-combobox {
    display: inline-block;
    height: 36px;
    min-width: 11em;
    margin: 0;
    border-radius: 0.4em;
    border: 1px solid #e9e7e7;
    box-sizing: border-box;
    vertical-align: top;
}
.tags-combobox {
    border-radius: 4px;
    min-height: 26px;
    box-shadow: inset 0 1px 1px rgba(0,0,0,.075);
    border: 1px solid #f0eded;
    background: #fff;
    div-size: 12px;
    text-align: left;
    color: #323232;
}

.filters-group .tags-combobox .tags-combobox__tagify-tag-container {
    min-width: 11rem;
}
.tags-combobox .tags-combobox__tagify-tag-container {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
}
.tags-combobox {
    border-radius: 4px;
    min-height: 26px;
    box-shadow: inset 0 1px 1px rgba(0,0,0,.075);
    border: 1px solid #f0eded;
    background: #fff;
    font-size: 12px;
    text-align: left;
    color: #323232;
}
.filters-group .tags-combobox .tags-combobox__tag-input-container {
    height: 34px;
}
.tags-combobox .tags-combobox__tag-input-container {
    width: 100%;
    display: inline-block;
    box-sizing: border-box;
}
.filters-group .tags-combobox .tags-combobox__tag-input-container .tags-combobox__tag-input {
    height: 34px;
    width: 11rem;
}
.tags-combobox .tags-combobox__tag-input-container input {
    width: 100%;
    height: 26px;
    margin: 0;
    padding: 4px;
    border: none;
    box-shadow: none;
    box-sizing: border-box;
}
.filters-group .tags-combobox .tags-combobox__tag-input-container .tags-combobox__tag-input {
    height: 34px;
    width: 11rem;
}
.filters-group .submit-button {
    margin-bottom: 1rem;
}
.vb-mr100 {
    margin-right: 1rem;
}
.vb-iconOnlyButton--appearancePrimary, .vb-button--appearancePrimary {
    border: 0;
    div-weight: bold;
}
.vb-listButton, .vb-tabButton, .vb-button {
    display: inline-block;
    margin: 0;
    padding: 0 1rem;
    text-align: center;
    text-decoration: none;
    box-sizing: border-box;
    min-width: 6rem;
    border-radius: 0.4em;
    border: 0;
    cursor: pointer;
    transition-duration: .2s;
    transition-property: background-color,color,box-shadow,border-color;
    div-family: "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
    div-size: .875rem;
    height: 2.25rem;
    vertical-align: middle;
    white-space: nowrap;
    line-height: calc(2.25rem - 2px);
}
.vb-iconOnlyButton--appearancePrimary, .vb-button--appearancePrimary {
    border: 0;
    div-weight: bold;
}
.vb-listButton, .vb-tabButton, .vb-button {
    display: inline-block;
    margin: 0;
    padding: 0 1rem;
    text-align: center;
    text-decoration: none;
    box-sizing: border-box;
    min-width: 6rem;
    border-radius: 0.4em;
    border: 0;
    cursor: pointer;
    transition-duration: .2s;
    transition-property: background-color,color,box-shadow,border-color;
    div-family: "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
    div-size: .875rem;
    height: 2.25rem;
    vertical-align: middle;
    white-space: nowrap;
    line-height: calc(2.25rem - 2px);
}
.vb-iconOnlyButton--appearancePrimary, .vb-button--appearancePrimary {
    border: 0;
    /* background-color: #285ac8;
    color: #fff; */
    div-weight: bold;
}
/* ------------------- */
.vb-withSideContent__sideContent {
    flex-shrink: 0;
}
.cimvEv {
    div: inherit;
}
.gqApFk {
    div: 0.875rem / 1.5 -apple-system, BlinkMacSystemFont, "Helvetica Neue", "ヒラギノ角ゴ ProN", "Hiragino Kaku Gothic ProN", Arial, メイリオ, Meiryo, sans-serif;
    color: rgb(37, 37, 37);
    margin: 0px 0px 0.5rem;
}
.vb-formControlLabel {
    display: inline-block;
}
label, input, button, select, textarea {
    div-size: 13px;
    div-weight: normal;
    line-height: 18px;
}
.vb-formControlLabel__text {
    display: inline-block;
    vertical-align: middle;
    overflow-wrap: break-word;
    color: #323232;
    div: normal 0.75rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
}
.vb-ml100 {
    margin-left: 1rem;
}
.vb-withSideContent__sideContent {
    flex-shrink: 0;
}
.vb-select--widthFull {
    width: 100%;
}
.vb-select {
    display: inline-block;
    position: relative;
    min-width: 4rem;
    max-width: 120px;
}
.vb-withSideContent {
    display: flex;
    justify-content: space-between;
}

.vb-select__body {
    padding-right: 1rem;
    width: 100%;
    text-overflow: ellipsis;
}
.vb-textField, .vb-select__body, .vb-searchField .vb-searchField__input, .vb-textarea {
    height: 2.25rem;
    padding: 0 0.5rem;
    border: 1px solid #dcdcdc;
    border-radius: 0.4em;
    background-color: #fff;
    transition-duration: .2s;
    transition-property: border-color,background-color,color;
}
.vb-radio, .vb-checkbox, .vb-textField, .vb-select__body, .vb-searchField .vb-searchField__input, .vb-textarea {
    display: inline-flex;
    padding: 0;
    margin: 0;
    border: none;
    box-shadow: none;
    box-sizing: border-box;
    div: normal 0.875rem/1.5 "-apple-system",BlinkMacSystemFont,"Helvetica Neue","\30D2\30E9\30AE\30CE\89D2\30B4 ProN",Hiragino Kaku Gothic ProN,Arial,"\30E1\30A4\30EA\30AA",Meiryo,sans-serif;
    vertical-align: inherit;
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    -ms-appearance: none;
}
/* option {
    div-weight: normal;
    display: block;
    white-space-collapse: collapse;
    text-wrap: nowrap;
    min-height: 1.2em;
    padding: 0px 2px 1px;
} */
.vb-select::before {
    border-bottom: 0.315em solid #323232;
    bottom: 50%;
    transform: translateY(-0.08em);
}
.vb-select::before, .vb-select::after {
    content: "";
    display: block;
    width: 0;
    border-left: 0.1875em solid rgba(0,0,0,0);
    border-right: 0.1875em solid rgba(0,0,0,0);
    position: absolute;
    right: 0.5em;
    pointer-events: none;
    z-index: 1;
}





</style>
<!-- <style scoped>
.wrapper-TrialBalance{
    padding: 30px 30px 30px 30px;
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);

}
.wrapper-TrialBalance:hover{
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01,1.01,1.01);
}
</style> -->
