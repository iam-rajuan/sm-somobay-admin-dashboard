import { OrganizationProfile, BranchInfo, SomityCenter } from '@/types';

export const ORGANIZATION_PROFILE: OrganizationProfile = {
  nameBn: 'এস, এম ক্ষুদ্র সঞ্চয় ও ঋণদান সমবায় সমিতি লিঃ',
  nameEn: 'S.M. Khudra Sanchay O Rindan Samabay Samity Limited',
  shortName: 'এস, এম সমবায় সমিতি',
  headOffice: 'এলেঙ্গা, কালিহাতী, টাঙ্গাইল, বাংলাদেশ',
  regGovt: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার অনুমোদিত সমবায় অধিদপ্তর',
  regNumber: 'ট-ক ২৮৪০/২১',
  passbookTitle: 'সঞ্চয় ও ঋণের পাশ বই',
};

export const BRANCHES: BranchInfo[] = [
  {
    id: 'MB',
    code: 'MB',
    name: 'Main Branch (Elenga)',
    nameBn: 'প্রধান কার্যালয় (এলেঙ্গা, কালিহাতী, টাঙ্গাইল)',
    address: 'মেইন রোড, এলেঙ্গা বাসস্ট্যান্ড, কালিহাতী, টাঙ্গাইল',
    manager: 'মোঃ শফিকুল ইসলাম',
    phone: '০১৭২২-১০০১০০',
  },
  {
    id: 'KB',
    code: 'KB',
    name: 'Kalihati Bazar Branch',
    nameBn: 'কালিহাতী বাজার শাখা',
    address: 'কালিহাতী বাজার রোড, কালিহাতী',
    manager: 'মোঃ রফিকুল ইসলাম',
    phone: '০১৮১৯-২০০২০০',
  },
  {
    id: 'GH',
    code: 'GH',
    name: 'Ghatail Branch',
    nameBn: 'ঘাটাইল শাখা',
    address: 'ঘাটাইল বাসস্ট্যান্ড, টাঙ্গাইল',
    manager: 'আবু তাহের',
    phone: '০১৯১১-৩০০৩০০',
  },
  {
    id: 'TS',
    code: 'TS',
    name: 'Tangail Sadar Branch',
    nameBn: 'টাঙ্গাইল সদর শাখা',
    address: 'ভিক্টোরিয়া রোড, টাঙ্গাইল সদর',
    manager: 'কবির হোসেন',
    phone: '০১৬১১-৪০০৪০০',
  },
];

export const SOMITY_LIST = [
  'এলেঙ্গা ১ নং কেন্দ্র (রবিবার)',
  'এলেঙ্গা ২ নং কেন্দ্র (সোমবার)',
  'এলেঙ্গা বাজার ব্যবসায়ী সমিতি (দৈনিক)',
  'পৌজান মহিলা সমিতি (মঙ্গলবার)',
  'নারান্দিয়া কৃষক সমবায় (বুধবার)',
  'কালিহাতী বাজার সমিতি (বৃহস্পতিবার)',
  'বল্লা তাঁত সমবায় কেন্দ্র (শনিবার)',
  'ঘাটাইল উত্তর সমবায় কেন্দ্র',
  'এলেঙ্গা দক্ষিণপাড়া সমবায় কেন্দ্র',
  'মসিন্দা সমবায় কেন্দ্র',
  'পাইকড়া সমবায় কেন্দ্র',
  'সহদেবপুর সমবায় কেন্দ্র',
  'নাগবাড়ী সমবায় কেন্দ্র',
  'বীরবাসিন্দা সমবায় কেন্দ্র',
];

export const SOMITY_CENTERS: SomityCenter[] = [
  { id: 'SC-01', centerNo: '০১', name: 'এলেঙ্গা ১ নং কেন্দ্র (রবিবার)', meetingDay: 'Sunday', fieldOfficer: 'মোঃ জসিম উদ্দিন', branch: 'MB', totalMembers: 32 },
  { id: 'SC-02', centerNo: '০২', name: 'এলেঙ্গা ২ নং কেন্দ্র (সোমবার)', meetingDay: 'Monday', fieldOfficer: 'মোঃ জসিম উদ্দিন', branch: 'MB', totalMembers: 28 },
  { id: 'SC-03', centerNo: '০৩', name: 'এলেঙ্গা বাজার ব্যবসায়ী সমিতি (দৈনিক)', meetingDay: 'Daily', fieldOfficer: 'কামাল হোসেন', branch: 'MB', totalMembers: 45 },
  { id: 'SC-04', centerNo: '০৪', name: 'পৌজান মহিলা সমিতি (মঙ্গলবার)', meetingDay: 'Tuesday', fieldOfficer: 'নাসরিন আক্তার', branch: 'MB', totalMembers: 36 },
  { id: 'SC-05', centerNo: '০৫', name: 'নারান্দিয়া কৃষক সমবায় (বুধবার)', meetingDay: 'Wednesday', fieldOfficer: 'কামাল হোসেন', branch: 'MB', totalMembers: 24 },
  { id: 'SC-06', centerNo: '০৬', name: 'কালিহাতী বাজার সমিতি (বৃহস্পতিবার)', meetingDay: 'Thursday', fieldOfficer: 'আব্দুল করিম', branch: 'KB', totalMembers: 40 },
  { id: 'SC-07', centerNo: '০৭', name: 'বল্লা তাঁত সমবায় কেন্দ্র (শনিবার)', meetingDay: 'Saturday', fieldOfficer: 'আব্দুল করিম', branch: 'KB', totalMembers: 38 },
];

export const CUSTOMER_TYPES = ['Daily', 'Weekly', 'Half Monthly', 'Monthly', 'Half Yearly', 'Yearly'] as const;

export const LOAN_SCHEMES = ['Daily', 'Weekly', 'Half Month', 'Monthly'] as const;

export const LOAN_CATEGORIES = [
  'General Micro Business (ক্ষুদ্র ব্যবসা ঋণ)',
  'Agriculture & Poultry (কৃষি ও ডেইরি ঋণ)',
  'SME Working Capital (এসএমই চলতি মূলধন ঋণ)',
  'Handloom & Weaver Support (বল্লা তাঁত শিল্প ঋণ)',
  'Emergency & Special Loan (জরুরি বিশেষ ঋণ)',
  'Cash Credit Loan (সিসি হাইপোথিকেশন ঋণ)',
];

export const DPS_SCHEMES = [
  'Monthly Standard 10% (সাধারণ মাসিক ডিপিএস)',
  'Weekly Micro DPS (সাপ্তাহিক ক্ষুদ্র সঞ্চয় ডিপিএস)',
  'Daily Millionaire Scheme (দৈনিক কোটিপতি সঞ্চয়)',
  'Education & Child DPS (শিক্ষা ও ভবিষ্যৎ ডিপিএস)',
];

export const FDR_SCHEMES = [
  '1 Year Fixed Profit 11% (১ বছর মেয়াদী এফডিআর)',
  '2 Years Double Scheme (২ বছরে দ্বিগুণ বৃদ্ধি স্কিম)',
  'Monthly Profit Earner (মাসিক মুনাফাভিত্তিক প্রগতি স্কিম)',
];

export const VOUCHER_CATEGORIES = [
  'Electricity & Utility Bill',
  'Office Rent & Maintenance',
  'Stationery & Printing Passbooks',
  'Staff Conveyance & Travel',
  'Software & IT Hosting Support',
  'Member Admission & Passbook Fee',
  'Loan Processing Service Charge',
  'Bank Profit & Interest Credit',
  'Miscellaneous Income',
];

