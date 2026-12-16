export type NavLink = { href: string; label: string };
export type NavColumn = { title: string; links: NavLink[] };

export const modernTreatmentColumns: NavColumn[] = [
  {
    title: "Heart surgery",
    links: [
      { href: "/treatments/cardiology/heart-bypass-surgery", label: "CABG" },
      { href: "/treatments/cardiology/heart-valve-replacement", label: "Aortic and mitral valve" },
      { href: "/treatments/cardiology/tavr-tavi", label: "TAVI" },
      { href: "/treatments/vascular-surgery/evar", label: "EVAR for aortic aneurysm" },
      { href: "/treatments/cardiology/angioplasty", label: "Angioplasty (PTCA)" },
      { href: "/treatments/cardiology/icd-implantation", label: "ICD / AICD" },
      { href: "/treatments/cardiology/crt-device-implantation", label: "CRT-D" },
      { href: "/treatments/cardiology/electrophysiology-study", label: "Electrophysiology study" },
      { href: "/treatments/cardiology/cardiac-radiofrequency-ablation", label: "Cardiac ablation" },
      { href: "/treatments/cardiology/digital-subtraction-angiography", label: "DSA test" },
    ],
  },
  {
    title: "Paediatric heart",
    links: [
      { href: "/treatments/cardiology/asd-closure", label: "ASD closure" },
      { href: "/treatments/cardiology/vsd-closure", label: "VSD closure" },
      { href: "/treatments/cardiology/tof-repair", label: "Tetralogy of Fallot" },
      { href: "/treatments/cardiology/pda-ligation", label: "PDA ligation" },
      { href: "/treatments/cardiology/arterial-switch-operation", label: "Arterial switch" },
      { href: "/treatments/pediatric-surgery/pediatric-heart-surgery", label: "Paediatric heart overview" },
    ],
  },
  {
    title: "Neurosurgery",
    links: [
      { href: "/treatments/neurosurgery/brain-tumour-treatment", label: "Craniotomy for brain tumour" },
      { href: "/treatments/neurosurgery/brainstem-glioma", label: "Brainstem glioma" },
      { href: "/treatments/neurosurgery/vp-shunt-surgery", label: "VP shunt" },
      { href: "/treatments/neurosurgery/transsphenoidal-pituitary-surgery", label: "Endoscopic pituitary surgery" },
      { href: "/treatments/neurosurgery/epilepsy-treatment", label: "Epilepsy surgery" },
      { href: "/treatments/neurosurgery/vagus-nerve-stimulation", label: "Vagus nerve stimulation" },
      { href: "/treatments/neurosurgery/deep-brain-stimulation", label: "DBS for Parkinson’s" },
      { href: "/treatments/oncology/cyberknife-treatment", label: "CyberKnife" },
      { href: "/treatments/neurosurgery/brachial-plexus-surgery", label: "Brachial plexus" },
    ],
  },
  {
    title: "Spine",
    links: [
      { href: "/treatments/spine-surgery/lumbar-laminectomy", label: "Spine decompression" },
      { href: "/treatments/spine-surgery/lumbar-discectomy", label: "Discectomy" },
      { href: "/treatments/spine-surgery/acdf-surgery", label: "ACDF" },
      { href: "/treatments/spine-surgery/disc-replacement-surgery", label: "Cervical disc replacement" },
      { href: "/treatments/spine-surgery/tlif-surgery", label: "TLIF" },
      { href: "/treatments/spine-surgery/spinal-fusion-surgery", label: "Spine fusion" },
      { href: "/treatments/spine-surgery/minimally-invasive-spine-surgery", label: "Minimally invasive spine surgery" },
    ],
  },
  {
    title: "Cancer",
    links: [
      { href: "/treatments/oncology/breast-cancer-surgery", label: "Breast cancer" },
      { href: "/treatments/oncology/breast-conserving-surgery", label: "Breast conserving surgery" },
      { href: "/treatments/oncology/modified-radical-mastectomy", label: "Modified radical mastectomy" },
      { href: "/treatments/urology/prostate-cancer-surgery", label: "Prostate cancer" },
      { href: "/treatments/urology/turp", label: "TURP" },
      { href: "/treatments/pulmonology/lobectomy", label: "Lobectomy" },
      { href: "/treatments/gastroenterology/colorectal-surgery", label: "Colectomy" },
      { href: "/treatments/haematology/leukaemia", label: "Leukaemia" },
      { href: "/treatments/oncology/chemotherapy", label: "Chemotherapy" },
      { href: "/treatments/oncology/immunotherapy", label: "Immunotherapy" },
      { href: "/treatments/oncology/car-t-cell-therapy", label: "CAR-T" },
      { href: "/treatments/oncology/proton-therapy", label: "Proton therapy" },
    ],
  },
  {
    title: "Transplant",
    links: [
      { href: "/treatments/organ-transplant/kidney-transplant", label: "Kidney transplant" },
      { href: "/treatments/organ-transplant/liver-transplant", label: "Liver transplant" },
      { href: "/treatments/organ-transplant/corneal-transplant", label: "Corneal transplant" },
      { href: "/treatments/cosmetic-surgery/hair-transplant", label: "Hair transplant" },
      { href: "/treatments/organ-transplant/bone-marrow-transplant", label: "Bone marrow transplant" },
      { href: "/treatments/haematology/autologous-bone-marrow-transplant", label: "Autologous transplant" },
      { href: "/treatments/haematology/allogeneic-bone-marrow-transplant", label: "Full match transplant" },
      { href: "/treatments/haematology/haploidentical-stem-cell-transplant", label: "Half match transplant" },
      { href: "/treatments/organ-transplant/heart-transplant", label: "Heart transplant" },
      { href: "/treatments/organ-transplant/lung-transplant", label: "Lung transplant" },
      { href: "/treatments/organ-transplant/intestinal-transplant", label: "Intestinal transplant" },
    ],
  },
  {
    title: "Orthopedics",
    links: [
      { href: "/treatments/orthopedics/knee-replacement-surgery", label: "Knee replacement" },
      { href: "/treatments/orthopedics/hip-replacement-surgery", label: "Hip replacement" },
      { href: "/treatments/orthopedics/bilateral-hip-replacement", label: "Bilateral hip replacement" },
      { href: "/treatments/orthopedics/acl-reconstruction", label: "ACL surgery" },
      { href: "/treatments/orthopedics/meniscus-repair", label: "Meniscus repair" },
      { href: "/treatments/orthopedics/shoulder-arthroscopy", label: "Shoulder arthroscopy" },
      { href: "/treatments/orthopedics/rotator-cuff-repair", label: "Rotator cuff repair" },
      { href: "/treatments/orthopedics/shoulder-replacement", label: "Shoulder replacement" },
      { href: "/treatments/orthopedics/ankle-replacement", label: "Ankle replacement" },
      { href: "/treatments/orthopedics/limb-lengthening", label: "Limb lengthening" },
    ],
  },
  {
    title: "Other",
    links: [
      { href: "/treatments/ivf-fertility/ivf-treatment", label: "IVF" },
      { href: "/treatments/bariatric-surgery/sleeve-gastrectomy", label: "Weight-loss surgery" },
      { href: "/treatments/endocrinology/type-2-diabetes", label: "Diabetes treatment" },
      { href: "/treatments/cardiology/aortic-root-replacement", label: "Aortic root replacement" },
      { href: "/treatments/vascular-surgery/aortic-arch-repair", label: "Aortic arch repair" },
      { href: "/cost", label: "All treatment costs" },
      { href: "/best-hospitals-in-india", label: "How to choose a hospital" },
    ],
  },
];

export const ayurvedaColumns: NavColumn[] = [
  {
    title: "Neurology and recovery",
    links: [
      { href: "/treatments/ayurveda/ayurveda-neurology-support", label: "Parkinson’s, dystrophy, autism, migraine" },
      { href: "/treatments/ayurveda/ayurveda-stroke-rehabilitation", label: "Stroke rehabilitation" },
    ],
  },
  {
    title: "Pain",
    links: [
      { href: "/treatments/ayurveda/ayurveda-joint-pain", label: "Knee, arthritis, Janubasti" },
      { href: "/treatments/ayurveda/ayurveda-back-pain", label: "Back pain and Kativasti" },
    ],
  },
  {
    title: "Eyes, metabolism, hormones",
    links: [
      { href: "/treatments/ayurveda/ayurveda-eye-care", label: "Glaucoma, retina, macular disease" },
      { href: "/treatments/ayurveda/ayurveda-metabolism", label: "Weight, diabetes, gastritis" },
      { href: "/treatments/ayurveda/ayurveda-hormonal-balance", label: "PCOD, fertility, erectile dysfunction" },
      { href: "/treatments/ayurveda/ayurveda-stress-care", label: "Stress, sleep, Shirodhara" },
    ],
  },
];

export const costColumns: NavColumn[] = [
  {
    title: "Cardiac surgery cost",
    links: [
      { href: "/cost/icd-implantation-cost-in-india", label: "ICD / AICD" },
      { href: "/cost/heart-valve-replacement-cost-in-india", label: "Aortic valve replacement" },
      { href: "/cost/heart-bypass-cost-in-india", label: "CABG" },
      { href: "/cost/crt-device-implantation-cost-in-india", label: "CRT-D" },
      { href: "/cost/evar-cost-in-india", label: "EVAR" },
      { href: "/cost/heart-valve-replacement-cost-in-india", label: "Mitral valve replacement" },
      { href: "/cost/angioplasty-cost-in-india", label: "PTCA" },
    ],
  },
  {
    title: "Hematology cost",
    links: [
      { href: "/cost/autologous-bone-marrow-transplant-cost-in-india", label: "Autologous transplant" },
      { href: "/cost/allogeneic-bone-marrow-transplant-cost-in-india", label: "Full match and unrelated donor" },
      { href: "/cost/haploidentical-stem-cell-transplant-cost-in-india", label: "Half match transplant" },
    ],
  },
  {
    title: "Neurosurgery cost",
    links: [
      { href: "/cost/brain-tumour-surgery-cost-in-india", label: "Craniotomy" },
      { href: "/cost/deep-brain-stimulation-cost-in-india", label: "Deep brain stimulation" },
      { href: "/cost/epilepsy-surgery-cost-in-india", label: "Epilepsy surgery" },
      { href: "/cost/transsphenoidal-pituitary-surgery-cost-in-india", label: "Transsphenoidal surgery" },
      { href: "/cost/vagus-nerve-stimulation-cost-in-india", label: "Vagus nerve stimulation" },
      { href: "/cost/vp-shunt-surgery-cost-in-india", label: "VP shunt" },
    ],
  },
  {
    title: "Paediatric cardiac cost",
    links: [
      { href: "/cost/arterial-switch-operation-cost-in-india", label: "Arterial switch" },
      { href: "/cost/asd-closure-cost-in-india", label: "ASD closure" },
      { href: "/cost/tof-repair-cost-in-india", label: "Tetralogy of Fallot" },
      { href: "/cost/vsd-closure-cost-in-india", label: "VSD closure" },
    ],
  },
  {
    title: "Cancer cost",
    links: [
      { href: "/cost/breast-conserving-surgery-cost-in-india", label: "Breast conserving surgery" },
      { href: "/cost/colorectal-surgery-cost-in-india", label: "Colectomy" },
      { href: "/cost/lobectomy-cost-in-india", label: "Lobectomy" },
      { href: "/cost/modified-radical-mastectomy-cost-in-india", label: "Modified radical mastectomy" },
      { href: "/cost/prostate-cancer-surgery-cost-in-india", label: "Prostatectomy" },
      { href: "/cost/turp-cost-in-india", label: "TURP" },
      { href: "/cost/chemotherapy-cost-in-india", label: "Chemotherapy" },
      { href: "/cost/immunotherapy-cost-in-india", label: "Immunotherapy" },
      { href: "/cost/cyberknife-treatment-cost-in-india", label: "CyberKnife" },
    ],
  },
  {
    title: "Orthopedic and spine cost",
    links: [
      { href: "/cost/acl-reconstruction-cost-in-india", label: "ACL surgery" },
      { href: "/cost/bilateral-hip-replacement-cost-in-india", label: "Bilateral hip replacement" },
      { href: "/cost/bilateral-knee-replacement-cost-in-india", label: "Bilateral knee replacement" },
      { href: "/cost/meniscus-repair-cost-in-india", label: "Meniscus repair" },
      { href: "/cost/rotator-cuff-repair-cost-in-india", label: "Rotator cuff repair" },
      { href: "/cost/shoulder-arthroscopy-cost-in-india", label: "Shoulder arthroscopy" },
      { href: "/cost/hip-replacement-cost-in-india", label: "Hip replacement" },
      { href: "/cost/knee-replacement-cost-in-india", label: "Knee replacement" },
      { href: "/cost/tlif-surgery-cost-in-india", label: "TLIF" },
      { href: "/cost/acdf-surgery-cost-in-india", label: "ACDF" },
      { href: "/cost/lumbar-discectomy-cost-in-india", label: "Discectomy" },
      { href: "/cost/disc-replacement-surgery-cost-in-india", label: "Disc replacement" },
    ],
  },
  {
    title: "Transplant cost",
    links: [
      { href: "/cost/corneal-transplant-cost-in-india", label: "Corneal transplant" },
      { href: "/cost/heart-transplant-cost-in-india", label: "Heart transplant" },
      { href: "/cost/kidney-transplant-cost-in-india", label: "Kidney transplant" },
      { href: "/cost/liver-transplant-cost-in-india", label: "Liver transplant" },
      { href: "/cost/lung-transplant-cost-in-india", label: "Lung transplant" },
    ],
  },
];

export const featuredPatientCountries = [
  "kenya",
  "tanzania",
  "ethiopia",
  "uzbekistan",
  "oman",
  "nigeria",
  "uganda",
  "azerbaijan",
  "kyrgyzstan",
  "bangladesh",
  "mozambique",
  "iraq",
  "uk",
  "cameroon",
  "yemen",
  "kazakhstan",
  "saudi-arabia",
  "algeria",
];
