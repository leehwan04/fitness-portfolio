export const STUDIO_INFO = {
  brand: 'SOLID',
  branch: '청담 플래그십',
  address: '서울 강남구 압구정로 428 SOLID 빌딩 B1–3F',
  phone: '02-542-8800',
  email: 'concierge@solid-club.kr',
  instagram: '@solid.seoul',
  hours: '평일 06:00 – 23:00 · 주말/공휴일 08:00 – 21:00',
  credit: 'Designed & Engineered by Neptus Lab',
};

export const TELEMETRY_SNAPSHOT = [
  { label: '현재 스튜디오 쾌적도', value: '여유 · 24 / 80명', live: true },
  { label: '실내 공조 온도', value: '20.5°C', live: false },
  { label: '상대 습도', value: '46%', live: false },
  { label: '초미세먼지 (PM2.5)', value: '6 µg/m³ · 좋음', live: false },
];

export const SPACES = [
  {
    id: 'b1',
    floor: 'B1',
    name: 'Strength Lab',
    tagline: '정밀한 중량 제어를 위한 바벨·플레이트 전용 공간',
    description:
      'Eleiko 공식 경기용 랙과 25mm 충격 흡수 플랫폼, 자연 채광을 모사한 4000K 간접 조명으로 오직 리프팅 궤적에 집중할 수 있게 설계했습니다.',
    area: '420 ㎡',
    ceiling: '4.6 m',
    capacity: '최대 26명',
    temp: '19.5°C 유지',
    images: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=85',
    ],
    equipment: [
      { name: 'Eleiko Prestera Power Rack', count: '6대' },
      { name: 'Technogym Pure Strength Line', count: '14종' },
      { name: 'VBT 속도 기반 트레이닝 센서', count: '전 랙 장착' },
      { name: '컴피티션 캘리브레이션 플레이트', count: '총 2,400 kg' },
    ],
  },
  {
    id: '1f',
    floor: '1F',
    name: 'Conditioning Arena',
    tagline: '심폐 지구력과 폭발적 대사 훈련을 위한 오픈 트랙',
    description:
      '25m 인조 슬레드 트랙과 무동력 트레드밀, 로잉·스키에르그를 일직선 동선으로 배치해 인터벌 세션 간 전환 지연을 없앴습니다.',
    area: '360 ㎡',
    ceiling: '4.2 m',
    capacity: '최대 22명',
    temp: '20.0°C 유지',
    images: [
      'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=1400&q=85',
    ],
    equipment: [
      { name: '25m 하이브리드 슬레드 트랙', count: '3레인' },
      { name: 'Concept2 RowErg & SkiErg', count: '각 8대' },
      { name: 'Woodway Curve 무동력 트레드밀', count: '6대' },
      { name: '실시간 심박 존 월 디스플레이', count: '전 구간 연동' },
    ],
  },
  {
    id: '2f',
    floor: '2F',
    name: 'Mobility & Pilates',
    tagline: '관절 가동성과 코어 정렬을 회복하는 저자극 스튜디오',
    description:
      '통창 자연광과 방음 목재 플로어를 적용해 호흡과 미세 근육 정렬에 집중하는 소규모 리포머·모빌리티 클래스를 운영합니다.',
    area: '290 ㎡',
    ceiling: '3.6 m',
    capacity: '최대 16명',
    temp: '22.0°C 유지',
    images: [
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1400&q=85',
    ],
    equipment: [
      { name: 'Balanced Body Allegro 2 Reformer', count: '10대' },
      { name: '3D 체형·보행 모션 캡처 존', count: '2실' },
      { name: '근막 이완·모빌리티 키트', count: '개인별 지급' },
      { name: '프라이빗 1:1 재활 룸', count: '3실' },
    ],
  },
  {
    id: '3f',
    floor: '3F',
    name: 'Recovery Lounge',
    tagline: '훈련의 완성을 책임지는 콘트라스트 테라피 & 휴식 공간',
    description:
      '고강도 트레이닝 직후 자율신경계를 안정시키는 9°C 콜드 플런지, 핀란드식 건식 사우나, 공기압 리커버리 부츠를 프라이빗하게 이용할 수 있습니다.',
    area: '310 ㎡',
    ceiling: '3.4 m',
    capacity: '최대 16명',
    temp: '23.0°C 유지',
    images: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1400&q=85',
    ],
    equipment: [
      { name: '9°C 항온 콜드 플런지 배스', count: '2조' },
      { name: '핀란드식 시더우드 건식 사우나', count: '남/여 각 1실' },
      { name: 'Normatec 3 다리 공기압 리커버리', count: '6세트' },
      { name: '프로틴·전해질 바 & 워크 라운지', count: '상시 운영' },
    ],
  },
];

export const INITIAL_SCHEDULE = [
  { id: 'gx-mon-1', day: '월', time: '07:00', duration: '50분', title: 'Foundational Strength', category: 'Strength', coach: '강도현', floor: 'B1 Lab', total: 10, spots: 3 },
  { id: 'gx-mon-2', day: '월', time: '12:10', duration: '45분', title: 'Zone 2 Engine', category: 'Conditioning', coach: '박민준', floor: '1F Arena', total: 12, spots: 5 },
  { id: 'gx-mon-3', day: '월', time: '19:00', duration: '50분', title: 'Spine & Hip Mobility', category: 'Mobility', coach: '이서연', floor: '2F Studio', total: 10, spots: 2 },
  { id: 'gx-mon-4', day: '월', time: '20:30', duration: '40분', title: 'Breath & Cold Contrast', category: 'Recovery', coach: '정하윤', floor: '3F Lounge', total: 8, spots: 4 },

  { id: 'gx-tue-1', day: '화', time: '07:30', duration: '50분', title: 'Upper Push / Pull Lab', category: 'Strength', coach: '강도현', floor: 'B1 Lab', total: 10, spots: 4 },
  { id: 'gx-tue-2', day: '화', time: '18:30', duration: '50분', title: 'Threshold Intervals', category: 'Conditioning', coach: '박민준', floor: '1F Arena', total: 12, spots: 1 },
  { id: 'gx-tue-3', day: '화', time: '20:00', duration: '50분', title: 'Reformer Core Precision', category: 'Mobility', coach: '이서연', floor: '2F Studio', total: 8, spots: 0 },

  { id: 'gx-wed-1', day: '수', time: '07:00', duration: '50분', title: 'Lower Body Power', category: 'Strength', coach: '강도현', floor: 'B1 Lab', total: 10, spots: 5 },
  { id: 'gx-wed-2', day: '수', time: '12:10', duration: '45분', title: 'Metabolic Erg Circuit', category: 'Conditioning', coach: '박민준', floor: '1F Arena', total: 12, spots: 6 },
  { id: 'gx-wed-3', day: '수', time: '19:30', duration: '45분', title: 'Deep Fascia Release', category: 'Recovery', coach: '정하윤', floor: '3F Lounge', total: 8, spots: 3 },

  { id: 'gx-thu-1', day: '목', time: '07:30', duration: '50분', title: 'Barbell Technique Clinic', category: 'Strength', coach: '강도현', floor: 'B1 Lab', total: 8, spots: 2 },
  { id: 'gx-thu-2', day: '목', time: '19:00', duration: '50분', title: 'Athletic Sled & Sprint', category: 'Conditioning', coach: '박민준', floor: '1F Arena', total: 12, spots: 4 },
  { id: 'gx-thu-3', day: '목', time: '20:30', duration: '50분', title: 'Shoulder Alignment', category: 'Mobility', coach: '이서연', floor: '2F Studio', total: 10, spots: 5 },

  { id: 'gx-fri-1', day: '금', time: '07:00', duration: '50분', title: 'Full Body Hypertrophy', category: 'Strength', coach: '강도현', floor: 'B1 Lab', total: 10, spots: 3 },
  { id: 'gx-fri-2', day: '금', time: '18:30', duration: '50분', title: 'Friday Hybrid Engine', category: 'Conditioning', coach: '박민준', floor: '1F Arena', total: 12, spots: 2 },
  { id: 'gx-fri-3', day: '금', time: '20:00', duration: '45분', title: 'Down-Regulation Recovery', category: 'Recovery', coach: '정하윤', floor: '3F Lounge', total: 8, spots: 4 },

  { id: 'gx-sat-1', day: '토', time: '09:30', duration: '60분', title: 'Weekend Team Conditioning', category: 'Conditioning', coach: '박민준', floor: '1F Arena', total: 14, spots: 5 },
  { id: 'gx-sat-2', day: '토', time: '11:00', duration: '50분', title: 'Total Mobility Flow', category: 'Mobility', coach: '이서연', floor: '2F Studio', total: 10, spots: 3 },
  { id: 'gx-sat-3', day: '토', time: '14:00', duration: '45분', title: 'Sauna & Plunge Protocol', category: 'Recovery', coach: '정하윤', floor: '3F Lounge', total: 8, spots: 2 },

  { id: 'gx-sun-1', day: '일', time: '10:00', duration: '50분', title: 'Sunday Reset Pilates', category: 'Mobility', coach: '이서연', floor: '2F Studio', total: 10, spots: 4 },
  { id: 'gx-sun-2', day: '일', time: '11:30', duration: '50분', title: 'Active Recovery Lab', category: 'Recovery', coach: '정하윤', floor: '3F Lounge', total: 8, spots: 5 },
];

export const COACHES = [
  {
    id: 'kang',
    name: '강도현',
    role: 'Head of Strength',
    specialty: '스트렝스 · 속도 기반 트레이닝(VBT)',
    experience: '경력 11년',
    photo: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=85',
    quote: '무게를 올리기 전에 움직임의 반복 가능성부터 측정합니다.',
    bio: '전 국가대표 역도 상비군 트레이너 출신으로, 바벨 역학과 부상 없는 점진적 과부하 설계를 전문으로 합니다. 모든 회원의 리프팅 속도와 관절 가동 범위를 데이터로 기록해 정체기를 돌파합니다.',
    credentials: [
      'NSCA-CSCS (미국체력관리학회 공인)',
      'EXOS Performance Specialist',
      '스포츠의학 석사 (연세대학교)',
    ],
  },
  {
    id: 'lee',
    name: '이서연',
    role: 'Mobility & Pilates Director',
    specialty: '체형 정렬 · 재활 필라테스',
    experience: '경력 9년',
    photo: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=85',
    quote: '통증 없는 관절이 결국 가장 높은 퍼포먼스를 만듭니다.',
    bio: '물리치료사 면허를 기반으로 데스크 워크로 무너진 경추·고관절 정렬을 회복시키고, 웨이트 트레이닝의 가동 범위를 넓히는 통합 모빌리티 프로토콜을 설계합니다.',
    credentials: [
      '보건복지부 물리치료사 면허',
      'Balanced Body Master Instructor',
      'FMS Level 2 기능성 움직임 평가',
    ],
  },
  {
    id: 'park',
    name: '박민준',
    role: 'Conditioning Lead',
    specialty: '심폐 지구력 · 하이브리드 퍼포먼스',
    experience: '경력 8년',
    photo: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85',
    quote: '숨이 차는 순간에도 페이스와 심박을 통제할 수 있어야 합니다.',
    bio: '트라이애슬론·하이록스(HYROX) 엘리트 코칭 경험을 바탕으로, 심박 존(Zone 2–5) 기반의 유산소 엔진 강화와 고강도 대사 컨디셔닝 프로그램을 이끕니다.',
    credentials: [
      'ACSM-EP 운동생리사',
      'HYROX Performance Coach',
      'VO2max 대사 측정 분석 전문가',
    ],
  },
  {
    id: 'jung',
    name: '정하윤',
    role: 'Recovery & Longevity Specialist',
    specialty: '자율신경 회복 · 수면·호흡 프로토콜',
    experience: '경력 7년',
    photo: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=85',
    quote: '훈련은 자극일 뿐, 실제 성장은 회복 중에 일어납니다.',
    bio: '심박변이도(HRV) 데이터와 호흡 패턴을 분석해 고강도 세션 이후 신경계 피로를 빠르게 낮추는 콘트라스트 테라피(사우나·콜드 플런지) 및 리커버리 루틴을 지도합니다.',
    credentials: [
      'NASM-PES 퍼포먼스 전문가',
      'Oxygen Advantage 호흡 코치',
      '스포츠 영양 코칭 수료',
    ],
  },
];

export const MEMBERSHIPS = [
  {
    id: 'core',
    name: 'Core',
    subtitle: '체계적인 개인 웨이트와 컨디셔닝에 집중하는 기본 멤버십',
    monthly: 240000,
    featured: false,
    cta: 'Core 시작하기',
    benefits: [
      'B1 Strength Lab & 1F Arena 상시 이용',
      '월 1회 3D 체형·인바디 정밀 리포트',
      '개인 전용 락커 및 운동복·타월 제공',
      '전용 앱을 통한 실시간 혼잡도 확인',
    ],
  },
  {
    id: 'all-access',
    name: 'All-Access',
    subtitle: '전 층 시설과 GX 클래스, 리커버리 라운지를 모두 포함한 대표 플랜',
    monthly: 360000,
    featured: true,
    cta: 'All-Access 선택',
    benefits: [
      'B1–3F 전 공간 무제한 이용 (사우나·콜드 플런지 포함)',
      '주간 GX 클래스 무제한 예약 (우선 대기)',
      '격주 체성분·HRV 회복 지표 트래킹',
      '월 2회 게스트 패스 및 발렛 파킹 2시간 무료',
    ],
  },
  {
    id: 'private-black',
    name: 'Private Black',
    subtitle: '전담 코치 매칭과 월 8회 1:1 세션이 통합된 시그니처 멤버십',
    monthly: 890000,
    featured: false,
    cta: 'Private 상담 예약',
    benefits: [
      'All-Access 전체 혜택 및 최우선 예약권',
      '월 8회 1:1 전담 코치 퍼스널 트레이닝',
      '전용 고정 개인 락커 & 세탁 컨시어지',
      '분기별 VO2max·VBT 퍼포먼스 정밀 진단',
    ],
  },
];

export const COMPARISON_ROWS = [
  { feature: 'B1 Strength & 1F Conditioning', core: '무제한', allAccess: '무제한', black: '무제한' },
  { feature: '2F Mobility & GX 클래스', core: '회당 별도', allAccess: '무제한', black: '무제한 (우선 예약)' },
  { feature: '3F Recovery (사우나·콜드 플런지)', core: '월 2회 체험', allAccess: '무제한', black: '무제한 + 프라이빗 룸' },
  { feature: '1:1 퍼스널 트레이닝', core: '선택 추가', allAccess: '10% 우대', black: '월 8회 포함' },
  { feature: '정밀 측정 리포트 (3D·HRV)', core: '월 1회', allAccess: '격주 1회', black: '상시 전담 관리' },
  { feature: '발렛 파킹 지원', core: '1시간 무료', allAccess: '2시간 무료', black: '전 시간 무료' },
];

export const FAQS = [
  {
    q: '첫 방문 시 무료 체험이나 공간 투어가 가능한가요?',
    a: '네. 상단 체험 예약 버튼을 통해 1:1 공간 투어와 30분 기초 움직임 측정 세션을 예약하실 수 있습니다. 예약 후에도 내 예약 메뉴에서 자유롭게 일정을 변경하거나 취소할 수 있습니다.',
  },
  {
    q: '운동복과 세면도구, 신발을 따로 챙겨야 하나요?',
    a: '프리미엄 기능성 운동복, 양말, 타월, 어메니티가 매일 제공됩니다. 실내 전용 운동화만 지참해 주시면 되며, Private Black 회원은 전용 고정 락커에 보관하실 수 있습니다.',
  },
  {
    q: '연간 멤버십 결제 시 휴회(홀딩) 규정은 어떻게 되나요?',
    a: '연간 플랜은 15% 할인 혜택과 함께 연 최대 60일(최소 7일 단위)까지 무료 홀딩이 가능합니다. 해외 출장이나 부상 시 컨시어지를 통해 즉시 반영됩니다.',
  },
  {
    q: 'GX 클래스는 몇 시간 전까지 예약 및 취소가 가능한가요?',
    a: '수업 시작 1시간 전까지 자유롭게 예약 및 취소가 가능하며, 취소 즉시 대기 중인 회원에게 잔여석이 실시간으로 반영됩니다.',
  },
  {
    q: '주차는 어떻게 이용할 수 있나요?',
    a: 'SOLID 빌딩 정문 발렛 부스를 통해 편리하게 입차하실 수 있으며, 멤버십 등급에 따라 1시간부터 전 시간 무료 발렛 혜택을 제공합니다.',
  },
];

export const CASE_STUDY_SWATCHES = [
  { name: 'Primary Action', token: '--color-primary', hex: '#0071e3', lightText: true },
  { name: 'Dark Canvas', token: '--color-canvas-dark', hex: '#000000', lightText: true },
  { name: 'Fog Canvas', token: '--color-canvas', hex: '#f5f5f7', lightText: false },
  { name: 'Surface', token: '--color-surface', hex: '#ffffff', lightText: false },
  { name: 'Foreground', token: '--color-foreground', hex: '#1d1d1f', lightText: true },
  { name: 'Muted', token: '--color-muted', hex: '#6e6e73', lightText: true },
  { name: 'Secondary', token: '--color-secondary', hex: '#515154', lightText: true },
  { name: 'Light Link', token: '--color-link', hex: '#0066cc', lightText: true },
  { name: 'Dark Link', token: '--color-link-dark', hex: '#2997ff', lightText: true },
  { name: 'Hairline Border', token: '--color-border', hex: '#d2d2d7', lightText: false },
];
