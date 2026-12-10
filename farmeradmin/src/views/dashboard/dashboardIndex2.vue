<template>
  <div>
    <div>

    <!-- <div class="app-container">
    <el-row :gutter="40" class="panel-group">
      <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper">
            <img src="./../../assets/total_amount.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">Total Amount</div>
            <count-to :start-val="0" :end-val="statistic.amount" :duration="1600" :decimals="2" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper ">
            <img src="./../../assets/total_vat.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">Total Vat</div>
            <count-to :start-val="0" :end-val="statistic.vat" :duration="1200" :decimals="2" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper">
            <img src="./../../assets/total_discount.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text"> Discount</div>
            <count-to :start-val="0" :end-val="statistic.discount" :duration="3200" :decimals="2" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper">
            <img src="./../../assets/total.png" alt="">
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">Total</div>
            <count-to :start-val="0" :end-val="statistic.total" :duration="3600" :decimals="2" class="card-panel-num"/>
          </div>
        </div>
      </el-col>
    </el-row>
    </div> -->


      <section class="wrapper">
        <div class="container-fostrap">

          <div className="page-header " style="display: flex;">
            <h3 className="page-title wrapper-dashboard p-3">
              <span className="page-title-icon bg-gradient-primary text-white mr-2">
                <i className="mdi mdi-home"></i>
              </span>{{ $t('dashboard.title') }}</h3>
            <nav aria-label="breadcrumb">
              <ul className="breadcrumb" style="list-style: none;">
                <li  className="breadcrumb-item active wrapper-dashboard p-3" aria-current="page">
                  <span></span>{{ $t('dashboard.subTitle') }}<i className="mdi mdi-alert-circle-outline icon-sm text-primary align-middle"></i>
                </li>
              </ul>
            </nav>
          </div>

          <div class="row">
            <div class="col-md-9 col-lg-3 col-xl-3 stretch-card grid-margin ">
              <div class="card bg-gradient-danger wrapper-dashboard card-img-holder text-black" style=" display:flex;">
                <div class="card-body" style=" padding-left:30px; padding-right: 0; text-align: left; " >
                  <img src="../img/OrdersToShip.png" class="card-img-absolute" alt="circle" />
                  <h4 class="font-weight-normal mb-3">{{ $t('dashboard.card1Title') }}<i class="mdi mdi-chart-line mdi-24px float-right"></i>
                  </h4>
                  <h2 class="mb-5">{{ $t('dashboard.card1Value') }}</h2>
                  <h6 class="card-text">{{ $t('dashboard.card1Text') }}</h6>
                </div>
                <!-- <img src="../img/circle.svg" class="card-img-absolute" style=" height: 120px; " alt="circle" /> -->
              </div>
            </div>
            <div class="col-md-9 col-lg-3 col-xl-3 stretch-card grid-margin">
              <div class="card bg-gradient-info wrapper-dashboard card-img-holder text-black">
                <div class="card-body" style=" padding-left:30px; padding-right: 0; text-align: left; ">
                  <img src="../img/TotalRevenue.png" class="card-img-absolute" alt="circle" />
                  <h4 class="font-weight-normal mb-3">{{ $t('dashboard.card2Title') }}<i class="mdi mdi-bookmark-outline mdi-24px float-right"></i>
                  </h4>
                  <h2 class="mb-5">{{ $t('dashboard.card2Value') }}</h2>
                  <h6 class="card-text">{{ $t('dashboard.card2Text') }}</h6>
                </div>
              </div>
            </div>
            <div class="col-md-9 col-lg-3 col-xl-3 stretch-card grid-margin">
              <div class="card bg-gradient-success wrapper-dashboard card-img-holder text-black">
                <div class="card-body" style=" padding-left:30px; padding-right: 0; text-align: left; ">
                  <img src="../img/TotalSales.png" class="card-img-absolute" alt="circle" />
                  <h4 class="font-weight-normal mb-3">{{ $t('dashboard.card3Title') }}<i class="mdi mdi-diamond mdi-24px float-right"></i>
                  </h4>
                  <h2 class="mb-5">{{ $t('dashboard.card3Value') }}</h2>
                  <h6 class="card-text">{{ $t('dashboard.card3Text') }}</h6>
                </div>
              </div>
            </div>
            <div class="col-md-9 col-lg-3 col-xl-3 stretch-card grid-margin">
              <div class="card bg-gradient-info wrapper-dashboard card-img-holder text-black">
                <div class="card-body" style=" padding-left:30px; padding-right: 0; text-align: left; ">
                  <img src="../img/TotalCustomer.png" class="card-img-absolute" alt="circle" />
                  <h4 class="font-weight-normal mb-3">{{ $t('dashboard.card4Title') }}<i class="mdi mdi-bookmark-outline mdi-24px float-right"></i>
                  </h4>
                  <h2 class="mb-5">{{ $t('dashboard.card4Value') }}</h2>
                  <h6 class="card-text">{{ $t('dashboard.card4Text') }}</h6>
                </div>
              </div>
            </div>
          </div>






          <!-- <div class="row">
            <div class="col-md-9 col-lg-3 col-xl-3 stretch-card grid-margin ">
              <div class="card bg-gradient-danger wrapper-dashboard card-img-holder text-black" style=" display:flex;">
                <div class="card-body" style=" padding-left:30px; padding-right: 0; text-align: left; " >
                  
                  <h4 class="font-weight-normal mb-3">Late Orders <i class="mdi mdi-chart-line mdi-24px float-right"></i>
                  </h4>
                  <h2 class="mb-5">10</h2>
                  <h6 class="card-text">Updated 8 hr ago</h6>
                </div>
                
                
              </div>
            </div>
            <div class="col-md-9 col-lg-3 col-xl-3 stretch-card grid-margin">
              <div class="card bg-gradient-info wrapper-dashboard card-img-holder text-black">
                <div class="card-body" style=" padding-left:30px; padding-right: 0; text-align: left; ">
                 
                  <h4 class="font-weight-normal mb-3">Overdue Opportunities <i class="mdi mdi-bookmark-outline mdi-24px float-right"></i>
                  </h4>
                  <h2 class="mb-5">151</h2>
                  <h6 class="card-text">Updated 3 hr ago</h6>
                </div>
              </div>
            </div>
            <div class="col-md-9 col-lg-3 col-xl-3 stretch-card grid-margin">
              <div class="card bg-gradient-success wrapper-dashboard card-img-holder text-black">
                <div class="card-body" style=" padding-left:30px; padding-right: 0; text-align: left; ">
                  
                  <h4 class="font-weight-normal mb-3">Overdue AR <i class="mdi mdi-diamond mdi-24px float-right"></i>
                  </h4>
                  <h2 class="mb-5">8.95M</h2>
                  <h6 class="card-text">Updated 30 min ago</h6>
                </div>
              </div>
            </div>

            <div class="col-md-9 col-lg-3 col-xl-3 stretch-card grid-margin">
              <div class="card bg-gradient-info wrapper-dashboard card-img-holder text-black">
                <div class="card-body" style=" padding-left:30px; padding-right: 0; text-align: left; ">
                  
                  <h4 class="font-weight-normal mb-3">Overdue Cases <i class="mdi mdi-bookmark-outline mdi-24px float-right"></i>
                  </h4>
                  <h2 class="mb-5">24</h2>
                  <h6 class="card-text">Updated 45 min ago</h6>
                </div>
              </div>
            </div>

          </div> -->
  
          <div class="row">
            <div class="col-md-9 col-lg-7 col-xl-7 stretch-card grid-margin " >
              <div class="card wrapper-dashboard">
                <div class="card-body" style="height: 550px;">
                  <img :src="$t(chart[0])" class="col-md-12" alt="circle"/>
                </div>
              </div>
            </div>
            <div class="col-md-9 col-lg-5 col-xl-5 stretch-card grid-margin">
              <div class="card wrapper-dashboard">
                <div class="card-body" style="height: 550px;">
                  <img :src="$t(chart[1])" class="col-md-12" alt="circle"/>
                </div>
              </div>
            </div>
          </div>

          <div class="row">
            <div class="col-md-9 col-lg-12 col-xl-12 stretch-card grid-margin " >
              <div class="card wrapper-dashboard">
                <div class="card-body" style="height: 500px; ">

                  <div class="container table-responsive py-5 col-md-12"> 
                    <table class="table table-bordered table-hover">
                      <thead class="thead-white">
                        <tr>
                          <th scope="col">{{ $t('dashboard.tblcol1') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol2') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol3') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol4') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol5') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol6') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol7') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol8') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol9') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol10') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol11') }}</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">1</th>
                          <td>{{ $t(tblData[0]) }}</td>
                          <td>{{ $t(tblData[1]) }}</td>
                          <td>{{ $t(tblData[2]) }}</td>
                          <td>{{ $t(tblData[3]) }}</td>
                          <td>{{ $t(tblData[4]) }}</td>
                          <td>{{ $t(tblData[5]) }}</td>
                          <td>{{ $t(tblData[6]) }}</td>
                          <td>{{ $t(tblData[7]) }}</td>
                          <td>{{ $t(tblData[8]) }}</td>
                          <td ><button style="  padding: 10px; color: white; border-radius: 10px; border: none;" class="bg-gradient-info">{{ $t('dashboard.tblrcol11') }}</button></td>
                        </tr>
                        <tr>
                          <th scope="row">2</th>
                          <td>{{ $t(tblData[0]) }}</td>
                          <td>{{ $t(tblData[1]) }}</td>
                          <td>{{ $t(tblData[2]) }}</td>
                          <td>{{ $t(tblData[3]) }}</td>
                          <td>{{ $t(tblData[4]) }}</td>
                          <td>{{ $t(tblData[5]) }}</td>
                          <td>{{ $t(tblData[6]) }}</td>
                          <td>{{ $t(tblData[7]) }}</td>
                          <td>{{ $t(tblData[8]) }}</td>
                          <td ><button style="  padding: 10px; color: white; border-radius: 10px; border: none;" class="bg-gradient-info">{{ $t('dashboard.tblrcol11') }}</button></td>
                        </tr>
                        <tr>
                          <th scope="row">3</th>
                          <td>{{ $t(tblData[0]) }}</td>
                          <td>{{ $t(tblData[1]) }}</td>
                          <td>{{ $t(tblData[2]) }}</td>
                          <td>{{ $t(tblData[3]) }}</td>
                          <td>{{ $t(tblData[4]) }}</td>
                          <td>{{ $t(tblData[5]) }}</td>
                          <td>{{ $t(tblData[6]) }}</td>
                          <td>{{ $t(tblData[7]) }}</td>
                          <td>{{ $t(tblData[8]) }}</td>
                          <td ><button style="  padding: 10px; color: white; border-radius: 10px; border: none;" class="bg-gradient-info">{{ $t('dashboard.tblrcol11') }}</button></td>
                        </tr>
                        <tr>
                          <th scope="row">4</th>
                          <td>{{ $t(tblData[0]) }}</td>
                          <td>{{ $t(tblData[1]) }}</td>
                          <td>{{ $t(tblData[2]) }}</td>
                          <td>{{ $t(tblData[3]) }}</td>
                          <td>{{ $t(tblData[4]) }}</td>
                          <td>{{ $t(tblData[5]) }}</td>
                          <td>{{ $t(tblData[6]) }}</td>
                          <td>{{ $t(tblData[7]) }}</td>
                          <td>{{ $t(tblData[8]) }}</td>
                          <td ><button style="  padding: 10px; color: white; border-radius: 10px; border: none;" class="bg-gradient-info">{{ $t('dashboard.tblrcol11') }}</button></td>
                        </tr>
                        <tr>
                          <th scope="row">5</th>
                          <td>{{ $t(tblData[0]) }}</td>
                          <td>{{ $t(tblData[1]) }}</td>
                          <td>{{ $t(tblData[2]) }}</td>
                          <td>{{ $t(tblData[3]) }}</td>
                          <td>{{ $t(tblData[4]) }}</td>
                          <td>{{ $t(tblData[5]) }}</td>
                          <td>{{ $t(tblData[6]) }}</td>
                          <td>{{ $t(tblData[7]) }}</td>
                          <td>{{ $t(tblData[8]) }}</td>
                          <td ><button style="  padding: 10px; color: white; border-radius: 10px; border: none;" class="bg-gradient-info">{{ $t('dashboard.tblrcol11') }}</button></td>
                        </tr>
                        <tr>
                          <th scope="row">6</th>
                          <td>{{ $t(tblData[0]) }}</td>
                          <td>{{ $t(tblData[1]) }}</td>
                          <td>{{ $t(tblData[2]) }}</td>
                          <td>{{ $t(tblData[3]) }}</td>
                          <td>{{ $t(tblData[4]) }}</td>
                          <td>{{ $t(tblData[5]) }}</td>
                          <td>{{ $t(tblData[6]) }}</td>
                          <td>{{ $t(tblData[7]) }}</td>
                          <td>{{ $t(tblData[8]) }}</td>
                          <td ><button style="  padding: 10px; color: white; border-radius: 10px; border: none;" class="bg-gradient-info">{{ $t('dashboard.tblrcol11') }}</button></td>
                        </tr>    <tr>
                          <th scope="row">7</th>
                          <td>{{ $t(tblData[0]) }}</td>
                          <td>{{ $t(tblData[1]) }}</td>
                          <td>{{ $t(tblData[2]) }}</td>
                          <td>{{ $t(tblData[3]) }}</td>
                          <td>{{ $t(tblData[4]) }}</td>
                          <td>{{ $t(tblData[5]) }}</td>
                          <td>{{ $t(tblData[6]) }}</td>
                          <td>{{ $t(tblData[7]) }}</td>
                          <td>{{ $t(tblData[8]) }}</td>
                          <td ><button style="  padding: 10px; color: white; border-radius: 10px; border: none;" class="bg-gradient-info">{{ $t('dashboard.tblrcol11') }}</button></td>
                        </tr>    
                      </tbody>
                    </table>
                  </div>

                </div>
              </div>
            </div>
          </div>


          <div class="row">
            <div class="col-md-9 col-lg-5 col-xl-5 stretch-card grid-margin " >
              <div class="card wrapper-dashboard">
                <div class="card-body" style="height: 550px; ">
                  <h4 class="font-weight-normal mb-3"> <i class="mdi mdi-chart-line mdi-24px float-right"></i>
                    <div class="container">
	
                      <div class="span12">
                        <table class="table-condensed table-bordered table-striped col-md-12">
                          <thead>
                            <tr style="background-color: #36a3f7;">
                              <th colspan="7">
                                <span class="btn-group">
                                  <a class="btn"><i class="icon-chevron-left"></i></a>
                                  <a class="btn active">{{ $t('dashboard.apr2023') }}</a>
                                  <a class="btn"><i class="icon-chevron-right"></i></a>
                                </span>
                              </th>
                            </tr>
                            <tr>
                              <th>{{ $t('dashboard.sun') }}</th>
                              <th>{{ $t('dashboard.mon') }}</th>
                              <th>{{ $t('dashboard.tue') }}</th>
                              <th>{{ $t('dashboard.wed') }}</th>
                              <th>{{ $t('dashboard.thu') }}</th>
                              <th>{{ $t('dashboard.fri') }}</th>
                              <th>{{ $t('dashboard.sat') }}</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>30</td>
                              <td></td>
                              <td></td>
                              <td></td>
                              <td></td>
                              <td></td>
                              <td>1</td>
                            </tr>
                            <tr>
                              <td>2</td>
                              <td>3</td>
                              <td>4</td>
                              <td style=" background: #36a3f7;;"><strong>5</strong></td>
                              <td>6</td>
                              <td>7</td>
                              <td>8</td>
                            </tr>
                            <tr>
                              <td>9</td>
                              <td>10</td>
                              <td>11</td>
                              <td>12</td>
                              <td>13</td>
                              <td>14</td>
                              <td>15</td>
                            </tr>
                            <tr>
                              <td>16</td>
                              <td>17</td>
                              <td>18</td>
                              <td>19</td>
                              <td>20</td>
                              <td>21</td>
                              <td>22</td>
                            </tr>
                            <tr>
                              <td>23</td>
                              <td>24</td>
                              <td>25</td>
                              <td>26</td>
                              <td>27</td>
                              <td>28</td>
                              <td>29</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div><h6></h6></div>
                      <div><h6></h6></div>

                      <div class="span12">
                        <table class="table-condensed table-bordered table-striped col-md-12">
                          <thead>
                            <tr style="background-color: #36a3f7;">
                              <th colspan="7">
                                <span class="btn-group">
                                  <a class="btn"><i class="icon-chevron-left"></i></a>
                                  <a class="btn active">{{ $t('dashboard.may2023') }}</a>
                                  <a class="btn"><i class="icon-chevron-right"></i></a>
                                </span>
                              </th>
                            </tr>
                            <tr>
                              <th>{{ $t('dashboard.sun') }}</th>
                              <th>{{ $t('dashboard.mon') }}</th>
                              <th>{{ $t('dashboard.tue') }}</th>
                              <th>{{ $t('dashboard.wed') }}</th>
                              <th>{{ $t('dashboard.thu') }}</th>
                              <th>{{ $t('dashboard.fri') }}</th>
                              <th>{{ $t('dashboard.sat') }}</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td></td>
                              <td>1</td>
                              <td>2</td>
                              <td>3</td>
                              <td>4</td>
                              <td>5</td>
                              <td>6</td>
                            </tr>
                            <tr>
                              <td>7</td>
                              <td>8</td>
                              <td>9</td>
                              <td>10</td>
                              <td>11</td>
                              <td>12</td>
                              <td>13</td>
                            </tr>
                            <tr>
                              <td>14</td>
                              <td>15</td>
                              <td>16</td>
                              <td>17</td>
                              <td>18</td>
                              <td>19</td>
                              <td>20</td>
                            </tr>
                            <tr>
                              <td>21</td>
                              <td>22</td>
                              <td>23</td>
                              <td>24</td>
                              <td>25</td>
                              <td>26</td>
                              <td>27</td>
                            </tr>
                            <tr>
                              <td>28</td>
                              <td>29</td>
                              <td>30</td>
                              <td>31</td>
                              <td></td>
                              <td></td>
                              <td></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                    </div>
                  </h4>
                </div>
              </div>
            </div>
            <div class="d-md-none d-lg-block col-lg-7 col-xl-7 stretch-card grid-margin">
              <div class="card wrapper-dashboard">
                <div class="card-body" style="height: 550px; ">
                  <div style=" text-align: left;">
                    <p >{{ $t('dashboard.update') }}</p>
                    <samp><samp><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="12px"><!--! Font Awesome Pro 6.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2023 Fonticons, Inc. --><path d="M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512H418.3c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304H178.3z"/></svg></samp>{{ $t('dashboard.author') }}</samp> <samp style=" margin-left: 20px;"> <samp style="margin-right: 10px;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="12px"><!--! Font Awesome Pro 6.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2023 Fonticons, Inc. --><path d="M464 256A208 208 0 1 1 48 256a208 208 0 1 1 416 0zM0 256a256 256 0 1 0 512 0A256 256 0 1 0 0 256zM232 120V256v12.8l10.7 7.1 96 64 20 13.3 26.6-39.9-20-13.3L280 243.2V120 96H232v24z"/></svg></samp>{{ $t('dashboard.dateOfUpdate') }}</samp>
                  </div>
                  <h4 class="font-weight-normal mb-3"> <i class="mdi mdi-bookmark-outline mdi-24px float-right"></i>

                    <section class="gallery-block grid-gallery">
                      <div class="container">
                        <div class="heading"></div>
                        <div class="row">
                          <div class="col-md-6 col-lg-4 item">
                            <a class="lightbox" href="http://www.politicalmetaphors.com/wp-content/uploads/2015/04/blog-shapes-square-windows.jpg">
                              <img class="img-fluid image scale-on-hover" src="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070505/Gallery/image1.jpg">
                            </a>
                          </div>
                          <div class="col-md-6 col-lg-4 item">
                            <a class="lightbox" href="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070507/Gallery/image2.jpg">
                              <img class="img-fluid image scale-on-hover" src="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070507/Gallery/image2.jpg">
                            </a>
                          </div>
                          <div class="col-md-6 col-lg-4 item">
                            <a class="lightbox" href="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070506/Gallery/image3.jpg">
                              <img class="img-fluid image scale-on-hover" src="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070506/Gallery/image3.jpg">
                            </a>
                          </div>
                          <div class="col-md-6 col-lg-4 item">
                            <a class="lightbox" href="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070505/Gallery/image4.jpg">
                              <img class="img-fluid image scale-on-hover" src="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070505/Gallery/image4.jpg">
                            </a>
                          </div>
                          <div class="col-md-6 col-lg-4 item">
                            <a class="lightbox" href="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070506/Gallery/image5.jpg">
                              <img class="img-fluid image scale-on-hover" src="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070506/Gallery/image5.jpg">
                            </a>
                          </div>
                          <div class="col-md-6 col-lg-4 item">
                            <a class="lightbox" href="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070507/Gallery/image9.jpg">
                              <img class="img-fluid image scale-on-hover" src="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070507/Gallery/image9.jpg">
                            </a>
                          </div>
                        </div>
                      </div>
                    </section>

                  </h4>
                </div>
              </div>
            </div>

            <div class="d-md-block d-lg-none col-md-9 stretch-card grid-margin">
              <div class="card wrapper-dashboard">
                <div class="card-body" style="height: 650px; ">
                  <div style=" text-align: left;">
                    <p >Recent Updates</p>
                    <samp><samp><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="12px"><!--! Font Awesome Pro 6.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2023 Fonticons, Inc. --><path d="M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512H418.3c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304H178.3z"/></svg></samp> jack Menqu</samp> <samp style=" margin-left: 20px;"> <samp style="margin-right: 10px;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="12px"><!--! Font Awesome Pro 6.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2023 Fonticons, Inc. --><path d="M464 256A208 208 0 1 1 48 256a208 208 0 1 1 416 0zM0 256a256 256 0 1 0 512 0A256 256 0 1 0 0 256zM232 120V256v12.8l10.7 7.1 96 64 20 13.3 26.6-39.9-20-13.3L280 243.2V120 96H232v24z"/></svg></samp>February 12, 2023</samp>
                  </div>
                  <h4 class="font-weight-normal mb-3"> <i class="mdi mdi-bookmark-outline mdi-24px float-right"></i>

                    <section class="gallery-block grid-gallery">
                      <div class="container">
                        <div class="heading"></div>
                        <div class="row">
                          <div class="col-md-6 col-lg-4 item">
                            <a class="lightbox" href="http://www.politicalmetaphors.com/wp-content/uploads/2015/04/blog-shapes-square-windows.jpg">
                              <img class="img-fluid image scale-on-hover" src="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070505/Gallery/image1.jpg">
                            </a>
                          </div>
                          <div class="col-md-6 col-lg-4 item">
                            <a class="lightbox" href="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070507/Gallery/image2.jpg">
                              <img class="img-fluid image scale-on-hover" src="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070507/Gallery/image2.jpg">
                            </a>
                          </div>
                          <div class="col-md-6 col-lg-4 item">
                            <a class="lightbox" href="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070506/Gallery/image3.jpg">
                              <img class="img-fluid image scale-on-hover" src="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070506/Gallery/image3.jpg">
                            </a>
                          </div>
                          <div class="col-md-6 col-lg-4 item">
                            <a class="lightbox" href="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070505/Gallery/image4.jpg">
                              <img class="img-fluid image scale-on-hover" src="https://res.cloudinary.com/dpnaptcei/image/upload/v1537070505/Gallery/image4.jpg">
                            </a>
                          </div>
                        </div>
                      </div>
                    </section>

                  </h4>
                </div>
              </div>
            </div>
          </div>

          <div class="row">
            <div class="col-md-9 col-lg-10 col-xl-10 stretch-card grid-margin " >
              <div class="card wrapper-dashboard">
                <div class="card-body" style="height: 650px; ">

                  <div class="container table-responsive py-5 col-md-12"> 
                    <table class="table table-bordered table-hover">
                      <thead class="thead-white">
                        <tr>
                          <th scope="col">{{ $t('dashboard.tblcol1') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol2') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol3') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol4') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol5') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol6') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol7') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol8') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol9') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol10') }}</th>
                          <th scope="col">{{ $t('dashboard.tblcol11') }}</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">1</th>
                          <td>{{ $t(tblData[0]) }}</td>
                          <td>{{ $t(tblData[1]) }}</td>
                          <td>{{ $t(tblData[2]) }}</td>
                          <td>{{ $t(tblData[3]) }}</td>
                          <td>{{ $t(tblData[4]) }}</td>
                          <td>{{ $t(tblData[5]) }}</td>
                          <td>{{ $t(tblData[6]) }}</td>
                          <td>{{ $t(tblData[7]) }}</td>
                          <td>{{ $t(tblData[8]) }}</td>
                          <td ><button style="  padding: 10px; color: white; border-radius: 10px; border: none;" class="bg-gradient-info">{{ $t('dashboard.tblrcol11') }}</button></td>
                        </tr>
                        <tr>
                          <th scope="row">2</th>
                          <td>{{ $t(tblData[0]) }}</td>
                          <td>{{ $t(tblData[1]) }}</td>
                          <td>{{ $t(tblData[2]) }}</td>
                          <td>{{ $t(tblData[3]) }}</td>
                          <td>{{ $t(tblData[4]) }}</td>
                          <td>{{ $t(tblData[5]) }}</td>
                          <td>{{ $t(tblData[6]) }}</td>
                          <td>{{ $t(tblData[7]) }}</td>
                          <td>{{ $t(tblData[8]) }}</td>
                          <td ><button style="  padding: 10px; color: white; border-radius: 10px; border: none;" class="bg-gradient-info">{{ $t('dashboard.tblrcol11') }}</button></td>
                        </tr>
                        <tr>
                          <th scope="row">3</th>
                          <td>{{ $t(tblData[0]) }}</td>
                          <td>{{ $t(tblData[1]) }}</td>
                          <td>{{ $t(tblData[2]) }}</td>
                          <td>{{ $t(tblData[3]) }}</td>
                          <td>{{ $t(tblData[4]) }}</td>
                          <td>{{ $t(tblData[5]) }}</td>
                          <td>{{ $t(tblData[6]) }}</td>
                          <td>{{ $t(tblData[7]) }}</td>
                          <td>{{ $t(tblData[8]) }}</td>
                          <td ><button style="  padding: 10px; color: white; border-radius: 10px; border: none;" class="bg-gradient-info">{{ $t('dashboard.tblrcol11') }}</button></td>
                        </tr>
                        <tr>
                          <th scope="row">4</th>
                          <td>{{ $t(tblData[0]) }}</td>
                          <td>{{ $t(tblData[1]) }}</td>
                          <td>{{ $t(tblData[2]) }}</td>
                          <td>{{ $t(tblData[3]) }}</td>
                          <td>{{ $t(tblData[4]) }}</td>
                          <td>{{ $t(tblData[5]) }}</td>
                          <td>{{ $t(tblData[6]) }}</td>
                          <td>{{ $t(tblData[7]) }}</td>
                          <td>{{ $t(tblData[8]) }}</td>
                          <td ><button style="  padding: 10px; color: white; border-radius: 10px; border: none;" class="bg-gradient-info">{{ $t('dashboard.tblrcol11') }}</button></td>
                        </tr>
                        <tr>
                          <th scope="row">5</th>
                          <td>{{ $t(tblData[0]) }}</td>
                          <td>{{ $t(tblData[1]) }}</td>
                          <td>{{ $t(tblData[2]) }}</td>
                          <td>{{ $t(tblData[3]) }}</td>
                          <td>{{ $t(tblData[4]) }}</td>
                          <td>{{ $t(tblData[5]) }}</td>
                          <td>{{ $t(tblData[6]) }}</td>
                          <td>{{ $t(tblData[7]) }}</td>
                          <td>{{ $t(tblData[8]) }}</td>
                          <td ><button style="  padding: 10px; color: white; border-radius: 10px; border: none;" class="bg-gradient-info">{{ $t('dashboard.tblrcol11') }}</button></td>
                        </tr>
                        <tr>
                          <th scope="row">6</th>
                          <td>{{ $t(tblData[0]) }}</td>
                          <td>{{ $t(tblData[1]) }}</td>
                          <td>{{ $t(tblData[2]) }}</td>
                          <td>{{ $t(tblData[3]) }}</td>
                          <td>{{ $t(tblData[4]) }}</td>
                          <td>{{ $t(tblData[5]) }}</td>
                          <td>{{ $t(tblData[6]) }}</td>
                          <td>{{ $t(tblData[7]) }}</td>
                          <td>{{ $t(tblData[8]) }}</td>
                          <td ><button style="  padding: 10px; color: white; border-radius: 10px; border: none;" class="bg-gradient-info">{{ $t('dashboard.tblrcol11') }}</button></td>
                        </tr>    <tr>
                          <th scope="row">7</th>
                          <td>{{ $t(tblData[0]) }}</td>
                          <td>{{ $t(tblData[1]) }}</td>
                          <td>{{ $t(tblData[2]) }}</td>
                          <td>{{ $t(tblData[3]) }}</td>
                          <td>{{ $t(tblData[4]) }}</td>
                          <td>{{ $t(tblData[5]) }}</td>
                          <td>{{ $t(tblData[6]) }}</td>
                          <td>{{ $t(tblData[7]) }}</td>
                          <td>{{ $t(tblData[8]) }}</td>
                          <td ><button style="  padding: 10px; color: white; border-radius: 10px; border: none;" class="bg-gradient-info">{{ $t('dashboard.tblrcol11') }}</button></td>
                        </tr>    
                      </tbody>
                    </table>
                  </div>

                </div>
              </div>
            </div>
          </div>



          <!-- <div class="row">
            <div class="col-md-9 col-lg-4 col-xl-4 stretch-card grid-margin " >
              <div class="card wrapper-dashboard card-img-holder text-black">
                <div class="card-body" style="height: 650px; ">
                  <img src="../img/allshop3.png" class="card-img-absolute-allshop" alt="circle"/>
                </div>
              </div>
            </div>

            <div class="col-md-9 col-lg-4 col-xl-4 stretch-card grid-margin " >
              <div class="card wrapper-dashboard card-img-holder text-black">
                <div class="card-body" style="height: 650px; ">
                  <img src="../img/allMall.png" class="card-img-absolute-allshop" alt="circle" />
                </div>
              </div>
            </div>

            <div class="col-md-9 col-lg-4 col-xl-4 stretch-card grid-margin " >
              <div class="card wrapper-dashboard card-img-holder text-black">
                <div class="card-body" style="height: 650px; ">
                </div>
              </div>
            </div>


          </div> -->


          <!-- <div class="row">
            <div class="col-md-9 col-lg-12 col-xl-12 stretch-card grid-margin " >
              <div class="card wrapper-dashboard">
                <div class="card-body" style="height: 100px; ">
                  <h6 class="font-weight-normal mb-3" style="padding-top: 18px;"> Copyright © <span style="color: blue;">RTC Hubs LTD</span>. 2023 <i class="mdi mdi-chart-line mdi-24px float-right"></i>
                  </h6>
                  <h2 class="mb-5"></h2>
                  <h6 class="card-text"></h6>
                </div>
              </div>
            </div>
          </div> -->

          <div class="row">
            <div class="col-md-9 col-lg-12 col-xl-12 stretch-card grid-margin " >
              <div class="card wrapper-dashboard">
                <div class="card-body" style="height: 100px; ">
                  <!-- <h6 class="font-weight-normal mb-3" style="padding-top: 18px;"> Copyright © <span style="color: blue;">Antares corporation LTD</span>. 2023 <i class="mdi mdi-chart-line mdi-24px float-right"></i>
                  </h6> -->
                  <h6 class="font-weight-normal mb-3" style="padding-top: 18px;"> {{$t('Copyright')}} © <span style="color: blue;">{{ $t('Antares_corporation_LTD') }}</span>. 2023 <i class="mdi mdi-chart-line mdi-24px float-right"></i>
                  </h6>
                  <h2 class="mb-5"></h2>
                  <h6 class="card-text"></h6>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
  
    </div>
  </div>
</template>
  
<script>
  // import CountTo from 'vue-count-to'

import { getPurchase, getVendor, getPurchaseConfig, makePayment, receiveProducts, getFilterByBranch, getFilterBy, lotReceive } from '@/api/purchase'
import { getWarehouseByBranch } from '@/api/sales'
import { getWarehouse, getFilteredBranch, getBranches, getBranch } from '@/api/inventory'
import { getEmployees } from '@/api/hr'
import { transactionHeadLinePurchase, getAssetNominalAccounts, getAllPaymentMethod, getNominalRecordByType } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import CountTo from 'vue-count-to'
import pagination from 'laravel-vue-pagination'
import RecursiveNominalRecord from '../components/RecursiveNominalRecord';
import {getToken} from '@/utils/auth'
import {postJson, getPage, postcall} from '@/api/general'
import VueBarcode from 'vue-barcode'
// import AddMerchantBymallowner from '../mallowner/AddMerchantBymallowner.Vue'

  export default {
    name: 'Shipment',
  components: { VueBarcode, pagination, CountTo, RecursiveNominalRecord },
  directives: { waves },
  filters: {
    statusFilter(status) {
      const statusMap = {
        published: 'success',
        draft: 'info',
        deleted: 'danger'
      }
      return statusMap[status]
    },
    
  },
  data() {
    return {
      chart: [
      'dashboard.chart1',
      'dashboard.chart2'
      ],
      tblData: ['dashboard.tblrcol2',
                'dashboard.tblrcol3',
                'dashboard.tblrcol4',
                'dashboard.tblrcol5',
                'dashboard.tblrcol6',
                'dashboard.tblrcol7',
                'dashboard.tblrcol8',
                'dashboard.tblrcol9',
                'dashboard.tblrcol10',
                ],
      attribteEditable:false,
      rec_branch_id:null,
      rec_warehouse_id:null,
      warehouses:[],
      branches:[],
      help:null,
      token:null,
      assetNominalAccounts: null,
      tableKey: 0,
      list: {},
      purchaseConfigList: [],
      create_data: true,
      statistic: {},
      vendors: null,
      vendor: null,
      myWarehouse: null,
      salesmanLists: null,
      salesman: null,
      orderNumbers: null,
      loading: false,
      orderNumber: null,
      results: null,
      selectedBranch: null,
      dialogFormVisibleBarcodeViewer:false,
      barcode:null,
      barcodetext:null,
      total: 0,
      chartOfAccount: {},
      paymentMethods: [],
      listLoading: true,
      notifications: null,

      tableData: [{
            date: '2016-05-03',
            name: 'Tom',
            address: 'No. 189, Grove St, Los Angeles'
          }, {
            date: '2016-05-02',
            name: 'Tom',
            address: 'No. 189, Grove St, Los Angeles'
          }, {
            date: '2016-05-04',
            name: 'Tom',
            address: 'No. 189, Grove St, Los Angeles'
          }, {
            date: '2016-05-01',
            name: 'Tom',
            address: 'No. 189, Grove St, Los Angeles'
          }],

      listQuery: {
        page: 1,
        limit: 20,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: '+id'
      },
      fileList:[],
      fileListo:[],
      methods: [{
        name: 'Cash',
        id: '1'
      }, {
        name: 'Check',
        id: '2'
      }
      ],
      tableData: [{
        product: 'iphone 8',
        PQty: '3',
        RQty: '0',
        received: '0'
      }, {
        product: 'iphone 10',
        PQty: '5',
        RQty: '0',
        received: '0'
      }
      ],
      importanceOptions: [1, 2, 3],
      sortOptions: [{ label: 'ID Ascending', key: '+id' }, { label: 'ID Descending', key: '-id' }],
      statusOptions: ['published', 'draft', 'deleted'],
      showReviewer: false,
      orderproducts:[
          {
            product:{},
          },
        ],
      temp: {
        date: null,
        id: undefined,
        importance: 1,
        remark: '',
        timestamp: new Date(),
        title: '',
        type: '',
        status: 'published'
      },
      selectonoeration:false,
      enableartibutesettings:false,
      dialogPaymentFormVisible: false,
      dialogFormVisible: false,
      dialogFormVisibleReturn: false,
      dialogFormVisibleDeliver: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        addPayment: 'Add Payment',
        create: 'Create'
      },
      nominalConfigAccountHead: {
        payableAccount: null
      },
      dialogPvVisible: false,
      pvData: [],
      dialogFormVisibleReceive:false,
      receive:{},
      rules: {
        Remarks: [{ required: true, message: 'Remarks is required', trigger: 'blur' }],
        payment_method: [{ required: true, message: 'Method is required', trigger: 'blur' }],
        amount: [{ required: true, message: 'Amount is required', trigger: 'blur' }],
        BankCreditControl: [{ required: true, message: 'BankCreditControl is required', trigger: 'blur' }],
        BankName: [{ required: true, message: 'BankName is required', trigger: 'blur' }],
        BankAccountName: [{ required: true, message: 'BankAccountName is required', trigger: 'blur' }],
        BankAccountNumber: [{ required: true, message: 'BankAccountNumber is required', trigger: 'blur' }],
        receive: [{ required: true, message: 'Receive Quantity is required', trigger: 'blur' }],
        CheckNumber: [{ required: true, message: 'CheckNumber is required', trigger: 'blur' }]
      },
      rules_receive:{
        title: [{ required: true, message: 'Title is required', trigger: 'blur' }],
        description: [{ required: true, message: 'Description is required', trigger: 'blur' }],
        branch_id: [{ required: true, message: 'Branch Selection is required', trigger: 'blur' }],
        warehouse_id: [{ required: true, message: 'Warehouse Selection is required', trigger: 'blur' }],
        purchase_details_id: [{ required: true, message: 'Select the product first', trigger: 'blur' }],
        BankAccountName: [{ required: true, message: 'BankAccountName is required', trigger: 'blur' }],
        BankAccountNumber: [{ required: true, message: 'BankAccountNumber is required', trigger: 'blur' }],
        receive: [{ required: true, message: 'Receive Quantity is required', trigger: 'blur' }],
        CheckNumber: [{ required: true, message: 'CheckNumber is required', trigger: 'blur' }]
      },
      receiveproduct:[
        {
          attributes:[
            {
              id:1,
            }
          ],
        }
      ],
      downloadLoading: false,

// -----------new-----code---------

      
      
    }
    
  },
  computed: {
  },



  created() {
    this.token=getToken()
    this.getPurchaseConfigList()
    this.getPurchase()
    this.getVendors()
    this.getWarehouse()
    this.getbrances();
    //this.getAllPaymentMethod()
   // this.getNominalRecordByType()
    // this.getEmployees()
    //this.getAssetNominalAccounts()
    //this.getListsN()
  },
  methods: {
    attributeselectchange(i){
      this.selectonoeration=true
      console.log(this.receiveproduct.attributes[i] )
      this.selectonoeration=false
    },
    addAttributeValueHandle(atr){
      this.selectonoeration=true
      this.newvalue= ''
      atr.inputnewvalue=true
      this.selectonoeration=false
      console.log('add attribute value for ',atr)
    },
    addAttributeValue(val, atr, ref_obj){
      if(val.length < 1){this.addAttributeValueclose(atr);return}
      var data = {token:getToken(), id: atr.id, product_attribute_id:atr.product_attribute_id, value:val}
      postJson('newproduct/merchant/add/attributevalue', data, 'all').then(res=>{
        if(res.data.value!= null || res.data.value!= 'null'){
          atr.values.push({...res.data.value})
          ref_obj.attrribute_value = res.data.value.value
        }
        this.addAttributeValueclose(atr)        
      }) 
      setTimeout(() => {
         this.addAttributeValueclose(atr)
      }, 2.5 * 1000)     
    },
    addAttributeValueclose(atr){
      this.selectonoeration=true
      atr.inputnewvalue=false
      this.selectonoeration=false
    },
    onselect(item){
      if(item == 'rec_branch')
        this.receive.branch_id = this.rec_branch_id
      if(item == 'rec_warehouse')  
      this.receive.warehouse_id = this.rec_warehouse_id
        
    },
    getwarehouseaddress(id,withname=true){
      var str = ''
      for(var kw in this.warehouses){
        if(this.warehouses[kw].id == id){
          str = str + this.warehouses[kw].name+' , '+this.warehouses[kw].address+', ' + this.warehouses[kw].city
        }
      }
      if(str == '')
        str = "Not Fond - Data May deleted"
      return str  
    },
     handleRemove(file, fileList) {
        console.log(file, this.fileList);
      },
      handlePreview(file, fileList) {
        this.fileList = fileList
        console.log(file);
      },
    statusout(status, received_status){
      var str = status
      if(!received_status)
        str = str + ', New Order'
      else if(received_status==2)
        str = str + ', Partial Received'
      else
        str = str + ', Received'    
      return str  
    },
    valid_recive_qty(item){
      var recievable =  item.qty - item.total_received
      if(this.receiveproduct.receive){}
      else{this.receiveproduct.receive=1}
      return  recievable
    },
    getFilteredartibutes(){
      this.fileList=[]
      this.fileListo=[]
      console.log(this.receiveproduct.qty, this.receiveproduct.total_received)
      this.create_data = true
      this.enableartibutesettings = false
      this.receiveproduct={}
      for(var k in this.orderproducts)
        if(this.orderproducts[k].id ==this.receive.purchase_details_id){
          this.receiveproduct = {...this.orderproducts[k]}
          this.receiveproduct.buying_price = this.receive.buying_price
          this.receiveproduct.selling_price = this.receive.selling_price
          this.receiveproduct.expire_date = this.receive.expire_date
          this.receive.description = this.receiveproduct.description
          this.receive.title = this.receiveproduct.product.name
        }  
      console.log(this.receiveproduct.qty, this.receiveproduct.total_received)
      if(this.receiveproduct.qty > this.receiveproduct.total_received){ 
      getPage('/common/'+this.receiveproduct.product_id+'/product').then(response=>{
        this.receiveproduct.attributes =[]
        for(var k in response.data.atr)
          this.receiveproduct.attributes.push(response.data.atr[k])
        this.attribteEditable = response.data.editable
        this.receive.buying_price=response.data.data.buying_price
        this.receive.selling_price=response.data.data.selling_price

        this.enableartibutesettings = true
        this.create_data = false
        console.log('selected product details',this.receiveproduct,this.enableartibutesettings)
      })
      }
    },
    print_barcode_id_bcrpr(){
       //Get HTML to print from element
      const prtHtml = document.getElementById('bcrpr').innerHTML;

      // Get all stylesheets HTML
      let stylesHtml = '';
      for (const node of [...document.querySelectorAll('link[rel="stylesheet"], style')]) {
        stylesHtml += node.outerHTML;
      }

      // Open the print window
      const WinPrint = window.open('', '', 'left=0,top=0,width=800,height=900,toolbar=0,scrollbars=0,status=0');

      WinPrint.document.write(`<!DOCTYPE html>
      <html>
        <head>
          ${stylesHtml}
        </head>
        <body>
          ${prtHtml}
        </body>
      </html>`);

      //WinPrint.document.close();
      //WinPrint.focus();
      WinPrint.window.print();
      //WinPrint.close();
    },
    getPurchaseConfigList() {
      this.listLoading = true
      getPurchaseConfig().then(response => {
        // console.log('saldsfdes config list', response.data.data)
        this.purchaseConfigList = response.data.data
        const accountPayable = this.purchaseConfigList.find(element => element.item_name_value === 'payableAccount')
        // console.log('Vat and Tax sfsdf',vatAndTaxObject)
        this.nominalConfigAccountHead.payableAccount = accountPayable.nominal_account_value
        this.listLoading = false
      })
    },
    getListsN() {
      this.listLoading = false
      getListsN().then(response => {
        this.notifications = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getAllPaymentMethod() {
      getAllPaymentMethod().then((res) => {
        if (res.data.code === 200) {
          this.paymentMethods = res.data.data.payment_methods
        }
      })
    },
    getNominalRecordByType() {
      this.listLoading = true
      getNominalRecordByType(2).then(response => {
        this.chartOfAccount = Array.isArray( response.data.data ) ? response.data.data[0] : []
        // console.log( ' now --------> ', response.data.data[0] )
        this.listLoading = false
      })
    },
    getAssetNominalAccounts() {
      setTimeout(() => {
        this.loading = false
        getAssetNominalAccounts().then(response => {
          this.assetNominalAccounts = response.data.data
        })
        this.listLoading = false
      }, 2 * 1000)
    },
    remoteMethod(query) {
      if (query !== '') {
        this.listLoading = true
        setTimeout(() => {
          this.loading = false
          getPurchase().then(response => {
            this.results = response.data.data
          })
          console.log('results ' + this.results)
          this.orderNumbers = this.results.filter(item => {
            return item.OurReference.toLowerCase()
              .indexOf(query.toLowerCase()) > -1
          })
        }, 200)
      } else {
        this.orderNumbers = []
      }
    },
    maxMin(min, max, data) {
      if (data < min || data > max) {
        data = data.slice(0, 2)
        console.log('splice')
      } else {
        console.log('okk' + data)
      }
    },
    filterByBranch(branch) {
      getFilterByBranch(branch).then(response => {
        this.list = response.data.data
        this.statistic = response.data.total
        this.branches = response.data.branches
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
      console.log(branch)
    },
    clearFilter() {
      this.vendor = null
      this.getPurchase()
    },
    filterBy(page, column, data) {
      getFilterBy(page+'&token='+this.token, column, data).then(response => {
        this.list = response.data
        this.statistic = response.data.total
        this.branches = response.data.branches
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
      // console.log(branch)
    },
    getVendors() {
      this.loading = false
      getVendor('all&token='+this.token).then(response => {
        this.vendors = response.data//.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getPurchase(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.loading = false
      if (this.vendor !== null) {
        this.filterBy(page, 'vendor_id', this.vendor)
      } else {
        getPurchase(page+'&token='+this.token).then(response => {
          this.list = response.data
          this.statistic = response.data.total
          this.branches = response.data.branches
          setTimeout(() => {
            this.listLoading = false
          }, 1.5 * 1000)
        })
      }
    },
    getEmployees() {
      setTimeout(() => {
        this.loading = false
        getEmployees().then(response => {
          this.salesmanLists = response.data.data
        })
      }, 1.5 * 1000)
    },
    getWarehouse() {
      //this.loading = true
      getWarehouse('all&merchant_id='+this.$store.getters.userInfo.id).then(response => {
        //console.log(response.data.data)
        this.warehouses = response.data.data       
      })
    },
    getbrances(){
      getBranch('all&merchant_id='+this.$store.getters.userInfo.id).then(res=>{
        this.branches = res.data.data
        //this.addopeningstock_handle_2(row,cats, cat_id )
      })
      
    },
    // getSelectedBranch() {
    //   this.loading = true
    //   var data = '{"warehouse_id":"' + this.temp.warehouse_id + '"}'
    //   getFilteredBranch(data).then(response => {
    //     this.temp.test = response.data.data;
    //     this.branches = response.data.data;
    //     // this.temp.branch_id = this.branches[0].branch_id;
    //     setTimeout(() => {
    //       // this.listLoading = false
    //     }, 1.5 * 1000)
    //   })
    // },
    getFilteredBranch() {
      this.loading = true
      var data = '{"warehouse_id":"' + this.temp.warehouse_id + '"}'
      getFilteredBranch(data).then(response => {
        this.temp.test = response.data.data
        this.branches = response.data.data
        this.temp.branch_id = this.branches[0].branch_id
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getWarehouseByBranch(branch) {
      this.loading = false
      getWarehouseByBranch(branch).then(response => {
        this.warehouses = response.data.data
        this.myWarehouse = this.warehouses[0].id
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
    handleCreate() {
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handlereceive(row){
      this.fileList=[]
      this.fileListo=[]
      this.enableartibutesettings=false
      this.temp = row.details      
      this.orderproducts = {...this.temp}
      console.log(this.temp)
      this.dialogStatus = 'Receive Product'
      this.dialogFormVisibleReceive = true
      this.receive={}
      this.getWarehouse()
      this.getbrances()
      this.receive.warehouse_id=this.getdeafult(this.warehouses, 'MAIN WAREHOUSE');
      this.receive.branch_id=this.getdeafult(this.branches, 'MAIN BRANCH');
      this.rec_branch_id=this.receive.branch_id
      this.rec_warehouse_id=this.receive.warehouse_id
      this.receive.receive_qty=0;
      this.help=null
    },
    getdeafult(src, nm){
      var id = null
      for(var k in src){
        if(src[k].name == nm){
          id = src[k].id
        }
      }
      return id
    },
    handleCreateDeliver(row) {
      // this.temp.warehouse_id = null
      this.getFilteredBranch()
      this.getWarehouseByBranch(row.branch_id)
      this.temp = row.details
      this.temp = row.details
      this.dialogStatus = 'Deliver'
      this.dialogFormVisibleDeliver = true
    },
    handleCreateReturn(row) {
      // this.getWarehouseByBranch(row.branch_id)
      this.temp = row.details
      this.dialogFormVisibleReturn = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createfromdata(){
        var files = []
      for(var k in this.fileList)
        files.push(this.fileList[k].raw)

      var data = new FormData()
      for (var i in this.fileList)
        data.append('filename['+i+']', this.fileList[i].raw)
      data.append('type', 'multi')
      data.append('save_modal', 'stock_barcode')
      data.append('return_var', 'filelists')
      for(var k in this.temp)
        data.append(k, this.temp[k])
      var atr = {...this.atribute.data}
      for(var k in atr){
        atr[k].id=null
        atr[k].created_at=null
        atr[k].updated_at=null
        for(var ky in atr[k])
          data.append('barcode_attributes['+i+']['+ky+']', atr[k][ky])
      }
      return data
      },
    checkdatas(receivedata){
      var receive = receivedata.receive_qty
      if(receive>0){}
      else{
        this.$notify({
          title: 'Receive Quantity must be Greater Than 0',
          message: 'Error',
          type: 'warning',
          duration: 1000
        })
        return false
      }
      if(this.receive.warehouse_id){}
      else{
        this.$notify({
          title: 'Warehouse Must be selected',
          message: 'Error',
          type: 'warning',
          duration: 1000
        })
        return false
      }
      if(this.receive.branch_id){}
      else{
        this.$notify({
          title: 'Branch Must be selected',
          message: 'Error',
          type: 'warning',
          duration: 1000
        })
        return false
      }
      console.log('incheck',this.temp,this.receive)
      for (var k in this.temp){
        if(this.temp[k].id == receivedata.purchase_details_id)
        break
      }
      var qty = this.temp[k].qty
      var received = this.temp[k].total_received
      var returned = this.temp[k].return_qty
      receive = parseInt(receive) + parseInt(received)
      qty = parseInt(qty) + parseInt(returned)
      var receivable = qty - received
      console.log(qty, receive)
      if(qty >= receive){
        return true
      }
      else{
        this.$notify({
          title: 'Maximum Allowed Receive Quantity = '+receivable,
          message: 'Error',
          type: 'warning',
          duration: 1000
        })
        return false
      }

    },
    createData(){
      this.$refs['receiveForm'].validate((valid) => {
        if (valid) {
      if(!this.checkdatas(this.receive)){return }
      this.receiveproduct.buying_price = this.receive.buying_price
      this.receiveproduct.selling_price = this.receive.selling_price
      this.receiveproduct.expire_date = this.receive.expire_date
      this.receiveproduct.receive = this.receive.receive_qty
      this.receiveproduct.warehouse_id = this.receive.warehouse_id
      this.receiveproduct.branch_id = this.receive.branch_id
      this.receiveproduct.title = this.receive.title
      this.receiveproduct.description = this.receive.description
      var atr = []
      for(var k in this.receiveproduct.attributes)
        if(this.receiveproduct.attributes[k].attrribute_value && this.receiveproduct.attributes[k].attrribute_value!=null){
          var x = {...this.receiveproduct.attributes[k]}
          atr.push({
            'merchant_id':x.merchant_id,
            'attribute_id':x.product_attribute_id,
            'attribute_name':x.name,
            'attrribute_value':x.attrribute_value
          })
        }
      this.receiveproduct.attributes = [...atr]
      this.temp=[]
      this.temp.push({...this.receiveproduct})
      console.log('before send files',this.fileList.length,this.fileList)
      var files = []
      for(var k in this.fileList)
        files.push(this.fileList[k].raw)

      var data = new FormData()
      for (var i in this.fileList)
        data.append('filename['+i+']', this.fileList[i].raw)
      data.append('type', 'multi')
      data.append('save_modal', 'stock_barcode')
      data.append('return_var', 'filelists')
      //data.append('user_role', this.$getters.user.role)
      data.append('user_token', getToken())
      //console.log('getters',this.$store.getters)
      postcall('lot-receive/images',data).then(response=>{
        var files = response.data.data.filelists
        this.temp[0].images=''
        for(var k in files)
          this.temp[0].images = this.temp[0].images + files[k] + ','

        //console.log(response.data,'files=',files)
        //console.log('final temp',this.temp)
        this.createDatafinal()    
      })
      //this.createDatafinal() 
      }
      })      
    },
    createDatafinal() {
      lotReceive(this.temp).then(response => {
        this.getPurchase()
        // this.getSelectedBranch();
        this.dialogFormVisibleReceive = false
        this.dialogFormVisibleBarcodeViewer = true
        this.barcode = response.data.barcode
        this.barcodetext = this.receiveproduct.product.name + ' ' + this.receiveproduct.selling_price +' Tk'
        this.$notify({
          title: 'Received cmpleted. Print the Barcode',
          message: 'Success',
          type: 'success',
          duration: 1000
        })
      })
    },
    validQty(row) {
      var receiveable = row.qty - row.total_received
      console.log(receiveable)
      if (row.receive <= receiveable) {
        this.create_data = false
      } else {
        // row.receive = row.receive - row.receive
        this.create_data = true
      }
    },
    createData1() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
          var data1 = '{"value":{"GoodsReceivedNoteName":null,"IsFullReceive":true,"PurchaseOrderId":"1","GRNDate":"2018-11-05T18:00:00.000Z","VendorDONumber":"343","VendorInvoiceNumber":"453","WarehouseId":"1"},"table":null,"action":"insert","antiForgery":"","params":{}}'
          var data = '{"value":{"GoodsReceivedNoteName":' + null + ',"IsFullReceive":' + true + ',"PurchaseOrderId":"' + this.temp.PurchaseOrderId + '","GRNDate":"' + this.temp.GRNDate + '","VendorDONumber":"' + this.temp.VendorDONumber + '","VendorInvoiceNumber":"' + this.temp.VendorInvoiceNumber + '","WarehouseId":"' + this.temp.WarehouseId + '"},"table":null,"action":"insert","antiForgery":"","params":{}}'
          CreateGoodsReceivedNote(data).then(() => {
            this.list.unshift(this.temp)
            this.dialogFormVisible = false
            this.$notify({
              title: '成功',
              message: '创建成功',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleAddPayment(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.temp.amount = this.temp.grand_total - this.temp.paid_amount
      this.dialogStatus = 'addPayment'
      this.dialogPaymentFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },

    CreatePayment() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          // var data = '{' +
          //   '"id":"' + this.temp.id + '",' +
          //   '"method":"' + this.temp.payment_method + '",' +
          //   '"BankCreditControl":"' + this.temp.BankCreditControl + '",' +
          //   '"is_manual":"' + true + '",' +
          //   '"TransactionType":"5",' +
          //   '"OurReference":"' + this.temp.OurReference + '",' +
          //   '"YourReference":"' + this.temp.YourReference + '",' +
          //   '"date":"' + this.temp.date + '",' +
          //   '"BankName":"' + this.temp.BankName + '",' +
          //   '"BankAccountName":"' + this.temp.BankAccountName + '",' +
          //   '"BankAccountNumber":"' + this.temp.BankAccountNumber + '",' +
          //   '"CheckNumber":"' + this.temp.CheckNumber + '",' +
          //   '"Remarks":"' + this.temp.Remarks + '",' +
          //   '"Description":"' + this.temp.payment_method + '",' +
          //   '"amount":"' + this.temp.amount + '"}'
          const payload = this.temp
          payload.PayableAccount = this.nominalConfigAccountHead.payableAccount
          transactionHeadLinePurchase(payload).then(response => {
            if (response.data.code === 200) {
              makePayment(this.temp).then(() => {
                this.getPurchase()
                this.dialogPaymentFormVisible = false
                this.$notify({
                  title: 'Completed',
                  message: 'Success',
                  type: 'success',
                  duration: 2000
                })
              })
              // console.log('resp' + response.data.success)
              // setTimeout(() => {
              //   this.listLoading = false
              //   // this.dialogPaymentFormVisible = true
              // }, 1.5 * 1000)
            }
          })
        }
      })
    },
    handleViewPayment() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const tempData = Object.assign({}, this.temp)
          var data1 = '{"value":{"GoodsReceivedNoteId":1,"GoodsReceivedNoteName":"00001#GRN","IsFullReceive":true,"PurchaseOrderId":1,"GRNDate":"2018-10-30T18:00:00.000Z","VendorDONumber":"2","VendorInvoiceNumber":"3222","WarehouseId":1},"action":"update","keyColumn":"GoodsReceivedNoteId","key":1,"table":null,"antiForgery":"","params":{}}'
          var data = '{"value":{"GoodsReceivedNoteId":' + tempData.GoodsReceivedNoteId + ',"GoodsReceivedNoteName":"' + tempData.GoodsReceivedNoteName + '","IsFullReceive":"' + tempData.IsFullReceive + '","PurchaseOrderId":"' + tempData.PurchaseOrderId + '","GRNDate":"' + tempData.GRNDate + '","VendorDONumber":"' + tempData.VendorDONumber + '","VendorInvoiceNumber":"' + tempData.VendorInvoiceNumber + '","WarehouseId":"' + tempData.WarehouseId + '"},"action":"update","keyColumn":"GoodsReceivedNoteId","key":' + tempData.GoodsReceivedNoteId + ',"table":null,"antiForgery":"","params":{}}'
          console.log(data1)
          console.log(data)
          updateGoodsReceivedNote(data).then(() => {
            for (const v of this.list) {
              if (v.GoodsReceivedNoteId === this.temp.GoodsReceivedNoteId) {
                const index = this.list.indexOf(v)
                this.list.splice(index, 1, this.temp)
                break
              }
            }
            this.dialogFormVisible = false
            this.$notify({
              title: '成功',
              message: '更新成功',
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
          var data1 = '{"value":{"GoodsReceivedNoteId":1,"GoodsReceivedNoteName":"00001#GRN","IsFullReceive":true,"PurchaseOrderId":1,"GRNDate":"2018-10-30T18:00:00.000Z","VendorDONumber":"2","VendorInvoiceNumber":"3222","WarehouseId":1},"action":"update","keyColumn":"GoodsReceivedNoteId","key":1,"table":null,"antiForgery":"","params":{}}'
          var data = '{"value":{"GoodsReceivedNoteId":' + tempData.GoodsReceivedNoteId + ',"GoodsReceivedNoteName":"' + tempData.GoodsReceivedNoteName + '","IsFullReceive":"' + tempData.IsFullReceive + '","PurchaseOrderId":"' + tempData.PurchaseOrderId + '","GRNDate":"' + tempData.GRNDate + '","VendorDONumber":"' + tempData.VendorDONumber + '","VendorInvoiceNumber":"' + tempData.VendorInvoiceNumber + '","WarehouseId":"' + tempData.WarehouseId + '"},"action":"update","keyColumn":"GoodsReceivedNoteId","key":' + tempData.GoodsReceivedNoteId + ',"table":null,"antiForgery":"","params":{}}'
          console.log(data1)
          console.log(data)
          updateGoodsReceivedNote(data).then(() => {
            for (const v of this.list) {
              if (v.GoodsReceivedNoteId === this.temp.GoodsReceivedNoteId) {
                const index = this.list.indexOf(v)
                this.list.splice(index, 1, this.temp)
                break
              }
            }
            this.dialogFormVisible = false
            this.$notify({
              title: '成功',
              message: '更新成功',
              type: 'success',
              duration: 2000
            })
          })
        }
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
    },
    
  },

  
  }
</script>


<style slot="scoped">
  .remove-dot{
    width: auto!important;
  }
  .big-modal>.el-dialog {
    width: 75%;
  }
</style>
<style rel="stylesheet/scss" lang="scss" scoped>
  .panel-group {
    margin-top: 18px;
    .card-panel-col{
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
          background: #34bfa3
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
        color: #34bfa3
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
<style scoped>

.wrapper-purchaseList{
    /* margin: 220px auto; */
    padding: 30px 30px 30px 30px;
    background-color: #fff;
    border-radius: 15px;
    /* box-shadow: 1px 1px 5px #cbced1, -1px -1px 5px rgb(231, 229, 229); */
    /* box-shadow: 1px 1px 5px #cbced1, -1px -1px 5px rgb(231, 229, 229); */
    box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);

}
.wrapper-purchaseList:hover{
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01,1.01,1.01);
  /* transition: all .3s cubic-bezier(0,0,.5,1); */
}

</style>

<style scoped>
  @import url(https://fonts.googleapis.com/css?family=Roboto:400,100,900);
  
  html,
  body {
    -moz-box-sizing: border-box;
         box-sizing: border-box;
    height: 100%;
    width: 100%; 
    background: #FFF;
    font-family: 'Roboto', sans-serif;
    font-weight: 400;
  }
   
  .wrapper {
    display: table;
    height: 100%;
    width: 100%;
  }
  
  .container-fostrap {
    display: table-cell;
    padding: 1em;
    text-align: center;
    vertical-align: middle;
  }
  .fostrap-logo {
    width: 100px;
    margin-bottom:15px
  }
  h1.heading {
    color: #fff;
    font-size: 1.15em;
    font-weight: 900;
    margin: 0 0 0.5em;
    color: #505050;
  }
  @media (min-width: 450px) {
    h1.heading {
      font-size: 3.55em;
    }
  }
  @media (min-width: 760px) {
    h1.heading {
      font-size: 3.05em;
    }
  }
  @media (min-width: 900px) {
    h1.heading {
      font-size: 3.25em;
      margin: 0 0 0.3em;
    }
  } 
  .card {
    display: block; 
      margin-bottom: 20px;
      line-height: 1.42857143;
      background-color: #fff;
      border-radius: 2px;
      box-shadow: 0 2px 5px 0 rgba(0,0,0,0.16),0 2px 10px 0 rgba(0,0,0,0.12); 
      transition: box-shadow .25s; 
  }
  .card:hover {
    cursor: pointer;
    box-shadow: 0 8px 17px 0 rgba(0,0,0,0.2),0 6px 20px 0 rgba(0,0,0,0.19);
  }
  .img-card {
    width: 100%;
    height:200px;
    border-top-left-radius:2px;
    border-top-right-radius:2px;
    display:block;
      overflow: hidden;
  }
  .img-card img{
    width: 100%;
    height: 200px;
    object-fit:cover; 
    transition: all .25s ease;
  } 
  .card-content {
    padding:15px;
    text-align:left;
  }
  .card-title {
    margin-top:0px;
    font-weight: 700;
    font-size: 1.65em;
  }
  .card-title a {
    color: #000;
    text-decoration: none !important;
  }
  .card-read-more {
    border-top: 1px solid #D4D4D4;
  }
  .card-read-more a {
    text-decoration: none !important;
    padding:10px;
    font-weight:600;
    text-transform: uppercase
  }
  
  
  
  
  
  
  
  
  
  .dashboard-bd{
      background-color: black;
      padding: 20px;
  }
  /* .dashboard-bd3{
      background-color: brown;
      padding: 20px;
  } */
  
  
  .wrapper-dashboard {
      /* max-width: 350px;
      min-height: 500px; */
      /* max-width: 450px; */
      /* min-height: auto; */
      /* margin: 80px auto; */
      /* margin: 220px auto; */
      /* padding: 40px 30px 30px 30px; */
      /* background-color: #ecf0f3;
      border-radius: 15px;
      box-shadow: 13px 13px 20px #cbced1, -13px -13px 20px #fff; */
  
      background-color: white;
      border-radius: 15px;
      box-shadow: 1px 1px 10px rgb(229, 227, 227), -1px -1px 10px #fff;
  }
  .bg-gradient-danger{
    /* background-color: red; */
    /* background: linear-gradient(209.21deg, rgb(215, 65, 101) 13.57%, rgb(215, 81, 65) 98.38%); */
    background: linear-gradient(220.21deg, rgb(254, 113, 150) 13.57%, rgb(255, 188, 150) 98.38%);
  }
  .bg-gradient-info{
    background: linear-gradient(220.21deg, rgb(5, 126, 223) 13.57%, rgb(141, 200, 248) 98.38%);
  }
  .bg-gradient-success{
    background: linear-gradient(220.21deg, rgb(9, 206, 175) 13.57%, rgb(130, 217, 209) 98.38%);
  }

  .stretch-card {
    display: flex;
    align-items: stretch;
    justify-content: stretch;
  /* @include display-flex;
  @include align-items(stretch);
  @include justify-content(stretch); */
  
}
.card{
    width: 100%;
    min-width: 100%;
  }





  .gallery-block.grid-gallery{
  padding-bottom: 60px;
  /* padding-top: 60px; */
}

.gallery-block.grid-gallery .heading{
    margin-bottom: 50px;
    text-align: center;
}

.gallery-block.grid-gallery .heading h2{
    font-weight: bold;
    font-size: 1.4rem;
    text-transform: uppercase;
}

.gallery-block.grid-gallery a:hover{
  opacity: 0.8;
}

.gallery-block.grid-gallery .item img{
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.15);
  transition: 0.4s;
}

.gallery-block.grid-gallery .item{
  margin-bottom: 20px;
}

@media (min-width: 576px) {

  .gallery-block.grid-gallery .scale-on-hover:hover{
    transform: scale(1.05);
    box-shadow: 0px 10px 10px rgba(0, 0, 0, 0.15) !important;
  }
}

/* img {
	// -webkit-filter: sepia(0.7);
	-webkit-filter: hue-rotate(210deg) saturate(10);
} */

.card-img-absolute{
  position: relative;
    
      position: absolute;
       top: 30px;
      /* // right: 0; */
      right: 10px;
      /* // height: 100%; */
      height: 60%
    
}

.card-img-absolute-allshop{
      position: relative;
      position: absolute;
      top: 0;
      right: 0px;
      /* width: 540px; */
      /* height: 620px; */
      /* right: 10px; */
      /* // height: 100%; */
      /* height: 60% */
}
</style>
