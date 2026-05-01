// ------------------- User Interface Interactions -------------------
// Switching modes

let mode_div = document.querySelector('.mode_div');
let mode_box_1 = document.querySelector('.mode-box-1');
let mode_box_2 = document.querySelector('.mode-box-2');

mode_div.addEventListener('click', () => {
    mode_box_2.classList.toggle('dark_light')

})


//----- Dealing with the menue
let menue_section  = document.querySelector('.menue-section');
let menue_close  = document.querySelector('.menue-close');
let menue_open  = document.querySelector('.menue-open');
let section_indicator  = document.querySelector('#section_indicator');

// MENUE BTNS
let section_btns = document.querySelectorAll('.section-btns');
let dashboard_btn = document.querySelector('.dashboard-btn');
let analytics_btn = document.querySelector('.analytics-btn');
let account_btn = document.querySelector('.account-btn');
let manage_btn = document.querySelector('.manage-btn');
let notification_btn = document.querySelector('.notification-btn');
let faqs_btn = document.querySelector('.faqs-btn');
let about_btn = document.querySelector('.about-btn');

// SCREEN SECTIONS ELEMENTS
let screen_sections = document.querySelectorAll('.screen-section');
let dashboard_section = document.querySelector('.dashboard-section');
let analytics_section = document.querySelector('.analytics-section');
let account_section = document.querySelector('.account-section');
let manage_analytics_section = document.querySelector('.manage-analytics-section');
let about_section = document.querySelector('.about-section');
let notification_section = document.querySelector('.notification-section');
let faqs_section = document.querySelector('.faqs-section');

let filter_date = document.getElementById('filter-date')

let login_screen = document.querySelector('.login-screen');
let main_screen = document.querySelector('.main-screen');
let pop_card = document.querySelector('.pop');
let pop_cards_sec = document.querySelector('.pops');
let loading_screen = document.querySelector('.loading-screen');

let data_input_pops = document.querySelector('.data-input-pops');

let login_email_txt = document.getElementById('login_email_txt')
let login_id_txt = document.getElementById('login_id_txt')

let record_cards = document.querySelector('.record-cards')
let analytics_record_cardss = document.querySelector('.analytics-record-cards')
let subscription_analytics = document.querySelector('.subscription-analytics')
let managent_record_cards = document.querySelector('.managent-record-cards')
let analytics_records = document.querySelector('.analytics-records')

let notification_box = document.querySelector('.notification-box')
let faqs_box = document.querySelector('.faqs-box')

let client_user_name_txt = document.querySelector('#client_user_name_txt')
let client_user_res_txt = document.querySelector('#client_user_res_txt')
let client_user_tel_txt = document.querySelector('#client_user_tel_txt')

let assetID_txt = document.getElementById("assetID_txt")
let assetModal_txt = document.getElementById("assetModal_txt")
let assetPoweredBy_txt = document.getElementById("assetPoweredBy_txt")
let assetDistributor_txt = document.getElementById("assetDistributor_txt")
let assetBuyDate_txt = document.getElementById("assetBuyDate_txt")

let account_user_name = document.getElementById('account_user_name')
let profile_pic = document.querySelector('.profile-pic')

// Collections
let todays_amount_expected_txt = document.getElementById('todays_amount_expected_txt');
let amount_recieved_txt = document.getElementById('amount_recieved_txt');
let payment_date_txt = document.getElementById('payment_date_txt');

let new_asset_data = document.querySelectorAll('.new_asset_data')
let rider_data = document.querySelectorAll('.rider_data')

let recordsFor = document.querySelector('#recordsFor')
let view_passowrd = document.querySelector('#view_passowrd')
let logout_btn = document.querySelector('#logout-btn')


// SIDE MANUE MANAGEMENT

 menue_close.addEventListener('click', () => {
    menue_section.style.width = '';
   })
   menue_open.addEventListener('click', () => {
      menue_section.style.width = '62%';
 })
 menue_section.addEventListener('mouseleave', () => {
    menue_section.style.width = '0px'
 })


// MENUE SECTION BUTTON FUNCTIONALITY

dashboard_btn.addEventListener('click', () => {
   dashboard_btn_func()
   logout_btn.style.display = 'none'
})
analytics_btn.addEventListener('click', () => {
   screen_sections.forEach(section => {
      section.style.display = ''
      section.style.width = ''
   })
   menue_section.style.width = '';
   analytics_section.style.display = 'block';
   section_indicator.innerHTML = `Analytics`
   setTimeout(() => {
      analytics_section.style.width = '100%';
   },1)
   recordsFor.innerHTML = 'Last Time'
   filter_date.value = ''
   logout_btn.style.display = 'none'
   displayAnalyticsData();
})
account_btn.addEventListener('click', () => {
   screen_sections.forEach(section => {
      section.style.display = ''
      section.style.width = ''
   })
   menue_section.style.width = '';
   account_section.style.display = 'block';
   section_indicator.innerHTML = `Account`
   setTimeout(() => {
      account_section.style.width = '100%';
   },1)
   
   logout_btn.style.display = 'block'
   dispalyAccountsData()
})
manage_btn.addEventListener('click', () => {
   screen_sections.forEach(section => {
      section.style.display = ''
      section.style.width = ''
   })
   menue_section.style.width = '';
   manage_analytics_section.style.display = 'block';
   section_indicator.innerHTML = `Manage Assets`
   setTimeout(() => {
      manage_analytics_section.style.width = '100%';
   },1)
   logout_btn.style.display = 'none'
   dispalayAssetsManagementData()
})
notification_btn.addEventListener('click', () => {
   screen_sections.forEach(section => {
      section.style.display = ''
      section.style.width = ''
   })
   menue_section.style.width = '';
   notification_section.style.display = 'block';
   section_indicator.innerHTML = `Notifications`
   setTimeout(() => {
      notification_section.style.width = '100%';
   },5)
   logout_btn.style.display = 'none'
   displayNoticiationFunc()
})
faqs_btn.addEventListener('click', () => {
   screen_sections.forEach(section => {
      section.style.display = ''
      section.style.width = ''
   })
   menue_section.style.width = '';
   faqs_section.style.display = 'block';
   section_indicator.innerHTML = `FAQs`
   setTimeout(() => {
      faqs_section.style.width = '100%';
   },1)
   logout_btn.style.display = 'none'
   displayFaqsFunc()
})
about_btn.addEventListener('click', () => {
   screen_sections.forEach(section => {
      section.style.display = ''
      section.style.width = ''
   })
   menue_section.style.width = '';
   about_section.style.display = 'block';
   section_indicator.innerHTML = `About Us`
   setTimeout(() => {
      about_section.style.width = '100%';
   },1)
   logout_btn.style.display = 'none'
})


// CLIENT LOGIN FUNCTIONALITY 

//Login Functionality
let login_id  = ''
let login_email  = ''

function clientLogInBtn() {
   login_email = login_email_txt.value.trim();
   login_id = login_id_txt.value.trim();
   if (login_email && login_id) {
      clientLogInFunc(login_email,login_id);
      getAllNotifications()
      getAllFaqs()

   } else {
      pop_card.innerHTML = `
            <section class="err-section">
                  <div class="head">
                     <span>Empyt Fields</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>Please make sure none of the fields is empyt</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Close</button>
                  </div>
               </section>
         `
   }
   pop_cards_sec.style.display = 'flex'
}
view_passowrd.addEventListener('click', (e) => {
   console.log('Viewing',login_id_txt.type)
   if (login_id_txt.type == 'text') {
      login_id_txt.type = 'password'
      view_passowrd.src = `assets/icons/view_open.png`
   } else if (login_id_txt.type == 'password') {
      login_id_txt.type = 'text'
      view_passowrd.src = `assets/icons/view_lock.png`
   }
})

async function clientLogInFunc(email,clientID) {
   try {
      loading_screen.style.display = 'flex'
      const res = await fetch(`${url}/clientuserlogin/data_db/users/${clientID}/${email}`)
      const data = await res.json()
      loading_screen.style.display = ''
      if (data.access == 'true' || data.access == true) {
         console.log("\n----- Logged In Successfully -----\n")
         console.log(data)
         pop_card.innerHTML = `
            <section class="succ-section">
                  <div class="head">
                     <span>Succefully Logged In</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>Your most welcome</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Okay</button>
                  </div>
               </section>
         `
         pop_cards_sec.style.display = 'flex'
         login_screen.style.display = 'none'
         main_screen.style.display = 'block';
         getClientData(clientID)

      } else {
         console.log("--- Access Denied ----")
         console.log(data)
         pop_card.innerHTML = `
            <section class="err-section">
                  <div class="head">
                     <span>Acces Denied</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>Please Enter Correct Details</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Okay</button>
                  </div>
               </section>
         `
         pop_cards_sec.style.display = 'flex'
      }
      loading_screen.style.display = ''
      console.log(data)
   } catch (err) {
      let errObj = {
         errKind: `Logging in Error`,
         errName: err.name,
         errMsg: err.message
      }
      pop_card.innerHTML = `
            <section class="err-section">
                  <div class="head">
                     <span>${errObj.errKind}</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>${errObj.errName}</span>
                     <span>${errObj.errMsg}</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Close</button>
                  </div>
               </section>
         `
      pop_cards_sec.style.display = 'flex'
      loading_screen.style.display = ''
      console.log(`Oops An Erro While LoggingIn: `,errObj)
   }
}

function logOutBtn() {
   window.location.reload()
}

//GET ALL CLIENTS DATA FUNCTIONALITY 

async function getClientData(clientId) {
   try {
      loading_screen.style.display = 'flex'
      const users_res = await fetch(`${url}/getonedatacid/data_db/users/${clientId}`)
      const users_data = await users_res.json()

      const assets_res = await fetch(`${url}/getonedatacid/data_db/assets/${clientId}`)
      const assets_data = await assets_res.json()

      usersDataArray = await users_data
      assetsDataArray = await assets_data
      console.log(`\n----- ${clientId} Data Got succefully -----\n`)
      console.log(`\n----- Users Data -----\n`)
      console.log(usersDataArray)
      console.log(`\n----- Assets Data -----\n`)
      console.log(assetsDataArray)

      loading_screen.style.display = ''
      profile_pic.innerHTML = `<img src="${usersDataArray.profile_photo}">`
      account_user_name.textContent = `${usersDataArray.fname} ${usersDataArray.lname}`
      dashboard_btn_func()
   } catch (err) {
      let errObj = {
         errKind: `Logging in Error`,
         errName: err.name,
         errMsg: err.message
      }
      pop_card.innerHTML = `
            <section class="err-section">
                  <div class="head">
                     <span>${errObj.errKind}</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>${errObj.errName}</span>
                     <span>${errObj.errMsg}</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Close</button>
                  </div>
               </section>
         `
      pop_cards_sec.style.display = 'flex'
      loading_screen.style.display = ''
      console.log(`Oops An Erro While LoggingIn: `,errObj)
   }
}


// ASSET MANAGEMENT FUNCTIONALITY

let asset_management_pop = document.querySelector('.asset-management-pop')

// let url = `http://127.0.0.1:8080`
let url = `https://bms-ojn0.onrender.com`
let d = 'johndoe@gmail.com'

let usersDataArray = [];
let assetsDataArray = [];

let saveAssetFlag
let assetCurrrentlyEditedFlag
let assetRiderCurrrentlyEditedFlag


async function getClientDataForManageAssets(clientId) {
   try {
      loading_screen.style.display = 'flex'
      const users_res = await fetch(`${url}/getonedatacid/data_db/users/${clientId}`)
      const users_data = await users_res.json()

      const assets_res = await fetch(`${url}/getonedatacid/data_db/assets/${clientId}`)
      const assets_data = await assets_res.json()

      usersDataArray = await users_data
      assetsDataArray = await assets_data
      console.log(`\n----- ${clientId} Data Got succefully -----\n`)
      console.log(`\n----- Users Data -----\n`)
      console.log(usersDataArray)
      console.log(`\n----- Assets Data -----\n`)
      console.log(assetsDataArray)

      loading_screen.style.display = ''
      profile_pic.innerHTML = `<img src="${usersDataArray.profile_photo}">`
      account_user_name.textContent = `${usersDataArray.fname} ${usersDataArray.lname}`
      dispalayAssetsManagementData()
   } catch (err) {
      let errObj = {
         errKind: `Logging in Error`,
         errName: err.name,
         errMsg: err.message
      }
      pop_card.innerHTML = `
            <section class="err-section">
                  <div class="head">
                     <span>${errObj.errKind}</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>${errObj.errName}</span>
                     <span>${errObj.errMsg}</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Close</button>
                  </div>
               </section>
         `
      pop_cards_sec.style.display = 'flex'
      loading_screen.style.display = ''
      console.log(`Oops An Erro While LoggingIn: `,errObj)
   }
}

function addNewAssetBtn(e) {
   buttonClickColors(e)
   rider_data.forEach(field => field.style.display = 'none')
   new_asset_data.forEach(field => field.style.display = 'block')
   saveAssetFlag = 'adding-new-asset'
   asset_management_pop.style.display = 'block';
}
function saveAddNewAssetBtn(e) {
   buttonClickColors(e)
   switch (saveAssetFlag) {
      case 'adding-new-asset':
         saveAddNewAssetFunc()
      break;
      case 'updating-asset-info':
         saveEditAssetFunc()
      break;
      case 'updating-rider-info':
         assignRiderFunc()
      break;
   }

}

function editAssetBtn(index) {
   new_asset_data.forEach(field => field.style.display = 'block')
   rider_data.forEach(field => field.style.display = 'none')
   saveAssetFlag = 'updating-asset-info'
   assetCurrrentlyEditedFlag = assetsDataArray.assets[index]
   // alert("Editing Asset: "+assetsDataArray.assets[index].assets_id)
   assetCurrrentlyEditedFlag = assetsDataArray.assets[index]
   assetID_txt.value = assetsDataArray.assets[index].assets_id[0]
   assetModal_txt.value = assetsDataArray.assets[index].modal
   assetOnloan_txt.value = assetsDataArray.assets[index].asset_on_loan
   assetPoweredBy_txt.value = assetsDataArray.assets[index].powered_by
   assetDistributor_txt.value = assetsDataArray.assets[index].distributor
   assetBuyDate_txt.value = assetsDataArray.assets[index].buying_date

   asset_management_pop.style.display = 'block';
 
}
async function deleteAssetBtn(index) {
   let cid = assetsDataArray.client_id
   let deletedAsset = assetsDataArray.assets.splice(index,1)

   try {
      loading_screen.style.display = 'flex'
      let updateObj = {
         assets: assetsDataArray.assets
      }
      const res = await fetch(`${url}/updateonedatabycid/data_db/assets/${cid}`, {
         method: 'PATCH',
         headers: {
            'Content-Type': 'Application/json'
         },
         body: JSON.stringify(updateObj)
      })
      const data = await res.json();

      getClientDataForManageAssets(cid)
      pop_card.innerHTML = `
            <section class="">
                  <div class="head">
                     <span>Deleted Successfully</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>You have deleted</span>
                     <span>Asset: ${deletedAsset.asset_id}</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Close</button>
                  </div>
               </section>
         `
      pop_cards_sec.style.display = 'flex'
      // loading_screen.style.display = ''
      // console.log(`Oops An Erro While Adding new Asset: `,errObj)
      loading_screen.style.display = ''
      cancelAssetPopFunc()
   } catch (err) {
      let errObj = {
         errKind: `Deleting an Asset`,
         errName: err.name,
         errMsg: err.message
      }
      pop_card.innerHTML = `
            <section class="err-section">
                  <div class="head">
                     <span>${errObj.errKind}</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>${errObj.errName}</span>
                     <span>${errObj.errMsg}</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Close</button>
                  </div>
               </section>
         `
      pop_cards_sec.style.display = 'flex'
      loading_screen.style.display = ''
      console.log(`Oops An Erro While Adding new Asset: `,errObj)
   }

}
function assignRiderBtn(index) {
   saveAssetFlag = 'updating-rider-info'
   new_asset_data.forEach(field => field.style.display = 'none')
   rider_data.forEach(field => field.style.display = 'block')

   riderName_txt.value = assetsDataArray.assets[index].rider.rider_name
   riderNumber_txt.value = assetsDataArray.assets[index].rider.tel_no
   riderIssueDate_txt.value = assetsDataArray.assets[index].rider.issue_date
   assetRiderCurrrentlyEditedFlag = assetsDataArray.assets[index]
   asset_management_pop.style.display = 'block';
}

async function assignRiderFunc() {
   let cid = assetsDataArray.client_id

   let riderName = riderName_txt.value;
   let riderNumber = riderNumber_txt.value;
   let riderIssueDate = riderIssueDate_txt.value;

   assetRiderCurrrentlyEditedFlag.rider.rider_name = riderName
   assetRiderCurrrentlyEditedFlag.rider.tel_no = riderNumber
   assetRiderCurrrentlyEditedFlag.rider.issue_date = riderIssueDate

   try {
      loading_screen.style.display = 'flex'
      let updateObj = {
         assets: assetsDataArray.assets
      }
      const res = await fetch(`${url}/updateonedatabycid/data_db/assets/${cid}`, {
         method: 'PATCH',
         headers: {
            'Content-Type': 'Application/json'
         },
         body: JSON.stringify(updateObj)
      })
      const data = await res.json();

      getClientDataForManageAssets(cid)
      loading_screen.style.display = ''
      cancelAssetPopFunc()
   } catch (err) {
      let errObj = {
         errKind: `Editing Rider Info`,
         errName: err.name,
         errMsg: err.message
      }
      pop_card.innerHTML = `
            <section class="err-section">
                  <div class="head">
                     <span>${errObj.errKind}</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>${errObj.errName}</span>
                     <span>${errObj.errMsg}</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Close</button>
                  </div>
               </section>
         `
      pop_cards_sec.style.display = 'flex'
      loading_screen.style.display = ''
      console.log(`Oops An Erro While Adding new Asset: `,errObj)
   }
}
async function saveEditAssetFunc() {
   let cid = assetsDataArray.client_id
   let asset = assetCurrrentlyEditedFlag

   asset.assets_id = [assetID_txt.value]
   asset.modal = assetModal_txt.value
   asset.asset_on_loan = assetOnloan_txt.value
   asset.powered_by = assetPoweredBy_txt.value
   asset.distributor = assetDistributor_txt.value
   asset.buying_date = assetBuyDate_txt.value

   try {
      loading_screen.style.display = 'flex'
      let updateObj = {
         assets: assetsDataArray.assets
      }
      const res = await fetch(`${url}/updateonedatabycid/data_db/assets/${cid}`, {
         method: 'PATCH',
         headers: {
            'Content-Type': 'Application/json'
         },
         body: JSON.stringify(updateObj)
      })
      const data = await res.json();
      console.log(`\n========= After PTACHING The Asset [${asset.assets_id}]=============\n`)
      console.log(data)
      console.log("\n========= ReFetching Data =============\n")
      getClientDataForManageAssets(cid)
      loading_screen.style.display = ''
      cancelAssetPopFunc()
   } catch (err) {
      let errObj = {
         errKind: `Editing Asset`,
         errName: err.name,
         errMsg: err.message
      }
      pop_card.innerHTML = `
            <section class="err-section">
                  <div class="head">
                     <span>${errObj.errKind}</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>${errObj.errName}</span>
                     <span>${errObj.errMsg}</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Close</button>
                  </div>
               </section>
         `
      pop_cards_sec.style.display = 'flex'
      loading_screen.style.display = ''
      console.log(`Oops An Erro While Adding new Asset: `,errObj)
   }

}

async function saveAddNewAssetFunc() {

   let assetId = assetID_txt.value;
   let assetModal = assetModal_txt.value;
   let assetPoweredBy = assetPoweredBy_txt.value;
   let assetDistributor = assetDistributor_txt.value
   let assetBoughtOn = assetBuyDate_txt.value;
   let assetOnLoan = assetOnloan_txt.value

   let remYears = 0;
   let remMonths = 0;
   let remDays = 0;

   let cid = assetsDataArray.client_id
   let clientAssets = assetsDataArray.assets
   console.log("Assets Befor")
   console.log(clientAssets)
   let newAssetObj = {
                assets_id: [assetId],
                modal: assetModal,
                powered_by: assetPoweredBy,
                asset_on_loan: Boolean(assetOnLoan),
                distributor: assetDistributor,
                buying_date: assetBoughtOn,
                remaining_date:{years:remYears,months:remMonths,days:remDays},
                collections: [
                    {
                        todays_am_expected:0,
                        total_am_expected:0,
                        am_recieved:0,
                        balance_due:0,
                        wallet:0,
                        payment_date:""
                    }
                ],
                rider: {rider_name: '',tel_no: '',issue_date: ''}
            }
   clientAssets.push(newAssetObj)
   console.log("\nAssets After")
   console.log(clientAssets)
   try {
      loading_screen.style.display = 'flex'
      updateObj = {
         assets:clientAssets
      }
      const res = await fetch(`${url}/updateonedatabycid/data_db/assets/${cid}`, {
         method: 'PATCH',
         headers: {
            'Content-Type': 'Application/json'
         },
         body: JSON.stringify(updateObj)
      })
      const data = await res.json();
      console.log("\n========= After PTACHING =============\n")
      console.log(data)
      console.log("\n========= ReFetching Data =============\n")
      getClientDataForManageAssets(cid)
      loading_screen.style.display = ''
      cancelAssetPopFunc()
   } catch (err) {
      let errObj = {
         errKind: `Adding new Asset`,
         errName: err.name,
         errMsg: err.message
      }
      pop_card.innerHTML = `
            <section class="err-section">
                  <div class="head">
                     <span>${errObj.errKind}</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>${errObj.errName}</span>
                     <span>${errObj.errMsg}</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Close</button>
                  </div>
               </section>
         `
      pop_cards_sec.style.display = 'flex'
      loading_screen.style.display = ''
      console.log(`Oops An Erro While Adding new Asset: `,errObj)
   }
}
function dispalayAssetsManagementData() {
   let allAssets = assetsDataArray.assets
   let asset_bar_elems = ''
   let totalAssets = allAssets.length
   allAssets.forEach( (asset,i) => {
      asset_bar_elems += `
      <div class="card">
                            <div class="row first-row">
                                <div class="box box-1">
                                    <span>AssetID</span>
                                    <span>${asset.assets_id[0]}</span>
                                </div>
                                <div class="box box-2">
                                    <span>Rider</span>
                                    <span>${asset.rider.rider_name}</span>
                                </div>
                                <div class="box box-3">
                                    <button onclick="editAssetBtn(${i})">Edit</button>
                                </div>
                            </div>
                            <div class="row second-row">
                                <div class="box box-1">
                                    <span>Modal</span>
                                    <span>${asset.modal}</span>
                                </div>
                                <div class="box box-2">
                                    <span>Bought on</span>
                                    <span>${asset.buying_date}</span>
                                </div>
                                <div class="box box-3">
                                    <button onclick="assignRiderBtn(${i})">Rider</button>
                                </div>
                            </div>
                            <div class="row third-row">
                                <div class="box box-1">
                                    <span>Powered By</span>
                                    <span>${asset.powered_by}</span>
                                </div>
                                <div class="box box-2">
                                    <span>Income</span>
                                    <span>15,000</span>
                                </div>
                                <div class="box box-3">
                                    <button onclick="deleteAssetBtn(${i})">Delete</button>
                                </div>
                            </div>
                            <div class="row fourth-row">
                                <div class="box box-1">
                                    <span>Distributor</span>
                                    <span>${asset.distributor}</span>
                                </div>
                                <div class="box box-2">
                                    <span>Profits</span>
                                    <span>10,000</span>
                                </div>
                                <div class="box box-3">
                                    <span id="period-table">
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th id="period-label" colspan="4">Remaining Period</th>
                                                </tr>
                                                <tr>
                                                    <th>Years</th>
                                                    <th>Months</th>
                                                    <th>Days</th>
                                                </tr>
                                                <tr>
                                                    <td>${asset.remaining_date.years}</td>
                                                    <td>${asset.remaining_date.months}</td>
                                                    <td>${asset.remaining_date.days}</td>
                                                </tr>
                                            </thead>
                                        </table>
                                    </span>
                                </div>
                            </div>
                        </div>
      `
   })
   managent_record_cards.innerHTML = asset_bar_elems
   tottal_assets.innerHTML = totalAssets 
}
function cancelAssetPopBtn(e) {
   buttonClickColors(e)
   cancelAssetPopFunc()
}
function cancelAssetPopFunc() {
   assetID_txt.value = ''
   assetModal_txt.value = ''
   assetPoweredBy_txt.value = ''
   assetDistributor_txt.value = ''
   assetBuyDate_txt.value = ''
   assetOnloan_txt.value = ''

   riderName_txt.value = ''
   riderNumber_txt.value = ''
   riderIssueDate_txt.value = ''

   asset_management_pop.style.display = '';
}


// COMMUNICATION MANAGEMENT FUNCTIONALITY

let allNotifications = []
let allFaqs = []
async function getAllNotifications() {
   try {
      loading_screen.style.display = 'flex'
      const res = await fetch(`${url}/getmanydata/communication/notification/`)
      const data = await res.json()
      allNotifications = []
      allNotifications = JSON.parse(localStorage.getItem('notifications')) || []
      console.log(`\n-----  Notifications Got succefully -----\n`)
     
      storeNotficationsToLS(data)
      loading_screen.style.display = ''
   } catch (err) {
      let errObj = {
         errKind: `Getting Notifications`,
         errName: err.name,
         errMsg: err.message
      }
      pop_card.innerHTML = `
            <section class="err-section">
                  <div class="head">
                     <span>${errObj.errKind}</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>${errObj.errName}</span>
                     <span>${errObj.errMsg}</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Close</button>
                  </div>
               </section>
         `
      pop_cards_sec.style.display = 'flex'
      loading_screen.style.display = ''
      console.log(`Oops An Erro While LoggingIn: `,errObj)
   }
}

function storeNotficationsToLS(notifications) {
   if (allNotifications.length !== notifications.length) {
      allNotifications = notifications
   }
   localStorage.setItem('notifications',JSON.stringify(allNotifications))
}
async function getAllFaqs() {
   try {
      loading_screen.style.display = 'flex'
      const res = await fetch(`${url}/getmanydata/communication/faqs/`)
      const data = await res.json()
      allFaqs = []
      allFaqs = JSON.parse(localStorage.getItem('faqs')) || []
      console.log(`\n-----  Faqs Got succefully -----\n`)
     
      storeFaqssToLS(data)
      loading_screen.style.display = ''
   } catch (err) {
      let errObj = {
         errKind: `Getting FAQS`,
         errName: err.name,
         errMsg: err.message
      }
      pop_card.innerHTML = `
            <section class="err-section">
                  <div class="head">
                     <span>${errObj.errKind}</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>${errObj.errName}</span>
                     <span>${errObj.errMsg}</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Close</button>
                  </div>
               </section>
         `
      pop_cards_sec.style.display = 'flex'
      loading_screen.style.display = ''
      console.log(`Oops An Erro While LoggingIn: `,errObj)
   }
}

async function displayNoticiationFunc() {
   allNotifications = []
   try {
      const data = await JSON.parse(localStorage.getItem('notifications'))
      allNotifications = data;
      let cards = ''
      allNotifications.forEach((notification,i) => {
         cards += `
         <div class="message-box">
                        <div class="msg-head">
                            <span>${notification.subject}</span>
                            <img src="assets/icons/delete-lime.png" alt="">
                        </div>
                        <div class="msg-body">
                            <div class="txt">
                                <span id="msg-txt">
                                ${notification.body}
                                </span>
                                <span id="msg-time">
                                    <span>${notification.time}</span>
                                    <span>${notification.date}</span>
                                </span>
                            </div>
                        </div>
                    </div>
         `
      })
      notification_box.innerHTML = cards
   } catch (err) {
      let errObj = {
         errKind: `Storing Notications to LS`,
         errName: err.name,
         errMsg: err.message
      }
      pop_card.innerHTML = `
            <section class="err-section">
                  <div class="head">
                     <span>${errObj.errKind}</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>${errObj.errName}</span>
                     <span>${errObj.errMsg}</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Close</button>
                  </div>
               </section>
         `
      pop_cards_sec.style.display = 'flex'
      loading_screen.style.display = ''
      console.log(`Oops An Erro Storing Notificatio to LS: `,errObj)
   }

}
async function displayFaqsFunc() {
   allFaqs = []
   try {
      const data = await JSON.parse(localStorage.getItem('faqs'))
      allFaqs = data;
      let cards = ''
      allFaqs.forEach((faq,i) => {
         cards += `
         <div class="message-box">
                        <div class="msg-head">
                            <span>${faq.subject}</span>
                        </div>
                        <div class="msg-body">
                            <div class="txt">
                                <span id="msg-txt">${faq.body}</span>
                               
                            </div>
                        </div>
                    </div>
         `
      })
      faqs_box.innerHTML = cards
   } catch (err) {
      let errObj = {
         errKind: `Storing FAQS to LS`,
         errName: err.name,
         errMsg: err.message
      }
      pop_card.innerHTML = `
            <section class="err-section">
                  <div class="head">
                     <span>${errObj.errKind}</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>${errObj.errName}</span>
                     <span>${errObj.errMsg}</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Close</button>
                  </div>
               </section>
         `
      pop_cards_sec.style.display = 'flex'
      loading_screen.style.display = ''
      console.log(`Oops An Erro Storing FAQS to LS: `,errObj)
   }

}

function storeFaqssToLS(faqs) {
   if (allFaqs.length !== faqs.length) {
      allFaqs = faqs
   }
   localStorage.setItem('faqs',JSON.stringify(allFaqs))
}


// USER ACCOUNT MANAGEMENT FUNCTIONALITY

function dispalyAccountsData() {
   client_user_name_txt.value =  `${usersDataArray.fname} ${usersDataArray.lname}`
   client_user_res_txt.value =  `${usersDataArray.residence}`
   client_user_tel_txt.value =  `${usersDataArray.tel_no}`

   let sub_data = `
      <div class="first">
                            <span>Subscription</span>
                            <span>${assetsDataArray.subscription.flag}</span>
                        </div>
                        <div class="second Subscription_data">
                            <div class="card card-1">
                                <span>${assetsDataArray.subscription.remaining_days}</span>
                                <span>Days Remaining</span>
                            </div>
                            <div class="card card-2">
                                <span>${assetsDataArray.subscription.wallet}</span>
                                <span>Account balance</span>
                            </div>
                            <div class="card card-3">
                                <span>5%</span>
                                <span>Discount</span>
                            </div>
                        </div>
   `
   subscription_analytics.innerHTML = sub_data
}
function submitUserProfileUpdateBtn(e) {
    submitUserProfileUpdateFunc()
}
async function submitUserProfileUpdateFunc() {
   let cid = assetsDataArray.client_id
   let clientName = client_user_name_txt.value
   let clientResindece = client_user_res_txt.value
   let clientTelNumber = client_user_tel_txt.value

   let updateObj = {
       fname: clientName,
       residence: clientResindece,
       tel_no: clientTelNumber
   }
   try {
      loading_screen.style.display = 'flex'
      const res = await fetch(`${url}/updateonedatabycid/data_db/users/${cid}`, {
         method: 'PATCH',
         headers: {
            'Content-Type': 'Application/json'
         },
         body: JSON.stringify(updateObj)
      })
      const data = await res.json();
      console.log(data)
     getClientData(cid)
      loading_screen.style.display = ''
   } catch (err) {
      let errObj = {
         errKind: `Editing User Profile`,
         errName: err.name,
         errMsg: err.message
      }
      pop_card.innerHTML = `
            <section class="err-section">
                  <div class="head">
                     <span>${errObj.errKind}</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>${errObj.errName}</span>
                     <span>${errObj.errMsg}</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Close</button>
                  </div>
               </section>
         `
      pop_cards_sec.style.display = 'flex'
      loading_screen.style.display = ''
      console.log(`Oops An Erro While LoggingIn: `,errObj)
   }
}

// DASHBOARD MANAGEMENT FUNCTIONALITY


function dashboard_btn_func() {
   screen_sections.forEach(section => {
      section.style.display = ''
      section.style.width = ''
   })
   // menue_section.style.display = 'block';
   menue_section.style.width = '';
   dashboard_section.style.display = 'block';
   section_indicator.innerHTML = `Dashboard`
   setTimeout(() => {
      dashboard_section.style.width = '100%';
   },1)
   displayDashboardData()
}
function displayDashboardData() {
   let allAssets = assetsDataArray.assets
   let asset_bar_elems = ''
   allAssets.forEach( (asset,i) => {
      asset_bar_elems += `
         <div class="card">
            <div class="section section_1">
               <span id="label">AssetID</span>
               <span id="content">${asset.assets_id[0]}</span>
            </div>
            <div class="section section_2">
               <span id="label">Rider</span>
               <span id="content">${asset.rider.rider_name}</span>
            </div>
            <div class="section section_1">
               <span id="label">Tel No.</span>
               <span id="content">${asset.rider.tel_no}</span>
            </div>
            <div class="section section_1">
               <span id="label">Company</span>
               <span id="content">${asset.distributor}</span>
            </div>
         </div>
      `
   })
   record_cards.innerHTML = asset_bar_elems
}


// CLIENTS ASSET ANALYTICS MANAGEMNT FUNCTIONALITY

let assetsIndexFlag = ''
let editMoneyFlag = 'new'

async function getClientDataForAnalytics(clientId) {
   try {
      loading_screen.style.display = 'flex'
      const users_res = await fetch(`${url}/getonedatacid/data_db/users/${clientId}`)
      const users_data = await users_res.json()

      const assets_res = await fetch(`${url}/getonedatacid/data_db/assets/${clientId}`)
      const assets_data = await assets_res.json()

      usersDataArray = await users_data
      assetsDataArray = await assets_data
      console.log(`\n----- ${clientId} Data Got succefully -----\n`)
      console.log(`\n----- Users Data -----\n`)
      console.log(usersDataArray)
      console.log(`\n----- Assets Data -----\n`)
      console.log(assetsDataArray)

      loading_screen.style.display = ''
      profile_pic.innerHTML = `<img src="${usersDataArray.profile_photo}">`
      account_user_name.textContent = `${usersDataArray.fname} ${usersDataArray.lname}`
      displayAnalyticsData()
   } catch (err) {
      let errObj = {
         errKind: `Logging in Error`,
         errName: err.name,
         errMsg: err.message
      }
      pop_card.innerHTML = `
            <section class="err-section">
                  <div class="head">
                     <span>${errObj.errKind}</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>${errObj.errName}</span>
                     <span>${errObj.errMsg}</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Close</button>
                  </div>
               </section>
         `
      pop_cards_sec.style.display = 'flex'
      loading_screen.style.display = ''
      console.log(`Oops An Erro While LoggingIn: `,errObj)
   }
}
function displayAnalyticsData() {
   let allAssets = assetsDataArray.assets
   let asset_bar_elems = ''
   allAssets.forEach( (asset,i) => {
      let n = asset.collections.length;

      let AmountExp = asset.collections[n-1].total_am_expected
      let AmountRecievd = asset.collections[n-1].am_recieved
      let BalanceDue = asset.collections[n-1].balance_due //- asset.collections[n-1].am_recieved
      let Wallet = asset.collections[n-1].wallet
      let IssueDate = asset.rider.issue_date
      let PaymentDate = asset.collections[n-1].payment_date

      asset_bar_elems += `
         <div class="card">
                            <div class="row first-row">
                                <div class="box box-1">
                                    <span>AssetID</span>
                                    <span>${asset.assets_id[0]}</span>
                                </div>
                                <div class="box box-2">
                                    <span>Rider</span>
                                    <span>${asset.rider.rider_name}</span>
                                </div>
                                <div class="box box-3">
                                    <button onclick="editCollectionBtn(${i})">Edit</button>
                                </div>
                            </div>
                            <div class="row second-row">
                                <div class="box box-1">
                                    <span>Expected</span>
                                    <span>${AmountExp}</span>
                                </div>
                                <div class="box box-2">
                                    <span>Recieved</span>
                                    <span>${AmountRecievd}</span>
                                </div>
                                <div class="box box-3">
                                    <button onclick="submitEditCollectionBtn(${i})">Submit</button>
                                </div>
                            </div>
                            <div class="row third-row">
                                <div class="box box-1">
                                    <span>Balance</span>
                                    <span>${BalanceDue}</span>
                                </div>
                                <div class="box box-2">
                                    <span>Wallet</span>
                                    <span>${Wallet}</span>
                                </div>
                                <div class="box box-3">
                                    
                                </div>
                            </div>
                            <div class="row fourth-row">
                                <div class="box box-1">
                                    <span>Issue Date</span>
                                    <span>${IssueDate}</span>
                                </div>
                                <div class="box box-2">
                                    <span>Payment Date</span>
                                    <span>${PaymentDate}</span>
                                </div>
                                <div class="box box-3">
                                </div>
                            </div>
                        </div>
      `
   })
   analytics_records.innerHTML = asset_bar_elems
}
function editCollectionBtn(index) {
   assetsIndexFlag = index
   let n = assetsDataArray.assets[index].collections.length - 1
   if (editMoneyFlag == 'new') {
      todays_amount_expected_txt.value = 0//assetsDataArray.assets[index].collections[n].todays_am_expected
      amount_recieved_txt.value = 0//assetsDataArray.assets[index].collections[n].am_recieved
      payment_date_txt.value = assetsDataArray.assets[index].collections[n].payment_date
   } else {
      todays_amount_expected_txt.value = assetsDataArray.assets[index].collections[n].todays_am_expected
      amount_recieved_txt.value = assetsDataArray.assets[index].collections[n].am_recieved
      payment_date_txt.value = assetsDataArray.assets[index].collections[n].payment_date
      
   }
   editMoneyFlag = 'old'
   data_input_pops.style.display = 'flex'
}
function submitEditCollectionBtn() {
   alert("Submiting...")
}
function cancleEditCollectionBtn() {
   todays_amount_expected_txt.value = ''
   amount_recieved_txt.value = ''
   payment_date_txt.value = ''
   data_input_pops.style.display = ''
}
async function saveEditCollectionBtn() {
   let n = assetsDataArray.assets[assetsIndexFlag].collections.length - 1
   let actualAsset = assetsDataArray.assets[assetsIndexFlag]

   let payementDate = payment_date_txt.value.trim()
   let amountRecieved = Number(amount_recieved_txt.value.trim()) + Number(actualAsset.collections[n].wallet);
   let todaysAmountExpexted = Number(todays_amount_expected_txt.value.trim())
   let expectedAmount = Number(actualAsset.collections[n].total_am_expected) + Number(todaysAmountExpexted) 
   let balanceDue = Number(expectedAmount) - Number(amountRecieved)
   let wallet = 0
   
   if (editMoneyFlag == 'old') { //&& (todaysAmountExpexted > Number(actualAsset.collections[n].todays_am_expected))) {
      expectedAmount = Number(actualAsset.collections[n].total_am_expected) + (todaysAmountExpexted - Number(actualAsset.collections[n].todays_am_expected))
      balanceDue = Number(expectedAmount) - (Number(actualAsset.collections[n].am_recieved) + (amountRecieved - Number(actualAsset.collections[n].am_recieved)))
   }// } else if (editMoneyFlag == 'old' && (todaysAmountExpexted < Number(actualAsset.collections[n].todays_am_expected))) {
   //    expectedAmount = Number(actualAsset.collections[n].total_am_expected) + (todaysAmountExpexted - Number(actualAsset.collections[n].todays_am_expected))
   //    balanceDue = Number(expectedAmount) - (Number(actualAsset.collections[n].am_recieved) + (amountRecieved - Number(actualAsset.collections[n].am_recieved)))
      
   // }
      
   if (Number(amountRecieved) > Number(expectedAmount)) {
      wallet = Number(amountRecieved) - Number(expectedAmount)
      balanceDue = 0;
   } else {
      wallet = 0
   }
   if (wallet > 0) {
      balanceDue = 0
   }
   
   let cid = assetsDataArray.client_id
   let newCollections = assetsDataArray.assets[assetsIndexFlag].collections

   let newCollectionObj = {
      todays_am_expected: Number(todaysAmountExpexted),
      total_am_expected: expectedAmount,
      am_recieved: (Number(amountRecieved) - Number(actualAsset.collections[n].wallet)),
      balance_due: balanceDue,
      wallet: wallet,
      payment_date: payementDate
   }

   assetsDataArray.assets[assetsIndexFlag].collections[n] = newCollectionObj
   
   try {
         loading_screen.style.display = 'flex'
      let updateObj = {
         assets: assetsDataArray.assets
      }
      console.log('\n----------| Now PATCH |-----------\n')
      const res = await fetch(`${url}/updateonedatabycid/data_db/assets/${cid}`, {
         method: 'PATCH',
         headers: {
            'Content-Type': 'Application/json'
         },
         body: JSON.stringify(updateObj)
      })
      const data = await res.json();
      console.log(data)
      getClientDataForAnalytics(cid)
      cancleEditCollectionBtn()
      loading_screen.style.display = ''
   } catch (err) {
      let errObj = {
         errKind: `Editing Collections`,
         errName: err.name,
         errMsg: err.message
      }
      pop_card.innerHTML = `
            <section class="err-section">
                  <div class="head">
                     <span>${errObj.errKind}</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>${errObj.errName}</span>
                     <span>${errObj.errMsg}</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Close</button>
                  </div>
               </section>
         `
      pop_cards_sec.style.display = 'flex'
      loading_screen.style.display = ''
      console.log(`Oops An Erro While LoggingIn: `,errObj)
   }
}
function generateNewAssetDataEntryBtn(e) {
   // e.style.background = "navy"
   // e.style.color = "whitesmoke"
   editMoneyFlag = 'new'
   filter_date.value = ''
   recordsFor.innerHTML = 'Today'
   buttonClickColors(e)
   generateNewAssetDataEntryFunc()
}
async function generateNewAssetDataEntryFunc() {
   let cid = assetsDataArray.client_id
   let assets = assetsDataArray.assets
   // let n = assets[assetsIndexFlag].collections.length - 1
   console.log("Total Assets = ",assets.length)
   console.log("\n--------- Assets Collections Before ==========\n")
   console.log(assets)
   assets.forEach((asset,i) => {
      let newCollectionObj = {
         todays_am_expected: 0,
         total_am_expected: 0,//assets[assetsIndexFlag].collections[n].total_am_expected,
         am_recieved: 0,
         balance_due:0, //assets[assetsIndexFlag].collections[n].balance_due,
         wallet: 0,//assets[assetsIndexFlag].collections[n].balance_due,
         payment_date: ''
      }
      asset.collections.forEach((collection,i) => {
         newCollectionObj.total_am_expected = asset.collections[i].balance_due
         // newCollectionObj.balance_due = asset.collections[i].balance_due,
         newCollectionObj.wallet = asset.collections[i].wallet
      })
      asset.collections.push(newCollectionObj)
   })
   console.log("\n--------- Assets Collections Before ==========\n")
   console.log("Total Assets = ",assets.length)
   console.log(assets)
   try {
      loading_screen.style.display = 'flex'
      let updateObj = {
         assets,
      }
      const res1 = await fetch(`${url}/updateonedatabycid/data_db/assets/${cid}`,{
         method: 'PATCH',
         headers: {
            'Content-Type': 'Application/json'
         },
         body: JSON.stringify(updateObj) 
      })
      const data1 = await res1.json();
      console.log("\n =============== After UPDATING =========\n")
      console.log(data1)
      getClientDataForAnalytics(cid)
      loading_screen.style.display = ''
   } catch (err) {

      
      let errObj = {
         errKind: `Error Adding new Collections`,
         errName: err.name,
         errMsg: err.message
      }

      if (err.message == 'Failed to fetch') {
         pop_card.innerHTML = `
            <section class="err-section">
                  <div class="head">
                     <span>${errObj.errKind}</span>
                     <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                  </div>
                  <div class="main">
                     <span>${errObj.errName}</span>
                     <br>
                     <span>Server is Down</span>
                  </div>
                  <div class="footer">
                     <button onclick="closePop()">Close</button>
                  </div>
               </section>
         `
      } else {
         pop_card.innerHTML = `
               <section class="err-section">
                     <div class="head">
                        <span>${errObj.errKind}</span>
                        <img onclick="closePop()" src="assets/icons/close-icon.png" alt="">
                     </div>
                     <div class="main">
                        <span>${errObj.errName}</span>
                        <span>${errObj.errMsg}</span>
                     </div>
                     <div class="footer">
                        <button onclick="closePop()">Close</button>
                     </div>
                  </section>
            `
      }

      pop_cards_sec.style.display = 'flex'
      loading_screen.style.display = ''
      console.log(`Oops An Erro While LoggingIn: `,errObj)
   }
}
filter_date.addEventListener('input', () => {
   getCollectionOnThisDateFunc(filter_date.value)
   recordsFor.innerHTML = filter_date.value
})
async function getCollectionOnThisDateFunc(date) {
   try {
       let allAssets = assetsDataArray.assets
   let asset_bar_elems = ''
   
   asset_bar_elems = ''
   allAssets.forEach( (asset,i) => {
      n = asset.collections.length;

      let AmountExp //= asset.collections[n-1].total_am_expected
      let AmountRecievd //= asset.collections[n-1].am_recieved
      let BalanceDue //= asset.collections[n-1].balance_due 
      let Wallet //= asset.collections[n-1].wallet
      let IssueDate = asset.rider.issue_date
      let PaymentDate //= asset.collections[n-1].payment_date
      
      asset.collections.forEach((collection) => {
         if (collection.payment_date == date) {
            AmountExp = collection.total_am_expected
            AmountRecievd = collection.am_recieved
            BalanceDue = collection.balance_due
            Wallet = collection.wallet
            PaymentDate = collection.payment_date
            console.log("Collectio::: ",collection)
         } else {
            console.log("Noooooooooooooo")
         }
      })
      asset_bar_elems += `
         <div class="card">
                            <div class="row first-row">
                                <div class="box box-1">
                                    <span>AssetID</span>
                                    <span>${asset.assets_id[0]}</span>
                                </div>
                                <div class="box box-2">
                                    <span>Rider</span>
                                    <span>${asset.rider.rider_name}</span>
                                </div>
                                <div class="box box-3">
                                    <button onclick="editCollectionBtn(${i})">Edit</button>
                                </div>
                            </div>
                            <div class="row second-row">
                                <div class="box box-1">
                                    <span>Expected</span>
                                    <span>${AmountExp}</span>
                                </div>
                                <div class="box box-2">
                                    <span>Recieved</span>
                                    <span>${AmountRecievd}</span>
                                </div>
                                <div class="box box-3">
                                    <button onclick="submitEditCollectionBtn(${i})">Submit</button>
                                </div>
                            </div>
                            <div class="row third-row">
                                <div class="box box-1">
                                    <span>Balance</span>
                                    <span>${BalanceDue}</span>
                                </div>
                                <div class="box box-2">
                                    <span>Wallet</span>
                                    <span>${Wallet}</span>
                                </div>
                                <div class="box box-3">
                                    
                                </div>
                            </div>
                            <div class="row fourth-row">
                                <div class="box box-1">
                                    <span>Issue Date</span>
                                    <span>${IssueDate}</span>
                                </div>
                                <div class="box box-2">
                                    <span>Payment Date</span>
                                    <span>${PaymentDate}</span>
                                </div>
                                <div class="box box-3">
                                </div>
                            </div>
                        </div>
      `


      
   })
   analytics_records.innerHTML = asset_bar_elems
   } catch (err) {
      console.log(`Oops COllectionFOdate: ${err.name} == ${err.message}`)
   }
}


// CLOSE POP-UPS
function closePop() {
   pop_cards_sec.style.display = ''
}

// BUTTONS
function buttonClickColors(element,color1='blue',color2='whitesmoke') {
   element.style.background = color1
   element.style.color = color2
   setTimeout(() => {
      element.style.background = '';
      element.style.color = '';
   },50)
}

let header = document.querySelector('header')
let main = document.querySelector('main')

function loadApp() {
   main.style.display = 'none' 
   header.style.opacity = '1'
   header.style.display = 'block'
   setTimeout(() => {
      header.style.opacity = '0'
   },1800)
   setTimeout(() => {
      main.style.opacity = '1'
      main.style.display = 'block' 
      header.style.display = 'none'
   },2200)
}
window.addEventListener('load', (event) => {
   loadApp()
   console.log("ONLINE STATUS",window.navigator.onLine)
})