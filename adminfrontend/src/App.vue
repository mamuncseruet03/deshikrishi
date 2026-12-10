<template>
  <div id="app">
    <router-view/>
  </div>
</template>

<script>
export default{
  name: 'App'
}
</script>
<style>

/* button background color */
.background_color_button{
  background-color: #feac01;
  color: white;
}
/* focus and hover color*/
.background_color_button:focus, .background_color_button:hover{
  background-color: #f3a706;
  color: white;
}

.logBottonColor{
  background-color: none;
  color: none;
}
.logBottonColor:hover{
  background-color: #feac01;
  color: white;
}

/* .el-tabs__item.is-active{
    color: #feac01 !important;
}
.el-tabs__item:hover{
    color: #feac01 !important;
}

.el-tabs__active-bar {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 2px;
    background-color: #feac01 !important;
    z-index: 1;
    transition: transform .3s cubic-bezier(.645,.045,.355,1);
    list-style: none;
} */


/* active tabs label color */
.el-tabs__item.is-active{
    color: #feac01 !important;
}
/* active tabs label hover color */
.el-tabs__item:hover{
    color: #feac01 !important;
}

/* active tabs bar color */
.el-tabs__active-bar {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 2px;
    background-color: #feac01 !important;
    z-index: 1;
    transition: transform .3s cubic-bezier(.645,.045,.355,1);
    list-style: none;
}

/* button text color */
.button_tex_color{
  color: #feac01;
}
.button_tex_color:hover{
  color: #e59c00;
}

/* .el-select-dropdown__item.selected {
    color: #feac01 !important;
    font-weight: 700;
} */

/* select dropdown item color */
.el-select-dropdown__item.selected {
    color: #feac01 !important;
    font-weight: 700;
}

/* .el-button:hover{
  color: #feac01;
} */

/* .el-radio__input.is-checked .el-radio__inner {
    border-color: #feac01 !important;
    background: #feac01 !important;
}
.el-radio__input.is-checked+.el-radio__label {
    color: #feac01 !important;
} */

/* Switch icon color */
.el-switch.is-checked .el-switch__core {
    border-color: #feac01 !important;
    background-color: #feac01 !important;
}
/* Switch text color whene active */
.el-switch__label.is-active {
    color: #feac01 !important;
}

/* select radio icon color */
.el-radio__input.is-checked .el-radio__inner {
    border-color: #feac01 !important;
    background: #feac01 !important;
}
/* select radio label color */
.el-radio__input.is-checked+.el-radio__label {
    color: #feac01 !important;
}

/* select radio border color  */
.el-radio.is-bordered.is-checked {
    border-color: #feac01 !important;
}

/* button hover and focus color */
.el-button-is-plain:focus, .el-button-is-plain:hover {
    background: #fff !important;
    border-color: #feac01 !important;
    color: #feac01 !important;
}

/* dialog header close icon color when hover */
.el-dialog__headerbtn .el-dialog__close:hover {
    color: #feac01 !important;
}
</style>
