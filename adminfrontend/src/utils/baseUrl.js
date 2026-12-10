// const local = 1  //

const local = 1;
//

/*
 * Development
 * */
//const BASEURL = 'http://api.edokanpat.com'
/*  Development server  */
// const BASEURL = 'http://127.0.0.1:8000'//'http://backend.mallhubs.local'//'https://backend.mallhubs.com'

// https://salesbackend.bizcloudmanager.com/api/merchant/verify
//
// let BASEURL = 'https://backend.arfixture.com'
//let BASEURL = "https://backend.thikana.xyz";

let BASEURL = "http://localhost/backend";

// let BASEURL = 'http://127.0.0.1:8000'

if (local == 1) BASEURL = "https://backend.amarkrishok.xyz";
// BASEURL = 'https://backend.mobmalls.com';

//const BASEURL = 'https://backend.arfixture.com';
//const BASEURL = 'http://test.atomork.com';

/*
 * Production
 * */
// const BASEURL = 'http://rtcaccounting.com'
// production dev server
// const BASEURL = 'https://rtchubs.dev/accounting'
export default BASEURL;
