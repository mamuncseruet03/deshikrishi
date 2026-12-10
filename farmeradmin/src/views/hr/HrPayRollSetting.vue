<template>
  <div class="app-container">
    <el-tabs type="border-card">
      <el-tab-pane label="General">
        <div class="filter-container">
          <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
          <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreateGeneral">{{ $t('table.add') }}</el-button>
        </div>
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="list"
          border
          fit
          highlight-current-row
          style="width: 100%;"
          @sort-change="sortChange">
          <el-table-column :label="$t('Name')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Off day')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.off_day_name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Office Hour')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.office_hour_name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Status')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.is_default == 1 ? 'Active' : 'Not Active' }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-button type="primary" size="mini" @click="handleUpdateGeneral(scope.row)">{{ $t('table.edit') }}</el-button>
              <el-button v-if="scope.row.is_default==0" type="danger" size="mini" @click="makeDefault(scope.row.id)">Default</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
      <el-tab-pane label="Off Day">
        <div class="filter-container">
          <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
          <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreateOffDay">{{ $t('table.add') }}</el-button>
        </div>
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="offDay"
          border
          fit
          highlight-current-row
          style="width: 100%;"
          @sort-change="sortChange">
          <el-table-column :label="$t('Name')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Fri Day')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.fri }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Sat Day')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.sat }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Sun Day')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.sun }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Mon Day')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.mon }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Tue Day')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.tue }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Wed Day')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.wed }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Thu Day')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.thu }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-button type="primary" size="mini" @click="handleUpdateoffDay(scope.row)">{{ $t('table.edit') }}</el-button>
              <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
      <el-tab-pane label="Office Hour">
        <div class="filter-container">
          <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
          <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreateOfficeHour">{{ $t('table.add') }}</el-button>
        </div>
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="officeHours"
          border
          fit
          highlight-current-row
          style="width: 100%;"
          @sort-change="sortChange">
          <el-table-column :label="$t('Name')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Start Time')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.start_time }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('End Time')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.end_time }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Status')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.is_default }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-button type="primary" size="mini" @click="handleOfficeHour(scope.row)">{{ $t('table.edit') }}</el-button>
              <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
      <el-tab-pane label="Leave Category">
        <div class="filter-container">
          <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
          <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreateLeave">{{ $t('table.add') }}</el-button>
        </div>
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="leaveCategory"
          border
          fit
          highlight-current-row
          style="width: 100%;"
          @sort-change="sortChange">
          <el-table-column :label="$t('Name')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Casual leave')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.casual_leave }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Seek leave')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.seek_leave }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Unpaid leave')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.unpaid_leave }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Status')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.is_default }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-button type="primary" size="mini" @click="handleUpdateLeaveCategory(scope.row)">{{ $t('table.edit') }}</el-button>
              <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
      <el-tab-pane label="Salary Setting">
        <div class="filter-container">
          <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
          <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreateSalarySetting">{{ $t('table.add') }}</el-button>
        </div>
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="salarySetting"
          border
          fit
          highlight-current-row
          style="width: 100%;"
          @sort-change="sortChange">
          <el-table-column :label="$t('Name')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Basic')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.basic }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('House Rent')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.house_rent }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('TADA')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.tada }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Lunch')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.lunch }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Mobile')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.mobile }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Medical Allowance')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.medical }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Deduct')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.deduct }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Incentive')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.incentive }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Status')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.status }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Default')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.is_default }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-button type="primary" size="mini" @click="handleUpdateSalarySetting(scope.row)">{{ $t('table.edit') }}</el-button>
              <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>-->
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
      <el-tab-pane label="Holiday Setting">
        <div class="filter-container">
          <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
          <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreateHolidaySetting">{{ $t('table.add') }}</el-button>
        </div>
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="holidays"
          border
          fit
          highlight-current-row
          style="width: 100%;"
          @sort-change="sortChange">
          <el-table-column :label="$t('Date')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.date }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Title')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.title }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Description')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.description }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-button type="primary" size="mini" @click="handleUpdateHolidaySetting(scope.row)">{{ $t('table.edit') }}</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
      <el-tab-pane label="Employment Status">
        <div class="filter-container">
          <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
          <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreateEmploymentStatus">{{ $t('table.add') }}</el-button>
        </div>
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="employmentStatus"
          border
          fit
          highlight-current-row
          style="width: 100%;"
          @sort-change="sortChange">
          <el-table-column :label="$t('Title')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.title }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-button type="primary" size="mini" @click="handleEmployeeStatus(scope.row)">{{ $t('table.edit') }}</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
      <el-tab-pane label="Department">
        <div class="filter-container">
          <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
          <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreateDepartment">{{ $t('table.add') }}</el-button>
        </div>
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="departments"
          border
          fit
          highlight-current-row
          style="width: 100%;"
          @sort-change="sortChange">
          <el-table-column :label="$t('Title')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.title }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-button type="primary" size="mini" @click="handleUpdateDepartment(scope.row)">{{ $t('table.edit') }}</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
      <el-tab-pane label="Address">
        <div class="filter-container">
          <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreateAddress">Add</el-button>
        </div>
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="address"
          border
          fit
          highlight-current-row
          style="width: 100%;"
          @sort-change="sortChange">
          <el-table-column :label="$t('address1')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.address1 }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('address2')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.address2 }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('state')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.state }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('city')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.city }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('country')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.country }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('postcode')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.postcode }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-button type="primary" size="mini" @click="handleUpdateAddress(scope.row)">{{ $t('table.edit') }}</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
      <el-tab-pane label="Shift">
        <div class="filter-container">
          <!--<el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>-->
          <!--<el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>-->
        </div>
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="shifts"
          border
          fit
          highlight-current-row
          style="width: 100%;"
          @sort-change="sortChange">
          <el-table-column :label="$t('Name')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Start Time')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.start_time }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('End Time')" min-width="150px">
            <template slot-scope="scope">
              <span>{{ scope.row.end_time }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-button type="primary" size="mini" @click="handleEditShift(scope.row)">{{ $t('table.edit') }}</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
    </el-tabs>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisibleGeneral">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">

        <el-form-item :label="$t('Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Name"/>
        </el-form-item>
        <el-form-item :label="$t('Off Day')" prop="off_day_id">
          <el-select v-model="temp.off_day_id" placeholder="Select Off Day">
            <el-option
              v-for="item in offDay"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>

        </el-form-item>
        <el-form-item :label="$t('Office Hour')" prop="office_hour_id">

          <el-select v-model="temp.office_hour_id" placeholder="Select Office Hour">
            <el-option
              v-for="item in officeHours"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>

        </el-form-item>

        <el-form-item :label="$t('Leave Category')" prop="leavecategory_id">

          <el-select v-model="temp.leavecategory_id" placeholder="Select Leave Category">
            <el-option
              v-for="item in leaveCategory"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>

        </el-form-item>

        <el-form-item :label="$t('Salary Setting')" prop="salary_setting_id">

          <el-select v-model="temp.salary_setting_id" placeholder="Select Salary Setting">
            <el-option
              v-for="item in salarySetting"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>

        </el-form-item>

        <!--<el-form-item :label="$t('Minimum Late')" prop="minimumLate">-->
          <!--<el-input v-model="temp.minLate" placeholder="Minimum Late Allow"/>-->
        <!--</el-form-item>-->

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleGeneral = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createDataGeneral():updateDataGeneral()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogFormVisibleUpdateGeneral" title="Update">
      <el-form ref="dataForm" :rules="rules" :model="updateTemp" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">

        <el-form-item :label="$t('Name')" prop="Name">
          <el-input v-model="updateTemp.name" placeholder="Name"/>
        </el-form-item>
        <el-form-item :label="$t('Off Day')" prop="off_day_id">

          <el-select v-model="updateTemp.off_day_id" placeholder="Select Off Day">
            <el-option
              v-for="item in offDay"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>

        </el-form-item>
        <el-form-item :label="$t('Office Hour')" prop="office_hour_id">

          <el-select v-model="updateTemp.office_hour_id" placeholder="Select Office Hour">
            <el-option
              v-for="item in officeHours"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>

        </el-form-item>

        <el-form-item :label="$t('Leave Category')" prop="office_hour_id">

          <el-select v-model="updateTemp.leavecategory_id" placeholder="Select Leave Category">
            <el-option
              v-for="item in leaveCategory"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>

        </el-form-item>

        <el-form-item :label="$t('Salary Setting')" prop="office_hour_id">

          <el-select v-model="updateTemp.salary_setting_id" placeholder="Select Salary Setting">
            <el-option
              v-for="item in salarySetting"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>

        </el-form-item>

        <!--<el-form-item :label="$t('Minimum Late')" prop="minimumLate">-->
          <!--<el-input v-model="updateTemp.minLate" placeholder="Minimum Late Allow"/>-->
        <!--</el-form-item>-->

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleUpdateGeneral = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="updateDataGeneral()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisibleOffDay">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="100px" style="width: 400px; margin-left:50px;">

        <el-form-item :label="$t('CashBank Id')" prop="CashBankId" hidden>
          <el-input v-model="temp.CashBankId" placeholder="CashBank Id"/>
        </el-form-item>
        <!--{{temp.sat}}-->
        <el-form-item :label="$t('Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Name"/>
        </el-form-item>
<!--        {{temp.fri}}-->
        <el-checkbox v-model="temp.fri">Friday</el-checkbox>
        <el-checkbox v-model="temp.sat">Saturday</el-checkbox>
        <el-checkbox v-model="temp.sun">Sunday</el-checkbox>
        <el-checkbox v-model="temp.mon">Monday</el-checkbox>
        <el-checkbox v-model="temp.tue">Tuesday</el-checkbox>
        <el-checkbox v-model="temp.wed">Wednesday</el-checkbox>
        <el-checkbox v-model="temp.thu">Thursday</el-checkbox>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleOffDay = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createDataOffDay():updateDataOffDay()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisibleOfficeHour">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="100px" style="width: 400px; margin-left:50px;">

        <el-form-item :label="$t('oh')" prop="Id" hidden>
          <el-input v-model="temp.id" placeholder="Id"/>
        </el-form-item>
<!--{{temp.start_time}}-->

        <el-form-item :label="$t('Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Name"/>
        </el-form-item>
        <el-form-item :label="$t('Start Time')" prop="start_time">
          <el-col :span="11">
            <el-time-select
              v-model="temp.start_time"
                        :picker-options="{
                      start: '00:00',
                      step: '00:15',
                      end: '23:59'
                    }"
              placeholder="Select time">
            </el-time-select>
          </el-col>
        </el-form-item>
        <el-form-item :label="$t('End Time')" prop="end_time">
          <el-col :span="11">
            <el-time-select
              v-model="temp.end_time"
              :picker-options="{
                      start: '00:00',
                      step: '00:15',
                      end: '23:59'
                    }"
              placeholder="Select time">
            </el-time-select>
          </el-col>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleOfficeHour = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createDataOfficeHour():updateDataOfficeHour()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisibleLeave">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">

        <el-form-item :label="$t('CashBank Id')" prop="CashBankId" hidden>
          <el-input v-model="temp.id" placeholder="CashBank Id"/>
        </el-form-item>

        <el-form-item :label="$t('Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Name"/>
        </el-form-item>
        <el-form-item :label="$t('Casual leave')" prop="casual_leave">
          <el-input type="number" v-model="temp.casual_leave" placeholder="Casual leave"/>
        </el-form-item>
        <el-form-item :label="$t('Seek Leave')" prop="seek_leave">
          <el-input type="number" v-model="temp.seek_leave" placeholder="Seek Leave"/>
        </el-form-item>
        <el-form-item :label="$t('Unpaid leave')" prop="unpaid_leave">
          <el-input type="number" v-model="temp.unpaid_leave" placeholder="Unpaid leave"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleLeave = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createDataLeave():updateDataLeaveCategory()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisibleSalarySetting">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">

        <el-form-item :label="$t('id')" prop="CashBankId" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>

        <el-form-item :label="$t('Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Name"/>
        </el-form-item>
        <el-form-item :label="$t('Basic')" prop="basic">
          <el-input v-model="temp.basic" placeholder="Basic"/>
        </el-form-item>
        <el-form-item :label="$t('House Rent')" prop="house_rent">
          <el-input v-model="temp.house_rent" placeholder="House Rent"/>
        </el-form-item>
        <el-form-item :label="$t('TADA')" prop="tada">
          <el-input type="number" v-model="temp.tada" placeholder="TADA"/>
        </el-form-item>
        <el-form-item :label="$t('Lunch')" prop="lunch">
          <el-input type="number" v-model="temp.lunch" placeholder="Lunch"/>
        </el-form-item>
        <el-form-item :label="$t('Mobile')" prop="mobile">
          <el-input type="number" v-model="temp.mobile" placeholder="Mobile"/>
        </el-form-item>
        <el-form-item :label="$t('Medical Allowance')" prop="medical">
          <el-input type="number" v-model="temp.medical" placeholder="Medical Allowance"/>
        </el-form-item>
        <el-form-item :label="$t('Deduct')" prop="deduct">
          <el-input type="number" v-model="temp.deduct" placeholder="Deduct"/>
        </el-form-item>
        <el-form-item :label="$t('Incentive')" prop="incentive">
          <el-input type="number" v-model="temp.incentive" placeholder="Incentive"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleSalarySetting = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createDataSalarySetting():updateDataSalarySetting()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisibleHoliday">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="100px" style="width: 400px; margin-left:50px;">

        <el-form-item :label="$t('Title')" prop="title">
          <el-input v-model="temp.title" placeholder="Title"/>
        </el-form-item>
        <el-form-item :label="$t('Description')" prop="description">
          <el-input v-model="temp.description" placeholder="Description"/>
        </el-form-item>
        <el-form-item v-if="dialogStatus=== 'create'" :label="$t('Start Date')" prop="start_date">
          <el-date-picker
            v-model="temp.start_date"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="Pick a day">
          </el-date-picker>
        </el-form-item>
        <el-form-item v-if="dialogStatus === 'create'" :label="$t('End Date')" prop="end_date">
          <el-date-picker
            v-model="temp.end_date"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="Pick a day">
          </el-date-picker>
        </el-form-item>
        <el-form-item v-if="dialogStatus === 'update'" :label="$t('Date')" prop="date">
          <el-date-picker
            v-model="temp.date"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="Pick a day">
          </el-date-picker>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleHoliday = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?CreateHoliday():updateDataHoliday()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisibleEmploymentStatus">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="100px" style="width: 400px; margin-left:50px;">


        <el-form-item :label="$t('Title')" prop="title">
          <el-input v-model="temp.title" placeholder="Title"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleEmploymentStatus = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?CreateEmploymentStatus():updateDataEmployeeStatus()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisibleDepartment">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="100px" style="width: 400px; margin-left:50px;">


        <el-form-item :label="$t('Title')" prop="title">
          <el-input v-model="temp.title" placeholder="Title"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleDepartment = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?CreateDepartment():updateDataDepartment()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisibleAddress">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="100px" style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('Address1')" prop="address1">
          <el-input v-model="temp.address1" placeholder="Title"/>
        </el-form-item>
        <el-form-item :label="$t('Address2')" prop="address2">
          <el-input v-model="temp.address2" placeholder="Address2"/>
        </el-form-item>
        <el-form-item :label="$t('State')" prop="state">
          <el-input v-model="temp.state" placeholder="State"/>
        </el-form-item>
        <el-form-item :label="$t('City')" prop="city">
          <el-input v-model="temp.city" placeholder="City"/>
        </el-form-item>
        <el-form-item :label="$t('country')" prop="country">
          <el-input v-model="temp.country" placeholder="country"/>
        </el-form-item>
        <el-form-item :label="$t('postcode')" prop="postcode">
          <el-input v-model="temp.postcode" placeholder="postcode"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleAddress = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?CreateAddress():updateDataAddress()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisibleShift">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="100px" style="width: 400px; margin-left:50px;">


        <el-form-item :label="$t('Name')" prop="Title">
          <el-input v-model="temp.name" placeholder="Title"/>
        </el-form-item>

        <el-form-item :label="$t('Start Time')" >
          <el-col :span="11">
            <el-time-select
              v-model="temp.start_time"
              :picker-options="{
                start: '00:00',
                step: '00:15',
                end: '23:59'
              }"
              placeholder="Select time">
            </el-time-select>
          </el-col>
        </el-form-item>
        <el-form-item :label="$t('End Time')">
          <el-col :span="11">
            <el-time-select
              v-model="temp.end_time"
              :picker-options="{
                start: '00:00',
                step: '00:15',
                end: '23:59'
              }"
              placeholder="Select time">
            </el-time-select>
          </el-col>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleShift = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?CreateDepartment():updateDataShift()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {CreateDepartment, makeDefault, CreateAddress, CreateEmploymentStatus,
  getEmploymentSatus, getAddress, getDepartment,getHoliday,CreateHoliday,
  getSettings,getoffDays,getOfficeHours,getLeaveCategory,getSalarySetting,
  CreateOfficeHours,CreateLeaveCategory,CreateOffDays,CreateSettings, CreateSalarySetting,
  getShift, createArticle, updateCashBank, updateGeneral, updateoffDay, updateOfficeHour, updateleave, updateSalarySetting, updateEmployee, updateDataAddress, updateDepartment, updateHoliday, updateShift } from '@/api/hr'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination

export default {
  name: 'UnitOfMeasure',
  components: { Pagination },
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
      tableKey: 0,
      list: null,
      shifts: null,
      employmentStatus: null,
      departments: null,
      address: null,
      offDay: null,
      officeHours: null,
      leaveCategory: null,
      salarySetting: null,
      holidays: null,
      total: 0,
      listLoading: true,
      checkDates:[],
      dates: ['Shanghai', 'Beijing', 'Guangzhou', 'Shenzhen'],
      listQuery: {
        page: 1,
        limit: 20,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: '+id'
      },
      importanceOptions: [1, 2, 3],
      sortOptions: [{ label: 'ID Ascending', key: '+id' }, { label: 'ID Descending', key: '-id' }],
      statusOptions: ['published', 'draft', 'deleted'],
      showReviewer: false,
      temp: {
        id: undefined,
        fri: '',
        sat: '',
        sun: '',
        mon: '',
        tue: '',
        wed: '',
        thu: ''
      },
      dialogFormVisibleGeneral: false,
      dialogFormVisibleUpdateGeneral: false,
      dialogFormVisibleOffDay: false,
      dialogFormVisibleOfficeHour: false,
      dialogFormVisibleLeave: false,
      dialogFormVisibleSalarySetting: false,
      dialogFormVisibleHoliday: false,
      dialogFormVisibleDepartment: false,
      dialogFormVisibleAddress: false,
      dialogFormVisibleEmploymentStatus: false,
      dialogFormVisibleShift: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        create: 'Create'
      },
      updateTemp: {
        id: '',
        name: '',
        off_day_id: '',
        office_hour_id: '',
        leavecategory_id: '',
        salary_setting_id: ''
      },
      dialogPvVisible: false,
      pvData: [],

      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'change' }],
        off_day_id: [{ required: true, message: 'Offday is required', trigger: 'change' }],
        office_hour_id: [{ required: true, message: 'Office hour is required', trigger: 'change' }],
        salary_setting_id: [{ required: true, message: 'Salary setting is required', trigger: 'change' }],
        leavecategory_id: [{ required: true, message: 'Leavecategory is required', trigger: 'change' }],
        start_time: [{ required: true, message: 'Start time is required', trigger: 'change' }],
        end_time: [{ required: true, message: 'End time is required', trigger: 'change' }],
        seek_leave: [{ required: true, message: 'Seek leave is required', trigger: 'change' }],
        casual_leave: [{ required: true, message: 'Casual leave is required', trigger: 'change' }],
        unpaid_leave: [{ required: true, message: 'Unpaid leave is required', trigger: 'change' }],
        basic: [{ required: true, message: 'Basic is required', trigger: 'change' }],
        house_rent: [{ required: true, message: 'House rent is required', trigger: 'change' }],
        tada: [{ required: true, message: 'TADA is required', trigger: 'change' }],
        lunch: [{ required: true, message: 'Lunch is required', trigger: 'change' }],
        mobile: [{ required: true, message: 'Mobile is required', trigger: 'change' }],
        medical: [{ required: true, message: 'Medical is required', trigger: 'change' }],
        deduct: [{ required: true, message: 'Deduct is required', trigger: 'change' }],
        incentive: [{ required: true, message: 'Incentive is required', trigger: 'change' }],
        start_date: [{ required: true, message: 'Start date is required', trigger: 'change' }],
        end_date: [{ required: true, message: 'End date is required', trigger: 'change' }],
        description: [{ required: true, message: 'Description is required', trigger: 'change' }],
        date: [{ required: true, message: 'Date is required', trigger: 'change' }],
        title: [{ required: true, message: 'Title is required', trigger: 'blur' }],
        state: [{ required: true, message: 'State is required', trigger: 'blur' }],
        city: [{ required: true, message: 'City is required', trigger: 'blur' }],
        country: [{ required: true, message: 'Country is required', trigger: 'blur' }],
        postcode: [{ required: true, message: 'Postcode is required', trigger: 'blur' }],






        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        address1: [{ required: true, message: 'address1 is required', trigger: 'blur' }],
        // title: [{ required: true, message: 'title is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  created() {
    this.getSettings()
    this.getoffDays()
    this.getOfficeHours()
    this.getLeaveCategory()
    this.getSalarySetting()
    this.getHoliday()
    this.getEmploymentSatus()
    this.getDepartment()
    this.getAddress()
    this.getShift()
  },
  methods: {
    getSettings() {
      this.listLoading = true
      getSettings().then(response => {
        console.log(response.data.data)
        this.list = response.data.data
        this.total = response.data.Count
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getHoliday() {
      this.listLoading = true
      getHoliday().then(response => {
        this.holidays = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getShift() {
      this.listLoading = true
      getShift().then(response => {
        this.shifts = response.data.data.shifts
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },

    getEmploymentSatus() {
      this.listLoading = true
      getEmploymentSatus().then(response => {
        this.employmentStatus = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getDepartment() {
      this.listLoading = true
      getDepartment().then(response => {
        this.departments = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getAddress() {
      this.listLoading = true
      getAddress().then(response => {
        this.address = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getoffDays() {
      this.listLoading = true
      getoffDays().then(response => {
        console.log(response.data.data)
        this.offDay = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getOfficeHours() {
      this.listLoading = true
      getOfficeHours().then(response => {
        console.log(response.data.data)
        this.officeHours = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getLeaveCategory() {
      this.listLoading = true
      getLeaveCategory().then(response => {
        console.log(response.data.data)
        this.leaveCategory = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getSalarySetting() {
      this.listLoading = true
      getSalarySetting().then(response => {
        console.log(response.data.data)
        this.salarySetting = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    handleFilter() {
      this.listQuery.page = 1
      this.getCustomerType()
    },
    sortChange(data) {
      const { prop, order } = data
      if (prop === 'id') {
        this.sortByID(order)
      }
    },
    sortByID(order) {
      if (order === 'ascending') {
        this.listQuery.sort = '+CustomerTypeId'
      } else {
        this.listQuery.sort = '-CustomerTypeId'
      }
      this.handleFilter()
    },
    resetTemp() {
      this.temp = {
        id: undefined,
        importance: 1,
        remark: '',
        timestamp: new Date(),
        title: '',
        status: 'published',
        type: ''
      }
    },
    handleCreateGeneral() {
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisibleGeneral = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleUpdateGeneral(row) {
      //this.resetTemp()
      // this.dialogStatus = 'Update'
      this.dialogFormVisibleUpdateGeneral = true
      this.updateTemp.id = row.id
      this.updateTemp.name = row.name
      this.updateTemp.off_day_id = row.off_day_id
      this.updateTemp.office_hour_id = row.office_hour_id
      this.updateTemp.leavecategory_id = row.leavecategory_id
      this.updateTemp.salary_setting_id = row.salary_setting_id
      // this.$nextTick(() => {
      //   this.$refs['dataForm'].clearValidate()
      // })
    },
    updateDataGeneral() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"id":"' + this.updateTemp.id + '",' +
            '"name":"' + this.updateTemp.name + '",' +
            '"off_day_id":"' + this.updateTemp.off_day_id + '",' +
            '"office_hour_id":"' + this.updateTemp.office_hour_id + '",' +
            '"leavecategory_id":"' + this.updateTemp.leavecategory_id + '",' +
            '"salary_setting_id":"' + this.updateTemp.salary_setting_id + '"}'
          updateGeneral(data, this.updateTemp.id).then(() => {
            this.getSettings()
            this.dialogFormVisibleUpdateGeneral = false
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
    makeDefault(id) {
      makeDefault(id).then(() => {
        this.getSettings()
        this.$notify({
          title: 'Saved',
          message: 'Successfully Saved',
          type: 'success',
          duration: 2000
        })
      })
    },
    handleCreateOffDay() {
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisibleOffDay = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleCreateOfficeHour() {
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisibleOfficeHour = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleOfficeHour(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'update'
      this.dialogFormVisibleOfficeHour = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateDataOfficeHour() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"id":"' + this.temp.id + '",' +
            '"name":"' + this.temp.name + '",' +
            '"start_time":"' + this.temp.start_time + '",' +
            '"end_time":"' + this.temp.end_time + '"}'
          updateOfficeHour(data, this.temp.id).then(() => {
            this.getOfficeHours()
            this.dialogFormVisibleOfficeHour = false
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
    handleUpdateoffDay(row) {
      // this.temp = Object.assign({}, row) // copy obj
      this.temp.id = row.id
      this.temp.fri = row.fri === 1 ? true : false
      this.temp.sat = row.sat === 1 ? true : false
      this.temp.sun = row.sun === 1 ? true : false
      this.temp.mon = row.mon === 1 ? true : false
      this.temp.tue = row.tue === 1 ? true : false
      this.temp.wed = row.wed === 1 ? true : false
      this.temp.thu = row.thu === 1 ? true : false
      this.dialogStatus = 'update'
      this.dialogFormVisibleOffDay = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateDataOffDay() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"id":"' + this.temp.id + '",' +
            '"name":"' + this.temp.name + '",' +
            '"fri":"' + this.temp.fri + '",' +
            '"sat":"' + this.temp.sat + '",' +
            '"sun":"' + this.temp.sun + '",' +
            '"mon":"' + this.temp.mon + '",' +
            '"tue":"' + this.temp.tue + '",' +
            '"wed":"' + this.temp.wed + '",' +
            '"thu":"' + this.temp.thu + '"}'
          updateoffDay(data, this.temp.id).then(() => {
            this.getoffDays()
            this.dialogFormVisibleOffDay = false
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
    handleCreateLeave() {
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisibleLeave = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleUpdateLeaveCategory(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'update'
      this.dialogFormVisibleLeave = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateDataLeaveCategory() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          // var data = '{"id":"' + this.temp.id + '",' +
          //   '"name":"' + this.temp.name + '",' +
          //   '"casual_leave":"' + this.temp.casual_leave + '",' +
          //   '"seek_leave":"' + this.temp.seek_leave + '",' +
          //   '"unpaid_leave":"' + this.temp.unpaid_leave + '"}'
          updateleave(this.temp, this.temp.id).then(() => {
            this.getLeaveCategory()
            this.dialogFormVisibleLeave = false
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
    handleCreateSalarySetting() {
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisibleSalarySetting = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleUpdateSalarySetting(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'update'
      this.dialogFormVisibleSalarySetting = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateDataSalarySetting() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"id":"' + this.temp.id + '",' +
            '"name":"' + this.temp.name + '",' +
            '"basic":"' + this.temp.basic + '",' +
            '"house_rent":"' + this.temp.house_rent + '",' +
            '"tada":"' + this.temp.tada + '",' +
            '"lunch":"' + this.temp.lunch + '",' +
            '"mobile":"' + this.temp.mobile + '",' +
            '"medical":"' + this.temp.medical + '",' +
            '"deduct":"' + this.temp.deduct + '",' +
            '"incentive":"' + this.temp.incentive + '","created_by":0}'
          updateSalarySetting(data, this.temp.id).then(() => {
            this.getSalarySetting()
            this.dialogFormVisibleSalarySetting = false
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
    handleEditShift(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'update'
      this.dialogFormVisibleShift = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateDataShift() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"id":"' + this.temp.id + '",' +
            '"name":"' + this.temp.name + '",' +
            '"start_time":"' + this.temp.start_time + '",' +
            '"end_time":"' + this.temp.end_time + '"}'
          updateShift(data, this.temp.id).then(() => {
            this.getShift()
            this.dialogFormVisibleShift = false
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

    handleCreateHolidaySetting() {
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisibleHoliday = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleUpdateHolidaySetting(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'update'
      this.dialogFormVisibleHoliday = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateDataHoliday() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"id":"' + this.temp.id + '",' +
            '"start_date":"' + this.temp.date + '",' +
            '"title":"' + this.temp.title + '",' +
            '"description":"' + this.temp.description + '"}'
          updateHoliday(data, this.temp.id).then(() => {
            this.getHoliday()
            this.dialogFormVisibleHoliday = false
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
    handleCreateEmploymentStatus() {
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisibleEmploymentStatus = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleEmployeeStatus(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'update'
      this.dialogFormVisibleEmploymentStatus = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateDataEmployeeStatus() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"id":"' + this.temp.id + '",' +
            '"title":"' + this.temp.title + '"}'
          updateEmployee(data, this.temp.id).then(() => {
            this.getEmploymentSatus()
            this.dialogFormVisibleEmploymentStatus = false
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
    handleCreateDepartment() {
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisibleDepartment = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleCreateAddress() {
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisibleAddress = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleUpdateDepartment(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'update'
      this.dialogFormVisibleDepartment = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleUpdateAddress(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'update'
      this.dialogFormVisibleAddress = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateDataDepartment() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"id":"' + this.temp.id + '",' +
            '"title":"' + this.temp.title + '"}'
          updateDepartment(data, this.temp.id).then(() => {
            this.getDepartment()
            this.dialogFormVisibleDepartment = false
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
    updateDataAddress() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"id":"' + this.temp.id + '",' +
            '"title":"' + this.temp.title + '"}'
          updateDataAddress(this.temp, this.temp.id).then(() => {
            this.getAddress()
            this.dialogFormVisibleAddress = false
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
    handleCreate() {
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },

    createDataGeneral() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
          var data = '{"name":"'+this.temp.name+'","office_hour_id":"'+this.temp.office_hour_id+'","off_day_id":"'+this.temp.off_day_id+'","salary_setting_id":"'+this.temp.salary_setting_id+'","leavecategory_id":"'+this.temp.leavecategory_id+'"}'
          CreateSettings(data).then(() => {
            this.getSettings()
            this.dialogFormVisibleGeneral = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    createDataOffDay() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
          var data = '{"name":"'+this.temp.name+'","sat":"'+this.temp.sat+'","sun":"'+this.temp.sun+'","mon":"'+this.temp.mon+'","tue":"'+this.temp.tue+'","wed":"'+this.temp.wed+'","thu":"'+this.temp.thu+'","fri":"'+this.temp.fri+'","created_by":0}'
          CreateOffDays(data).then(() => {
            this.getoffDays()
            this.dialogFormVisibleOffDay = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    createDataOfficeHour() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
          var data = '{"name":"'+this.temp.name+'","start_time":"'+this.temp.start_time+'","end_time":"'+this.temp.end_time+'","created_by":0,"updated_by":0}'
          // axios({
          //   method: 'post',
          //   url: 'http://hrm.com/api/office-hour',
          //   data: {
          //     start_time: this.temp.start_time,
          //     end_time: this.temp.end_time,
          //     created_by: 0,
          //     updated_by:0
          //   }
          // }).then((response) => {
          //   console.log('Getting = '+response.data)
          //   // window.location.reload()
          //   // this.allItems()
          //   // this.logged=false
          //   // this.msg = response.data
          // })

          CreateOfficeHours(data).then(() => {
            this.getOfficeHours()
            this.dialogFormVisibleOfficeHour = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    createDataLeave() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
          var data = '{"name":"'+this.temp.name+'","casual_leave":"'+this.temp.casual_leave+'","seek_leave":"'+this.temp.seek_leave+'","unpaid_leave":"'+this.temp.unpaid_leave+'","is_default":"0"}'
          CreateLeaveCategory(data).then(() => {
            this.getLeaveCategory()
            this.dialogFormVisibleLeave = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    CreateHoliday() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
          var data = '{"title":"'+this.temp.title+'","description":"'+this.temp.description+'","start_date":"'+this.temp.start_date+'","end_date":"'+this.temp.end_date+'"}'
          CreateHoliday(data).then(() => {
            this.getHoliday()
            this.dialogFormVisibleHoliday = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    CreateEmploymentStatus() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"title":"'+this.temp.title+'"}'
          CreateEmploymentStatus(data).then(() => {
            this.getEmploymentSatus()
            this.dialogFormVisibleEmploymentStatus = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    CreateDepartment() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = '{"title":"'+this.temp.title+'"}'
          CreateDepartment(data).then(() => {
            this.getDepartment()
            this.dialogFormVisibleDepartment = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    CreateAddress() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          CreateAddress(this.temp).then(() => {
            this.getAddress()
            this.dialogFormVisibleAddress = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    createDataSalarySetting() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
          var data = '{"name":"'+this.temp.name+'","basic":"'+this.temp.basic+'","house_rent":"'+this.temp.house_rent+'","tada":"'+this.temp.tada+'","lunch":"'+this.temp.lunch+'","mobile":"'+this.temp.mobile+'","medical":"'+this.temp.medical+'","deduct":"'+this.temp.deduct+'","incentive":"'+this.temp.incentive+'","created_by":0}'
          CreateSalarySetting(data).then(() => {
            this.getSalarySetting()
            this.dialogFormVisibleSalarySetting = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },

    createData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
          this.temp.author = 'vue-element-admin'
          createArticle(this.temp).then(() => {
            this.list.unshift(this.temp)
            this.dialogFormVisible = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },

    handleUpdate(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const tempData = Object.assign({}, this.temp)
          var data1 = '{"value":{"WarehouseId":1,"WarehouseName":"Default","Description":"aaa","BranchId":1},"action":"update","keyColumn":"WarehouseId","key":1,"table":null,"antiForgery":"","params":{}}'
          var data = '{"value":{"CashBankId":' + tempData.CashBankId + ',"CashBankName":"' + tempData.CashBankName + '","Description":"' + tempData.Description + '"},"action":"update","keyColumn":"CashBankId","key":' + tempData.CashBankId + ',"table":null,"antiForgery":"","params":{}}'
          console.log(data1)
          console.log(data)
          updateCashBank(data).then(() => {
            for (const v of this.list) {
              if (v.CashBankId === this.temp.CashBankId) {
                const index = this.list.indexOf(v)
                this.list.splice(index, 1, this.temp)
                break
              }
            }
            this.dialogFormVisible = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleDelete(row) {
      this.$notify({
        title: 'Success',
        message: 'Successfully Saved',
        type: 'success',
        duration: 2000
      })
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
