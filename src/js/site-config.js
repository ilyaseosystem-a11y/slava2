/* TERMOCOOL — runtime configuration. Fill in values when ready; empty values are ignored.
   No tracking script is loaded and no form request is sent until you set them. */
window.TERMOCOOL_CONFIG = {
  tracking: {
    gtmId: '',            // e.g. 'GTM-XXXXXXX'  (if set, GA4/Ads should be managed inside GTM)
    ga4Id: '',            // e.g. 'G-XXXXXXXXXX' (used only when gtmId is empty)
    googleAdsId: '',      // e.g. 'AW-XXXXXXXXX'
    adsConversionLabels: { phone_click: '', form_submit: '' } // e.g. 'AW-XXXXXXXXX/AbCdEfGh'
  },
  form: {
    endpoint: '',         // URL that accepts a POST (Formspree, Web3Forms, your own API, Zapier/Make webhook…)
    format: 'json',       // 'json' or 'form'
    extraFields: {}       // e.g. { access_key: '...' } for Web3Forms
  }
};
