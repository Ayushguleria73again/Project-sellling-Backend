/**
 * Seed Indian Universities, Colleges, IT Courses, and Batches
 * Run: node seedAcademicData.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const University = require('./models/University');
const College = require('./models/College');

const courseSchema = new mongoose.Schema({ name: { type: String, required: true, unique: true } }, { timestamps: true });
const Course = mongoose.models.Course || mongoose.model('Course', courseSchema);

const batchSchema = new mongoose.Schema({ name: { type: String, required: true, unique: true } }, { timestamps: true });
const Batch = mongoose.models.Batch || mongoose.model('Batch', batchSchema);

const UNIVERSITIES_AND_COLLEGES = [
  // ─── Maharashtra ───
  {
    university: 'Mumbai University',
    colleges: [
      'DJ Sanghvi College of Engineering',
      'K.J. Somaiya College of Engineering',
      'Thadomal Shahani Engineering College',
      'Sardar Patel Institute of Technology',
      'Vidyalankar Institute of Technology',
      'Shah & Anchor Kutchhi Engineering College',
      'Fr. Conceicao Rodrigues College of Engineering',
      'Vivekanand Education Society Institute of Technology',
      'Rajiv Gandhi Institute of Technology',
      'Atharva College of Engineering',
      'Pillai College of Engineering, Panvel',
      'Terna Engineering College, Nerul',
      'Bharati Vidyapeeth College of Engineering, Navi Mumbai',
      'Lokmanya Tilak College of Engineering, Koparkhairane',
      'Thakur College of Engineering & Technology',
      'Datta Meghe College of Engineering, Airoli',
      'Universal College of Engineering, Vasai'
    ]
  },
  {
    university: 'Savitribai Phule Pune University (SPPU)',
    colleges: [
      'College of Engineering, Pune (COEP)',
      'Pune Institute of Computer Technology (PICT)',
      'Vishwakarma Institute of Technology (VIT Pune)',
      'Sinhgad College of Engineering',
      'D.Y. Patil College of Engineering, Akurdi',
      'MIT College of Engineering, Pune',
      'Army Institute of Technology, Pune',
      'Cummins College of Engineering for Women',
      'Marathwada Mitra Mandal College of Engineering (MMCOE)',
      'JSPM Narhe Technical Campus',
      'Zeal College of Engineering, Pune',
      'NBN Sinhgad School of Engineering',
      'Indira College of Engineering & Management, Pune',
      'Pimpri Chinchwad College of Engineering (PCCoE)',
      'G.H. Raisoni College of Engineering, Pune'
    ]
  },
  // ─── Gujarat ───
  {
    university: 'Gujarat Technological University (GTU)',
    colleges: [
      'L.D. College of Engineering, Ahmedabad',
      'Nirma University Institute of Technology',
      'Dhirubhai Ambani Institute (DA-IICT)',
      'Government Engineering College, Gandhinagar',
      'BVM Engineering College, Vallabh Vidyanagar',
      'Charotar University of Science & Technology (CHARUSAT)',
      'Sarvajanik College of Engineering, Surat',
      'Pandit Deendayal Energy University (PDEU)',
      'Marwadi University, Rajkot',
      'LDRP Institute of Technology & Research, Gandhinagar',
      'Silver Oak University, Ahmedabad',
      'Parul University, Vadodara'
    ]
  },
  // ─── Rajasthan ───
  {
    university: 'Rajasthan Technical University (RTU)',
    colleges: [
      'Malaviya National Institute of Technology (MNIT), Jaipur',
      'Government Engineering College, Ajmer',
      'Poornima College of Engineering, Jaipur',
      'Arya College of Engineering, Jaipur',
      'Jaipur Engineering College & Research Centre',
      'Global Institute of Technology, Jaipur',
      'Swami Keshvanand Institute of Technology (SKIT), Jaipur',
      'LNM Institute of Information Technology, Jaipur',
      'Vivekananda Institute of Technology, Jaipur',
      'Compucom Institute of Information Technology, Jaipur'
    ]
  },
  // ─── Uttar Pradesh ───
  {
    university: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
    colleges: [
      'Harcourt Butler Technical University, Kanpur',
      'KIET Group of Institutions, Ghaziabad',
      'Galgotias College of Engineering, Greater Noida',
      'Ajay Kumar Garg Engineering College, Ghaziabad',
      'IMS Engineering College, Ghaziabad',
      'Raj Kumar Goel Institute of Technology, Ghaziabad',
      'ABES Engineering College, Ghaziabad',
      'Buddha Institute of Technology, Gorakhpur',
      'GL Bajaj Institute of Technology, Greater Noida',
      'Krishna Institute of Engineering & Technology (KIET)',
      'Shri Ramswaroop Memorial University, Lucknow',
      'Babu Banarasi Das University, Lucknow',
      'Integral University, Lucknow',
      'IIMT College of Engineering, Greater Noida',
      'SRM Institute of Science & Technology, Modinagar'
    ]
  },
  // ─── Karnataka ───
  {
    university: 'Visvesvaraya Technological University (VTU)',
    colleges: [
      'BMS College of Engineering, Bangalore',
      'RV College of Engineering, Bangalore',
      'PES University, Bangalore',
      'M.S. Ramaiah Institute of Technology, Bangalore',
      'Siddaganga Institute of Technology, Tumkur',
      'JSS Science & Technology University, Mysuru',
      'SDM College of Engineering, Dharwad',
      'KLE Technological University, Hubballi',
      'Dayananda Sagar College of Engineering, Bangalore',
      'New Horizon College of Engineering, Bangalore',
      'Nitte Meenakshi Institute of Technology, Bangalore',
      'CMR Institute of Technology, Bangalore',
      'Reva University, Bangalore',
      'BNM Institute of Technology, Bangalore'
    ]
  },
  // ─── Tamil Nadu ───
  {
    university: 'Anna University',
    colleges: [
      'College of Engineering, Guindy (CEG)',
      'Madras Institute of Technology (MIT)',
      'SSN College of Engineering, Chennai',
      'Sri Sairam Engineering College, Chennai',
      'Rajalakshmi Engineering College, Chennai',
      'Saveetha Engineering College, Chennai',
      'Panimalar Engineering College, Chennai',
      'Easwari Engineering College, Chennai',
      'Vel Tech Rangarajan Dr. Sagunthala R&D Institute',
      'B.S. Abdur Rahman Crescent Institute of Science',
      'Hindustan Institute of Technology & Science, Chennai',
      'SRM Easwari Engineering College, Chennai',
      'St. Joseph\'s College of Engineering, Chennai'
    ]
  },
  {
    university: 'SRM Institute of Science & Technology',
    colleges: [
      'SRM Engineering College, Kattankulathur',
      'SRM Valliammai Engineering College',
      'SRM University, Ramapuram Campus',
      'SRM University, Vadapalani Campus'
    ]
  },
  {
    university: 'VIT University',
    colleges: [
      'VIT Vellore, Main Campus',
      'VIT Chennai Campus',
      'VIT Bhopal Campus',
      'VIT-AP University, Amaravati'
    ]
  },
  // ─── Telangana / Andhra Pradesh ───
  {
    university: 'Jawaharlal Nehru Technological University (JNTU), Hyderabad',
    colleges: [
      'JNTUH College of Engineering, Hyderabad',
      'Chaitanya Bharathi Institute of Technology (CBIT)',
      'Vasavi College of Engineering, Hyderabad',
      'Muffakham Jah College of Engineering, Hyderabad',
      'Gokaraju Rangaraju Institute of Engineering (GRIET)',
      'CVR College of Engineering, Hyderabad',
      'Vardhaman College of Engineering, Shamshabad',
      'Anurag University, Hyderabad',
      'MLR Institute of Technology, Hyderabad',
      'Geethanjali College of Engineering, Hyderabad',
      'Sreenidhi Institute of Science & Technology'
    ]
  },
  // ─── West Bengal ───
  {
    university: 'Maulana Abul Kalam Azad University of Technology (MAKAUT)',
    colleges: [
      'Heritage Institute of Technology, Kolkata',
      'Narula Institute of Technology, Kolkata',
      'Techno India, Salt Lake',
      'Netaji Subhas Engineering College, Kolkata',
      'Academy of Technology, Hooghly',
      'Meghnad Saha Institute of Technology, Kolkata',
      'JIS College of Engineering, Nadia',
      'Institute of Engineering & Management (IEM), Kolkata',
      'Brainware University, Kolkata',
      'Budge Budge Institute of Technology'
    ]
  },
  // ─── Madhya Pradesh ───
  {
    university: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV)',
    colleges: [
      'University Institute of Technology (UIT-RGPV), Bhopal',
      'Sagar Institute of Research & Technology (SIRT), Bhopal',
      'Lakshmi Narain College of Technology (LNCT), Bhopal',
      'Technocrats Institute of Technology, Bhopal',
      'Oriental Institute of Science & Technology, Bhopal',
      'Truba Institute of Engineering, Bhopal',
      'Medicaps University, Indore',
      'Prestige Institute of Engineering, Indore',
      'Acropolis Institute of Technology, Indore',
      'IPS Academy, Institute of Engineering & Science, Indore'
    ]
  },
  // ─── Haryana ───
  {
    university: 'Maharshi Dayanand University (MDU), Rohtak',
    colleges: [
      'YMCA University of Science & Technology, Faridabad',
      'Maharshi Dayanand University, Rohtak',
      'BPS Mahila Vishwavidyalaya, Sonipat',
      'PDM University, Bahadurgarh',
      'MVN University, Palwal',
      'Guru Jambheshwar University, Hisar',
      'Manav Rachna International Institute, Faridabad',
      'The NorthCap University, Gurugram',
      'Amity University, Manesar'
    ]
  },
  // ─── Punjab ───
  {
    university: 'Punjab Technical University (PTU) / I.K. Gujral PTU',
    colleges: [
      'Guru Nanak Dev Engineering College, Ludhiana',
      'Thapar Institute of Engineering & Technology, Patiala',
      'Chandigarh University, Mohali',
      'Lovely Professional University, Phagwara',
      'Chitkara University, Rajpura',
      'CGC Landran, Mohali',
      'Chandigarh Group of Colleges, Jhanjeri',
      'DAV Institute of Engineering & Technology, Jalandhar',
      'CT University, Ludhiana',
      'Swami Vivekanand Institute of Engineering & Technology, Banur',
      'Baba Farid College of Engineering & Technology, Bathinda',
      'Shaheed Bhagat Singh State Technical Campus, Ferozepur'
    ]
  },
  {
    university: 'Punjabi University, Patiala',
    colleges: [
      'University College of Engineering, Patiala',
      'Yadavindra Department of Engineering, Guru Kashi Campus',
      'Bhai Maha Singh College of Engineering, Muktsar',
      'Sri Guru Granth Sahib World University, Fatehgarh Sahib',
      'Multani Mal Modi College, Patiala'
    ]
  },
  {
    university: 'Guru Nanak Dev University (GNDU), Amritsar',
    colleges: [
      'GNDU Department of Computer Science, Amritsar',
      'University College of Engineering, GNDU',
      'Guru Nanak Dev University, Regional Campus, Jalandhar',
      'Guru Nanak Dev University, Regional Campus, Gurdaspur',
      'Khalsa College of Engineering & Technology, Amritsar',
      'Sri Guru Ram Das University of Health Sciences, Amritsar'
    ]
  },
  // ─── Himachal Pradesh ───
  {
    university: 'Himachal Pradesh University (HPU), Shimla',
    colleges: [
      'Himachal Pradesh University Institute of Information Technology, Shimla',
      'National Institute of Technology (NIT), Hamirpur',
      'Jawaharlal Nehru Government Engineering College (JNGEC), Sundernagar',
      'Government College, Shimla',
      'Abhilashi University, Mandi',
      'Shoolini University, Solan',
      'Bahra University, Solan',
      'IEC University, Baddi',
      'Arni University, Kangra',
      'APG Shimla University, Shimla',
      'Himachal Pradesh Technical University (HPTU), Hamirpur'
    ]
  },
  {
    university: 'Jaypee University of Information Technology (JUIT), Solan',
    colleges: [
      'JUIT Main Campus, Waknaghat, Solan',
      'Jaypee University of Information Technology, CSE Department',
      'Jaypee University of Information Technology, IT Department',
      'Jaypee University of Information Technology, ECE Department'
    ]
  },
  {
    university: 'Chitkara University, Himachal Pradesh',
    colleges: [
      'Chitkara University, Barotiwala Campus',
      'Chitkara School of Engineering & Technology, HP'
    ]
  },
  // ─── Kerala ───
  {
    university: 'APJ Abdul Kalam Technological University (KTU)',
    colleges: [
      'College of Engineering, Trivandrum (CET)',
      'Government Engineering College, Thrissur',
      'TKM College of Engineering, Kollam',
      'Model Engineering College, Kochi',
      'Rajagiri School of Engineering & Technology, Kochi',
      'Amrita Vishwa Vidyapeetham, Amritapuri',
      'Mar Athanasius College of Engineering, Kothamangalam',
      'Saintgits College of Engineering, Kottayam',
      'Federal Institute of Science & Technology (FISAT), Kochi'
    ]
  },
  // ─── Delhi NCR ───
  {
    university: 'Guru Gobind Singh Indraprastha University (GGSIPU)',
    colleges: [
      'Bharati Vidyapeeth College of Engineering, New Delhi',
      'Maharaja Agrasen Institute of Technology (MAIT)',
      'Maharaja Surajmal Institute of Technology (MSIT)',
      'Guru Tegh Bahadur Institute of Technology (GTBIT)',
      'Ambedkar Institute of Advanced Communication Technologies (AIACT)',
      'Vivekananda Institute of Professional Studies (VIPS)',
      'Netaji Subhas University of Technology (NSUT)',
      'Indira Gandhi Delhi Technical University for Women (IGDTUW)',
      'Delhi Technological University (DTU)',
      'IIIT Delhi (Indraprastha Institute of Information Technology)',
      'Jamia Millia Islamia, Faculty of Engineering'
    ]
  },
  // ─── Bihar ───
  {
    university: 'Aryabhatta Knowledge University (AKU)',
    colleges: [
      'National Institute of Technology (NIT), Patna',
      'Birla Institute of Technology, Mesra (Patna Campus)',
      'Muzaffarpur Institute of Technology',
      'Chandragupt Institute of Management, Patna',
      'Loknayak Jai Prakash Institute of Technology, Chapra'
    ]
  },
  // ─── Odisha ───
  {
    university: 'Biju Patnaik University of Technology (BPUT)',
    colleges: [
      'College of Engineering & Technology (CET), Bhubaneswar',
      'International Institute of Information Technology (IIIT), Bhubaneswar',
      'Silicon Institute of Technology, Bhubaneswar',
      'Kalinga Institute of Industrial Technology (KIIT)',
      'Centurion University of Technology, Bhubaneswar',
      'SOA University, Bhubaneswar'
    ]
  },
  // ─── Chhattisgarh ───
  {
    university: 'Chhattisgarh Swami Vivekanand Technical University (CSVTU)',
    colleges: [
      'National Institute of Technology (NIT), Raipur',
      'Bhilai Institute of Technology (BIT), Durg',
      'Shri Shankaracharya Technical Campus, Bhilai',
      'Rungta College of Engineering & Technology, Bhilai',
      'RSR Rungta College of Engineering & Technology'
    ]
  },
  // ─── Uttarakhand ───
  {
    university: 'Uttarakhand Technical University (UTU)',
    colleges: [
      'DIT University, Dehradun',
      'Graphic Era Deemed University, Dehradun',
      'University of Petroleum & Energy Studies (UPES), Dehradun',
      'Tula\'s Institute, Dehradun',
      'Beehive College, Dehradun',
      'Dev Bhoomi Uttarakhand University'
    ]
  },
  // ─── Jharkhand ───
  {
    university: 'Jharkhand University of Technology (JUT)',
    colleges: [
      'BIT Sindri (Birla Institute of Technology, Sindri)',
      'National Institute of Technology (NIT), Jamshedpur',
      'Birla Institute of Technology, Mesra, Ranchi',
      'Xavier Institute of Social Service (XISS), Ranchi',
      'Cambridge Institute of Technology, Ranchi'
    ]
  },
  // ─── Assam / Northeast ───
  {
    university: 'Assam Science & Technology University (ASTU)',
    colleges: [
      'Assam Engineering College, Guwahati',
      'Jorhat Engineering College, Jorhat',
      'Tezpur University, Tezpur',
      'National Institute of Technology (NIT), Silchar',
      'Girijananda Chowdhury Institute of Management & Technology'
    ]
  },
  // ─── Goa ───
  {
    university: 'Goa University',
    colleges: [
      'Goa College of Engineering, Farmagudi',
      'Don Bosco College of Engineering, Fatorda',
      'Padre Conceicao College of Engineering, Verna',
      'Agnel Institute of Technology & Design, Assagao'
    ]
  }
];

const IT_COURSES = [
  'B.Tech Computer Science Engineering (CSE)',
  'B.Tech Information Technology (IT)',
  'B.Tech Artificial Intelligence & Machine Learning (AIML)',
  'B.Tech Data Science',
  'B.Tech Computer Science & Design (CSD)',
  'B.Tech Cyber Security',
  'B.Tech Internet of Things (IoT)',
  'B.Tech Software Engineering',
  'B.Tech Electronics & Communication (ECE)',
  'B.Tech Computer Science & Business Systems (CSBS)',
  'BCA (Bachelor of Computer Applications)',
  'B.Sc Computer Science',
  'B.Sc Information Technology',
  'B.Sc Data Science',
  'MCA (Master of Computer Applications)',
  'M.Tech Computer Science Engineering',
  'M.Tech Information Technology',
  'M.Tech Artificial Intelligence',
  'M.Tech Data Science',
  'M.Tech Cyber Security',
  'M.Sc Computer Science',
  'M.Sc Information Technology',
  'Diploma in Computer Engineering',
  'Diploma in Information Technology'
];

const BATCHES = [
  '2020-2021', '2021-2022', '2022-2023',
  '2023-2024', '2024-2025', '2025-2026', '2026-2027'
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅  Connected to MongoDB\n');

    await University.deleteMany({});
    await College.deleteMany({});
    await Course.deleteMany({});
    await Batch.deleteMany({});
    console.log('🗑️   Cleared existing academic data\n');

    let totalColleges = 0;
    for (const entry of UNIVERSITIES_AND_COLLEGES) {
      const uni = await University.create({ name: entry.university });
      console.log(`🏛️   ${uni.name}`);
      for (const collegeName of entry.colleges) {
        await College.create({ name: collegeName, universityId: uni._id });
        totalColleges++;
        console.log(`   └─ ${collegeName}`);
      }
      console.log('');
    }

    console.log('📚  Seeding IT Courses...');
    for (const name of IT_COURSES) {
      await Course.create({ name });
      console.log(`   ✓ ${name}`);
    }

    console.log('\n📅  Seeding Batches...');
    for (const name of BATCHES) {
      await Batch.create({ name });
      console.log(`   ✓ ${name}`);
    }

    console.log(`\n══════════════════════════════════════`);
    console.log(`✅  Seeded ${UNIVERSITIES_AND_COLLEGES.length} Universities`);
    console.log(`✅  Seeded ${totalColleges} Colleges`);
    console.log(`✅  Seeded ${IT_COURSES.length} IT Courses`);
    console.log(`✅  Seeded ${BATCHES.length} Batches`);
    console.log(`══════════════════════════════════════\n`);
    process.exit(0);
  } catch (err) {
    console.error('❌  Seed error:', err.message);
    process.exit(1);
  }
}

seed();
