// Check each number with the service before submitting. Extra regional entries
// are transcribed from the AASRA directory and must be confirmed with providers.
const AASRA_DIRECTORY = "https://www.aasra.info/helpline.html";
const SERVICES = [
 ["Tele-MANAS","Helpline","All India","Free government mental health helpline, many languages","Free","14416"],
 ["AASRA","Helpline","All India","Confidential emotional support. English and Hindi. 24x7.","Free","022-27546669","https://www.aasra.info/"],
 ["iCALL (TISS)","Helpline","All India","Psychosocial counselling. Check the current schedule before calling.","Free","9152987821","https://icallhelpline.org/"],
 ["NIMHANS Psychosocial Helpline","Helpline","Bengaluru","Mental health support run by NIMHANS","Free","080-46110007"],
 ["SAHAI","Helpline","Bengaluru","Emotional support. Mon-Sat, 10am-8pm","Call to confirm","080-25497777"],
 ["Parivarthan Counselling Helpline","NGO","Bengaluru","Mon-Fri, 1pm-10pm. Kannada, Hindi, English and more","Free","7676602602"],
 ["SAHAI alternate line","Helpline","Bengaluru","Published listing reports Mon-Sat, 10am-8pm. Confirm hours and language.","Call to confirm","9886444075",AASRA_DIRECTORY],
 ["Sa-Mudra Yuva Helpline","Helpline","Bengaluru","Published directory reports 24x7 service. Confirm current availability and languages.","Call to confirm","9880396331",AASRA_DIRECTORY],
 ["Arpita Suicide Prevention Helpline","Helpline","Bengaluru","Mon-Fri, limited hours","Call to confirm","080-23655557"],
 ["Mitram Foundation","NGO","Bengaluru","Emotional support. Mon-Sat, 10am-2pm","Call to confirm","080-25722573"],
 ["Vandrevala Foundation","NGO","All India","24x7 counselling","Call to confirm","9999666555"],
 ["iCall","Helpline","All India","Counselling. Mon-Sat","Free","022-25521111"],
 ["Sneha India Foundation","Helpline","Tamil Nadu","Published directory reports 24-hour service. Confirm current hours and language.","Call to confirm","044-24640050",AASRA_DIRECTORY],
 ["Jeevan Suicide Prevention Hotline","Helpline","Tamil Nadu","Published directory reports 24x7 service. Confirm current availability and language.","Call to confirm","044-26564444",AASRA_DIRECTORY],
 ["Roshni Trust","Helpline","Telangana","Published directory reports Mon-Sat, 11am-9pm. Confirm current hours and language.","Call to confirm","040-66202000",AASRA_DIRECTORY],
 ["One Life","Helpline","Telangana","Published directory reports 24x7 service. Confirm current availability and language.","Call to confirm","7893078930",AASRA_DIRECTORY],
 ["DISHA","Helpline","Kerala","Published directory reports 24x7 health and support service. Confirm mental-health service and language.","Call to confirm","1056",AASRA_DIRECTORY],
 ["Maithri Kochi","Helpline","Kerala","Published directory reports daily, 10am-7pm. Confirm current hours and language.","Call to confirm","0484-2540530",AASRA_DIRECTORY],
 ["Jeevan Aastha Helpline","Helpline","Gujarat","Published directory reports 24x7 service. Confirm current availability and language.","Call to confirm","18002333330",AASRA_DIRECTORY],
 ["Connecting NGO","Helpline","Maharashtra","Published directory reports daily, 12pm-8pm. Confirm current hours and language.","Call to confirm","18008434353",AASRA_DIRECTORY],
 ["Lifeline Foundation","Helpline","West Bengal","Published directory reports daily, 10am-6pm. Confirm current hours and language.","Call to confirm","033-24637401",AASRA_DIRECTORY],
 ["Sumaitri","Helpline","Delhi","Published directory reports weekday and weekend hours. Confirm current schedule and language.","Call to confirm","011-23389090",AASRA_DIRECTORY],
 ["Spandan","Helpline","Madhya Pradesh","Published directory reports 24x7 service. Confirm current availability and language.","Call to confirm","9630899002",AASRA_DIRECTORY],
 ["Hope Helpline for Students","Helpline","Rajasthan","Published directory reports 24x7 student support. Confirm current availability and language.","Call to confirm","0744-2333666",AASRA_DIRECTORY],
 ["General Hospital, Yelahanka","Clinic","Yelahanka","Government hospital, Railway Station Road, 560064. Ask for mental health services","Ask at hospital",""],
 ["Maarga Mind Care","Clinic","Yelahanka","Private clinic, 23/B Sector A, Yelahanka New Town","Paid, call to ask","7026275757"],
 ["Childline","Helpline","All India","Help for children in distress","Free","1098"],
 ["Emergency Response","Emergency","All India","Police, fire and ambulance","Free","112"]
];
