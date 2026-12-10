export default function(mandatoryFieldsAndLabelsObj,  rowNo, rowObj) {
    const mandatoryFields = Object.keys(mandatoryFieldsAndLabelsObj)

      // Using below two for loops, we sort the object keys by "mandatoryFields" array elements order.
      const obj = {};
      const objKeysArray = Object.keys(rowObj);
      for(let i=0; i<mandatoryFields.length; i++) {
          let keyname = mandatoryFields[i];
          if (objKeysArray.includes(keyname)) {
              obj[keyname] = rowObj[keyname]
          }
      }
      for(let i=0; i<objKeysArray.length; i++) {
          let keyname = objKeysArray[i];
          if (!mandatoryFields.includes(keyname)) {
              obj[keyname] = rowObj[keyname]
          }
      }

    if (rowNo === 0) {
      // If it is first row we check: if there is an empty mandatoryFields in the row/obj we return "key, label", otherwise we return null.
      for (let key in obj) {
        if (mandatoryFields.includes(key)) {
            if (obj[key] === "" || obj[key] === null || obj[key] === 0) {
              return {
                key: key,
                label: mandatoryFieldsAndLabelsObj[key]
              };
            }
        }
      }
      return null;
    } else {
      // For other rows.
      let counter = 0;
      for (let key in obj) {
        if (mandatoryFields.includes(key)) {
            if (obj[key] === "" || obj[key] === null || obj[key] === 0) {
              counter++;
            }
        }
      }
      if (counter === mandatoryFields.length) { // we check if every mandatory field is empty, we IGNORE the validation check by returning null.
        return null;
      } else {
        // otherwise if any mandatory field is not empty, we show validation for that row.
        for (let key in obj) {
          if (mandatoryFields.includes(key)) {
              if (obj[key] === "" || obj[key] === null || obj[key] === 0) {
                return {
                  key: key,
                  label: mandatoryFieldsAndLabelsObj[key]
                };
              }
          }
        }
        return null;
      }

    }

  }
