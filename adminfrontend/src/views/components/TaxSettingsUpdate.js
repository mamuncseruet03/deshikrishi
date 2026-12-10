
export const updateMerchantTaxSettings = () => {
    this.taxSetting.filter(setting => {
        return setting.values.filter(setvalue => {
            var currentsetting = this.merchant_tax_setting[setting.name]
            currentsetting.value = currentsetting.tax_settings_value_id == setvalue.id ? setvalue.value : currentsetting.value
            this.merchant_tax_setting[setting.name] = currentsetting
            return false
        })
    })
};


export const getSelectedTaxSetting=(setting_name)=> {
    var result = {}
    this.taxSetting.filter(setting => {
      if (setting.name == setting_name) {
        setting.values.filter(setvalue => {
          if (setvalue.id == this.radio[setting_name])
            result = { selected: setvalue.value, items: [...setting.values] }
          return false
        })
      }
      return false
    })
    return result
  };