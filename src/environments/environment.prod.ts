export const environment = {
  production: true,
  envTag: 'PROD',
  // === PROD endpoints only ===
  nodejsGateway: 'https://eservices.moi.gov.kw:45359/mobile/moi',
  nodejsGateway2: 'https://app.moi.gov.kw/rased/newMoi',
  verifyDocumentURL: 'https://eservices.moi.gov.kw:45435/digitalDocs/verify/',
  integrationMWBaseURL: 'https://eservices.moi.gov.kw:45360/mobile/moi',
  mobileBaseURL: 'https://eservices.moi.gov.kw:45359',
  webBaseURL: 'https://app.moi.gov.kw',
  mobileIdAuthBaseUrl: 'https://eservices.moi.gov.kw:8091/Paci',

  Prefix: 'ZCS',
  RasedVersion: 3.91,
  //===========================================================================================

  mailToAddress: 'rased@moi.gov.kw',
  passwordKey: 'moiPassword',
  token: '/token',
  checkVersion: '/checkVersion',
  sendEmailApi: '/mobile/sendEmail',

  disabledURL: '/disabled/getDisabledInfo',
  disable_CarPlateStatus: '/disabled/checkCarPlateStatus',
  getViolationtypeList: '/mobile/moi/getViolationsTypeList',
  userAuth: '/SU001/Su001GetUserAuth',
  personId: '/RSAA/RsaaSrchPersonsByIdNumbers',
  personPassportDetails: '/RSAB/RsabSrchPersByAlienPasport',
  personIndicator: '/RSAC/RsacListPersonIndicators',
  personDetail: '/RSAD/RsadListPersonIndDetails',
  kuwaitiVehicleList: '/RSAE/RsaeListKuwaitiVehicles',
  foreignVehicleList: '/RSAF/RsafListForeignVehicles',
  vehicleDetailsByVin: '/RSAG/RsagGetVehicleDetailsByVin',
  vehicleDetails: '/RSAJ/RsajGetKuwaitVehicleDetails',
  vehicleListIndicator: '/RSAH/RsahListVehicleIndicators',
  vehicleListIndicatorDetails: '/RSAI/RsaiListVehicleIndDetails',
  user: '/RSAK/RsakGetMoiUserDetails',
  login: '/login',
  user_systemFunctions: '/SC001/ScmaUserSystemfunctions',
  photo: '/PE013/Pe013GetLatestPassportImage',
  Person_photo: '/FP011/DisplayPersonPhoto',
  violationTypesList: '/VT001/RasedListViolationTypes',
  patrolOfficer_tkt: '/VT003/RasedGetTktForPatrolOfficer',
  RasedSuspendDrivingLicense: '/TR001/RasedSuspendDrivingLicense',
  captureViolation: '/VT004/RasedCaptureViolations',
  captureViolationImage: '/VT002/RasedCaptureViolationImage',
  inquireViolationImages: '/VT037/RasedInquireViolationImage',
  changePassword: '/changePassword',
  searchByName: '/GQBC/GqbcSearchByName',
  nationalitiesList: '/GQAY/GqayListNationalitySvr',
  personDetailsDisplay: '/RE004/PersonDetailsDisplay',
  violationsStat: '/VT050/RasedListViolsInDateRange',
  violationDetails: '/VT051/RasedGetTicketDetails',
  ListViolationsByPlateNum: '/VT053/ListViolationsByPlateNumber',

  marineCraftListByCivilId: '/MC001/ListMcLicDetailsByCivilId',
  marineCraftDetails: '/MC010/DisplayCraftDetails',
  marineCraftList: '/MC011/ListMarineByCraftNumber',
  marineCraftList_byAisNumber: '/MC012/ListMarineByAisNumber',
  marineDrivingLicense: '/MC015/DisplayMarineDrivingLicense',

  listViolationforIndividual: '/VT033/ListViolationsForIndividual',
  listViolationsForCompany: '/VT034/ListViolationsForCompany',
  listViolationsForPublicOrg: '/VT052/ListViolationsForPublicOrg',
  PoliceStationList: '/IR008/ListPoliceStation',

  automatedScanner: '',
  clearAll: '/clear-all-cookies',
  system_name: 'RASEDAPP',
  registerToken: '/RegisterToken',
  updateDevice: '/UpdateDevice',
  userNotification: '/rasedNotificationList',
  clearBadge: '/clearBadge',
  personVisaDetails: '/VA024/InquireVisaDetailsForPrintin',

  initiatePaci: 'InitiatePaci',
  checkAuthenticated: 'CheckAutonticated',
  firebaseConfig: {
    apiKey: 'AIzaSyDGds548jX1L_wA1NuxKyTKmfRkyN-_MDU',
    authDomain: 'rased2024-ce9a0.firebaseapp.com',
    projectId: 'rased2024-ce9a0',
    storageBucket: 'rased2024-ce9a0.appspot.com',
    messagingSenderId: '213850345427',
    appId: '1:213850345427:web:1cd024d18d4da8e3556926',
    measurementId: 'G-6PPVH47VG1',
  },

  auth: {
    // used by loginWeb() & loginMobile()
    rasedUser: 'rs_api_key',
    rasedPass:
      '2hVOe00g3BFNeNMlBCservzUDeZvRPXtkkevfRUMD97bZye4OV7qQKyvDDAVUCdBe4w2fPOVnCCkkbBLDmWH3MbHGcIHxBLZcEU72KFvy0OgR5I46S5CKrOmYXYzgpHG',

    // used by callverifiyDocument()
    verifyDocUser: 'moiUser_prod',
    verifyDocPass: 'MoiUserProdP@ssw0rd',

    // used by callRegisterNotification() & getNotifications()
    integrationUser: 'moiprod',
    integrationPass: 'A2&kLpZ#7YX@94Q',
  },
};
