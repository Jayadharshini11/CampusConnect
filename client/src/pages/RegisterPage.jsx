import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Search, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/axios';
import { Alert, Spinner } from '../components/UI';

const TAMIL_NADU_COLLEGES = [
  // Chennai
  { name: 'Anna University, Guindy, Chennai', code: 'ANNAU' },
  { name: 'IIT Madras, Chennai', code: 'IITM' },
  { name: 'College of Engineering, Guindy (CEG), Chennai', code: 'CEG' },
  { name: 'Madras Institute of Technology (MIT), Chennai', code: 'MITC' },
  { name: 'Loyola College, Chennai', code: 'LOYOLA' },
  { name: 'Madras Christian College (MCC), Chennai', code: 'MCC' },
  { name: 'Presidency College, Chennai', code: 'PRESIDENCY' },
  { name: 'SSN College of Engineering, Chennai', code: 'SSNCE' },
  { name: 'SRM Institute of Science and Technology, Kattankulathur', code: 'SRMIST' },
  { name: 'VIT Chennai', code: 'VITC' },
  { name: 'Sathyabama Institute of Science and Technology, Chennai', code: 'SATHYABAMA' },
  { name: 'Hindustan Institute of Technology and Science, Chennai', code: 'HITS' },
  { name: 'Stella Maris College, Chennai', code: 'STELLAMARIS' },
  { name: 'Ethiraj College for Women, Chennai', code: 'ETHIRAJ' },
  { name: 'Sri Venkateswara College of Engineering (SVCE), Sriperumbudur', code: 'SVCE' },
  { name: 'Rajalakshmi Engineering College, Chennai', code: 'REC' },
  { name: "St. Joseph's College of Engineering, Chennai", code: 'SJCE' },
  { name: 'Vel Tech Rangarajan Dr. Sagunthala R&D Institute, Chennai', code: 'VELTECH' },
  { name: 'Saveetha Engineering College, Chennai', code: 'SAVEETHA' },
  { name: 'Panimalar Engineering College, Chennai', code: 'PANIMALAR' },
  { name: 'Velammal Engineering College, Surapet, Chennai', code: 'VEC' },
  { name: 'Velammal Institute of Technology, Panchetti, Tiruvallur', code: 'VELTECHIT' },
  { name: 'Vel Tech Rangarajan Dr. Sagunthala R&D Institute, Avadi, Tiruvallur', code: 'VELTECH' },
  { name: 'Prathyusha Engineering College, Aranvoyal, Tiruvallur', code: 'PEC' },
  { name: 'R.M.K. Engineering College, Kavaraipettai, Tiruvallur', code: 'RMKEC' },
  { name: 'R.M.D. Engineering College, Kavaraipettai, Tiruvallur', code: 'RMDEC' },
  { name: 'S.A. Engineering College, Thiruverkadu, Tiruvallur', code: 'SAEC' },
  { name: 'Jaya Engineering College, Thiruninravur, Tiruvallur', code: 'JEC' },
  { name: 'Gojan School of Business and Technology, Redhills, Tiruvallur', code: 'GOJAN' },
  { name: 'Easwari Engineering College, Ramapuram, Chennai', code: 'EEC' },
  { name: 'Meenakshi Sundararajan Engineering College, Kodambakkam, Chennai', code: 'MSEC' },
  { name: 'Jerusalem College of Engineering, Pallikaranai, Chennai', code: 'JCE' },
  { name: 'St. Peter\'s Institute of Higher Education and Research, Avadi, Tiruvallur', code: 'SPIHER' },
  { name: 'Women\'s Christian College (WCC), Chennai', code: 'WCC' },
  { name: 'D.G. Vaishnav College, Arumbakkam, Chennai', code: 'DGVC' },
  { name: 'Guru Nanak College, Velachery, Chennai', code: 'GNC' },
  { name: 'M.O.P. Vaishnav College for Women, Chennai', code: 'MOPVC' },
  { name: 'SRM Institute of Science and Technology, Kattankulathur, Chengalpattu', code: 'SRMIST' },
  { name: 'B.S. Abdur Rahman Crescent Institute, Vandalur, Chengalpattu', code: 'CRESCENT' },
  { name: 'Hindustan Institute of Technology and Science, Padur, Chengalpattu', code: 'HITS' },
  { name: 'SSN College of Engineering, Kalavakkam, Chengalpattu', code: 'SSNCGP' },
  { name: 'Sri Sairam Engineering College, West Tambaram, Chennai', code: 'SAIRAM' },
  { name: 'VIT University, Vellore', code: 'VITV' },
  { name: 'Bannari Amman Institute of Technology, Sathyamangalam, Erode', code: 'BIT' },
  { name: 'Karpagam College of Engineering, Coimbatore', code: 'KCE' },
  { name: 'Amrita Vishwa Vidyapeetham, Coimbatore', code: 'AMRITA' },
  { name: 'Thanjavur Medical College, Thanjavur', code: 'TMCT' },
  { name: 'Tirunelveli Medical College, Tirunelveli', code: 'TVMC' },
  { name: 'Kanyakumari Government Medical College, Nagercoil', code: 'KGMC' },
  { name: 'PSG Institute of Medical Sciences & Research, Coimbatore', code: 'PSGIMSR' },
  { name: 'Dr. M.G.R. Educational and Research Institute, Chennai', code: 'MGRERI' },
  // Vellore & Tiruvannamalai
  { name: 'Vellore Institute of Technology (VIT), Vellore', code: 'VITV' },
  { name: 'Christian Medical College (CMC), Vellore', code: 'CMCV' },
  { name: 'Madras Medical College (MMC), Chennai', code: 'MMC' },
  { name: 'Stanley Medical College (SMC), Chennai', code: 'SMC' },
  { name: 'Kilpauk Medical College (KMC), Chennai', code: 'KMC' },
  { name: 'Madurai Medical College, Madurai', code: 'MDMC' },
  { name: 'Coimbatore Medical College, Coimbatore', code: 'CBMC' },
  // Coimbatore & Pollachi
  { name: 'PSG College of Technology, Coimbatore', code: 'PSGTECH' },
  { name: 'Coimbatore Institute of Technology (CIT), Coimbatore', code: 'CITC' },
  { name: 'Amrita Vishwa Vidyapeetham, Coimbatore', code: 'AMRITA' },
  { name: 'Kumaraguru College of Technology (KCT), Coimbatore', code: 'KCT' },
  { name: 'Sri Krishna College of Engineering and Technology, Coimbatore', code: 'SKCET' },
  { name: 'Bannari Amman Institute of Technology, Sathyamangalam', code: 'BIT' },
  { name: 'Karunya Institute of Technology and Sciences, Coimbatore', code: 'KARUNYA' },
  { name: 'Government College of Technology (GCT), Coimbatore', code: 'GCTC' },
  // Tiruchirappalli (Trichy) & Thanjavur
  { name: 'National Institute of Technology (NIT), Tiruchirappalli', code: 'NITT' },
  { name: "St. Joseph's College, Tiruchirappalli", code: 'SJCT' },
  { name: 'Bishop Heber College, Tiruchirappalli', code: 'BHC' },
  { name: 'SASTRA Deemed University, Thanjavur', code: 'SASTRA' },
  // Madurai & Sivaganga
  { name: 'Thiagarajar College of Engineering (TCE), Madurai', code: 'TCE' },
  { name: 'The American College, Madurai', code: 'AMERICAN' },
  { name: 'Lady Doak College, Madurai', code: 'LDC' },
  { name: 'Alagappa Chettiar Government College of Engineering, Karaikudi', code: 'ACGCET' },
  // Salem, Erode & Namakkal
  { name: 'Government College of Engineering, Salem', code: 'GCES' },
  { name: 'Sona College of Technology, Salem', code: 'SONA' },
  { name: 'Kongu Engineering College, Perundurai, Erode', code: 'KEC' },
  { name: 'K.S. Rangasamy College of Technology, Tiruchengode', code: 'KSRCT' },
  // Tirunelveli, Tuticorin & Nagercoil
  { name: 'Government College of Engineering, Tirunelveli', code: 'GCET' },
  { name: "St. Xavier's College, Palayamkottai, Tirunelveli", code: 'SXCT' },
  { name: 'Mepco Schlenk Engineering College, Sivakasi', code: 'MEPCO' },
  // Dindigul & Chidambaram
  { name: 'PSNA College of Engineering and Technology, Dindigul', code: 'PSNACET' },
  { name: 'Annamalai University, Chidambaram', code: 'ANNAMALAI' },
];

export const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    collegeCode: '',
    registerNumber: '',
    degree: '',
    department: '',
    graduationYear: '2027',
  });
  const [collegeSearch, setCollegeSearch] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const filteredColleges = useMemo(() => {
    const q = collegeSearch.trim().toLowerCase();
    if (!q) return TAMIL_NADU_COLLEGES;
    return TAMIL_NADU_COLLEGES.filter(
      (c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)
    );
  }, [collegeSearch]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSelectCollege = (college) => {
    setForm((prev) => ({ ...prev, collegeCode: college.code }));
    setCollegeSearch(`${college.name} (${college.code})`);
    setDropdownOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password.length < 8) {
      setError('❌ Password must be at least 8 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('❌ Passwords do not match.');
      return;
    }
    if (!form.collegeCode.trim() && !collegeSearch.trim()) {
      setError('❌ Please select or enter your college name.');
      return;
    }

    setSubmitting(true);
    try {
      const matchedCollege = TAMIL_NADU_COLLEGES.find(
        (c) => c.code === form.collegeCode.trim().toUpperCase()
      );
      const customCollegeName =
        !matchedCollege && collegeSearch.trim().length >= 2 ? collegeSearch.trim() : undefined;
      const derivedCode =
        form.collegeCode.trim().toUpperCase() ||
        collegeSearch
          .trim()
          .replace(/[^a-zA-Z0-9\s]/g, '')
          .split(/\s+/)
          .filter(Boolean)
          .map((w) => w[0])
          .join('')
          .toUpperCase()
          .slice(0, 8) ||
        'TNCOL';
      const fullName = `${form.firstName.trim()} ${form.lastName.trim()}`.trim();

      await register({
        name: fullName,
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
        password: form.password,
        collegeCode: derivedCode,
        ...(matchedCollege
          ? { collegeName: matchedCollege.name }
          : customCollegeName
            ? { collegeName: customCollegeName }
            : {}),
        registerNumber: form.registerNumber.trim() || undefined,
        degree: form.degree || undefined,
        department: form.department.trim() || undefined,
        graduationYear: form.graduationYear ? Number(form.graduationYear) : undefined,
      });
      navigate('/onboarding');
    } catch (err) {
      setError(`❌ ${getErrorMessage(err, 'Registration failed')}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{ background: 'linear-gradient(120deg, #FFF8E7, #FDF1DD, #FCE8E4)' }}
    >
      <div className="w-full max-w-lg bg-white border border-[#EADFD2] rounded-2xl p-8 shadow-sm">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg text-[#211C1A] mb-6">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#B83235] to-[#C9363E] text-white flex items-center justify-center">
            <GraduationCap className="w-5 h-5" />
          </span>
          <span>CampusConnect</span>
        </Link>

        <h1 className="text-2xl font-bold text-[#211C1A] mb-6">Create your student account</h1>

        <Alert type="error" message={error} onClose={() => setError('')} />

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#211C1A] mb-1">First Name</label>
              <input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
                className="w-full px-3.5 py-2.5 text-sm border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#211C1A] mb-1">Last Name</label>
              <input
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Enter last name"
                className="w-full px-3.5 py-2.5 text-sm border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
                required
              />
            </div>
          </div>

          {/* Searchable Tamil Nadu College Name Selector */}
          <div className="relative">
            <label className="block text-sm font-medium text-[#211C1A] mb-1">
              College Name
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#756761] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={collegeSearch}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  setCollegeSearch(e.target.value);
                  setDropdownOpen(true);
                }}
                placeholder="Search by college, city, or code"
                className="w-full pl-9 pr-9 py-2.5 text-sm border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
              />
              <button
                type="button"
                onClick={() => setDropdownOpen((o) => !o)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#756761] hover:text-[#211C1A]"
                aria-label="Toggle college list"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {dropdownOpen && (
              <div className="absolute z-20 mt-1 w-full max-h-52 overflow-y-auto bg-white border border-[#EADFD2] rounded-xl shadow-lg">
                {filteredColleges.length === 0 ? (
                  <div className="p-3 space-y-2">
                    <p className="text-xs text-[#756761]">
                      College not in list? Click below to use and save it:
                    </p>
                    {collegeSearch.trim().length >= 2 && (
                      <button
                        type="button"
                        onClick={() => {
                          const name = collegeSearch.trim();
                          const generatedCode =
                            name
                              .replace(/[^a-zA-Z0-9\s]/g, '')
                              .split(/\s+/)
                              .filter(Boolean)
                              .map((w) => w[0])
                              .join('')
                              .toUpperCase()
                              .slice(0, 8) || 'TNCOL';
                          setForm((prev) => ({
                            ...prev,
                            collegeCode: prev.collegeCode.trim() || generatedCode,
                          }));
                          setDropdownOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 text-xs font-semibold rounded-lg bg-[#FFF8E7] border border-[#C9363E]/40 text-[#C9363E] hover:bg-[#FCE8E4] transition"
                      >
                        + Use &amp; Save &ldquo;{collegeSearch.trim()}&rdquo;
                      </button>
                    )}
                  </div>
                ) : (
                  filteredColleges.map((college) => (
                    <button
                      key={college.code}
                      type="button"
                      onClick={() => handleSelectCollege(college)}
                      className="w-full text-left px-3.5 py-2 text-sm hover:bg-[#FFF8E7] flex items-center justify-between gap-2 border-b border-[#EADFD2]/50 last:border-b-0"
                    >
                      <span className="text-[#211C1A] font-medium truncate">{college.name}</span>
                      <span className="text-xs font-semibold text-[#C9363E] bg-[#FCE8E4] px-2 py-0.5 rounded-md shrink-0">
                        {college.code}
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#211C1A] mb-1">
                College Register Number
              </label>
              <input
                name="registerNumber"
                value={form.registerNumber}
                onChange={handleChange}
                placeholder="Enter register number"
                className="w-full px-3.5 py-2.5 text-sm border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#211C1A] mb-1">
                Graduation Year
              </label>
              <input
                type="number"
                name="graduationYear"
                value={form.graduationYear}
                onChange={handleChange}
                min={2000}
                max={2100}
                className="w-full px-3.5 py-2.5 text-sm border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#211C1A] mb-1">Degree</label>
              <select
                name="degree"
                value={form.degree}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
                required
              >
                <option value="">Select Degree</option>
                <option value="B.E.">B.E.</option>
                <option value="B.Tech">B.Tech</option>
                <option value="B.Sc">B.Sc</option>
                <option value="B.A">B.A</option>
                <option value="B.Com">B.Com</option>
                <option value="M.E.">M.E.</option>
                <option value="M.Tech">M.Tech</option>
                <option value="M.Sc">M.Sc</option>
                <option value="MBA">MBA</option>
                <option value="MCA">MCA</option>
                <option value="MBBS">MBBS</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#211C1A] mb-1">Branch</label>
              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
                required
              >
                <option value="">Select Branch</option>
                <option value="Computer Science & Engineering">Computer Science &amp; Engineering (CSE)</option>
                <option value="Information Technology">Information Technology (IT)</option>
                <option value="Artificial Intelligence & Data Science">Artificial Intelligence &amp; Data Science (AI&amp;DS)</option>
                <option value="Computer Science & Business Systems">Computer Science &amp; Business Systems (CSBS)</option>
                <option value="Cyber Security">Cyber Security</option>
                <option value="Electronics & Communication Engineering">Electronics &amp; Communication Engineering (ECE)</option>
                <option value="Electrical & Electronics Engineering">Electrical &amp; Electronics Engineering (EEE)</option>
                <option value="Mechanical Engineering">Mechanical Engineering (MECH)</option>
                <option value="Civil Engineering">Civil Engineering (CIVIL)</option>
                <option value="Chemical Engineering">Chemical Engineering</option>
                <option value="Aerospace Engineering">Aerospace Engineering</option>
                <option value="Biomedical Engineering">Biomedical Engineering</option>
                <option value="Biotechnology">Biotechnology</option>
                <option value="Automobile Engineering">Automobile Engineering</option>
                <option value="Mechatronics Engineering">Mechatronics Engineering</option>
                <option value="Arts & Science">Arts &amp; Science</option>
                <option value="Medical / MBBS">Medical / MBBS</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#211C1A] mb-1">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="w-full px-3.5 py-2.5 text-sm border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#211C1A] mb-1">Email ID</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                className="w-full px-3.5 py-2.5 text-sm border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
                required
              />
            </div>
          </div>
                className="w-full px-3.5 py-2.5 text-sm border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#211C1A] mb-1">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Min 8 characters"
                className="w-full px-3.5 py-2.5 text-sm border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#211C1A] mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Repeat password"
                className="w-full px-3.5 py-2.5 text-sm border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 px-4 rounded-lg bg-[#C9363E] text-white text-sm font-semibold hover:bg-[#B83235] disabled:opacity-60 flex items-center justify-center gap-2 transition-colors"
          >
            {submitting && <Spinner size="sm" className="text-white" />}
            {submitting ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-sm text-[#574B46] text-center mt-6">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#C9363E] hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};
