'use strict';
/* SafeStep — clean rewrite */

/* ─── TRANSLATIONS ─── */
const TR={
el:{logout:'Αποσύνδεση',welcome:'Καλώς ήρθατε,',progress:'Πρόοδος',
  total_progress:'Συνολική Πρόοδος',completed_badge:'ΟΛΟΚΛΗΡΩΜΕΝΟ ✓',active:'ΕΝΕΡΓΟ',
  mandatory_badge:'ΥΠΟΧΡΕΩΤΙΚΟ',optional_badge:'ΠΡΟΑΙΡΕΤΙΚΟ',start:'ΕΝΑΡΞΗ →',retry_btn:'ΕΠΑΝΑΛΗΨΗ →',
  mins:'λεπτά',back:'Επιστροφή',study_material:'Εκπαιδευτικό Υλικό',
  simulation:'Διαδραστική Προσομοίωση',quiz_title:'Αξιολόγηση Γνώσεων',
  question:'Ερώτηση',wrong_answer:'Λάθος Απάντηση!',next_question:'ΕΠΟΜΕΝΗ ΕΡΩΤΗΣΗ →',
  failed:'Δεν Πέρασατε',failed_sub:'Χρειάζεστε ≥80% για πιστοποίηση.',
  your_score:'Βαθμολογία:',congrats:'Συγχαρητήρια!',pass_sub:'Ολοκληρώσατε επιτυχώς.',
  cert_title:'Πιστοποιητικό Εκπαίδευσης',cert_certifies:'Το παρόν βεβαιώνει ότι ο/η',
  cert_completed:'ολοκλήρωσε επιτυχώς',score:'Βαθμολογία',date_issued:'Ημερομηνία',
  emp_id:'ID Εργαζομένου',back_dash:'← DASHBOARD',retry:'🔄 ΕΠΑΝΑΛΗΨΗ',
  sim_done:'Άριστα! Ολοκληρώθηκε!',sim_done_sub:'Είστε έτοιμοι για το Quiz!',
  start_quiz:'ΕΝΑΡΞΗ QUIZ →',continue_sim:'ΣΥΝΕΧΕΙΑ ΣΤΗΝ ΠΡΟΣΟΜΟΙΩΣΗ →',
  cta_sim:'Διαβάσατε το υλικό; Συνεχίστε στην <strong>Προσομοίωση</strong>.',
  correct_action:'Ποια είναι η σωστή ενέργεια;',
  job_eyebrow:'// ΒΗΜΑ 01 — ΔΗΛΩΣΕ ΡΟΛΟ',job_h1_a:'ΔΙΑΛΕΞΕ',job_h1_b:'ΔΟΥΛΕΙΑ.',
  job_lede:'Επίλεξε τον ρόλο σου. Θα δεις τα υποχρεωτικά modules για αυτόν τον ρόλο.',
  job_have_account:'ΕΧΕΙΣ ΗΔΗ ΛΟΓΑΡΙΑΣΜΟ;',job_login_link:'→ ΣΥΝΔΕΣΗ',
  modules_count:'MODULES',back_to_jobs:'← Αλλαγή Ρόλου',
  reg_role_locked:'// ΕΠΙΛΕΓΜΕΝΟΣ ΡΟΛΟΣ',
  mandatory_section:'// ΥΠΟΧΡΕΩΤΙΚΑ ΓΙΑ ΤΟΝ ΡΟΛΟ ΣΟΥ',
  optional_section:'// ΠΡΟΑΙΡΕΤΙΚΑ MODULES',
  dash_sub:'Ολοκληρώστε τα υποχρεωτικά modules ασφαλείας για τον ρόλο σας.',
  login_tab:'ΕΙΣΟΔΟΣ',register_tab:'ΕΓΓΡΑΦΗ',
  email_label:'Email',password_label:'Κωδικός',fullname_label:'Ονοματεπώνυμο',
  empid_label:'ID Εργαζομένου',dept_label:'Τμήμα',secure:'Ασφαλής Σύνδεση',
  login_btn:'ΕΙΣΟΔΟΣ ΣΤΟ ΣΥΣΤΗΜΑ',register_btn:'ΔΗΜΙΟΥΡΓΙΑ ΛΟΓΑΡΙΑΣΜΟΥ',
  no_account:'Δεν έχετε λογαριασμό;',register_here:'Εγγραφείτε εδώ',
  have_account:'Έχετε ήδη λογαριασμό;',login_here:'Συνδεθείτε εδώ',
  tagline:'Πλατφόρμα Εκπαίδευσης Βιομηχανικής Ασφαλείας',
  err_fill:'Συμπληρώστε email και κωδικό.',err_name3:'Όνομα: τουλάχιστον 3 χαρακτήρες.',
  err_name_num:'Το όνομα δεν είναι μόνο αριθμοί.',err_email:'Email υποχρεωτικό.',
  err_pass8:'Κωδικός: τουλάχιστον 8 χαρακτήρες.',
  auto_login:'Λογαριασμός δημιουργήθηκε! Συνδέεστε…',loading:'Παρακαλώ περιμένετε…',
  my_profile:'Το Προφίλ Μου',change_password:'ΑΛΛΑΓΗ ΚΩΔΙΚΟΥ',
  current_pass:'Τρέχων Κωδικός',new_pass:'Νέος Κωδικός',
  update_password:'ΕΝΗΜΕΡΩΣΗ ΚΩΔΙΚΟΥ →',my_certs:'ΤΑ ΠΙΣΤΟΠΟΙΗΤΙΚΑ ΜΟΥ',
  no_certs:'Δεν έχετε ακόμα πιστοποιητικά.',pass_changed:'Ο κωδικός άλλαξε!',
  cert_valid:'ΕΓΚΥΡΟ',cert_expires_soon:'ΛΗΓΕΙ ΣΚΟΤΑ',cert_expired:'ΕΛΗΞΕ',
  generating_pdf:'Δημιουργία PDF...'},
en:{logout:'Logout',welcome:'Welcome,',progress:'Progress',
  total_progress:'Overall Progress',completed_badge:'COMPLETED ✓',active:'ACTIVE',
  mandatory_badge:'MANDATORY',optional_badge:'OPTIONAL',start:'START →',retry_btn:'RETRY →',
  mins:'min',back:'Back',study_material:'Study Material',
  simulation:'Interactive Simulation',quiz_title:'Knowledge Assessment',
  question:'Question',wrong_answer:'Wrong Answer!',next_question:'NEXT QUESTION →',
  failed:'Not Passed',failed_sub:'You need ≥80% to get certified.',
  your_score:'Your score:',congrats:'Congratulations!',pass_sub:'You successfully completed.',
  cert_title:'Training Certificate',cert_certifies:'This certifies that',
  cert_completed:'successfully completed',score:'Score',date_issued:'Date Issued',
  emp_id:'Employee ID',back_dash:'← DASHBOARD',retry:'🔄 RETRY',
  sim_done:'Excellent! Simulation Complete!',sim_done_sub:"You're ready for the Quiz!",
  start_quiz:'START QUIZ →',continue_sim:'CONTINUE TO SIMULATION →',
  cta_sim:'Finished reading? Continue to the <strong>Interactive Simulation</strong>.',
  correct_action:'What is the correct action?',
  job_eyebrow:'// STEP 01 — SELECT ROLE',job_h1_a:'CHOOSE YOUR',job_h1_b:'JOB.',
  job_lede:'Select your role. You will see mandatory modules for that role.',
  job_have_account:'ALREADY HAVE AN ACCOUNT?',job_login_link:'→ LOG IN',
  modules_count:'MODULES',back_to_jobs:'← Change Role',
  reg_role_locked:'// SELECTED ROLE',
  mandatory_section:'// MANDATORY FOR YOUR ROLE',
  optional_section:'// OPTIONAL MODULES',
  dash_sub:'Complete mandatory safety modules for your role.',
  login_tab:'LOGIN',register_tab:'REGISTER',
  email_label:'Email',password_label:'Password',fullname_label:'Full Name',
  empid_label:'Employee ID',dept_label:'Department',secure:'Secure Connection',
  login_btn:'LOG IN TO SYSTEM',register_btn:'CREATE ACCOUNT',
  no_account:"Don't have an account?",register_here:'Register here',
  have_account:'Already have an account?',login_here:'Log in here',
  tagline:'Industrial Safety Training Platform',
  err_fill:'Please fill in email and password.',err_name3:'Name: at least 3 characters.',
  err_name_num:'Name cannot be only numbers.',err_email:'Email is required.',
  err_pass8:'Password: at least 8 characters.',
  auto_login:'Account created! Logging you in…',loading:'Please wait…',
  my_profile:'My Profile',change_password:'CHANGE PASSWORD',
  current_pass:'Current Password',new_pass:'New Password',
  update_password:'UPDATE PASSWORD →',my_certs:'MY CERTIFICATES',
  no_certs:'You have no certificates yet.',pass_changed:'Password changed!',
  cert_valid:'VALID',cert_expires_soon:'EXPIRING SOON',cert_expired:'EXPIRED',
  generating_pdf:'Generating PDF...'}
};

let currentLang = 'el';
try { const s=localStorage.getItem('safestep_lang'); if(s==='en'||s==='el') currentLang=s; } catch(e){}
let isDark = true;
try { isDark = localStorage.getItem('safestep_theme') !== 'light'; } catch(e){}

function t(k){ return (TR[currentLang]&&TR[currentLang][k]) || TR.el[k] || k; }
function applyLang(){
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    var k=el.dataset.i18n; if(k) el.innerHTML=t(k);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(function(el){
    var k=el.dataset.i18nPh; if(k) el.placeholder=t(k);
  });
  var b=$('lang-btn'); if(b) b.textContent=currentLang==='el'?'EN':'ΕΛ';
}
function toggleLang(){
  currentLang=currentLang==='el'?'en':'el';
  try{localStorage.setItem('safestep_lang',currentLang);}catch(e){}
  applyLang();
  if($('view-dashboard')&&$('view-dashboard').classList.contains('active')) showDashboard();
}

/* ─── JOBS ─── */
var JOBS=[
  {id:'machine',icon:'⚙️',dept:'Παραγωγή',required:[1,2,3],
    el:{name:'Χειριστής Μηχανημάτων',desc:'Χειρισμός βαριού βιομηχανικού εξοπλισμού'},
    en:{name:'Machine Operator',desc:'Operating heavy industrial equipment'}},
  {id:'maintenance',icon:'🔧',dept:'Συντήρηση',required:[2,3,4],
    el:{name:'Τεχνικός Συντήρησης',desc:'Συντήρηση και επισκευή εξοπλισμού'},
    en:{name:'Maintenance Technician',desc:'Equipment maintenance and repair'}},
  {id:'warehouse',icon:'📦',dept:'Αποθήκη',required:[1,2,5],
    el:{name:'Αποθηκάριος',desc:'Διαχείριση αποθήκης και logistics'},
    en:{name:'Warehouse Worker',desc:'Warehouse management and logistics'}},
  {id:'electrician',icon:'⚡',dept:'Συντήρηση',required:[2,3,4],
    el:{name:'Ηλεκτρολόγος',desc:'Εγκατάσταση και συντήρηση ηλεκτρικών'},
    en:{name:'Electrician',desc:'Electrical installation and maintenance'}},
  {id:'chemical',icon:'🧪',dept:'Παραγωγή',required:[2,5,6],
    el:{name:'Χημικός / Εργαστηριακός',desc:'Χειρισμός χημικών ουσιών'},
    en:{name:'Chemical / Lab Worker',desc:'Chemical handling and lab work'}},
  {id:'foreman',icon:'👷',dept:'Παραγωγή',required:[1,2,4,5],
    el:{name:'Εργοδηγός',desc:'Εποπτεία εργαζομένων και εργοταξίου'},
    en:{name:'Foreman / Supervisor',desc:'Worker and site supervision'}},
  {id:'safety',icon:'🛡️',dept:'Ασφάλεια',required:[1,2,3,4,5,6],
    el:{name:'Υπεύθυνος Ασφαλείας',desc:'Διαχείριση υγιεινής και ασφάλειας'},
    en:{name:'Safety Officer',desc:'Health and safety management'}},
  {id:'admin',icon:'💼',dept:'Διοίκηση',required:[1,5],
    el:{name:'Διοίκηση',desc:'Γραφειακή εργασία και διαχείριση'},
    en:{name:'Administration',desc:'Office work and management'}}
];

/* ─── MODULES ─── */
var M={
 1:{code:'MOD01',icon:'🔥',color:'#ff6b35',
  label:{el:'Module 01 — Πυρασφάλεια',en:'Module 01 — Fire Safety'},
  title:{el:'Πυρασφάλεια',en:'Fire Safety'},
  desc:{el:'Μέθοδος P.A.S.S., τύποι πυρκαγιάς, επιλογή πυροσβεστήρα.',en:'P.A.S.S. method, fire classes, extinguisher selection.'},
  dur:{el:'~15 λεπτά',en:'~15 min'},
  certName:{el:'Πυρασφάλεια — Module 01',en:'Fire Safety — Module 01'},
  certStd:{el:'Μέθοδος P.A.S.S. · Κατηγορίες Πυρκαγιάς',en:'P.A.S.S. Method · Fire Classes'},
  simTitle:{el:'🎯 Αντιστοιχίστε Πυροσβεστήρα',en:'🎯 Match Extinguisher to Fire Class'},
  simDesc:{el:'Επιλέξτε σωστό πυροσβεστήρα για κάθε σενάριο.',en:'Select correct extinguisher for each scenario.'},
  sim:[
   {title:{el:'Σενάριο 1/3',en:'Scenario 1/3'},icon:'🪵',type:{el:'Κατηγορία Α — Στερεά',en:'Class A — Solids'},
    desc:{el:'Ξύλινες παλέτες καίγονται στην αποθήκη.',en:'Wooden pallets burning in warehouse.'},correct:'water',
    opts:[{id:'water',icon:'💧',name:{el:'Νερού/Αφρού',en:'Water/Foam'},sub:'A'},{id:'co2',icon:'🧊',name:{el:'CO₂',en:'CO₂'},sub:'B,E'},
          {id:'powder',icon:'💨',name:{el:'Ξηράς Κόνεως',en:'Dry Powder'},sub:'A,B,C'},{id:'wet',icon:'🫙',name:{el:'Υγρής Χημικής',en:'Wet Chemical'},sub:'F'}],
    ok:{el:'✅ Σωστά! <strong>Νερού/Αφρού</strong> για Κατ. Α.',en:'✅ Correct! <strong>Water/Foam</strong> for Class A.'},
    err:{el:'❌ Λάθος. Κατ. Α: <strong>Νερό ή Αφρός</strong>.',en:'❌ Wrong. Class A: <strong>Water or Foam</strong>.'}},
   {title:{el:'Σενάριο 2/3',en:'Scenario 2/3'},icon:'⚡',type:{el:'Κατηγορία Ε — Ηλεκτρικά',en:'Class E — Electrical'},
    desc:{el:'Ηλεκτρικός πίνακας υπό τάση φωτίζεται.',en:'Electrical panel under voltage catches fire.'},correct:'co2',
    opts:[{id:'water',icon:'💧',name:{el:'Νερού/Αφρού',en:'Water/Foam'},sub:'A'},{id:'co2',icon:'🧊',name:{el:'CO₂',en:'CO₂'},sub:'B,E'},
          {id:'powder',icon:'💨',name:{el:'Ξηράς Κόνεως',en:'Dry Powder'},sub:'A,B,C'},{id:'wet',icon:'🫙',name:{el:'Υγρής Χημικής',en:'Wet Chemical'},sub:'F'}],
    ok:{el:'✅ Άριστα! <strong>CO₂</strong> — μόνος ασφαλής.',en:'✅ Excellent! <strong>CO₂</strong> — only safe.'},
    err:{el:'❌ Επικίνδυνο! Πάντα <strong>CO₂</strong>.',en:'❌ Dangerous! Always <strong>CO₂</strong>.'}},
   {title:{el:'Σενάριο 3/3',en:'Scenario 3/3'},icon:'🍳',type:{el:'Κατηγορία F — Λίπη',en:'Class F — Cooking Oils'},
    desc:{el:'Κατσαρόλα με λάδι αναφλέγεται.',en:'Pot of cooking oil ignites.'},correct:'wet',
    opts:[{id:'water',icon:'💧',name:{el:'Νερού/Αφρού',en:'Water/Foam'},sub:'A'},{id:'co2',icon:'🧊',name:{el:'CO₂',en:'CO₂'},sub:'B,E'},
          {id:'powder',icon:'💨',name:{el:'Ξηράς Κόνεως',en:'Dry Powder'},sub:'A,B,C'},{id:'wet',icon:'🫙',name:{el:'Υγρής Χημικής',en:'Wet Chemical'},sub:'F'}],
    ok:{el:'✅ Τέλεια! <strong>Υγρή Χημική</strong> για λίπη.',en:'✅ Perfect! <strong>Wet Chemical</strong> for oils.'},
    err:{el:'❌ ΠΟΤΕ νερό σε λάδι! <strong>Υγρή Χημική</strong>.',en:'❌ NEVER water on oil! <strong>Wet Chemical</strong>.'}}],
  quiz:[
   {q:{el:'Τι σημαίνει "A" στη P.A.S.S.;',en:'What does "A" mean in P.A.S.S.?'},opts:{el:['Αναμένετε','AIM — Σκοπεύστε στη βάση','Αξιολογήστε','Ακυρώστε'],en:['Await','AIM — Aim at the base','Assess','Abort']},correct:1,exp:{el:'A = <strong>AIM</strong>.',en:'A = <strong>AIM</strong>.'}},
   {q:{el:'Ποιο ΔΕΝ ανήκει στο Τρίγωνο Φωτιάς;',en:'Which NOT in Fire Triangle?'},opts:{el:['Θερμότητα','Οξυγόνο','Καύσιμο','Υγρασία'],en:['Heat','Oxygen','Fuel','Moisture']},correct:3,exp:{el:'Τρίγωνο: <strong>Θερμότητα+Οξυγόνο+Καύσιμο</strong>.',en:'Triangle: <strong>Heat+Oxygen+Fuel</strong>.'}},
   {q:{el:'Εύφλεκτα υγρά = ποια κατηγορία;',en:'Flammable liquids = which class?'},opts:{el:['Κατ. Α','Κατ. Β','Κατ. C','Κατ. F'],en:['Class A','Class B','Class C','Class F']},correct:1,exp:{el:'= <strong>Κατηγορία Β</strong>.',en:'= <strong>Class B</strong>.'}},
   {q:{el:'Αριθμός Πυροσβεστικής;',en:'Fire dept number Greece?'},opts:{el:['166','100','199','112'],en:['166','100','199','112']},correct:2,exp:{el:'= <strong>199</strong>.',en:'= <strong>199</strong>.'}},
   {q:{el:'ΠΡΩΤΟ βήμα P.A.S.S.;',en:'FIRST step P.A.S.S.?'},opts:{el:['Σκοπεύστε','Τραβήξτε τον πείρο','Πιέστε','Σαρώστε'],en:['Aim','Pull the pin','Squeeze','Sweep']},correct:1,exp:{el:'<strong>PULL</strong> — Τραβήξτε τον πείρο.',en:'<strong>PULL</strong> the pin first.'}},
   {q:{el:'Ηλεκτρικά υπό τάση — ποιος ΑΣΦΑΛΗΣ;',en:'Live electrical — which SAFE?'},opts:{el:['Νερού','Αφρού','Υγρής Χημικής','CO₂'],en:['Water','Foam','Wet Chemical','CO₂']},correct:3,exp:{el:'<strong>CO₂</strong> — δεν αγεί ηλεκτρισμό.',en:'<strong>CO₂</strong> — does not conduct.'}}]},
 2:{code:'MOD02',icon:'🦺',color:'#4fc3f7',
  label:{el:'Module 02 — Μέσα Ατομικής Προστασίας',en:'Module 02 — Personal Protective Equipment'},
  title:{el:'Μέσα Ατομικής Προστασίας',en:'Personal Protective Equipment'},
  desc:{el:'Επιλογή, χρήση και συντήρηση ΜΑΠ.',en:'Selection, use and maintenance of PPE.'},
  dur:{el:'~20 λεπτά',en:'~20 min'},
  certName:{el:'ΜΑΠ — Module 02',en:'PPE — Module 02'},
  certStd:{el:'Επιλογή ΜΑΠ · Ευρωπαϊκά Πρότυπα',en:'PPE Selection · European Standards'},
  simTitle:{el:'🦺 Αντιστοιχίστε ΜΑΠ με Κίνδυνο',en:'🦺 Match PPE to Hazard'},
  simDesc:{el:'Επιλέξτε το σωστό ΜΑΠ.',en:'Select the correct PPE.'},
  sim:[
   {title:{el:'Σενάριο 1/3',en:'Scenario 1/3'},icon:'🔨',type:{el:'Κίνδυνος Κεφαλής',en:'Head Hazard'},
    desc:{el:'Εργοτάξιο — κίνδυνος πτώσης αντικειμένων.',en:'Site with risk of falling objects.'},correct:'helmet',
    opts:[{id:'helmet',icon:'⛑️',name:{el:'Κράνος',en:'Helmet'},sub:'EN 397'},{id:'gloves',icon:'🧤',name:{el:'Γάντια',en:'Gloves'},sub:'EN 388'},
          {id:'boots',icon:'🥾',name:{el:'Μπότες',en:'Boots'},sub:'EN ISO 20345'},{id:'vest',icon:'🦺',name:{el:'Γιλέκο',en:'Hi-Vis'},sub:'EN ISO 20471'}],
    ok:{el:'✅ Σωστά! <strong>Κράνος (EN 397)</strong>.',en:'✅ Correct! <strong>Helmet (EN 397)</strong>.'},
    err:{el:'❌ Λάθος. Πτώση: <strong>Κράνος</strong>.',en:'❌ Wrong. Falling objects: <strong>Helmet</strong>.'}},
   {title:{el:'Σενάριο 2/3',en:'Scenario 2/3'},icon:'🔬',type:{el:'Κίνδυνος Οφθαλμών',en:'Eye Hazard'},
    desc:{el:'Χειρισμός χημικών — κίνδυνος εκτόξευσης.',en:'Chemicals — risk of splashing.'},correct:'goggles',
    opts:[{id:'helmet',icon:'⛑️',name:{el:'Κράνος',en:'Helmet'},sub:'EN 397'},{id:'goggles',icon:'🥽',name:{el:'Γυαλιά',en:'Goggles'},sub:'EN 166'},
          {id:'gloves',icon:'🧤',name:{el:'Γάντια',en:'Gloves'},sub:'EN 388'},{id:'mask',icon:'😷',name:{el:'Μάσκα',en:'Mask'},sub:'EN 149'}],
    ok:{el:'✅ Άριστα! <strong>Γυαλιά (EN 166)</strong>.',en:'✅ Excellent! <strong>Goggles (EN 166)</strong>.'},
    err:{el:'❌ Λάθος. Χημικές: <strong>Γυαλιά</strong>.',en:'❌ Wrong. Chemical: <strong>Goggles</strong>.'}},
   {title:{el:'Σενάριο 3/3',en:'Scenario 3/3'},icon:'🔊',type:{el:'Κίνδυνος Ακοής',en:'Hearing Hazard'},
    desc:{el:'Θόρυβος μηχανημάτων >85dB.',en:'Machinery noise >85dB.'},correct:'ears',
    opts:[{id:'goggles',icon:'🥽',name:{el:'Γυαλιά',en:'Goggles'},sub:'EN 166'},{id:'ears',icon:'🎧',name:{el:'Ωτοασπίδες',en:'Ear Protection'},sub:'EN 352'},
          {id:'gloves',icon:'🧤',name:{el:'Γάντια',en:'Gloves'},sub:'EN 388'},{id:'vest',icon:'🦺',name:{el:'Γιλέκο',en:'Hi-Vis'},sub:'EN ISO 20471'}],
    ok:{el:'✅ Σωστά! <strong>Ωτοασπίδες (EN 352)</strong>.',en:'✅ Correct! <strong>Ear Protection (EN 352)</strong>.'},
    err:{el:'❌ Λάθος. Θόρυβος >85dB: <strong>Ωτοασπίδες</strong>.',en:'❌ Wrong. Noise >85dB: <strong>Ear Protection</strong>.'}}],
  quiz:[
   {q:{el:'CE σήμανση σε ΜΑΠ;',en:'CE marking on PPE?'},opts:{el:['Κατασκευή Ευρώπης','Ευρωπαϊκά Πρότυπα','Φθηνό','Ανακυκλώσιμο'],en:['Made in Europe','European Standards','Cheap','Recyclable']},correct:1,exp:{el:'<strong>CE</strong> = Ευρωπαϊκά Πρότυπα.',en:'<strong>CE</strong> = European Standards.'}},
   {q:{el:'Πότε αντικαθίσταται κράνος;',en:'When replace helmet?'},opts:{el:['10 χρόνια','Μόνο αν σπάσει','3-5 χρόνια ή μετά κτύπημα','Ποτέ'],en:['10 years','Only if broken','3-5 years or after impact','Never']},correct:2,exp:{el:'<strong>3-5 χρόνια</strong> ή μετά κτύπημα.',en:'<strong>3-5 years</strong> or after impact.'}},
   {q:{el:'ΜΑΠ για ηλεκτρικό τόξο;',en:'PPE for electric arc?'},opts:{el:['Απλά γάντια','Ηλεκτρομονωτικά γάντια','Κηπουρικά','Ψύξης'],en:['Standard gloves','Electrical insulating gloves','Garden gloves','Cold gloves']},correct:1,exp:{el:'<strong>Ηλεκτρομονωτικά γάντια (EN 60903)</strong>.',en:'<strong>Electrical insulating gloves (EN 60903)</strong>.'}},
   {q:{el:'Αποθήκευση ΜΑΠ;',en:'PPE storage?'},opts:{el:['Οπουδήποτε','Καθαρό ξηρό μέρος','Πλαστική σακούλα','Δίπλα σε χημικά'],en:['Anywhere','Clean dry place','Plastic bag','Next to chemicals']},correct:1,exp:{el:'<strong>Καθαρό, ξηρό</strong> μέρος.',en:'<strong>Clean, dry</strong> place.'}},
   {q:{el:'EN ISO 20345;',en:'EN ISO 20345?'},opts:{el:['Κράνος','Γάντια','Υποδήματα','Γυαλιά'],en:['Helmet','Gloves','Safety footwear','Goggles']},correct:2,exp:{el:'<strong>EN ISO 20345</strong> = υποδήματα.',en:'<strong>EN ISO 20345</strong> = safety footwear.'}},
   {q:{el:'Ευθύνη χρήσης ΜΑΠ;',en:'Responsibility for PPE?'},opts:{el:['Μόνο εργοδότης','Μόνο εργαζόμενος','Και οι δύο','Κατασκευαστής'],en:['Only employer','Only employee','Both','Manufacturer']},correct:2,exp:{el:'Ευθύνη <strong>και των δύο</strong>.',en:'Responsibility of <strong>both</strong>.'}}]},
 3:{code:'MOD03',icon:'⚡',color:'#ffeb3b',
  label:{el:'Module 03 — Ηλεκτρολογικοί Κίνδυνοι',en:'Module 03 — Electrical Hazards'},
  title:{el:'Ηλεκτρολογικοί Κίνδυνοι',en:'Electrical Hazards'},
  desc:{el:'Κίνδυνοι ηλεκτροπληξίας και διαδικασίες LOTO.',en:'Electric shock risks and LOTO procedures.'},
  dur:{el:'~25 λεπτά',en:'~25 min'},
  certName:{el:'Ηλεκτρολογικοί Κίνδυνοι — Module 03',en:'Electrical Hazards — Module 03'},
  certStd:{el:'Ηλεκτροπληξία · LOTO',en:'Electric Shock · LOTO'},
  simTitle:{el:'⚡ Αντιμετωπίστε τον Κίνδυνο',en:'⚡ Handle the Hazard'},
  simDesc:{el:'Επιλέξτε τη σωστή ενέργεια.',en:'Select the correct action.'},
  sim:[
   {title:{el:'Σενάριο 1/3',en:'Scenario 1/3'},icon:'🔌',type:{el:'Φθαρμένο Καλώδιο',en:'Damaged Cable'},
    desc:{el:'Φθαρμένο καλώδιο στο πάτωμα. Τι κάνετε;',en:'Damaged cable on floor. What do you do?'},correct:'report',
    opts:[{id:'ignore',icon:'🙈',name:{el:'Αγνοείτε',en:'Ignore'},sub:''},{id:'tape',icon:'🩹',name:{el:'Ταινία',en:'Tape it'},sub:''},
          {id:'report',icon:'🚨',name:{el:'Αναφορά & Απαγόρευση',en:'Report & Block'},sub:''},{id:'touch',icon:'👆',name:{el:'Αγγίζετε',en:'Touch it'},sub:''}],
    ok:{el:'✅ Σωστά! <strong>Αναφορά αμέσως</strong>.',en:'✅ Correct! <strong>Report immediately</strong>.'},
    err:{el:'❌ Λάθος! <strong>Άμεση αναφορά</strong>.',en:'❌ Wrong! <strong>Immediate report</strong>.'}},
   {title:{el:'Σενάριο 2/3',en:'Scenario 2/3'},icon:'🤕',type:{el:'Ηλεκτροπληξία',en:'Electric Shock'},
    desc:{el:'Συνάδελφος αγγίζει ζωντανό καλώδιο. Πρώτο βήμα;',en:'Colleague touches live wire. First step?'},correct:'power',
    opts:[{id:'touch',icon:'🤲',name:{el:'Αγγίζετε',en:'Touch them'},sub:''},{id:'power',icon:'🔴',name:{el:'Κόβετε ρεύμα',en:'Cut power'},sub:''},
          {id:'water',icon:'💧',name:{el:'Νερό',en:'Water'},sub:''},{id:'run',icon:'🏃',name:{el:'Φεύγετε',en:'Run away'},sub:''}],
    ok:{el:'✅ Σωστά! <strong>Κόβετε ρεύμα πρώτα</strong>.',en:'✅ Correct! <strong>Cut power first</strong>.'},
    err:{el:'❌ Επικίνδυνο! Πρώτα <strong>κόψτε το ρεύμα</strong>.',en:'❌ Dangerous! First <strong>cut the power</strong>.'}},
   {title:{el:'Σενάριο 3/3',en:'Scenario 3/3'},icon:'🔧',type:{el:'Συντήρηση Μηχανήματος',en:'Machine Maintenance'},
    desc:{el:'Συντήρηση ηλεκτρικού μηχανήματος. Ποια διαδικασία;',en:'Maintenance on electrical machine. Which procedure?'},correct:'loto',
    opts:[{id:'just',icon:'🔨',name:{el:'Δουλεύετε',en:'Just work'},sub:''},{id:'loto',icon:'🔒',name:{el:'Διαδικασία LOTO',en:'LOTO Procedure'},sub:''},
          {id:'off',icon:'⏻',name:{el:'Μόνο σβήνετε',en:'Just turn off'},sub:''},{id:'ask',icon:'❓',name:{el:'Ρωτάτε',en:'Ask someone'},sub:''}],
    ok:{el:'✅ Άριστα! <strong>LOTO</strong> = μόνη ασφαλής.',en:'✅ Excellent! <strong>LOTO</strong> = only safe.'},
    err:{el:'❌ Λάθος! <strong>LOTO</strong> υποχρεωτικό.',en:'❌ Wrong! <strong>LOTO</strong> is mandatory.'}}],
  quiz:[
   {q:{el:'LOTO;',en:'LOTO?'},opts:{el:['Λίστα Τάσης','Lockout/Tagout','Ανάλυση Κινδύνων','Εργαλεία'],en:['Voltage List','Lockout/Tagout','Hazard Analysis','Tools']},correct:1,exp:{el:'<strong>LOTO = Lockout/Tagout</strong>.',en:'<strong>LOTO = Lockout/Tagout</strong>.'}},
   {q:{el:'Επικίνδυνη τάση;',en:'Dangerous voltage?'},opts:{el:['Πάνω 1000V','Πάνω 50V AC','Μόνο 220V','Μόνο DC'],en:['Above 1000V','Above 50V AC','Only 220V','Only DC']},correct:1,exp:{el:'<strong>>50V AC</strong>.',en:'<strong>>50V AC</strong>.'}},
   {q:{el:'Ποιος εργάζεται σε ηλεκτρικές εγκαταστάσεις;',en:'Who works on electrical?'},opts:{el:['Οποιοσδήποτε','Εξουσιοδοτημένοι','Γάντια','Μόνο διευθυντής'],en:['Anyone','Authorized only','With gloves','Only manager']},correct:1,exp:{el:'Μόνο <strong>εξουσιοδοτημένοι</strong>.',en:'Only <strong>authorized</strong> personnel.'}},
   {q:{el:'Σπινθήρες σε πρίζα;',en:'Sparks in outlet?'},opts:{el:['Συνεχίζετε','Βρέχετε','Αναφέρετε & αποφεύγετε','Αγγίζετε'],en:['Continue','Wet it','Report & avoid','Touch']},correct:2,exp:{el:'<strong>Αναφορά αμέσως</strong>.',en:'<strong>Report immediately</strong>.'}},
   {q:{el:'Ασφαλής απόσταση υψηλής τάσης;',en:'Safe distance high-voltage?'},opts:{el:['0.5μ','1μ','3μ τουλάχιστον','Κανένα'],en:['0.5m','1m','At least 3m','None']},correct:2,exp:{el:'Ελάχιστο: <strong>3 μέτρα</strong>.',en:'Minimum: <strong>3 metres</strong>.'}},
   {q:{el:'Πρώτο βήμα LOTO;',en:'First LOTO step?'},opts:{el:['Ετικέτα','Ειδοποίηση','Αποσύνδεση πηγής','Έλεγχος'],en:['Tag','Notify','Disconnect source','Verify']},correct:2,exp:{el:'Πρώτο: <strong>αποσύνδεση πηγής</strong>.',en:'First: <strong>disconnect source</strong>.'}}]},
 4:{code:'MOD04',icon:'🪜',color:'#a78bfa',
  label:{el:'Module 04 — Εργασία σε Ύψος',en:'Module 04 — Working at Height'},
  title:{el:'Εργασία σε Ύψος',en:'Working at Height'},
  desc:{el:'Ασφαλής χρήση σκαλών, ικριωμάτων και αρτάνης.',en:'Safe use of ladders, scaffolding and harness.'},
  dur:{el:'~20 λεπτά',en:'~20 min'},
  certName:{el:'Εργασία σε Ύψος — Module 04',en:'Working at Height — Module 04'},
  certStd:{el:'Πρόληψη Πτώσης · Σκάλες · Αρτάνη',en:'Fall Prevention · Ladders · Harness'},
  simTitle:{el:'🪜 Επιλέξτε τον Σωστό Εξοπλισμό',en:'🪜 Choose the Right Equipment'},
  simDesc:{el:'Επιλέξτε κατάλληλο εξοπλισμό.',en:'Select appropriate equipment.'},
  sim:[
   {title:{el:'Σενάριο 1/3',en:'Scenario 1/3'},icon:'🏗️',type:{el:'Εργασία σε Οροφή 5μ',en:'Roof Work 5m'},
    desc:{el:'Επισκευές σε οροφή 5 μέτρων.',en:'Repairs on 5m high roof.'},correct:'harness',
    opts:[{id:'nothing',icon:'🚶',name:{el:'Καμία',en:'None'},sub:''},{id:'harness',icon:'🦺',name:{el:'Αρτάνη Ασφαλείας',en:'Safety Harness'},sub:'EN 361'},
          {id:'ladder',icon:'🪜',name:{el:'Μόνο σκάλα',en:'Ladder only'},sub:''},{id:'rope',icon:'🪢',name:{el:'Κοινό σχοινί',en:'Regular rope'},sub:''}],
    ok:{el:'✅ Σωστά! <strong>Αρτάνη (EN 361)</strong>.',en:'✅ Correct! <strong>Harness (EN 361)</strong>.'},
    err:{el:'❌ Λάθος! >2μ = <strong>αρτάνη</strong>.',en:'❌ Wrong! >2m = <strong>harness</strong>.'}},
   {title:{el:'Σενάριο 2/3',en:'Scenario 2/3'},icon:'🪜',type:{el:'Γωνία Σκάλας',en:'Ladder Angle'},
    desc:{el:'Σκάλα 4μ στον τοίχο. Σωστή γωνία;',en:'4m ladder. Correct angle?'},correct:'75deg',
    opts:[{id:'45deg',icon:'📐',name:{el:'45°',en:'45°'},sub:''},{id:'75deg',icon:'📏',name:{el:'75° (κανόνας 1:4)',en:'75° (1:4 rule)'},sub:''},
          {id:'90deg',icon:'⬆️',name:{el:'90°',en:'90°'},sub:''},{id:'any',icon:'🔄',name:{el:'Οποιαδήποτε',en:'Any angle'},sub:''}],
    ok:{el:'✅ Σωστά! <strong>75°</strong> — κανόνας 1:4.',en:'✅ Correct! <strong>75°</strong> — 1:4 rule.'},
    err:{el:'❌ Λάθος! <strong>75° (κανόνας 1:4)</strong>.',en:'❌ Wrong! <strong>75° (1:4 rule)</strong>.'}},
   {title:{el:'Σενάριο 3/3',en:'Scenario 3/3'},icon:'💨',type:{el:'Ισχυρός Άνεμος',en:'Strong Winds'},
    desc:{el:'Άνεμος >50km/h. Συνεχίζετε εργασία σε ύψος;',en:'Winds >50km/h. Continue?'},correct:'stop',
    opts:[{id:'continue',icon:'💨',name:{el:'Συνεχίζετε',en:'Continue'},sub:''},{id:'careful',icon:'🐌',name:{el:'Αργά',en:'Slowly'},sub:''},
          {id:'stop',icon:'🛑',name:{el:'Σταματάτε',en:'Stop work'},sub:''},{id:'ask',icon:'❓',name:{el:'Ρωτάτε',en:'Ask'},sub:''}],
    ok:{el:'✅ Σωστά! >50km/h = <strong>διακοπή</strong>.',en:'✅ Correct! >50km/h = <strong>stop</strong>.'},
    err:{el:'❌ Λάθος! >50km/h = <strong>σταματάτε</strong>.',en:'❌ Wrong! >50km/h = <strong>stop</strong>.'}}],
  quiz:[
   {q:{el:'Πάνω από ποιο ύψος πρόληψη πτώσης;',en:'Fall prevention above what height?'},opts:{el:['0.5μ','1μ','2μ','5μ'],en:['0.5m','1m','2m','5m']},correct:2,exp:{el:'<strong>άνω των 2μ</strong>.',en:'<strong>above 2m</strong>.'}},
   {q:{el:'Κανόνας γωνίας σκάλας;',en:'Ladder angle rule?'},opts:{el:['1:2','1:3','1:4 (75°)','1:5'],en:['1:2','1:3','1:4 (75°)','1:5']},correct:2,exp:{el:'<strong>1:4</strong> = 75°.',en:'<strong>1:4</strong> = 75°.'}},
   {q:{el:'"3 σημεία επαφής";',en:'"3 points of contact"?'},opts:{el:['3 εργαζόμενοι','2 πόδια+χέρι ή πόδι+2 χέρια','3 σκαλοπάτια','3 κλίμακες'],en:['3 workers','2 feet+hand or foot+2 hands','3 rungs','3 sections']},correct:1,exp:{el:'<strong>2 πόδια+χέρι</strong> ή <strong>πόδι+2 χέρια</strong>.',en:'<strong>2 feet+hand</strong> or <strong>foot+2 hands</strong>.'}},
   {q:{el:'Σύστημα για εκτεταμένες εργασίες σε ύψος;',en:'System for prolonged height work?'},opts:{el:['Σκάλα','Ικρίωμα','Τελεφερίκ','Κρεμαστή'],en:['Ladder','Scaffolding','Cable car','Rope ladder']},correct:1,exp:{el:'<strong>Ικρίωμα</strong>.',en:'<strong>Scaffolding</strong>.'}},
   {q:{el:'Τι ελέγχετε ΠΡΙΝ σε σκάλα;',en:'Check BEFORE ladder?'},opts:{el:['Τίποτε','Σκαλοπάτια, πόδια, κλειδαριές','Μόνο ύψος','Μόνο καθαριότητα'],en:['Nothing','Rungs, feet, locks','Only height','Only cleanliness']},correct:1,exp:{el:'<strong>Σκαλοπάτια, πόδια, κλειδαριές</strong>.',en:'<strong>Rungs, feet, locks</strong>.'}},
   {q:{el:'Μέγιστος άνεμος για ύψος;',en:'Max wind for height work?'},opts:{el:['100km/h','75km/h','50km/h','25km/h'],en:['100km/h','75km/h','50km/h','25km/h']},correct:2,exp:{el:'Διακοπή: <strong>>50km/h</strong>.',en:'Stop: <strong>>50km/h</strong>.'}}]},
 5:{code:'MOD05',icon:'🩺',color:'#f87171',
  label:{el:'Module 05 — Πρώτες Βοήθειες',en:'Module 05 — First Aid'},
  title:{el:'Πρώτες Βοήθειες',en:'First Aid'},
  desc:{el:'CPR, αιμορραγία, εγκαύματα, αντιμετώπιση ατυχήματος.',en:'CPR, bleeding, burns, accident response.'},
  dur:{el:'~20 λεπτά',en:'~20 min'},
  certName:{el:'Πρώτες Βοήθειες — Module 05',en:'First Aid — Module 05'},
  certStd:{el:'DRSABC · CPR · Αιμορραγία',en:'DRSABC · CPR · Bleeding'},
  simTitle:{el:'🩺 Εφαρμόστε Πρώτες Βοήθειες',en:'🩺 Apply First Aid'},
  simDesc:{el:'Επιλέξτε σωστή αντιμετώπιση.',en:'Select the correct response.'},
  sim:[
   {title:{el:'Σενάριο 1/3',en:'Scenario 1/3'},icon:'😵',type:{el:'Αναίσθητο Θύμα',en:'Unconscious Victim'},
    desc:{el:'Συνάδελφος αναίσθητος. Πρώτο βήμα;',en:'Colleague unconscious. First step?'},correct:'check',
    opts:[{id:'call',icon:'📞',name:{el:'Καλείτε 166',en:'Call 166'},sub:''},{id:'check',icon:'👋',name:{el:'Ελέγχετε ανταπόκριση',en:'Check response'},sub:''},
          {id:'water',icon:'💧',name:{el:'Νερό',en:'Pour water'},sub:''},{id:'move',icon:'🏃',name:{el:'Μεταφέρετε',en:'Move them'},sub:''}],
    ok:{el:'✅ Σωστά! Πρώτα <strong>ελέγχετε ανταπόκριση</strong>.',en:'✅ Correct! First <strong>check for response</strong>.'},
    err:{el:'❌ Λάθος! Πρώτα <strong>ελέγξτε ανταπόκριση</strong>.',en:'❌ Wrong! First <strong>check for response</strong>.'}},
   {title:{el:'Σενάριο 2/3',en:'Scenario 2/3'},icon:'🩸',type:{el:'Σοβαρή Αιμορραγία',en:'Severe Bleeding'},
    desc:{el:'Μεγάλη τομή με έντονη αιμορραγία.',en:'Large cut with heavy bleeding.'},correct:'press',
    opts:[{id:'press',icon:'🤲',name:{el:'Άμεση πίεση',en:'Direct pressure'},sub:''},{id:'wash',icon:'🚰',name:{el:'Ξέπλυμα',en:'Wash with water'},sub:''},
          {id:'heat',icon:'🔥',name:{el:'Θερμότητα',en:'Heat'},sub:''},{id:'nothing',icon:'🙈',name:{el:'Αναμένετε',en:'Wait'},sub:''}],
    ok:{el:'✅ Σωστά! <strong>Άμεση πίεση</strong> 10+ λεπτά.',en:'✅ Correct! <strong>Direct pressure</strong> 10+ min.'},
    err:{el:'❌ Λάθος! <strong>Άμεση πίεση</strong>.',en:'❌ Wrong! <strong>Direct pressure</strong>.'}},
   {title:{el:'Σενάριο 3/3',en:'Scenario 3/3'},icon:'🔥',type:{el:'Χημικό Έγκαυμα',en:'Chemical Burn'},
    desc:{el:'Χημική ουσία στο χέρι. Πρώτη ενέργεια;',en:'Chemical on hand. First action?'},correct:'rinse',
    opts:[{id:'butter',icon:'🧈',name:{el:'Βούτυρο',en:'Butter'},sub:''},{id:'rinse',icon:'💦',name:{el:'Νερό 15-20 λεπτά',en:'Water 15-20 min'},sub:''},
          {id:'ice',icon:'🧊',name:{el:'Πάγος',en:'Ice'},sub:''},{id:'bandage',icon:'🩹',name:{el:'Επίδεσμος',en:'Bandage'},sub:''}],
    ok:{el:'✅ Σωστά! <strong>Νερό 15-20 λεπτά</strong>.',en:'✅ Correct! <strong>Water 15-20 minutes</strong>.'},
    err:{el:'❌ Λάθος! <strong>Νερό 15-20 λεπτά ΑΜΕΣΩΣ</strong>.',en:'❌ Wrong! <strong>Water 15-20 min NOW</strong>.'}}],
  quiz:[
   {q:{el:'DRSABC;',en:'DRSABC?'},opts:{el:['Danger-Response-Shout-Airway-Breathing-CPR','Detect-React-Secure-Aid-Bandage-Call','Direct-Rescue-Stabilise-Aid-Breathe-Compress','Danger-Rescue-Support-Assist-Bleed-Compress'],en:['Danger-Response-Shout-Airway-Breathing-CPR','Detect-React-Secure-Aid-Bandage-Call','Direct-Rescue-Stabilise-Aid-Breathe-Compress','Danger-Rescue-Support-Assist-Bleed-Compress']},correct:0,exp:{el:'<strong>DRSABC</strong>: Danger-Response-Shout-Airway-Breathing-CPR.',en:'<strong>DRSABC</strong>: Danger-Response-Shout-Airway-Breathing-CPR.'}},
   {q:{el:'CPR συμπιέσεις/λεπτό;',en:'CPR compressions/min?'},opts:{el:['30-40','60-70','100-120','150-160'],en:['30-40','60-70','100-120','150-160']},correct:2,exp:{el:'<strong>100-120/λεπτό</strong>, βάθος 5-6cm.',en:'<strong>100-120/min</strong>, depth 5-6cm.'}},
   {q:{el:'ΕΚΑΒ Ελλάδα;',en:'Ambulance Greece?'},opts:{el:['100','112','166','199'],en:['100','112','166','199']},correct:2,exp:{el:'ΕΚΑΒ = <strong>166</strong>.',en:'EKAB = <strong>166</strong>.'}},
   {q:{el:'Χημικό έγκαυμα — ξέπλυμα;',en:'Chemical burn rinsing?'},opts:{el:['1 λεπτό','5 λεπτά','15-20 λεπτά','Όχι'],en:['1 min','5 min','15-20 min','No rinsing']},correct:2,exp:{el:'<strong>15-20 λεπτά</strong>.',en:'<strong>15-20 minutes</strong>.'}},
   {q:{el:'Αναλογία CPR;',en:'CPR ratio?'},opts:{el:['10:2','30:2','15:1','50:5'],en:['10:2','30:2','15:1','50:5']},correct:1,exp:{el:'<strong>30:2</strong>.',en:'<strong>30:2</strong>.'}},
   {q:{el:'ΠΟΤΕ σε θύμα ηλεκτροπληξίας;',en:'NEVER with electric shock victim?'},opts:{el:['Καλείτε 166','Αγγίζετε χωρίς κοπή ρεύματος','Κόβετε ρεύμα','CPR'],en:['Call 166','Touch without cutting power','Cut power','CPR']},correct:1,exp:{el:'ΠΟΤΕ <strong>αγγίζετε</strong> χωρίς ρεύμα.',en:'NEVER <strong>touch</strong> without cutting power.'}}]},
 6:{code:'MOD06',icon:'☣️',color:'#34d399',
  label:{el:'Module 06 — Χημικές Ουσίες',en:'Module 06 — Chemical Hazards'},
  title:{el:'Χημικές Ουσίες',en:'Chemical Hazards'},
  desc:{el:'Σύμβολα GHS, Δελτία Ασφαλείας, έκτακτη ανάγκη.',en:'GHS symbols, Safety Data Sheets, emergency procedures.'},
  dur:{el:'~25 λεπτά',en:'~25 min'},
  certName:{el:'Χημικές Ουσίες — Module 06',en:'Chemical Hazards — Module 06'},
  certStd:{el:'Σύμβολα GHS · Δελτία SDS',en:'GHS Symbols · Safety Data Sheets'},
  simTitle:{el:'☣️ Αναγνωρίστε τον Κίνδυνο',en:'☣️ Identify the Hazard'},
  simDesc:{el:'Επιλέξτε σωστή αντίδραση.',en:'Select the correct response.'},
  sim:[
   {title:{el:'Σενάριο 1/3',en:'Scenario 1/3'},icon:'💀',type:{el:'Σύμβολο GHS ☠',en:'GHS Symbol ☠'},
    desc:{el:'Δοχείο με νεκροκεφαλή ☠. Τι σημαίνει;',en:'Container with skull ☠. What does it mean?'},correct:'toxic',
    opts:[{id:'toxic',icon:'☠️',name:{el:'Τοξικό',en:'Toxic'},sub:'GHS06'},{id:'fire',icon:'🔥',name:{el:'Εύφλεκτο',en:'Flammable'},sub:'GHS02'},
          {id:'corrosive',icon:'🧪',name:{el:'Διαβρωτικό',en:'Corrosive'},sub:'GHS05'},{id:'explode',icon:'💥',name:{el:'Εκρηκτικό',en:'Explosive'},sub:'GHS01'}],
    ok:{el:'✅ Σωστά! ☠ = <strong>Τοξικό</strong>.',en:'✅ Correct! ☠ = <strong>Toxic</strong>.'},
    err:{el:'❌ Λάθος! ☠ = <strong>Τοξικό</strong>.',en:'❌ Wrong! ☠ = <strong>Toxic</strong>.'}},
   {title:{el:'Σενάριο 2/3',en:'Scenario 2/3'},icon:'💧',type:{el:'Χημική Έκχυση',en:'Chemical Spill'},
    desc:{el:'Χημική ουσία στο δέρμα σας. Πρώτη ενέργεια;',en:'Chemical on your skin. First action?'},correct:'rinse',
    opts:[{id:'cream',icon:'🧴',name:{el:'Κρέμα',en:'Cream'},sub:''},{id:'rinse',icon:'🚿',name:{el:'Ξεπλύνετε 15+',en:'Rinse 15+ min'},sub:''},
          {id:'ignore',icon:'🙈',name:{el:'Αγνοείτε',en:'Ignore'},sub:''},{id:'cloth',icon:'👕',name:{el:'Σκεπάστε',en:'Cover'},sub:''}],
    ok:{el:'✅ Σωστά! <strong>15+ λεπτά νερό</strong>.',en:'✅ Correct! <strong>15+ minutes water</strong>.'},
    err:{el:'❌ Λάθος! <strong>Άμεσο ξέπλυμα 15+ λεπτά</strong>.',en:'❌ Wrong! <strong>Rinse 15+ min immediately</strong>.'}},
   {title:{el:'Σενάριο 3/3',en:'Scenario 3/3'},icon:'🌬️',type:{el:'Πτητικά Χημικά',en:'Volatile Chemicals'},
    desc:{el:'Πτητικά χημικά σε κλειστό χώρο. Ποιο ΜΑΠ;',en:'Volatile chemicals enclosed. Which PPE?'},correct:'resp',
    opts:[{id:'nothing',icon:'😶',name:{el:'Καμία',en:'None'},sub:''},{id:'resp',icon:'😷',name:{el:'Αναπνευστική Μάσκα',en:'Respirator Mask'},sub:'EN 149'},
          {id:'goggles',icon:'🥽',name:{el:'Μόνο Γυαλιά',en:'Goggles only'},sub:''},{id:'gloves',icon:'🧤',name:{el:'Μόνο Γάντια',en:'Gloves only'},sub:''}],
    ok:{el:'✅ Σωστά! <strong>Αναπνευστική Μάσκα</strong>.',en:'✅ Correct! <strong>Respirator Mask</strong>.'},
    err:{el:'❌ Λάθος! <strong>Αναπνευστική μάσκα</strong>.',en:'❌ Wrong! <strong>Respirator mask</strong>.'}}],
  quiz:[
   {q:{el:'Πόσα σύμβολα GHS;',en:'How many GHS symbols?'},opts:{el:['5','7','9','12'],en:['5','7','9','12']},correct:2,exp:{el:'<strong>9 σύμβολα GHS</strong>.',en:'<strong>9 GHS symbols</strong>.'}},
   {q:{el:'SDS;',en:'SDS?'},opts:{el:['Δελτίο τιμών','Δελτίο Δεδομένων Ασφαλείας','Κατάλογος','Ασφαλιστικό'],en:['Price list','Safety Data Sheet','Catalog','Insurance']},correct:1,exp:{el:'SDS = <strong>Δελτίο Δεδομένων Ασφαλείας</strong>.',en:'SDS = <strong>Safety Data Sheet</strong>.'}},
   {q:{el:'🔥 σε κόκκινο ρόμβο;',en:'🔥 in red diamond?'},opts:{el:['Τοξικό','Εκρηκτικό','Εύφλεκτο','Διαβρωτικό'],en:['Toxic','Explosive','Flammable','Corrosive']},correct:2,exp:{el:'🔥 = <strong>Εύφλεκτο (GHS02)</strong>.',en:'🔥 = <strong>Flammable (GHS02)</strong>.'}},
   {q:{el:'Πού φυλάσσεται το SDS;',en:'Where is SDS?'},opts:{el:['Σπίτι εργοδότη','Προσβάσιμο στο χώρο','Μόνο Η/Υ','Δεν χρειάζεται'],en:["Employer's home",'Accessible at work','Computer only','Not needed']},correct:1,exp:{el:'<strong>Προσβάσιμο</strong> σε όλους.',en:'<strong>Accessible</strong> to all workers.'}},
   {q:{el:'Εισπνοή τοξικών;',en:'Inhaled toxic gases?'},opts:{el:['Μένετε','Καθαρός αέρας αμέσως','Νερό','Ξαπλώνετε'],en:['Stay','Fresh air immediately','Drink water','Lie down']},correct:1,exp:{el:'<strong>Αμέσως καθαρός αέρας</strong>.',en:'<strong>Fresh air immediately</strong>.'}},
   {q:{el:'🐟🌲 (GHS09);',en:'🐟🌲 (GHS09)?'},opts:{el:['Τοξικό','Εκρηκτικό','Επιβλαβές υδάτινο','Εύφλεκτο'],en:['Toxic','Explosive','Hazardous aquatic','Flammable']},correct:2,exp:{el:'= <strong>Επιβλαβές για υδάτινο</strong>.',en:'= <strong>Hazardous to aquatic environment</strong>.'}}]}
};

/* ─── APP STATE ─── */
var App={user:null,currentJob:null,currentModule:1,quiz:{questions:[],idx:0,score:0,answers:[]},sim:{scenarios:[],idx:0}};
var TOTAL=6;

/* ─── API ─── */
function api(method,path,body){
  var opts={method:method,credentials:'include',headers:{'Content-Type':'application/json'}};
  if(body) opts.body=JSON.stringify(body);
  return fetch(path,opts).then(function(r){return r.json().then(function(d){if(!r.ok)throw new Error(d.error||'Error');return d;});});
}
var API={
  me:function(){return api('GET','/api/auth/me');},
  login:function(e,p){return api('POST','/api/auth/login',{email:e,password:p});},
  register:function(b){return api('POST','/api/auth/register',b);},
  logout:function(){return api('POST','/api/auth/logout');},
  attempt:function(c,p,a){return api('POST','/api/progress/attempt',{module_code:c,score_pct:p,answers:a});}
};

/* ─── DOM HELPERS ─── */
function $(id){return document.getElementById(id);}
function $all(sel){return document.querySelectorAll(sel);}
function showView(id){
  $all('.view').forEach(function(v){v.style.display='none';v.classList.remove('active');v.classList.add('hidden');});
  var el=$(id);if(!el)return;
  el.classList.remove('hidden');
  el.style.display=(id==='view-login'||id==='view-job')?'flex':'block';
  el.classList.add('active');
  window.scrollTo({top:0,behavior:'smooth'});
}
function showErr(id,msg){var e=$(id);if(!e)return;e.innerHTML='⚠ '+msg;e.classList.remove('hidden');}
function hideErr(id){var e=$(id);if(e)e.classList.add('hidden');}
function showOk(id,msg){var e=$(id);if(!e)return;e.innerHTML='✅ '+msg;e.classList.remove('hidden');}
function cloneAndBind(id,fn){
  var o=$(id);if(!o)return null;
  var c=o.cloneNode(true);o.parentNode.replaceChild(c,o);
  c.addEventListener('click',fn);return c;
}

/* ─── THEME ─── */
function applyTheme(){document.body.classList.toggle('light',!isDark);var b=$('theme-toggle');if(b)b.textContent=isDark?'☀':'◐';}
function toggleTheme(){isDark=!isDark;try{localStorage.setItem('safestep_theme',isDark?'dark':'light');}catch(e){}applyTheme();}

/* ─── JOB PICKER ─── */
function initJobPicker(){
  $('app-header').classList.add('hidden');
  showView('view-job');
  applyLang();
  cloneAndBind('lang-btn',toggleLang);
  cloneAndBind('theme-toggle',toggleTheme);
  cloneAndBind('job-to-login',function(){App.currentJob=App.currentJob||JOBS[0];showLoginView();});
  var grid=$('job-grid');
  if(!grid){console.error('job-grid not found');return;}
  grid.innerHTML='';
  JOBS.forEach(function(job){
    var L=currentLang;
    var jname=job[L]?job[L].name:(job.el?job.el.name:'?');
    var jdesc=job[L]?job[L].desc:(job.el?job.el.desc:'');
    var card=document.createElement('div');
    card.className='job-card';
    card.innerHTML='<span class="job-card-icon">'+job.icon+'</span>'
      +'<div class="job-card-name">'+jname+'</div>'
      +'<div class="job-card-desc">'+jdesc+'</div>'
      +'<div class="job-card-foot"><span class="job-card-modules">'+t('modules_count')+'</span>'
      +'<span class="job-card-count">'+job.required.length+'</span></div>';
    card.addEventListener('click',function(){selectJob(job);});
    grid.appendChild(card);
  });
}

function selectJob(job){
  App.currentJob=job;
  try{localStorage.setItem('safestep_job',job.id);}catch(e){}
  showLoginView();
}

/* ─── LOGIN ─── */
function showLoginView(){
  showView('view-login');applyLang();initAuthTabs();
  cloneAndBind('login-btn',handleLogin);
  cloneAndBind('register-btn',handleRegister);
  cloneAndBind('lang-btn',toggleLang);
  var btj=$('back-to-jobs');if(btj)cloneAndBind('back-to-jobs',initJobPicker);
  if(App.currentJob){
    var banner=$('role-locked-banner');
    var nameEl=$('role-locked-name');
    var iconEl=$('role-locked-icon');
    if(banner)banner.classList.remove('hidden');
    var L=currentLang;
    if(nameEl)nameEl.textContent=App.currentJob[L]?App.currentJob[L].name:App.currentJob.el.name;
    if(iconEl)iconEl.textContent=App.currentJob.icon;
    var ds=$('reg-department');if(ds)ds.value=App.currentJob.dept||'';
  }
  ['login-email','login-password'].forEach(function(id){
    var e=$(id);if(!e)return;var c=e.cloneNode(true);e.parentNode.replaceChild(c,e);
    c.addEventListener('keydown',function(ev){if(ev.key==='Enter')handleLogin();});
  });
  ['reg-name','reg-email','reg-password'].forEach(function(id){
    var e=$(id);if(!e)return;var c=e.cloneNode(true);e.parentNode.replaceChild(c,e);
    c.addEventListener('keydown',function(ev){if(ev.key==='Enter')handleRegister();});
  });
}

function initAuthTabs(){
  function sw(m){
    var isL=m==='login';
    $('tab-login').classList.toggle('active',isL);$('tab-register').classList.toggle('active',!isL);
    $('panel-login').classList.toggle('hidden',!isL);$('panel-register').classList.toggle('hidden',isL);
    hideErr('login-error');hideErr('register-error');
    var suc=$('register-success');if(suc)suc.classList.add('hidden');
    setTimeout(function(){var f=isL?$('login-email'):$('reg-name');if(f)f.focus();},40);
  }
  cloneAndBind('tab-login',function(){sw('login');});
  cloneAndBind('tab-register',function(){sw('register');});
  cloneAndBind('goto-register',function(){sw('register');});
  cloneAndBind('goto-login',function(){sw('login');});
}

function handleLogin(){
  var email=($('login-email').value||'').trim(),pass=($('login-password').value||'').trim();
  hideErr('login-error');
  if(!email||!pass){showErr('login-error',t('err_fill'));return;}
  var btn=$('login-btn');if(btn){btn.disabled=true;btn.textContent=t('loading');}
  API.login(email,pass).then(function(){return API.me();}).then(function(u){App.user=u;enterApp();})
  .catch(function(e){showErr('login-error',e.message);})
  .finally(function(){if(btn){btn.disabled=false;btn.innerHTML=t('login_btn')+'<span class="btn-arrow">→</span>';}});
}

function handleRegister(){
  var name=($('reg-name').value||'').trim();
  var email=($('reg-email').value||'').trim();
  var pass=($('reg-password').value||'').trim();
  var dept=(App.currentJob&&App.currentJob.dept)||'';
  hideErr('register-error');
  var suc=$('register-success');if(suc)suc.classList.add('hidden');
  if(name.length<3){showErr('register-error',t('err_name3'));return;}
  if(/^\d+$/.test(name)){showErr('register-error',t('err_name_num'));return;}
  if(!email){showErr('register-error',t('err_email'));return;}
  if(pass.length<8){showErr('register-error',t('err_pass8'));return;}
  var btn=$('register-btn');if(btn){btn.disabled=true;btn.textContent=t('loading');}
  API.register({full_name:name,email:email,password:pass,department:dept})
  .then(function(){return API.me();})
  .then(function(u){App.user=u;if(suc)showOk('register-success',t('auto_login'));setTimeout(enterApp,900);})
  .catch(function(e){showErr('register-error',e.message);})
  .finally(function(){if(btn){btn.disabled=false;btn.innerHTML=t('register_btn')+'<span class="btn-arrow">→</span>';}});
}

/* ─── APP ENTRY ─── */
function enterApp(){
  if(App.user.role==='admin'&&!window.location.pathname.startsWith('/admin')){window.location.href='/admin';return;}
  if(!App.currentJob){
    var sid='';try{sid=localStorage.getItem('safestep_job')||'';}catch(e){}
    App.currentJob=JOBS.find(function(j){return j.id===sid;})||JOBS.find(function(j){return j.dept===App.user.department;})||JOBS[0];
  }
  $('app-header').classList.remove('hidden');
  $('header-username').textContent=App.user.full_name.toUpperCase();
  var al=$('admin-nav-link');if(al)al.style.display=App.user.role==='admin'?'inline-flex':'none';
  cloneAndBind('logout-btn',handleLogout);
  cloneAndBind('theme-toggle',toggleTheme);
  cloneAndBind('lang-btn',toggleLang);
  cloneAndBind('leaderboard-btn',showLeaderboard);
  cloneAndBind('profile-btn',showProfile);
  cloneAndBind('logo-home',showDashboard);
  applyLang();showDashboard();
}

function handleLogout(){
  API.logout().catch(function(){});
  App.user=null;App.currentJob=null;
  $('app-header').classList.add('hidden');
  try{localStorage.removeItem('safestep_job');}catch(e){}
  ['login-email','login-password','reg-name','reg-email','reg-password'].forEach(function(id){var e=$(id);if(e)e.value='';});
  initJobPicker();
}

/* ─── DASHBOARD ─── */
function getProg(id){return(App.user&&App.user.progress||[]).find(function(p){return p.module_id===id;})||null;}

function showDashboard(){
  $('dash-username').textContent=App.user.full_name;
  var job=App.currentJob||JOBS[0];
  var required=job.required||[1,2];
  renderGrid('mandatory-grid',required);
  var os=$('optional-section');if(os)os.style.display='none';
  updateProgress(required);
  cloneAndBind('back-to-dash',showDashboard);
  applyLang();showView('view-dashboard');
}

function renderGrid(gid,ids){
  var grid=$(gid);if(!grid)return;grid.innerHTML='';
  ids.forEach(function(id){
    var mod=M[id],prog=getProg(id),done=prog&&(prog.completed===true||prog.completed==='true'||prog.completed==='t');
    var L=currentLang;
    var card=document.createElement('div');
    card.className='module-card'+(done?' completed':'');
    card.style.cssText='border-top:3px solid '+(done?'var(--green)':mod.color)+';cursor:pointer;';
    var bc='module-status-badge '+(done?'completed-badge':'badge-mandatory'),bt=done?t('completed_badge'):t('mandatory_badge');
    card.innerHTML='<div class="'+bc+'">'+bt+'</div>'
      +'<div class="module-icon">'+mod.icon+'</div>'
      +'<div class="module-info"><span class="module-num">'+mod.label[L].split('—')[0].trim()+'</span>'
      +'<h3 class="module-title">'+mod.title[L]+'</h3>'
      +'<p class="module-desc">'+mod.desc[L]+'</p></div>'
      +'<div class="module-footer"><div class="module-duration">⏱ '+mod.dur[L]+'</div>'
      +'<button class="btn-primary btn-module">'+(done?t('retry_btn'):t('start'))+'</button></div>';
    card.addEventListener('click',function(){startModule(id);});
    card.querySelector('.btn-module').addEventListener('click',function(e){e.stopPropagation();startModule(id);});
    grid.appendChild(card);
  });
}

function updateProgress(ids){
  var done=(ids||[]).filter(function(id){var p=getProg(id);return p&&(p.completed===true||p.completed==='true'||p.completed==='t');}).length;
  var total=(ids||[]).length;var pct=total>0?Math.round(done/total*100):0;var circ=326.7;
  var f=$('progress-fill');if(f)f.style.width=pct+'%';
  var tx=$('progress-text');if(tx)tx.textContent=done+' / '+total+' Modules';
  var rg=$('ring-fill');if(rg)rg.style.strokeDashoffset=circ-(pct/100)*circ;
  var pe=$('dash-percent');if(pe)pe.textContent=pct+'%';
}

/* ─── MODULE CONTENT ─── */
function startModule(id){
  App.currentModule=id;
  $('mod-breadcrumb').textContent=M[id].label[currentLang];
  renderContent(id);showView('view-module');
  cloneAndBind('back-to-dash',showDashboard);
  cloneAndBind('go-to-sim-btn',function(){startSim(id);});
  applyLang();
}

function renderContent(id){
  var a=$('module-content-area'),L=currentLang;
  var warn=function(msg){return '<div class="content-card warn-card"><div class="warn-stripe"></div><div class="warn-body"><h3>⚠ '+(L==='el'?'Προειδοποίηση':'Warning')+'</h3><p>'+msg+'</p></div></div>';};
  if(id===1)a.innerHTML=warn(L==='el'?'Πριν επιχειρήσετε να σβήσετε πυρκαγιά, ειδοποιήστε <strong>199</strong> και βεβαιωθείτε ότι υπάρχει ασφαλής έξοδος.':'Before fighting a fire, call <strong>199</strong> and ensure a safe exit.')
    +'<div class="content-card"><h3 class="content-title">🔥 '+(L==='el'?'Τρίγωνο Φωτιάς':'Fire Triangle')+'</h3><p>'+(L==='el'?'Καύσιμο + Οξυγόνο + Θερμότητα = Φωτιά. Αφαιρώντας ένα, σβήνει.':'Fuel + Oxygen + Heat = Fire. Remove one and it goes out.')+'</p>'
    +'<div class="fire-triangle"><div class="triangle-elem">🪵<span>'+(L==='el'?'Καύσιμο':'Fuel')+'</span></div><div class="triangle-plus">+</div><div class="triangle-elem">💨<span>'+(L==='el'?'Οξυγόνο':'Oxygen')+'</span></div><div class="triangle-plus">+</div><div class="triangle-elem">🌡<span>'+(L==='el'?'Θερμότητα':'Heat')+'</span></div><div class="triangle-equals">=</div><div class="triangle-elem fire-result">🔥<span>'+(L==='el'?'Φωτιά':'Fire')+'</span></div></div></div>'
    +'<div class="content-card pass-card"><h3 class="content-title">✅ '+(L==='el'?'Μέθοδος P.A.S.S.':'P.A.S.S. Method')+'</h3><div class="pass-steps">'
    +[['P','PULL',L==='el'?'Τραβήξτε':'Pull',L==='el'?'Τραβήξτε τον πείρο ασφάλειας.':'Pull the safety pin.'],['A','AIM',L==='el'?'Σκοπεύστε':'Aim',L==='el'?'Στοχεύστε στη βάση.':'Aim at the base.'],['S','SQUEEZE',L==='el'?'Πιέστε':'Squeeze',L==='el'?'Πιέστε αργά τη λαβή.':'Squeeze slowly.'],['S','SWEEP',L==='el'?'Σαρώστε':'Sweep',L==='el'?'Σαρώστε αριστερά-δεξιά.':'Sweep left to right.']].map(function(x){return'<div class="pass-step"><span class="pass-letter">'+x[0]+'</span><div class="pass-content"><strong>'+x[1]+' — '+x[2]+'</strong><p>'+x[3]+'</p></div></div>';}).join('')+'</div></div>';
  else if(id===2)a.innerHTML=warn(L==='el'?'Τα ΜΑΠ είναι η <strong>ΤΕΛΕΥΤΑΙΑ</strong> γραμμή άμυνας.':'PPE is the <strong>LAST</strong> line of defense.')
    +'<div class="content-card"><h3 class="content-title">🦺 '+(L==='el'?'Τύποι ΜΑΠ':'Types of PPE')+'</h3><div class="ppe-grid">'
    +[['⛑️',L==='el'?'Κράνος':'Helmet','EN 397'],['🥽',L==='el'?'Γυαλιά':'Goggles','EN 166'],['😷',L==='el'?'Μάσκα':'Mask','EN 149'],['🧤',L==='el'?'Γάντια':'Gloves','EN 388'],['🥾',L==='el'?'Μπότες':'Boots','EN ISO 20345'],['🦺',L==='el'?'Γιλέκο':'Hi-Vis','EN ISO 20471'],['🎧',L==='el'?'Ωτοασπίδες':'Ear Prot.','EN 352'],['🧥',L==='el'?'Ολόσωμη':'Overalls','EN 13034']].map(function(x){return'<div class="ppe-item"><div class="ppe-icon">'+x[0]+'</div><div class="ppe-name">'+x[1]+'</div><div class="ppe-std">'+x[2]+'</div></div>';}).join('')+'</div></div>';
  else if(id===3)a.innerHTML=warn(L==='el'?'Ηλεκτροπληξία θανατηφόρα από <strong>50V</strong>. ΠΟΤΕ χωρίς εξουσιοδότηση.':'Electric shock fatal from <strong>50V</strong>. NEVER without authorization.')
    +'<div class="content-card"><h3 class="content-title">🔒 '+(L==='el'?'Διαδικασία LOTO':'LOTO Procedure')+'</h3><div class="loto-steps">'
    +(L==='el'?[['1','Ειδοποίηση','Ενημερώστε όλους.'],['2','Αποσύνδεση','Απομονώστε πηγές ενέργειας.'],['3','Κλείδωμα','Κλειδώστε κάθε διακόπτη.'],['4','Επισήμανση','"ΜΗΝ ΕΚΚΙΝΗΣΕΤΕ"'],['5','Επαλήθευση','Μηδενική τάση με μετρητή.'],['6','Εκτέλεση','Εκτελέστε συντήρηση.']]:[['1','Notify','Inform all workers.'],['2','Disconnect','Isolate energy sources.'],['3','Lockout','Lock each isolator.'],['4','Tagout','"DO NOT START"'],['5','Verify','Check zero voltage.'],['6','Execute','Perform maintenance.']]).map(function(x){return'<div class="loto-step"><span class="loto-num">'+x[0]+'</span><div class="loto-content"><strong>'+x[1]+'</strong><p>'+x[2]+'</p></div></div>';}).join('')+'</div></div>';
  else if(id===4)a.innerHTML=warn(L==='el'?'Πτώσεις = <strong>κύρια αιτία θανάτου</strong> σε εργοτάξια. Πρόληψη για >2μ.':'Falls = <strong>leading cause of death</strong> on site. Prevention above 2m.')
    +'<div class="content-card"><h3 class="content-title">📏 '+(L==='el'?'Κανόνες Σκάλας':'Ladder Rules')+'</h3><div class="fire-classes">'
    +(L==='el'?[['📐','Γωνία 75°','Κανόνας 1:4'],['🤲','3 Σημεία','2 πόδια + 1 χέρι'],['🔍','Έλεγχος','Πριν κάθε χρήση'],['☁️','Καιρός','Σταματάτε >50km/h']]:[['📐','75° Angle','1:4 rule'],['🤲','3 Points','2 feet + 1 hand'],['🔍','Check','Before every use'],['☁️','Weather','Stop >50km/h']]).map(function(x){return'<div class="fire-class"><span style="font-size:1.5rem">'+x[0]+'</span><div><strong>'+x[1]+'</strong><br><small style="color:var(--dim)">'+x[2]+'</small></div></div>';}).join('')+'</div></div>';
  else if(id===5)a.innerHTML=warn(L==='el'?'Σε κάθε έκτακτη: <strong>1) Ασφάλεια χώρου 2) Κλήση 166 3) Πρώτες Βοήθειες</strong>.':'Every emergency: <strong>1) Scene safety 2) Call 166 3) First Aid</strong>.')
    +'<div class="content-card"><h3 class="content-title">🔤 DRSABC</h3><div class="pass-steps">'
    +(L==='el'?[['D','DANGER','Ασφάλεια χώρου πρώτα.'],['R','RESPONSE','Ανταπόκριση θύματος.'],['S','SHOUT','Ζητήστε βοήθεια.'],['A','AIRWAY','Ανοίξτε αεραγωγό.'],['B','BREATHING','Ελέγξτε αναπνοή.'],['C','CPR','30 συμπιέσεις + 2 εμφυσήσεις.']]:[['D','DANGER','Scene safety first.'],['R','RESPONSE','Check for response.'],['S','SHOUT','Call for help.'],['A','AIRWAY','Open airway.'],['B','BREATHING','Check breathing.'],['C','CPR','30 compressions + 2 breaths.']]).map(function(x){return'<div class="pass-step"><span class="pass-letter">'+x[0]+'</span><div class="pass-content"><strong>'+x[1]+'</strong><p>'+x[2]+'</p></div></div>';}).join('')+'</div></div>';
  else if(id===6)a.innerHTML=warn(L==='el'?'ΠΑΝΤΑ διαβάζετε το <strong>SDS</strong> πριν χειριστείτε χημική ουσία.':'ALWAYS read the <strong>SDS</strong> before handling any chemical.')
    +'<div class="content-card"><h3 class="content-title">🔷 '+(L==='el'?'Κύρια Σύμβολα GHS':'Main GHS Symbols')+'</h3><div class="ppe-grid">'
    +[['💀',L==='el'?'Τοξικό':'Toxic','GHS06'],['🔥',L==='el'?'Εύφλεκτο':'Flammable','GHS02'],['💥',L==='el'?'Εκρηκτικό':'Explosive','GHS01'],['🧪',L==='el'?'Διαβρωτικό':'Corrosive','GHS05'],['⚠️',L==='el'?'Επιβλαβές':'Harmful','GHS07'],['🫁',L==='el'?'Αναπνευστικό':'Respiratory','GHS08'],['🌊',L==='el'?'Περιβαλλοντικό':'Environmental','GHS09'],['🧲',L==='el'?'Οξειδωτικό':'Oxidising','GHS03']].map(function(x){return'<div class="ppe-item"><div class="ppe-icon">'+x[0]+'</div><div class="ppe-name">'+x[1]+'</div><div class="ppe-std">'+x[2]+'</div></div>';}).join('')+'</div></div>';
}

/* ─── SIMULATION ─── */
function startSim(id){
  var mod=M[id];App.currentModule=id;
  App.sim.scenarios=mod.sim.slice();App.sim.idx=0;
  $('sim-breadcrumb').textContent=mod.label[currentLang];
  $('sim-intro-title').textContent=mod.simTitle[currentLang];
  $('sim-intro-desc').textContent=mod.simDesc[currentLang];
  $('sim-container').innerHTML='';$('sim-feedback').classList.add('hidden');$('sim-complete').classList.add('hidden');
  showView('view-simulation');
  cloneAndBind('back-to-module',function(){startModule(id);});
  renderSim();applyLang();
}
function renderSim(){
  var c=$('sim-container'),s=App.sim.scenarios[App.sim.idx];if(!s)return;
  $('sim-feedback').classList.add('hidden');c.innerHTML='';
  var L=currentLang;
  var div=document.createElement('div');div.className='sim-scenario';
  div.innerHTML='<div class="sim-scenario-header"><span class="sim-step-badge">'+s.title[L]+'</span><span class="sim-scenario-title">'+t('correct_action')+'</span></div>'
    +'<div class="sim-fire-scene"><div class="sim-fire-icon">'+s.icon+'</div><div class="sim-fire-desc"><strong>'+s.type[L]+'</strong> '+s.desc[L]+'</div></div>'
    +'<div class="sim-options">'+s.opts.map(function(o){return'<button class="sim-option" data-id="'+o.id+'"><span class="sim-option-icon">'+o.icon+'</span><span class="sim-option-name">'+(o.name[L]||o.name.el)+'</span><span class="sim-option-classes">'+(o.sub||'')+'</span></button>';}).join('')+'</div>';
  c.appendChild(div);
  div.querySelectorAll('.sim-option').forEach(function(btn){btn.addEventListener('click',function(){handleSimPick(btn,s);});});
}
function handleSimPick(btn,s){
  var ok=btn.dataset.id===s.correct,fb=$('sim-feedback');
  $all('.sim-option').forEach(function(b){b.disabled=true;b.style.pointerEvents='none';if(b.dataset.id===s.correct)b.classList.add('correct');});
  btn.classList.add(ok?'correct':'wrong');
  fb.className='sim-feedback '+(ok?'feedback-ok':'feedback-err');fb.innerHTML=ok?s.ok[currentLang]:s.err[currentLang];fb.classList.remove('hidden');
  setTimeout(function(){App.sim.idx++;App.sim.idx<App.sim.scenarios.length?renderSim():finishSim();},2600);
}
function finishSim(){
  $('sim-container').innerHTML='';$('sim-feedback').classList.add('hidden');$('sim-complete').classList.remove('hidden');
  cloneAndBind('go-to-quiz-btn',function(){startQuiz(App.currentModule);});applyLang();
}

/* ─── QUIZ ─── */
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=a[i];a[i]=a[j];a[j]=tmp;}return a;}
function startQuiz(id){
  App.currentModule=id;
  App.quiz.questions=shuffle(M[id].quiz.slice());App.quiz.idx=0;App.quiz.score=0;App.quiz.answers=[];
  $('quiz-breadcrumb').textContent=M[id].label[currentLang];
  $('popup-overlay').classList.add('hidden');$('quiz-popup').classList.add('hidden');
  showView('view-quiz');
  cloneAndBind('back-to-sim',function(){startSim(id);});
  renderQ();applyLang();
}
function renderQ(){
  var q=App.quiz.questions[App.quiz.idx],total=App.quiz.questions.length,cur=App.quiz.idx+1;
  var lets=['Α','Β','Γ','Δ'];
  $('quiz-q-counter').textContent=t('question')+' '+cur+' / '+total;
  $('quiz-q-num').textContent=t('question')+' '+cur;
  $('quiz-question').textContent=q.q[currentLang];
  $('quiz-progress-bar').style.width=((cur-1)/total*100)+'%';
  $('quiz-options').innerHTML=(q.opts[currentLang]||q.opts.el).map(function(o,i){return'<button class="quiz-option" data-i="'+i+'"><span class="option-letter">'+lets[i]+'</span><span>'+o+'</span></button>';}).join('');
  $all('.quiz-option').forEach(function(b){b.addEventListener('click',function(){handleAns(parseInt(b.dataset.i),q);});});
}
function handleAns(idx,q){
  var ok=idx===q.correct,btns=$all('.quiz-option');
  $('quiz-progress-bar').style.width=((App.quiz.idx+1)/App.quiz.questions.length*100)+'%';
  btns.forEach(function(b){b.disabled=true;b.classList.add('disabled');});
  App.quiz.answers.push({q_index:App.quiz.idx,selected:idx,correct:q.correct});
  if(ok){btns[idx].classList.add('selected-correct');App.quiz.score++;setTimeout(nextQ,900);}
  else{btns[idx].classList.add('selected-wrong');btns[q.correct].classList.add('selected-correct');showPopup(q.exp[currentLang]||q.exp.el);}
}
function showPopup(exp){
  $('popup-explanation').innerHTML=exp;
  $('quiz-popup').classList.remove('hidden');$('popup-overlay').classList.remove('hidden');
  var ov=$('popup-overlay');
  function close(){$('quiz-popup').classList.add('hidden');ov.classList.add('hidden');ov.removeEventListener('click',close);nextQ();}
  cloneAndBind('popup-next-btn',close);ov.addEventListener('click',close);
}
function nextQ(){App.quiz.idx++;App.quiz.idx<App.quiz.questions.length?renderQ():finishQuiz();}
function finishQuiz(){
  var total=App.quiz.questions.length,score=App.quiz.score;
  var pct=Math.round(score/total*100),passed=pct>=80;
  API.attempt(M[App.currentModule].code,pct,App.quiz.answers)
  .then(function(){return API.me();})
  .then(function(u){App.user=u;})
  .catch(function(e){console.warn('Save failed:',e.message);})
  .finally(function(){showResults(passed,pct,score,total);});
}

/* ─── RESULTS ─── */
function showResults(passed,pct,score,total){
  showView('view-results');
  var mod=M[App.currentModule];
  if(!passed){
    $('results-fail').classList.remove('hidden');$('results-pass').classList.add('hidden');
    $('fail-score').textContent=pct+'% ('+score+'/'+total+')';
    cloneAndBind('retry-btn',function(){startQuiz(App.currentModule);});
    cloneAndBind('retry-back-btn',showDashboard);
  }else{
    $('results-fail').classList.add('hidden');$('results-pass').classList.remove('hidden');
    $('pass-score').textContent=pct+'% ('+score+'/'+total+')';
    var dateStr=new Date().toLocaleDateString(currentLang==='el'?'el-GR':'en-GB',{day:'2-digit',month:'long',year:'numeric'});
    var expiry=new Date();expiry.setFullYear(expiry.getFullYear()+1);
    var expiryStr=expiry.toLocaleDateString(currentLang==='el'?'el-GR':'en-GB',{day:'2-digit',month:'long',year:'numeric'});
    $('cert-name').textContent=App.user.full_name;
    $('cert-score').textContent=pct+'%';
    $('cert-date').textContent=dateStr;
    $('cert-emp-id').textContent=App.user.employee_id||App.user.email||'—';
    $('cert-module-name').textContent=mod.certName[currentLang];
    $('cert-standard').textContent=mod.certStd[currentLang];
    var exEl=$('cert-expiry');if(exEl)exEl.textContent=expiryStr;
    cloneAndBind('pdf-btn',downloadPDF);
    cloneAndBind('back-dash-btn',showDashboard);
  }
  applyLang();
}

/* ─── PDF ─── */
function downloadPDF(){
  var cert=$('certificate');if(!cert)return;
  var btn=$('pdf-btn');if(btn){btn.disabled=true;btn.textContent=t('generating_pdf');}
  html2canvas(cert,{scale:2,useCORS:true,backgroundColor:document.body.classList.contains('light')?'#fef9e0':'#1a1400'})
  .then(function(canvas){
    var jsPDF=window.jspdf&&window.jspdf.jsPDF;if(!jsPDF)return;
    var pdf=new jsPDF('landscape','mm','a4');
    var pw=pdf.internal.pageSize.getWidth(),ph=pdf.internal.pageSize.getHeight();
    var ratio=Math.min(pw/canvas.width*10,ph/canvas.height*10);
    var fw=canvas.width*ratio/10,fh=canvas.height*ratio/10;
    pdf.addImage(canvas.toDataURL('image/png'),'PNG',(pw-fw)/2,(ph-fh)/2,fw,fh);
    pdf.save('SafeStep-Certificate-'+App.currentModule+'.pdf');
  })
  .catch(function(e){console.error(e);})
  .finally(function(){if(btn){btn.disabled=false;btn.textContent='📄 ΑΠΟΘΗΚΕΥΣΗ PDF';}});
}

/* ─── LEADERBOARD ─── */
function showLeaderboard(){
  showView('view-leaderboard');
  cloneAndBind('lb-back-btn',showDashboard);
  applyLang();
  var tbody=$('lb-tbody');
  tbody.innerHTML='<tr><td colspan="5" style="text-align:center;color:var(--faint);padding:2rem">Φόρτωση...</td></tr>';
  api('GET','/api/progress/leaderboard').then(function(data){
    tbody.innerHTML='';
    var medals=['🥇','🥈','🥉'];
    data.forEach(function(row,i){
      var isMe=App.user&&row.id===App.user.id;
      var tr=document.createElement('tr');
      if(isMe)tr.className='lb-me';
      tr.innerHTML='<td><span class="lb-rank '+(i<3?['gold','silver','bronze'][i]:'')+'">'+(i<3?medals[i]:i+1)+'</span></td>'
        +'<td><div class="lb-name">'+row.full_name+(isMe?' <span style="color:var(--yellow);font-size:.75rem">(εσείς)</span>':'')+'</div><div class="lb-dept">'+(row.department||'—')+'</div></td>'
        +'<td style="color:var(--dim);font-size:.8rem">'+(row.department||'—')+'</td>'
        +'<td><span class="lb-modules">'+row.completed_count+'</span><span style="color:var(--faint);font-size:.75rem">/6</span></td>'
        +'<td><span class="lb-score">'+row.avg_score+'%</span></td>';
      tbody.appendChild(tr);
    });
    if(!data.length)tbody.innerHTML='<tr><td colspan="5" style="text-align:center;color:var(--faint);padding:2rem">Κανένα αποτέλεσμα.</td></tr>';
  }).catch(function(){tbody.innerHTML='<tr><td colspan="5" style="color:var(--red);text-align:center;padding:2rem">Σφάλμα φόρτωσης.</td></tr>';});
}

/* ─── PROFILE ─── */
function showProfile(){
  showView('view-profile');
  cloneAndBind('profile-back-btn',showDashboard);
  applyLang();
  cloneAndBind('pass-save-btn',function(){
    var cur=($('pass-current').value||'').trim(),nw=($('pass-new').value||'').trim();
    $('pass-msg').classList.add('hidden');$('pass-err').classList.add('hidden');
    api('POST','/api/auth/change-password',{current_password:cur,new_password:nw})
    .then(function(){showOk('pass-msg',t('pass_changed'));$('pass-current').value='';$('pass-new').value='';})
    .catch(function(e){showErr('pass-err',e.message);});
  });
  renderProfileCerts();
}

function renderProfileCerts(){
  var list=$('certs-list');if(!list)return;
  var progress=(App.user&&App.user.progress||[]).filter(function(p){return p.completed===true||p.completed==='true'||p.completed==='t';});
  if(!progress.length){list.innerHTML='<p style="color:var(--faint);font-size:.9rem">'+t('no_certs')+'</p>';return;}
  list.innerHTML='';
  progress.forEach(function(p){
    var mod=M[p.module_id];if(!mod)return;
    var issued=p.completed_at?new Date(p.completed_at):new Date();
    var expiry=new Date(issued);expiry.setFullYear(expiry.getFullYear()+1);
    var now=new Date();var daysLeft=Math.ceil((expiry-now)/(1000*60*60*24));
    var exClass,exText;
    if(daysLeft<0){exClass='expiry-expired';exText=t('cert_expired');}
    else if(daysLeft<60){exClass='expiry-soon';exText=t('cert_expires_soon')+' ('+daysLeft+' μέρες)';}
    else{exClass='expiry-valid';exText=t('cert_valid')+' → '+expiry.toLocaleDateString('el-GR');}
    var item=document.createElement('div');item.className='cert-item';
    item.innerHTML='<div><div class="cert-item-name">'+mod.icon+' '+mod.title[currentLang]+'</div>'
      +'<div class="cert-item-date">'+issued.toLocaleDateString('el-GR')+'</div></div>'
      +'<div style="display:flex;align-items:center;gap:.75rem;flex-wrap:wrap">'
      +'<span class="cert-item-score">'+Number(p.best_score)+'%</span>'
      +'<span class="cert-item-expiry '+exClass+'">'+exText+'</span>'
      +'<button class="btn-primary" style="padding:.35rem .9rem;font-size:.75rem" data-mid="'+p.module_id+'">📄 PDF</button>'
      +'</div>';
    var pdfBtn=item.querySelector('button[data-mid]');
    if(pdfBtn)pdfBtn.addEventListener('click',function(){openProfileCert(p.module_id,Number(p.best_score),issued);});
    list.appendChild(item);
  });
}

function openProfileCert(moduleId,score,issued){
  var mod=M[moduleId];if(!mod)return;
  var viewer=$('cert-viewer');if(!viewer)return;
  viewer.classList.remove('hidden');
  var dateStr=issued.toLocaleDateString(currentLang==='el'?'el-GR':'en-GB',{day:'2-digit',month:'long',year:'numeric'});
  var expiry=new Date(issued);expiry.setFullYear(expiry.getFullYear()+1);
  var expiryStr=expiry.toLocaleDateString(currentLang==='el'?'el-GR':'en-GB',{day:'2-digit',month:'long',year:'numeric'});
  $('pcert-name').textContent=App.user.full_name;
  $('pcert-score').textContent=score+'%';
  $('pcert-date').textContent=dateStr;
  $('pcert-empid').textContent=App.user.employee_id||App.user.email||'—';
  $('pcert-module').textContent=mod.certName[currentLang];
  $('pcert-std').textContent=mod.certStd[currentLang];
  $('pcert-expiry').textContent=expiryStr;
  cloneAndBind('pcert-pdf-btn',function(){
    var cert=$('profile-certificate');if(!cert)return;
    var btn=$('pcert-pdf-btn');if(btn){btn.disabled=true;btn.textContent='Δημιουργία...';}
    html2canvas(cert,{scale:2,backgroundColor:document.body.classList.contains('light')?'#fef9e0':'#1a1400'})
    .then(function(canvas){
      var jsPDF=window.jspdf&&window.jspdf.jsPDF;if(!jsPDF)return;
      var pdf=new jsPDF('landscape','mm','a4');
      var pw=pdf.internal.pageSize.getWidth(),ph=pdf.internal.pageSize.getHeight();
      var ratio=Math.min(pw/canvas.width*10,ph/canvas.height*10);
      var fw=canvas.width*ratio/10,fh=canvas.height*ratio/10;
      pdf.addImage(canvas.toDataURL('image/png'),'PNG',(pw-fw)/2,(ph-fh)/2,fw,fh);
      pdf.save('SafeStep-'+mod.code+'.pdf');
    }).finally(function(){if(btn){btn.disabled=false;btn.textContent='📄 ΑΠΟΘΗΚΕΥΣΗ PDF';}});
  });
  viewer.scrollIntoView({behavior:'smooth',block:'start'});
}

/* ─── EXTRA CSS ─── */
(function(){
  var s=document.createElement('style');
  s.textContent='.badge-optional{background:var(--border2,#444);color:var(--dim)}.badge-mandatory{background:var(--yellow);color:#111}.result-actions{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;margin-top:1.5rem}@media print{body *{visibility:hidden}.certificate,.certificate *{visibility:visible}.certificate{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);max-width:680px;width:95%;page-break-inside:avoid;break-inside:avoid;border:2px solid #c9a800;background:white!important;box-shadow:none!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}.cert-name{color:#c9a800!important}.cert-org{color:#c9a800!important}}';
  document.head.appendChild(s);
})();

/* ─── INIT ─── */
document.addEventListener('DOMContentLoaded',function(){
  $all('.view').forEach(function(v){v.style.display='none';});
  $('app-header').classList.add('hidden');
  applyTheme();
  API.me().then(function(user){
    App.user=user;
    enterApp();
  }).catch(function(){
    initJobPicker();
  });
});
