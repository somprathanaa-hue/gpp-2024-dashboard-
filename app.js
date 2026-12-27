(() => {
  "use strict";

  const PASTEL_PALETTE = [
    "#a8e6cf", "#ffd3b6", "#ffaaa5", "#dcedc1", "#b5ead7",
    "#c7ceea", "#ffdac1", "#e2f0cb", "#f3b0c3", "#97c1a9",
    "#abdee6", "#cbaacb", "#ffffb5", "#f6eac2", "#ffccb6",
    "#cce2cb", "#b6cfb6", "#ffc5bf", "#d4f0f0", "#eceae4"
  ];

  const DOUGHNUT_NEON_L2_MAP = {
    "Services": { color: "#45e8f8", hover: "#73f0fc", glow: "rgba(0, 229, 255, 0.72)" },
    "Industrial": { color: "#ffe95c", hover: "#fff18c", glow: "rgba(255, 225, 64, 0.68)" },
    "Agriculture, forestry and fishing": { color: "#ff6eb4", hover: "#ff94c8", glow: "rgba(255, 45, 160, 0.72)" }
  };

  const DOUGHNUT_NEON_PALETTE = [
    { color: "#45e8f8", hover: "#73f0fc", glow: "rgba(0, 229, 255, 0.72)" },
    { color: "#ffe95c", hover: "#fff18c", glow: "rgba(255, 225, 64, 0.68)" },
    { color: "#ff6eb4", hover: "#ff94c8", glow: "rgba(255, 45, 160, 0.72)" },
    { color: "#3bf2b8", hover: "#6ef7cb", glow: "rgba(56, 242, 189, 0.68)" },
    { color: "#689eff", hover: "#92baff", glow: "rgba(104, 158, 255, 0.68)" },
    { color: "#ff9661", hover: "#ffb28a", glow: "rgba(255, 150, 97, 0.68)" },
    { color: "#a5f054", hover: "#bef582", glow: "rgba(165, 240, 84, 0.68)" },
    { color: "#c97cff", hover: "#d9a3ff", glow: "rgba(201, 124, 255, 0.68)" },
    { color: "#2de0d6", hover: "#66ebe4", glow: "rgba(45, 224, 214, 0.68)" },
    { color: "#ffc23b", hover: "#ffd470", glow: "rgba(255, 194, 59, 0.68)" },
    { color: "#ff6b8b", hover: "#ff94ab", glow: "rgba(255, 107, 139, 0.68)" },
    { color: "#4ab8ff", hover: "#7dcaff", glow: "rgba(74, 184, 255, 0.68)" },
    { color: "#62e66e", hover: "#8ef096", glow: "rgba(98, 230, 110, 0.68)" },
    { color: "#ee75f0", hover: "#f49ef5", glow: "rgba(238, 117, 240, 0.68)" },
    { color: "#ffda47", hover: "#ffe57a", glow: "rgba(255, 218, 71, 0.68)" },
    { color: "#36e2f5", hover: "#6eeaf8", glow: "rgba(54, 226, 245, 0.68)" },
    { color: "#ff7a70", hover: "#ffa19a", glow: "rgba(255, 122, 112, 0.68)" },
    { color: "#808eff", hover: "#a6b0ff", glow: "rgba(128, 142, 255, 0.68)" },
    { color: "#b6f065", hover: "#cbf590", glow: "rgba(182, 240, 101, 0.68)" },
    { color: "#f78ae0", hover: "#faaee9", glow: "rgba(247, 138, 224, 0.68)" }
  ];

  const REGION_TH = {
    "NORTHEASTERN": "ภาคตะวันออกเฉียงเหนือ",
    "NORTHERN": "ภาคเหนือ",
    "SOUTHERN": "ภาคใต้",
    "EASTERN": "ภาคตะวันออก",
    "WESTERN": "ภาคตะวันตก",
    "CENTRAL": "ภาคกลาง",
    "BANGKOK AND VICINITIES": "กรุงเทพฯ และปริมณฑล"
  };

  const PROVINCE_TH = {
    "0101": "ขอนแก่น", "0102": "อุดรธานี", "0103": "เลย", "0104": "หนองคาย",
    "0105": "มุกดาหาร", "0106": "นครพนม", "0107": "สกลนคร", "0108": "กาฬสินธุ์",
    "0109": "นครราชสีมา", "0110": "ชัยภูมิ", "0111": "ยโสธร", "0112": "อุบลราชธานี",
    "0113": "ร้อยเอ็ด", "0114": "บุรีรัมย์", "0115": "สุรินทร์", "0116": "มหาสารคาม",
    "0117": "ศรีสะเกษ", "0118": "หนองบัวลำภู", "0119": "อำนาจเจริญ", "0120": "บึงกาฬ",
    "0201": "เชียงใหม่", "0202": "ลำปาง", "0203": "อุตรดิตถ์", "0204": "แม่ฮ่องสอน",
    "0205": "เชียงราย", "0206": "แพร่", "0207": "ลำพูน", "0208": "น่าน",
    "0209": "พะเยา", "0210": "นครสวรรค์", "0211": "พิษณุโลก", "0212": "กำแพงเพชร",
    "0213": "อุทัยธานี", "0214": "สุโขทัย", "0215": "ตาก", "0216": "พิจิตร", "0217": "เพชรบูรณ์",
    "0301": "ภูเก็ต", "0302": "สุราษฎร์ธานี", "0303": "ระนอง", "0304": "พังงา",
    "0305": "กระบี่", "0306": "ชุมพร", "0307": "นครศรีธรรมราช", "0308": "สงขลา",
    "0309": "สตูล", "0310": "ยะลา", "0311": "ตรัง", "0312": "นราธิวาส",
    "0313": "พัทลุง", "0314": "ปัตตานี",
    "0401": "ชลบุรี", "0402": "ฉะเชิงเทรา", "0403": "ระยอง", "0404": "ตราด",
    "0405": "จันทบุรี", "0406": "นครนายก", "0407": "ปราจีนบุรี", "0408": "สระแก้ว",
    "0501": "ราชบุรี", "0502": "กาญจนบุรี", "0503": "ประจวบคีรีขันธ์", "0504": "เพชรบุรี",
    "0505": "สุพรรณบุรี", "0506": "สมุทรสงคราม",
    "0601": "สระบุรี", "0602": "สิงห์บุรี", "0603": "ชัยนาท", "0604": "อ่างทอง",
    "0605": "ลพบุรี", "0606": "พระนครศรีอยุธยา",
    "0701": "กรุงเทพมหานคร", "0702": "สมุทรปราการ", "0703": "ปทุมธานี",
    "0704": "สมุทรสาคร", "0705": "นครปฐม", "0706": "นนทบุรี"
  };

  const SECTOR_TH = {
    "Agriculture": "ภาคเกษตรกรรม",
    "Agriculture, forestry and fishing": "เกษตรกรรม การป่าไม้ และการประมง",
    "Non-Agriculture": "ภาคนอกเกษตรกรรม",
    "Industrial": "ภาคอุตสาหกรรม",
    "Mining and quarrying": "เหมืองแร่และเหมืองหิน",
    "Manufacturing": "การผลิตอุตสาหกรรม",
    "Electricity, gas, steam and air conditioning supply": "ไฟฟ้า ก๊าซ ไอน้ำ และระบบปรับอากาศ",
    "Water supply; sewerage, waste management and remediation activities": "ประปา บำบัดน้ำเสีย และจัดการของเสีย",
    "Services": "ภาคบริการ",
    "Construction": "การก่อสร้าง",
    "Wholesale and retail trade and repair of motor vehicles and motorcycle": "ค้าส่ง ค้าปลีก และซ่อมยานยนต์",
    "Transportation and storage": "ขนส่งและสถานที่เก็บสินค้า",
    "Accommodation and food service activities": "ที่พักแรมและบริการด้านอาหาร",
    "Information and communication": "ข้อมูลข่าวสารและการสื่อสาร",
    "Financial and insurance activities": "กิจกรรมทางการเงินและการประกันภัย",
    "Real estate activities": "อสังหาริมทรัพย์",
    "Professional, scientific and technical activities": "วิชาชีพ วิทยาศาสตร์ และเทคนิค",
    "Administrative and support service activities": "การบริหารและบริการสนับสนุน",
    "Public administration and defence; compulsory social security": "บริหารราชการ ป้องกันประเทศ และประกันสังคม",
    "Education": "การศึกษา",
    "Human health and social work activities": "สุขภาพและงานสังคมสงเคราะห์",
    "Arts, entertainment and recreation": "ศิลปะ ความบันเทิง และนันทนาการ",
    "Other service activities": "บริการด้านอื่น ๆ"
  };

  const CLUSTER_TH = {
    "UPPER NORTHEASTERN SUBREGION 1": "กลุ่มจังหวัดภาคตะวันออกเฉียงเหนือตอนบน 1",
    "UPPER NORTHEASTERN SUBREGION 2": "กลุ่มจังหวัดภาคตะวันออกเฉียงเหนือตอนบน 2",
    "CENTRAL NORTHEASTERN SUBREGION": "กลุ่มจังหวัดภาคตะวันออกเฉียงเหนือตอนกลาง",
    "LOWER NORTHEASTERN SUBREGION 1": "กลุ่มจังหวัดภาคตะวันออกเฉียงเหนือตอนล่าง 1",
    "LOWER NORTHEASTERN SUBREGION 2": "กลุ่มจังหวัดภาคตะวันออกเฉียงเหนือตอนล่าง 2",
    "UPPER NORTHERN SUBREGION 1": "กลุ่มจังหวัดภาคเหนือตอนบน 1",
    "UPPER NORTHERN SUBREGION 2": "กลุ่มจังหวัดภาคเหนือตอนบน 2",
    "LOWER NORTHERN SUBREGION 1": "กลุ่มจังหวัดภาคเหนือตอนล่าง 1",
    "LOWER NORTHERN SUBREGION 2": "กลุ่มจังหวัดภาคเหนือตอนล่าง 2",
    "WEST COAST SOUTHERN SUBREGION": "กลุ่มจังหวัดภาคใต้ฝั่งอันดามัน",
    "EAST COAST SOUTHERN SUBREGION": "กลุ่มจังหวัดภาคใต้ฝั่งอ่าวไทย",
    "SOUTHERN BORDER SUBREGION": "กลุ่มจังหวัดภาคใต้ชายแดน",
    "EASTERN SUBREGION 1 (Eastern Economic Corridor : EEC)": "กลุ่มจังหวัดภาคตะวันออก 1 (EEC)",
    "EASTERN SUBREGION 2": "กลุ่มจังหวัดภาคตะวันออก 2",
    "UPPER CENTRAL SUBREGION": "กลุ่มจังหวัดภาคกลางตอนบน",
    "CENTER CENTRAL SUBREGION": "กลุ่มจังหวัดภาคกลางปริมณฑล",
    "LOWER CENTRAL SUBREGION 1": "กลุ่มจังหวัดภาคกลางตอนล่าง 1",
    "LOWER CENTRAL SUBREGION 2": "กลุ่มจังหวัดภาคกลางตอนล่าง 2",
    "Northern Economic Corridor : NEC": "ระเบียงเศรษฐกิจพิเศษภาคเหนือ (NEC)",
    "Northeastern Economic Corridor : NeEC": "ระเบียงเศรษฐกิจพิเศษภาคตะวันออกเฉียงเหนือ (NeEC)",
    "Central-Western Economic Corridor : CWEC": "ระเบียงเศรษฐกิจพิเศษภาคกลาง-ตะวันตก (CWEC)",
    "Southern Economic Corridor : SEC": "ระเบียงเศรษฐกิจพิเศษภาคใต้ (SEC)",
    "Special Border Economic Zone": "เขตพัฒนาเศรษฐกิจพิเศษชายแดน"
  };

  const MEMBER_NAME_FIX = {
    "CNAKHON RATCHASIMA": "NAKHON RATCHASIMA",
    "SA KEAW": "SA KAEW"
  };

  const VALUE_CHAIN_STAGES = [
    {
      id: "upstream",
      th: "ต้นน้ำ: เกษตรและทรัพยากร",
      en: "Upstream: Primary & Extraction",
      sectors: ["Agriculture, forestry and fishing", "Mining and quarrying"]
    },
    {
      id: "midstream",
      th: "กลางน้ำ: โรงงาน พลังงาน ก่อสร้าง",
      en: "Midstream: Mfg, Utilities & Const.",
      sectors: [
        "Manufacturing",
        "Electricity, gas, steam and air conditioning supply",
        "Water supply; sewerage, waste management and remediation activities",
        "Construction"
      ]
    },
    {
      id: "downstream",
      th: "ปลายน้ำ: การค้า ขนส่ง ท่องเที่ยว",
      en: "Downstream: Trade, Logistics & Tourism",
      sectors: [
        "Wholesale and retail trade and repair of motor vehicles and motorcycle",
        "Transportation and storage",
        "Accommodation and food service activities"
      ]
    },
    {
      id: "support",
      th: "บริการความรู้ การเงิน และภาครัฐ",
      en: "Knowledge, Finance & Public Services",
      sectors: [
        "Information and communication",
        "Financial and insurance activities",
        "Real estate activities",
        "Professional, scientific and technical activities",
        "Administrative and support service activities",
        "Public administration and defence; compulsory social security",
        "Education",
        "Human health and social work activities",
        "Arts, entertainment and recreation",
        "Other service activities"
      ]
    }
  ];

  const NESDC_INSIGHTS = {
    th: {
      whole_kingdom: {
        subtitle: "ภาพรวมระดับประเทศ ปี 2567 (2024p) และแนวโน้มเชิงโครงสร้าง 30 ปี (1995–2024p)",
        drivers: "เศรษฐกิจไทยปี 2024p ขยายตัวที่แท้จริง +2.9% (เร่งขึ้นจาก +2.2% ในปี 2023r) มูลค่า GDP 18,683,885 ล้านบาท (GDP ต่อหัว 266,103 บาท) นำโดยภาคบริการ (+4.1%) โดยเฉพาะสาขาที่พักแรมและบริการด้านอาหาร (+12.0%) และขนส่งฯ (+10.1%) ขณะที่ภาคอุตสาหกรรมพลิกขยายตัว +0.9% จากเหมืองแร่ (+9.8% น้ำมันดิบ) แม้สาขาการผลิตสินค้าอุตสาหกรรม (Mfg) ยังหดตัว (-0.3%) ส่วนภาคเกษตรชะลอเหลือ +1.9% จากปรากฏการณ์เอลนีโญที่กระทบข้าวเปลือก อ้อย ปาล์มน้ำมัน และยางพารา",
        highlights: "ตลอด 30 ปี (1995–2024p) Real CAGR ของไทยเฉลี่ย +2.79% ต่อปี โดยสาขา ICT โตเร็วสุด (+8.70%/ปี) สัดส่วนภาคบริการ (ราคาประจำปี) เพิ่มเป็น 61.7% ขณะที่สาขาการผลิตสินค้าอุตสาหกรรม (Mfg) ลดลงเหลือ 24.2% (มูลค่าที่แท้จริงยังต่ำกว่าปี 2019 อยู่ -2.3%) ด้านความเหลื่อมล้ำเชิงพื้นที่ ระยะห่าง GPP ต่อหัวสูงสุด-ต่ำสุดลดจากจุดสูงสุด 32.0 เท่า (ปี 2000) เหลือ 14.3 เท่า (2024p: ระยอง 956,135 vs นราธิวาส 66,785 บาท) และระดับภูมิภาคลดจาก 12.2 เท่า (1995) เหลือ 4.8 เท่า"
      },
      regions: {
        "07": {
          drivers: "สัดส่วน 47.3% ของ GDP (ใหญ่สุดในประเทศ) ขยายตัว +2.8% ในปี 2024p (ชะลอจาก +3.4% ปี 2023r) โดยภาคนอกเกษตร (99.5% ของภาค) โต +2.9% นำโดยขนส่งทางอากาศ (+11.6%), ICT (+7.9%), ที่พักแรมฯ (+7.0%), ค้าส่ง-ค้าปลีก (+4.6%) และการเงิน (+2.5%) แต่ภาค Mfg หดตัว -1.8% (เครื่องดื่ม กลั่นปิโตรเลียม เภสัชภัณฑ์ ยาง-พลาสติก อิเล็กทรอนิกส์ ยานยนต์)",
          highlights: "ศูนย์กลางบริการมูลค่าสูง (บริการขยับจาก 71.4% ปี 1995 เป็น 78.5% ในปี 2024p) และรองรับประชากรพุ่ง +82.7% ใน 30 ปี — กรุงเทพฯ (71.9% ของภาค) โต +3.4% และสมุทรสาครฟื้น +3.7% ขณะที่สมุทรปราการระดับจริงยังต่ำกว่าปี 2019 (-4.5%) และปทุมธานีประชากรโต +246.1% จน GPP ต่อหัวลดลงเหลือ 0.80x ของปี 1995"
        },
        "04": {
          drivers: "สัดส่วน 17.7% ของ GDP เร่งตัวเป็น +3.6% (จาก +0.7% ปี 2023r) แรงหนุนหลักมาจากไฟฟ้า-ก๊าซภาคเอกชน (+18.6%), ที่พักแรมฯ (+15.6%), เหมืองแร่-น้ำมันดิบ/ก๊าซ (+15.1%), ก่อสร้าง (+12.4%) และไม้ผลเมืองร้อน-ปศุสัตว์ (เกษตร +2.0%) แต่สาขา Mfg ยังหดตัว -1.1% (ยานยนต์ เคมีภัณฑ์ โลหะ อิเล็กทรอนิกส์ เครื่องใช้ไฟฟ้า)",
          highlights: "แชมป์เติบโตระยะยาว 30 ปี (+3.88% CAGR) สัดส่วนเศรษฐกิจเพิ่มจาก 12.0% (1995) เป็น 17.7% และประชากรเพิ่ม +74.3% แต่ภายในภาคแยกสองขั้ว: กลุ่ม EEC (ชลบุรี +4.5%, ระยอง +7.0%) ฟื้นเหนือปี 2019 แล้ว +8.6% ส่วนปราจีนบุรีหดตัว -2.3% (ยังต่ำกว่าปี 2019 ถึง -32.0% จาก Mfg หดตัว -42.3%)"
        },
        "01": {
          drivers: "สัดส่วน 10.1% ของ GDP เร่งตัวเป็น +2.8% (จาก +0.2% ปี 2023r) โดยภาคเกษตร (21.9% ของภาค) โต +3.4% (ผักผลไม้ อ้อย สัตว์ปีก กระบือดีขึ้น; ข้าวเปลือก มันสำปะหลัง สุกรลดลง) และภาคนอกเกษตรโต +2.6% จาก Mfg (+5.0% อาหาร เครื่องดื่ม อิเล็กทรอนิกส์ ยาง-พลาสติก), อสังหาฯ (+5.3%), สุขภาพ (+5.0%) และการศึกษา (+3.0%) ขณะที่ค้าปลีก-ยานยนต์หดตัว -1.8%",
          highlights: "ภูมิภาคที่ทนทานต่อวิกฤตที่สุดใน 30 ปี ไม่หดตัวทั้งปี 2009, 2011 และโควิด 2020 (+0.3%) ทำให้ปี 2024p สูงกว่าปี 2019 ถึง +8.9% (สูงสุดในไทย) จังหวัดชายแดนโขงตอนบนและหัวเมืองหลักฟื้นแรง (หนองคาย +8.5%, นครพนม +6.6%, ขอนแก่น +5.8%, บึงกาฬ +5.0%) แต่ประชากรลดลง -10.4% ใน 30 ปี และ GRP ต่อหัวยังต่ำสุดที่ 104,122 บาท"
        },
        "03": {
          drivers: "สัดส่วนเพิ่มจาก 8.3% เป็น 8.95% (สศช. รายงาน 8.9% — ภาคเดียวที่ได้ส่วนแบ่งเพิ่ม) และเติบโตเร็วที่สุดในไทย +6.3% ในปี 2024p นำโดยภาคนอกเกษตร (+7.5%) จากที่พักแรมฯ (+25.2%) และขนส่ง (+16.4%) รวมทั้งอาหารทะเลกระป๋อง-แปรรูปยาง (Mfg +2.2%) ส่วนเกษตร (+2.1%) ได้ปาล์มน้ำมันและประมงทะเลพยุง แต่เอลนีโญกระทบยางพาราและไม้ผล",
          highlights: "ภาพ 'ภาคใต้สองความเร็ว' ชัดเจนมาก: ฝั่งอันดามัน-อ่าวไทยบนพุ่งแรง (ภูเก็ต +18.9% ต่อจาก +31.3% ปี 2023, พังงา +17.2%, ระนอง +10.8%, กระบี่ +9.9%, สุราษฎร์ธานี +9.1%) แต่พังงา (-6.0%) และกระบี่ (-5.2%) ยังไม่ถึงฐานปี 2019 ขณะที่ 3 จังหวัดชายแดนใต้ 29 ปีโตเฉลี่ยเพียง +0.55%/ปี และนราธิวาส (-4.3%) มี GPP ต่อหัวอันดับ 77 (66,785 บาท)"
        },
        "02": {
          drivers: "สัดส่วน 7.8% ของ GDP ชะลอลงเหลือ +1.4% (จาก +2.6% ปี 2023r) เนื่องจากภาคเกษตร (25.6% — สัดส่วนสูงสุดในไทย) โตเพียง +0.4% (ข้าว พืชผัก พืชหัว ประมงน้ำจืดลด; ไม้ผลโต) ขณะที่ค้าส่ง-ค้าปลีก (-5.2%), ไฟฟ้า-ก๊าซ (-4.0%) และบริหารราชการฯ (-3.7%) หดตัว แม้ Mfg (+6.9%), ที่พักแรมฯ (+10.5%) และขนส่ง (+8.9%) ขยายตัวดี",
          highlights: "การฟื้นตัวกระจายไม่เท่าเทียม: ตาก (+8.3%), กำแพงเพชร (+6.3%), ลำพูน (+3.2%) และเชียงใหม่ (+2.5%, 20.2% ของภาค) ขยายตัวเด่น แต่น่าน (-3.1%), พะเยา (-2.8%), ลำปาง (-2.5%, ต่ำกว่าปี 2019 อยู่ -5.4%), เชียงราย (-2.4%) และแพร่ (-2.2%) หดตัว"
        },
        "06": {
          drivers: "สัดส่วน 4.7% ของ GDP เป็นภูมิภาคเดียวที่หดตัว -0.4% ในปี 2024p (หดตัวต่อเนื่อง 3 ปีซ้อนตั้งแต่ 2022) เพราะภาคนอกเกษตร (91.9% ของภาค) ลดลง -0.7% จาก Mfg (-1.4% ยาสูบ เครื่องแต่งกาย กระดาษ แร่อโลหะ/ปูนซีเมนต์ ยานยนต์), ไฟฟ้าเอกชน (-7.8%), เหมืองหิน (-6.8%) และอสังหาฯ (-6.2%) แม้เกษตร (+3.3%), ก่อสร้างรัฐ (+6.3%) และที่พักแรมฯ (+18.7%) โต",
          highlights: "ติดกับดักอุตสาหกรรมเก่าตั้งแต่หลังน้ำท่วมปี 2011 และโควิด (ระดับจริงยังต่ำกว่าปี 2019 อยู่ -4.1%): สระบุรี (-4.2% ในปี 2024p; -7.7% vs 2019) และอยุธยา (+1.1%; -4.3% vs 2019) กดดันภาค สวนทางกับ 'ชัยนาท' ที่โต +7.0% และเป็นแชมป์ฟื้นตัวเหนือปี 2019 อันดับ 1 ของประเทศ (+21.9%, Mfg พุ่ง +87.1% ใน 5 ปี)"
        },
        "05": {
          drivers: "สัดส่วน 3.5% ของ GDP พลิกฟื้นเป็น +2.3% (จาก -4.2% ปี 2023r) ขับเคลื่อนโดย Mfg (+5.9% แปรรูปอาหาร สิ่งทอ เคมีภัณฑ์), ไฟฟ้าเอกชน (+5.7%) และเกษตร (+3.4% อ้อยโรงงานและปศุสัตว์ +19.4%, แม้ประมง -13.2%) ขณะที่ก่อสร้าง (-8.8%), เหมือง (-5.1%) และค้าปลีก (-1.8%) หดตัว",
          highlights: "ราชบุรี (29.7% ของภาค) ดีดกลับ +6.3% หลังร่วง -9.6% ในปีก่อน แต่ภาพรวมทั้งภาค (-0.9%) ยังต่ำกว่าฐานปี 2019 เล็กน้อย โดยมีสุพรรณบุรี (+1.7%) ประคองตัว ส่วนสมุทรสงคราม (-1.0%) และเพชรบุรี (-0.7%) หดตัว"
        }
      },
      clusters: {
        "EASTERN SUBREGION 1 (Eastern Economic Corridor : EEC)": "ระเบียงเศรษฐกิจแกนหลักของประเทศ (14.8% ของ GDP; ชลบุรี ระยอง ฉะเชิงเทรา) GPP ต่อหัวสูงถึง 667,052 บาท โครงสร้างอุตสาหกรรม 66.2% ฟื้นตัวเหนือปี 2019 แล้ว +8.6%",
        "Northeastern Economic Corridor : NeEC": "ระเบียงเศรษฐกิจอีสาน (นครราชสีมา ขอนแก่น อุดรธานี หนองคาย) ฟื้นตัวหลังโควิดแข็งแกร่งเป็นอันดับ 2 รองจาก EEC (+7.6% vs 2019, +3.7% ในปี 2024p) รับแรงหนุนเมืองหลักและการค้าชายแดนโขง",
        "Central-Western Economic Corridor : CWEC": "ระเบียงกลาง-ตะวันตก (5.6% ของ GDP; อยุธยา นครปฐม สุพรรณบุรี กาญจนบุรี) แม้ขนาดใหญ่เป็นอันดับ 2 แต่ชะลอตัวหลังโควิด (+0.4% vs 2019) จากแรงกดดันฐานอุตสาหกรรมเดิมในอยุธยา",
        "Southern Economic Corridor : SEC": "ระเบียงภาคใต้ (สุราษฎร์ธานี ระนอง ชุมพร นครศรีธรรมราช) โต +3.8% ในปี 2024p นำโดยสุราษฎร์ธานีและระนอง ขณะที่ชุมพรเผชิญผลกระทบเอลนีโญต่อไม้ผล",
        "Northern Economic Corridor : NEC": "ระเบียงภาคเหนือ (เชียงใหม่ เชียงราย ลำปาง ลำพูน) โครงสร้างบริการ 60.4% อยู่เหนือระดับปี 2019 แล้ว +4.9% นำโดยเชียงใหม่-ลำพูน แต่ปี 2024p ชะลอ (+0.9%) จากเชียงรายและลำปาง",
        "Special Border Economic Zone": "เขตพัฒนาเศรษฐกิจพิเศษชายแดน 10 จังหวัด มีความต่างขั้วสูง: ฝั่งอีสาน/เหนือ-ตะวันออก (หนองคาย นครพนม ตาก ตราด สระแก้ว) ขยายตัวเด่น แต่ค่าเฉลี่ย 29 ปีถูกฉุดจากความเปราะบางในชายแดนใต้",
        "SOUTHERN BORDER SUBREGION": "กลุ่มจังหวัดชายแดนภาคใต้ (ปัตตานี ยะลา นราธิวาส) มีอัตราโตระยะยาว 29 ปีต่ำสุดในประเทศ (+0.55%/ปี) สะท้อนโครงสร้างพึ่งพาเกษตร (30.2%) และบริการภาครัฐ ขาดฐานอุตสาหกรรมมูลค่าสูง",
        "EASTERN SUBREGION 2": "กลุ่มภาคตะวันออก 2 (ปราจีนบุรี สระแก้ว จันทบุรี ตราด นครนายก) 29 ปีโตสูง (+4.25%/ปี) แต่หลังปี 2019 หดตัว -14.1% จากปราจีนบุรีเป็นหลัก แม้จันทบุรี-ตราด-สระแก้วฟื้นตัวดี"
      },
      clusterDefault: "การวิเคราะห์ระดับกลุ่มจังหวัด/อนุภูมิภาคคำนวณจากอนุกรมเวลาจริง 30 ปีใน gpp_data.json ควบคู่กรอบโครงสร้างเศรษฐกิจระดับภูมิภาคของ สศช.",
      methodFootnote: "*หมายเหตุ สศช. (หน้า 20): ผลิตภัณฑ์ต่อหัว (GPP/GRP per capita) วัด 'ศักยภาพการผลิตเฉลี่ยต่อคน' ไม่ใช่รายได้ครัวเรือนจริง | อนุกรม CVM ใช้วัดการเติบโตที่แท้จริง (Ref = 2002 ยกเว้นบึงกาฬ Ref = 2011) ส่วนราคาประจำปีใช้วัดสัดส่วนโครงสร้าง"
    },
    en: {
      whole_kingdom: {
        subtitle: "Thailand Macro Snapshot (2024p) & 30-Year Structural Transformation (1995–2024p)",
        drivers: "Thailand's real GDP grew +2.9% in 2024p (accelerating from +2.2% in 2023r) to 18,683,885M Baht nominal (GDP per capita: 266,103 Baht). Growth was led by Services (+4.1%), especially Accommodation & Food (+12.0%) and Transport (+10.1%). Industrial rebounded +0.9% on Mining (+9.8% crude oil) while Manufacturing (Mfg) contracted (-0.3%). Agriculture slowed to +1.9% as El Niño reduced paddy, sugarcane, oil palm, and rubber yields.",
        highlights: "Over 30 years (1995–2024p), real GDP averaged +2.79% CAGR. ICT led long-term growth (+8.70%/yr), lifting Services (current prices) to 61.7% of GDP while Manufacturing (Mfg) declined to 24.2% (real terms still -2.3% below 2019). Provincial per-capita disparity peaked at 32.0x in 2000 and narrowed to 14.3x in 2024p (Rayong 956,135 vs. Narathiwat 66,785 Baht); regional gap narrowed from 12.2x (1995) to 4.8x."
      },
      regions: {
        "07": {
          drivers: "Accounts for 47.3% of national GDP; grew +2.8% in 2024p (vs. +3.4% in 2023r). Non-agriculture (99.5% share) rose +2.9%, led by Air Transport (+11.6%), ICT (+7.9%), Accommodation & Food (+7.0%), Trade (+4.6%), and Finance (+2.5%), while Manufacturing contracted -1.8% (beverages, refined petroleum, pharma, rubber/plastic, electronics, autos).",
          highlights: "High-value service hub (Services rose from 71.4% in 1995 to 78.5% in 2024p) absorbing +82.7% population growth over 30 years. Bangkok (+3.4%, 71.9% of region) and Samut Sakhon (+3.7%) led, whereas Samut Prakan remains -4.5% below 2019 and Pathum Thani's +246.1% population surge lowered its per-capita GPP to 0.80x its 1995 level."
        },
        "04": {
          drivers: "17.7% of GDP; accelerated to +3.6% (from +0.7% in 2023r). Driven by private Electricity/Gas (+18.6%), Accommodation & Food (+15.6%), Mining (+15.1% crude oil & gas), Construction (+12.4%), and tropical fruits/livestock (Agri +2.0%). Manufacturing declined -1.1% (autos, chemicals, basic metals, electronics, appliances).",
          highlights: "Thailand's fastest-growing region over 30 years (+3.88% CAGR), expanding GDP share from 12.0% to 17.7% (+74.3% population). Sharp internal split: EEC (Chon Buri +4.5%, Rayong +7.0%) stands +8.6% above 2019, whereas Prachin Buri (-2.3% in 2024p) sits -32.0% below 2019 after a -42.3% drop in real Manufacturing."
        },
        "01": {
          drivers: "10.1% of GDP; accelerated to +2.8% (from +0.2% in 2023r). Agriculture (21.9% share) rose +3.4% (vegetables/fruits, sugarcane, poultry/buffalo; paddy, cassava, swine down). Non-agriculture rose +2.6% via Manufacturing (+5.0% food, beverages, electronics, rubber/plastic), Real Estate (+5.3%), Health (+5.0%), and Education (+3.0%), offsetting weak auto trade (-1.8%).",
          highlights: "Most crisis-resilient region over 30 years (positive in 2009, 2011, and 2020 COVID +0.3%), reaching +8.9% above 2019 (highest among all 7 regions). Upper Mekong border provinces and major regional hub Khon Kaen surged (Nong Khai +8.5%, Nakhon Phanom +6.6%, Khon Kaen +5.8%, Bueng Kan +5.0%), though 30-year population fell -10.4% and per-capita GRP remains lowest at 104,122 Baht."
        },
        "03": {
          drivers: "GDP share rose from 8.3% to 8.95% (NESDC reports 8.9% — the only region gaining share), growing +6.3% (fastest in Thailand). Non-agriculture (75.6% share) jumped +7.5% on Accommodation & Food (+25.2%) and Transport (+16.4%), plus canned seafood & rubber Mfg (+2.2%). Agriculture (+2.1%) saw oil palm & marine fishery gains offset El Niño declines in rubber & fruits.",
          highlights: "Stark 'two-speed South': Andaman & Upper Gulf surged (Phuket +18.9% after +31.3% in 2023, Phangnga +17.2%, Ranong +10.8%, Krabi +9.9%, Surat Thani +9.1%), though Phangnga (-6.0%) and Krabi (-5.2%) remain below 2019. Conversely, the 3 Southern Border provinces averaged just +0.55% 29-yr CAGR, with Narathiwat (-4.3%) ranking #77 per capita."
        },
        "02": {
          drivers: "7.8% of GDP; moderated to +1.4% (from +2.6% in 2023r). Agriculture (25.6% — highest regional share) edged up +0.4% (tropical/subtropical fruits grew; paddy, vegetables/tubers, freshwater fish fell). Trade (-5.2%), Electricity (-4.0%), and Public Admin (-3.7%) dragged, despite gains in Manufacturing (+6.9%), Accommodation & Food (+10.5%), and Transport (+8.9%).",
          highlights: "Divergent provincial performance: Tak (+8.3%), Kamphaeng Phet (+6.3%), Lamphun (+3.2%), and Chiang Mai (+2.5%, 20.2% of region) expanded, while Nan (-3.1%), Phayao (-2.8%), Lampang (-2.5%, -5.4% vs 2019), Chiang Rai (-2.4%), and Phrae (-2.2%) contracted."
        },
        "06": {
          drivers: "4.7% of GDP; the only contracting region in 2024p at -0.4% (third straight decline since 2022). Non-agriculture (91.9% share) fell -0.7% on Manufacturing (-1.4% tobacco, apparel, paper, non-metallic minerals/cement, autos), private Electricity (-7.8%), Mining (-6.8%), and Real Estate (-6.2%), outweighing Agri (+3.3%), public Construction (+6.3%), and Hospitality (+18.7%).",
          highlights: "Legacy manufacturing hubs remain -4.1% below 2019 levels: Saraburi (-4.2% in 2024p; -7.7% vs 2019) and Ayutthaya (+1.1%; -4.3% vs 2019) faced structural pressure, contrasting sharply with Chai Nat (+7.0% in 2024p; +21.9% vs 2019 — Thailand's #1 post-COVID rebound via +87.1% real Mfg growth)."
        },
        "05": {
          drivers: "3.5% of GDP; rebounded to +2.3% (from -4.2% in 2023r). Driven by Manufacturing (+5.9% food processing, textiles, chemicals), private Electricity (+5.7%), and Agriculture (+3.4% sugarcane & livestock +19.4%, despite fishery -13.2%), offsetting Construction (-8.8%) and Trade (-1.8%).",
          highlights: "Ratchaburi (29.7% of region) bounced back +6.3% after dropping -9.6% in 2023, while Suphan Buri grew +1.7%; overall region remains slightly below 2019 (-0.9%), while Samut Songkhram (-1.0%) and Phetchaburi (-0.7%) contracted."
        }
      },
      clusters: {
        "EASTERN SUBREGION 1 (Eastern Economic Corridor : EEC)": "Thailand's premier industrial corridor (14.8% of GDP; Chon Buri, Rayong, Chachoengsao) with 667,052 Baht/person productivity and +8.6% recovery above 2019.",
        "Northeastern Economic Corridor : NeEC": "Strongest post-COVID corridor runner-up after EEC (+7.6% vs 2019; +3.7% in 2024p), anchored by Khon Kaen–Udon Thani–Korat services and Nong Khai border rail/logistics.",
        "Central-Western Economic Corridor : CWEC": "Second-largest corridor (5.6% of GDP) but stalled post-COVID (+0.4% vs 2019; +0.4% in 2024p) due to legacy manufacturing headwinds in Ayutthaya.",
        "Southern Economic Corridor : SEC": "Expanded +3.8% in 2024p led by Surat Thani and Ranong, offsetting El Niño agricultural headwinds in Chumphon.",
        "Northern Economic Corridor : NEC": "Service-oriented corridor (60.4% services; +4.9% vs 2019) anchored by Chiang Mai and Lamphun, moderating to +0.9% in 2024p.",
        "Special Border Economic Zone": "10 border provinces with sharp divergence: upper Mekong/eastern borders (Nong Khai, Nakhon Phanom, Tak, Trat, Sa Kaeo) grew briskly while southern border provinces weighed on the 29-yr CAGR (+1.97%).",
        "SOUTHERN BORDER SUBREGION": "Slowest 29-yr real CAGR nationwide (+0.55%/yr across Pattani, Yala, Narathiwat), constrained by 30.2% agricultural share and limited industrial base.",
        "EASTERN SUBREGION 2": "High 29-yr CAGR (+4.25%/yr) due to early industrialization, but -14.1% below 2019 largely from Prachin Buri's manufacturing contraction despite Chanthaburi/Trat/Sa Kaeo recovery."
      },
      clusterDefault: "Cluster metrics are computed directly from the 30-year series in gpp_data.json alongside NESDC 2024 regional structural drivers.",
      methodFootnote: "*NESDC Caveat (p.43): GPP/GRP per capita measures average 'production capacity per person', NOT direct personal/household income. Real growth uses CVMs (Ref = 2002; Bueng Kan Ref = 2011); nominal shares use Current Market Prices."
    }
  };

  const I18N = {
    th: {
      appTitle: "ผลิตภัณฑ์ภาคและจังหวัด พ.ศ.2567 (Gross Regional and Provincial Product 2024)",
      appSubtitle: "แหล่งข้อมูล: ผลิตภัณฑ์ภาคและจังหวัด พ.ศ. 2567 (ฉบับ มิถุนายน 2569) สำนักงานสภาพัฒนาการเศรษฐกิจและสังคมแห่งชาติ",
      noticeTitle: "ข้อชี้แจงการจัดทำผลิตภัณฑ์ภาคและจังหวัด พ.ศ. 2567",
      noticeSummary: "ปรับปรุงข้อมูลย้อนหลังถึงปี พ.ศ. 2563, เครื่องชี้วัดรายจังหวัด 7 กลุ่มสาขา, หลักการวัดมูลค่าเพิ่มแท้จริง vs ราคาประจำปี และความหมายปี r / p",
      btnNoticeExpand: "ขยายรายละเอียด",
      btnNoticeCollapse: "ย่อรายละเอียด",
      noticeBodyHtml: `
        <p class="notice-intro">การจัดทำผลิตภัณฑ์ภาคและจังหวัด พ.ศ. 2567 ปรับปรุงข้อมูลสถิติ โดยมีรายละเอียดดังนี้</p>
        <ol class="notice-list">
          <li>ปรับปรุงผลิตภัณฑ์ภาคและจังหวัดย้อนหลังถึงปี พ.ศ. 2563 เพื่อให้สอดคล้องกับผลการจัดทำผลิตภัณฑ์มวลรวมในประเทศ (Gross Domestic Products: GDP) จากเอกสารรายได้ประชาชาติของประเทศไทย พ.ศ. 2567</li>
          <li>ปรับปรุงข้อมูลเครื่องชี้วัดภาวะการผลิตรายจังหวัด (Indicator) และจัดทำข้อมูลปี พ.ศ. 2567 ให้สอดคล้องกับแหล่งข้อมูล ในรายการที่สำคัญ ดังนี้
            <ul class="notice-sublist">
              <li>สาขาเกษตรกรรมฯ ปรับปรุงข้อมูลผลผลิตพืชและการเลี้ยงสัตว์ ตามข้อมูลสถิติการเกษตรของประเทศไทยจากสำนักงานเศรษฐกิจการเกษตร และปรับปรุงข้อมูลประมงปี 2563 - 2566 ตามข้อมูลสถิติการประมงแห่งประเทศไทย ปี พ.ศ. 2567 จากกรมประมง</li>
              <li>สาขาการทำเหมืองแร่และเหมืองหิน ปรับปรุงข้อมูลการผลิตแร่ต่าง ๆ ตามข้อมูลการผลิตแร่ของประเทศไทย จากกรมอุตสาหกรรมพื้นฐานและการเหมืองแร่ กรมเชื้อเพลิงธรรมชาติ และตามแหล่งข้อมูลที่เกี่ยวข้อง</li>
              <li>สาขาการผลิตสินค้าอุตสาหกรรม ปรับปรุงข้อมูลตามข้อมูลจากกรมโรงงานอุตสาหกรรม สำนักงานคณะกรรมการอ้อยและน้ำตาลทราย กระทรวงอุตสาหกรรม และปรับปรุงข้อมูลตามการผลิตในสาขาที่เกี่ยวข้อง</li>
              <li>สาขาไฟฟ้า ก๊าซ ไอน้ำ และระบบปรับอากาศ สาขาการประปาและการจัดการของเสีย และสาขาการก่อสร้างปรับปรุงข้อมูลย้อนหลังตามข้อมูลของภาครัฐ และตามแหล่งข้อมูลที่เกี่ยวข้อง</li>
              <li>สาขาการขายส่ง การขายปลีกฯ สาขาการขนส่งฯ สาขากิจกรรมเกี่ยวกับอสังหาริมทรัพย์ สาขากิจกรรมการบริหารและบริการสนับสนุนอื่น ๆ ปรับปรุงข้อมูลตามการปรับปรุงรายรับเพื่อการประเมินภาษีมูลค่าเพิ่ม (VAT) จากระบบฐานข้อมูลภาษีมูลค่าเพิ่ม และตามแหล่งข้อมูลที่เกี่ยวข้อง</li>
              <li>สาขาการเงินและการประกันภัย ปรับปรุงข้อมูลตามแหล่งข้อมูลที่เกี่ยวข้อง</li>
              <li>สาขากิจกรรมวิชาชีพฯ สาขาศิลปะ ความบันเทิง และนันทนาการ สาขาที่พักแรมและบริการด้านอาหาร สาขาการบริหารราชการฯ สาขาการศึกษา สาขากิจกรรมด้านสุขภาพ และสาขากิจกรรมบริการด้านอื่น ๆ ปรับปรุงข้อมูลตามแหล่งข้อมูลที่เกี่ยวข้อง</li>
            </ul>
          </li>
          <li>การวิเคราะห์ภาวะการผลิตทั้งในระดับประเทศ ภาค อนุภูมิภาค และจังหวัด พิจารณาจากการเปลี่ยนแปลงของมูลค่าเพิ่มที่แท้จริง ซึ่งแสดงถึงการเปลี่ยนแปลงเฉพาะด้านปริมาณการผลิต ขณะที่การวิเคราะห์การกระจายรายได้จากการผลิต พิจารณาจากโครงสร้างของมูลค่าเพิ่ม ณ ราคาประจำปี ซึ่งเป็นผลจากการเปลี่ยนแปลงของปริมาณการผลิตและราคาผลผลิตในแต่ละปี</li>
          <li>การแสดงอักษรกำกับสดมภ์ที่แสดงข้อมูลของปี ในตารางของเอกสารฉบับนี้ มี 2 ลักษณะ คือ <strong>r</strong> และ <strong>p</strong> โดยที่ r หมายถึง revised หรือการปรับปรุงข้อมูลย้อนหลัง และ p หมายถึง preliminary หรือค่ารายปีที่ได้จากการประมวลผลข้อมูลเบื้องต้น</li>
        </ol>
        <p class="notice-closing"><strong>การนำข้อมูลหรือข้อความในรายงานฉบับนี้ไปใช้เผยแพร่ต่อ โปรดอ้างอิงรายงานและแหล่งข้อมูลด้วย</strong></p>
      `,
      lblValuation: "ประเภทมูลค่า",
      modeCmp: "ราคาประจำปี",
      modeCvm: "ปริมาณลูกโซ่ (CVMs)",
      lblAreaType: "ระดับพื้นที่",
      optAll: "ทั้งหมด (ประเทศ / ภาค / กลุ่ม / จังหวัด)",
      optWk: "ระดับประเทศ (Whole Kingdom)",
      optRegion: "ระดับภาค (7 ภาค)",
      optCluster: "กลุ่มจังหวัด / ระเบียงเศรษฐกิจ (23 กลุ่ม)",
      optProvince: "รายจังหวัด (77 จังหวัด)",
      lblArea: "เลือกพื้นที่",
      lblYear: "ปีข้อมูล",
      btnReset: "รีเซ็ตตัวกรอง",
      btnExportExcel: "ส่งออก Excel",
      btnPrintPdf: "พิมพ์ / บันทึก PDF",
      btnDownloadCsv: "ดาวน์โหลด CSV",
      groupWk: "ระดับประเทศ",
      groupRegions: "ระดับภาค (7 ภาค)",
      groupClusters: "กลุ่มจังหวัด / ระเบียงเศรษฐกิจ (23 กลุ่ม)",
      groupProvinces: "รายจังหวัด",
      kpiTotal_whole_kingdom: "มูลค่า GDP รวม",
      kpiTotal_region: "มูลค่า GRP รวม",
      kpiTotal_cluster: "มูลค่ากลุ่มจังหวัดรวม",
      kpiTotal_province: "มูลค่า GPP รวม",
      kpiPerCapita: "ผลิตภัณฑ์ต่อหัว (Per Capita)",
      kpiPop: "จำนวนประชากร",
      kpiRank: "อันดับต่อหัวประเทศ (1–77)",
      kpiRankBase: "อันดับต่อหัวประเทศ",
      kpiRankRegion: "อันดับมูลค่าภูมิภาค",
      unitMillionBaht: "ล้านบาท",
      unitBahtPerCap: "บาท / คน / ปี",
      unitThousandPop: "พันคน",
      notePerCapitaCmp: "ราคาประจำปี",
      yoyVsPrev: "เทียบปีก่อนหน้า",
      noPrevYear: "— (ไม่มีข้อมูลปีก่อนหน้า)",
      popShareWk: "สัดส่วนประชากรประเทศ",
      rankNatPerCapSub: (r, total, yrLabel) => `อันดับต่อหัวประเทศ #${r} จาก ${total} จังหวัด (${yrLabel})`,
      rankProvinceRegSub: (r, total, reg, yrLabel, modeLabel) => `อันดับ GPP ใน${reg}: #${r} / ${total} (${yrLabel} · ${modeLabel})`,
      rankRegionSub: (r, total, pcRank, yrLabel) => `อันดับมูลค่า GRP #${r}/${total} ภาค | ต่อหัว #${pcRank}/${total} (${yrLabel})`,
      rankWkSubGap: (ratio, count, yrLabel) => `ช่องว่างต่อหัวสูงสุด-ต่ำสุด: ${ratio} เท่า (${yrLabel}, ${count} จังหวัด)`,
      rankOtherSub: "แสดงอันดับเฉพาะรายประเทศ / ภาค / จังหวัด",
      naBuengKanPre2011: "— (ไม่มีข้อมูล จัดตั้งปี พ.ศ. 2554)",
      noteFinal: (yrLabel) => `สถานะปี ${yrLabel}: ข้อมูลสมบูรณ์ (Final) | สัญลักษณ์ r = revised (ปรับปรุง), p = preliminary (เบื้องต้น)`,
      noteRevised: (yrLabel) => `สถานะปี ${yrLabel}: ข้อมูลปรับปรุง (r = revised) | p = preliminary (เบื้องต้น)`,
      notePrelim: (yrLabel) => `สถานะปี ${yrLabel}: ข้อมูลเบื้องต้น (p = preliminary) | r = revised (ปรับปรุง)`,
      noteCmpMode: "โหมดราคาประจำปี: ใช้ดูโครงสร้างสัดส่วน (%) และเปรียบเทียบขนาดมูลค่าเพิ่ม (ล้านบาท) รวมผลของปริมาณและราคา",
      noteCvm: "โหมด CVMs (Ref = 2002): เน้นวัดการเติบโตที่แท้จริง (Real Growth / YoY / CAGR) เทียบฐานย้อนหลัง และไม่บวกเพิ่มตามสาขา (Non-additive)",
      noteCvmBuengKan: "โหมด CVMs เฉพาะ จ.บึงกาฬ (Ref = 2011): เน้นวัดการเติบโตที่แท้จริง (Real Growth / YoY / CAGR) ไม่บวกเพิ่มตามสาขา (Non-additive) และใช้ปีอ้างอิง Ref = 2011",
      noteBuengKanSpecial: "หมายเหตุ จ.บึงกาฬ (0120): จัดตั้งจังหวัดปี พ.ศ. 2554 (2011) ข้อมูลปี พ.ศ. 2538–2553 ไม่มีข้อมูล (แสดงเป็น —) และ CVM ใช้ปีอ้างอิงเฉพาะ Ref = 2011 (CAGR (2011–2024p) = +6.30%/ปี)",
      noteBuengKanScope: "หมายเหตุพื้นที่รวม จ.บึงกาฬ (0120): จ.บึงกาฬ จัดตั้งปี พ.ศ. 2554 (2011) ข้อมูล CVMs ใช้ปีอ้างอิงเฉพาะ Ref = 2011 (ต่างจากจังหวัดอื่นที่ใช้ Ref = 2002)",
      insightsTitle: "บทวิเคราะห์เชิงโครงสร้าง (Executive Insights พ.ศ. 2567p)",
      insightsSourceTag: "คงที่ปี พ.ศ. 2567p (CVMs)",
      insightsYearLockNotice: (yrLabel) => `คงที่ปี พ.ศ. 2567p: บทวิเคราะห์ส่วนนี้ใช้ข้อมูลปี พ.ศ. 2567p เทียบฐานปี พ.ศ. 2562 เสมอ (ตัวกรองปีด้านบนกำลังเลือก ${yrLabel})`,
      btnInsightsHide: "ซ่อนบทวิเคราะห์",
      btnInsightsShow: "แสดงบทวิเคราะห์",
      insightDriversTitle: "แรงขับเคลื่อนเชิงโครงสร้าง ปี พ.ศ. 2567p",
      insightHighlightsTitle: "จุดเด่น-จุดเปราะบางรายพื้นที่ & ระยะยาว 30 ปี",
      insightHighlightsProvTitle: (regName) => `บริบทภาค${regName} & สถานะรายจังหวัด`,
      metricCagr29: "Real CAGR (1995–2024p) (CVMs)",
      metricCagr13Bk: "Real CAGR (2011–2024p) (CVMs)",
      metricVs2019: "เทียบฐานก่อนโควิด (2567p vs 2562) (CVMs)",
      metricGrowth24: "การเติบโตจริงปี พ.ศ. 2567p (CVMs)",
      metricShare24: "สัดส่วนต่อ GDP (พ.ศ. 2567p) (ราคาประจำปี)",
      metricPc24: "GPP ต่อหัว พ.ศ. 2567p (ราคาประจำปี)",
      tabInsightDrivers: "บทวิเคราะห์ พ.ศ. 2567p",
      tabInsightCrises: "4 วิกฤต & 30 ปี",
      tabInsightCorridors: "6 ระเบียงเศรษฐกิจ",
      crisesIntro: "เปรียบเทียบความทนทานของเศรษฐกิจรายภูมิภาคต่อ 4 วิกฤตใหญ่ (คำนวณจาก CVMs % YoY) — คลิกแถวเพื่อดูรายภาค",
      thCrisisArea: "พื้นที่ / ภูมิภาค",
      thCrisis98: "2541 ต้มยำกุ้ง",
      thCrisis09: "2552 GFC",
      thCrisis11: "2554 น้ำท่วม",
      thCrisis20: "2563 โควิด-19",
      thCrisisVs19: "2567p vs 2562",
      thCrisisCagr: "CAGR (1995–2024p)",
      corridorsIntro: "เปรียบเทียบสมรรถนะ 6 ระเบียงเศรษฐกิจและเขตพัฒนาพิเศษ (คำนวณสดจาก gpp_data.json) — คลิกแถวเพื่อเจาะลึก",
      thCorName: "ระเบียงเศรษฐกิจ",
      thCorShare: "% GDP (2567p)",
      thCorPc: "GPP/หัว (บาท)",
      thCorStruct: "โครงสร้าง A/I/S",
      thCorCagr: "CAGR (1995–2024p)",
      thCorVs19: "vs 2562",
      thCorG24: "2567p YoY",
      recoveryTitle: "เมทริกซ์ฟื้นตัวหลังโควิด (พ.ศ. 2567p vs 2562) — 77 จังหวัด",
      recoveryTag: "คงที่ฐาน 2024p vs 2019 (CVMs)",
      recoverySubtitle: (belowCount) => `เปรียบเทียบระดับเศรษฐกิจจริงปี พ.ศ. 2567p เทียบก่อนโควิดปี พ.ศ. 2562 (แกน X) กับอัตราโตปี พ.ศ. 2567p (แกน Y) — พบ ${belowCount} จังหวัดยังต่ำกว่าฐานปี พ.ศ. 2562`,
      recAll: (n) => `ทั้งหมด (${n})`,
      recBelow19: (n) => `ต่ำกว่า 2562 (${n})`,
      recQ1: "Q1: โตเหนือ 2562",
      recQ2: "Q2: เร่งฟื้นสู่ 2562",
      recQ3: "Q3: เปราะบาง",
      recQ4: "Q4: ชะลอปี 2567p",
      recQ1Desc: "vs2562 ≥ 0% & 2567p ≥ 0%",
      recQ2Desc: "vs2562 < 0% & 2567p ≥ 0%",
      recQ3Desc: "vs2562 < 0% & 2567p < 0%",
      recQ4Desc: "vs2562 ≥ 0% & 2567p < 0%",
      recXAxis: "ฟื้นตัวเทียบปี พ.ศ. 2562 (% CVMs)",
      recYAxis: "เติบโตจริงปี พ.ศ. 2567p (% YoY)",
      recHint: "คลิกจุดบนกราฟหรือรายการด้านขวาเพื่อเปิดดูจังหวัดนั้นทันที (จุดสีเขียวนีออนใหญ่ = จังหวัดที่เลือกอยู่)",
      recBelowSummary: (n) => `<strong>${n} จังหวัดที่ยังต่ำกว่าฐานปี พ.ศ. 2562 แบ่งเป็น 3 กลุ่มสาเหตุ (สศช. + CVM):</strong> 1) <u>ฐานอุตสาหกรรมเก่า/ย้ายฐาน</u> (ปราจีนบุรี -32.0%, สระบุรี -7.7%, ราชบุรี -6.0%, ลำปาง -5.4%, สมุทรปราการ -4.5%, อยุธยา -4.3%) 2) <u>ท่องเที่ยวทรุดลึกช่วงโควิดแม้ปี 2567p พุ่งแรง</u> (พังงา -6.0% [2567p +17.2%], กระบี่ -5.2% [2567p +9.9%]) 3) <u>พืชยืนต้น-เอลนีโญ/ชายแดนใต้</u> (ชุมพร -8.6%, กำแพงเพชร -3.8%, นราธิวาส -3.7%)`,
      deepDiveTitle: "เจาะลึกเฉพาะพื้นที่ & ห่วงโซ่การผลิต (Spatial & Value-Chain Deep Dive)",
      deepDiveSyncTag: "เชื่อมตามตัวกรอง",
      tabDeepCorridor: "เปรียบเทียบ EEC vs NeEC vs CWEC",
      tabDeepChain: "ห่วงโซ่การผลิตเฉพาะสาขา",
      btnCorEecNeecCwec: "EEC vs NeEC vs CWEC",
      btnCorEec: "EEC (3 จ.)",
      btnCorNeec: "NeEC (4 จ.)",
      btnCorCwec: "CWEC (4 จ.)",
      btnCorSecNec: "SEC vs NEC (8 จ.)",
      btnCorScope: "ตามพื้นที่ที่เลือก",
      btnCorMetricGpp: "มูลค่า GPP",
      btnCorMetricPc: "GPP ต่อหัว",
      btnCorMetricVs19: "ฟื้นตัว vs 2562",
      btnCorMetricCagr: "CAGR (1995–2024p)",
      corridorNotIncluded: (area, preset) => `หมายเหตุ: ${area} ไม่ได้อยู่ในกลุ่มเปรียบเทียบ "${preset}" (คลิก "ตามพื้นที่ที่เลือก" เพื่อเปรียบเทียบจังหวัดในพื้นที่นี้)`,
      thDeepProv: "จังหวัด",
      thDeepGroup: "กลุ่ม/ระเบียง",
      thDeepGpp: "GPP (ลบ.)",
      thDeepPc: "ต่อหัว (บาท)",
      thDeepVs19: "vs 2562",
      thDeepCagr: "CAGR (1995–2024p)",
      thDeepTopSector: "สาขาหลักอันดับ 1",
      deepCorridorSub: (count, metricName, yrLabel) => `เปรียบเทียบ ${count} จังหวัดตามตัวชี้วัด "${metricName}" (${yrLabel}) — คลิกแถวเพื่อเจาะดูห่วงโซ่การผลิตของจังหวัดนั้น`,
      deepChainSub: (areaName, yrLabel, modeName) => `โครงสร้างห่วงโซ่ 4 ช่วงและแนวโน้ม 30 ปีของ ${areaName} (${yrLabel}, ${modeName})`,
      chainSectorTitle: "แนวโน้ม 30 ปีเฉพาะสาขา (พ.ศ. 2538–2567p)",
      lblChainSector: "เลือกสาขาการผลิต",
      chainLeadersTitle: "6 จังหวัดผู้นำในสาขานี้",
      chainLeadersSub: (secName, yrLabel, modeName) => `${secName} — ${yrLabel} (${modeName})`,
      chainStageCmpNote: "สัดส่วนอ้างอิงราคาประจำปี",
      trendTitle: "แนวโน้มมูลค่าย้อนหลัง 30 ปี (พ.ศ. 2538–2567p)",
      legFinal: "Final",
      legRevised: "r (ปรับปรุง)",
      legPrelim: "p (เบื้องต้น)",
      sectorTitle: "โครงสร้างเศรษฐกิจตามสาขาการผลิต",
      btnSectorL2: "3 กลุ่มหลัก",
      btnSectorL3: "สาขาย่อย",
      btnDoughnut: "โดนัท",
      btnBar: "แท่ง",
      sectorInfoCmp: "โหมดราคาประจำปี: แสดงโครงสร้างมูลค่าเพิ่ม ณ ราคาประจำปี (รวมผลของปริมาณและราคา) เลือกดูได้ทั้งกราฟโดนัท (%) และกราฟแท่งเปรียบเทียบขนาดมูลค่า (ล้านบาท)",
      sectorWarnCvm: "โหมดปริมาณลูกโซ่ (CVMs — Ref = 2002): ใช้วัดการเปลี่ยนแปลงปริมาณที่แท้จริง (Real Growth / YoY / CAGR) และไม่บวกเพิ่มตามสาขา (Non-additive) จึงแสดงเป็นกราฟแท่งเปรียบเทียบแทนสัดส่วน 100%",
      sectorWarnCvmBuengKan: "โหมดปริมาณลูกโซ่เฉพาะ จ.บึงกาฬ (CVMs — Ref = 2011): วัดการเปลี่ยนแปลงปริมาณที่แท้จริงและไม่บวกเพิ่ม (Non-additive) จึงแสดงเป็นกราฟแท่งเปรียบเทียบแทนสัดส่วน 100%",
      gdpShareLabel: "ของ GDP",
      compareTitleTop10: "10 อันดับจังหวัดที่มีมูลค่าสูงสุด",
      compareTitlePerCapita: "10 อันดับจังหวัด GPP ต่อหัวสูงสุดของประเทศ",
      compareTitleScope: "เปรียบเทียบทุกจังหวัดในขอบเขตที่เลือก",
      btnCompareTop10: "Top 10 ประเทศ",
      btnComparePerCapita: "Top 10 ต่อหัว",
      btnCompareScope: "จังหวัดในภาค/กลุ่ม",
      tableTitle: "ตารางข้อมูลสรุปรายจังหวัด",
      tableSubtitle: (count, scope) => `แสดง ${count} จังหวัด (${scope}) — คลิกที่แถวเพื่อดูรายละเอียดจังหวัด`,
      searchPlaceholder: "ค้นหาชื่อจังหวัด, รหัส หรือภูมิภาค...",
      thCode: "รหัส",
      thProvince: "จังหวัด",
      thRegion: "ภูมิภาค",
      thGpp: "มูลค่า GPP (ล้านบาท)",
      thYoy: "YoY (%)",
      thPerCapita: "GPP ต่อหัว (บาท)",
      thNatPerCapRank: "อันดับต่อหัวประเทศ (1–77)",
      thPop: "ประชากร (พันคน)",
      thRank2024: "อันดับ GPP ในภาค (พ.ศ. 2567p)",
      footerSource: "แหล่งข้อมูล: สำนักงานสภาพัฒนาการเศรษฐกิจและสังคมแห่งชาติ (สศช. / NESDC) — ฉบับปี พ.ศ. 2567p",
      footerLine1: '<strong>หน่วยงานที่จัดทำ:</strong> สำนักงานสถิติจังหวัดกาฬสินธุ์ สำนักงานสถิติแห่งชาติ กระทรวงดิจิทัลเพื่อเศรษฐกิจและสังคม โทร. 0 4381 1747, Website: <a href="https://kalasin.nso.go.th" target="_blank" rel="noopener noreferrer">https://kalasin.nso.go.th</a>, Email: <a href="mailto:saraban_kalasin@nso.mail.go.th">saraban_kalasin@nso.mail.go.th</a>',
      footerLine2: "<strong>ที่อยู่:</strong> สำนักงานสถิติจังหวัดกาฬสินธุ์ ศาลากลางจังหวัดกาฬสินธุ์ ชั้น 3 ศูนย์ราชการจังหวัด ถ.เลี่ยงเมือง-หัวคู ต.กาฬสินธุ์ อ.เมืองกาฬสินธุ์ จ.กาฬสินธุ์ 46000",
      wholeKingdomName: "ทั้งประเทศ (Whole Kingdom)",
      allThailand: "ทั้งประเทศ"
    },
    en: {
      appTitle: "Gross Regional and Provincial Product 2024",
      appSubtitle: "Source: Gross Regional and Provincial Product 2024 (June 2026 Edition), Office of the National Economic and Social Development Council (NESDC)",
      noticeTitle: "Revisions to the Gross Regional and Provincial Product 2024",
      noticeSummary: "GRP & GPP revised back to 2020 to align with National Income 2024, provincial production indicators updated across 7 sector groups, real vs. current-price usage, and r / p notations.",
      btnNoticeExpand: "Expand Details",
      btnNoticeCollapse: "Collapse",
      noticeBodyHtml: `
        <p class="notice-intro">Gross Regional Product (GRP) and Gross Provincial Product (GPP) 2024 have been compiled and revised as follows:</p>
        <ol class="notice-list">
          <li>GRP and GPP figures were revised back to 2020 to be consistent with Gross Domestic Product (GDP) in the National Income of Thailand 2024.</li>
          <li>Compiled and improved indicators of provincial-level production according to the publication and revision of data sources for 2024. Major data sources included:
            <ul class="notice-sublist">
              <li>Agricultural, forestry and fishing sector: revising crops and livestock production figures according to the Agricultural Statistics of Thailand 2020–2023 from the Office of Agricultural Economics, Ministry of Agriculture and Cooperatives; and revising fishing production figures according to the Fisheries Statistics of Thailand 2024 from the Department of Fisheries.</li>
              <li>Mining and quarrying sector: revising mineral production figures according to the Department of Primary Industries and Mines, the Department of Mineral Fuels, and relevant sources.</li>
              <li>Manufacturing sector: revising the figures according to the data from the Department of Industrial Works and the Office of the Cane and Sugar Board, Ministry of Industry, and other manufacturing data from relevant sources.</li>
              <li>Electricity, gas, steam and air conditioning supply sector; water supply, sewerage, waste management and remediation activities sector; and construction sector: revising data according to the data from the public sector and the data available from the relevant data sources.</li>
              <li>Wholesale and retail trade, and repair of motor vehicles and motorcycles sector; transportation and storage sector; real estate activities sector; and administrative and support service activities sector: revising from income for the Value Added Taxes assessment and the data available from the relevant data sources.</li>
              <li>Financial and insurance activities sector: revising the data according to the relevant data sources.</li>
              <li>Professional, scientific and technical activities sector; art, entertainment and recreation sector; accommodation and food service activities sector; public administration and defence, compulsory social security sector; education sector; human health and social work activities sector; and other service activities sector: revising the data according to the data available from the relevant sources.</li>
            </ul>
          </li>
          <li>The change in real value added is used in measuring the changes in production outputs at the national, regional, and provincial levels. Meanwhile, the structure of nominal value added or value added at current prices is used in analyzing the production income distribution, which was affected by the changes in both production quantities and prices.</li>
          <li>In this publication, <strong>r</strong> assigned as a superscript of data period(s) in tables stands for “revised”, representing revision figures based on the most recent data, coverage, and compilation methodology. Likewise, <strong>p</strong> stands for “preliminary” annual figure, subject to revisions in the next series of publications.</li>
        </ol>
        <p class="notice-closing"><strong>Any reproduction of data and material in this publication must be properly referred to NESDC as the data source.</strong></p>
      `,
      lblValuation: "Valuation Mode",
      modeCmp: "Current Market Prices",
      modeCvm: "Chain Volume (CVMs)",
      lblAreaType: "Area Level",
      optAll: "All Levels (Country / Region / Cluster / Province)",
      optWk: "Whole Kingdom",
      optRegion: "Regions (7)",
      optCluster: "Clusters & Corridors (23)",
      optProvince: "Provinces (77)",
      lblArea: "Select Area",
      lblYear: "Year",
      btnReset: "Reset Filters",
      btnExportExcel: "Export Excel",
      btnPrintPdf: "Print / Save PDF",
      btnDownloadCsv: "Download CSV",
      groupWk: "Whole Kingdom",
      groupRegions: "Regions (7)",
      groupClusters: "Provincial Clusters & Corridors (23)",
      groupProvinces: "Provinces",
      kpiTotal_whole_kingdom: "Total GDP",
      kpiTotal_region: "Total GRP",
      kpiTotal_cluster: "Total Cluster Product",
      kpiTotal_province: "Total GPP",
      kpiPerCapita: "Product Per Capita",
      kpiPop: "Population",
      kpiRank: "Nat'l Per Capita Rank (1–77)",
      kpiRankBase: "Nat'l Per Capita Rank",
      kpiRankRegion: "Regional GRP Rank",
      unitMillionBaht: "Million Baht",
      unitBahtPerCap: "Baht / Person / Year",
      unitThousandPop: "Thousand Persons",
      notePerCapitaCmp: "Current Prices",
      yoyVsPrev: "YoY change",
      noPrevYear: "— (No prior year)",
      popShareWk: "Share of Thailand pop.",
      rankNatPerCapSub: (r, total, yr) => `National Per Capita Rank #${r} of ${total} (${yr})`,
      rankProvinceRegSub: (r, total, reg, yr, modeLabel) => `Regional GPP Rank in ${reg}: #${r}/${total} (${yr} · ${modeLabel})`,
      rankRegionSub: (r, total, pcRank, yr) => `GRP Rank #${r}/${total} | Per Capita #${pcRank}/${total} (${yr})`,
      rankWkSubGap: (ratio, count, yr) => `Provincial Per Capita gap: ${ratio}x (${yr}, ${count} provinces)`,
      rankOtherSub: "Available at country / region / province level",
      naBuengKanPre2011: "— (N/A; Established in 2011)",
      noteFinal: (yrLabel) => `Year ${yrLabel}: Final data | Notations: r = revised, p = preliminary`,
      noteRevised: (yrLabel) => `Year ${yrLabel}: Revised (r) | p = preliminary`,
      notePrelim: (yrLabel) => `Year ${yrLabel}: Preliminary (p) | r = revised`,
      noteCmpMode: "Current Market Prices: Used for economic structure (%) and nominal value-added comparison (Million Baht), reflecting both quantities and prices.",
      noteCvm: "CVMs Mode (Ref = 2002): Measures real volume growth (Real Growth / YoY / CAGR) & historical base comparison; sector values are Non-additive.",
      noteCvmBuengKan: "Bueng Kan CVMs Mode (Ref = 2011): Measures real volume growth (Real Growth / YoY / CAGR); components are Non-additive and use Reference Year Ref = 2011.",
      noteBuengKanSpecial: "Bueng Kan (0120) Note: Established in 2011 (B.E. 2554); 1995–2010 values are unavailable (shown as —), and CVM uses Reference Year Ref = 2011 (CAGR (2011–2024p) = +6.30%/yr).",
      noteBuengKanScope: "Area Includes Bueng Kan (0120): Established in 2011; Bueng Kan's CVM series uses specific Reference Year Ref = 2011 (other provinces use Ref = 2002).",
      insightsTitle: "Structural Insights (Executive Insights 2024p)",
      insightsSourceTag: "Fixed 2024p (CVMs)",
      insightsYearLockNotice: (yrLabel) => `Fixed 2024p Baseline: Executive Insights always show 2024p vs. 2019 data (top Year filter is currently set to ${yrLabel}).`,
      btnInsightsHide: "Hide Insights",
      btnInsightsShow: "Show Insights",
      insightDriversTitle: "2024p Structural Growth Drivers (NESDC)",
      insightHighlightsTitle: "Area Highlights & 30-Year Structural Context",
      insightHighlightsProvTitle: (regName) => `${regName} Drivers & Provincial Context`,
      metricCagr29: "Real CAGR (1995–2024p) (CVMs)",
      metricCagr13Bk: "Real CAGR (2011–2024p) (CVMs)",
      metricVs2019: "Post-COVID (2024p vs 2019) (CVMs)",
      metricGrowth24: "2024p Real Growth (CVMs)",
      metricShare24: "Share of GDP (2024p) (Current Prices)",
      metricPc24: "2024p Per Capita (Current Prices)",
      tabInsightDrivers: "2024p Drivers",
      tabInsightCrises: "4 Crises & 30-Yr",
      tabInsightCorridors: "6 Corridors",
      crisesIntro: "Regional resilience across 4 major crises (CVMs % YoY) — click any region row to inspect",
      thCrisisArea: "Area / Region",
      thCrisis98: "1998 TYK",
      thCrisis09: "2009 GFC",
      thCrisis11: "2011 Flood",
      thCrisis20: "2020 COVID",
      thCrisisVs19: "2024p vs 2019",
      thCrisisCagr: "CAGR (1995–2024p)",
      corridorsIntro: "Performance across 6 Strategic Corridors & SEZs (computed live from gpp_data.json) — click row to inspect",
      thCorName: "Economic Corridor",
      thCorShare: "% GDP (24p)",
      thCorPc: "Per Capita",
      thCorStruct: "Structure A/I/S",
      thCorCagr: "CAGR (1995–2024p)",
      thCorVs19: "vs 2019",
      thCorG24: "2024p YoY",
      recoveryTitle: "Post-COVID Recovery Matrix (2024p vs 2019) — 77 Provinces",
      recoveryTag: "Fixed 2024p vs 2019 (CVMs)",
      recoverySubtitle: (belowCount) => `Comparing real output vs pre-COVID 2019 (X-axis) against 2024p real growth (Y-axis) — ${belowCount} provinces remain below 2019 levels`,
      recAll: (n) => `All (${n})`,
      recBelow19: (n) => `Below 2019 (${n})`,
      recQ1: "Q1: Sustained Expansion",
      recQ2: "Q2: Rebounding < 2019",
      recQ3: "Q3: Contracting < 2019",
      recQ4: "Q4: Above 2019, 24p Dip",
      recQ1Desc: "vs19 ≥ 0% & 2024p ≥ 0%",
      recQ2Desc: "vs19 < 0% & 2024p ≥ 0%",
      recQ3Desc: "vs19 < 0% & 2024p < 0%",
      recQ4Desc: "vs19 ≥ 0% & 2024p < 0%",
      recXAxis: "Real Recovery vs 2019 (% CVMs)",
      recYAxis: "2024p Real Growth (% YoY)",
      recHint: "Click any dot or list row to inspect that province (highlighted green point = selected province)",
      recBelowSummary: (n) => `<strong>${n} provinces below 2019 fall into 3 root causes (NESDC + CVM):</strong> 1) <u>Legacy Mfg restructuring</u> (Prachin Buri -32.0%, Saraburi -7.7%, Ratchaburi -6.0%, Lampang -5.4%, Samut Prakan -4.5%, Ayutthaya -4.3%) 2) <u>Deep COVID tourism shock despite strong 24p rebound</u> (Phangnga -6.0% [24p +17.2%], Krabi -5.2% [24p +9.9%]) 3) <u>El Niño perennial crops & border drag</u> (Chumphon -8.6%, Kamphaeng Phet -3.8%, Narathiwat -3.7%)`,
      deepDiveTitle: "Spatial Corridor & Sector Value-Chain Deep Dive",
      deepDiveSyncTag: "Synced to Filters",
      tabDeepCorridor: "EEC vs NeEC vs CWEC",
      tabDeepChain: "Sector Value Chain",
      btnCorEecNeecCwec: "EEC vs NeEC vs CWEC",
      btnCorEec: "EEC (3)",
      btnCorNeec: "NeEC (4)",
      btnCorCwec: "CWEC (4)",
      btnCorSecNec: "SEC vs NEC (8)",
      btnCorScope: "Active Area Scope",
      btnCorMetricGpp: "Total GPP",
      btnCorMetricPc: "Per Capita",
      btnCorMetricVs19: "vs 2019",
      btnCorMetricCagr: "CAGR (1995–2024p)",
      corridorNotIncluded: (area, preset) => `Note: ${area} is not included in "${preset}" (click "Active Area Scope" to inspect this area).`,
      thDeepProv: "Province",
      thDeepGroup: "Corridor / Group",
      thDeepGpp: "GPP (MB)",
      thDeepPc: "Per Capita",
      thDeepVs19: "vs 2019",
      thDeepCagr: "CAGR (1995–2024p)",
      thDeepTopSector: "#1 Sector",
      deepCorridorSub: (count, metricName, yr) => `Comparing ${count} provinces on "${metricName}" (${yr}) — click any row to inspect its value chain`,
      deepChainSub: (areaName, yr, modeName) => `4-stage value chain & 30-yr sector trajectory for ${areaName} (${yr}, ${modeName})`,
      chainSectorTitle: "30-Year Specific Sector Trend (1995–2024p)",
      lblChainSector: "Select Sector",
      chainLeadersTitle: "Top 6 Provinces in This Sector",
      chainLeadersSub: (secName, yr, modeName) => `${secName} — ${yr} (${modeName})`,
      chainStageCmpNote: "Shares use Current Prices",
      trendTitle: "30-Year Historical Trend (1995–2024p)",
      legFinal: "Final",
      legRevised: "r (Revised)",
      legPrelim: "p (Preliminary)",
      sectorTitle: "Economic Structure by Sector",
      btnSectorL2: "3 Main Groups",
      btnSectorL3: "Sub-sectors",
      btnDoughnut: "Doughnut",
      btnBar: "Bar",
      sectorInfoCmp: "Current Market Prices: Shows nominal value-added structure (reflecting quantities & prices). Doughnut (%) is shown by default and can toggle to Bar.",
      sectorWarnCvm: "CVMs Mode (Ref = 2002): Measures real output growth (YoY / CAGR); components are Non-additive across sectors, so a comparison bar chart is used instead of 100% shares.",
      sectorWarnCvmBuengKan: "Bueng Kan CVMs Mode (Ref = 2011): Measures real output growth; components are Non-additive across sectors, so a bar chart is shown instead of 100% shares.",
      gdpShareLabel: "of GDP",
      compareTitleTop10: "Top 10 Provinces by Value",
      compareTitlePerCapita: "Top 10 Provinces by GPP Per Capita (National)",
      compareTitleScope: "Provincial Comparison in Selected Scope",
      btnCompareTop10: "Top 10 National",
      btnComparePerCapita: "Top 10 Per Capita",
      btnCompareScope: "In Region / Cluster",
      tableTitle: "Provincial Summary Table",
      tableSubtitle: (count, scope) => `Showing ${count} provinces (${scope}) — click any row to inspect`,
      searchPlaceholder: "Search province, code, or region...",
      thCode: "Code",
      thProvince: "Province",
      thRegion: "Region",
      thGpp: "GPP (Million Baht)",
      thYoy: "YoY (%)",
      thPerCapita: "Per Capita (Baht)",
      thNatPerCapRank: "Nat'l PC Rank (1–77)",
      thPop: "Population (1,000)",
      thRank2024: "Regional GPP Rank (2024p)",
      footerSource: "Source: Office of the National Economic and Social Development Council (NESDC) — 2024p Edition",
      footerLine1: '<strong>Prepared by:</strong> Kalasin Provincial Statistical Office, National Statistical Office, Ministry of Digital Economy and Society | Tel. 0 4381 1747 | Website: <a href="https://kalasin.nso.go.th" target="_blank" rel="noopener noreferrer">https://kalasin.nso.go.th</a> | Email: <a href="mailto:saraban_kalasin@nso.mail.go.th">saraban_kalasin@nso.mail.go.th</a>',
      footerLine2: "<strong>Address:</strong> Kalasin Provincial Statistical Office, Kalasin Provincial Hall, 3rd Floor, Provincial Government Center, Liang Mueang–Hua Khu Rd., Kalasin Subdistrict, Mueang Kalasin District, Kalasin 46000",
      wholeKingdomName: "Whole Kingdom",
      allThailand: "All Thailand"
    }
  };

  const state = {
    data: null,
    lang: "th",
    mode: "current_market_prices",
    areaTypeFilter: "all",
    areaKey: "whole_kingdom:WHOLE KINGDOM",
    year: "2024",
    sectorLevel: 2,
    sectorChartType: "doughnut",
    compareScope: "top10",
    noticeExpanded: false,
    insightsCollapsed: false,
    insightTab: "drivers",
    recoveryFilter: "all",
    deepTab: "corridor",
    corridorPreset: "eec_neec_cwec",
    corridorMetric: "gpp",
    chainSector: "Manufacturing",
    searchQuery: "",
    sortKey: "gpp",
    sortDir: "desc",
    provBarMetric: "gpp",
    provBarDir: "desc",
    provBarHighlightQuery: "",
    provBarHighlightCode: null,
    charts: {
      trend: null,
      sector: null,
      compare: null,
      compareBottom: null,
      provBar: null,
      recovery: null,
      corridor: null,
      chainSector: null
    }
  };

  const el = {};

  function cacheElements() {
    [
      "appTitle", "appSubtitle", "btnLangTh", "btnLangEn",
      "btnExportExcel", "btnPrintPdf", "btnDownloadCsv",
      "lblExportExcel", "lblPrintPdf", "lblDownloadCsv",
      "noticeTitle", "noticeSummary", "btnToggleNotice", "noticeBody",
      "lblValuation", "btnModeCmp", "btnModeCvm", "lblAreaType", "selectAreaType",
      "lblArea", "selectArea", "lblYear", "selectYear", "btnReset",
      "loadingBanner", "errorBanner", "yearStatusNote", "cvmWarningNote",
      "kpiBuengKanNote", "trendBuengKanNote", "recoveryBuengKanNote", "deepDiveBuengKanNote", "compareBuengKanNote", "tableBuengKanNote",
      "kpiLabelTotal", "kpiBadgeMode", "kpiValueTotal", "kpiYoY", "kpiUnitTotal",
      "kpiLabelPerCapita", "kpiBadgePerCapita", "kpiValuePerCapita", "kpiPerCapitaYoY", "kpiUnitPerCapita",
      "kpiLabelPop", "kpiBadgePop", "kpiValuePop", "kpiPopNote", "kpiUnitPop",
      "kpiLabelRank", "kpiBadgeRank", "kpiValueRank", "kpiRankSub", "kpiRankSub2",
      "insightsTitle", "insightsSourceTag", "insightsSubtitle", "btnToggleInsights", "insightsBody", "insightsYearLockNotice",
      "tabInsightDrivers", "tabInsightCrises", "tabInsightCorridors",
      "insightViewDrivers", "insightViewCrises", "insightViewCorridors",
      "insightsMetricsRow", "insightDriversTitle", "insightDriversText",
      "insightHighlightsTitle", "insightHighlightsText", "regionalOverviewGrid", "insightMethodFootnote",
      "recoveryTitle", "recoveryTag", "recoverySubtitle",
      "btnRecAll", "btnRecBelow19", "btnRecQ1", "btnRecQ2", "btnRecQ3", "btnRecQ4",
      "recoveryChartHint", "recoveryQuadrantCards", "recoveryBelowGroups", "recoveryProvinceList",
      "deepDiveTitle", "deepDiveSyncTag", "deepDiveSubtitle",
      "tabDeepCorridor", "tabDeepChain", "deepViewCorridor", "deepViewChain",
      "btnCorEecNeecCwec", "btnCorEec", "btnCorNeec", "btnCorCwec", "btnCorSecNec", "btnCorScope",
      "btnCorMetricGpp", "btnCorMetricPc", "btnCorMetricVs19", "btnCorMetricCagr", "corridorScopeNotice",
      "thDeepProv", "thDeepGroup", "thDeepGpp", "thDeepPc", "thDeepVs19", "thDeepCagr", "thDeepTopSector",
      "corridorBenchmarkBody", "chainStagesGrid", "chainSectorTitle", "chainSectorSub",
      "lblChainSector", "selectChainSector", "chainLeadersTitle", "chainLeadersSub", "chainLeadersList",
      "trendTitle", "trendSubtitle", "legFinal", "legRevised", "legPrelim",
      "sectorTitle", "sectorSubtitle", "btnSectorL2", "btnSectorL3",
      "btnSectorDoughnut", "btnSectorBar", "sectorCvmInlineWarn",
      "compareSectionTitle", "compareChartsGrid", "compareTopCol", "compareBottomCol",
      "compareTitle", "compareSubtitle", "compareBottomTitle", "compareBottomSubtitle",
      "btnCompareTop10", "btnComparePerCapita", "btnCompareScope",
      "provBarTitle", "provBarSubtitle", "selectProvBarMetric", "btnProvBarDesc", "btnProvBarAsc",
      "provBarSearch", "provBarDatalist", "btnClearProvBarHighlight", "provBarBuengKanNote",
      "tableTitle", "tableSubtitle", "tableSearch", "provinceTableBody", "footerSource", "footerLine1", "footerLine2"
    ].forEach((id) => {
      el[id] = document.getElementById(id);
    });
  }

  function t() {
    return I18N[state.lang];
  }

  function formatNum(num, digits = 0) {
    if (num === null || num === undefined || num === "") return "—";
    const n = Number(num);
    if (!Number.isFinite(n)) return "—";
    return n.toLocaleString("en-US", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    });
  }

  function formatYoY(curr, prev) {
    if (
      curr === null || curr === undefined ||
      prev === null || prev === undefined ||
      !Number.isFinite(Number(curr)) || !Number.isFinite(Number(prev)) ||
      Number(prev) === 0
    ) {
      return { text: "—", cls: "flat", pct: null };
    }
    const pct = ((Number(curr) - Number(prev)) / Number(prev)) * 100;
    if (!Number.isFinite(pct)) return { text: "—", cls: "flat", pct: null };
    const sign = pct > 0 ? "+" : "";
    const cls = pct > 0.005 ? "up" : pct < -0.005 ? "down" : "flat";
    return { text: `${sign}${pct.toFixed(2)}%`, cls, pct };
  }

  function getAreaLabel(areaType, key, obj) {
    if (state.lang === "en") {
      if (areaType === "whole_kingdom") return t().wholeKingdomName;
      if (areaType === "province") return `${obj.code} - ${obj.name}`;
      if (areaType === "region") return `${obj.code} - ${obj.name}`;
      return obj.name;
    }
    if (areaType === "whole_kingdom") return t().wholeKingdomName;
    if (areaType === "region") return REGION_TH[obj.name] || obj.name;
    if (areaType === "cluster") return CLUSTER_TH[obj.name] || obj.name;
    if (areaType === "province") {
      const th = PROVINCE_TH[obj.code] || obj.name;
      return `${th} (${obj.code})`;
    }
    return key;
  }

  function getRegionDisplayName(regNameEn) {
    if (!regNameEn) return "—";
    return state.lang === "th" ? (REGION_TH[regNameEn] || regNameEn) : regNameEn;
  }

  function getSectorDisplayName(sectorEn) {
    return state.lang === "th" ? (SECTOR_TH[sectorEn] || sectorEn) : sectorEn;
  }

  function getLeafSectorsMeta() {
    const sectors = state.data?.metadata?.sectors || [];
    const parentNames = new Set(sectors.map((s) => s.parent).filter(Boolean));
    return sectors.filter((s) => !parentNames.has(s.name));
  }

  function parseAreaCompositeKey(compositeKey) {
    const idx = compositeKey.indexOf(":");
    return {
      areaType: compositeKey.slice(0, idx),
      key: compositeKey.slice(idx + 1)
    };
  }

  function getSelectedAreaObject() {
    const { areaType, key } = parseAreaCompositeKey(state.areaKey);
    if (areaType === "whole_kingdom") return state.data.whole_kingdom;
    if (areaType === "region") return state.data.regions[key];
    if (areaType === "cluster") return state.data.clusters[key];
    if (areaType === "province") return state.data.provinces[key];
    return state.data.whole_kingdom;
  }

  function getProvinceRegionRankCount(regionCode, yearInt = 2024) {
    return Object.values(state.data.provinces).filter(
      (p) => String(p.region_code) === String(regionCode) && !(p.code === "0120" && yearInt < 2011)
    ).length;
  }

  function isBuengKanSelected() {
    const { areaType, key } = parseAreaCompositeKey(state.areaKey);
    return areaType === "province" && key === "0120";
  }

  function isBuengKanRegionOrCluster() {
    const { areaType, key } = parseAreaCompositeKey(state.areaKey);
    if (areaType === "region" && key === "01") return true;
    if (areaType === "cluster") {
      const cl = state.data.clusters[key];
      return Boolean(cl && resolveClusterMemberCodes(cl).includes("0120"));
    }
    return false;
  }

  function setBkInlineNote(node, show, text) {
    if (!node) return;
    if (show) {
      node.textContent = text;
      node.classList.remove("hidden");
    } else {
      node.classList.add("hidden");
    }
  }

  function computeNationalPerCapitaRanks(yearKey) {
    const list = Object.values(state.data.provinces)
      .map((p) => ({
        code: p.code,
        pc: p.current_market_prices.per_capita_baht?.[yearKey] ?? 0
      }))
      .filter((item) => item.pc > 0)
      .sort((a, b) => b.pc - a.pc);
    const rankMap = new Map();
    list.forEach((item, idx) => {
      rankMap.set(item.code, { rank: idx + 1, total: list.length });
    });
    return rankMap;
  }

  function computeRegionalGppRanks(yearKey, valuationMode = state.mode) {
    const yearInt = Number(yearKey);
    const byRegion = new Map();
    Object.values(state.data.provinces).forEach((p) => {
      if (p.code === "0120" && yearInt < 2011) return;
      const val = p[valuationMode]?.total?.[yearKey];
      if (!Number.isFinite(val)) return;
      const rCode = String(p.region_code);
      if (!byRegion.has(rCode)) byRegion.set(rCode, []);
      byRegion.get(rCode).push({ code: p.code, val });
    });
    const rankMap = new Map();
    byRegion.forEach((list) => {
      list.sort((a, b) => b.val - a.val);
      list.forEach((item, idx) => {
        rankMap.set(item.code, { rank: idx + 1, total: list.length });
      });
    });
    return rankMap;
  }

  function computeCagrPct(startVal, endVal, periods) {
    if (
      startVal === null || startVal === undefined ||
      endVal === null || endVal === undefined ||
      !Number.isFinite(Number(startVal)) || !Number.isFinite(Number(endVal)) ||
      Number(startVal) <= 0 || Number(endVal) <= 0 ||
      !Number.isFinite(Number(periods)) || Number(periods) <= 0
    ) {
      return null;
    }
    const res = ((Number(endVal) / Number(startVal)) ** (1 / Number(periods)) - 1) * 100;
    return Number.isFinite(res) ? res : null;
  }

  function formatSignedPct(val, digits = 2) {
    if (val === null || val === undefined || !Number.isFinite(Number(val))) return "—";
    const num = Number(val);
    const sign = num > 0 ? "+" : "";
    return `${sign}${num.toFixed(digits)}%`;
  }

  function resolveClusterMemberCodes(clusterObj) {
    const byName = new Map();
    Object.values(state.data.provinces).forEach((p) => byName.set(p.name.toUpperCase(), p.code));
    return (clusterObj.members || [])
      .map((m) => {
        const clean = MEMBER_NAME_FIX[m.toUpperCase()] || m.toUpperCase();
        return byName.get(clean);
      })
      .filter(Boolean);
  }

  function populateAreaOptions() {
    const select = el.selectArea;
    select.innerHTML = "";
    const filter = state.areaTypeFilter;
    const dict = t();

    const addOption = (parent, value, label) => {
      const opt = document.createElement("option");
      opt.value = value;
      opt.textContent = label;
      parent.appendChild(opt);
    };

    if (filter === "all" || filter === "whole_kingdom") {
      const og = document.createElement("optgroup");
      og.label = dict.groupWk;
      addOption(og, "whole_kingdom:WHOLE KINGDOM", getAreaLabel("whole_kingdom", "WHOLE KINGDOM", state.data.whole_kingdom));
      select.appendChild(og);
    }

    if (filter === "all" || filter === "region") {
      const og = document.createElement("optgroup");
      og.label = dict.groupRegions;
      Object.entries(state.data.regions).forEach(([k, reg]) => {
        addOption(og, `region:${k}`, getAreaLabel("region", k, reg));
      });
      select.appendChild(og);
    }

    if (filter === "all" || filter === "cluster") {
      const og = document.createElement("optgroup");
      og.label = dict.groupClusters;
      Object.entries(state.data.clusters).forEach(([k, cl]) => {
        addOption(og, `cluster:${k}`, getAreaLabel("cluster", k, cl));
      });
      select.appendChild(og);
    }

    if (filter === "all" || filter === "province") {
      Object.values(state.data.regions).forEach((reg) => {
        const og = document.createElement("optgroup");
        og.label = `${dict.groupProvinces} — ${getRegionDisplayName(reg.name)}`;
        Object.values(state.data.provinces)
          .filter((p) => p.region_name === reg.name)
          .forEach((p) => {
            addOption(og, `province:${p.code}`, getAreaLabel("province", p.code, p));
          });
        select.appendChild(og);
      });
    }

    const validValues = Array.from(select.options).map((o) => o.value);
    if (!validValues.includes(state.areaKey) && validValues.length > 0) {
      state.areaKey = validValues[0];
    }
    select.value = state.areaKey;
  }

  function formatYearDisplay(yearKey, { prefix = true, includeStatus = true } = {}) {
    const yrNum = Number(yearKey);
    const yMeta = state.data?.metadata?.years?.find((y) => y.year_key === String(yearKey));
    const suffix = includeStatus && yMeta && yMeta.status !== "final" ? yMeta.status : "";
    if (state.lang === "th") {
      const be = yrNum + 543;
      return prefix ? `พ.ศ. ${be}${suffix}` : `${be}${suffix}`;
    }
    return `${yrNum}${suffix}`;
  }

  function populateYearOptions() {
    const select = el.selectYear;
    const prev = state.year;
    select.innerHTML = "";
    const yearsDesc = [...state.data.metadata.years].reverse();
    yearsDesc.forEach((y) => {
      const opt = document.createElement("option");
      opt.value = y.year_key;
      opt.textContent = formatYearDisplay(y.year_key);
      select.appendChild(opt);
    });
    select.value = prev;
  }

  function applyTranslations() {
    const dict = t();
    document.documentElement.lang = state.lang;
    el.appTitle.textContent = dict.appTitle;
    el.appSubtitle.textContent = dict.appSubtitle;
    el.noticeTitle.textContent = dict.noticeTitle;
    el.noticeSummary.textContent = dict.noticeSummary;
    el.noticeBody.innerHTML = dict.noticeBodyHtml;
    el.btnToggleNotice.textContent = state.noticeExpanded ? dict.btnNoticeCollapse : dict.btnNoticeExpand;
    el.btnToggleNotice.setAttribute("aria-expanded", String(state.noticeExpanded));
    el.noticeBody.classList.toggle("hidden", !state.noticeExpanded);
    el.lblValuation.textContent = dict.lblValuation;
    el.btnModeCmp.textContent = dict.modeCmp;
    el.btnModeCvm.textContent = dict.modeCvm;
    el.lblAreaType.textContent = dict.lblAreaType;
    el.selectAreaType.options[0].textContent = dict.optAll;
    el.selectAreaType.options[1].textContent = dict.optWk;
    el.selectAreaType.options[2].textContent = dict.optRegion;
    el.selectAreaType.options[3].textContent = dict.optCluster;
    el.selectAreaType.options[4].textContent = dict.optProvince;
    el.lblArea.textContent = dict.lblArea;
    el.lblYear.textContent = dict.lblYear;
    el.btnReset.textContent = dict.btnReset;
    el.lblExportExcel.textContent = dict.btnExportExcel;
    el.lblPrintPdf.textContent = dict.btnPrintPdf;
    el.lblDownloadCsv.textContent = dict.btnDownloadCsv;

    el.kpiLabelPerCapita.textContent = dict.kpiPerCapita;
    el.kpiLabelPop.textContent = dict.kpiPop;
    el.kpiLabelRank.textContent = dict.kpiRank;
    el.kpiUnitTotal.textContent = dict.unitMillionBaht;
    el.kpiUnitPerCapita.textContent = dict.unitBahtPerCap;
    el.kpiUnitPop.textContent = dict.unitThousandPop;

    el.trendTitle.textContent = dict.trendTitle;
    el.legFinal.textContent = dict.legFinal;
    el.legRevised.textContent = dict.legRevised;
    el.legPrelim.textContent = dict.legPrelim;
    el.sectorTitle.textContent = dict.sectorTitle;
    el.btnSectorL2.textContent = dict.btnSectorL2;
    el.btnSectorL3.textContent = dict.btnSectorL3;
    el.btnSectorDoughnut.textContent = dict.btnDoughnut;
    el.btnSectorBar.textContent = dict.btnBar;
    el.btnCompareTop10.textContent = dict.btnCompareTop10;
    el.btnComparePerCapita.textContent = dict.btnComparePerCapita;
    el.btnCompareScope.textContent = dict.btnCompareScope;
    el.insightsTitle.textContent = dict.insightsTitle;
    el.insightsSourceTag.textContent = dict.insightsSourceTag;
    el.btnToggleInsights.textContent = state.insightsCollapsed ? dict.btnInsightsShow : dict.btnInsightsHide;
    el.tabInsightDrivers.textContent = dict.tabInsightDrivers;
    el.tabInsightCrises.textContent = dict.tabInsightCrises;
    el.tabInsightCorridors.textContent = dict.tabInsightCorridors;
    el.recoveryTitle.textContent = dict.recoveryTitle;
    el.recoveryTag.textContent = dict.recoveryTag;
    el.recoveryChartHint.textContent = dict.recHint;
    el.deepDiveTitle.textContent = dict.deepDiveTitle;
    el.deepDiveSyncTag.textContent = dict.deepDiveSyncTag;
    el.tabDeepCorridor.textContent = dict.tabDeepCorridor;
    el.tabDeepChain.textContent = dict.tabDeepChain;
    el.btnCorEecNeecCwec.textContent = dict.btnCorEecNeecCwec;
    el.btnCorEec.textContent = dict.btnCorEec;
    el.btnCorNeec.textContent = dict.btnCorNeec;
    el.btnCorCwec.textContent = dict.btnCorCwec;
    el.btnCorSecNec.textContent = dict.btnCorSecNec;
    el.btnCorScope.textContent = dict.btnCorScope;
    el.btnCorMetricGpp.textContent = dict.btnCorMetricGpp;
    el.btnCorMetricPc.textContent = dict.btnCorMetricPc;
    el.btnCorMetricVs19.textContent = dict.btnCorMetricVs19;
    el.btnCorMetricCagr.textContent = dict.btnCorMetricCagr;
    el.thDeepProv.textContent = dict.thDeepProv;
    el.thDeepGroup.textContent = dict.thDeepGroup;
    el.thDeepGpp.textContent = dict.thDeepGpp;
    el.thDeepPc.textContent = dict.thDeepPc;
    el.thDeepVs19.textContent = dict.thDeepVs19;
    el.thDeepCagr.textContent = dict.thDeepCagr;
    el.thDeepTopSector.textContent = dict.thDeepTopSector;
    el.chainSectorTitle.textContent = dict.chainSectorTitle;
    el.lblChainSector.textContent = dict.lblChainSector;
    el.chainLeadersTitle.textContent = dict.chainLeadersTitle;
    populateChainSectorOptions();
    updateProvBarControlsText();
    el.tableTitle.textContent = dict.tableTitle;
    el.tableSearch.placeholder = dict.searchPlaceholder;
    el.footerSource.textContent = dict.footerSource;
    el.footerLine1.innerHTML = dict.footerLine1;
    el.footerLine2.innerHTML = dict.footerLine2;

    const thMap = {
      code: dict.thCode,
      name: dict.thProvince,
      region: dict.thRegion,
      gpp: dict.thGpp,
      yoy: dict.thYoy,
      perCapita: dict.thPerCapita,
      natPerCapRank: dict.thNatPerCapRank,
      population: dict.thPop,
      rank2024: dict.thRank2024
    };
    document.querySelectorAll(".data-table thead th[data-sort]").forEach((th) => {
      const key = th.dataset.sort;
      const ind = th.querySelector(".sort-ind");
      th.firstChild.textContent = thMap[key] + " ";
      if (ind) {
        ind.textContent = state.sortKey === key ? (state.sortDir === "asc" ? "▲" : "▼") : "";
      }
      th.classList.toggle("active-sort", state.sortKey === key);
    });

    el.btnLangTh.classList.toggle("active", state.lang === "th");
    el.btnLangEn.classList.toggle("active", state.lang === "en");

    populateYearOptions();
    populateAreaOptions();
  }

  function renderNotesAndFilterHighlights() {
    const dict = t();
    const yMeta = state.data.metadata.years.find((y) => y.year_key === state.year);
    const yrLabel = formatYearDisplay(state.year);
    if (yMeta.status === "r") {
      el.yearStatusNote.textContent = dict.noteRevised(yrLabel);
    } else if (yMeta.status === "p") {
      el.yearStatusNote.textContent = dict.notePrelim(yrLabel);
    } else {
      el.yearStatusNote.textContent = dict.noteFinal(yrLabel);
    }

    const isCvm = state.mode === "chain_volume_measures";
    el.cvmWarningNote.textContent = isCvm ? dict.noteCvm : dict.noteCmpMode;
    el.cvmWarningNote.classList.remove("hidden");
    el.cvmWarningNote.classList.toggle("note-cvm", isCvm);
    el.cvmWarningNote.classList.toggle("note-cmp", !isCvm);

    el.btnModeCmp.classList.toggle("active", !isCvm);
    el.btnModeCvm.classList.toggle("active", isCvm);
    el.selectAreaType.classList.toggle("is-filtered", state.areaTypeFilter !== "all");
    el.selectArea.classList.toggle("is-filtered", state.areaKey !== "whole_kingdom:WHOLE KINGDOM");
    el.selectYear.classList.toggle("is-filtered", state.year !== "2024");
  }

  function renderKPIs() {
    const dict = t();
    const areaObj = getSelectedAreaObject();
    const { areaType } = parseAreaCompositeKey(state.areaKey);
    const isCvm = state.mode === "chain_volume_measures";
    const valBlock = areaObj[state.mode];
    const cmpBlock = areaObj.current_market_prices;

    const yearInt = Number(state.year);
    const yrLabel = formatYearDisplay(state.year);
    const isBk = isBuengKanSelected();
    const isBkPre2011 = isBk && yearInt < 2011;
    const isFirstValidYear = yearInt <= 1995 || (isBk && yearInt === 2011);
    const prevKey = isFirstValidYear ? null : String(yearInt - 1);

    // 1. Total GPP / GRP / GDP
    el.kpiLabelTotal.textContent = dict[`kpiTotal_${areaType}`];
    el.kpiBadgeMode.textContent = `${isCvm ? dict.modeCvm : dict.modeCmp} · ${yrLabel}`;
    const totalVal = isBkPre2011 ? null : valBlock.total[state.year];
    const prevTotalVal = prevKey ? valBlock.total[prevKey] : null;
    const wkCmpYear = state.data.whole_kingdom.current_market_prices.total[state.year];
    const cmpTotalYear = isBkPre2011 ? null : cmpBlock.total[state.year];
    if (isBkPre2011) {
      el.kpiValueTotal.textContent = "—";
      el.kpiYoY.className = "kpi-delta flat";
      el.kpiYoY.textContent = dict.naBuengKanPre2011;
      el.kpiUnitTotal.textContent = dict.unitMillionBaht;
    } else {
      el.kpiValueTotal.textContent = formatNum(totalVal, 0);
      const yoy = formatYoY(totalVal, prevTotalVal);
      el.kpiYoY.className = `kpi-delta ${yoy.cls}`;
      el.kpiYoY.textContent = prevKey ? `${yoy.text} (${dict.yoyVsPrev})` : dict.noPrevYear;
      if (!isCvm && Number.isFinite(wkCmpYear) && wkCmpYear > 0 && Number.isFinite(cmpTotalYear)) {
        const sharePct = ((cmpTotalYear / wkCmpYear) * 100).toFixed(1);
        el.kpiUnitTotal.textContent = `${dict.unitMillionBaht} · ${sharePct}% ${dict.gdpShareLabel}`;
      } else if (isCvm) {
        const cvmTotSeries = areaObj.chain_volume_measures.total;
        const cagrVal = isBk
          ? computeCagrPct(cvmTotSeries["2011"], cvmTotSeries["2024"], 13)
          : computeCagrPct(cvmTotSeries["1995"], cvmTotSeries["2024"], 29);
        const cagrLbl = isBk ? "CAGR (2011–2024p)" : "CAGR (1995–2024p)";
        el.kpiUnitTotal.textContent = `${dict.unitMillionBaht} · ${cagrLbl}: ${formatSignedPct(cagrVal, 2)}`;
      } else {
        el.kpiUnitTotal.textContent = dict.unitMillionBaht;
      }
    }

    // 2. Per Capita (always from Current Market Prices)
    const pcVal = isBkPre2011 ? null : (cmpBlock.per_capita_baht ? cmpBlock.per_capita_baht[state.year] : null);
    const prevPcVal = prevKey && cmpBlock.per_capita_baht ? cmpBlock.per_capita_baht[prevKey] : null;
    if (isBkPre2011) {
      el.kpiValuePerCapita.textContent = "—";
      el.kpiPerCapitaYoY.className = "kpi-delta flat";
      el.kpiPerCapitaYoY.textContent = dict.naBuengKanPre2011;
    } else {
      el.kpiValuePerCapita.textContent = formatNum(pcVal, 0);
      const pcYoy = formatYoY(pcVal, prevPcVal);
      el.kpiPerCapitaYoY.className = `kpi-delta ${pcYoy.cls}`;
      el.kpiPerCapitaYoY.textContent = prevKey ? `${pcYoy.text} (${dict.yoyVsPrev})` : dict.noPrevYear;
    }
    el.kpiBadgePerCapita.textContent = `${dict.notePerCapitaCmp} · ${yrLabel}`;
    el.kpiBadgePerCapita.classList.remove("hidden");
    el.kpiBadgePerCapita.classList.toggle("kpi-badge-note", isCvm);

    // 3. Population (always from Current Market Prices)
    const popVal = isBkPre2011 ? null : (cmpBlock.population_thousand_persons ? cmpBlock.population_thousand_persons[state.year] : null);
    const wkPop = state.data.whole_kingdom.current_market_prices.population_thousand_persons[state.year];
    if (isBkPre2011) {
      el.kpiValuePop.textContent = "—";
      el.kpiPopNote.textContent = dict.naBuengKanPre2011;
    } else {
      el.kpiValuePop.textContent = formatNum(popVal, 0);
      if (Number.isFinite(popVal) && Number.isFinite(wkPop) && wkPop > 0) {
        el.kpiPopNote.textContent = `${dict.popShareWk}: ${((popVal / wkPop) * 100).toFixed(1)}% (${yrLabel})`;
      } else {
        el.kpiPopNote.textContent = "—";
      }
    }
    el.kpiBadgePop.textContent = `${dict.notePerCapitaCmp} · ${yrLabel}`;
    el.kpiBadgePop.classList.remove("hidden");
    el.kpiBadgePop.classList.toggle("kpi-badge-note", isCvm);

    // 4. National Per Capita Rank (1-76 pre-2011, 1-77 from 2011+) + Regional Rank
    el.kpiBadgeRank.classList.add("hidden");
    el.kpiRankSub2.classList.add("hidden");
    const natRankMap = computeNationalPerCapitaRanks(state.year);
    const natTotal = natRankMap.size;

    if (areaType === "province") {
      el.kpiLabelRank.textContent = `${dict.kpiRankBase} (1–${natTotal})`;
      const natInfo = natRankMap.get(areaObj.code);

      if (isBkPre2011 || !natInfo) {
        el.kpiValueRank.textContent = "—";
        el.kpiBadgeRank.textContent = yrLabel;
        el.kpiBadgeRank.classList.remove("hidden");
        el.kpiRankSub.textContent = dict.naBuengKanPre2011;
      } else {
        el.kpiValueRank.textContent = `#${natInfo.rank} / ${natInfo.total}`;
        el.kpiBadgeRank.textContent = `${dict.notePerCapitaCmp} · ${yrLabel}`;
        el.kpiBadgeRank.classList.remove("hidden");
        el.kpiRankSub.textContent = dict.rankNatPerCapSub(natInfo.rank, natInfo.total, yrLabel);

        const regRankInfo = computeRegionalGppRanks(state.year, state.mode).get(areaObj.code);
        const modeLabel = isCvm ? dict.modeCvm : dict.modeCmp;
        if (regRankInfo) {
          el.kpiRankSub2.textContent = dict.rankProvinceRegSub(
            regRankInfo.rank,
            regRankInfo.total,
            getRegionDisplayName(areaObj.region_name),
            yrLabel,
            modeLabel
          );
          el.kpiRankSub2.classList.remove("hidden");
        }
      }
    } else if (areaType === "region") {
      el.kpiLabelRank.textContent = dict.kpiRankRegion;
      const sortedRegions = Object.values(state.data.regions).sort(
        (a, b) => (b[state.mode].total[state.year] || 0) - (a[state.mode].total[state.year] || 0)
      );
      const sortedRegPc = Object.values(state.data.regions).sort(
        (a, b) => (b.current_market_prices.per_capita_baht[state.year] || 0) - (a.current_market_prices.per_capita_baht[state.year] || 0)
      );
      const rank = sortedRegions.findIndex((r) => String(r.code) === String(areaObj.code)) + 1;
      const pcRank = sortedRegPc.findIndex((r) => String(r.code) === String(areaObj.code)) + 1;
      el.kpiValueRank.textContent = `#${rank} / ${sortedRegions.length}`;
      el.kpiBadgeRank.textContent = yrLabel;
      el.kpiBadgeRank.classList.remove("hidden");
      el.kpiRankSub.textContent = dict.rankRegionSub(rank, sortedRegions.length, pcRank, yrLabel);
    } else if (areaType === "whole_kingdom") {
      el.kpiLabelRank.textContent = `${dict.kpiRankBase} (1–${natTotal})`;
      el.kpiValueRank.textContent = `1–${natTotal}`;
      el.kpiBadgeRank.textContent = `${dict.notePerCapitaCmp} · ${yrLabel}`;
      el.kpiBadgeRank.classList.remove("hidden");

      const pcVals = Object.values(state.data.provinces)
        .filter((p) => !(p.code === "0120" && yearInt < 2011))
        .map((p) => p.current_market_prices.per_capita_baht?.[state.year])
        .filter((v) => Number.isFinite(v) && v > 0);
      const maxPc = pcVals.length ? Math.max(...pcVals) : null;
      const minPc = pcVals.length ? Math.min(...pcVals) : null;
      const gapRatio = maxPc && minPc > 0 ? (maxPc / minPc).toFixed(1) : "—";
      el.kpiRankSub.textContent = dict.rankWkSubGap(gapRatio, natTotal, yrLabel);
    } else {
      el.kpiLabelRank.textContent = `${dict.kpiRankBase} (1–${natTotal})`;
      el.kpiValueRank.textContent = "—";
      el.kpiRankSub.textContent = dict.rankOtherSub;
    }

    const showBkKpi = isBk || isBuengKanRegionOrCluster();
    setBkInlineNote(
      el.kpiBuengKanNote,
      showBkKpi,
      isBk ? dict.noteBuengKanSpecial : dict.noteBuengKanScope
    );
  }

  function renderCrisesTab() {
    const dict = t();
    const areaObj = getSelectedAreaObject();
    const { areaType, key } = parseAreaCompositeKey(state.areaKey);
    const items = [
      { type: "whole_kingdom", key: "WHOLE KINGDOM", label: dict.wholeKingdomName, obj: state.data.whole_kingdom },
      ...Object.entries(state.data.regions).map(([rCode, rObj]) => ({
        type: "region",
        key: rCode,
        label: getRegionDisplayName(rObj.name),
        obj: rObj
      }))
    ];

    const deltaCell = (val) => {
      const cls = val > 0.005 ? "up" : val < -0.005 ? "down" : "flat";
      return `<td class="num-col"><span class="kpi-delta ${cls}">${formatSignedPct(val, 1)}</span></td>`;
    };

    const activeAreaRow = (() => {
      if (areaType !== "province" && areaType !== "cluster") return "";
      const obj = areaObj;
      const cvm = obj.chain_volume_measures.total;
      const isBk = isBuengKanSelected();
      const g98 = !isBk && cvm["1997"] > 0 ? ((cvm["1998"] / cvm["1997"]) - 1) * 100 : null;
      const g09 = !isBk && cvm["2008"] > 0 ? ((cvm["2009"] / cvm["2008"]) - 1) * 100 : null;
      const g11 = !isBk && cvm["2010"] > 0 ? ((cvm["2011"] / cvm["2010"]) - 1) * 100 : null;
      const g20 = cvm["2019"] > 0 ? ((cvm["2020"] / cvm["2019"]) - 1) * 100 : null;
      const vs19 = cvm["2019"] > 0 ? ((cvm["2024"] / cvm["2019"]) - 1) * 100 : null;
      const cagr = isBk
        ? computeCagrPct(cvm["2011"], cvm["2024"], 13)
        : computeCagrPct(cvm["1995"], cvm["2024"], 29);
      const cellOpt = (val) => {
        if (val === null || val === undefined || Number.isNaN(val)) return `<td class="num-col">—</td>`;
        return deltaCell(val);
      };
      const tag = state.lang === "th"
        ? (areaType === "province" ? "[จังหวัดที่เลือก]" : "[กลุ่มที่เลือก]")
        : (areaType === "province" ? "[Selected Province]" : "[Selected Group]");
      const cagrTag = isBk ? " (2011–2024p)" : "";
      return `
        <tr class="is-active-row">
          <td><strong>${getAreaLabel(areaType, key, obj)}</strong> <span class="insight-scope-pill ${areaType === "province" ? "is-prov" : "is-cluster"}">${tag}</span></td>
          ${cellOpt(g98)}
          ${cellOpt(g09)}
          ${cellOpt(g11)}
          ${cellOpt(g20)}
          ${cellOpt(vs19)}
          <td class="num-col"><span class="kpi-delta ${(cagr ?? 0) >= 0 ? "up" : "down"}">${formatSignedPct(cagr, 2)}${cagrTag}</span></td>
        </tr>
      `;
    })();

    const rowsHtml = activeAreaRow + items
      .map((item) => {
        const cvm = item.obj.chain_volume_measures.total;
        const g98 = ((cvm["1998"] / cvm["1997"]) - 1) * 100;
        const g09 = ((cvm["2009"] / cvm["2008"]) - 1) * 100;
        const g11 = ((cvm["2011"] / cvm["2010"]) - 1) * 100;
        const g20 = ((cvm["2020"] / cvm["2019"]) - 1) * 100;
        const vs19 = ((cvm["2024"] / cvm["2019"]) - 1) * 100;
        const c29 = computeCagrPct(cvm["1995"], cvm["2024"], 29);
        const isActive =
          (areaType === item.type && key === item.key) ||
          (areaType === "province" && item.type === "region" && state.data.provinces[key]?.region_code === item.key);
        return `
          <tr class="${isActive ? "is-active-row" : ""}" data-jump-type="${item.type}" data-jump-key="${item.key}">
            <td><strong>${item.label}</strong></td>
            ${deltaCell(g98)}
            ${deltaCell(g09)}
            ${deltaCell(g11)}
            ${deltaCell(g20)}
            ${deltaCell(vs19)}
            <td class="num-col"><span class="kpi-delta ${(c29 ?? 0) >= 0 ? "up" : "down"}">${formatSignedPct(c29, 2)}</span></td>
          </tr>
        `;
      })
      .join("");

    const summaryNote =
      state.lang === "th"
        ? "ข้อค้นพบ 30 ปี: ช่องว่าง GPP ต่อหัวระดับจังหวัดลดจาก 32.0 เท่า (ปี 2000) เหลือ 14.3 เท่า (2024p) ขณะที่ภาคตะวันออกเฉียงเหนือเป็นภาคเดียวที่ไม่หดตัวในปี 2009 (+6.3%), 2011 (+7.3%) และ 2020 (+0.3%)"
        : "30-Yr Discovery: Provincial per-capita gap narrowed from 32.0x (2000) to 14.3x (2024p); Northeastern is the only region never contracting in 2009 (+6.3%), 2011 (+7.3%), or 2020 (+0.3%).";

    el.insightViewCrises.innerHTML = `
      <p class="panel-subtitle">${dict.crisesIntro}</p>
      <div class="insight-mini-table-wrap">
        <table class="insight-mini-table">
          <thead>
            <tr>
              <th>${dict.thCrisisArea}</th>
              <th class="num-col">${dict.thCrisis98}</th>
              <th class="num-col">${dict.thCrisis09}</th>
              <th class="num-col">${dict.thCrisis11}</th>
              <th class="num-col">${dict.thCrisis20}</th>
              <th class="num-col">${dict.thCrisisVs19}</th>
              <th class="num-col">${dict.thCrisisCagr}</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      <p class="panel-subtitle">${summaryNote}</p>
    `;

    el.insightViewCrises.querySelectorAll("tbody tr[data-jump-key]").forEach((tr) => {
      tr.addEventListener("click", () => {
        const jType = tr.dataset.jumpType;
        const jKey = tr.dataset.jumpKey;
        state.areaKey = `${jType}:${jKey}`;
        if (state.areaTypeFilter !== "all" && state.areaTypeFilter !== jType) {
          state.areaTypeFilter = "all";
          el.selectAreaType.value = "all";
          populateAreaOptions();
        }
        el.selectArea.value = state.areaKey;
        updateDashboard();
      });
    });
  }

  function renderCorridorsTab() {
    const dict = t();
    const { areaType, key } = parseAreaCompositeKey(state.areaKey);
    const areaObj = getSelectedAreaObject();
    const wkCmp24 = state.data.whole_kingdom.current_market_prices.total["2024"];
    const targetCorridors = [
      "EASTERN SUBREGION 1 (Eastern Economic Corridor : EEC)",
      "Central-Western Economic Corridor : CWEC",
      "Special Border Economic Zone",
      "Northeastern Economic Corridor : NeEC",
      "Southern Economic Corridor : SEC",
      "Northern Economic Corridor : NEC"
    ];

    const deltaCell = (val) => {
      const cls = val > 0.005 ? "up" : val < -0.005 ? "down" : "flat";
      return `<td class="num-col"><span class="kpi-delta ${cls}">${formatSignedPct(val, 1)}</span></td>`;
    };

    const activeProvName = areaType === "province" ? areaObj.name.toUpperCase() : null;
    const renderCorRow = (cName, extraTag = "") => {
      const cl = state.data.clusters[cName];
      const cmp = cl.current_market_prices;
      const cvm = cl.chain_volume_measures.total;
      const sh24 = (cmp.total["2024"] / wkCmp24) * 100;
      const pc24 = cmp.per_capita_baht["2024"];
      const ag24 = (cmp.sectors["Agriculture, forestry and fishing"]["2024"] / cmp.total["2024"]) * 100;
      const ind24 = (cmp.sectors["Industrial"]["2024"] / cmp.total["2024"]) * 100;
      const srv24 = (cmp.sectors["Services"]["2024"] / cmp.total["2024"]) * 100;
      const c29 = computeCagrPct(cvm["1995"], cvm["2024"], 29);
      const vs19 = ((cvm["2024"] / cvm["2019"]) - 1) * 100;
      const g24 = ((cvm["2024"] / cvm["2023"]) - 1) * 100;
      const hasSelectedProv = activeProvName && resolveClusterMemberCodes(cl).includes(key);
      const isActive = (areaType === "cluster" && key === cName) || Boolean(hasSelectedProv);
      return `
        <tr class="${isActive ? "is-active-row" : ""}" data-cor-key="${cName}">
          <td><strong>${getAreaLabel("cluster", cName, cl)}</strong>${extraTag}</td>
          <td class="num-col">${sh24.toFixed(1)}%</td>
          <td class="num-col">${formatNum(pc24, 0)}</td>
          <td class="num-col">${ag24.toFixed(0)}/${ind24.toFixed(0)}/${srv24.toFixed(0)}</td>
          <td class="num-col"><span class="kpi-delta up">${formatSignedPct(c29, 2)}</span></td>
          ${deltaCell(vs19)}
          ${deltaCell(g24)}
        </tr>
      `;
    };

    const customClusterRow =
      areaType === "cluster" && !targetCorridors.includes(key) && state.data.clusters[key]
        ? renderCorRow(
            key,
            ` <span class="insight-scope-pill is-cluster">${state.lang === "th" ? "[กลุ่มที่เลือก]" : "[Selected]"}</span>`
          )
        : "";

    const rowsHtml =
      customClusterRow +
      targetCorridors
        .filter((cName) => state.data.clusters[cName])
        .map((cName) => renderCorRow(cName))
        .join("");

    el.insightViewCorridors.innerHTML = `
      <p class="panel-subtitle">${dict.corridorsIntro}</p>
      <div class="insight-mini-table-wrap">
        <table class="insight-mini-table">
          <thead>
            <tr>
              <th>${dict.thCorName}</th>
              <th class="num-col">${dict.thCorShare}</th>
              <th class="num-col">${dict.thCorPc}</th>
              <th class="num-col">${dict.thCorStruct}</th>
              <th class="num-col">${dict.thCorCagr}</th>
              <th class="num-col">${dict.thCorVs19}</th>
              <th class="num-col">${dict.thCorG24}</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;

    el.insightViewCorridors.querySelectorAll("tbody tr[data-cor-key]").forEach((tr) => {
      tr.addEventListener("click", () => {
        state.areaKey = `cluster:${tr.dataset.corKey}`;
        if (state.areaTypeFilter !== "all" && state.areaTypeFilter !== "cluster") {
          state.areaTypeFilter = "all";
          el.selectAreaType.value = "all";
          populateAreaOptions();
        }
        el.selectArea.value = state.areaKey;
        updateDashboard();
      });
    });
  }

  function summarizeArea2024p(areaObj, isBk = false) {
    const cmp = areaObj.current_market_prices;
    const cvm = areaObj.chain_volume_measures;
    const cmp24 = cmp.total["2024"] ?? 0;
    const cvm24 = cvm.total["2024"] ?? 0;
    const cvm23 = cvm.total["2023"] ?? 0;
    const cvm22 = cvm.total["2022"] ?? 0;
    const cvm19 = cvm.total["2019"] ?? 0;
    const cvm20 = cvm.total["2020"] ?? 0;
    const baseYear = isBk ? "2011" : "1995";
    const cagrPeriods = isBk ? 13 : 29;

    const yoy24 = cvm23 > 0 ? ((cvm24 / cvm23) - 1) * 100 : null;
    const yoy23 = cvm22 > 0 ? ((cvm23 / cvm22) - 1) * 100 : null;
    const vs19 = cvm19 > 0 ? ((cvm24 / cvm19) - 1) * 100 : null;
    const shock20 = cvm19 > 0 ? ((cvm20 / cvm19) - 1) * 100 : null;
    const cagr = computeCagrPct(cvm.total[baseYear], cvm24, cagrPeriods);

    const l2Calc = (secKey) => {
      const sCmp = cmp.sectors[secKey]?.["2024"] ?? 0;
      const sCvm24 = cvm.sectors[secKey]?.["2024"] ?? 0;
      const sCvm23 = cvm.sectors[secKey]?.["2023"] ?? 0;
      const sCvm19 = cvm.sectors[secKey]?.["2019"] ?? 0;
      return {
        share: cmp24 > 0 ? (sCmp / cmp24) * 100 : 0,
        yoy24: sCvm23 > 0 ? ((sCvm24 / sCvm23) - 1) * 100 : null,
        vs19: sCvm19 > 0 ? ((sCvm24 / sCvm19) - 1) * 100 : null
      };
    };

    const ag = l2Calc("Agriculture, forestry and fishing");
    const ind = l2Calc("Industrial");
    const srv = l2Calc("Services");

    const l3List = getLeafSectorsMeta()
      .map((s) => {
        const sCmp24 = cmp.sectors[s.name]?.["2024"] ?? 0;
        const sCvm24 = cvm.sectors[s.name]?.["2024"] ?? 0;
        const sCvm23 = cvm.sectors[s.name]?.["2023"] ?? 0;
        const sCvm19 = cvm.sectors[s.name]?.["2019"] ?? 0;
        return {
          name: s.name,
          label: getSectorDisplayName(s.name),
          share: cmp24 > 0 ? (sCmp24 / cmp24) * 100 : 0,
          yoy24: sCvm23 > 0 ? ((sCvm24 / sCvm23) - 1) * 100 : null,
          vs19: sCvm19 > 0 ? ((sCvm24 / sCvm19) - 1) * 100 : null
        };
      });

    const topShares = [...l3List].sort((a, b) => b.share - a.share).slice(0, 3);
    const sigGrowers = l3List
      .filter((s) => s.share >= 1.5 && s.yoy24 !== null && s.yoy24 > 0.05)
      .sort((a, b) => b.yoy24 - a.yoy24)
      .slice(0, 2);
    const fallbackGrowers = sigGrowers.length > 0
      ? sigGrowers
      : l3List.filter((s) => s.yoy24 !== null && s.yoy24 > 0.05).sort((a, b) => b.yoy24 - a.yoy24).slice(0, 2);
    const sigDrags = l3List
      .filter((s) => s.share >= 1.5 && s.yoy24 !== null && s.yoy24 < -0.05)
      .sort((a, b) => a.yoy24 - b.yoy24)
      .slice(0, 2);

    return {
      cmp24,
      pc24: cmp.per_capita_baht?.["2024"] ?? null,
      pop24: cmp.population_thousand_persons?.["2024"] ?? null,
      yoy24,
      yoy23,
      vs19,
      shock20,
      cagr,
      baseYear,
      ag,
      ind,
      srv,
      topShares,
      topGrowers: fallbackGrowers,
      topDrags: sigDrags,
      l3Map: Object.fromEntries(l3List.map((s) => [s.name, s]))
    };
  }

  function updateRegionalCardOverflowToggles() {
    if (!el.regionalOverviewGrid || el.regionalOverviewGrid.classList.contains("hidden")) return;
    const expandLabel = state.lang === "th" ? "ขยายข้อความ" : "Expand";
    const collapseLabel = state.lang === "th" ? "ยุบข้อความ" : "Collapse";

    el.regionalOverviewGrid.querySelectorAll(".reg-mini-card").forEach((card) => {
      const driver = card.querySelector(".reg-mini-driver");
      const toggle = card.querySelector(".reg-mini-toggle");
      if (!driver || !toggle) return;

      const wasExpanded = card.classList.contains("is-expanded");
      if (wasExpanded) card.classList.remove("is-expanded");
      const overflows = driver.scrollHeight > driver.clientHeight + 1;
      if (wasExpanded && overflows) card.classList.add("is-expanded");

      toggle.classList.toggle("hidden", !overflows);
      const isExpanded = card.classList.contains("is-expanded");
      toggle.textContent = isExpanded ? "▲" : "▼";
      toggle.setAttribute("aria-expanded", String(isExpanded));
      const label = isExpanded ? collapseLabel : expandLabel;
      toggle.title = label;
      toggle.setAttribute("aria-label", label);
    });
  }

  function renderInsightsPanel() {
    const dict = t();
    const ins = NESDC_INSIGHTS[state.lang];
    const areaObj = getSelectedAreaObject();
    const { areaType, key } = parseAreaCompositeKey(state.areaKey);
    const isBk = isBuengKanSelected();

    el.insightsBody.classList.toggle("hidden", state.insightsCollapsed);
    el.btnToggleInsights.textContent = state.insightsCollapsed ? dict.btnInsightsShow : dict.btnInsightsHide;
    el.btnToggleInsights.classList.toggle("active", !state.insightsCollapsed);

    [el.tabInsightDrivers, el.tabInsightCrises, el.tabInsightCorridors].forEach((btn) => {
      const active = btn.dataset.insightTab === state.insightTab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    el.insightViewDrivers.classList.toggle("hidden", state.insightTab !== "drivers");
    el.insightViewCrises.classList.toggle("hidden", state.insightTab !== "crises");
    el.insightViewCorridors.classList.toggle("hidden", state.insightTab !== "corridors");

    el.insightMethodFootnote.textContent = ins.methodFootnote;
    if (el.insightsYearLockNotice) {
      if (state.year !== "2024") {
        el.insightsYearLockNotice.textContent = dict.insightsYearLockNotice(formatYearDisplay(state.year));
        el.insightsYearLockNotice.classList.remove("hidden");
      } else {
        el.insightsYearLockNotice.classList.add("hidden");
      }
    }
    const activeAreaLabel = getAreaLabel(areaType, key, areaObj);
    if (state.insightTab === "crises") {
      el.insightsSubtitle.textContent = `[${activeAreaLabel}] ${dict.crisesIntro}`;
      renderCrisesTab(areaType, key, areaObj);
      return;
    }
    if (state.insightTab === "corridors") {
      el.insightsSubtitle.textContent = `[${activeAreaLabel}] ${dict.corridorsIntro}`;
      renderCorridorsTab();
      return;
    }

    const cvmTot = areaObj.chain_volume_measures.total;
    const cmpTot = areaObj.current_market_prices.total;
    const wkCmp24 = state.data.whole_kingdom.current_market_prices.total["2024"];

    const cagrVal = isBk
      ? computeCagrPct(cvmTot["2011"], cvmTot["2024"], 13)
      : computeCagrPct(cvmTot["1995"], cvmTot["2024"], 29);
    const vs2019Val = cvmTot["2019"] > 0 ? ((cvmTot["2024"] / cvmTot["2019"]) - 1) * 100 : null;
    const g24Val = cvmTot["2023"] > 0 ? ((cvmTot["2024"] / cvmTot["2023"]) - 1) * 100 : null;
    const share24 = wkCmp24 > 0 ? (cmpTot["2024"] / wkCmp24) * 100 : null;

    const metricTone = (val) => (val === null ? "" : val > 0.005 ? "up" : val < -0.005 ? "down" : "");
    const chips = [
      {
        label: isBk ? dict.metricCagr13Bk : dict.metricCagr29,
        value: formatSignedPct(cagrVal, 2),
        cls: metricTone(cagrVal)
      },
      {
        label: dict.metricVs2019,
        value: formatSignedPct(vs2019Val, 1),
        cls: metricTone(vs2019Val)
      },
      {
        label: dict.metricGrowth24,
        value: formatSignedPct(g24Val, 1),
        cls: metricTone(g24Val)
      }
    ];

    if (areaType === "province") {
      const natMap24 = computeNationalPerCapitaRanks("2024");
      const nat24 = natMap24.get(areaObj.code);
      const pc24 = areaObj.current_market_prices.per_capita_baht["2024"];
      chips.push({
        label: dict.metricPc24,
        value: nat24 ? `${formatNum(pc24, 0)} (#${nat24.rank}/${nat24.total})` : formatNum(pc24, 0),
        cls: "cyan"
      });
    } else {
      chips.push({
        label: dict.metricShare24,
        value: share24 !== null ? `${share24.toFixed(1)}%` : "—",
        cls: "cyan"
      });
    }

    el.insightsMetricsRow.innerHTML = chips
      .map(
        (c) => `
        <div class="insight-metric-chip">
          <span class="insight-metric-label">${c.label}</span>
          <span class="insight-metric-value ${c.cls}">${c.value}</span>
        </div>`
      )
      .join("");

    el.regionalOverviewGrid.classList.toggle("hidden", areaType !== "whole_kingdom");

    if (areaType === "whole_kingdom") {
      el.insightsSubtitle.textContent = ins.whole_kingdom.subtitle;
      el.insightDriversTitle.textContent = state.lang === "th"
        ? "แรงขับเคลื่อนเชิงโครงสร้างระดับประเทศ ปี พ.ศ. 2567p"
        : "National Structural Growth Drivers (2024p)";
      el.insightHighlightsTitle.textContent = state.lang === "th"
        ? "จุดเด่น-จุดเปราะบางระดับประเทศ & ระยะยาว 30 ปี"
        : "National Highlights & 30-Year Structural Context";
      el.insightDriversText.textContent = ins.whole_kingdom.drivers;
      el.insightHighlightsText.textContent = ins.whole_kingdom.highlights;

      const sortedRegions = Object.entries(state.data.regions).sort(
        (a, b) => b[1].current_market_prices.total["2024"] - a[1].current_market_prices.total["2024"]
      );
      el.regionalOverviewGrid.innerHTML = "";
      sortedRegions.forEach(([rCode, rObj]) => {
        const rCvm = rObj.chain_volume_measures.total;
        const rG24 = ((rCvm["2024"] / rCvm["2023"]) - 1) * 100;
        const rSh = (rObj.current_market_prices.total["2024"] / wkCmp24) * 100;
        const rPc = rObj.current_market_prices.per_capita_baht["2024"];
        const rCagr = computeCagrPct(rCvm["1995"], rCvm["2024"], 29);
        const expandLabel = state.lang === "th" ? "ขยายข้อความ" : "Expand";
        const collapseLabel = state.lang === "th" ? "ยุบข้อความ" : "Collapse";

        const card = document.createElement("div");
        card.className = "reg-mini-card";
        card.setAttribute("role", "button");
        card.tabIndex = 0;
        card.innerHTML = `
          <div class="reg-mini-top">
            <span class="reg-mini-name">${getRegionDisplayName(rObj.name)}</span>
            <span class="reg-mini-growth ${rG24 >= 0 ? "up" : "down"}" style="color:${rG24 >= 0 ? "var(--neon-green)" : "var(--danger)"}">${formatSignedPct(rG24, 1)}</span>
          </div>
          <div class="reg-mini-meta">${rSh.toFixed(1)}% GDP · CAGR (1995–2024p) ${formatSignedPct(rCagr, 2)} · ${formatNum(rPc, 0)} ${state.lang === "th" ? "฿/คน" : "฿/person"}</div>
          <div class="reg-mini-driver-wrap">
            <div class="reg-mini-driver">${ins.regions[rCode]?.highlights || ""}</div>
            <button type="button" class="reg-mini-toggle hidden" aria-expanded="false" title="${expandLabel}" aria-label="${expandLabel}">▼</button>
          </div>
        `;

        const selectRegion = () => {
          state.areaKey = `region:${rCode}`;
          if (state.areaTypeFilter !== "all" && state.areaTypeFilter !== "region") {
            state.areaTypeFilter = "all";
            el.selectAreaType.value = "all";
            populateAreaOptions();
          }
          el.selectArea.value = state.areaKey;
          updateDashboard();
        };

        card.addEventListener("click", selectRegion);
        card.addEventListener("keydown", (e) => {
          if (e.target !== card) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selectRegion();
          }
        });

        const toggleBtn = card.querySelector(".reg-mini-toggle");
        toggleBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const expanded = card.classList.toggle("is-expanded");
          toggleBtn.textContent = expanded ? "▲" : "▼";
          toggleBtn.setAttribute("aria-expanded", String(expanded));
          const lbl = expanded ? collapseLabel : expandLabel;
          toggleBtn.title = lbl;
          toggleBtn.setAttribute("aria-label", lbl);
        });

        el.regionalOverviewGrid.appendChild(card);
      });
      requestAnimationFrame(updateRegionalCardOverflowToggles);
    } else if (areaType === "region") {
      const rIns = ins.regions[key];
      const stats = summarizeArea2024p(areaObj, false);
      const regLabel = getRegionDisplayName(areaObj.name);
      const regProvs = Object.values(state.data.provinces).filter((p) => p.region_code === key);
      const regRankedByG24 = regProvs
        .map((p) => ({
          label: getAreaLabel("province", p.code, p),
          g24: ((p.chain_volume_measures.total["2024"] / p.chain_volume_measures.total["2023"]) - 1) * 100
        }))
        .sort((a, b) => b.g24 - a.g24);
      const top2P = regRankedByG24.slice(0, 2).map((p) => `${p.label} (${formatSignedPct(p.g24, 1)})`).join(", ");
      const lowP = regRankedByG24[regRankedByG24.length - 1];

      el.insightsSubtitle.textContent =
        state.lang === "th"
          ? `ระดับภาค: ${regLabel} (${regProvs.length} จังหวัด) — ข้อมูลคงที่ปี พ.ศ. 2567p (CVM)`
          : `Regional Scope: ${regLabel} (${regProvs.length} provinces) — Fixed 2024p Baseline (CVM)`;
      el.insightDriversTitle.textContent =
        state.lang === "th"
          ? `แรงขับเคลื่อนเชิงโครงสร้างระดับภาค: ${regLabel} (พ.ศ. 2567p)`
          : `Regional Growth Drivers: ${regLabel} (2024p)`;
      el.insightHighlightsTitle.textContent =
        state.lang === "th"
          ? `จุดเด่น-จุดเปราะบางระดับภาค & จังหวัดใน${regLabel}`
          : `Regional Highlights & Intra-Regional Dynamics (${regLabel})`;

      const regHeadSummary =
        state.lang === "th"
          ? `GRP ปี พ.ศ. 2567p: ${formatNum(stats.cmp24, 0)} ล้านบาท (${((stats.cmp24 / wkCmp24) * 100).toFixed(1)}% ของ GDP) · ต่อหัว ${formatNum(stats.pc24, 0)} บาท · โครงสร้าง เกษตร/อุตสาหกรรม/บริการ: ${stats.ag.share.toFixed(1)}% / ${stats.ind.share.toFixed(1)}% / ${stats.srv.share.toFixed(1)}%`
          : `2024p GRP: ${formatNum(stats.cmp24, 0)}M Baht (${((stats.cmp24 / wkCmp24) * 100).toFixed(1)}% of GDP) · Per capita ${formatNum(stats.pc24, 0)} Baht · Agri/Ind/Services: ${stats.ag.share.toFixed(1)}% / ${stats.ind.share.toFixed(1)}% / ${stats.srv.share.toFixed(1)}%`;

      const regProvSpread =
        state.lang === "th"
          ? `จังหวัดโตเด่นปี 2567p ในภาค: ${top2P} | ต่ำสุดในภาค: ${lowP.label} (${formatSignedPct(lowP.g24, 1)})`
          : `Fastest provinces in 2024p: ${top2P} | Weakest: ${lowP.label} (${formatSignedPct(lowP.g24, 1)})`;

      el.insightDriversText.innerHTML = `
        <div class="insight-subblock">
          <span class="insight-scope-pill is-reg">${state.lang === "th" ? `ข้อมูลเฉพาะระดับภาค: ${regLabel}` : `Regional Data: ${regLabel}`}</span>
          <p>${regHeadSummary}</p>
        </div>
        <div class="insight-subblock">
          <p>${rIns ? rIns.drivers : "—"}</p>
        </div>`;

      el.insightHighlightsText.innerHTML = `
        <div class="insight-subblock">
          <span class="insight-scope-pill is-reg">${state.lang === "th" ? `ผลประกอบการจังหวัดใน${regLabel} (พ.ศ. 2567p)` : `Provinces in ${regLabel} (2024p)`}</span>
          <p>${regProvSpread}</p>
        </div>
        <div class="insight-subblock">
          <p>${rIns ? rIns.highlights : "—"}</p>
        </div>`;
    } else if (areaType === "province") {
      const rCode = areaObj.region_code;
      const regObj = state.data.regions[rCode];
      const rIns = ins.regions[rCode];
      const regLabel = getRegionDisplayName(areaObj.region_name);
      const provLabel = getAreaLabel("province", key, areaObj);
      const stats = summarizeArea2024p(areaObj, isBk);
      const regStats = summarizeArea2024p(regObj, false);

      const nat24 = computeNationalPerCapitaRanks("2024").get(areaObj.code);
      const regRankInfo24 = computeRegionalGppRanks("2024", "current_market_prices").get(areaObj.code);
      const regTotalProvs = regRankInfo24?.total || getProvinceRegionRankCount(areaObj.region_code, 2024);
      const regRank24 = regRankInfo24?.rank;
      const shareWk = wkCmp24 > 0 ? (stats.cmp24 / wkCmp24) * 100 : 0;
      const shareReg = regStats.cmp24 > 0 ? (stats.cmp24 / regStats.cmp24) * 100 : 0;

      el.insightsSubtitle.textContent =
        state.lang === "th"
          ? `ระดับจังหวัด: ${provLabel} (สังกัด${regLabel}) — ข้อมูลคงที่ปี พ.ศ. 2567p (CVM)`
          : `Provincial Scope: ${provLabel} (${regLabel}) — Fixed 2024p Baseline (CVM)`;
      el.insightDriversTitle.textContent =
        state.lang === "th"
          ? `ข้อมูลเฉพาะจังหวัด: ${provLabel} (ปี พ.ศ. 2567p)`
          : `Province-Specific Profile & Drivers: ${provLabel} (2024p)`;
      el.insightHighlightsTitle.textContent =
        state.lang === "th"
          ? `ฟื้นตัวของจังหวัด vs บริบทเปรียบเทียบระดับภาค`
          : `Province Trajectory vs. Regional Benchmark`;

      const topSharesTxt = stats.topShares.map((s) => `${s.label} (${s.share.toFixed(1)}%)`).join(", ");
      const growersTxt = stats.topGrowers.length
        ? stats.topGrowers.map((s) => `${s.label} ${formatSignedPct(s.yoy24, 1)}`).join(", ")
        : (state.lang === "th" ? "ไม่มีสาขาหลักขยายตัว" : "No major expanding branch");
      const dragsTxt = stats.topDrags.length
        ? stats.topDrags.map((s) => `${s.label} ${formatSignedPct(s.yoy24, 1)}`).join(", ")
        : (state.lang === "th" ? "ไม่มีสาขาหลักหดตัว" : "No major contracting branch");

      const provOverviewLine =
        state.lang === "th"
          ? `มูลค่า GPP พ.ศ. 2567p: <strong>${formatNum(stats.cmp24, 0)} ล้านบาท</strong> (${shareWk.toFixed(2)}% ของ GDP ประเทศ | ${shareReg.toFixed(1)}% ของ${regLabel}) · ประชากร ${formatNum(stats.pop24, 0)} พันคน · GPP ต่อหัว <strong>${formatNum(stats.pc24, 0)} บาท</strong> (อันดับต่อหัวประเทศ #${nat24?.rank || "—"}/77 · อันดับ GPP ในภาค #${regRank24 || "—"}/${regTotalProvs}, ราคาประจำปี พ.ศ. 2567p)`
          : `2024p GPP: <strong>${formatNum(stats.cmp24, 0)}M Baht</strong> (${shareWk.toFixed(2)}% of Thailand GDP | ${shareReg.toFixed(1)}% of ${regLabel}) · Pop ${formatNum(stats.pop24, 0)}k · Per capita <strong>${formatNum(stats.pc24, 0)} Baht</strong> (Nat'l Per Capita #${nat24?.rank || "—"}/77 · Regional GPP #${regRank24 || "—"}/${regTotalProvs}, 2024p Current Prices)`;

      const provDriverLine =
        state.lang === "th"
          ? `เศรษฐกิจจริงของจังหวัดปี พ.ศ. 2567p เปลี่ยนแปลง <strong>${formatSignedPct(stats.yoy24, 1)}</strong> (จาก ${formatSignedPct(stats.yoy23, 1)} ปี 2566r) · กลุ่มสาขาหลัก (สัดส่วน / โตจริง CVM): เกษตรฯ ${stats.ag.share.toFixed(1)}% (${formatSignedPct(stats.ag.yoy24, 1)}), อุตสาหกรรม ${stats.ind.share.toFixed(1)}% (${formatSignedPct(stats.ind.yoy24, 1)}), บริการ ${stats.srv.share.toFixed(1)}% (${formatSignedPct(stats.srv.yoy24, 1)}) · สาขาใหญ่สุด 3 อันดับแรก: ${topSharesTxt} · ขยายตัวเด่นของจังหวัด: ${growersTxt} | หดตัวเด่น: ${dragsTxt}`
          : `2024p real GPP growth: <strong>${formatSignedPct(stats.yoy24, 1)}</strong> (vs ${formatSignedPct(stats.yoy23, 1)} in 2023r) · Main groups (Share / CVM YoY): Agri ${stats.ag.share.toFixed(1)}% (${formatSignedPct(stats.ag.yoy24, 1)}), Industrial ${stats.ind.share.toFixed(1)}% (${formatSignedPct(stats.ind.yoy24, 1)}), Services ${stats.srv.share.toFixed(1)}% (${formatSignedPct(stats.srv.yoy24, 1)}) · Top 3 sectors: ${topSharesTxt} · Leading drivers: ${growersTxt} | Drags: ${dragsTxt}`;

      el.insightDriversText.innerHTML = `
        <div class="insight-subblock">
          <span class="insight-scope-pill is-prov">${state.lang === "th" ? `ตัวเลขเฉพาะจังหวัด: ${provLabel}` : `Province Figures: ${provLabel}`}</span>
          <p>${provOverviewLine}</p>
        </div>
        <div class="insight-subblock">
          <p>${provDriverLine}</p>
        </div>`;

      const mfgVs19 = stats.l3Map["Manufacturing"]?.vs19 ?? null;
      const agVs19 = stats.ag.vs19;
      const accVs19 = stats.l3Map["Accommodation and food service activities"]?.vs19 ?? null;
      const trdVs19 = stats.l3Map["Wholesale and retail trade and repair of motor vehicles and motorcycle"]?.vs19 ?? null;
      const bkNotePart = isBk
        ? (state.lang === "th" ? " (บึงกาฬจัดตั้งปี พ.ศ. 2554 จึงใช้ฐาน CVM Ref = 2011 และคำนวณ CAGR ปี 2554–2567p)" : " (Bueng Kan established 2011: CVM Ref = 2011, CAGR computed 2011–2024p)")
        : "";

      const provRecoveryLine =
        state.lang === "th"
          ? `ระดับเศรษฐกิจจริงปี พ.ศ. 2567p เทียบก่อนโควิด (พ.ศ. 2562): <strong>${formatSignedPct(stats.vs19, 1)}</strong> (ปี 2563 โควิด ${formatSignedPct(stats.shock20, 1)}) · Real CAGR (${isBk ? "2554–2567p" : "2538–2567p"}): <strong>${formatSignedPct(stats.cagr, 2)}</strong> · เทียบฐานปี 2562 รายสาขาหลักของจังหวัด: การผลิตอุตสาหกรรม (Mfg) ${formatSignedPct(mfgVs19, 1)}, เกษตรฯ ${formatSignedPct(agVs19, 1)}, ค้าส่ง-ค้าปลีก ${formatSignedPct(trdVs19, 1)}, ที่พักแรมฯ ${formatSignedPct(accVs19, 1)}${bkNotePart}`
          : `Province 2024p vs. 2019 real level: <strong>${formatSignedPct(stats.vs19, 1)}</strong> (2020 shock ${formatSignedPct(stats.shock20, 1)}) · Real CAGR (${isBk ? "2011–2024p" : "1995–2024p"}): <strong>${formatSignedPct(stats.cagr, 2)}</strong> · Sector real change vs. 2019: Mfg ${formatSignedPct(mfgVs19, 1)}, Agri ${formatSignedPct(agVs19, 1)}, Trade ${formatSignedPct(trdVs19, 1)}, Hospitality ${formatSignedPct(accVs19, 1)}${bkNotePart}`;

      const regContextLine =
        state.lang === "th"
          ? `ภาพรวม${regLabel}: ${regStats.yoy24 < -0.005 ? "หดตัวปี พ.ศ. 2567p" : "ขยายตัวปี พ.ศ. 2567p"} <strong>${formatSignedPct(regStats.yoy24, 1)}</strong> · เทียบปี 2562: <strong>${formatSignedPct(regStats.vs19, 1)}</strong> · GRP ต่อหัวของภาค ${formatNum(regStats.pc24, 0)} บาท — ${rIns ? rIns.highlights : ""}`
          : `${regLabel} Benchmark: ${regStats.yoy24 < -0.005 ? "2024p real contraction" : "2024p real growth"} <strong>${formatSignedPct(regStats.yoy24, 1)}</strong> · vs. 2019: <strong>${formatSignedPct(regStats.vs19, 1)}</strong> · Regional per capita ${formatNum(regStats.pc24, 0)} Baht — ${rIns ? rIns.highlights : ""}`;

      el.insightHighlightsText.innerHTML = `
        <div class="insight-subblock">
          <span class="insight-scope-pill is-prov">${state.lang === "th" ? `เฉพาะจังหวัด: ${provLabel}` : `Province Only: ${provLabel}`}</span>
          <p>${provRecoveryLine}</p>
        </div>
        <div class="insight-subblock">
          <span class="insight-scope-pill is-reg">${state.lang === "th" ? `บริบทระดับภาค (แยกต่างหาก): ${regLabel}` : `Separate Regional Context: ${regLabel}`}</span>
          <p>${regContextLine}</p>
        </div>`;
    } else {
      const clusterLabel = getAreaLabel("cluster", key, areaObj);
      const stats = summarizeArea2024p(areaObj, false);
      const memberCodes = resolveClusterMemberCodes(areaObj);
      const memberStats = memberCodes
        .map((c) => state.data.provinces[c])
        .filter(Boolean)
        .map((p) => ({
          code: p.code,
          label: getAreaLabel("province", p.code, p),
          cmp24: p.current_market_prices.total["2024"] ?? 0,
          g24: ((p.chain_volume_measures.total["2024"] / p.chain_volume_measures.total["2023"]) - 1) * 100,
          vs19: ((p.chain_volume_measures.total["2024"] / p.chain_volume_measures.total["2019"]) - 1) * 100
        }))
        .sort((a, b) => b.cmp24 - a.cmp24);

      el.insightsSubtitle.textContent =
        state.lang === "th"
          ? `ระดับกลุ่มจังหวัด/ระเบียงเศรษฐกิจ: ${clusterLabel} (${memberStats.length} จังหวัด) — ข้อมูลคงที่ปี พ.ศ. 2567p (CVM)`
          : `Cluster / Corridor Scope: ${clusterLabel} (${memberStats.length} provinces) — Fixed 2024p Baseline (CVM)`;
      el.insightDriversTitle.textContent =
        state.lang === "th"
          ? `ตัวเลขและแรงขับเคลื่อนระดับกลุ่มจังหวัด: ${clusterLabel} (พ.ศ. 2567p)`
          : `Cluster Profile & 2024p Drivers: ${clusterLabel}`;
      el.insightHighlightsTitle.textContent =
        state.lang === "th"
          ? `แนวโน้ม 30 ปี & จังหวัดสมาชิกในกลุ่ม (${memberStats.length} จังหวัด)`
          : `30-Yr Trajectory & Member Provinces (${memberStats.length})`;

      const topSharesTxt = stats.topShares.map((s) => `${s.label} (${s.share.toFixed(1)}%)`).join(", ");
      const growersTxt = stats.topGrowers.map((s) => `${s.label} ${formatSignedPct(s.yoy24, 1)}`).join(", ") || "—";
      const clusterSummaryLine =
        state.lang === "th"
          ? `มูลค่ารวม พ.ศ. 2567p: <strong>${formatNum(stats.cmp24, 0)} ล้านบาท</strong> (${((stats.cmp24 / wkCmp24) * 100).toFixed(1)}% ของ GDP ประเทศ) · ประชากร ${formatNum(stats.pop24, 0)} พันคน · ต่อหัว <strong>${formatNum(stats.pc24, 0)} บาท</strong> · ${stats.yoy24 < -0.005 ? "หดตัวจริงปี 2567p:" : "ขยายตัวจริงปี 2567p:"} <strong>${formatSignedPct(stats.yoy24, 1)}</strong> (เกษตร ${formatSignedPct(stats.ag.yoy24, 1)}, อุตสาหกรรม ${formatSignedPct(stats.ind.yoy24, 1)}, บริการ ${formatSignedPct(stats.srv.yoy24, 1)}) · สาขาใหญ่สุด: ${topSharesTxt} · ขับเคลื่อนเด่น: ${growersTxt}`
          : `2024p Total: <strong>${formatNum(stats.cmp24, 0)}M Baht</strong> (${((stats.cmp24 / wkCmp24) * 100).toFixed(1)}% of Thailand GDP) · Pop ${formatNum(stats.pop24, 0)}k · Per capita <strong>${formatNum(stats.pc24, 0)} Baht</strong> · ${stats.yoy24 < -0.005 ? "2024p real contraction:" : "2024p real growth:"} <strong>${formatSignedPct(stats.yoy24, 1)}</strong> (Agri ${formatSignedPct(stats.ag.yoy24, 1)}, Ind ${formatSignedPct(stats.ind.yoy24, 1)}, Services ${formatSignedPct(stats.srv.yoy24, 1)}) · Top sectors: ${topSharesTxt} · Leading drivers: ${growersTxt}`;

      const nesdcClusterNote = ins.clusters[key]
        ? `<div class="insight-subblock"><span class="insight-scope-pill is-reg">${state.lang === "th" ? "บทวิเคราะห์ สศช. เฉพาะกลุ่ม" : "NESDC Corridor Brief"}</span><p>${ins.clusters[key]}</p></div>`
        : "";

      el.insightDriversText.innerHTML = `
        <div class="insight-subblock">
          <span class="insight-scope-pill is-cluster">${state.lang === "th" ? `ข้อมูลเฉพาะกลุ่ม: ${clusterLabel}` : `Cluster Data: ${clusterLabel}`}</span>
          <p>${clusterSummaryLine}</p>
        </div>
        ${nesdcClusterNote}`;

      const membersSummary = memberStats
        .map((m) => `${m.label} (${formatSignedPct(m.g24, 1)} | vs19 ${formatSignedPct(m.vs19, 1)})`)
        .join(" · ");
      const bkMemberHint = memberCodes.includes("0120")
        ? (state.lang === "th" ? " [หมายเหตุ: สมาชิก จ.บึงกาฬ ใช้ปีอ้างอิง CVM Ref = 2011]" : " [Note: Member Bueng Kan uses CVM Ref = 2011]")
        : "";

      const clusterHighlightsLine =
        state.lang === "th"
          ? `โครงสร้าง พ.ศ. 2567p (เกษตร/อุตสาหกรรม/บริการ): <strong>${stats.ag.share.toFixed(1)}% / ${stats.ind.share.toFixed(1)}% / ${stats.srv.share.toFixed(1)}%</strong> · ฟื้นตัวเทียบปี 2562: <strong>${formatSignedPct(stats.vs19, 1)}</strong> (ปี 2563 โควิด ${formatSignedPct(stats.shock20, 1)}) · Real CAGR 30 ปี: <strong>${formatSignedPct(stats.cagr, 2)}</strong>${bkMemberHint}`
          : `2024p Structure (Agri/Ind/Services): <strong>${stats.ag.share.toFixed(1)}% / ${stats.ind.share.toFixed(1)}% / ${stats.srv.share.toFixed(1)}%</strong> · Recovery vs. 2019: <strong>${formatSignedPct(stats.vs19, 1)}</strong> (2020 shock ${formatSignedPct(stats.shock20, 1)}) · 30-yr Real CAGR: <strong>${formatSignedPct(stats.cagr, 2)}</strong>${bkMemberHint}`;

      el.insightHighlightsText.innerHTML = `
        <div class="insight-subblock">
          <span class="insight-scope-pill is-cluster">${state.lang === "th" ? "โครงสร้างและการฟื้นตัวของกลุ่ม" : "Cluster Structure & Recovery"}</span>
          <p>${clusterHighlightsLine}</p>
        </div>
        <div class="insight-subblock">
          <p><strong>${state.lang === "th" ? `จังหวัดสมาชิก (${memberStats.length}):` : `Members (${memberStats.length}):`}</strong> ${membersSummary}</p>
        </div>`;
    }
  }

  function renderTrendChart() {
    const areaObj = getSelectedAreaObject();
    const { areaType, key } = parseAreaCompositeKey(state.areaKey);
    const valBlock = areaObj[state.mode];
    const yearsMeta = state.data.metadata.years;
    const isBk = isBuengKanSelected();
    const isCvm = state.mode === "chain_volume_measures";
    const modeLabel = isCvm ? t().modeCvm : t().modeCmp;
    const labels = yearsMeta.map((y) => formatYearDisplay(y.year_key, { prefix: false }));
    const values = yearsMeta.map((y) => (isBk && y.year < 2011 ? null : (valBlock.total[y.year_key] ?? null)));

    const refSuffix = isBk && isCvm
      ? (state.lang === "th" ? " [ปีอ้างอิง พ.ศ. 2554]" : " [Ref = 2011]")
      : "";
    el.trendSubtitle.textContent = `${getAreaLabel(areaType, key, areaObj)} — ${modeLabel}${refSuffix} (${t().unitMillionBaht})`;
    setBkInlineNote(
      el.trendBuengKanNote,
      isBk || isBuengKanRegionOrCluster(),
      isBk ? t().noteBuengKanSpecial : t().noteBuengKanScope
    );

    const pointColors = yearsMeta.map((y) => {
      if (y.status === "p") return "#ff1493";
      if (y.status === "r") return "#ffe600";
      return "#00e5ff";
    });
    const pointBorderColors = yearsMeta.map((y, idx) => {
      if (y.status === "p") return "transparent";
      if (y.year_key === state.year) return "#ffffff";
      return pointColors[idx];
    });
    const pointBorderWidths = yearsMeta.map((y) => {
      if (y.status === "p") return 0;
      return y.year_key === state.year ? 2.8 : 1.5;
    });
    const pointHoverBorderColors = yearsMeta.map((y) => (y.status === "p" ? "transparent" : "#ffffff"));
    const pointHoverBorderWidths = yearsMeta.map((y) => (y.status === "p" ? 0 : 2.5));
    const pointRadii = yearsMeta.map((y) => (y.year_key === state.year ? 6.5 : y.status === "final" ? 3 : 4.5));

    if (state.charts.trend) state.charts.trend.destroy();
    const ctx = document.getElementById("trendChart").getContext("2d");
    const gradient = ctx.createLinearGradient(0, 0, 0, 320);
    gradient.addColorStop(0, "rgba(0, 229, 255, 0.30)");
    gradient.addColorStop(1, "rgba(0, 229, 255, 0.01)");

    state.charts.trend = new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: getAreaLabel(areaType, key, areaObj),
            data: values,
            borderColor: "#00e5ff",
            backgroundColor: gradient,
            borderWidth: 2.5,
            fill: true,
            tension: 0.25,
            pointBackgroundColor: pointColors,
            pointBorderColor: pointBorderColors,
            pointBorderWidth: pointBorderWidths,
            pointRadius: pointRadii,
            pointHoverBackgroundColor: pointColors,
            pointHoverBorderColor: pointHoverBorderColors,
            pointHoverBorderWidth: pointHoverBorderWidths,
            pointHoverRadius: 8
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
          padding: { right: 18 }
        },
        onClick: (_evt, elements) => {
          if (elements.length > 0) {
            const idx = elements[0].index;
            state.year = yearsMeta[idx].year_key;
            el.selectYear.value = state.year;
            updateDashboard();
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#0b1120",
            borderColor: "#00e5ff",
            borderWidth: 1,
            callbacks: {
              title: (items) => {
                if (!items.length) return "";
                const yMeta = yearsMeta[items[0].dataIndex];
                const stText = yMeta.status === "p" ? t().legPrelim : yMeta.status === "r" ? t().legRevised : t().legFinal;
                return `${items[0].label} — ${stText}`;
              },
              label: (item) => `${formatNum(item.parsed.y, 0)} ${t().unitMillionBaht} (${modeLabel}${refSuffix})`
            }
          }
        },
        scales: {
          x: {
            ticks: {
              color: "#94a3b8",
              maxRotation: 45,
              autoSkip: false,
              callback: function (_value, index) {
                const lastIdx = labels.length - 1;
                if (index === 0 || index === lastIdx) return labels[index];
                if (index === lastIdx - 1) return null;
                const step = this.chart && this.chart.width < 480 ? 4 : 2;
                return index % step === 0 ? labels[index] : null;
              }
            },
            grid: { color: "rgba(37, 51, 80, 0.45)" }
          },
          y: {
            ticks: {
              color: "#94a3b8",
              callback: (v) => formatNum(v, 0)
            },
            grid: { color: "rgba(37, 51, 80, 0.45)" }
          }
        }
      }
    });
  }

  function renderSectorChart() {
    const areaObj = getSelectedAreaObject();
    const { areaType, key } = parseAreaCompositeKey(state.areaKey);
    const valBlock = areaObj[state.mode];
    const isCvm = state.mode === "chain_volume_measures";
    const isBk = isBuengKanSelected();
    const isBkPre2011 = isBk && Number(state.year) < 2011;

    el.btnSectorL2.classList.toggle("active", state.sectorLevel === 2);
    el.btnSectorL3.classList.toggle("active", state.sectorLevel === 3);

    const effectiveChartType = isCvm ? "bar" : state.sectorChartType;
    el.btnSectorDoughnut.classList.toggle("active", effectiveChartType === "doughnut");
    el.btnSectorBar.classList.toggle("active", effectiveChartType === "bar");
    el.btnSectorDoughnut.disabled = isCvm;

    el.sectorCvmInlineWarn.textContent = isCvm
      ? (isBk ? t().sectorWarnCvmBuengKan : t().sectorWarnCvm)
      : t().sectorInfoCmp;
    el.sectorCvmInlineWarn.classList.remove("hidden");
    el.sectorCvmInlineWarn.classList.toggle("inline-info", !isCvm);

    const selectedSectorMeta = state.sectorLevel === 2
      ? state.data.metadata.sectors.filter((s) => s.level === 2)
      : getLeafSectorsMeta();

    const targetSectors = selectedSectorMeta
      .map((s) => ({
        en: s.name,
        label: getSectorDisplayName(s.name),
        value: isBkPre2011 ? null : (valBlock.sectors[s.name]?.[state.year] ?? 0)
      }))
      .sort((a, b) => (b.value ?? -1) - (a.value ?? -1));

    const refSuffix = isBk && state.mode === "chain_volume_measures"
      ? (state.lang === "th" ? " [ปีอ้างอิง พ.ศ. 2554]" : " [Ref = 2011]")
      : "";
    el.sectorSubtitle.textContent = `${getAreaLabel(areaType, key, areaObj)} — ${formatYearDisplay(state.year)} (${
      isCvm ? t().modeCvm : t().modeCmp
    }${refSuffix})`;

    if (state.charts.sector) state.charts.sector.destroy();
    const ctx = document.getElementById("sectorChart").getContext("2d");

    const doughnutTokens = targetSectors.map((s, idx) =>
      state.sectorLevel === 2 && DOUGHNUT_NEON_L2_MAP[s.en]
        ? DOUGHNUT_NEON_L2_MAP[s.en]
        : DOUGHNUT_NEON_PALETTE[idx % DOUGHNUT_NEON_PALETTE.length]
    );
    const barColors = targetSectors.map((_, idx) => {
      const ratio = targetSectors.length > 1 ? idx / (targetSectors.length - 1) : 0;
      const alpha = (0.88 - ratio * 0.43).toFixed(2);
      return `rgba(0, 229, 255, ${alpha})`;
    });

    const isDoughnut = effectiveChartType === "doughnut";
    const sectorColors = isDoughnut ? doughnutTokens.map((tk) => tk.color) : barColors;
    const sectorBorderColors = isDoughnut ? "transparent" : "#00e5ff";
    const sectorHoverColors = isDoughnut ? doughnutTokens.map((tk) => tk.hover) : "#00e5ff";
    const totalCmp = targetSectors.reduce((acc, s) => acc + (s.value || 0), 0);

    const doughnutNeonGlowPlugin = {
      id: "doughnutNeonGlow",
      beforeDraw(chart) {
        if (chart.config.type !== "doughnut" || !chart.legend || !chart.legend.legendHitBoxes) return;
        const { ctx: c, legend } = chart;
        const items = legend.legendItems || [];
        const boxes = legend.legendHitBoxes || [];
        const boxW = legend.options?.labels?.boxWidth || 12;
        const boxH = legend.options?.labels?.font?.size || 11;
        items.forEach((item, i) => {
          if (item.hidden) return;
          const hb = boxes[i];
          const tk = doughnutTokens[item.index];
          if (!hb || !tk) return;
          const yTop = hb.top + Math.max(0, (hb.height - boxH) / 2);
          c.save();
          c.shadowColor = tk.glow;
          c.shadowBlur = 8;
          c.shadowOffsetX = 0;
          c.shadowOffsetY = 0;
          c.fillStyle = tk.color;
          c.fillRect(hb.left, yTop, boxW, boxH);
          c.restore();
        });
      },
      beforeDatasetDraw(chart, args) {
        if (chart.config.type !== "doughnut" || args.index !== 0) return;
        const meta = chart.getDatasetMeta(0);
        if (!meta || !meta.data) return;
        const { ctx: c } = chart;
        meta.data.forEach((arc, idx) => {
          if (!arc || chart.getDataVisibility(idx) === false) return;
          const glow = doughnutTokens[idx]?.glow;
          if (!glow) return;
          c.save();
          c.shadowColor = glow;
          c.shadowBlur = 15;
          c.shadowOffsetX = 0;
          c.shadowOffsetY = 0;
          arc.draw(c);
          c.restore();
        });
        return false;
      }
    };

    state.charts.sector = new Chart(ctx, {
      type: effectiveChartType,
      data: {
        labels: targetSectors.map((s) => s.label),
        datasets: [
          {
            data: targetSectors.map((s) => s.value),
            backgroundColor: sectorColors,
            borderColor: sectorBorderColors,
            borderWidth: isDoughnut ? 0 : 1,
            borderRadius: effectiveChartType === "bar" ? 5 : 0,
            hoverBackgroundColor: sectorHoverColors,
            hoverBorderColor: isDoughnut ? "transparent" : "#00e5ff",
            hoverBorderWidth: isDoughnut ? 0 : 1,
            hoverOffset: isDoughnut ? 6 : 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: effectiveChartType === "bar" ? "y" : "x",
        layout: isDoughnut ? { padding: 16 } : {},
        plugins: {
          legend: {
            display: isDoughnut,
            position: "bottom",
            labels: {
              color: "#cbd5e1",
              boxWidth: 12,
              font: { size: 11 },
              generateLabels: (chart) => {
                const defaultGen = Chart.overrides.doughnut.plugins.legend.labels.generateLabels;
                const items = defaultGen(chart);
                items.forEach((item) => {
                  const tk = doughnutTokens[item.index];
                  if (tk) {
                    item.fillStyle = tk.color;
                    item.strokeStyle = "transparent";
                    item.lineWidth = 0;
                  }
                });
                return items;
              }
            }
          },
          tooltip: {
            backgroundColor: "#0b1120",
            borderColor: "#39ff14",
            borderWidth: 1,
            callbacks: {
              label: (item) => {
                const raw = effectiveChartType === "bar" ? item.parsed.x : item.parsed;
                if (isCvm || totalCmp === 0) {
                  return `${formatNum(raw, 0)} ${t().unitMillionBaht} (${t().modeCvm})`;
                }
                const pct = ((raw / totalCmp) * 100).toFixed(1);
                return `${formatNum(raw, 0)} ${t().unitMillionBaht} (${pct}% · ${t().modeCmp})`;
              }
            }
          }
        },
        scales:
          effectiveChartType === "bar"
            ? {
                x: {
                  ticks: { color: "#94a3b8", callback: (v) => formatNum(v, 0) },
                  grid: { color: "rgba(37, 51, 80, 0.45)" }
                },
                y: {
                  ticks: { color: "#cbd5e1", font: { size: 11 } },
                  grid: { display: false }
                }
              }
            : {}
      },
      plugins: isDoughnut ? [doughnutNeonGlowPlugin] : []
    });
  }

  function getScopedProvinces() {
    const { areaType, key } = parseAreaCompositeKey(state.areaKey);
    const allProvinces = Object.values(state.data.provinces);
    if (areaType === "region") {
      const reg = state.data.regions[key];
      return {
        scopeLabel: getRegionDisplayName(reg.name),
        list: allProvinces.filter((p) => String(p.region_code) === String(key))
      };
    }
    if (areaType === "province") {
      const prov = state.data.provinces[key];
      return {
        scopeLabel: getRegionDisplayName(prov.region_name),
        list: allProvinces.filter((p) => String(p.region_code) === String(prov.region_code))
      };
    }
    if (areaType === "cluster") {
      const cl = state.data.clusters[key];
      const codes = new Set(resolveClusterMemberCodes(cl));
      return {
        scopeLabel: getAreaLabel("cluster", key, cl),
        list: allProvinces.filter((p) => codes.has(p.code))
      };
    }
    return {
      scopeLabel: t().allThailand,
      list: allProvinces
    };
  }

  function renderCompareChart() {
    const allProvs = Object.values(state.data.provinces);
    const scoped = getScopedProvinces();
    const { areaType, key } = parseAreaCompositeKey(state.areaKey);

    const effectiveScope = areaType === "whole_kingdom" && state.compareScope === "region" ? "top10" : state.compareScope;
    el.btnCompareTop10.classList.toggle("active", effectiveScope === "top10");
    el.btnComparePerCapita.classList.toggle("active", effectiveScope === "percapita");
    el.btnCompareScope.classList.toggle("active", effectiveScope === "region");
    el.btnCompareScope.disabled = areaType === "whole_kingdom";

    const yearInt = Number(state.year);
    const isPerCapitaMode = effectiveScope === "percapita";
    let list = effectiveScope === "region" ? scoped.list : allProvs;
    list = list
      .filter((p) => !(p.code === "0120" && yearInt < 2011))
      .map((p) => ({
        prov: p,
        value: isPerCapitaMode
          ? (p.current_market_prices.per_capita_baht[state.year] ?? null)
          : (p[state.mode].total[state.year] ?? null)
      }))
      .filter((item) => Number.isFinite(item.value) && (!isPerCapitaMode || item.value > 0))
      .sort((a, b) => b.value - a.value);

    const totalEligible = list.length;
    list.forEach((item, idx) => {
      item.natRank = idx + 1;
    });

    const showBottomChart = effectiveScope === "top10" || isPerCapitaMode;
    const bottomList = showBottomChart
      ? [...list].sort((a, b) => a.value - b.value).slice(0, 10)
      : [];

    if (effectiveScope === "top10") {
      list = list.slice(0, 10);
      if (el.compareSectionTitle) {
        el.compareSectionTitle.textContent = state.lang === "th"
          ? "เปรียบเทียบจังหวัดที่มีมูลค่าสูงสุด – ต่ำสุด (Top 10 / Bottom 10)"
          : "Provincial GPP Comparison (Top 10 & Bottom 10)";
      }
      el.compareTitle.textContent = t().compareTitleTop10;
      el.compareSubtitle.textContent = `${t().allThailand} — ${formatYearDisplay(state.year)} (${
        state.mode === "chain_volume_measures" ? t().modeCvm : t().modeCmp
      })`;
      if (el.compareBottomTitle && el.compareBottomSubtitle) {
        el.compareBottomTitle.textContent = state.lang === "th"
          ? "10 อันดับจังหวัดที่มีมูลค่าต่ำสุด"
          : "Bottom 10 Provinces by GPP Value";
        el.compareBottomSubtitle.textContent = `${t().allThailand} — ${formatYearDisplay(state.year)} (${
          state.mode === "chain_volume_measures" ? t().modeCvm : t().modeCmp
        })`;
      }
    } else if (isPerCapitaMode) {
      list = list.slice(0, 10);
      if (el.compareSectionTitle) {
        el.compareSectionTitle.textContent = state.lang === "th"
          ? "เปรียบเทียบจังหวัด GPP ต่อหัวสูงสุด – ต่ำสุด (Top 10 / Bottom 10)"
          : "Provincial Per Capita Comparison (Top 10 & Bottom 10)";
      }
      el.compareTitle.textContent = t().compareTitlePerCapita;
      el.compareSubtitle.textContent = `${t().allThailand} — ${formatYearDisplay(state.year)} (${t().modeCmp})`;
      if (el.compareBottomTitle && el.compareBottomSubtitle) {
        el.compareBottomTitle.textContent = state.lang === "th"
          ? "10 อันดับจังหวัด GPP ต่อหัวต่ำสุดของประเทศ"
          : "Bottom 10 Provinces by GPP Per Capita";
        el.compareBottomSubtitle.textContent = `${t().allThailand} — ${formatYearDisplay(state.year)} (${t().modeCmp})`;
      }
    } else {
      if (el.compareSectionTitle) {
        el.compareSectionTitle.textContent = state.lang === "th"
          ? "เปรียบเทียบทุกจังหวัดในขอบเขตที่เลือก"
          : "Provincial Comparison in Selected Scope";
      }
      el.compareTitle.textContent = t().compareTitleScope;
      el.compareSubtitle.textContent = `${scoped.scopeLabel} (${list.length}) — ${formatYearDisplay(state.year)} (${
        state.mode === "chain_volume_measures" ? t().modeCvm : t().modeCmp
      })`;
    }

    if (el.compareChartsGrid) {
      el.compareChartsGrid.classList.toggle("is-single", !showBottomChart);
    }
    if (el.compareBottomCol) {
      el.compareBottomCol.classList.toggle("hidden", !showBottomChart);
    }

    const bgColors = list.map((item, idx) => {
      if (areaType === "province" && item.prov.code === key) {
        return "rgba(57, 255, 20, 0.95)";
      }
      const ratio = list.length > 1 ? idx / (list.length - 1) : 0;
      const alpha = (0.95 - ratio * 0.52).toFixed(2);
      return `rgba(0, 229, 255, ${alpha})`;
    });
    const borderColors = list.map((item) =>
      areaType === "province" && item.prov.code === key ? "#39ff14" : "#00e5ff"
    );
    const hoverColors = list.map((item) =>
      areaType === "province" && item.prov.code === key ? "#69ff47" : "#5cf0ff"
    );

    const compareHasBk =
      list.some((item) => item.prov.code === "0120") ||
      bottomList.some((item) => item.prov.code === "0120");
    setBkInlineNote(
      el.compareBuengKanNote,
      compareHasBk,
      isBuengKanSelected() && list.length === 1 ? t().noteBuengKanSpecial : t().noteBuengKanScope
    );

    if (state.charts.compare) state.charts.compare.destroy();
    const ctx = document.getElementById("compareChart").getContext("2d");

    state.charts.compare = new Chart(ctx, {
      type: "bar",
      data: {
        labels: list.map((item) => getAreaLabel("province", item.prov.code, item.prov)),
        datasets: [
          {
            data: list.map((item) => item.value),
            backgroundColor: bgColors,
            borderColor: borderColors,
            borderWidth: 1,
            hoverBackgroundColor: hoverColors,
            hoverBorderColor: borderColors,
            hoverBorderWidth: 1,
            borderRadius: 5
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: "y",
        onClick: (_evt, elements) => {
          if (elements.length > 0) {
            const chosen = list[elements[0].index].prov;
            state.areaKey = `province:${chosen.code}`;
            if (state.areaTypeFilter !== "all" && state.areaTypeFilter !== "province") {
              state.areaTypeFilter = "all";
              el.selectAreaType.value = "all";
              populateAreaOptions();
            }
            el.selectArea.value = state.areaKey;
            updateDashboard();
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#0b1120",
            borderColor: "#00e5ff",
            borderWidth: 1,
            callbacks: {
              label: (item) => `${formatNum(item.parsed.x, 0)} ${isPerCapitaMode ? t().unitBahtPerCap : t().unitMillionBaht}`
            }
          }
        },
        scales: {
          x: {
            ticks: { color: "#94a3b8", callback: (v) => formatNum(v, 0) },
            grid: { color: "rgba(37, 51, 80, 0.45)" }
          },
          y: {
            ticks: { color: "#cbd5e1", font: { size: 11 } },
            grid: { display: false }
          }
        }
      }
    });

    if (state.charts.compareBottom) {
      state.charts.compareBottom.destroy();
      state.charts.compareBottom = null;
    }
    const bottomCanvas = document.getElementById("compareBottomChart");
    if (showBottomChart && bottomCanvas) {
      const bottomBgColors = bottomList.map((item, idx) => {
        if (areaType === "province" && item.prov.code === key) {
          return "rgba(57, 255, 20, 0.95)";
        }
        const ratio = bottomList.length > 1 ? idx / (bottomList.length - 1) : 0;
        const alpha = (0.95 - ratio * 0.52).toFixed(2);
        return `rgba(0, 229, 255, ${alpha})`;
      });
      const bottomBorderColors = bottomList.map((item) =>
        areaType === "province" && item.prov.code === key ? "#39ff14" : "#00e5ff"
      );
      const bottomHoverColors = bottomList.map((item) =>
        areaType === "province" && item.prov.code === key ? "#69ff47" : "#5cf0ff"
      );

      const bottomCtx = bottomCanvas.getContext("2d");
      state.charts.compareBottom = new Chart(bottomCtx, {
        type: "bar",
        data: {
          labels: bottomList.map((item) => getAreaLabel("province", item.prov.code, item.prov)),
          datasets: [
            {
              data: bottomList.map((item) => item.value),
              backgroundColor: bottomBgColors,
              borderColor: bottomBorderColors,
              borderWidth: 1,
              hoverBackgroundColor: bottomHoverColors,
              hoverBorderColor: bottomBorderColors,
              hoverBorderWidth: 1,
              borderRadius: 5
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          indexAxis: "y",
          onClick: (_evt, elements) => {
            if (elements.length > 0) {
              const chosen = bottomList[elements[0].index].prov;
              state.areaKey = `province:${chosen.code}`;
              if (state.areaTypeFilter !== "all" && state.areaTypeFilter !== "province") {
                state.areaTypeFilter = "all";
                el.selectAreaType.value = "all";
                populateAreaOptions();
              }
              el.selectArea.value = state.areaKey;
              updateDashboard();
            }
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: "#0b1120",
              borderColor: "#00e5ff",
              borderWidth: 1,
              callbacks: {
                title: (items) => (items.length ? items[0].label : ""),
                label: (item) => {
                  const row = bottomList[item.dataIndex];
                  const rankTxt = state.lang === "th"
                    ? `อันดับประเทศ #${row.natRank}/${totalEligible}`
                    : `Nat'l Rank #${row.natRank}/${totalEligible}`;
                  return `${formatNum(item.parsed.x, 0)} ${isPerCapitaMode ? t().unitBahtPerCap : t().unitMillionBaht} (${rankTxt})`;
                }
              }
            }
          },
          scales: {
            x: {
              ticks: { color: "#94a3b8", callback: (v) => formatNum(v, 0) },
              grid: { color: "rgba(37, 51, 80, 0.45)" }
            },
            y: {
              ticks: { color: "#cbd5e1", font: { size: 11 } },
              grid: { display: false }
            }
          }
        }
      });
    }
  }

  function getFilteredTableRows() {
    const { areaType } = parseAreaCompositeKey(state.areaKey);
    const scoped = areaType === "province"
      ? { scopeLabel: t().allThailand, list: Object.values(state.data.provinces) }
      : getScopedProvinces();
    const yearInt = Number(state.year);
    const prevKey = yearInt > 1995 ? String(yearInt - 1) : null;
    const q = state.searchQuery.trim().toLowerCase();
    const natRankMap = computeNationalPerCapitaRanks(state.year);
    const regRankMap = computeRegionalGppRanks(state.year, state.mode);

    let rows = scoped.list.map((p) => {
      const isBkPre2011 = p.code === "0120" && yearInt < 2011;
      const gpp = isBkPre2011 ? null : p[state.mode].total[state.year];
      const prevGpp = (prevKey && !(p.code === "0120" && yearInt <= 2011)) ? p[state.mode].total[prevKey] : null;
      const yoy = isBkPre2011 ? { text: "—", cls: "flat", pct: null } : formatYoY(gpp, prevGpp);
      const perCapita = isBkPre2011 ? null : p.current_market_prices.per_capita_baht[state.year];
      const natPcInfo = natRankMap.get(p.code);
      const natPerCapRank = natPcInfo ? natPcInfo.rank : null;
      const population = isBkPre2011 ? null : p.current_market_prices.population_thousand_persons[state.year];
      const regRankInfo = isBkPre2011 ? null : regRankMap.get(p.code);
      const rank2024 = regRankInfo ? regRankInfo.rank : 999;
      const thName = PROVINCE_TH[p.code] || "";
      const regName = getRegionDisplayName(p.region_name);

      return {
        code: p.code,
        name: state.lang === "th" ? `${thName} (${p.name})` : p.name,
        searchText: `${p.code} ${p.name} ${thName} ${p.region_name} ${REGION_TH[p.region_name] || ""}`.toLowerCase(),
        region: regName,
        gpp: gpp ?? -1,
        gppRaw: gpp,
        yoyPct: yoy.pct,
        yoyObj: yoy,
        perCapita: perCapita ?? -1,
        perCapitaRaw: perCapita,
        natPerCapRank: natPerCapRank ?? 999,
        natPerCapRankRaw: natPerCapRank,
        natPerCapTotal: natPcInfo ? natPcInfo.total : null,
        population: population ?? -1,
        populationRaw: population,
        rank2024
      };
    });

    if (q) {
      rows = rows.filter((r) => r.searchText.includes(q));
    }

    const dir = state.sortDir === "asc" ? 1 : -1;
    rows.sort((a, b) => {
      const sk = state.sortKey;
      if (sk === "code" || sk === "name" || sk === "region") {
        return a[sk].localeCompare(b[sk]) * dir;
      }
      const av = sk === "yoy" ? (a.yoyPct ?? -999999) : a[sk];
      const bv = sk === "yoy" ? (b.yoyPct ?? -999999) : b[sk];
      return (av - bv) * dir;
    });

    return { scoped, rows };
  }

  function renderTable() {
    const { areaType, key } = parseAreaCompositeKey(state.areaKey);
    const { scoped, rows } = getFilteredTableRows();
    const yrLabel = formatYearDisplay(state.year);
    const modeShort = state.mode === "chain_volume_measures" ? "CVMs" : (state.lang === "th" ? "ราคาประจำปี" : "CMP");
    const natCount = computeNationalPerCapitaRanks(state.year).size;
    const natTh = document.querySelector('.data-table thead th[data-sort="natPerCapRank"]');
    if (natTh && natTh.firstChild) {
      const baseLabel = state.lang === "th" ? "อันดับต่อหัวประเทศ" : "Nat'l PC Rank";
      natTh.firstChild.textContent = `${baseLabel} (1–${natCount}) `;
    }
    const regTh = document.querySelector('.data-table thead th[data-sort="rank2024"]');
    if (regTh && regTh.firstChild) {
      const regBase = state.lang === "th" ? "อันดับ GPP ในภาค" : "Regional GPP Rank";
      regTh.firstChild.textContent = `${regBase} (${yrLabel}, ${modeShort}) `;
    }

    el.tableSubtitle.textContent = t().tableSubtitle(rows.length, scoped.scopeLabel);
    const tableHasBk = rows.some((r) => r.code === "0120");
    setBkInlineNote(
      el.tableBuengKanNote,
      tableHasBk,
      isBuengKanSelected() && rows.length === 1 ? t().noteBuengKanSpecial : t().noteBuengKanScope
    );

    const tbody = el.provinceTableBody;
    tbody.innerHTML = "";
    rows.forEach((r) => {
      const tr = document.createElement("tr");
      if (areaType === "province" && key === r.code) {
        tr.classList.add("selected-row");
      }
      const natRankBadge = r.natPerCapRankRaw
        ? `<span class="rank-pill rank-pill-nat">#${r.natPerCapRankRaw}</span>`
        : `<span class="kpi-sub">—</span>`;
      const regRankBadge = r.rank2024 !== 999
        ? `<span class="rank-pill">#${r.rank2024}</span>`
        : `<span class="kpi-sub">—</span>`;
      const bkPill = r.code === "0120" ? `<span class="bk-ref-pill">Ref = 2011</span>` : "";
      tr.innerHTML = `
        <td><code>${r.code}</code></td>
        <td>${r.name}${bkPill}</td>
        <td>${r.region}</td>
        <td class="num-col">${formatNum(r.gppRaw, 0)}</td>
        <td class="num-col"><span class="kpi-delta ${r.yoyObj.cls}">${r.yoyObj.text}</span></td>
        <td class="num-col">${formatNum(r.perCapitaRaw, 0)}</td>
        <td class="num-col">${natRankBadge}</td>
        <td class="num-col">${formatNum(r.populationRaw, 0)}</td>
        <td class="num-col">${regRankBadge}</td>
      `;
      tr.addEventListener("click", () => {
        const provObj = state.data.provinces[r.code];
        const shortName = state.lang === "th"
          ? (PROVINCE_TH[r.code] || (provObj ? provObj.name : r.name))
          : (provObj ? provObj.name : r.name);
        state.provBarHighlightCode = r.code;
        state.provBarHighlightQuery = "";
        if (el.provBarSearch) el.provBarSearch.value = `${shortName} (${r.code})`;
        state.areaKey = `province:${r.code}`;
        if (state.areaTypeFilter !== "all" && state.areaTypeFilter !== "province") {
          state.areaTypeFilter = "all";
          el.selectAreaType.value = "all";
          populateAreaOptions();
        }
        el.selectArea.value = state.areaKey;
        updateDashboard();
      });
      tbody.appendChild(tr);
    });
  }

  function getProvBarMetricMeta() {
    const isTh = state.lang === "th";
    const isCvm = state.mode === "chain_volume_measures";
    return {
      gpp: {
        label: isTh ? "มูลค่า GPP (ล้านบาท)" : "GPP Value (Million Baht)",
        unit: t().unitMillionBaht,
        digits: 0,
        modeLabel: isCvm ? t().modeCvm : t().modeCmp
      },
      perCapita: {
        label: isTh ? "GPP ต่อหัว (บาท)" : "GPP Per Capita (Baht)",
        unit: t().unitBahtPerCap,
        digits: 0,
        modeLabel: t().modeCmp
      },
      yoy: {
        label: "YoY (%)",
        unit: "%",
        digits: 1,
        modeLabel: isCvm ? t().modeCvm : t().modeCmp
      },
      population: {
        label: isTh ? "ประชากร (พันคน)" : "Population (Thousands)",
        unit: isTh ? "พันคน" : "Thousand persons",
        digits: 0,
        modeLabel: isTh ? "ประชากร" : "Population"
      }
    };
  }

  function updateProvBarControlsText() {
    const isTh = state.lang === "th";
    const meta = getProvBarMetricMeta();
    if (el.provBarTitle) {
      el.provBarTitle.textContent = isTh
        ? "กราฟแท่งแนวตั้งเปรียบเทียบรายจังหวัด"
        : "Provincial Vertical Bar Comparison";
    }
    if (el.selectProvBarMetric) {
      Array.from(el.selectProvBarMetric.options).forEach((opt) => {
        if (meta[opt.value]) opt.textContent = meta[opt.value].label;
      });
      el.selectProvBarMetric.value = state.provBarMetric;
    }
    if (el.btnProvBarDesc) {
      el.btnProvBarDesc.textContent = isTh ? "มากไปน้อย" : "High → Low";
      el.btnProvBarDesc.classList.toggle("active", state.provBarDir === "desc");
    }
    if (el.btnProvBarAsc) {
      el.btnProvBarAsc.textContent = isTh ? "น้อยไปมาก" : "Low → High";
      el.btnProvBarAsc.classList.toggle("active", state.provBarDir === "asc");
    }
    if (el.provBarSearch) {
      el.provBarSearch.placeholder = isTh
        ? "ค้นหา/เลือกจังหวัดไฮไลต์..."
        : "Search/select province to highlight...";
      el.provBarSearch.setAttribute(
        "aria-label",
        isTh ? "ค้นหาหรือเลือกจังหวัดเพื่อไฮไลต์บนกราฟ" : "Search or select province to highlight"
      );
    }
    if (el.btnClearProvBarHighlight) {
      el.btnClearProvBarHighlight.title = isTh ? "ล้างการไฮไลต์" : "Clear highlight";
      el.btnClearProvBarHighlight.setAttribute("aria-label", isTh ? "ล้างการไฮไลต์" : "Clear highlight");
    }
  }

  function renderProvVerticalBarChart() {
    const canvas = document.getElementById("provVerticalChart");
    if (!canvas) return;
    updateProvBarControlsText();

    const isTh = state.lang === "th";
    const { scoped, rows } = getFilteredTableRows();
    const metric = state.provBarMetric;
    const dir = state.provBarDir === "asc" ? 1 : -1;
    const meta = getProvBarMetricMeta()[metric];

    const extractVal = (r) => {
      if (metric === "perCapita") return r.perCapitaRaw;
      if (metric === "yoy") return r.yoyPct;
      if (metric === "population") return r.populationRaw;
      return r.gppRaw;
    };

    const chartRows = rows
      .map((r) => ({
        code: r.code,
        name: r.name,
        shortName: isTh ? (PROVINCE_TH[r.code] || r.name) : r.name,
        region: r.region,
        searchText: r.searchText,
        val: extractVal(r)
      }))
      .filter((item) => item.val !== null && item.val !== undefined && Number.isFinite(item.val));

    // Compute value rank (1 = highest) across displayed provinces
    const rankOrder = [...chartRows].sort((a, b) => b.val - a.val);
    const rankMap = new Map();
    rankOrder.forEach((item, idx) => rankMap.set(item.code, idx + 1));

    chartRows.sort((a, b) => (a.val - b.val) * dir);

    if (el.provBarDatalist) {
      el.provBarDatalist.innerHTML = "";
      chartRows.forEach((item) => {
        const opt = document.createElement("option");
        opt.value = `${item.shortName} (${item.code})`;
        el.provBarDatalist.appendChild(opt);
      });
    }

    const qRaw = state.provBarHighlightQuery.trim().toLowerCase();
    let activeHighlightCode = state.provBarHighlightCode;
    if (qRaw) {
      const codeMatch = qRaw.match(/\((\d{4})\)\s*$/);
      if (codeMatch) {
        activeHighlightCode = codeMatch[1];
      }
    } else if (activeHighlightCode && el.provBarSearch) {
      const hlProv = state.data.provinces[activeHighlightCode];
      if (hlProv) {
        const hlShort = isTh ? (PROVINCE_TH[activeHighlightCode] || hlProv.name) : hlProv.name;
        el.provBarSearch.value = `${hlShort} (${activeHighlightCode})`;
      }
    }
    const isHighlighted = (item) => {
      if (activeHighlightCode && item.code === activeHighlightCode) return true;
      if (qRaw) {
        return (
          item.code.toLowerCase().includes(qRaw) ||
          item.name.toLowerCase().includes(qRaw) ||
          item.shortName.toLowerCase().includes(qRaw) ||
          `${item.shortName} (${item.code})`.toLowerCase() === qRaw
        );
      }
      return false;
    };

    const highlightedItems = chartRows.filter(isHighlighted);
    if (el.btnClearProvBarHighlight) {
      el.btnClearProvBarHighlight.classList.toggle("hidden", !(qRaw || state.provBarHighlightCode));
    }

    const yrLabel = formatYearDisplay(state.year);
    if (el.provBarSubtitle) {
      const highlightHint = highlightedItems.length === 1
        ? (isTh ? ` · ไฮไลต์: ${highlightedItems[0].shortName}` : ` · Highlighted: ${highlightedItems[0].shortName}`)
        : highlightedItems.length > 1
        ? (isTh ? ` · ไฮไลต์ ${highlightedItems.length} จังหวัด` : ` · Highlighted ${highlightedItems.length} provinces`)
        : "";
      el.provBarSubtitle.textContent = isTh
        ? `${scoped.scopeLabel} (${chartRows.length} จังหวัด) — ${meta.label} · ${yrLabel} (${meta.modeLabel})${highlightHint}`
        : `${scoped.scopeLabel} (${chartRows.length} provinces) — ${meta.label} · ${yrLabel} (${meta.modeLabel})${highlightHint}`;
    }

    const hasBk = chartRows.some((item) => item.code === "0120");
    setBkInlineNote(
      el.provBarBuengKanNote,
      hasBk,
      isBuengKanSelected() && chartRows.length === 1 ? t().noteBuengKanSpecial : t().noteBuengKanScope
    );

    const bgColors = chartRows.map((item) =>
      isHighlighted(item) ? "#00e5ff" : "rgba(0, 229, 255, 0.22)"
    );
    const borderColors = chartRows.map((item) =>
      isHighlighted(item) ? "#ffffff" : "rgba(0, 229, 255, 0.45)"
    );
    const borderWidths = chartRows.map((item) => (isHighlighted(item) ? 1.5 : 1));
    const hoverColors = chartRows.map((item) =>
      isHighlighted(item) ? "#5cf0ff" : "rgba(0, 229, 255, 0.55)"
    );

    if (state.charts.provBar) state.charts.provBar.destroy();
    const ctx = canvas.getContext("2d");
    const totalShown = chartRows.length;

    state.charts.provBar = new Chart(ctx, {
      type: "bar",
      data: {
        labels: chartRows.map((item) => item.shortName),
        datasets: [
          {
            data: chartRows.map((item) => item.val),
            backgroundColor: bgColors,
            borderColor: borderColors,
            borderWidth: borderWidths,
            hoverBackgroundColor: hoverColors,
            hoverBorderColor: "#00e5ff",
            hoverBorderWidth: 1.5,
            borderRadius: 3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        onClick: (_evt, elements) => {
          if (elements.length > 0) {
            const chosen = chartRows[elements[0].index];
            if (state.provBarHighlightCode === chosen.code) {
              state.provBarHighlightCode = null;
              state.provBarHighlightQuery = "";
              if (el.provBarSearch) el.provBarSearch.value = "";
            } else {
              state.provBarHighlightCode = chosen.code;
              state.provBarHighlightQuery = "";
              if (el.provBarSearch) el.provBarSearch.value = `${chosen.shortName} (${chosen.code})`;
            }
            renderProvVerticalBarChart();
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#0b1120",
            borderColor: "#00e5ff",
            borderWidth: 1,
            callbacks: {
              title: (items) => {
                if (!items.length) return "";
                const item = chartRows[items[0].dataIndex];
                return `${item.name} [${item.code}]`;
              },
              label: (ctxItem) => {
                const item = chartRows[ctxItem.dataIndex];
                const rank = rankMap.get(item.code);
                const valTxt = metric === "yoy"
                  ? formatSignedPct(item.val, 1)
                  : `${formatNum(item.val, meta.digits)} ${meta.unit}`;
                const rankTxt = isTh ? `อันดับ #${rank}/${totalShown}` : `Rank #${rank}/${totalShown}`;
                return `${meta.label}: ${valTxt} (${rankTxt})`;
              }
            }
          }
        },
        scales: {
          x: {
            ticks: {
              color: (ctxTick) => {
                const item = chartRows[ctxTick.index];
                return item && isHighlighted(item) ? "#00e5ff" : "#94a3b8";
              },
              font: { size: totalShown > 45 ? 9 : 11 },
              autoSkip: false,
              maxRotation: 65,
              minRotation: 40
            },
            grid: { display: false }
          },
          y: {
            ticks: {
              color: "#94a3b8",
              callback: (v) => (metric === "yoy" ? `${v}%` : formatNum(v, 0))
            },
            grid: { color: "rgba(37, 51, 80, 0.45)" }
          }
        }
      }
    });
  }

  function renderRecoveryMatrix() {
    const dict = t();
    const { areaType, key } = parseAreaCompositeKey(state.areaKey);
    const scopedCodes = new Set(getScopedProvinces().list.map((p) => p.code));

    const allPoints = Object.values(state.data.provinces).map((p) => {
      const cvm = p.chain_volume_measures.total;
      const mfg = p.chain_volume_measures.sectors["Manufacturing"];
      const vs19 = ((cvm["2024"] / cvm["2019"]) - 1) * 100;
      const g24 = ((cvm["2024"] / cvm["2023"]) - 1) * 100;
      const shock20 = ((cvm["2020"] / cvm["2019"]) - 1) * 100;
      const mfgVs19 = mfg["2019"] > 0 ? ((mfg["2024"] / mfg["2019"]) - 1) * 100 : null;
      const quadrant = vs19 >= 0 ? (g24 >= 0 ? "q1" : "q4") : (g24 >= 0 ? "q2" : "q3");
      return {
        prov: p,
        code: p.code,
        label: getAreaLabel("province", p.code, p),
        regLabel: getRegionDisplayName(p.region_name),
        x: Number(vs19.toFixed(2)),
        y: Number(g24.toFixed(2)),
        vs19,
        g24,
        shock20,
        mfgVs19,
        quadrant
      };
    });

    const counts = {
      all: allPoints.length,
      below19: allPoints.filter((d) => d.vs19 < 0).length,
      q1: allPoints.filter((d) => d.quadrant === "q1").length,
      q2: allPoints.filter((d) => d.quadrant === "q2").length,
      q3: allPoints.filter((d) => d.quadrant === "q3").length,
      q4: allPoints.filter((d) => d.quadrant === "q4").length
    };

    el.recoverySubtitle.textContent =
      dict.recoverySubtitle(counts.below19) +
      (state.year !== "2024"
        ? (state.lang === "th"
            ? ` [คงที่ฐาน 2024p vs 2019 (CVMs) — ตัวกรองด้านบนเลือก ${formatYearDisplay(state.year)}]`
            : ` [Fixed 2024p vs 2019 (CVMs) — top filter set to ${formatYearDisplay(state.year)}]`)
        : "");
    el.btnRecAll.textContent = dict.recAll(counts.all);
    el.btnRecBelow19.textContent = dict.recBelow19(counts.below19);
    el.btnRecQ1.textContent = `${dict.recQ1} (${counts.q1})`;
    el.btnRecQ2.textContent = `${dict.recQ2} (${counts.q2})`;
    el.btnRecQ3.textContent = `${dict.recQ3} (${counts.q3})`;
    el.btnRecQ4.textContent = `${dict.recQ4} (${counts.q4})`;

    [el.btnRecAll, el.btnRecBelow19, el.btnRecQ1, el.btnRecQ2, el.btnRecQ3, el.btnRecQ4].forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.recFilter === state.recoveryFilter);
    });

    const qMeta = [
      { id: "q1", title: dict.recQ1, desc: dict.recQ1Desc, color: "#39ff14", count: counts.q1 },
      { id: "q2", title: dict.recQ2, desc: dict.recQ2Desc, color: "#ffe600", count: counts.q2 },
      { id: "q3", title: dict.recQ3, desc: dict.recQ3Desc, color: "#ff6b8b", count: counts.q3 },
      { id: "q4", title: dict.recQ4, desc: dict.recQ4Desc, color: "#00e5ff", count: counts.q4 }
    ];

    el.recoveryQuadrantCards.innerHTML = "";
    qMeta.forEach((qm) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `rec-q-card${state.recoveryFilter === qm.id ? " active" : ""}`;
      btn.innerHTML = `
        <div class="rec-q-head">
          <span style="color:${qm.color}">${qm.title}</span>
          <span class="rec-q-count" style="color:${qm.color}">${qm.count}</span>
        </div>
        <div class="rec-q-desc">${qm.desc}</div>
      `;
      btn.addEventListener("click", () => {
        state.recoveryFilter = state.recoveryFilter === qm.id ? "all" : qm.id;
        renderRecoveryMatrix();
      });
      el.recoveryQuadrantCards.appendChild(btn);
    });

    el.recoveryBelowGroups.innerHTML = dict.recBelowSummary(counts.below19);

    const filtered = allPoints.filter((d) => {
      if (state.recoveryFilter === "below19") return d.vs19 < 0;
      if (state.recoveryFilter === "q1" || state.recoveryFilter === "q2" || state.recoveryFilter === "q3" || state.recoveryFilter === "q4") {
        return d.quadrant === state.recoveryFilter;
      }
      return true;
    });

    const sortedList = [...filtered].sort((a, b) =>
      state.recoveryFilter === "q1" || state.recoveryFilter === "q4" ? b.vs19 - a.vs19 : a.vs19 - b.vs19
    );
    setBkInlineNote(
      el.recoveryBuengKanNote,
      filtered.some((d) => d.code === "0120"),
      dict.noteBuengKanScope
    );

    el.recoveryProvinceList.innerHTML = "";
    sortedList.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSelected = areaType === "province"
        ? key === item.code
        : areaType !== "whole_kingdom" && scopedCodes.has(item.code);
      btn.className = `rec-prov-item${isSelected ? " selected" : ""}`;
      const yr20 = state.lang === "th" ? "2563" : "2020";
      const yr19 = state.lang === "th" ? "2562" : "19";
      const yr24 = state.lang === "th" ? "2567p" : "24p";
      const bkPill = item.code === "0120" ? `<span class="bk-ref-pill">Ref = 2011</span>` : "";
      btn.innerHTML = `
        <div>
          <div class="rec-prov-name">${item.label}${bkPill}</div>
          <div class="rec-prov-sub">${item.regLabel} · ${yr20}: ${formatSignedPct(item.shock20, 1)}</div>
        </div>
        <div class="rec-prov-badges">
          <span class="rec-badge ${item.vs19 >= 0 ? "up" : "down"}">vs${yr19} ${formatSignedPct(item.vs19, 1)}</span>
          <span class="rec-badge ${item.g24 >= 0 ? "up" : "down"}">${yr24} ${formatSignedPct(item.g24, 1)}</span>
        </div>
      `;
      btn.addEventListener("click", () => {
        state.areaKey = `province:${item.code}`;
        if (state.areaTypeFilter !== "all" && state.areaTypeFilter !== "province") {
          state.areaTypeFilter = "all";
          el.selectAreaType.value = "all";
          populateAreaOptions();
        }
        el.selectArea.value = state.areaKey;
        updateDashboard();
      });
      el.recoveryProvinceList.appendChild(btn);
    });

    const qColors = { q1: "#39ff14", q2: "#ffe600", q3: "#ff6b8b", q4: "#00e5ff" };
    const quadrantLinesPlugin = {
      id: "quadrantLines",
      beforeDatasetsDraw(chart) {
        const { ctx: c, chartArea, scales } = chart;
        if (!chartArea || !scales.x || !scales.y) return;
        const xZero = scales.x.getPixelForValue(0);
        const yZero = scales.y.getPixelForValue(0);
        c.save();
        c.strokeStyle = "rgba(255, 230, 0, 0.55)";
        c.lineWidth = 1.25;
        c.setLineDash([5, 5]);
        if (xZero >= chartArea.left && xZero <= chartArea.right) {
          c.beginPath();
          c.moveTo(xZero, chartArea.top);
          c.lineTo(xZero, chartArea.bottom);
          c.stroke();
        }
        if (yZero >= chartArea.top && yZero <= chartArea.bottom) {
          c.beginPath();
          c.moveTo(chartArea.left, yZero);
          c.lineTo(chartArea.right, yZero);
          c.stroke();
        }
        c.setLineDash([]);
        c.font = "700 11px 'JetBrains Mono', monospace";
        c.fillStyle = "rgba(57, 255, 20, 0.45)";
        c.fillText("Q1", chartArea.right - 26, chartArea.top + 16);
        c.fillStyle = "rgba(255, 230, 0, 0.45)";
        c.fillText("Q2", chartArea.left + 8, chartArea.top + 16);
        c.fillStyle = "rgba(255, 107, 139, 0.45)";
        c.fillText("Q3", chartArea.left + 8, chartArea.bottom - 8);
        c.fillStyle = "rgba(0, 229, 255, 0.45)";
        c.fillText("Q4", chartArea.right - 26, chartArea.bottom - 8);
        c.restore();
      }
    };

    if (state.charts.recovery) state.charts.recovery.destroy();
    const ctx = document.getElementById("recoveryMatrixChart").getContext("2d");

    state.charts.recovery = new Chart(ctx, {
      type: "scatter",
      data: {
        datasets: [
          {
            label: "Provinces",
            data: filtered,
            backgroundColor: filtered.map((d) => {
              const base = qColors[d.quadrant];
              if (areaType === "whole_kingdom" || scopedCodes.has(d.code)) return base;
              return `${base}55`;
            }),
            borderColor: filtered.map((d) =>
              areaType === "province" && d.code === key ? "#ffffff" : "#0b1120"
            ),
            borderWidth: filtered.map((d) => (areaType === "province" && d.code === key ? 2.5 : 1)),
            pointRadius: filtered.map((d) => {
              if (areaType === "province" && d.code === key) return 9;
              if (areaType !== "whole_kingdom" && scopedCodes.has(d.code)) return 6.5;
              return 5;
            }),
            pointHoverRadius: 9
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
          padding: { top: 8, right: 12, bottom: 4, left: 4 }
        },
        onClick: (_evt, elements) => {
          if (elements.length > 0) {
            const chosen = filtered[elements[0].index];
            state.areaKey = `province:${chosen.code}`;
            if (state.areaTypeFilter !== "all" && state.areaTypeFilter !== "province") {
              state.areaTypeFilter = "all";
              el.selectAreaType.value = "all";
              populateAreaOptions();
            }
            el.selectArea.value = state.areaKey;
            updateDashboard();
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#0b1120",
            borderColor: "#39ff14",
            borderWidth: 1,
            callbacks: {
              title: (items) => (items.length ? `${items[0].raw.label} (${items[0].raw.regLabel})` : ""),
              label: (item) => {
                const d = item.raw;
                return [
                  `vs 2019: ${formatSignedPct(d.vs19, 1)} | 2024p: ${formatSignedPct(d.g24, 1)}`,
                  `2020 COVID: ${formatSignedPct(d.shock20, 1)} | Mfg vs 2019: ${formatSignedPct(d.mfgVs19, 1)}`
                ];
              }
            }
          }
        },
        scales: {
          x: {
            title: { display: true, text: dict.recXAxis, color: "#94a3b8", font: { size: 11 } },
            ticks: { color: "#94a3b8", callback: (v) => `${v}%` },
            grid: { color: "rgba(37, 51, 80, 0.45)" }
          },
          y: {
            title: { display: true, text: dict.recYAxis, color: "#94a3b8", font: { size: 11 } },
            ticks: { color: "#94a3b8", callback: (v) => `${v}%` },
            grid: { color: "rgba(37, 51, 80, 0.45)" }
          }
        }
      },
      plugins: [quadrantLinesPlugin]
    });

    requestAnimationFrame(() => {
      if (state.charts.recovery) {
        state.charts.recovery.resize();
      }
    });
  }

  function populateChainSectorOptions() {
    if (!state.data || !el.selectChainSector) return;
    const prev = state.chainSector;
    el.selectChainSector.innerHTML = "";
    const sectors = state.data.metadata.sectors.filter((s) => s.level === 2 || s.level === 3);
    sectors.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.name;
      const prefix = s.level === 2 ? "[L2] " : "  ";
      opt.textContent = prefix + getSectorDisplayName(s.name);
      el.selectChainSector.appendChild(opt);
    });
    if (sectors.some((s) => s.name === prev)) {
      el.selectChainSector.value = prev;
    }
  }

  function renderCorridorBenchmark() {
    const dict = t();
    const { areaType, key } = parseAreaCompositeKey(state.areaKey);
    const corGroups = [
      { id: "eec", badge: "EEC", cls: "cor-tag-eec", clusterKey: "EASTERN SUBREGION 1 (Eastern Economic Corridor : EEC)" },
      { id: "neec", badge: "NeEC", cls: "cor-tag-neec", clusterKey: "Northeastern Economic Corridor : NeEC" },
      { id: "cwec", badge: "CWEC", cls: "cor-tag-cwec", clusterKey: "Central-Western Economic Corridor : CWEC" },
      { id: "sec", badge: "SEC", cls: "cor-tag-other", clusterKey: "Southern Economic Corridor : SEC" },
      { id: "nec", badge: "NEC", cls: "cor-tag-other", clusterKey: "Northern Economic Corridor : NEC" }
    ];

    const items = [];
    const seen = new Set();
    const pushCluster = (g) => {
      const cl = state.data.clusters[g.clusterKey];
      if (!cl) return;
      resolveClusterMemberCodes(cl).forEach((pCode) => {
        if (!seen.has(pCode) && state.data.provinces[pCode]) {
          seen.add(pCode);
          items.push({ prov: state.data.provinces[pCode], badge: g.badge, cls: g.cls });
        }
      });
    };

    if (state.corridorPreset === "eec_neec_cwec") {
      corGroups.slice(0, 3).forEach(pushCluster);
    } else if (state.corridorPreset === "eec") {
      pushCluster(corGroups[0]);
    } else if (state.corridorPreset === "neec") {
      pushCluster(corGroups[1]);
    } else if (state.corridorPreset === "cwec") {
      pushCluster(corGroups[2]);
    } else if (state.corridorPreset === "sec_nec") {
      pushCluster(corGroups[3]);
      pushCluster(corGroups[4]);
    } else {
      const scoped = getScopedProvinces();
      const scopeList = areaType === "whole_kingdom" ? scoped.list.slice(0, 12) : scoped.list;
      scopeList.forEach((p) => {
        items.push({ prov: p, badge: getRegionDisplayName(p.region_name).slice(0, 14), cls: "cor-tag-other" });
      });
    }

    const yearInt = Number(state.year);
    const leafSectors = getLeafSectorsMeta();
    const enriched = items.map(({ prov, badge, cls }) => {
      const isBk = prov.code === "0120";
      const isBkPre11 = isBk && yearInt < 2011;
      const gpp = isBkPre11 ? null : (prov[state.mode].total[state.year] ?? null);
      const pc = isBkPre11 ? null : (prov.current_market_prices.per_capita_baht[state.year] ?? null);
      const cvmTot = prov.chain_volume_measures.total;
      const vs19 = ((cvmTot["2024"] / cvmTot["2019"]) - 1) * 100;
      const cagr = isBk ? computeCagrPct(cvmTot["2011"], cvmTot["2024"], 13) : computeCagrPct(cvmTot["1995"], cvmTot["2024"], 29);

      const cmpTot = prov.current_market_prices.total[state.year] || 0;
      const topL3 = isBkPre11 || cmpTot <= 0
        ? null
        : leafSectors
            .map((s) => ({
              name: s.name,
              val: prov.current_market_prices.sectors[s.name]?.[state.year] ?? 0
            }))
            .sort((a, b) => b.val - a.val)[0];
      const topSecShare = topL3 && cmpTot > 0 ? (topL3.val / cmpTot) * 100 : 0;

      const metricVal =
        state.corridorMetric === "pc"
          ? pc
          : state.corridorMetric === "vs19"
          ? vs19
          : state.corridorMetric === "cagr"
          ? cagr
          : gpp;

      return { prov, badge, cls, gpp, pc, vs19, cagr, topL3, topSecShare, metricVal, isBkPre11 };
    });

    enriched.sort((a, b) => (b.metricVal ?? -Infinity) - (a.metricVal ?? -Infinity));

    const metricLabels = {
      gpp: dict.btnCorMetricGpp,
      pc: dict.btnCorMetricPc,
      vs19: dict.btnCorMetricVs19,
      cagr: dict.btnCorMetricCagr
    };
    el.deepDiveSubtitle.textContent = dict.deepCorridorSub(enriched.length, metricLabels[state.corridorMetric], formatYearDisplay(state.year));
    const corridorHasBk = enriched.some((r) => r.prov.code === "0120");
    setBkInlineNote(
      el.deepDiveBuengKanNote,
      corridorHasBk,
      isBuengKanSelected() && enriched.length === 1 ? dict.noteBuengKanSpecial : dict.noteBuengKanScope
    );

    const activeScopedCodes = areaType === "province"
      ? new Set([key])
      : areaType === "whole_kingdom"
      ? new Set()
      : new Set(getScopedProvinces().list.map((p) => p.code));
    const hasMatchInPreset = enriched.some((r) => activeScopedCodes.has(r.prov.code));
    if (el.corridorScopeNotice) {
      if (areaType !== "whole_kingdom" && state.corridorPreset !== "scope" && !hasMatchInPreset) {
        const presetBtnMap = {
          eec_neec_cwec: dict.btnCorEecNeecCwec,
          eec: dict.btnCorEec,
          neec: dict.btnCorNeec,
          cwec: dict.btnCorCwec,
          sec_nec: dict.btnCorSecNec
        };
        const activeLabel = getAreaLabel(areaType, key, getSelectedAreaObject());
        el.corridorScopeNotice.textContent = dict.corridorNotIncluded(activeLabel, presetBtnMap[state.corridorPreset] || state.corridorPreset);
        el.corridorScopeNotice.classList.remove("hidden");
      } else {
        el.corridorScopeNotice.classList.add("hidden");
      }
    }

    const tbody = el.corridorBenchmarkBody;
    tbody.innerHTML = "";
    enriched.forEach((r) => {
      const tr = document.createElement("tr");
      if (activeScopedCodes.has(r.prov.code)) tr.classList.add("selected-row");
      const topLabel = r.topL3 ? `${getSectorDisplayName(r.topL3.name)} (${r.topSecShare.toFixed(1)}%)` : "—";
      const bkPill = r.prov.code === "0120" ? `<span class="bk-ref-pill">Ref = 2011</span>` : "";
      const cagrSub = r.prov.code === "0120" ? ` <span class="kpi-sub">(11–24p)</span>` : "";
      tr.innerHTML = `
        <td><strong>${getAreaLabel("province", r.prov.code, r.prov)}</strong>${bkPill}</td>
        <td><span class="cor-tag ${r.cls}">${r.badge}</span></td>
        <td class="num-col">${r.isBkPre11 ? "—" : formatNum(r.gpp, 0)}</td>
        <td class="num-col">${r.isBkPre11 ? "—" : formatNum(r.pc, 0)}</td>
        <td class="num-col"><span class="kpi-delta ${r.vs19 >= 0 ? "up" : "down"}">${formatSignedPct(r.vs19, 1)}</span></td>
        <td class="num-col"><span class="kpi-delta ${(r.cagr ?? 0) >= 0 ? "up" : "down"}">${formatSignedPct(r.cagr, 2)}</span>${cagrSub}</td>
        <td>${topLabel}</td>
      `;
      tr.addEventListener("click", () => {
        state.areaKey = `province:${r.prov.code}`;
        if (state.areaTypeFilter !== "all" && state.areaTypeFilter !== "province") {
          state.areaTypeFilter = "all";
          el.selectAreaType.value = "all";
          populateAreaOptions();
        }
        el.selectArea.value = state.areaKey;
        if (r.topL3) {
          state.chainSector = r.topL3.name;
          el.selectChainSector.value = state.chainSector;
        }
        state.deepTab = "chain";
        updateDashboard();
      });
      tbody.appendChild(tr);
    });

    const corBarColors = {
      EEC: "#00e5ff",
      CWEC: "#facc15",
      NeEC: "#22c55e",
      SEC: "#c7ceea",
      NEC: "#c7ceea"
    };
    const corBgColors = enriched.map((r) => corBarColors[r.badge] || "#00e5ff");
    const corBorderColors = enriched.map((r) =>
      activeScopedCodes.has(r.prov.code) ? "#ffffff" : (corBarColors[r.badge] || "#00e5ff")
    );
    const corBorderWidths = enriched.map((r) =>
      activeScopedCodes.has(r.prov.code) ? 2 : 1
    );
    if (state.charts.corridor) state.charts.corridor.destroy();
    const ctx = document.getElementById("corridorBenchmarkChart").getContext("2d");

    state.charts.corridor = new Chart(ctx, {
      type: "bar",
      data: {
        labels: enriched.map((r) => `${state.lang === "th" ? (PROVINCE_TH[r.prov.code] || r.prov.name) : r.prov.name} [${r.badge}]`),
        datasets: [
          {
            data: enriched.map((r) => r.metricVal),
            backgroundColor: corBgColors,
            borderColor: corBorderColors,
            borderWidth: corBorderWidths,
            hoverBackgroundColor: corBgColors,
            hoverBorderColor: corBorderColors,
            hoverBorderWidth: corBorderWidths,
            borderRadius: 5
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: "y",
        onClick: (_evt, elements) => {
          if (elements.length > 0) {
            const chosen = enriched[elements[0].index];
            state.areaKey = `province:${chosen.prov.code}`;
            if (state.areaTypeFilter !== "all" && state.areaTypeFilter !== "province") {
              state.areaTypeFilter = "all";
              el.selectAreaType.value = "all";
              populateAreaOptions();
            }
            el.selectArea.value = state.areaKey;
            updateDashboard();
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#0b1120",
            borderColor: "#00e5ff",
            borderWidth: 1,
            callbacks: {
              label: (item) => {
                const v = item.parsed.x;
                if (state.corridorMetric === "vs19" || state.corridorMetric === "cagr") {
                  return formatSignedPct(v, 2);
                }
                if (state.corridorMetric === "pc") {
                  return `${formatNum(v, 0)} ${dict.unitBahtPerCap}`;
                }
                return `${formatNum(v, 0)} ${dict.unitMillionBaht}`;
              }
            }
          }
        },
        scales: {
          x: {
            ticks: {
              color: "#94a3b8",
              callback: (v) =>
                state.corridorMetric === "vs19" || state.corridorMetric === "cagr" ? `${v}%` : formatNum(v, 0)
            },
            grid: { color: "rgba(37, 51, 80, 0.45)" }
          },
          y: {
            ticks: { color: "#cbd5e1", font: { size: 11 } },
            grid: { display: false }
          }
        }
      }
    });
  }

  function renderValueChainDeepDive() {
    const dict = t();
    const areaObj = getSelectedAreaObject();
    const { areaType, key } = parseAreaCompositeKey(state.areaKey);
    const isBk = isBuengKanSelected();
    const isBkPre11 = isBk && Number(state.year) < 2011;
    const isCvm = state.mode === "chain_volume_measures";
    const yearInt = Number(state.year);
    const prevKey = yearInt > 1995 ? String(yearInt - 1) : null;

    const areaLabel = getAreaLabel(areaType, key, areaObj);
    el.deepDiveSubtitle.textContent = dict.deepChainSub(areaLabel, formatYearDisplay(state.year), isCvm ? dict.modeCvm : dict.modeCmp);

    const cmpSectors = areaObj.current_market_prices.sectors;
    const cmpTotal = areaObj.current_market_prices.total[state.year] || 1;
    const valSectors = areaObj[state.mode].sectors;

    el.chainStagesGrid.innerHTML = "";
    VALUE_CHAIN_STAGES.forEach((stage) => {
      const stageCmpSum = isBkPre11
        ? 0
        : stage.sectors.reduce((acc, s) => acc + (cmpSectors[s]?.[state.year] ?? 0), 0);
      const stageShare = isBkPre11 ? null : (stageCmpSum / cmpTotal) * 100;

      const sortedBranches = stage.sectors
        .map((s) => ({
          name: s,
          cmpVal: isBkPre11 ? 0 : (cmpSectors[s]?.[state.year] ?? 0),
          sharePct: isBkPre11 ? 0 : ((cmpSectors[s]?.[state.year] ?? 0) / cmpTotal) * 100,
          cvm19: areaObj.chain_volume_measures.sectors[s]?.["2019"] ?? 0,
          cvm24: areaObj.chain_volume_measures.sectors[s]?.["2024"] ?? 0
        }))
        .sort((a, b) => b.cmpVal - a.cmpVal);

      const top3 = sortedBranches.slice(0, 3);
      const card = document.createElement("div");
      card.className = "chain-stage-card";
      card.innerHTML = `
        <div class="chain-stage-head">
          <span class="chain-stage-title">${state.lang === "th" ? stage.th : stage.en}</span>
          <span class="chain-stage-share">${stageShare !== null ? `${stageShare.toFixed(1)}%` : "—"}</span>
        </div>
        <div class="chain-stage-meta">
          <span class="kpi-sub">${isCvm ? dict.chainStageCmpNote : formatNum(stageCmpSum, 0) + " " + dict.unitMillionBaht}</span>
        </div>
        <div class="chain-stage-branches">
          ${top3
            .map(
              (b) => `
            <button type="button" class="chain-branch-btn${state.chainSector === b.name ? " active" : ""}" data-branch="${b.name}">
              <span>${getSectorDisplayName(b.name)}</span>
              <span>${isBkPre11 ? "—" : `${b.sharePct.toFixed(1)}%`}</span>
            </button>`
            )
            .join("")}
        </div>
      `;
      card.querySelectorAll(".chain-branch-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.chainSector = btn.dataset.branch;
          el.selectChainSector.value = state.chainSector;
          renderValueChainDeepDive();
        });
      });
      el.chainStagesGrid.appendChild(card);
    });

    // Specific sector 30-year chart
    const secName = state.chainSector;
    const secDisplay = getSectorDisplayName(secName);
    const yearsMeta = state.data.metadata.years;
    const secSeries = valSectors[secName] || {};
    const cvmSec = areaObj.chain_volume_measures.sectors[secName] || {};
    const secCagr = isBk ? computeCagrPct(cvmSec["2011"], cvmSec["2024"], 13) : computeCagrPct(cvmSec["1995"], cvmSec["2024"], 29);
    const secVs19 = cvmSec["2019"] > 0 ? ((cvmSec["2024"] / cvmSec["2019"]) - 1) * 100 : null;
    const secYoY = (prevKey && !(isBk && yearInt <= 2011) && !isBkPre11) ? formatYoY(secSeries[state.year], secSeries[prevKey]).text : "—";

    el.chainSectorSub.textContent = `${secDisplay} (${areaLabel}) | YoY ${formatYearDisplay(state.year)}: ${secYoY} | ${state.lang === "th" ? "เทียบ 2562" : "vs 2019"}: ${formatSignedPct(secVs19, 1)} | ${isBk ? "CAGR (2011–2024p)" : "CAGR (1995–2024p)"}: ${formatSignedPct(secCagr, 2)}`;

    if (state.charts.chainSector) state.charts.chainSector.destroy();
    const ctx = document.getElementById("chainSectorChart").getContext("2d");
    const values = yearsMeta.map((y) => (isBk && y.year < 2011 ? null : (secSeries[y.year_key] ?? null)));

    state.charts.chainSector = new Chart(ctx, {
      type: "line",
      data: {
        labels: yearsMeta.map((y) => formatYearDisplay(y.year_key, { prefix: false })),
        datasets: [
          {
            label: secDisplay,
            data: values,
            borderColor: "#39ff14",
            backgroundColor: "rgba(57, 255, 20, 0.14)",
            borderWidth: 2.2,
            fill: true,
            tension: 0.25,
            pointRadius: yearsMeta.map((y) => (y.year_key === state.year ? 6.5 : 2.5)),
            pointBackgroundColor: yearsMeta.map((y) => (y.year_key === state.year ? "#ffffff" : "#39ff14"))
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#0b1120",
            borderColor: "#39ff14",
            borderWidth: 1,
            callbacks: {
              label: (item) => `${formatNum(item.parsed.y, 0)} ${dict.unitMillionBaht} (${isCvm ? dict.modeCvm : dict.modeCmp})`
            }
          }
        },
        scales: {
          x: { ticks: { color: "#94a3b8", maxTicksLimit: 12 }, grid: { color: "rgba(37, 51, 80, 0.4)" } },
          y: { ticks: { color: "#94a3b8", callback: (v) => formatNum(v, 0) }, grid: { color: "rgba(37, 51, 80, 0.4)" } }
        }
      }
    });

    // Top 6 Provinces nationwide in this specific sector
    el.chainLeadersSub.textContent = dict.chainLeadersSub(secDisplay, formatYearDisplay(state.year), isCvm ? dict.modeCvm : dict.modeCmp);
    const rankedProvs = Object.values(state.data.provinces)
      .filter((p) => !(p.code === "0120" && Number(state.year) < 2011))
      .map((p) => {
        const val = p[state.mode].sectors[secName]?.[state.year] ?? 0;
        const sh = ((p.current_market_prices.sectors[secName]?.[state.year] ?? 0) / (p.current_market_prices.total[state.year] || 1)) * 100;
        const cSec = p.chain_volume_measures.sectors[secName] || {};
        const pVs19 = cSec["2019"] > 0 ? ((cSec["2024"] / cSec["2019"]) - 1) * 100 : null;
        return { prov: p, val, sh, pVs19 };
      })
      .sort((a, b) => b.val - a.val);

    el.chainLeadersList.innerHTML = "";
    const topChainLeaders = rankedProvs.slice(0, 6);
    const chainHasBk = isBk || isBuengKanRegionOrCluster() || topChainLeaders.some((item) => item.prov.code === "0120");
    setBkInlineNote(
      el.deepDiveBuengKanNote,
      chainHasBk,
      isBk ? dict.noteBuengKanSpecial : dict.noteBuengKanScope
    );
    const scopedLeaderCodes = new Set(getScopedProvinces().list.map((p) => p.code));
    topChainLeaders.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSelected = areaType === "province"
        ? key === item.prov.code
        : areaType !== "whole_kingdom" && scopedLeaderCodes.has(item.prov.code);
      btn.className = `rec-prov-item${isSelected ? " selected" : ""}`;
      const bkPill = item.prov.code === "0120" ? `<span class="bk-ref-pill">Ref = 2011</span>` : "";
      const shLabel = isCvm ? `${item.sh.toFixed(1)}% CMP` : `${item.sh.toFixed(1)}% ${state.lang === "th" ? "ของ GPP" : "of GPP"}`;
      btn.innerHTML = `
        <div>
          <div class="rec-prov-name">#${idx + 1} ${getAreaLabel("province", item.prov.code, item.prov)}${bkPill}</div>
          <div class="rec-prov-sub">${getRegionDisplayName(item.prov.region_name)} · ${shLabel}</div>
        </div>
        <div class="rec-prov-badges">
          <span class="rec-badge">${formatNum(item.val, 0)}</span>
          <span class="rec-badge ${(item.pVs19 ?? 0) >= 0 ? "up" : "down"}">vs19 ${formatSignedPct(item.pVs19, 1)}</span>
        </div>
      `;
      btn.addEventListener("click", () => {
        state.areaKey = `province:${item.prov.code}`;
        if (state.areaTypeFilter !== "all" && state.areaTypeFilter !== "province") {
          state.areaTypeFilter = "all";
          el.selectAreaType.value = "all";
          populateAreaOptions();
        }
        el.selectArea.value = state.areaKey;
        updateDashboard();
      });
      el.chainLeadersList.appendChild(btn);
    });
  }

  function renderDeepDivePanel() {
    if (el.corridorScopeNotice && state.deepTab !== "corridor") {
      el.corridorScopeNotice.classList.add("hidden");
    }
    [el.tabDeepCorridor, el.tabDeepChain].forEach((btn) => {
      const active = btn.dataset.deepTab === state.deepTab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    el.deepViewCorridor.classList.toggle("hidden", state.deepTab !== "corridor");
    el.deepViewChain.classList.toggle("hidden", state.deepTab !== "chain");

    [
      el.btnCorEecNeecCwec, el.btnCorEec, el.btnCorNeec,
      el.btnCorCwec, el.btnCorSecNec, el.btnCorScope
    ].forEach((btn) => btn.classList.toggle("active", btn.dataset.corPreset === state.corridorPreset));

    [
      el.btnCorMetricGpp, el.btnCorMetricPc, el.btnCorMetricVs19, el.btnCorMetricCagr
    ].forEach((btn) => btn.classList.toggle("active", btn.dataset.corMetric === state.corridorMetric));

    if (state.deepTab === "corridor") {
      renderCorridorBenchmark();
    } else {
      renderValueChainDeepDive();
    }
  }

  function buildExportFilename(ext) {
    const { areaType, key } = parseAreaCompositeKey(state.areaKey);
    const areaObj = getSelectedAreaObject();
    const rawSlug =
      areaType === "whole_kingdom"
        ? "whole_kingdom"
        : areaType === "province"
        ? `${areaObj.code}_${areaObj.name}`
        : areaType === "region"
        ? `${areaObj.code}_${areaObj.name}`
        : key;
    const slug = rawSlug
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 36);
    const modeSlug = state.mode === "chain_volume_measures" ? "cvm" : "cmp";
    return `gpp_${state.year}_${slug}_${modeSlug}.${ext}`;
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function buildExportDataset() {
    const dict = t();
    const { rows } = getFilteredTableRows();
    const yrDisplay = formatYearDisplay(state.year);
    const modeDisplay = state.mode === "chain_volume_measures" ? dict.modeCvm : dict.modeCmp;
    const natCount = computeNationalPerCapitaRanks(state.year).size;
    const natRankHeader = state.lang === "th"
      ? `อันดับต่อหัวประเทศ (1–${natCount}, ${yrDisplay})`
      : `Nat'l Per Capita Rank (1–${natCount}, ${yrDisplay})`;
    const regRankHeader = state.lang === "th"
      ? `อันดับ GPP ในภาค (${yrDisplay}, ${modeDisplay})`
      : `Regional GPP Rank (${yrDisplay}, ${modeDisplay})`;
    const headers = [
      dict.thCode,
      dict.thProvince,
      dict.thRegion,
      dict.lblYear,
      dict.lblValuation,
      dict.thGpp,
      dict.thYoy,
      dict.thPerCapita,
      natRankHeader,
      dict.thPop,
      regRankHeader
    ];
    const dataRows = rows.map((r) => [
      r.code,
      r.name,
      r.region,
      yrDisplay,
      modeDisplay,
      r.gppRaw !== null ? Number(r.gppRaw.toFixed(2)) : "",
      r.yoyPct !== null ? Number(r.yoyPct.toFixed(2)) : "",
      r.perCapitaRaw !== null ? Number(r.perCapitaRaw.toFixed(2)) : "",
      r.natPerCapRankRaw ?? "",
      r.populationRaw !== null ? Number(r.populationRaw.toFixed(2)) : "",
      r.rank2024 !== 999 ? r.rank2024 : ""
    ]);
    return { headers, dataRows };
  }

  function exportCsv() {
    if (!state.data) return;
    const { headers, dataRows } = buildExportDataset();
    const esc = (v) => {
      const s = String(v ?? "");
      return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const csvLines = [headers.map(esc).join(","), ...dataRows.map((row) => row.map(esc).join(","))];
    const blob = new Blob(["\uFEFF" + csvLines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    downloadBlob(blob, buildExportFilename("csv"));
  }

  function exportExcel() {
    if (!state.data) return;
    const dict = t();
    const { headers, dataRows } = buildExportDataset();
    const areaObj = getSelectedAreaObject();
    const { areaType, key } = parseAreaCompositeKey(state.areaKey);
    const isBk = isBuengKanSelected();

    if (typeof window.XLSX !== "undefined") {
      const wb = window.XLSX.utils.book_new();
      const ws1 = window.XLSX.utils.aoa_to_sheet([headers, ...dataRows]);
      ws1["!cols"] = [
        { wch: 8 }, { wch: 32 }, { wch: 24 }, { wch: 14 }, { wch: 22 },
        { wch: 18 }, { wch: 10 }, { wch: 16 }, { wch: 12 }, { wch: 14 }, { wch: 12 }
      ];
      window.XLSX.utils.book_append_sheet(wb, ws1, state.lang === "th" ? "ข้อมูลจังหวัด" : "Provincial Data");

      // Sheet 2: Selected Area 30-Year Series
      const isTh = state.lang === "th";
      const trendHeaders = [
        isTh ? "ปี (ค.ศ.)" : "Year (AD)",
        isTh ? "ปี (พ.ศ.)" : "Year (BE)",
        isTh ? "สถานะข้อมูล" : "Status",
        `${getAreaLabel(areaType, key, areaObj)} — ${state.mode === "chain_volume_measures" ? dict.modeCvm : dict.modeCmp} (${dict.unitMillionBaht})`,
        `${dict.kpiPerCapita} (${dict.unitBahtPerCap})`,
        `${dict.kpiPop} (${dict.unitThousandPop})`
      ];
      const trendRows = state.data.metadata.years.map((y) => {
        const preBk = isBk && y.year < 2011;
        return [
          y.year,
          y.year + 543,
          y.status,
          preBk ? "" : (areaObj[state.mode].total[y.year_key] ?? ""),
          preBk ? "" : (areaObj.current_market_prices.per_capita_baht?.[y.year_key] ?? ""),
          preBk ? "" : (areaObj.current_market_prices.population_thousand_persons?.[y.year_key] ?? "")
        ];
      });
      const ws2 = window.XLSX.utils.aoa_to_sheet([trendHeaders, ...trendRows]);
      ws2["!cols"] = [{ wch: 11 }, { wch: 11 }, { wch: 10 }, { wch: 30 }, { wch: 22 }, { wch: 18 }];
      window.XLSX.utils.book_append_sheet(wb, ws2, isTh ? "แนวโน้ม30ปี" : "30-Yr Trend");

      // Sheet 3: Sector Breakdown (Selected Year)
      const cmpTot = areaObj.current_market_prices.total[state.year] || 0;
      const secHeaders = [
        isTh ? "ระดับสาขา" : "Level",
        dict.sectorTitle,
        `${formatYearDisplay(state.year)} (${state.mode === "chain_volume_measures" ? dict.modeCvm : dict.modeCmp} · ${dict.unitMillionBaht})`,
        isTh ? "สัดส่วน % (ราคาประจำปี)" : "Share % (Current Market Prices)"
      ];
      const secRows = state.data.metadata.sectors.map((s) => {
        const preBk = isBk && Number(state.year) < 2011;
        const val = preBk ? "" : (areaObj[state.mode].sectors[s.name]?.[state.year] ?? "");
        const cmpVal = preBk ? 0 : (areaObj.current_market_prices.sectors[s.name]?.[state.year] ?? 0);
        const sh = !preBk && cmpTot > 0 ? Number(((cmpVal / cmpTot) * 100).toFixed(2)) : "";
        return [s.level, getSectorDisplayName(s.name), val, sh];
      });
      const ws3 = window.XLSX.utils.aoa_to_sheet([secHeaders, ...secRows]);
      ws3["!cols"] = [{ wch: 8 }, { wch: 46 }, { wch: 28 }, { wch: 24 }];
      window.XLSX.utils.book_append_sheet(wb, ws3, isTh ? "โครงสร้างสาขา" : "Sectors");

      window.XLSX.writeFile(wb, buildExportFilename("xlsx"));
      return;
    }

    // Fallback UTF-8 HTML Excel (.xls) if SheetJS CDN is offline
    const escHtml = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const tableHtml = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="UTF-8" /></head>
      <body><table border="1">
        <thead><tr>${headers.map((h) => `<th>${escHtml(h)}</th>`).join("")}</tr></thead>
        <tbody>${dataRows.map((row) => `<tr>${row.map((c, idx) => `<td${idx === 0 ? ` style="mso-number-format:'\\@'"` : ""}>${escHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></body></html>`;
    const blob = new Blob(["\uFEFF" + tableHtml], { type: "application/vnd.ms-excel;charset=utf-8;" });
    downloadBlob(blob, buildExportFilename("xls"));
  }

  function updateDashboard() {
    renderNotesAndFilterHighlights();
    renderKPIs();
    renderInsightsPanel();
    renderTrendChart();
    renderSectorChart();
    renderRecoveryMatrix();
    renderDeepDivePanel();
    renderCompareChart();
    renderProvVerticalBarChart();
    renderTable();
  }

  function bindEvents() {
    el.btnLangTh.addEventListener("click", () => {
      state.lang = "th";
      applyTranslations();
      updateDashboard();
    });
    el.btnLangEn.addEventListener("click", () => {
      state.lang = "en";
      applyTranslations();
      updateDashboard();
    });

    el.btnExportExcel.addEventListener("click", exportExcel);
    el.btnPrintPdf.addEventListener("click", () => window.print());
    el.btnDownloadCsv.addEventListener("click", exportCsv);

    [el.btnModeCmp, el.btnModeCvm].forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        if (state.mode === "current_market_prices") {
          state.sectorChartType = "doughnut";
        }
        updateDashboard();
      });
    });

    const syncProvBarHighlightFromAreaKey = () => {
      const { areaType: nextType, key: nextKey } = parseAreaCompositeKey(state.areaKey);
      if (nextType === "province" && state.data.provinces[nextKey]) {
        const provObj = state.data.provinces[nextKey];
        const shortName = state.lang === "th" ? (PROVINCE_TH[nextKey] || provObj.name) : provObj.name;
        state.provBarHighlightCode = nextKey;
        state.provBarHighlightQuery = "";
        if (el.provBarSearch) el.provBarSearch.value = `${shortName} (${nextKey})`;
      } else {
        state.provBarHighlightCode = null;
        state.provBarHighlightQuery = "";
        if (el.provBarSearch) el.provBarSearch.value = "";
      }
    };

    el.selectAreaType.addEventListener("change", () => {
      state.areaTypeFilter = el.selectAreaType.value;
      populateAreaOptions();
      state.areaKey = el.selectArea.value;
      syncProvBarHighlightFromAreaKey();
      updateDashboard();
    });

    el.selectArea.addEventListener("change", () => {
      state.areaKey = el.selectArea.value;
      syncProvBarHighlightFromAreaKey();
      updateDashboard();
    });

    el.selectYear.addEventListener("change", () => {
      state.year = el.selectYear.value;
      updateDashboard();
    });

    el.btnReset.addEventListener("click", () => {
      state.mode = "current_market_prices";
      state.areaTypeFilter = "all";
      state.areaKey = "whole_kingdom:WHOLE KINGDOM";
      state.year = "2024";
      state.sectorLevel = 2;
      state.sectorChartType = "doughnut";
      state.compareScope = "top10";
      state.insightTab = "drivers";
      state.recoveryFilter = "all";
      state.deepTab = "corridor";
      state.corridorPreset = "eec_neec_cwec";
      state.corridorMetric = "gpp";
      state.chainSector = "Manufacturing";
      state.searchQuery = "";
      state.sortKey = "gpp";
      state.sortDir = "desc";
      state.provBarMetric = "gpp";
      state.provBarDir = "desc";
      state.provBarHighlightQuery = "";
      state.provBarHighlightCode = null;
      el.selectAreaType.value = "all";
      el.tableSearch.value = "";
      if (el.provBarSearch) el.provBarSearch.value = "";
      applyTranslations();
      updateDashboard();
    });

    [el.tabDeepCorridor, el.tabDeepChain].forEach((btn) => {
      btn.addEventListener("click", () => {
        state.deepTab = btn.dataset.deepTab;
        renderDeepDivePanel();
      });
    });

    [
      el.btnCorEecNeecCwec, el.btnCorEec, el.btnCorNeec,
      el.btnCorCwec, el.btnCorSecNec, el.btnCorScope
    ].forEach((btn) => {
      btn.addEventListener("click", () => {
        state.corridorPreset = btn.dataset.corPreset;
        renderDeepDivePanel();
      });
    });

    [
      el.btnCorMetricGpp, el.btnCorMetricPc, el.btnCorMetricVs19, el.btnCorMetricCagr
    ].forEach((btn) => {
      btn.addEventListener("click", () => {
        state.corridorMetric = btn.dataset.corMetric;
        renderDeepDivePanel();
      });
    });

    el.selectChainSector.addEventListener("change", () => {
      state.chainSector = el.selectChainSector.value;
      renderValueChainDeepDive();
    });

    [el.tabInsightDrivers, el.tabInsightCrises, el.tabInsightCorridors].forEach((btn) => {
      btn.addEventListener("click", () => {
        state.insightTab = btn.dataset.insightTab;
        if (state.insightsCollapsed) {
          state.insightsCollapsed = false;
          el.btnToggleInsights.setAttribute("aria-expanded", "true");
        }
        renderInsightsPanel();
      });
    });

    [el.btnRecAll, el.btnRecBelow19, el.btnRecQ1, el.btnRecQ2, el.btnRecQ3, el.btnRecQ4].forEach((btn) => {
      btn.addEventListener("click", () => {
        state.recoveryFilter = btn.dataset.recFilter;
        renderRecoveryMatrix();
      });
    });

    [el.btnSectorL2, el.btnSectorL3].forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sectorLevel = Number(btn.dataset.level);
        renderSectorChart();
      });
    });

    [el.btnSectorDoughnut, el.btnSectorBar].forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.mode === "chain_volume_measures") return;
        state.sectorChartType = btn.dataset.chart;
        renderSectorChart();
      });
    });

    el.btnToggleInsights.addEventListener("click", () => {
      state.insightsCollapsed = !state.insightsCollapsed;
      el.btnToggleInsights.setAttribute("aria-expanded", String(!state.insightsCollapsed));
      renderInsightsPanel();
    });

    el.btnToggleNotice.addEventListener("click", () => {
      state.noticeExpanded = !state.noticeExpanded;
      el.noticeBody.classList.toggle("hidden", !state.noticeExpanded);
      el.btnToggleNotice.setAttribute("aria-expanded", String(state.noticeExpanded));
      el.btnToggleNotice.textContent = state.noticeExpanded ? t().btnNoticeCollapse : t().btnNoticeExpand;
    });

    [el.btnCompareTop10, el.btnComparePerCapita, el.btnCompareScope].forEach((btn) => {
      btn.addEventListener("click", () => {
        state.compareScope = btn.dataset.scope;
        renderCompareChart();
      });
    });

    if (el.selectProvBarMetric) {
      el.selectProvBarMetric.addEventListener("change", () => {
        state.provBarMetric = el.selectProvBarMetric.value;
        state.sortKey = state.provBarMetric;
        state.sortDir = state.provBarDir;
        applyTranslations();
        renderProvVerticalBarChart();
        renderTable();
      });
    }

    [el.btnProvBarDesc, el.btnProvBarAsc].filter(Boolean).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.provBarDir = btn.dataset.provDir;
        state.sortKey = state.provBarMetric;
        state.sortDir = state.provBarDir;
        applyTranslations();
        renderProvVerticalBarChart();
        renderTable();
      });
    });

    if (el.provBarSearch) {
      el.provBarSearch.addEventListener("input", () => {
        state.provBarHighlightQuery = el.provBarSearch.value;
        state.provBarHighlightCode = null;
        renderProvVerticalBarChart();
      });
    }

    if (el.btnClearProvBarHighlight) {
      el.btnClearProvBarHighlight.addEventListener("click", () => {
        state.provBarHighlightQuery = "";
        state.provBarHighlightCode = null;
        if (el.provBarSearch) el.provBarSearch.value = "";
        renderProvVerticalBarChart();
      });
    }

    el.tableSearch.addEventListener("input", () => {
      state.searchQuery = el.tableSearch.value;
      renderProvVerticalBarChart();
      renderTable();
    });

    document.querySelectorAll(".data-table thead th[data-sort]").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.dataset.sort;
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
        } else {
          state.sortKey = key;
          state.sortDir =
            key === "code" || key === "name" || key === "region" || key === "rank2024" || key === "natPerCapRank"
              ? "asc"
              : "desc";
        }
        if (["gpp", "perCapita", "yoy", "population"].includes(key)) {
          state.provBarMetric = key;
          state.provBarDir = state.sortDir;
        }
        applyTranslations();
        renderProvVerticalBarChart();
        renderTable();
      });
    });
    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(updateRegionalCardOverflowToggles, 120);
    });
  }

  async function init() {
    cacheElements();
    bindEvents();
    try {
      const response = await fetch("./gpp_data.json");
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} while fetching ./gpp_data.json`);
      }
      state.data = await response.json();
      el.loadingBanner.classList.add("hidden");
      applyTranslations();
      updateDashboard();
    } catch (err) {
      el.loadingBanner.classList.add("hidden");
      el.errorBanner.classList.remove("hidden");
      el.errorBanner.textContent = `Error loading ./gpp_data.json: ${err.message}`;
      console.error(err);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
