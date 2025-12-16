                {/* Statistics Bar - World Archery Standard */}
                <div className="bg-green-500 text-white rounded-lg p-4 mb-6">
                  <div className="grid grid-cols-5 gap-4 text-center">
                    <div>
                      <p className="text-sm opacity-90">Anak Panah</p>
                      <p className="text-2xl font-bold">{currentArrows.length}/{scoringSession.arrows}</p>
                    </div>
                    <div>
                      <p className="text-sm opacity-90">Total Skor</p>
                      <p className="text-2xl font-bold">{currentArrows.reduce((sum, a) => sum + a.scoreValue, 0)}</p>
                    </div>
                    <div>
                      <p className="text-sm opacity-90">X Count</p>
                      <p className="text-2xl font-bold">{currentArrows.filter(a => a.score === 'X').length}</p>
                    </div>
                    <div>
                      <p className="text-sm opacity-90">Rata-rata</p>
                      <p className="text-2xl font-bold">
                        {currentArrows.length > 0 ? (currentArrows.reduce((sum, a) => sum + a.scoreValue, 0) / currentArrows.length).toFixed(1) : '0.0'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm opacity-90">Jarak</p>
                      <p className="text-2xl font-bold">{scoringSession.distance}</p>
                    </div>
                  </div>
                </div>

                {/* World Archery Standard Target Face */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <svg
                      width="400"
                      height="400"
                      viewBox="0 0 400 400"
                      className="cursor-crosshair drop-shadow-2xl"
                      onClick={handleTargetClick}
                    >
                      {/* Outer border and background */}
                      <circle cx="200" cy="200" r="200" fill="#F3F4F6" stroke="#9CA3AF" strokeWidth="2"/>
                      
                      {/* World Archery 10-Ring Target Face */}
                      {/* Ring 1-2: White */}
                      <circle cx="200" cy="200" r="200" fill="white" stroke="#1F2937" strokeWidth="1"/>
                      <circle cx="200" cy="200" r="190" fill="white" stroke="#1F2937" strokeWidth="1"/>
                      
                      {/* Ring 3-4: Black */}
                      <circle cx="200" cy="200" r="174.4" fill="#1F2937" stroke="#1F2937" strokeWidth="1"/>
                      <circle cx="200" cy="200" r="148.8" fill="#1F2937" stroke="#1F2937" strokeWidth="1"/>
                      
                      {/* Ring 5-6: Blue */}
                      <circle cx="200" cy="200" r="123.2" fill="#3B82F6" stroke="#1F2937" strokeWidth="1"/>
                      <circle cx="200" cy="200" r="97.6" fill="#3B82F6" stroke="#1F2937" strokeWidth="1"/>
                      
                      {/* Ring 7-8: Red */}
                      <circle cx="200" cy="200" r="72" fill="#EF4444" stroke="#1F2937" strokeWidth="1"/>
                      <circle cx="200" cy="200" r="46.4" fill="#EF4444" stroke="#1F2937" strokeWidth="1"/>
                      
                      {/* Ring 9-10: Gold/Yellow */}
                      <circle cx="200" cy="200" r="24.4" fill="#FBBF24" stroke="#1F2937" strokeWidth="1"/>
                      <circle cx="200" cy="200" r="10" fill="#FBBF24" stroke="#1F2937" strokeWidth="1"/>
                      
                      {/* X Ring (Inner 10) - lighter gold */}
                      <circle cx="200" cy="200" r="10" fill="#FEF3C7" stroke="#1F2937" strokeWidth="1.5"/>
                      
                      {/* Crosshair lines for aiming */}
                      <line x1="200" y1="190" x2="200" y2="210" stroke="#78350F" strokeWidth="0.5"/>
                      <line x1="190" y1="200" x2="210" y2="200" stroke="#78350F" strokeWidth="0.5"/>
                      
                      {/* Score ring labels - World Archery Standard */}
                      <text x="200" y="25" textAnchor="middle" fill="#1F2937" fontSize="18" fontWeight="bold">1</text>
                      <text x="200" y="50" textAnchor="middle" fill="#1F2937" fontSize="18" fontWeight="bold">2</text>
                      <text x="200" y="78" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">3</text>
                      <text x="200" y="108" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">4</text>
                      <text x="200" y="138" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">5</text>
                      <text x="200" y="168" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">6</text>
                      <text x="200" y="188" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">7</text>
                      <text x="200" y="208" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">8</text>
                      <text x="200" y="222" textAnchor="middle" fill="#78350F" fontSize="18" fontWeight="bold">9</text>
                      <text x="200" y="238" textAnchor="middle" fill="#78350F" fontSize="18" fontWeight="bold">10</text>
                      <text x="200" y="205" textAnchor="middle" fill="#78350F" fontSize="16" fontWeight="bold">X</text>

                      {/* Arrows - marked on target */}
                      {currentArrows.map((arrow, index) => (
                        <g key={index}>
                          <circle cx={arrow.x} cy={arrow.y} r="6" fill="#DC2626" stroke="white" strokeWidth="2" />
                          <text x={arrow.x} y={arrow.y + 4} textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
                            {arrow.score}
                          </text>
                        </g>
                      ))}
                    </svg>
                    
                    {/* Legend */}
                    <div className="mt-4 text-center text-sm text-gray-600">
                      <p className="font-semibold mb-2">World Archery Standard Target</p>
                      <div className="flex justify-center space-x-4">
                        <span className="flex items-center space-x-1">
                          <div className="w-4 h-4 bg-white border border-gray-400 rounded"></div>
                          <span>1-2</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <div className="w-4 h-4 bg-gray-800 rounded"></div>
                          <span>3-4</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <div className="w-4 h-4 bg-blue-500 rounded"></div>
                          <span>5-6</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <div className="w-4 h-4 bg-red-500 rounded"></div>
                          <span>7-8</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                          <span>9-10-X</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                  <div className="grid grid-cols-5 gap-4 text-center">
                    <div>
                      <p className="text-sm opacity-90">Anak Panah</p>
                      <p className="text-2xl font-bold">{currentArrows.length}/{scoringSession.arrows}</p>
                    </div>
                    <div>
                      <p className="text-sm opacity-90">Total Skor</p>
                      <p className="text-2xl font-bold">{currentArrows.reduce((sum, a) => sum + a.scoreValue, 0)}</p>
                    </div>
                    <div>
                      <p className="text-sm opacity-90">X Count</p>
                      <p className="text-2xl font-bold">{currentArrows.filter(a => a.score === 'X').length}</p>
                    </div>
                    <div>
                      <p className="text-sm opacity-90">Rata-rata</p>
                      <p className="text-2xl font-bold">
                        {currentArrows.length > 0 ? (currentArrows.reduce((sum, a) => sum + a.scoreValue, 0) / currentArrows.length).toFixed(1) : '0.0'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm opacity-90">Jarak</p>
                      <p className="text-2xl font-bold">{scoringSession.distance}</p>
                    </div>
                  </div>
                </div>

                {/* World Archery Standard Target Face */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <svg
                      width="400"
                      height="400"
                      viewBox="0 0 400 400"
                      className="cursor-crosshair drop-shadow-2xl"
                      onClick={handleTargetClick}
                    >
                      {/* Outer border and background */}
                      <circle cx="200" cy="200" r="200" fill="#F3F4F6" stroke="#9CA3AF" strokeWidth="2"/>
                      
                      {/* World Archery 10-Ring Target Face */}
                      {/* Ring 1-2: White */}
                      <circle cx="200" cy="200" r="200" fill="white" stroke="#1F2937" strokeWidth="1"/>
                      <circle cx="200" cy="200" r="190" fill="white" stroke="#1F2937" strokeWidth="1"/>
                      
                      {/* Ring 3-4: Black */}
                      <circle cx="200" cy="200" r="174.4" fill="#1F2937" stroke="#1F2937" strokeWidth="1"/>
                      <circle cx="200" cy="200" r="148.8" fill="#1F2937" stroke="#1F2937" strokeWidth="1"/>
                      
                      {/* Ring 5-6: Blue */}
                      <circle cx="200" cy="200" r="123.2" fill="#3B82F6" stroke="#1F2937" strokeWidth="1"/>
                      <circle cx="200" cy="200" r="97.6" fill="#3B82F6" stroke="#1F2937" strokeWidth="1"/>
                      
                      {/* Ring 7-8: Red */}
                      <circle cx="200" cy="200" r="72" fill="#EF4444" stroke="#1F2937" strokeWidth="1"/>
                      <circle cx="200" cy="200" r="46.4" fill="#EF4444" stroke="#1F2937" strokeWidth="1"/>
                      
                      {/* Ring 9-10: Gold/Yellow */}
                      <circle cx="200" cy="200" r="24.4" fill="#FBBF24" stroke="#1F2937" strokeWidth="1"/>
                      <circle cx="200" cy="200" r="10" fill="#FBBF24" stroke="#1F2937" strokeWidth="1"/>
                      
                      {/* X Ring (Inner 10) - lighter gold */}
                      <circle cx="200" cy="200" r="10" fill="#FEF3C7" stroke="#1F2937" strokeWidth="1.5"/>
                      
                      {/* Crosshair lines for aiming */}
                      <line x1="200" y1="190" x2="200" y2="210" stroke="#78350F" strokeWidth="0.5"/>
                      <line x1="190" y1="200" x2="210" y2="200" stroke="#78350F" strokeWidth="0.5"/>
                      
                      {/* Score ring labels - World Archery Standard */}
                      <text x="200" y="25" textAnchor="middle" fill="#1F2937" fontSize="18" fontWeight="bold">1</text>
                      <text x="200" y="50" textAnchor="middle" fill="#1F2937" fontSize="18" fontWeight="bold">2</text>
                      <text x="200" y="78" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">3</text>
                      <text x="200" y="108" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">4</text>
                      <text x="200" y="138" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">5</text>
                      <text x="200" y="168" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">6</text>
                      <text x="200" y="188" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">7</text>
                      <text x="200" y="208" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">8</text>
                      <text x="200" y="222" textAnchor="middle" fill="#78350F" fontSize="18" fontWeight="bold">9</text>
                      <text x="200" y="238" textAnchor="middle" fill="#78350F" fontSize="18" fontWeight="bold">10</text>
                      <text x="200" y="205" textAnchor="middle" fill="#78350F" fontSize="16" fontWeight="bold">X</text>

                      {/* Arrows - marked on target */}
                      {currentArrows.map((arrow, index) => (
                        <g key={index}>
                          <circle cx={arrow.x} cy={arrow.y} r="6" fill="#DC2626" stroke="white" strokeWidth="2" />
                          <text x={arrow.x} y={arrow.y + 4} textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
                            {arrow.score}
                          </text>
                        </g>
                      ))}
                    </svg>
                    
                    {/* Legend */}
                    <div className="mt-4 text-center text-sm text-gray-600">
                      <p className="font-semibold mb-2">World Archery Standard Target</p>
                      <div className="flex justify-center space-x-4">
                        <span className="flex items-center space-x-1">
                          <div className="w-4 h-4 bg-white border border-gray-400 rounded"></div>
                          <span>1-2</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <div className="w-4 h-4 bg-gray-800 rounded"></div>
                          <span>3-4</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <div className="w-4 h-4 bg-blue-500 rounded"></div>
                          <span>5-6</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <div className="w-4 h-4 bg-red-500 rounded"></div>
                          <span>7-8</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                          <span>9-10-X</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>blue-500 p-4 rounded">
                  <h4 className="font-semibold text-blue-800 mb-2">🎯 World Archery Standard Scoring:</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Ketuk/klik pada target untuk menandai posisi anak panah</li>
                    <li>• Sistem scoring 10-ring sesuai standar World Archery</li>
                    <li>• X ring (pusat) = 10 poin + X count untuk tiebreaker</li>
                    <li>• Warna: Putih (1-2), Hitam (3-4), Biru (5-6), Merah (7-8), Kuning (9-10-X)</li>
                    <li>• Skor akan tersimpan otomatis setelah semua anak panah selesai</li>
                  </ul>
                </div>import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Target, User, Users, TrendingUp, Award, Camera, Settings, LogOut, Eye, EyeOff, Trash2, Key, FileText, Calendar, Plus, Archive, RefreshCw, Download, Edit, UserPlus, Filter } from 'lucide-react';

const SightArcheryApp = () => {
  const [userType, setUserType] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showRegister, setShowRegister] = useState(false);
  const [registerType, setRegisterType] = useState('athlete');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [selectedAthlete, setSelectedAthlete] = useState(null);
  const [showAddScore, setShowAddScore] = useState(false);
  const [newScore, setNewScore] = useState({ date: '', distance: '30m', score: '', arrows: 36, type: 'latihan' });
  const [selectedLevel, setSelectedLevel] = useState('Semua Level');
  const [showAthleteManagement, setShowAthleteManagement] = useState(false);
  const [showArchive, setShowArchive] = useState(false);
  const [showAddEvaluation, setShowAddEvaluation] = useState(false);
  const [newEvaluation, setNewEvaluation] = useState({ date: '', note: '' });
  const [showAddSchedule, setShowAddSchedule] = useState(false);
  const [newSchedule, setNewSchedule] = useState({ date: '', time: '', activity: '', location: '' });
  const [showTeamManagement, setShowTeamManagement] = useState(false);
  const [showAddCoach, setShowAddCoach] = useState(false);
  const [newCoachUsername, setNewCoachUsername] = useState('');
  const [distanceFilter, setDistanceFilter] = useState('Semua Jarak');
  const [showScoringTarget, setShowScoringTarget] = useState(false);
  const [currentArrows, setCurrentArrows] = useState([]);
  const [scoringSession, setScoringSession] = useState({
    date: new Date().toISOString().split('T')[0],
    distance: '30m',
    arrows: 36,
    scores: [],
    ends: []
  });
  const [showEquipment, setShowEquipment] = useState(false);
  const [showSightMarks, setShowSightMarks] = useState(false);
  const [showWeather, setShowWeather] = useState(false);
  const [currentEnd, setCurrentEnd] = useState([]);
  const [showManualInput, setShowManualInput] = useState(false);
  const [manualScore, setManualScore] = useState('');
  const [equipment, setEquipment] = useState({
    bow: '',
    arrows: '',
    stabilizer: '',
    sight: '',
    rest: '',
    clicker: '',
    plunger: ''
  });
  const [sightMarks, setSightMarks] = useState({
    '10m': '', '15m': '', '18m': '', '20m': '', '25m': '', '30m': '', 
    '40m': '', '50m': '', '60m': '', '70m': '', '90m': ''
  });
  const [weatherData, setWeatherData] = useState({
    temperature: '',
    wind: '',
    windDirection: '',
    conditions: 'Cerah'
  });
  const [sessionNotes, setSessionNotes] = useState('');
  const [showScorecard, setShowScorecard] = useState(false);

  // Login credentials
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  
  // Register form
  const [registerData, setRegisterData] = useState({
    name: '',
    username: '',
    password: '',
    club: '',
    division: 'Recurve',
    level: 'SD 1-3 Pemula',
    weight: '',
    height: '',
    lbs: ''
  });

  // Team and coaches data
  const [teams, setTeams] = useState([
    {
      id: 1,
      name: 'Jakarta Archery Club',
      coaches: [1],
      schedules: [
        { id: 1, date: '2024-12-15', time: '15:00', activity: 'Latihan Rutin', location: 'Lapangan Utama' },
        { id: 2, date: '2024-12-18', time: '16:00', activity: 'Latihan Teknik', location: 'Indoor Range' }
      ]
    }
  ]);

  // Athletes data with evaluations
  const [athletes, setAthletes] = useState([
    {
      id: 1,
      name: 'Budi Santoso',
      username: 'budi123',
      password: 'atlet123',
      club: 'Jakarta Archery Club',
      teamId: 1,
      division: 'Recurve',
      level: 'SMA Prestasi',
      photo: null,
      weight: 65,
      height: 170,
      lbs: 32,
      scores: [
        { date: '2024-01-15', distance: '30m', score: 285, arrows: 36, type: 'latihan', xCount: 8 },
        { date: '2024-01-20', distance: '30m', score: 295, arrows: 36, type: 'latihan', xCount: 10 },
        { date: '2024-01-25', distance: '50m', score: 310, arrows: 36, type: 'latihan', xCount: 12 },
        { date: '2024-02-01', distance: '50m', score: 320, arrows: 36, type: 'kompetisi', xCount: 14 },
        { date: '2024-02-10', distance: '70m', score: 315, arrows: 36, type: 'latihan', xCount: 11 },
        { date: '2024-02-15', distance: '70m', score: 325, arrows: 36, type: 'latihan', xCount: 13 },
        { date: '2024-03-01', distance: '70m', score: 330, arrows: 36, type: 'kompetisi', xCount: 15 },
        { date: '2024-03-10', distance: '70m', score: 328, arrows: 36, type: 'latihan', xCount: 14 }
      ],
      evaluations: [
        { id: 1, date: '2024-01-30', coachName: 'Coach Ahmad', note: 'Perkembangan sangat baik, teknik memanah sudah stabil. Perlu fokus pada konsistensi release.' },
        { id: 2, date: '2024-02-28', coachName: 'Coach Ahmad', note: 'Mental saat kompetisi meningkat, skor stabil di jarak 70 meter. Lanjutkan latihan anchor point.' }
      ],
      potential: 'Tinggi',
      ranking: 1,
      isArchived: false
    },
    {
      id: 2,
      name: 'Siti Aminah',
      username: 'siti456',
      password: 'atlet456',
      club: 'Bandung Archery Team',
      teamId: null,
      division: 'Compound',
      level: 'SMA Pemula',
      photo: null,
      weight: 52,
      height: 160,
      lbs: 26,
      scores: [
        { date: '2024-01-15', distance: '20m', score: 270, arrows: 36, type: 'latihan', xCount: 6 },
        { date: '2024-01-22', distance: '20m', score: 280, arrows: 36, type: 'latihan', xCount: 8 },
        { date: '2024-02-01', distance: '30m', score: 275, arrows: 36, type: 'latihan', xCount: 7 },
        { date: '2024-02-08', distance: '30m', score: 290, arrows: 36, type: 'latihan', xCount: 9 },
        { date: '2024-03-01', distance: '30m', score: 295, arrows: 36, type: 'latihan', xCount: 10 }
      ],
      evaluations: [],
      potential: 'Sedang',
      ranking: 2,
      isArchived: false
    }
  ]);

  const [archivedAthletes, setArchivedAthletes] = useState([]);

  const [allCoaches, setAllCoaches] = useState([
    {
      id: 1,
      name: 'Coach Ahmad',
      username: 'coach_ahmad',
      password: 'coach123',
      club: 'Jakarta Archery Club',
      teamId: 1
    }
  ]);

  const distances = ['3m', '5m', '7m', '10m', '15m', '20m', '30m', '40m', '50m', '60m', '70m'];
  const levels = [
    'SD 1-3 Pemula', 
    'SD 1-3 Prestasi', 
    'SD 4-6 Pemula', 
    'SD 4-6 Prestasi', 
    'SMP Pemula', 
    'SMP Prestasi', 
    'SMA Pemula', 
    'SMA Prestasi', 
    'UMUM'
  ];
  const divisions = ['Recurve', 'Compound', 'Barebow', 'Bow', 'Busur Standar'];

  const handleLogin = () => {
    if (!loginData.username || !loginData.password) {
      alert('Username dan password harus diisi!');
      return;
    }
    
    const coach = allCoaches.find(c => c.username === loginData.username && c.password === loginData.password);
    if (coach) {
      setCurrentUser(coach);
      setUserType('coach');
      setIsLoggedIn(true);
      setActiveTab('dashboard');
      setLoginData({ username: '', password: '' });
      return;
    }
    
    const athlete = athletes.find(a => a.username === loginData.username && a.password === loginData.password);
    if (athlete) {
      setCurrentUser(athlete);
      setUserType('athlete');
      setIsLoggedIn(true);
      setActiveTab('dashboard');
      setLoginData({ username: '', password: '' });
      return;
    }
    
    alert('Username atau password salah!');
  };

  const handleRegister = () => {
    if (!registerData.name || !registerData.username || !registerData.password || !registerData.club) {
      alert('Semua field wajib diisi!');
      return;
    }

    if (registerData.password.length < 6) {
      alert('Password minimal 6 karakter!');
      return;
    }

    const usernameExists = [...allCoaches, ...athletes].some(u => u.username === registerData.username);
    if (usernameExists) {
      alert('Username sudah digunakan! Pilih username lain.');
      return;
    }

    if (registerType === 'coach') {
      const newCoach = {
        id: allCoaches.length + 1,
        name: registerData.name,
        username: registerData.username,
        password: registerData.password,
        club: registerData.club,
        teamId: null
      };
      setAllCoaches([...allCoaches, newCoach]);
      alert('Akun Coach berhasil dibuat! Silakan login.');
    } else {
      if (!registerData.weight || !registerData.height || !registerData.lbs) {
        alert('Data berat badan, tinggi badan, dan LBS harus diisi!');
        return;
      }

      const newAthlete = {
        id: athletes.length + archivedAthletes.length + 1,
        name: registerData.name,
        username: registerData.username,
        password: registerData.password,
        club: registerData.club,
        teamId: null,
        division: registerData.division,
        level: registerData.level,
        photo: null,
        weight: parseInt(registerData.weight),
        height: parseInt(registerData.height),
        lbs: parseInt(registerData.lbs),
        scores: [],
        evaluations: [],
        potential: 'Sedang',
        ranking: 0,
        isArchived: false
      };
      setAthletes([...athletes, newAthlete]);
      alert('Akun Atlet berhasil dibuat! Silakan login.');
    }
    
    setShowRegister(false);
    setRegisterData({
      name: '',
      username: '',
      password: '',
      club: '',
      division: 'Recurve',
      level: 'SD 1-3 Pemula',
      weight: '',
      height: '',
      lbs: ''
    });
  };

  const handleChangePassword = () => {
    if (!newPassword || !confirmPassword) {
      alert('Semua field password harus diisi!');
      return;
    }
    if (newPassword !== confirmPassword) {
      alert('Password baru dan konfirmasi password tidak cocok!');
      return;
    }
    if (newPassword.length < 6) {
      alert('Password minimal 6 karakter!');
      return;
    }
    
    if (userType === 'coach') {
      const updatedCoaches = allCoaches.map(c => 
        c.id === currentUser.id ? { ...c, password: newPassword } : c
      );
      setAllCoaches(updatedCoaches);
      setCurrentUser({ ...currentUser, password: newPassword });
    } else {
      const updatedAthletes = athletes.map(a => 
        a.id === currentUser.id ? { ...a, password: newPassword } : a
      );
      setAthletes(updatedAthletes);
      setCurrentUser({ ...currentUser, password: newPassword });
    }
    
    alert('Password berhasil diubah!');
    setShowChangePassword(false);
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setUserType(null);
    setLoginData({ username: '', password: '' });
    setActiveTab('dashboard');
    setSelectedAthlete(null);
  };

  const updateAthleteData = (athleteId, field, value) => {
    setAthletes(athletes.map(a => 
      a.id === athleteId ? { ...a, [field]: value } : a
    ));
    if (selectedAthlete && selectedAthlete.id === athleteId) {
      setSelectedAthlete({ ...selectedAthlete, [field]: value });
    }
  };

  const addScore = () => {
    if (!newScore.date || !newScore.score) {
      alert('Tanggal dan skor harus diisi!');
      return;
    }

    const scoreData = {
      date: newScore.date,
      distance: newScore.distance,
      score: parseInt(newScore.score),
      arrows: parseInt(newScore.arrows),
      type: newScore.type
    };

    const updatedAthletes = athletes.map(a => 
      a.id === selectedAthlete.id ? { ...a, scores: [...a.scores, scoreData].sort((x, y) => new Date(x.date) - new Date(y.date)) } : a
    );
    setAthletes(updatedAthletes);
    setSelectedAthlete({ ...selectedAthlete, scores: [...selectedAthlete.scores, scoreData].sort((x, y) => new Date(x.date) - new Date(y.date)) });
    
    setShowAddScore(false);
    setNewScore({ date: '', distance: '30m', score: '', arrows: 36, type: 'latihan' });
    alert('Skor berhasil ditambahkan!');
  };

  const archiveAthlete = (athleteId) => {
    if (window.confirm('Atlet ini akan dipindahkan ke Arsip. Data tetap aman dan dapat dilihat kapan saja. Lanjutkan?')) {
      const athlete = athletes.find(a => a.id === athleteId);
      setArchivedAthletes([...archivedAthletes, { ...athlete, isArchived: true }]);
      setAthletes(athletes.filter(a => a.id !== athleteId));
      setSelectedAthlete(null);
      alert('Atlet berhasil diarsipkan!');
    }
  };

  const restoreAthlete = (athleteId) => {
    if (window.confirm('Pulihkan atlet ini ke daftar aktif?')) {
      const athlete = archivedAthletes.find(a => a.id === athleteId);
      setAthletes([...athletes, { ...athlete, isArchived: false }]);
      setArchivedAthletes(archivedAthletes.filter(a => a.id !== athleteId));
      alert('Atlet berhasil dipulihkan!');
    }
  };

  const deleteAthletePermanent = (athleteId) => {
    if (window.confirm('PERINGATAN: Data akan terhapus selamanya dan tidak dapat dipulihkan. Lanjutkan?')) {
      setArchivedAthletes(archivedAthletes.filter(a => a.id !== athleteId));
      alert('Data atlet berhasil dihapus permanen!');
    }
  };

  const resetAthletePassword = (athleteId) => {
    const newPass = 'reset123';
    const updatedAthletes = athletes.map(a => 
      a.id === athleteId ? { ...a, password: newPass } : a
    );
    setAthletes(updatedAthletes);
    alert(`Password atlet berhasil direset menjadi: ${newPass}\nSilakan beritahu atlet untuk mengubah password!`);
  };

  const addEvaluation = () => {
    if (!newEvaluation.date || !newEvaluation.note) {
      alert('Tanggal dan catatan evaluasi harus diisi!');
      return;
    }

    const evaluation = {
      id: selectedAthlete.evaluations.length + 1,
      date: newEvaluation.date,
      coachName: currentUser.name,
      note: newEvaluation.note
    };

    const updatedAthletes = athletes.map(a => 
      a.id === selectedAthlete.id ? { ...a, evaluations: [...a.evaluations, evaluation] } : a
    );
    setAthletes(updatedAthletes);
    setSelectedAthlete({ ...selectedAthlete, evaluations: [...selectedAthlete.evaluations, evaluation] });
    
    setShowAddEvaluation(false);
    setNewEvaluation({ date: '', note: '' });
    alert('Evaluasi berhasil ditambahkan!');
  };

  const addSchedule = () => {
    if (!newSchedule.date || !newSchedule.time || !newSchedule.activity) {
      alert('Tanggal, waktu, dan aktivitas harus diisi!');
      return;
    }

    const team = teams.find(t => t.id === currentUser.teamId);
    if (!team) {
      alert('Anda belum tergabung dalam tim!');
      return;
    }

    const schedule = {
      id: team.schedules.length + 1,
      date: newSchedule.date,
      time: newSchedule.time,
      activity: newSchedule.activity,
      location: newSchedule.location
    };

    const updatedTeams = teams.map(t => 
      t.id === currentUser.teamId ? { ...t, schedules: [...t.schedules, schedule] } : t
    );
    setTeams(updatedTeams);
    
    setShowAddSchedule(false);
    setNewSchedule({ date: '', time: '', activity: '', location: '' });
    alert('Jadwal latihan berhasil ditambahkan!');
  };

  const addCoachToTeam = () => {
    const coach = allCoaches.find(c => c.username === newCoachUsername);
    if (!coach) {
      alert('Coach tidak ditemukan!');
      return;
    }

    if (coach.teamId) {
      alert('Coach sudah tergabung dalam tim lain!');
      return;
    }

    const team = teams.find(t => t.id === currentUser.teamId);
    if (!team) {
      alert('Anda belum tergabung dalam tim!');
      return;
    }

    const updatedCoaches = allCoaches.map(c => 
      c.id === coach.id ? { ...c, teamId: currentUser.teamId } : c
    );
    setAllCoaches(updatedCoaches);

    const updatedTeams = teams.map(t => 
      t.id === currentUser.teamId ? { ...t, coaches: [...t.coaches, coach.id] } : t
    );
    setTeams(updatedTeams);

    setNewCoachUsername('');
    setShowAddCoach(false);
    alert(`${coach.name} berhasil ditambahkan ke tim!`);
  };

  const handlePhotoUpload = (athleteId, event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateAthleteData(athleteId, 'photo', reader.result);
        if (userType === 'athlete' && athleteId === currentUser.id) {
          setCurrentUser({ ...currentUser, photo: reader.result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const calculateScore = (x, y, targetSize) => {
    const centerX = targetSize / 2;
    const centerY = targetSize / 2;
    const distance = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
    const radius = targetSize / 2;
    
    // World Archery Standard - 10 ring scoring system
    // Diameter ratios based on 122cm standard target face
    const ring10 = radius * 0.05;  // X ring (inner 10) - 6.1cm diameter
    const ring9 = radius * 0.122;  // Ring 10 - 12.2cm diameter
    const ring8 = radius * 0.232;  // Ring 9 - entering gold zone
    const ring7 = radius * 0.36;   // Ring 8 - red zone
    const ring6 = radius * 0.488;  // Ring 7 - red zone
    const ring5 = radius * 0.616;  // Ring 6 - blue zone
    const ring4 = radius * 0.744;  // Ring 5 - blue zone
    const ring3 = radius * 0.872;  // Ring 4 - black zone
    const ring2 = radius * 0.95;   // Ring 3 - black zone
    const ring1 = radius;          // Ring 2 - white zone
    
    if (distance <= ring10) return 'X'; // X ring (counts as 10 for scoring)
    if (distance <= ring9) return 10;
    if (distance <= ring8) return 9;
    if (distance <= ring7) return 8;
    if (distance <= ring6) return 7;
    if (distance <= ring5) return 6;
    if (distance <= ring4) return 5;
    if (distance <= ring3) return 4;
    if (distance <= ring2) return 3;
    if (distance <= ring1) return 2;
    return 'M'; // Miss
  };

  const handleTargetClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const score = calculateScore(x, y, rect.width);
    
    const scoreValue = score === 'X' ? 10 : score === 'M' ? 0 : score;
    const arrow = { x, y, score, scoreValue };
    const newArrows = [...currentArrows, arrow];
    const newCurrentEnd = [...currentEnd, { score, scoreValue }];
    
    setCurrentArrows(newArrows);
    setCurrentEnd(newCurrentEnd);
    setScoringSession({
      ...scoringSession,
      scores: [...scoringSession.scores, scoreValue]
    });

    // Check if end is complete (6 arrows)
    if (newCurrentEnd.length === 6) {
      const endScore = newCurrentEnd.reduce((sum, a) => sum + a.scoreValue, 0);
      const newEnds = [...scoringSession.ends, { arrows: newCurrentEnd, total: endScore }];
      setScoringSession({
        ...scoringSession,
        ends: newEnds,
        scores: [...scoringSession.scores, scoreValue]
      });
      setCurrentEnd([]);
    }

    // Check if session is complete
    if (newArrows.length >= scoringSession.arrows) {
      setTimeout(() => {
        const totalScore = newArrows.reduce((sum, a) => sum + a.scoreValue, 0);
        const xCount = newArrows.filter(a => a.score === 'X').length;
        if (window.confirm(`Sesi selesai!\nTotal Skor: ${totalScore}\nX Count: ${xCount}\n\nSimpan skor ini?`)) {
          saveScoringSession(totalScore);
        }
      }, 500);
    }
  };

  const handleManualInput = () => {
    if (!manualScore) {
      alert('Masukkan skor terlebih dahulu!');
      return;
    }

    const score = manualScore.toUpperCase();
    const scoreValue = score === 'X' ? 10 : score === 'M' ? 0 : parseInt(score);
    
    if (scoreValue < 0 || scoreValue > 10) {
      alert('Skor harus antara 0-10, M, atau X!');
      return;
    }

    const arrow = { x: 200, y: 200, score, scoreValue };
    const newArrows = [...currentArrows, arrow];
    const newCurrentEnd = [...currentEnd, { score, scoreValue }];
    
    setCurrentArrows(newArrows);
    setCurrentEnd(newCurrentEnd);
    setScoringSession({
      ...scoringSession,
      scores: [...scoringSession.scores, scoreValue]
    });
    setManualScore('');

    // Check if end is complete
    if (newCurrentEnd.length === 6) {
      const endScore = newCurrentEnd.reduce((sum, a) => sum + a.scoreValue, 0);
      const newEnds = [...scoringSession.ends, { arrows: newCurrentEnd, total: endScore }];
      setScoringSession({
        ...scoringSession,
        ends: newEnds,
        scores: [...scoringSession.scores, scoreValue]
      });
      setCurrentEnd([]);
    }

    // Check if session is complete
    if (newArrows.length >= scoringSession.arrows) {
      setTimeout(() => {
        const totalScore = newArrows.reduce((sum, a) => sum + a.scoreValue, 0);
        const xCount = newArrows.filter(a => a.score === 'X').length;
        if (window.confirm(`Sesi selesai!\nTotal Skor: ${totalScore}\nX Count: ${xCount}\n\nSimpan skor ini?`)) {
          saveScoringSession(totalScore);
        }
      }, 500);
    }
  };

  const saveScoringSession = (totalScore) => {
    const xCount = currentArrows.filter(a => a.score === 'X').length;
    const ten10Count = currentArrows.filter(a => a.score === 10 || a.score === 'X').length;
    const scoreData = {
      date: scoringSession.date,
      distance: scoringSession.distance,
      score: totalScore,
      arrows: scoringSession.arrows,
      type: 'latihan',
      xCount: xCount,
      ten10Count: ten10Count,
      ends: scoringSession.ends,
      equipment: equipment,
      weather: weatherData,
      notes: sessionNotes,
      sightMark: sightMarks[scoringSession.distance] || ''
    };

    const updatedAthletes = athletes.map(a => 
      a.id === currentUser.id ? { ...a, scores: [...a.scores, scoreData].sort((x, y) => new Date(x.date) - new Date(y.date)) } : a
    );
    setAthletes(updatedAthletes);
    setCurrentUser({ ...currentUser, scores: [...currentUser.scores, scoreData].sort((x, y) => new Date(x.date) - new Date(y.date)) });
    
    setShowScoringTarget(false);
    setShowManualInput(false);
    setCurrentArrows([]);
    setCurrentEnd([]);
    setSessionNotes('');
    setScoringSession({
      date: new Date().toISOString().split('T')[0],
      distance: '30m',
      arrows: 36,
      scores: [],
      ends: []
    });
    alert(`Skor berhasil disimpan!\nTotal: ${totalScore}\nX Count: ${xCount}\n10+X Count: ${ten10Count}`);
  };

  const exportData = () => {
    const data = {
      athletes: athletes,
      archivedAthletes: archivedAthletes,
      teams: teams,
      exportDate: new Date().toISOString()
    };
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sight_archery_data_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    alert('Data berhasil diekspor!');
  };

  const getFilteredScores = (scores) => {
    if (distanceFilter === 'Semua Jarak') return scores;
    return scores.filter(s => s.distance === distanceFilter);
  };

  const getMonthlyScores = (scores) => {
    const filteredScores = getFilteredScores(scores);
    const monthlyData = {};
    filteredScores.forEach(score => {
      const month = score.date.substring(0, 7);
      if (!monthlyData[month]) {
        monthlyData[month] = { total: 0, count: 0 };
      }
      monthlyData[month].total += score.score;
      monthlyData[month].count += 1;
    });
    
    return Object.keys(monthlyData).map(month => ({
      month,
      average: Math.round(monthlyData[month].total / monthlyData[month].count),
      count: monthlyData[month].count
    }));
  };

  const getYearlyScores = (scores) => {
    const filteredScores = getFilteredScores(scores);
    const yearlyData = {};
    filteredScores.forEach(score => {
      const year = score.date.substring(0, 4);
      if (!yearlyData[year]) {
        yearlyData[year] = { total: 0, count: 0 };
      }
      yearlyData[year].total += score.score;
      yearlyData[year].count += 1;
    });
    
    return Object.keys(yearlyData).map(year => ({
      year,
      average: Math.round(yearlyData[year].total / yearlyData[year].count),
      count: yearlyData[year].count
    }));
  };

  const getAthletesByLevel = (level) => {
    if (level === 'Semua Level') return athletes;
    return athletes.filter(a => a.level === level);
  };

  const getRankingsByLevel = () => {
    const levelGroups = {};
    athletes.forEach(athlete => {
      if (!levelGroups[athlete.level]) {
        levelGroups[athlete.level] = [];
      }
      levelGroups[athlete.level].push(athlete);
    });

    Object.keys(levelGroups).forEach(level => {
      levelGroups[level].sort((a, b) => {
        const aScore = a.scores.length > 0 ? a.scores[a.scores.length - 1].score : 0;
        const bScore = b.scores.length > 0 ? b.scores[b.scores.length - 1].score : 0;
        return bScore - aScore;
      });
    });

    return levelGroups;
  };

  const getTeamCoaches = () => {
    if (!currentUser || !currentUser.teamId) return [];
    const team = teams.find(t => t.id === currentUser.teamId);
    if (!team) return [];
    return allCoaches.filter(c => team.coaches.includes(c.id));
  };

  const getTeamSchedules = () => {
    if (userType === 'coach' && currentUser.teamId) {
      const team = teams.find(t => t.id === currentUser.teamId);
      return team ? team.schedules : [];
    }
    if (userType === 'athlete' && currentUser.teamId) {
      const team = teams.find(t => t.id === currentUser.teamId);
      return team ? team.schedules : [];
    }
    return [];
  };

  // Login Screen
  if (!isLoggedIn) {
    if (showRegister) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="text-center mb-6">
              <div className="bg-blue-600 w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Target className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">DAFTAR AKUN BARU</h1>
              <p className="text-gray-600">SIGHT ARCHERY TEAM</p>
            </div>
            
            <div className="mb-6">
              <div className="flex space-x-4 mb-6">
                <button
                  onClick={() => setRegisterType('athlete')}
                  className={`flex-1 py-3 rounded-lg font-semibold ${registerType === 'athlete' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                >
                  Daftar sebagai Atlet
                </button>
                <button
                  onClick={() => setRegisterType('coach')}
                  className={`flex-1 py-3 rounded-lg font-semibold ${registerType === 'coach' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                >
                  Daftar sebagai Coach
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap *</label>
                  <input
                    type="text"
                    value={registerData.name}
                    onChange={(e) => setRegisterData({...registerData, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Masukkan nama lengkap"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Username *</label>
                  <input
                    type="text"
                    value={registerData.username}
                    onChange={(e) => setRegisterData({...registerData, username: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Pilih username (unik)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Password *</label>
                  <input
                    type="password"
                    value={registerData.password}
                    onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Buat password (min 6 karakter)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nama Klub *</label>
                  <input
                    type="text"
                    value={registerData.club}
                    onChange={(e) => setRegisterData({...registerData, club: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Nama klub panahan"
                  />
                </div>

                {registerType === 'athlete' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Divisi *</label>
                      <select
                        value={registerData.division}
                        onChange={(e) => setRegisterData({...registerData, division: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        {divisions.map(div => (
                          <option key={div} value={div}>{div}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Level *</label>
                      <select
                        value={registerData.level}
                        onChange={(e) => setRegisterData({...registerData, level: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        {levels.map(level => (
                          <option key={level} value={level}>{level}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">BB (kg) *</label>
                        <input
                          type="number"
                          value={registerData.weight}
                          onChange={(e) => setRegisterData({...registerData, weight: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          placeholder="50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">TB (cm) *</label>
                        <input
                          type="number"
                          value={registerData.height}
                          onChange={(e) => setRegisterData({...registerData, height: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          placeholder="160"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">LBS *</label>
                        <input
                          type="number"
                          value={registerData.lbs}
                          onChange={(e) => setRegisterData({...registerData, lbs: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          placeholder="28"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="flex space-x-4 mt-6">
                <button
                  onClick={() => {
                    setShowRegister(false);
                    setRegisterData({
                      name: '',
                      username: '',
                      password: '',
                      club: '',
                      division: 'Recurve',
                      level: 'SD 1-3 Pemula',
                      weight: '',
                      height: '',
                      lbs: ''
                    });
                  }}
                  className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400"
                >
                  Batal
                </button>
                <button
                  onClick={handleRegister}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
                >
                  Daftar Sekarang
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="bg-blue-600 w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Target className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">SIGHT ARCHERY TEAM</h1>
            <p className="text-gray-600">Sistem Manajemen Panahan Indonesia</p>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
              <input
                type="text"
                value={loginData.username}
                onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Masukkan username"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={loginData.password}
                  onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-12"
                  placeholder="Masukkan password"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
            
            <button
              onClick={handleLogin}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 shadow-lg"
            >
              Masuk
            </button>

            <button
              onClick={() => setShowRegister(true)}
              className="w-full bg-white border-2 border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50 transition duration-200"
            >
              Daftar Akun Baru
            </button>
          </div>
          
          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Demo Akun:</p>
            <p>Coach: coach_ahmad / coach123</p>
            <p>Atlet: budi123 / atlet123</p>
          </div>
        </div>
      </div>
    );
  }

  // Coach Dashboard
  if (userType === 'coach') {
    const teamCoaches = getTeamCoaches();
    const teamSchedules = getTeamSchedules();

    return (
      <div className="min-h-screen bg-gray-100">
        {/* Header */}
        <div className="bg-blue-600 text-white shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <Target className="w-8 h-8" />
                <div>
                  <h1 className="text-2xl font-bold">SIGHT ARCHERY TEAM</h1>
                  <p className="text-sm text-blue-100">Dashboard Coach</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="font-semibold">{currentUser.name}</p>
                  <p className="text-sm text-blue-100">{currentUser.club}</p>
                </div>
                <button onClick={handleLogout} className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-lg flex items-center space-x-2">
                  <LogOut size={18} />
                  <span>Keluar</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="bg-white shadow">
          <div className="container mx-auto px-4">
            <div className="flex space-x-1 overflow-x-auto">
              {['dashboard', 'athletes', 'rankings', 'team', 'schedule', 'archive', 'settings'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 font-medium whitespace-nowrap ${activeTab === tab ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
                >
                  {tab === 'dashboard' && 'Dashboard'}
                  {tab === 'athletes' && 'Data Atlet'}
                  {tab === 'rankings' && 'Peringkat'}
                  {tab === 'team' && 'Tim & Coach'}
                  {tab === 'schedule' && 'Jadwal'}
                  {tab === 'archive' && 'Arsip'}
                  {tab === 'settings' && 'Pengaturan'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Total Atlet Aktif</p>
                      <p className="text-3xl font-bold text-blue-600">{athletes.length}</p>
                    </div>
                    <Users className="w-12 h-12 text-blue-600 opacity-20" />
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Atlet Potensial</p>
                      <p className="text-3xl font-bold text-green-600">
                        {athletes.filter(a => a.potential === 'Tinggi').length}
                      </p>
                    </div>
                    <TrendingUp className="w-12 h-12 text-green-600 opacity-20" />
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Total Latihan</p>
                      <p className="text-3xl font-bold text-purple-600">
                        {athletes.reduce((sum, a) => sum + a.scores.length, 0)}
                      </p>
                    </div>
                    <Calendar className="w-12 h-12 text-purple-600 opacity-20" />
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Atlet Diarsipkan</p>
                      <p className="text-3xl font-bold text-orange-600">{archivedAthletes.length}</p>
                    </div>
                    <Archive className="w-12 h-12 text-orange-600 opacity-20" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold">Ringkasan Atlet</h3>
                  <button
                    onClick={exportData}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2"
                  >
                    <Download size={18} />
                    <span>Ekspor Data</span>
                  </button>
                </div>
                <div className="space-y-3">
                  {athletes.slice(0, 5).map(athlete => (
                    <div key={athlete.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                         onClick={() => { setSelectedAthlete(athlete); setActiveTab('athletes'); }}>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                          {athlete.photo ? (
                            <img src={athlete.photo} alt={athlete.name} className="w-full h-full object-cover" />
                          ) : (
                            <User className="w-6 h-6 text-gray-400" />
                          )}
                        </div>
                        <div>
                          <p className="font-semibold">{athlete.name}</p>
                          <p className="text-sm text-gray-600">{athlete.level} - {athlete.division}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-blue-600">
                          {athlete.scores.length > 0 ? athlete.scores[athlete.scores.length - 1].score : '-'}
                        </p>
                        <p className="text-sm text-gray-600">{athlete.scores.length} latihan</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {teamSchedules.length > 0 && (
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-xl font-bold mb-4">Jadwal Latihan Terdekat</h3>
                  <div className="space-y-2">
                    {teamSchedules.slice(0, 3).map(schedule => (
                      <div key={schedule.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-semibold">{schedule.activity}</p>
                            <p className="text-sm text-gray-600">{schedule.location || 'Lokasi belum ditentukan'}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-blue-600">{schedule.date}</p>
                            <p className="text-sm text-gray-600">{schedule.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'athletes' && (
            <div>
              {!selectedAthlete ? (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-2xl font-bold">Daftar Atlet Aktif</h3>
                    <div className="text-sm text-gray-600">
                      Total: {athletes.length} atlet
                    </div>
                  </div>
                  {athletes.map(athlete => (
                    <div key={athlete.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition cursor-pointer"
                         onClick={() => setSelectedAthlete(athlete)}>
                      <div className="flex items-start space-x-6">
                        <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                          {athlete.photo ? (
                            <img src={athlete.photo} alt={athlete.name} className="w-full h-full object-cover" />
                          ) : (
                            <User className="w-12 h-12 text-gray-400" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-2xl font-bold text-gray-800">{athlete.name}</h3>
                              <p className="text-gray-600">{athlete.club}</p>
                              <div className="flex space-x-2 mt-2">
                                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">{athlete.division}</span>
                                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">{athlete.level}</span>
                                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Potensi: {athlete.potential}</span>
                              </div>
                            </div>
                          </div>
                          <div className="grid grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-gray-600">BB</p>
                              <p className="font-semibold">{athlete.weight} kg</p>
                            </div>
                            <div>
                              <p className="text-gray-600">TB</p>
                              <p className="font-semibold">{athlete.height} cm</p>
                            </div>
                            <div>
                              <p className="text-gray-600">LBS</p>
                              <p className="font-semibold">{athlete.lbs} lbs</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Total Latihan</p>
                              <p className="font-semibold">{athlete.scores.length}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  <button
                    onClick={() => setSelectedAthlete(null)}
                    className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300"
                  >
                    ← Kembali ke Daftar
                  </button>

                  <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-start space-x-6">
                        <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                          {selectedAthlete.photo ? (
                            <img src={selectedAthlete.photo} alt={selectedAthlete.name} className="w-full h-full object-cover" />
                          ) : (
                            <User className="w-16 h-16 text-gray-400" />
                          )}
                        </div>
                        <div>
                          <h2 className="text-3xl font-bold mb-2">{selectedAthlete.name}</h2>
                          <p className="text-gray-600 mb-3">{selectedAthlete.club}</p>
                          <div className="flex space-x-2">
                            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">{selectedAthlete.division}</span>
                            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">{selectedAthlete.level}</span>
                            <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Potensi: {selectedAthlete.potential}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setShowAddScore(true)}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2"
                        >
                          <Plus size={18} />
                          <span>Tambah Skor</span>
                        </button>
                        <button
                          onClick={() => setShowAddEvaluation(true)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
                        >
                          <Edit size={18} />
                          <span>Evaluasi</span>
                        </button>
                        <button
                          onClick={() => archiveAthlete(selectedAthlete.id)}
                          className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 flex items-center space-x-2"
                        >
                          <Archive size={18} />
                          <span>Arsipkan</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-4 mb-6">
                      <div className="p-4 border rounded-lg">
                        <p className="text-gray-600 text-sm">Berat Badan</p>
                        <p className="text-2xl font-bold">{selectedAthlete.weight} kg</p>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <p className="text-gray-600 text-sm">Tinggi Badan</p>
                        <p className="text-2xl font-bold">{selectedAthlete.height} cm</p>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <p className="text-gray-600 text-sm">LBS Busur</p>
                        <p className="text-2xl font-bold">{selectedAthlete.lbs} lbs</p>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <p className="text-gray-600 text-sm">Total Latihan</p>
                        <p className="text-2xl font-bold">{selectedAthlete.scores.length}</p>
                      </div>
                    </div>

                    {selectedAthlete.evaluations.length > 0 && (
                      <div className="mb-6">
                        <h3 className="text-xl font-bold mb-4">Evaluasi Coach</h3>
                        <div className="space-y-3">
                          {selectedAthlete.evaluations.map(eval => (
                            <div key={eval.id} className="border rounded-lg p-4 bg-blue-50">
                              <div className="flex justify-between items-start mb-2">
                                <p className="font-semibold text-blue-800">{eval.coachName}</p>
                                <p className="text-sm text-gray-600">{eval.date}</p>
                              </div>
                              <p className="text-gray-700">{eval.note}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedAthlete.scores.length > 0 && (
                      <>
                        <div className="mb-4 flex justify-between items-center">
                          <h3 className="text-xl font-bold">Grafik Perkembangan Lifetime</h3>
                          <select
                            value={distanceFilter}
                            onChange={(e) => setDistanceFilter(e.target.value)}
                            className="px-4 py-2 border rounded-lg"
                          >
                            <option value="Semua Jarak">Semua Jarak</option>
                            {distances.map(d => (
                              <option key={d} value={d}>{d}</option>
                            ))}
                          </select>
                        </div>
                        <ResponsiveContainer width="100%" height={300}>
                          <LineChart data={getFilteredScores(selectedAthlete.scores)}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={2} name="Skor" />
                          </LineChart>
                        </ResponsiveContainer>

                        <h3 className="text-xl font-bold mb-4 mt-8">Rata-rata Skor per Bulan</h3>
                        <ResponsiveContainer width="100%" height={250}>
                          <BarChart data={getMonthlyScores(selectedAthlete.scores)}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="average" fill="#10b981" name="Rata-rata Skor" />
                          </BarChart>
                        </ResponsiveContainer>

                        <h3 className="text-xl font-bold mb-4 mt-8">Rata-rata Skor per Tahun</h3>
                        <ResponsiveContainer width="100%" height={250}>
                          <BarChart data={getYearlyScores(selectedAthlete.scores)}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="year" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="average" fill="#f59e0b" name="Rata-rata Skor" />
                          </BarChart>
                        </ResponsiveContainer>

                        <h3 className="text-xl font-bold mb-4 mt-8">Riwayat Skor Lengkap (Tersimpan Permanen)</h3>
                        <div className="space-y-2">
                          {selectedAthlete.scores.map((score, index) => (
                            <div key={index} className="border rounded-lg p-4 flex justify-between items-center">
                              <div>
                                <p className="font-semibold">{score.date}</p>
                                <p className="text-gray-600">Jarak: {score.distance} | Anak Panah: {score.arrows} | Tipe: {score.type}</p>
                              </div>
                              <p className="text-2xl font-bold text-blue-600">{score.score}</p>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}

              {showAddScore && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg p-6 w-full max-w-md">
                    <h3 className="text-xl font-bold mb-4">Tambah Skor Baru</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Tanggal</label>
                        <input
                          type="date"
                          value={newScore.date}
                          onChange={(e) => setNewScore({...newScore, date: e.target.value})}
                          className="w-full px-4 py-2 border rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Jarak</label>
                        <select
                          value={newScore.distance}
                          onChange={(e) => setNewScore({...newScore, distance: e.target.value})}
                          className="w-full px-4 py-2 border rounded-lg"
                        >
                          {distances.map(d => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Tipe</label>
                        <select
                          value={newScore.type}
                          onChange={(e) => setNewScore({...newScore, type: e.target.value})}
                          className="w-full px-4 py-2 border rounded-lg"
                        >
                          <option value="latihan">Latihan</option>
                          <option value="kompetisi">Kompetisi</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Skor</label>
                        <input
                          type="number"
                          value={newScore.score}
                          onChange={(e) => setNewScore({...newScore, score: e.target.value})}
                          className="w-full px-4 py-2 border rounded-lg"
                          placeholder="Masukkan skor"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Jumlah Anak Panah</label>
                        <input
                          type="number"
                          value={newScore.arrows}
                          onChange={(e) => setNewScore({...newScore, arrows: e.target.value})}
                          className="w-full px-4 py-2 border rounded-lg"
                          placeholder="36"
                        />
                      </div>
                    </div>
                    <div className="flex space-x-4 mt-6">
                      <button
                        onClick={() => {
                          setShowAddScore(false);
                          setNewScore({ date: '', distance: '30m', score: '', arrows: 36, type: 'latihan' });
                        }}
                        className="flex-1 bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400"
                      >
                        Batal
                      </button>
                      <button
                        onClick={addScore}
                        className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                      >
                        Simpan
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {showAddEvaluation && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg p-6 w-full max-w-md">
                    <h3 className="text-xl font-bold mb-4">Tambah Evaluasi</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Tanggal</label>
                        <input
                          type="date"
                          value={newEvaluation.date}
                          onChange={(e) => setNewEvaluation({...newEvaluation, date: e.target.value})}
                          className="w-full px-4 py-2 border rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Catatan Evaluasi (Lengkap, Tanpa Singkatan)</label>
                        <textarea
                          value={newEvaluation.note}
                          onChange={(e) => setNewEvaluation({...newEvaluation, note: e.target.value})}
                          className="w-full px-4 py-2 border rounded-lg h-32"
                          placeholder="Tulis evaluasi lengkap untuk atlet..."
                        />
                      </div>
                    </div>
                    <div className="flex space-x-4 mt-6">
                      <button
                        onClick={() => {
                          setShowAddEvaluation(false);
                          setNewEvaluation({ date: '', note: '' });
                        }}
                        className="flex-1 bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400"
                      >
                        Batal
                      </button>
                      <button
                        onClick={addEvaluation}
                        className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                      >
                        Simpan
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'rankings' && (
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Peringkat Berdasarkan Level</h3>
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="px-4 py-2 border rounded-lg"
                >
                  <option value="Semua Level">Semua Level</option>
                  {levels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              {selectedLevel === 'Semua Level' ? (
                <div className="space-y-8">
                  {Object.entries(getRankingsByLevel()).map(([level, athletesList]) => (
                    <div key={level}>
                      <h4 className="text-lg font-bold mb-4 text-blue-600">{level}</h4>
                      <div className="space-y-2">
                        {athletesList.map((athlete, index) => (
                          <div key={athlete.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                            <div className="flex items-center space-x-4">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                                index === 0 ? 'bg-yellow-500 text-white' :
                                index === 1 ? 'bg-gray-400 text-white' :
                                index === 2 ? 'bg-orange-600 text-white' :
                                'bg-gray-200 text-gray-700'
                              }`}>
                                {index + 1}
                              </div>
                              <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                                {athlete.photo ? (
                                  <img src={athlete.photo} alt={athlete.name} className="w-full h-full object-cover" />
                                ) : (
                                  <User className="w-5 h-5 text-gray-400" />
                                )}
                              </div>
                              <div>
                                <p className="font-semibold">{athlete.name}</p>
                                <p className="text-sm text-gray-600">{athlete.club} - {athlete.division}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-blue-600">
                                {athlete.scores.length > 0 ? athlete.scores[athlete.scores.length - 1].score : '-'}
                              </p>
                              <p className="text-sm text-gray-600">{athlete.scores.length} latihan</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {getAthletesByLevel(selectedLevel)
                    .sort((a, b) => {
                      const aScore = a.scores.length > 0 ? a.scores[a.scores.length - 1].score : 0;
                      const bScore = b.scores.length > 0 ? b.scores[b.scores.length - 1].score : 0;
                      return bScore - aScore;
                    })
                    .map((athlete, index) => (
                      <div key={athlete.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                        <div className="flex items-center space-x-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                            index === 0 ? 'bg-yellow-500 text-white' :
                            index === 1 ? 'bg-gray-400 text-white' :
                            index === 2 ? 'bg-orange-600 text-white' :
                            'bg-gray-200 text-gray-700'
                          }`}>
                            {index + 1}
                          </div>
                          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                            {athlete.photo ? (
                              <img src={athlete.photo} alt={athlete.name} className="w-full h-full object-cover" />
                            ) : (
                              <User className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                          <div>
                            <p className="font-semibold">{athlete.name}</p>
                            <p className="text-sm text-gray-600">{athlete.club} - {athlete.division}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-blue-600">
                            {athlete.scores.length > 0 ? athlete.scores[athlete.scores.length - 1].score : '-'}
                          </p>
                          <p className="text-sm text-gray-600">{athlete.scores.length} latihan</p>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'team' && (
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold">Tim Coach (Setara, Tanpa Jabatan)</h3>
                  <button
                    onClick={() => setShowAddCoach(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
                  >
                    <UserPlus size={18} />
                    <span>Undang Coach</span>
                  </button>
                </div>

                {teamCoaches.length > 0 ? (
                  <div className="space-y-3">
                    {teamCoaches.map(coach => (
                      <div key={coach.id} className="border rounded-lg p-4 flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-lg">{coach.name}</p>
                          <p className="text-gray-600">{coach.club}</p>
                        </div>
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Coach Aktif</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center">Belum ada coach lain di tim</p>
                )}
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
                <h4 className="font-semibold text-blue-800 mb-2">Kolaborasi Coach</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>✔ Semua coach memiliki akses dan kewenangan yang sama</li>
                  <li>✔ Bisa bekerja sama menilai atlet</li>
                  <li>✔ Bisa melihat dan mengubah data yang sama</li>
                  <li>✔ Bisa menulis evaluasi bersama</li>
                  <li>✔ Bisa membuat jadwal latihan bersama</li>
                </ul>
              </div>

              {showAddCoach && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg p-6 w-full max-w-md">
                    <h3 className="text-xl font-bold mb-4">Undang Coach Baru</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Username Coach</label>
                        <input
                          type="text"
                          value={newCoachUsername}
                          onChange={(e) => setNewCoachUsername(e.target.value)}
                          className="w-full px-4 py-2 border rounded-lg"
                          placeholder="Masukkan username coach"
                        />
                      </div>
                    </div>
                    <div className="flex space-x-4 mt-6">
                      <button
                        onClick={() => {
                          setShowAddCoach(false);
                          setNewCoachUsername('');
                        }}
                        className="flex-1 bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400"
                      >
                        Batal
                      </button>
                      <button
                        onClick={addCoachToTeam}
                        className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                      >
                        Undang
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Jadwal Latihan Tim</h3>
                <button
                  onClick={() => setShowAddSchedule(true)}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2"
                >
                  <Plus size={18} />
                  <span>Tambah Jadwal</span>
                </button>
              </div>

              {teamSchedules.length > 0 ? (
                <div className="space-y-3">
                  {teamSchedules.map(schedule => (
                    <div key={schedule.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-semibold text-lg">{schedule.activity}</p>
                          <p className="text-gray-600">{schedule.location || 'Lokasi belum ditentukan'}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-blue-600">{schedule.date}</p>
                          <p className="text-gray-600">{schedule.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center">Belum ada jadwal latihan</p>
              )}

              {showAddSchedule && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg p-6 w-full max-w-md">
                    <h3 className="text-xl font-bold mb-4">Tambah Jadwal Latihan</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Tanggal</label>
                        <input
                          type="date"
                          value={newSchedule.date}
                          onChange={(e) => setNewSchedule({...newSchedule, date: e.target.value})}
                          className="w-full px-4 py-2 border rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Waktu</label>
                        <input
                          type="time"
                          value={newSchedule.time}
                          onChange={(e) => setNewSchedule({...newSchedule, time: e.target.value})}
                          className="w-full px-4 py-2 border rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Aktivitas</label>
                        <input
                          type="text"
                          value={newSchedule.activity}
                          onChange={(e) => setNewSchedule({...newSchedule, activity: e.target.value})}
                          className="w-full px-4 py-2 border rounded-lg"
                          placeholder="Contoh: Latihan Rutin"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Lokasi</label>
                        <input
                          type="text"
                          value={newSchedule.location}
                          onChange={(e) => setNewSchedule({...newSchedule, location: e.target.value})}
                          className="w-full px-4 py-2 border rounded-lg"
                          placeholder="Contoh: Lapangan Utama"
                        />
                      </div>
                    </div>
                    <div className="flex space-x-4 mt-6">
                      <button
                        onClick={() => {
                          setShowAddSchedule(false);
                          setNewSchedule({ date: '', time: '', activity: '', location: '' });
                        }}
                        className="flex-1 bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400"
                      >
                        Batal
                      </button>
                      <button
                        onClick={addSchedule}
                        className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                      >
                        Simpan
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'archive' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-bold mb-6">Arsip Atlet (Data Tersimpan Permanen)</h3>
              
              {archivedAthletes.length > 0 ? (
                <div className="space-y-3">
                  {archivedAthletes.map(athlete => (
                    <div key={athlete.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                            {athlete.photo ? (
                              <img src={athlete.photo} alt={athlete.name} className="w-full h-full object-cover" />
                            ) : (
                              <User className="w-6 h-6 text-gray-400" />
                            )}
                          </div>
                          <div>
                            <p className="font-semibold">{athlete.name}</p>
                            <p className="text-sm text-gray-600">{athlete.club} - {athlete.level}</p>
                            <p className="text-xs text-gray-500">{athlete.scores.length} latihan tersimpan</p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => restoreAthlete(athlete.id)}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2"
                          >
                            <RefreshCw size={16} />
                            <span>Pulihkan</span>
                          </button>
                          <button
                            onClick={() => deleteAthletePermanent(athlete.id)}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center space-x-2"
                          >
                            <Trash2 size={16} />
                            <span>Hapus Permanen</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center">Tidak ada atlet yang diarsipkan</p>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              {!showChangePassword && !showAthleteManagement ? (
                <>
                  <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-xl font-bold mb-6">Pengaturan Akun Coach</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Nama Coach</label>
                        <input type="text" value={currentUser.name} className="w-full px-4 py-2 border rounded-lg bg-gray-50" readOnly />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Club</label>
                        <input type="text" value={currentUser.club} className="w-full px-4 py-2 border rounded-lg bg-gray-50" readOnly />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                        <input type="text" value={currentUser.username} className="w-full px-4 py-2 border rounded-lg bg-gray-50" readOnly />
                      </div>
                      <button 
                        onClick={() => setShowChangePassword(true)}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
                      >
                        <Key size={18} />
                        <span>Ubah Password</span>
                      </button>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-xl font-bold mb-6">Manajemen Atlet</h3>
                    <div className="space-y-4">
                      <button
                        onClick={() => setShowAthleteManagement(true)}
                        className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 flex items-center justify-center space-x-2"
                      >
                        <Users size={20} />
                        <span>Kelola Akun Atlet (Reset Password)</span>
                      </button>
                      
                      <div className="border rounded-lg p-4">
                        <h4 className="font-semibold mb-2 flex items-center space-x-2">
                          <FileText size={18} />
                          <span>Rekapan Data Atlet</span>
                        </h4>
                        <div className="grid grid-cols-2 gap-4 mt-4">
                          <div className="p-3 bg-blue-50 rounded">
                            <p className="text-sm text-gray-600">Total Atlet Aktif</p>
                            <p className="text-2xl font-bold text-blue-600">{athletes.length}</p>
                          </div>
                          <div className="p-3 bg-green-50 rounded">
                            <p className="text-sm text-gray-600">Total Latihan</p>
                            <p className="text-2xl font-bold text-green-600">
                              {athletes.reduce((sum, a) => sum + a.scores.length, 0)}
                            </p>
                          </div>
                          <div className="p-3 bg-purple-50 rounded">
                            <p className="text-sm text-gray-600">Atlet Diarsipkan</p>
                            <p className="text-2xl font-bold text-purple-600">{archivedAthletes.length}</p>
                          </div>
                          <div className="p-3 bg-orange-50 rounded">
                            <p className="text-sm text-gray-600">Coach di Tim</p>
                            <p className="text-2xl font-bold text-orange-600">{teamCoaches.length}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : showChangePassword ? (
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-xl font-bold mb-6">Ubah Password</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Password Baru</label>
                      <input 
                        type="password" 
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg" 
                        placeholder="Masukkan password baru (min 6 karakter)" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Konfirmasi Password Baru</label>
                      <input 
                        type="password" 
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg" 
                        placeholder="Ketik ulang password baru" 
                      />
                    </div>
                    <div className="flex space-x-4">
                      <button 
                        onClick={() => {
                          setShowChangePassword(false);
                          setNewPassword('');
                          setConfirmPassword('');
                        }}
                        className="flex-1 bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400"
                      >
                        Batal
                      </button>
                      <button 
                        onClick={handleChangePassword}
                        className="flex-1 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                      >
                        Simpan Password
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold">Kelola Akun Atlet</h3>
                    <button
                      onClick={() => setShowAthleteManagement(false)}
                      className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300"
                    >
                      Kembali
                    </button>
                  </div>
                  <div className="space-y-3">
                    {athletes.map(athlete => (
                      <div key={athlete.id} className="border rounded-lg p-4 flex justify-between items-center">
                        <div>
                          <p className="font-semibold">{athlete.name}</p>
                          <p className="text-sm text-gray-600">{athlete.club} - {athlete.level}</p>
                          <p className="text-xs text-gray-500">Username: {athlete.username}</p>
                        </div>
                        <button
                          onClick={() => resetAthletePassword(athlete.id)}
                          className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 flex items-center space-x-2"
                        >
                          <Key size={16} />
                          <span>Reset Password</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Athlete Dashboard  
  const athleteData = currentUser;
  const athleteTeamCoaches = getTeamCoaches();
  const athleteSchedules = getTeamSchedules();
  
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Target className="w-8 h-8" />
              <div>
                <h1 className="text-2xl font-bold">SIGHT ARCHERY TEAM</h1>
                <p className="text-sm text-blue-100">Dashboard Atlet</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="font-semibold">{athleteData.name}</p>
                <p className="text-sm text-blue-100">{athleteData.club}</p>
              </div>
              <button onClick={handleLogout} className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-lg flex items-center space-x-2">
                <LogOut size={18} />
                <span>Keluar</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white shadow">
        <div className="container mx-auto px-4">
          <div className="flex space-x-1">
            {['dashboard', 'scores', 'evaluations', 'schedule', 'coaches', 'profile', 'settings'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-medium whitespace-nowrap ${activeTab === tab ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
              >
                {tab === 'dashboard' && 'Dashboard'}
                {tab === 'scores' && 'Skor'}
                {tab === 'evaluations' && 'Evaluasi'}
                {tab === 'schedule' && 'Jadwal'}
                {tab === 'coaches' && 'Coach'}
                {tab === 'profile' && 'Profil'}
                {tab === 'settings' && 'Pengaturan'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {athleteData.scores.length > 0 ? (
              <>
                <div className="bg-white rounded-lg shadow p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">Grafik Perkembangan Lifetime</h3>
                    <select
                      value={distanceFilter}
                      onChange={(e) => setDistanceFilter(e.target.value)}
                      className="px-4 py-2 border rounded-lg"
                    >
                      <option value="Semua Jarak">Semua Jarak</option>
                      {distances.map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={getFilteredScores(athleteData.scores)}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={3} name="Skor" />
                    </LineChart>
                  </ResponsiveContainer>
                  <p className="text-sm text-gray-500 mt-2">* Data tersimpan permanen, tidak pernah direset</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-lg shadow p-6">
                    <p className="text-gray-600 text-sm mb-2">Skor Tertinggi</p>
                    <p className="text-3xl font-bold text-green-600">
                      {Math.max(...athleteData.scores.map(s => s.score))}
                    </p>
                  </div>
                  <div className="bg-white rounded-lg shadow p-6">
                    <p className="text-gray-600 text-sm mb-2">Skor Rata-rata</p>
                    <p className="text-3xl font-bold text-blue-600">
                      {Math.round(athleteData.scores.reduce((a, b) => a + b.score, 0) / athleteData.scores.length)}
                    </p>
                  </div>
                  <div className="bg-white rounded-lg shadow p-6">
                    <p className="text-gray-600 text-sm mb-2">Total Latihan</p>
                    <p className="text-3xl font-bold text-purple-600">{athleteData.scores.length}</p>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-lg shadow p-6 text-center">
                <p className="text-gray-500">Belum ada data latihan. Hubungi coach Anda untuk menambahkan skor!</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'scores' && (
          <div className="space-y-6">
            {showScoringTarget ? (
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold">Sesi Latihan Interaktif</h3>
                  <button
                    onClick={() => {
                      setShowScoringTarget(false);
                      setCurrentArrows([]);
                      setScoringSession({
                        date: new Date().toISOString().split('T')[0],
                        distance: '30m',
                        arrows: 36,
                        scores: []
                      });
                    }}
                    className="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400"
                  >
                    Batal
                  </button>
                </div>

                {/* Statistics Bar */}
                <div className="bg-green-500 text-white rounded-lg p-4 mb-6">
                  <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                      <p className="text-sm opacity-90">Anak Panah</p>
                      <p className="text-2xl font-bold">{currentArrows.length}/{scoringSession.arrows}</p>
                    </div>
                    <div>
                      <p className="text-sm opacity-90">Skor Saat Ini</p>
                      <p className="text-2xl font-bold">{currentArrows.reduce((sum, a) => sum + a.score, 0)}</p>
                    </div>
                    <div>
                      <p className="text-sm opacity-90">Rata-rata</p>
                      <p className="text-2xl font-bold">
                        {currentArrows.length > 0 ? (currentArrows.reduce((sum, a) => sum + a.score, 0) / currentArrows.length).toFixed(1) : '0.0'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm opacity-90">Jarak</p>
                      <p className="text-2xl font-bold">{scoringSession.distance}</p>
                    </div>
                  </div>
                </div>

                {/* Target */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <svg
                      width="400"
                      height="400"
                      viewBox="0 0 400 400"
                      className="cursor-crosshair"
                      onClick={handleTargetClick}
                    >
                      {/* Target rings */}
                      <circle cx="200" cy="200" r="200" fill="#E5E7EB" />
                      <circle cx="200" cy="200" r="192" fill="#60A5FA" />
                      <circle cx="200" cy="200" r="176" fill="#60A5FA" />
                      <circle cx="200" cy="200" r="160" fill="#EF4444" />
                      <circle cx="200" cy="200" r="144" fill="#EF4444" />
                      <circle cx="200" cy="200" r="128" fill="#EF4444" />
                      <circle cx="200" cy="200" r="112" fill="#EF4444" />
                      <circle cx="200" cy="200" r="96" fill="#FBBF24" />
                      <circle cx="200" cy="200" r="80" fill="#FBBF24" />
                      <circle cx="200" cy="200" r="64" fill="#FBBF24" />
                      <circle cx="200" cy="200" r="48" fill="#FBBF24" />
                      <circle cx="200" cy="200" r="32" fill="#FBBF24" />
                      <circle cx="200" cy="200" r="16" fill="#FEF3C7" />
                      
                      {/* Score numbers */}
                      <text x="200" y="40" textAnchor="middle" fill="#374151" fontSize="20" fontWeight="bold">6</text>
                      <text x="200" y="75" textAnchor="middle" fill="#374151" fontSize="20" fontWeight="bold">7</text>
                      <text x="200" y="110" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold">8</text>
                      <text x="200" y="145" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold">9</text>
                      <text x="200" y="180" textAnchor="middle" fill="#78350F" fontSize="20" fontWeight="bold">10</text>
                      <text x="200" y="210" textAnchor="middle" fill="#78350F" fontSize="24" fontWeight="bold">X</text>

                      {/* Arrows */}
                      {currentArrows.map((arrow, index) => (
                        <g key={index}>
                          <circle cx={arrow.x} cy={arrow.y} r="8" fill="#DC2626" stroke="white" strokeWidth="2" />
                          <text x={arrow.x} y={arrow.y + 5} textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
                            {arrow.score}
                          </text>
                        </g>
                      ))}
                    </svg>
                  </div>
                </div>

                {/* Instructions - World Archery Edition */}
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                  <h4 className="font-semibold text-blue-800 mb-2">🎯 World Archery Standard Scoring:</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Ketuk/klik pada target untuk menandai posisi anak panah</li>
                    <li>• Sistem scoring 10-ring sesuai standar World Archery</li>
                    <li>• X ring (pusat) = 10 poin + X count untuk tiebreaker</li>
                    <li>• Warna: Putih (1-2), Hitam (3-4), Biru (5-6), Merah (7-8), Kuning (9-10-X)</li>
                    <li>• Skor akan tersimpan otomatis setelah semua anak panah selesai</li>
                  </ul>
                </div>

                {/* Recent arrows - End display */}
                {currentArrows.length > 0 && (
                  <div className="mt-6">
                    <h4 className="font-semibold mb-3">End Saat Ini (6 Anak Panah Terakhir):</h4>
                    <div className="flex flex-wrap gap-2">
                      {currentArrows.slice(-6).map((arrow, index) => (
                        <div key={index} className={`px-4 py-2 rounded-lg font-bold text-lg ${
                          arrow.score === 'X' ? 'bg-yellow-500 text-white' :
                          arrow.score === 'M' ? 'bg-gray-300 text-gray-600' :
                          arrow.scoreValue >= 9 ? 'bg-yellow-400 text-gray-800' :
                          arrow.scoreValue >= 7 ? 'bg-red-500 text-white' :
                          arrow.scoreValue >= 5 ? 'bg-blue-500 text-white' :
                          arrow.scoreValue >= 3 ? 'bg-gray-800 text-white' :
                          'bg-white border-2 border-gray-400 text-gray-800'
                        }`}>
                          {arrow.score}
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-4 text-sm">
                      <div className="bg-gray-100 p-3 rounded">
                        <p className="text-gray-600">End Score</p>
                        <p className="text-2xl font-bold text-blue-600">
                          {currentArrows.slice(-6).reduce((sum, a) => sum + a.scoreValue, 0)}
                        </p>
                      </div>
                      <div className="bg-gray-100 p-3 rounded">
                        <p className="text-gray-600">X dalam End</p>
                        <p className="text-2xl font-bold text-yellow-600">
                          {currentArrows.slice(-6).filter(a => a.score === 'X').length}
                        </p>
                      </div>
                      <div className="bg-gray-100 p-3 rounded">
                        <p className="text-gray-600">Rata-rata End</p>
                        <p className="text-2xl font-bold text-purple-600">
                          {currentArrows.slice(-6).length > 0 
                            ? (currentArrows.slice(-6).reduce((sum, a) => sum + a.scoreValue, 0) / currentArrows.slice(-6).length).toFixed(1)
                            : '0.0'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold">Riwayat Skor (Tersimpan Permanen)</h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setShowScoringTarget(true)}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2"
                    >
                      <Plus size={18} />
                      <span>Mulai Latihan</span>
                    </button>
                  </div>
                </div>

                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold mb-3">Pengaturan Sesi Berikutnya:</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Jarak</label>
                      <select
                        value={scoringSession.distance}
                        onChange={(e) => setScoringSession({...scoringSession, distance: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg"
                      >
                        {distances.map(d => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Jumlah Anak Panah</label>
                      <select
                        value={scoringSession.arrows}
                        onChange={(e) => setScoringSession({...scoringSession, arrows: parseInt(e.target.value)})}
                        className="w-full px-4 py-2 border rounded-lg"
                      >
                        <option value={6}>6 Anak Panah</option>
                        <option value={12}>12 Anak Panah</option>
                        <option value={18}>18 Anak Panah</option>
                        <option value={36}>36 Anak Panah</option>
                        <option value={72}>72 Anak Panah</option>
                      </select>
                    </div>
                  </div>
                </div>

                {athleteData.scores.length > 0 ? (
                  <div className="space-y-3">
                    <p className="text-sm text-gray-500 mb-3">
                      * Skor yang sudah tersimpan tidak dapat diedit oleh atlet. Hubungi coach untuk perubahan.
                    </p>
                    {athleteData.scores.map((score, index) => (
                      <div key={index} className="border rounded-lg p-4 hover:bg-gray-50">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-semibold text-lg">{score.date}</p>
                            <p className="text-gray-600">
                              Jarak: {score.distance} | Anak Panah: {score.arrows} | Tipe: {score.type}
                              {score.xCount !== undefined && <span className="ml-2 text-yellow-600 font-semibold">| X Count: {score.xCount}</span>}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-3xl font-bold text-blue-600">{score.score}</p>
                            {score.xCount !== undefined && (
                              <p className="text-sm text-yellow-600 font-semibold">{score.xCount} X</p>
                            )}
                            <p className="text-sm text-gray-500">🔒 Tidak dapat diedit</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">Belum ada riwayat skor</p>
                    <p className="text-sm text-gray-400 mt-2">Klik "Mulai Latihan" untuk mencatat skor pertama Anda!</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold">Riwayat Skor (Tersimpan Permanen)</h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setShowScoringTarget(true)}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2"
                    >
                      <Plus size={18} />
                      <span>Mulai Latihan</span>
                    </button>
                  </div>
                </div>

                {/* Session Settings */}
                {!showScoringTarget && (
                  <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold mb-3">Pengaturan Sesi Berikutnya:</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Jarak</label>
                        <select
                          value={scoringSession.distance}
                          onChange={(e) => setScoringSession({...scoringSession, distance: e.target.value})}
                          className="w-full px-4 py-2 border rounded-lg"
                        >
                          {distances.map(d => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Jumlah Anak Panah</label>
                        <select
                          value={scoringSession.arrows}
                          onChange={(e) => setScoringSession({...scoringSession, arrows: parseInt(e.target.value)})}
                          className="w-full px-4 py-2 border rounded-lg"
                        >
                          <option value={6}>6 Anak Panah</option>
                          <option value={12}>12 Anak Panah</option>
                          <option value={18}>18 Anak Panah</option>
                          <option value={36}>36 Anak Panah</option>
                          <option value={72}>72 Anak Panah</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {athleteData.scores.length > 0 ? (
                  <div className="space-y-3">
                    <p className="text-sm text-gray-500 mb-3">
                      * Skor yang sudah tersimpan tidak dapat diedit oleh atlet. Hubungi coach untuk perubahan.
                    </p>
                    {athleteData.scores.map((score, index) => (
                      <div key={index} className="border rounded-lg p-4 hover:bg-gray-50">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-semibold text-lg">{score.date}</p>
                            <p className="text-gray-600">
                              Jarak: {score.distance} | Anak Panah: {score.arrows} | Tipe: {score.type}
                              {score.xCount !== undefined && <span className="ml-2 text-yellow-600 font-semibold">| X Count: {score.xCount}</span>}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-3xl font-bold text-blue-600">{score.score}</p>
                            {score.xCount !== undefined && (
                              <p className="text-sm text-yellow-600 font-semibold">{score.xCount} X</p>
                            )}
                            <p className="text-sm text-gray-500">🔒 Tidak dapat diedit</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">Belum ada riwayat skor</p>
                    <p className="text-sm text-gray-400 mt-2">Klik "Mulai Latihan" untuk mencatat skor pertama Anda!</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'equipment' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold mb-6 flex items-center space-x-2">
              <Settings size={24} />
              <span>Equipment Profile</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Bow</label>
                <input
                  type="text"
                  value={equipment.bow}
                  onChange={(e) => setEquipment({...equipment, bow: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="e.g. WinWin Wiawis NS"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Arrows</label>
                <input
                  type="text"
                  value={equipment.arrows}
                  onChange={(e) => setEquipment({...equipment, arrows: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="e.g. Easton X10"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Stabilizer</label>
                <input
                  type="text"
                  value={equipment.stabilizer}
                  onChange={(e) => setEquipment({...equipment, stabilizer: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="e.g. Shibuya Ultima"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Sight</label>
                <input
                  type="text"
                  value={equipment.sight}
                  onChange={(e) => setEquipment({...equipment, sight: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="e.g. Shibuya Ultima RC"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Arrow Rest</label>
                <input
                  type="text"
                  value={equipment.rest}
                  onChange={(e) => setEquipment({...equipment, rest: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="e.g. Hoyt Super Rest"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Clicker</label>
                <input
                  type="text"
                  value={equipment.clicker}
                  onChange={(e) => setEquipment({...equipment, clicker: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="e.g. Beiter Clicker"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Plunger</label>
                <input
                  type="text"
                  value={equipment.plunger}
                  onChange={(e) => setEquipment({...equipment, plunger: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="e.g. Beiter Plunger"
                />
              </div>
            </div>
            <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
              <p className="text-sm text-blue-700">
                💡 Equipment profile akan tersimpan bersama setiap sesi latihan untuk tracking performa dengan setup berbeda.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'sightmarks' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold mb-6">Sight Marks</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Object.keys(sightMarks).map(distance => (
                <div key={distance}>
                  <label className="block text-sm font-medium mb-2">{distance}</label>
                  <input
                    type="text"
                    value={sightMarks[distance]}
                    onChange={(e) => setSightMarks({...sightMarks, [distance]: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                    placeholder="e.g. 4.5"
                  />
                </div>
              ))}
            </div>
            <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
              <p className="text-sm text-yellow-700">
                ⚠️ Sight marks akan otomatis terekam saat Anda latihan. Update nilai ini sesuai hasil tuning terbaru.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'evaluations' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold mb-4">Evaluasi dari Coach</h3>
            {athleteData.evaluations && athleteData.evaluations.length > 0 ? (
              <div className="space-y-3">
                {athleteData.evaluations.map(eval => (
                  <div key={eval.id} className="border rounded-lg p-4 bg-blue-50">
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-semibold text-blue-800">{eval.coachName}</p>
                      <p className="text-sm text-gray-600">{eval.date}</p>
                    </div>
                    <p className="text-gray-700">{eval.note}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center">Belum ada evaluasi dari coach</p>
            )}
          </div>
        )}

        {activeTab === 'schedule' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold mb-4">Jadwal Latihan Tim</h3>
            {athleteSchedules.length > 0 ? (
              <div className="space-y-3">
                {athleteSchedules.map(schedule => (
                  <div key={schedule.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-lg">{schedule.activity}</p>
                        <p className="text-gray-600">{schedule.location || 'Lokasi belum ditentukan'}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-blue-600">{schedule.date}</p>
                        <p className="text-gray-600">{schedule.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center">Belum ada jadwal latihan</p>
            )}
          </div>
        )}

        {activeTab === 'coaches' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold mb-4">Coach yang Membimbing Saya</h3>
            {athleteTeamCoaches.length > 0 ? (
              <div className="space-y-3">
                {athleteTeamCoaches.map(coach => (
                  <div key={coach.id} className="border rounded-lg p-4 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-lg">{coach.name}</p>
                      <p className="text-gray-600">{coach.club}</p>
                    </div>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Coach Aktif</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center">Belum ada coach yang terdaftar</p>
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start space-x-6 mb-6">
              <div className="relative">
                <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                  {athleteData.photo ? (
                    <img src={athleteData.photo} alt={athleteData.name} className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-16 h-16 text-gray-400" />
                  )}
                </div>
                <label className="absolute bottom-0 right-0 bg-blue-600 p-2 rounded-full cursor-pointer hover:bg-blue-700">
                  <Camera className="w-5 h-5 text-white" />
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden"
                    onChange={(e) => handlePhotoUpload(athleteData.id, e)}
                  />
                </label>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">{athleteData.name}</h3>
                <p className="text-gray-600 mb-4">{athleteData.club}</p>
                <div className="flex space-x-2">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">{athleteData.division}</span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">{athleteData.level}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 border rounded-lg">
                <p className="text-gray-600 text-sm">Berat Badan</p>
                <p className="text-2xl font-bold">{athleteData.weight} kg</p>
              </div>
              <div className="p-4 border rounded-lg">
                <p className="text-gray-600 text-sm">Tinggi Badan</p>
                <p className="text-2xl font-bold">{athleteData.height} cm</p>
              </div>
              <div className="p-4 border rounded-lg">
                <p className="text-gray-600 text-sm">LBS Busur</p>
                <p className="text-2xl font-bold">{athleteData.lbs} lbs</p>
              </div>
              <div className="p-4 border rounded-lg">
                <p className="text-gray-600 text-sm">Total Latihan</p>
                <p className="text-2xl font-bold">{athleteData.scores.length}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold mb-6">Pengaturan Akun</h3>
            
            {!showChangePassword ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                  <input type="text" value={athleteData.username} className="w-full px-4 py-2 border rounded-lg bg-gray-50" readOnly />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
                  <input type="text" value={athleteData.name} className="w-full px-4 py-2 border rounded-lg bg-gray-50" readOnly />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Klub</label>
                  <input type="text" value={athleteData.club} className="w-full px-4 py-2 border rounded-lg bg-gray-50" readOnly />
                </div>
                <button 
                  onClick={() => setShowChangePassword(true)}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
                >
                  <Key size={18} />
                  <span>Ubah Password</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Password Baru</label>
                  <input 
                    type="password" 
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg" 
                    placeholder="Masukkan password baru (min 6 karakter)" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Konfirmasi Password Baru</label>
                  <input 
                    type="password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg" 
                    placeholder="Ketik ulang password baru" 
                  />
                </div>
                <div className="flex space-x-4">
                  <button 
                    onClick={() => {
                      setShowChangePassword(false);
                      setNewPassword('');
                      setConfirmPassword('');
                    }}
                    className="flex-1 bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400"
                  >
                    Batal
                  </button>
                  <button 
                    onClick={handleChangePassword}
                    className="flex-1 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Simpan Password
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SightArcheryApp;