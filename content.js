/* =====================================================================
   PORTFOLIO TEMPLATE — content.js
   ---------------------------------------------------------------------
   이 파일 하나만 고치면 사이트 전체 내용이 바뀝니다.
   index.html은 건드리지 않아도 됩니다.

   · 문자열은 '작은따옴표' 안에 씁니다. 문장 안에 ' 가 필요하면 ’ 를 쓰세요.
   · 항목 끝의 쉼표(,)를 지우지 마세요.
   · 이미지 경로는 img/ 폴더 기준입니다. (예: 'img/logo.png')
   · works의 imgs에는 확장자 없이 이름만 씁니다. (img/d1-1.jpg → 'd1-1')
   ===================================================================== */

window.SITE = {

  /* ---------- 1. 기본 정보 ---------- */
  brand: {
    name:  'CHIF',            // 인트로·세로 띠 등에 쓰이는 브랜드명
    person:'CHIF STUDIO',           // About 창 제목에 쓰이는 이름
    logo:  'img/logo.png',        // 검정 로고 PNG(투명 배경). 어두운 화면에서는 자동으로 흰색 반전
    title: 'CHIF(치프)',// 브라우저 탭 제목
    copyright: '© 2026 Chif design'
  },

  location: {
    timezone: 'Asia/Seoul',       // 오른쪽 위 시계 기준 (예: 'Europe/Paris', 'America/New_York')
    label:    'Asia / Seoul',     // 시계 옆에 표시되는 문구
    basedIn:  'Seoul, Korea'      // Contact 창에 표시
  },

  contact: {
    email:     'chif@chiftoform.com',
    instagram: 'https://www.instagram.com/chif_design/',   // 비우면('') 인스타 버튼이 숨겨집니다
    instagramHandle: '@chif_design'
  },

  /* ---------- Contact 문의 폼 ----------
     submit: 'mailto' — 메일 앱으로 문의 내용을 보냅니다.
     formEndpoint가 있으면 그 URL로 POST(Formspree 등)합니다. */
  inquiry: {
    title: '브랜드 디자인 / 협업 문의',
    services: [
      '브랜드 전략 · 아이덴티티 · 패키지 · 2D·3D 비주얼 · 캠페인 · 공간·VMD',
      '브랜딩 · 모션 그래픽'
    ],
    submit: 'mailto',
    formEndpoint: '',
    privacyTitle: '개인정보 수집·이용 동의',
    privacyHtml: [
      '<h3>수집 항목</h3>',
      '<p>브랜드/프로젝트명, 이메일, 예산, 의뢰 내용.</p>',
      '<h3>수집 목적</h3>',
      '<p>프로젝트 문의 응대, 협업 가능 여부 확인, 견적·일정 안내.</p>',
      '<h3>보유 기간</h3>',
      '<p>문의 처리 완료 후 1년, 또는 관련 법령이 정한 기간. 동의 철회 시 지체 없이 파기합니다.</p>',
      '<h3>동의 거부</h3>',
      '<p>동의를 거부하실 수 있으나, 이 경우 문의 접수가 어렵습니다.</p>'
    ].join(''),
    successMailto: '메일 앱이 열리면 내용을 확인한 뒤 전송해 주세요.',
    successEndpoint: '문의가 접수되었습니다. 빠르게 회신드리겠습니다.',
    errorIncomplete: '필수 항목을 모두 입력하고 개인정보 수집에 동의해 주세요.',
    errorEmail: '올바른 이메일 주소를 입력해 주세요.'
  },

  /* ---------- 2. 섹션 이름·포인트 색 ----------
     키(consulting / strategy / design)는 화면 레이아웃 종류라서 바꾸지 말고,
     label만 원하는 이름으로 바꾸세요. (예: 'Work', 'Lab', 'Archive')
       consulting → 흰 배경 About. 왼쪽 제목, 오른쪽 영문·한글
       strategy   → 가로 카드 슬라이더 + 정보 창
       design     → 스크롤 리스트 / 썸네일 그리드                      */
  navLabel: '',
  sections: {
    selected:   { label: 'Featured', color: '#ff5a1f' },
    design:     { label: 'Work',     color: '#e3337f' },
    consulting: { label: 'About', color: '#ff5a1f' }
  },

  /* ---------- 3. 인트로(플래시) 페이지 ---------- */
  intro: {
    enabled: true,                       // false면 인트로 없이 바로 시작
    topCenter: '',
    hint: '',
    // 슬래시(/) 양옆에 번갈아 나오는 단어 쌍. 왼쪽 단어가 섹션 label과 같으면 왼쪽 아래 섹션 표시가 켜집니다.
    pairs: [
      ['CHIF',     'Studio'],
      ['About',    'Chance encounters'],
      ['About',    'Shared imagination'],
      ['Featured', 'Selected projects'],
      ['Work',     'Brand identity'],
      ['Work',     'Motion'],
      ['Seoul',     '2026']
    ],
    finalRight: 'Enter'                  // 100%가 되면 '브랜드명 / Enter'로 바뀝니다
  },

  /* ---------- 4. 첫 화면(About 섹션) 문구 ---------- */
  consulting: {
    title: 'Who we are.',
    lead: 'CHIF is a brand and design studio. Our work begins with chance encounters that grow into relationships, and the ideas from those connections take shape as something new.',
    leadSub: '치프(CHIF)는 치프 디자인으로 우연한 만남에서 인연을 맺고, 그 안에서 시작된 상상들이 모여 새로운 형태를 만들어가는 브랜드 디자인 스튜디오입니다.',
    howTitle: 'How To Works.',
    canTitle: 'We Can Do.',
    partnersTitle: 'Partners that\nbelieve in us.',
    partnersEn: 'These are the clients who build a brand with us, from the first identity to the channels that follow.',
    partnersKo: '브랜드의 방향과 아이덴티티를 함께 만들고, 론칭과 확장을 이어가는 클라이언트입니다.',
    // 클라이언트 심볼은 img/clients/01.svg, 02.png … 파일만 넣으면 번호 순으로 자동 배치됩니다. 지원 확장자: svg, png, webp, jpg.
    miniLines: ['CHIF<br>Brand &amp; Design Studio'],
    can: [
      { title:'Brand Strategy', kicker:'전략 · 설계', items:[
        '브랜드 포지셔닝과 핵심 메시지 정립',
        '네이밍과 브랜드 콘셉트 개발',
        '브랜드와 서브브랜드 간 관계 설계'
      ]},
      { title:'Design Practice', kicker:'디자인 · 제작', items:[
        '브랜드 아이덴티티와 패키지 디자인',
        '아트디렉션과 2D·3D 비주얼 제작',
        '팝업·전시 공간과 VMD 디자인'
      ]},
      { title:'New Brands', kicker:'브랜드 론칭', text:'첫 아이디어에 이름을 붙이고 브랜드 아이덴티티를 설계합니다. 패키지부터 론칭 캠페인까지, 브랜드가 고객을 처음 만나는 장면을 함께 만듭니다.' },
      { title:'Growing Brands', kicker:'브랜드 확장', text:'브랜드 고유의 개성을 살려 새로운 제품과 채널에 맞는 디자인 기준을 세웁니다. 브랜드 팀이 이 기준을 일관되게 적용할 수 있도록 가이드와 템플릿을 만듭니다.' }
    ],
    whoTitle: 'Brand Development',
    who:      '브랜드의 방향과 아이덴티티를 설계하고, 2D·3D 비주얼과 캠페인, <br>공간을 통해 새로운 브랜드의 론칭과 기존 브랜드의 확장을 함께합니다.',
    services: ['Branding', '2D & 3D Visuals', 'Campaign Direction', 'Space & VMD'],
    servicePrefix: '',                  // C01. C02. … 처럼 번호 앞에 붙는 글자
    segments: [
      ['New brand',     '네이밍과 첫 아이덴티티가 필요한 런칭 단계의 브랜드.'],
      ['Growing brand', '채널이 늘어나며 비주얼 기준을 다시 세워야 하는 브랜드.'],
      ['In-house team', '디자인 파트의 역할과 협업 구조를 정리해야 하는 팀.'],
      ['In-house team', '디자인 파트의 역할과 협업 구조를 정리해야 하는 팀.']
    ],
    casesTitle:  'Beauty',        // 이 섹션(consulting) 작업 목록 제목
    fieldsTitle: 'Fields of practice',   // 비우면 아래 목록이 숨겨집니다
    fields: [
      ['Brand Strategy', '브랜드 전략 구조 설계'],
      ['Brand Guide',    '브랜드·비주얼 가이드 수립과 개정'],
      ['Visual System',  '멀티브랜드 통합 시각 체계']
    ],
    bgColors: ['#5c5a55', '#7a4a44', '#4f5560']   // 카드 뒤 블러 배경 색 3개
  },

  /* ---------- 5. About 창 ---------- */
  about: {
    headline: 'Chance / Imagination / Form',
    text: '우연한 만남에서 시작된 각자의 상상을 모아 브랜드의 이름, 이미지, 공간에 새로운 형태를 부여합니다.',
    rows: [
      ['About',    'CHIF의 철학과 작업 방식'],
      ['Featured', '선별한 프로젝트의 배경과 디자인 과정'],
      ['Work',     '브랜딩·그래픽·모션 프로젝트 아카이브']
    ],
    image: 'img/about.jpg',              // 이력서·포스터 이미지. 비우면 숨겨집니다

    /* (선택) 두 번째 탭: 연도별 기록. 쓰지 않으려면 record: null 로 두세요. */
    record: {
      tab: 'Record',
      headline: 'Five years of <i>work</i> that stayed.',
      footnote: '2022 — 2026 · 한 줄 요약을 쓰세요.',
      stats: [ ['years','Years'], ['items','Projects'], ['new','First built'] ],
      years: [
        { y:'2024', label:'한 해를 요약하는 제목', marks:['승진', '수상'], items:[
          { n:'프로젝트 이름', p:'해결한 문제', s:'결과·성과를 한두 문장으로.', c:'Brand System', nw:1 },
          { n:'프로젝트 이름', p:'해결한 문제', s:'결과·성과를 한두 문장으로.', c:'Design' }
        ]},
        { y:'2025', label:'한 해를 요약하는 제목', marks:[], items:[
          { n:'프로젝트 이름', p:'해결한 문제', s:'결과·성과를 한두 문장으로.', c:'Operation', nw:1 }
        ]}
      ]
    }
  },

  contactHeadline: '브랜드 디자인 / 협업 문의',

  /* ---------- 6. (선택) Featured 카드 세로 띠에 넣을 클라이언트 로고 ----------
     client 이름에 키워드가 들어가면 브랜드명 대신 이 로고(세로로 돌린 PNG)가 들어갑니다. */
  stripLogos: {
    // 'ClientName': 'img/client-logo-vertical.png'
  },

  /* ---------- 7. 작업 목록 ----------
     id     : 영문·숫자·하이픈만 (주소 #id 로 쓰임, 겹치면 안 됨)
     sec    : 'consulting' | 'strategy' | 'design'  (어느 섹션에 보일지)
     tag    : design 섹션 필터 이름 (예: 'Branding', 'Poster')
     featured : Work에만. 'Beauty', 'F&B', 'Ent.', 'LifeStyle' 중 하나. 적으면 Featured 목록에 들어갑니다. 비우면 Featured에는 나오지 않습니다.
                Drive/img 미디어는 Featured/NN_ProjectName/ 아래(권장). 예) Featured/01_COSMAX/F_01_01-thumb.jpg. 예전 장르 폴더(Beauty/F&B/Ent/LifeStyle)도 아직 읽습니다.
                한 프로젝트는 01-01부터 01-20까지 읽습니다. 01.jpg, 01-1.jpg 도 첫 장으로 읽습니다. 없는 번호는 건너뛰고 페이지에 빈 칸을 만들지 않습니다.
                Featured 표시 순서: 파일명 앞에 F_NN 을 붙이면 NN 순으로 정렬됩니다. 예) Featured/01_COSMAX/F_01_01-thumb.jpg · F_01-06-01.jpg
                F_ 가 없으면 프로젝트 폴더 번호(NN_) 또는 Work 슬롯 번호 순입니다. 장르 라벨은 works[].featured 필드입니다.
                Work 썸네일은 01-thumb.jpg 입니다. 프로젝트 페이지에는 들어가지 않습니다. 썸네일과 -main 이 같이 있으면 Work 목록은 썸네일을 보여주고, 마우스를 올리면 -main 을 재생합니다.
                메인 영상은 파일명에 -main 이 들어갑니다. 01-03-main.mp4 는 프로젝트 페이지의 3번이자, Work 호버와 Featured에서 재생되는 영상입니다. Featured는 썸네일을 쓰지 않고 -main 을 재생합니다. 01-main.mp4 만 있으면 호버 영상이고 페이지에는 나오지 않습니다.
                프로젝트 페이지에는 01-01부터 01-20까지 나옵니다. 예전 이미지 목록은 폴더 파일이 있으면 섞이지 않습니다. 공개 사이트는 img/catalog.json 목록만 읽고, 없는 파일을 하나씩 확인하지 않습니다.
     title, sub, client, year : 제목·부제·클라이언트·연도
     imgs   : 이미지 이름 배열. 첫 장이 썸네일. 비우면 글자 커버가 나옵니다.
     video  : (선택) 'd/xxx.mp4' — 카드에서 자동 반복 재생, 뷰어 첫 장
     poster : (선택) 영상 정지 화면 이미지 (확장자 포함)
     desc   : 설명 문단 배열
     meta   : 오른쪽 정보 (키: 값). 링크도 넣을 수 있어요.

     이미지 권장 사이즈
       consulting : 가로 1600px 이상 (블러 배경 + 뷰어)
       strategy   : 3:2 — 2400×1600px
       design     : 16:9 — 1920×1080px
       용량        : 장당 300–600KB(JPG) 권장                           */
  works: [
    // ---------- consulting ----------
    { id:'project-one', sec:'consulting', title:'Project One', sub:'Brand concept · Naming', client:'Personal work', year:'2025',
      imgs:['c1-1','c1-2'],
      desc:['프로젝트 설명 첫 문단.', '두 번째 문단이 필요하면 이렇게 이어서 씁니다.'],
      meta:{ Scope:'Naming, Identity, Web', Link:'<a class="hov" href="https://example.com" target="_blank" rel="noopener">example.com ↗</a>' } },
    { id:'project-two', sec:'consulting', title:'Project Two', sub:'Space brand', client:'Personal work', year:'2024',
      imgs:['c2-1','c2-2'], desc:['프로젝트 설명.'], meta:{ Scope:'Concept, Identity' } },
    { id:'project-three', sec:'consulting', title:'Project Three', sub:'Furniture brand', client:'Personal work', year:'2023',
      imgs:['c3-1','c3-2'], desc:['프로젝트 설명.'], meta:{ Scope:'Visual system' } },

    // ---------- strategy ----------
    { id:'Beauty', sec:'strategy', title:'Beauty', sub:'Branding · Packaging · 2D & 3D Visuals · Campaign · VMD', client:'Client', year:'2022 — 2026',
      imgs:['s1-1','s1-2'], desc:['<br><br>skin1004 <br>commonlabs'], meta:{} },
    { id:'F&B', sec:'strategy', title:'Food & Beverage', sub:'Advertising · Campaign', client:'Client', year:'2025',
      imgs:['s2-1'], desc:['<br><br>Bar IN YEON'], meta:{ Format:'OOH, Key visual' } },
    { id:'Life Style', sec:'strategy', title:'Life Style', sub:'Product', client:'Client', year:'2026',
      imgs:['s3-1'], desc:['제안 설명.'], meta:{ Scope:'Product concept' } },
    { id:'Entertainment', sec:'strategy', title:'Entertainment', sub:'No image yet', client:'Client', year:'2026',
      imgs:[], desc:['이미지가 없으면 회색 카드로 표시됩니다.'], meta:{} },

    // ---------- design ----------
    // 각 작업은 첫 번째 JPG와 같은 이름의 MP4를 자동으로 찾습니다.
    // 예: img/d1-1.mp4 (H.264) → 첫 번째 Design 작업의 리스트·그리드·상세 영상.
    // MP4가 없으면 img/d1-1.jpg를 사용합니다. imgs에는 확장자를 쓰지 마세요.
    // 두 번째~여섯 번째 작업: d2-1.mp4, d3-1.mp4, d4-1.mp4, d5-1.mp4, d6-1.mp4.
    // 영상 자동 선택은 함께 제공한 index.html에서 실행됩니다.
    { id:'design-one',   sec:'design', featured:'Beauty', tag:'3D motion', title:'COSMAX', sub:'Mineral Sunscreen Visualization', client:'COSMAX', year:'2026.09', imgs:['d1-1','d1-2'], desc:['코스맥스의 수분 기반 미네랄 선크림이 피부 본연의 톤을 살리는 과정을 3D 모션으로 표현했습니다. 성분 입자의 구조에서 시작해 한 방울의 크림이 피부 위에 퍼지는 장면으로 이어지며, 기존 미네랄 선크림의 백탁을 개선한 포뮬러의 투명한 마무리감을 보여줍니다.'], meta:{ Format:'3D Animation, Formulation Visualization' } },
    // Featured #02 (after COSMAX). mediaSlot keeps existing Featured folder numbers unchanged.
    { id:'design-twentyone', sec:'design', mediaSlot:21, featured:'Beauty', tag:'3D motion', title:'SkinCeuticals — A.G.E', sub:'Interrupter Advanced', client:'SkinCeuticals', year:'2026', imgs:[], desc:['3D Product Film'], meta:{ Format:'3D Product Film' } },
    // Featured #03 (after SkinCeuticals).
    { id:'design-twentytwo', sec:'design', mediaSlot:22, featured:'Beauty', tag:'3D motion', title:'LG Pra.L', sub:'Beneath the surface', client:'LG Pra.L', year:'', imgs:[], desc:['3D Product Film'], meta:{ Format:'3D Product Film' } },
    // Featured #04 (after LG Pra.L).
    { id:'design-twentythree', sec:'design', mediaSlot:23, featured:'Beauty', tag:'3D motion', title:'GLOW M', sub:'Hyper Glow Shot', client:'GLOW M', year:'', imgs:[], desc:['GLOW M의 HYPER GLOW SHOT이 피부의 여러 깊이에 동시에 작용하며 필요한 곳에 에너지를 정밀하게 전달하는 과정을 3D 모션으로 표현했습니다. 디바이스 헤드에서 시작된 에너지가 피부 속과 겉을 함께 케어하는 장면으로 이어지며, 시간이 지날수록 탄탄하게 조여지는 피부와 개선된 탄력, 매끄러운 피부결을 보여줍니다.'], meta:{ Format:'3D Animation, Product Visualization' } },
    // Featured #05. Keep id design-seven for stable project.html?id= URLs.
    { id:'design-seven', sec:'design', featured:'Beauty', tag:'Branding', title:'SKIN1004', sub:'Lab In Nature Visual film', client:'Client B', year:'2026.12', imgs:['d7-1','d7-2'], desc:['짧은 설명.'], meta:{ Format:'Poster' } },
    // Featured #06. Keep id design-five for stable project.html?id= URLs.
    { id:'design-five',  sec:'design', featured:'LifeStyle', tag:'3D motion', title:'NO力 STUDIO', sub:'NO力 Studio Brand Film', client:'NO力 Studio', year:'2026.01', imgs:['d5-1','d5-2','d5-3','d5-4','d5-5'], desc:['소리와 스타일을 담은 청각 보조 기기 브랜드 ‘노력 스튜디오’의 필름 영상.'], meta:{ Format:'Brand Identity · Motion Design · Brand Film' } },
    // Featured #07. Keep id design-three for stable project.html?id= URLs.
    { id:'design-three', sec:'design', featured:'Beauty', tag:'Uncategorized', title:'Belfry Whiskey', sub:'3D Product Film', client:'—', year:'2026.01', imgs:['d3-1'], desc:['3D Product Film'], meta:{ Format:'—' } },
    // Featured #08. Keep id design-four for stable project.html?id= URLs.
    { id:'design-four',  sec:'design', featured:'F&B', tag:'Uncategorized', title:'MO:RE', sub:'3D Product Film', client:'—', year:'2026.01', imgs:['d4-1'], desc:['3D Product Film'], meta:{ Format:'—' } },
    // Featured #09. Keep id design-two for stable project.html?id= URLs.
    { id:'design-two',   sec:'design', featured:'Beauty', tag:'Editorial', title:'SKIN1004', sub:'New York Campaign', client:'Client D', year:'2026.06', imgs:['d2-1','d2-2','d2-3','d2-4','d2-5','d2-6','d2-7'], desc:['짧은 설명.'], meta:{ Format:'Editorial' } },
    { id:'design-six',   sec:'design', featured:'Beauty', tag:'Web Design', title:'COMMONLABS', sub:'Key Visual & Web Design', client:'commonlabs', year:'2024.02', imgs:['d6-1','d6-2','d6-3','d6-4','d6-5'], desc:['커먼랩스 브랜드 비주얼과 웹사이트 디자인.'], meta:{ Format:'Brand Identity · Key Visual · Web Design' } },
    // Work 11–22. '—'는 실제 부제·클라이언트·연도·형식으로 교체하세요.
    // 대표 미디어는 img/d번호-1.jpg 또는 같은 이름의 MP4를 사용합니다.
    { id:'design-eight', sec:'design', featured:'Ent.', tag:'Branding', title:'SM ENT RIIZE <br>GET A GUITAR POP-UP', sub:'Album Package & Goods Design', client:'SM Entertainment', year:'2023.05', imgs:['d8-1','d8-2','d8-3','d8-4','d8-5'], desc:['공연 아이덴티티, 포스터, 아티스트 SNS 그래픽과 상세 페이지.'], meta:{ Format:'poster, social' } },
    { id:'design-nine', sec:'design', featured:'LifeStyle', tag:'Branding', title:'NO力 STUDIO', sub:'NO力 Studio Branding', client:'NO力 STUDIO', year:'2026.01', imgs:['d9-1','d9-2','d9-3','d9-4','d9-5'], desc:['짧은 설명.'], meta:{ Format:'—' } },
    { id:'design-ten', sec:'design', featured:'LifeStyle', tag:'Branding', title:'The Nostalgia Hotel', sub:'Hotel Brand Identity', client:'The Nostalgia Hotel', year:'2024.09', imgs:['d10-1','d10-2','d10-3'], desc:['타향에서 고향을 그리워하는 이들을 위한 호텔. 향수(鄕愁)를 공간 경험으로 풀어 로고, 어메니티, 객실, 다이닝까지 브랜드 세계관을 설계했습니다.'], meta:{ Format:'Brand Identity · Amenity · Space Experience' } },
    { id:'design-eleven', sec:'design', featured:'F&B', tag:'Branding', title:'alotof', sub:'Dumpling Restaurant Brand Identity', client:'alotof', year:'2023.04', imgs:['d11-1','d11-2','d11-3','d11-4'], desc:['"다다익선"을 콘셉트로 한 아메리칸 차이니즈 덤플링 레스토랑 브랜드. 로고, 패키지, 웹사이트, 인쇄물까지 아이덴티티를 설계했습니다..'], meta:{ Format:'Brand Identity · Logo · Packaging · Web' } },
    { id:'design-twelve', sec:'design', featured:'Beauty', tag:'Campaign', title:'aiedo', sub:'Product Visual & Campaign', client:'aiedo', year:'2025.04', imgs:['d12-1','d12-2','d12-3','d12-4','d12-5'], desc:['핸드크림·필로우 미스트·탈취제 라인의 제품 비주얼과 캠페인 컷.'], meta:{ Format:'Product Visual · Campaign' } },
    { id:'design-thirteen', sec:'design', featured:'LifeStyle', tag:'Branding', title:'Sometimes FUNNYTURE', sub:'Furniture Select Shop Brand Identity', client:'Sometimes Funnyture', year:'2022.02', imgs:['d13-1','d13-2','d13-3'], desc:['"질서 속의 자유"를 그리드로 시각화한 가구 셀렉트숍 브랜드. 로고, 모바일·웹, 패키지, 옥외 적용까지 아이덴티티를 설계했습니다.'], meta:{ Format:'Brand Identity · Logo · Web · Package' } },
    { id:'design-fourteen', sec:'design', featured:'F&B', tag:'Branding', title:'Saahrang', sub:'Cafe Brand Identity', client:'—', year:'—', imgs:['d14-1'], desc:['짧은 설명.'], meta:{ Format:'—' } },
    { id:'design-fifteen', sec:'design', featured:'F&B', tag:'Branding', title:'Bar IN YEON', sub:'—', client:'—', year:'—', imgs:['d15-1'], desc:['짧은 설명.'], meta:{ Format:'—' } },
    { id:'design-sixteen', sec:'design', featured:'Ent.', tag:'Uncategorized', title:'Round and Round Vol.01', sub:'—', client:'—', year:'—', imgs:['d16-1'], desc:['짧은 설명.'], meta:{ Format:'—' } },
    { id:'design-seventeen', sec:'design', featured:'LifeStyle', tag:'Branding', title:'Dauspice', sub:'Apparel Brand Identity & Graphic', client:'Dauspice', year:'2023.03', imgs:['d17-1','d17-2','d17-3','d17-4','d17-5'], desc:['블랙레터 로고타입과 동전 엠블럼으로 브랜드 아이덴티티를 만들고, 티셔츠 그래픽과 룩북 비주얼까지 확장했습니다.'], meta:{ Format:'Logotype · Typeface · Emblem · Apparel Graphic · Lookbook' } },
    { id:'design-eighteen', sec:'design', featured:'F&B', tag:'Uncategorized', title:'Cookie Run Pop-up', sub:'Crepe Crash Pop-up store', client:'—', year:'—', imgs:['d18-1'], desc:['짧은 설명.'], meta:{ Format:'—' } },
    { id:'design-nineteen', sec:'design', featured:'LifeStyle', tag:'Uncategorized', title:'Yune', sub:'Symbol · BI · Season graphic', client:'—', year:'—', imgs:['d19-1'], desc:['짧은 설명.'], meta:{ Format:'—' } },
    // Slot 20 reserved / hidden staging (“추가하면 뒤에서부터”).
    // Drive may have Featured/20_* and sync assets into img/, but this row stays empty
    // (featured:'', no title) so nothing appears in Featured Work or Work until opted in.
    { id:'design-twenty', sec:'design', featured:'', tag:'Uncategorized', title:'', sub:'', client:'', year:'', imgs:[], desc:[], meta:{} }
  ]
};

/* Portfolio interactions */
const C=window.SITE;
const SECTIONS=C.sections;
const WORKS=C.works.map(w=>Object.assign({imgs:[],desc:[],meta:{},sub:'',client:'',year:'—'},w));
/* ========================================================= */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const mobile=()=>innerWidth<=820, pad=n=>String(n).padStart(2,'0');
const bySec=k=>WORKS.filter(w=>w.sec===k);
const FILE_CATS=[['Beauty','Beauty'],['F&B','F&B'],['Ent','Ent.'],['LifeStyle','LifeStyle']];
/** Drive/img project folders under Featured/ (media slot → folder name). Slot 20 staging omitted. */
const FEATURED_PROJECT_FOLDERS={
  1:'01_COSMAX',
  2:'02_SKIN1004_Concert_poster',
  3:'03_NO力_STUDIO_Brand_Film',
  4:'04_Belfry_Whiskey',
  5:'05_MO:RE',
  6:'06_SKIN1004_Magazine',
  7:'07_COMMONLABS',
  8:'08_SM_ENT_RIIZE_GET_A_GUITAR_POP-UP',
  9:'09_NO力_STUDIO_Branding',
  10:'10_The_Nostalgia_Hotel',
  11:'11_alotof',
  12:'12_aiedo',
  13:'13_Sometimes_FUNNYTURE',
  14:'14_Saahrang',
  15:'15_Bar_IN_YEON',
  16:'16_Round_and_Round_Vol.01',
  17:'17_Dauspice',
  18:'18_Cookie_Run_Pop-up',
  19:'19_Yune',
  21:'21_SkinCeuticals_AGE',
  22:'22_LG_PraL',
  23:'23_GLOW_M'
};
/** Slot 20 may sync from Drive (Featured/20_*) but must not show in Featured/Work UI. */
const HIDDEN_DESIGN_SLOTS=new Set([20]);
function isHiddenDesignSlot(n){return HIDDEN_DESIGN_SLOTS.has(Number(n));}
function categoryFromImage(name){
  const parts=String(name||'').replace(/\\/g,'/').split('/').filter(Boolean);
  const folder=(parts[0]||'').toLowerCase();
  if(folder==='featured')return '';
  if(folder==='beauty')return 'Beauty';
  if(folder==='f&b'||folder==='fnb')return 'F&B';
  if(folder==='ent'||folder==='ent.')return 'Ent.';
  if(folder==='lifestyle')return 'LifeStyle';
  return '';
}
function featuredGroup(w){
  const fromFile=categoryFromImage(w.imgs&&w.imgs[0]);
  if(fromFile)return fromFile;
  const v=String(w.featured||'').trim().toLowerCase().replace(/\.$/,'');
  if(v==='beauty')return 'Beauty';
  if(v==='f&b'||v==='fnb')return 'F&B';
  if(v==='ent'||v==='entertainment')return 'Ent.';
  if(v==='lifestyle')return 'LifeStyle';
  if(v==='featured')return 'Featured';
  if(w&&w.featuredOrder!=null)return String(w.featured||'Featured')||'Featured';
  const img0=String(w&&w.imgs&&w.imgs[0]||w&&w.thumb||'');
  if(/^featured\//i.test(img0.replace(/^img\//i,'')))return String(w.featured||'Featured')||'Featured';
  return '';
}
function workHasMedia(w){
  if(!w) return false;
  if(w.mainVideo||w.thumb||w.video) return true;
  if(w.mediaOrder&&w.mediaOrder.length) return true;
  return (w.imgs||[]).some(src=>String(src).includes('/'));
}
/** Work list number = position in the design list. Missing slots are skipped, not shown as blanks. */
function designWorkNum(w){
  const i=bySec('design').indexOf(w);
  if(i>=0) return i+1;
  const m=String(w&&w.id||'').match(/(\d+)\s*$/);
  return m?Number(m[1]):0;
}
/* A work with mediaSlot reads Featured media from that slot and takes its list
   position from the design array, so existing folder numbers stay put. */
const DESIGN_MEDIA_HOSTS=[];
const INSERTED_DESIGN_POSITIONS=[];
{
  const design=bySec('design');
  design.forEach((w,i)=>{
    if(!w.mediaSlot) return;
    DESIGN_MEDIA_HOSTS[w.mediaSlot-1]=w;
    INSERTED_DESIGN_POSITIONS.push(i+1);
  });
  let slot=0;
  design.forEach(w=>{
    if(w.mediaSlot) return;
    while(DESIGN_MEDIA_HOSTS[slot]) slot++;
    DESIGN_MEDIA_HOSTS[slot++]=w;
  });
}
function designMediaSlot(w){
  const i=DESIGN_MEDIA_HOSTS.indexOf(w);
  return i>=0?i+1:designWorkNum(w);
}
function isPublicDesignWork(w){
  if(!w) return false;
  if(w.id==='design-twenty') return false;
  if(isHiddenDesignSlot(designMediaSlot(w))) return false;
  return true;
}
/** Featured list number: F_NN from filenames when set, shifted past inserted works, else design position. */
function featuredSortKey(w){
  const o=Number(w&&w.featuredOrder);
  if(Number.isFinite(o)&&o>0&&!(w&&w.mediaSlot)){
    let key=o;
    for(const pos of INSERTED_DESIGN_POSITIONS) if(key>=pos) key++;
    return key;
  }
  return designWorkNum(w)||0;
}
function featuredOrdered(files=[],requireMedia=true){
  const base=requireMedia?inFeatured().filter(workHasMedia):inFeatured();
  return [...base,...files].sort((a,b)=>{
    const d=featuredSortKey(a)-featuredSortKey(b);
    return d||designWorkNum(a)-designWorkNum(b);
  });
}
const inFeatured=()=>bySec('design').filter(w=>isPublicDesignWork(w)&&featuredGroup(w));
/** Drive Featured order prefix: F_01_… / F_01-… / F_01.… */
function stripFeaturedOrderPrefix(nameNoExt){
  const m=String(nameNoExt||'').match(/^F_(\d+)(?:_|-|\.)?(.*)$/i);
  if(!m) return {order:null, rest:String(nameNoExt||'')};
  return {order:Number(m[1]), rest:m[2]};
}
function slotFromMediaRest(rest, order){
  const r=String(rest||'');
  const m=r.match(/^(\d{1,2})(?=$|[-_.])/);
  if(m) return Number(m[1]);
  if(order&&(/^(?:thumb|main)?$/i.test(r)||/^(?:thumb|main)(?:$|[-_.])/i.test(r))) return order;
  return null;
}
function normalizeMediaBody(rest, slot){
  const padSlot=String(slot).padStart(2,'0');
  let body=String(rest||'');
  if(!body) return padSlot;
  if(/^(?:thumb|main)(?:$|[-_.])/i.test(body)||/^(?:thumb|main)$/i.test(body)) return `${padSlot}-${body}`;
  return body;
}
function classifyMediaBody(body){
  const b=String(body||'');
  if(/^\d{1,2}-thumb$/i.test(b)) return {kind:'thumb'};
  if(/^\d{1,2}-main$/i.test(b)) return {kind:'main'};
  const fm=b.match(/^(\d{1,2})(?:-(\d{1,2}))?(-main)?$/i);
  if(!fm) return null;
  const frame=fm[2]?Number(fm[2]):1;
  if(frame<1||frame>20) return null;
  return {kind:'frame', frame, main:!!fm[3]};
}
const MEDIA_FILE_EXTS=new Set(['jpg','jpeg','png','webp','gif','mp4','webm','mov']);
const IMAGE_FILE_EXTS=new Set(['jpg','jpeg','png','webp','gif']);
function slotFromProjectFolder(folderName){
  const m=String(folderName||'').match(/^(\d{1,2})(?:_|-|$)/);
  return m?Number(m[1]):null;
}
function indexCatalogBySlot(catalogList){
  const folderMap=new Map(FILE_CATS.map(([prefix])=>[prefix.toLowerCase(),prefix]));
  const buckets=new Map();
  const ensure=(prefix,slot)=>{
    const key=`${prefix}::${slot}`;
    if(!buckets.has(key)) buckets.set(key,{prefix,slot,featuredOrder:null,thumbStem:'',mainStem:'',frames:new Map()});
    return buckets.get(key);
  };
  const ingest=(prefix, dirPrefix, file)=>{
    const dot=file.lastIndexOf('.');
    if(dot<0) return;
    const ext=file.slice(dot+1).toLowerCase();
    if(!MEDIA_FILE_EXTS.has(ext)) return;
    const name=file.slice(0,dot);
    const {order,rest}=stripFeaturedOrderPrefix(name);
    let slot=slotFromMediaRest(rest, order);
    if(!slot&&dirPrefix){
      const parts=String(dirPrefix).split('/').filter(Boolean);
      for(const part of parts){
        const fromFolder=slotFromProjectFolder(part);
        if(fromFolder){slot=fromFolder;break;}
      }
    }
    if(!slot) return;
    const body=normalizeMediaBody(rest, slot);
    const kind=classifyMediaBody(body);
    if(!kind) return;
    const bucket=ensure(prefix,slot);
    if(order!=null) bucket.featuredOrder=order;
    else if(bucket.featuredOrder==null) bucket.featuredOrder=slot;
    const stem=dirPrefix?`${dirPrefix}/${name}`:`${prefix}/${name}`;
    const isImage=IMAGE_FILE_EXTS.has(ext);
    const isVideo=!isImage;
    if(kind.kind==='thumb'){
      if(isImage) bucket.thumbStem=stem;
      return;
    }
    if(kind.kind==='main'){
      if(isVideo) bucket.mainStem=stem;
      return;
    }
    const frame=bucket.frames.get(kind.frame)||{stem:'',jpg:false,mp4:false};
    frame.stem=stem;
    if(isImage) frame.jpg=true;
    if(isVideo) frame.mp4=true;
    if(kind.main&&isVideo) bucket.mainStem=bucket.mainStem||stem;
    bucket.frames.set(kind.frame, frame);
  };
  for(const rel of catalogList){
    const norm=String(rel||'').replace(/^img\//i,'').replace(/\\/g,'/');
    const parts=norm.split('/').filter(Boolean);
    if(parts.length<2) continue;
    const top=parts[0];
    const topKey=top.toLowerCase();
    if(topKey==='featured'){
      // Featured/NN_Project/file  or Featured/file (flat fallback)
      const file=parts[parts.length-1];
      const dirPrefix=parts.slice(0,-1).join('/');
      ingest('Featured', dirPrefix, file);
      continue;
    }
    const prefix=folderMap.get(topKey);
    if(!prefix) continue;
    // Legacy genre folders: Beauty/file (and nested if any)
    const file=parts[parts.length-1];
    const dirPrefix=parts.slice(0,-1).join('/');
    ingest(prefix, dirPrefix, file);
  }
  return buckets;
}
function frameFromMediaSrc(src){
  const base=String(src||'').split('/').pop()||'';
  const stem=base.replace(/\.[^.]+$/,'');
  const {rest}=stripFeaturedOrderPrefix(stem);
  const m=String(rest).match(/^(\d{1,2})-(\d{1,2})(?:-main)?$/i);
  if(m) return Number(m[2]);
  const single=String(rest).match(/^(\d{1,2})(?:-main)?$/i);
  return single?1:null;
}
/** Stamp works[].mediaTitles (frame → label) onto mediaOrder items for project subsections. */
function applyMediaTitles(target){
  const titles=target&&target.mediaTitles;
  if(!titles||!target.mediaOrder||!target.mediaOrder.length) return;
  target.mediaOrder.forEach(item=>{
    const frame=frameFromMediaSrc(item.src);
    if(frame==null) return;
    const label=titles[frame]??titles[String(frame)];
    if(label) item.title=label;
  });
}
function applyBucketToWork(target, bucket, label){
  const items=[];
  for(let frame=1;frame<=20;frame++){
    const slot=bucket.frames.get(frame);
    if(!slot||!slot.stem) continue;
    if(slot.mp4) items.push({type:'video',src:`${slot.stem}.mp4`,poster:slot.jpg?`${slot.stem}.jpg`:''});
    else if(slot.jpg) items.push({type:'image',src:slot.stem});
  }
  const thumb=bucket.thumbStem?`${bucket.thumbStem}.jpg`:'';
  const markedMain=[...bucket.frames.values()].find(slot=>slot&&slot.mp4&&String(slot.stem).toLowerCase().endsWith('-main'));
  const firstVideo=items.find(item=>item.type==='video');
  const mainVideo=bucket.mainStem?`${bucket.mainStem}.mp4`:(markedMain?`${markedMain.stem}.mp4`:(firstVideo?firstVideo.src:''));
  if(items.length||thumb||mainVideo){
    // Featured/ project tree is storage only — keep genre from works[].featured.
    if(label&&label!=='Featured') target.featured=label;
    else if(!String(target.featured||'').trim()) target.featured=label||'Featured';
    target.mediaOrder=items;
    target.imgs=items.filter(item=>item.type==='image').map(item=>item.src);
    target.clips=items.filter(item=>item.type==='video').map(item=>item.src);
    target.video='';
    applyMediaTitles(target);
  }
  if(thumb) target.thumb=thumb;
  else delete target.thumb;
  if(mainVideo) target.mainVideo=mainVideo;
  else delete target.mainVideo;
  if(bucket.featuredOrder!=null) target.featuredOrder=bucket.featuredOrder;
  else delete target.featuredOrder;
  return {items, thumb, mainVideo};
}
function fileExists(url,catalog){
  if(catalog) return Promise.resolve(catalog.has(url.replace(/^img\//,'')));
  return fetch(url,{method:'HEAD',cache:'no-store'}).then(r=>r.ok).catch(()=>false);
}
function mediaImageSrc(stem){
  const base=String(stem||'').replace(/^img\//,'');
  const catalog=window.__mediaCatalog;
  if(catalog){
    for(const ext of ['jpg','jpeg','png','webp','gif']){
      if(catalog.has(`${base}.${ext}`)) return `img/${base}.${ext}`;
    }
  }
  return `img/${base}.jpg`;
}
let fileWorksPromise;
function discoverFileWorks(){
  if(!fileWorksPromise) fileWorksPromise=(async()=>{
    let catalogList=[];
    let catalog=null;
    try{
      const res=await fetch('img/catalog.json?v=154',{cache:'no-store'});
      if(res.ok){
        catalogList=await res.json();
        if(!Array.isArray(catalogList)) catalogList=[];
        catalog=new Set(catalogList);
        window.__mediaCatalog=catalog;
      }
    }catch(e){catalogList=[];catalog=null}
    const used=new Set(WORKS.flatMap(w=>w.imgs||[]));
    const found=[];
    const hosts=DESIGN_MEDIA_HOSTS;
    const labelOf=prefix=>FILE_CATS.find(([p])=>p===prefix)?.[1]||prefix;

    if(catalog&&catalogList.length){
      const buckets=indexCatalogBySlot(catalogList);
      const pickForSlot=n=>{
        const featured=buckets.get(`Featured::${n}`);
        if(featured) return {bucket:featured,label:'Featured'};
        for(const [prefix] of FILE_CATS){
          const legacy=buckets.get(`${prefix}::${n}`);
          if(legacy) return {bucket:legacy,label:labelOf(prefix)};
        }
        return null;
      };
      const seen=new Set();
      for(let n=1;n<=80;n++){
        if(isHiddenDesignSlot(n)){
          // Keep catalog assets for hidden staging slots, but never attach to UI hosts / orphans.
          const hidden=pickForSlot(n);
          if(hidden) seen.add(`${hidden.bucket.prefix}::${n}`);
          continue;
        }
        const hit=pickForSlot(n);
        if(!hit){
          if(n>=hosts.length) break;
          continue;
        }
        seen.add(`${hit.bucket.prefix}::${n}`);
        const {bucket,label}=hit;
        const num=String(n).padStart(2,'0');
        const host=hosts[n-1];
        if(host){
          applyBucketToWork(host, bucket, label);
          continue;
        }
        const seed={featured:label==='Featured'?'Featured':label};
        const {items, thumb, mainVideo}=applyBucketToWork(seed, bucket, label);
        if(!items.length||used.has(String(items[0].src||'').replace(/\.mp4$/,''))) continue;
        const imgs=items.filter(item=>item.type==='image').map(item=>item.src);
        const videos=items.filter(item=>item.type==='video');
        found.push({id:`file-${bucket.prefix}-${num}`.replace(/&/g,''),sec:'design',featured:seed.featured,featuredOrder:bucket.featuredOrder!=null?bucket.featuredOrder:undefined,title:`${label} ${num}`,sub:'',client:'',year:'',imgs,clips:videos.slice(1).map(item=>item.src),video:videos[0]?videos[0].src:'',poster:videos[0]?videos[0].poster:'',thumb,mainVideo,desc:[],meta:{}});
      }
      for(const [key,bucket] of buckets){
        if(seen.has(key)) continue;
        if(isHiddenDesignSlot(bucket.slot)) continue;
        if(pickForSlot(bucket.slot)) continue; // already applied preferred source for this slot
        const label=bucket.prefix==='Featured'?'Featured':labelOf(bucket.prefix);
        const num=String(bucket.slot).padStart(2,'0');
        const host=hosts[bucket.slot-1];
        if(host){
          applyBucketToWork(host, bucket, label);
          continue;
        }
        const seed={featured:label};
        const {items, thumb, mainVideo}=applyBucketToWork(seed, bucket, label);
        if(!items.length||used.has(String(items[0].src||'').replace(/\.mp4$/,''))) continue;
        const imgs=items.filter(item=>item.type==='image').map(item=>item.src);
        const videos=items.filter(item=>item.type==='video');
        found.push({id:`file-${bucket.prefix}-${num}`.replace(/&/g,''),sec:'design',featured:label,featuredOrder:bucket.featuredOrder!=null?bucket.featuredOrder:undefined,title:`${label} ${num}`,sub:'',client:'',year:'',imgs,clips:videos.slice(1).map(item=>item.src),video:videos[0]?videos[0].src:'',poster:videos[0]?videos[0].poster:'',thumb,mainVideo,desc:[],meta:{}});
      }
      return found.filter(w=>isPublicDesignWork(w));
    }

    const slot=async stem=>{
      const imageExts=['jpg','jpeg','png','webp','gif'];
      const hits=await Promise.all([
        ...imageExts.map(ext=>fileExists(`img/${stem}.${ext}`,catalog)),
        fileExists(`img/${stem}.mp4`,catalog)
      ]);
      const jpg=hits.slice(0,imageExts.length).some(Boolean);
      const mp4=hits[hits.length-1];
      return jpg||mp4?{stem,jpg,mp4}:null;
    };
    const findSlot=async candidates=>{
      for(const stem of candidates){
        const hit=await slot(stem);
        if(hit)return hit;
      }
      return null;
    };
    const probePrefix=async(prefix,label,n,opts={})=>{
      const num=String(n).padStart(2,'0');
      const fPrefix=`F_${num}_`;
      const stemBases=base=>[
        `${prefix}/${fPrefix}${base}`,
        `${prefix}/${base}`
      ];
      const thumbCandidates=stemBases(`${num}-thumb`);
      const mainCandidates=stemBases(`${num}-main`);
      const [slots,thumbHit,explicitMain]=await Promise.all([
        Promise.all(Array.from({length:20},(_,i)=>{
          const k=i+1;
          const part=String(k).padStart(2,'0');
          const bases=k===1
            ?[`${num}`,`${num}-1`,`${num}-01`,`${num}-1-main`,`${num}-01-main`]
            :[`${num}-${k}`,`${num}-${part}`,`${num}-${k}-main`,`${num}-${part}-main`];
          const candidates=bases.flatMap(stemBases);
          return findSlot(candidates);
        })),
        (async()=>{
          for(const stem of thumbCandidates){
            if(await fileExists(`img/${stem}.jpg`,catalog)) return stem;
          }
          return '';
        })(),
        (async()=>{
          for(const stem of mainCandidates){
            if(await fileExists(`img/${stem}.mp4`,catalog)) return stem;
          }
          return '';
        })()
      ]);
      const items=[];
      slots.forEach(slotHit=>{
        if(!slotHit)return;
        if(slotHit.mp4)items.push({type:'video',src:`${slotHit.stem}.mp4`,poster:slotHit.jpg?`${slotHit.stem}.jpg`:''});
        else items.push({type:'image',src:slotHit.stem});
      });
      const thumb=thumbHit?`${thumbHit}.jpg`:'';
      const markedMain=slots.find(slotHit=>slotHit&&slotHit.mp4&&slotHit.stem.endsWith('-main'));
      const firstVideo=items.find(item=>item.type==='video');
      const mainVideo=explicitMain?`${explicitMain}.mp4`:(markedMain?`${markedMain.stem}.mp4`:(firstVideo?firstVideo.src:''));
      if(!items.length&&!thumb&&!mainVideo) return false;
      const host=hosts[n-1];
      if(host){
        if(items.length||thumb||mainVideo){
          if(label&&label!=='Featured') host.featured=label;
          else if(!String(host.featured||'').trim()) host.featured=label||'Featured';
          host.mediaOrder=items;
          host.imgs=items.filter(item=>item.type==='image').map(item=>item.src);
          host.clips=items.filter(item=>item.type==='video').map(item=>item.src);
          host.video='';
          applyMediaTitles(host);
        }
        if(thumb) host.thumb=thumb;
        else delete host.thumb;
        if(mainVideo) host.mainVideo=mainVideo;
        else delete host.mainVideo;
        host.featuredOrder=opts.featuredOrder!=null?opts.featuredOrder:n;
        return true;
      }
      if(!items.length||used.has(items[0].src.replace(/\.mp4$/,''))) return true;
      const imgs=items.filter(item=>item.type==='image').map(item=>item.src);
      const videos=items.filter(item=>item.type==='video');
      found.push({id:`file-${prefix}-${num}`.replace(/&/g,''),sec:'design',featured:label==='Featured'?'Featured':label,featuredOrder:n,title:`${label} ${num}`,sub:'',client:'',year:'',imgs,clips:videos.slice(1).map(item=>item.src),video:videos[0]?videos[0].src:'',poster:videos[0]?videos[0].poster:'',thumb,mainVideo,desc:[],meta:{}});
      return true;
    };
    const filled=new Set();
    for(const [nRaw,folder] of Object.entries(FEATURED_PROJECT_FOLDERS)){
      const n=Number(nRaw);
      if(isHiddenDesignSlot(n)) continue;
      if(await probePrefix(`Featured/${folder}`,'Featured',n,{featuredOrder:n})) filled.add(n);
    }
    for(const [prefix,label] of FILE_CATS){
      for(let n=1;n<=80;n++){
        if(isHiddenDesignSlot(n)||filled.has(n)) continue;
        const ok=await probePrefix(prefix,label,n);
        if(!ok){
          if(n>=hosts.length)break;
          continue;
        }
        filled.add(n);
      }
    }
    return found.filter(w=>isPublicDesignWork(w));
  })();
  return fileWorksPromise;
}
const accentOf=w=>w.accent||(SECTIONS[w.sec]&&SECTIONS[w.sec].color)||'#111';
let SEC='selected';

function metaHTML(w){const m=Object.entries(w.meta||{}).map(([k,v])=>`<div class="m"><span>${k}:</span> ${v}</div>`).join('');return w.desc.map(p=>`<p>${p}</p>`).join('')+(m?`<p style="margin-top:9px">${m}</p>`:'')}
function cover(w){
  const d=document.createElement('div');d.className='cover s-'+w.sec;d.style.setProperty('--c',accentOf(w));
  d.innerHTML=`<div class="k up"><span>${SECTIONS[w.sec].label}</span><span>${w.year}</span></div>
    <h3>${w.title.replace(/·/g,'<i style="opacity:1;font-size:1em">&amp;</i>')}<br><i>${w.sub||''}</i></h3>
    <div class="k up" style="align-items:flex-end"><span>${w.client}</span><span class="n">${pad(bySec(w.sec).indexOf(w)+1)}</span></div>`;
  return d;
}

function detectDesignVideo(work) {
  // 영상이 재생 중이 아닐 때 보여줄 썸네일: poster를 따로 지정하지 않았다면 첫 번째 JPG를 사용
  if (work.video && !work.poster && work.imgs.length) work.poster = work.imgs[0] + '.jpg';
  // Catalog / Featured already attached real media — don't probe legacy dN-1.mp4 stubs (404 noise + decode).
  if (work.video || work.mainVideo || (work.mediaOrder && work.mediaOrder.length) || !work.imgs.length) return Promise.resolve();
  const stem = String(work.imgs[0] || '').replace(/^img\//, '');
  const filename = stem + '.mp4';
  if (window.__mediaCatalog && !window.__mediaCatalog.has(filename)) return Promise.resolve();
  return new Promise(resolve => {
    const probe = document.createElement('video');
    const finish = () => {
      probe.onloadedmetadata = probe.onerror = null;
      probe.removeAttribute('src');
      try{probe.load()}catch(e){}
      resolve();
    };
    probe.preload = 'metadata';
    probe.onloadedmetadata = () => {
      if (probe.videoWidth > 0) {
        work.video = filename;
        if (!work.poster) work.poster = stem + '.jpg';   // 첫 JPG = 영상 썸네일
        work.imgs = work.imgs.slice(1);
      }
      finish();
    };
    probe.onerror = finish;
    probe.src = 'img/' + filename;
  });
}
async function prepareWorkMedia(work) {
  // Wait for catalog attach so we don't 404-probe legacy dN-1.mp4 before Featured paths land.
  await discoverFileWorks();
  await detectDesignVideo(work);
  if (work.video || work.mainVideo || (work.mediaOrder && work.mediaOrder.length) || !work.imgs.length) return;
  const image = new Image();
  image.src = 'img/' + work.imgs[0] + '.jpg';
  try {
    await image.decode();
  } catch {
    work.imgs = work.imgs.slice(1);
  }
}
const vItems=w=>(w.video?['@'+w.video]:[]).concat(w.imgs);
function vImg(){
  const w=V.w,box=$('#v-img'),L=vItems(w);box.innerHTML='';
  if(L.length){const it=L[V.k];
    if(it[0]==='@'){const v=document.createElement('video');Object.assign(v,{src:'img/'+it.slice(1),autoplay:true,muted:true,loop:true,controls:true,playsInline:true});v.style.cssText='max-width:100%;max-height:70vh;display:block';v.onclick=e=>e.stopPropagation();box.appendChild(v)}
    else{const im=new Image();im.src=`img/${it}.jpg`;im.alt=w.title;box.appendChild(im)}}
  else box.appendChild(cover(w));
  if(L.length>1){[['l','‹',-1],['r','›',1]].forEach(([c,t,d])=>{const b=document.createElement('button');b.className='v-nav '+c;b.textContent=t;b.onclick=e=>{e.stopPropagation();V.k=(V.k+d+L.length)%L.length;vImg()};box.appendChild(b)})}
  $('#v-imgn').style.display=$('#v-dots').style.display=L.length>1?'':'none';
  $('#v-imgn').textContent=`Images ${V.k+1} / ${L.length}`;
  const d=$('#v-dots');d.innerHTML='';L.forEach((it,j)=>{const b=document.createElement('button');if(j===V.k)b.className='on';
    b.innerHTML=it[0]==='@'?'▶':`<img src="img/${it}.jpg" alt="">`;b.onclick=()=>{V.k=j;vImg()};d.appendChild(b)});
  const on=d.querySelector('.on');if(on && !document.body.hasAttribute('data-project-page'))on.scrollIntoView({block:'nearest',inline:'nearest'});
}
function advanceImage(){const n=vItems(V.w).length;if(n>1){V.k=(V.k+1)%n;vImg()}};
const V={w:null,k:0,list:[]};

function workURL(work, tag) {
  const query = new URLSearchParams({id: work.id});
  if (tag && tag !== 'All' && work.tag === tag) query.set('tag', tag);
  return 'project.html?' + query;
}

async function renderProject() {
  const params = new URLSearchParams(location.search);
  const files = await discoverFileWorks();
  const works = bySec('design').filter(workHasMedia);
  let w = works.find(item => item.id === params.get('id')) || files.find(item => item.id === params.get('id'));
  if (!w) {
    location.replace('index.html#design');
    return;
  }
  const tag = params.get('tag');
  const list = params.get('from') === 'selected'
    ? featuredOrdered(files)
    : tag && tag === w.tag ? works.filter(item => item.tag === tag) : works;
  const index = list.indexOf(w);
  const plainTitle = String(w.title).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  document.title = plainTitle + ' — CHIF(치프)';
  const rawDesc = w.desc && w.desc[0] ? String(w.desc[0]).replace(/<[^>]*>/g, '').trim() : '';
  const desc = rawDesc && rawDesc !== '짧은 설명.' ? rawDesc : [plainTitle, w.sub && w.sub !== '—' ? w.sub : ''].filter(Boolean).join(' — ');
  const pageUrl = 'https://chiftoform.com/project.html?id=' + encodeURIComponent(w.id);
  const meta = (attr, key, value) => {
    let el = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
    el.setAttribute('content', value);
  };
  meta('name', 'description', desc);
  meta('property', 'og:title', document.title);
  meta('property', 'og:description', desc);
  meta('property', 'og:url', pageUrl);
  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
  canonical.href = pageUrl;
  const homeHref = params.get('from') === 'selected' ? 'index.html#selected' : 'index.html#design';
  const home = document.querySelector('a.logo');
  const logo = document.querySelector('#logo-img');
  if (logo) { logo.src = C.brand.logo; logo.alt = C.brand.name; }
  if (home) home.href = homeHref;
  $('#v-title').textContent = w.title;
  const sub = document.createElement('small');
  sub.textContent = w.sub;
  $('#v-title').append(sub);
  $('#v-client').textContent = w.client || '—';
  $('#v-year').textContent = w.year || '—';
  if (!String(w.year || '').trim()) {
    $('#v-year').parentElement.hidden = true;
    $('#v-year').closest('.project-info').classList.add('no-year');
  }
  $('#v-desc').innerHTML = metaHTML(w);
  let prevHref = workURL(list[(index + list.length - 1) % list.length], tag);
  let nextHref = workURL(list[(index + 1) % list.length], tag);
  if (params.get('from') === 'selected') {
    prevHref += '&from=selected';
    nextHref += '&from=selected';
  }
  $('#v-prev').href = prevHref;
  $('#v-next').href = nextHref;
  await prepareWorkMedia(w);
  applyMediaTitles(w);
  const gallery = $('#v-img');
  const addMediaTitle=(label)=>{
    if(!label) return;
    const heading=document.createElement('h2');
    heading.className='v-media-title';
    heading.textContent=label;
    gallery.append(heading);
  };
  const addVideo=(src,poster,label)=>{
    addMediaTitle(label);
    const video=document.createElement('video');
    video.src='img/'+src;
    video.muted=true;
    video.defaultMuted=true;
    video.autoplay=true;
    video.loop=true;
    video.playsInline=true;
    video.preload='auto';
    video.controls=false;
    video.setAttribute('muted','');
    video.setAttribute('autoplay','');
    video.setAttribute('loop','');
    video.setAttribute('playsinline','');
    video.setAttribute('webkit-playsinline','');
    video.setAttribute('aria-label', label||w.title);
    if(poster) video.poster='img/'+poster;
    video.onerror=()=>video.remove();
    const start=()=>video.play().catch(()=>{});
    video.addEventListener('canplay', start, {once:true});
    start();
    gallery.append(video);
  };
  const addImage=(src,alt,label)=>{
    addMediaTitle(label);
    const image=new Image();
    image.alt=alt||w.title;
    image.hidden=true;
    image.onload=()=>{image.hidden=false};
    image.onerror=()=>image.remove();
    image.src=mediaImageSrc(src);
    const frame=frameFromMediaSrc(src);
    if(w.id==='design-seven'&&frame>=4&&frame<=13){
      let grid=gallery.querySelector('.v-still-grid');
      if(!grid){
        grid=document.createElement('div');
        grid.className='v-still-grid';
        gallery.append(grid);
      }
      image.classList.add('v-still-main');
      grid.append(image);
      return;
    }
    gallery.append(image);
  };
  // GLOW M: frames 02 and 04 play full width like the main film; frames 03, 05, 06, and 07 follow in a 2x2 grid.
  const clipGrid=w.id==='design-twentythree';
  const pendingClips=[];
  const addClip=(item,frame)=>{
    let grid=gallery.querySelector('.v-clip-grid');
    if(!grid){
      grid=document.createElement('div');
      grid.className='v-clip-grid';
      gallery.append(grid);
    }
    const video=document.createElement('video');
    video.src='img/'+item.src;
    video.muted=true;
    video.defaultMuted=true;
    video.loop=true;
    video.playsInline=true;
    video.preload='auto';
    video.setAttribute('muted','');
    video.setAttribute('loop','');
    video.setAttribute('playsinline','');
    video.setAttribute('webkit-playsinline','');
    video.setAttribute('aria-label', `${String(w.title).trim()} ${String(frame).padStart(2,'0')}`);
    video.onerror=()=>video.remove();
    video.dataset.want='1';
    grid.append(video);
  };
  if(clipGrid){
    const clipObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
      const video=entry.target;
      if(entry.isIntersecting){video.dataset.want='1';video.play().catch(()=>{})}
      else{delete video.dataset.want;video.pause()}
    }));
    gallery.addEventListener('clipgridready',()=>gallery.querySelectorAll('.v-clip-grid video, .v-clip-lead').forEach(video=>clipObserver.observe(video)),{once:true});
  }
  if(w.mediaOrder&&w.mediaOrder.length){
    w.mediaOrder.forEach(item=>{
      const frame=frameFromMediaSrc(item.src);
      if(clipGrid&&item.type==='video'&&frame===8) return;
      if(clipGrid&&item.type==='video'&&(frame===3||frame>=5&&frame<=7)){pendingClips.push([item,frame]);return}
      if(item.type==='video'){
        addVideo(item.src, item.poster, item.title);
        if(clipGrid&&(frame===2||frame===4)) gallery.lastElementChild?.classList.add('v-clip-lead');
      }
      else addImage(item.src, w.title, item.title);
    });
    pendingClips.forEach(([item,frame])=>addClip(item,frame));
    if(clipGrid) gallery.dispatchEvent(new Event('clipgridready'));
    return;
  }
  if (w.video) addVideo(w.video, w.poster);
  (w.clips||[]).forEach(src=>addVideo(src));
  w.imgs.forEach(name => addImage(name, w.title));
  if (!w.video && !w.imgs.length) gallery.append(cover(w));
}
if (document.body.hasAttribute('data-project-page')) renderProject();
else initPortfolio();

function initPortfolio() {

const afterIntroTasks=[];
let introSettled=!document.body.classList.contains('intro-on')||!!$('#intro')?.classList.contains('gone');
const scheduleIdle=fn=>{
  if(typeof requestIdleCallback==='function') requestIdleCallback(()=>{try{fn()}catch(e){}},{timeout:500});
  else setTimeout(()=>{try{fn()}catch(e){}},0);
};
const afterIntro=fn=>{
  if(introSettled) scheduleIdle(fn);
  else afterIntroTasks.push(fn);
};
const flushAfterIntro=()=>{
  if(introSettled) return;
  introSettled=true;
  document.body.classList.add('boot-ready');
  const tasks=afterIntroTasks.splice(0);
  const pump=()=>{
    const next=tasks.shift();
    if(!next) return;
    try{next()}catch(e){}
    if(tasks.length) scheduleIdle(pump);
  };
  if(tasks.length) scheduleIdle(pump);
};
window.__afterIntro=afterIntro;
window.__flushAfterIntro=flushAfterIntro;

function shadeBrightCover(im){
  const measure=()=>{
    if(!(im.videoWidth||im.naturalWidth)) return;
    const n=24, canvas=document.createElement('canvas');
    canvas.width=canvas.height=n;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    let data;
    try{ctx.drawImage(im,0,0,n,n);data=ctx.getImageData(0,0,n,n).data}catch(e){return}
    let sum=0;
    for(let i=0;i<data.length;i+=4) sum+=0.2126*data[i]+0.7152*data[i+1]+0.0722*data[i+2];
    const shown=(sum/(data.length/4)/255)*0.9;
    if(shown>0.58) im.style.setProperty('--dim', Math.max(0.42, 0.42/shown).toFixed(2));
  };
  if(im.tagName==='VIDEO'){if(im.readyState>=2)measure();else im.addEventListener('loadeddata',measure,{once:true})}
  else if(im.complete) measure(); else im.addEventListener('load', measure, {once:true});
}

/* Ambient letterbox bleed: blurred cover behind sharp contain media.
   Videos use a still thumb for bleed (one decoder). Stills use a CSS bleed layer (one decode). */
function makeFeatVideo(poster){
  const video=document.createElement('video');
  video.muted=true;video.defaultMuted=true;video.loop=true;video.autoplay=false;video.playsInline=true;
  video.preload='auto';
  video.setAttribute('muted','');
  video.setAttribute('playsinline','');
  video.setAttribute('webkit-playsinline','');
  if(poster) video.poster=poster;
  return video;
}
function clearFeatArm(box){
  if(!box||!box._featArm) return;
  clearTimeout(box._featArm);
  box._featArm=0;
}
function featAbsSrc(src){
  try{return new URL(src,location.href).href}catch(e){return String(src||'')}
}
/* Keep one decoded Featured film per src so hover/tap can replay without a cold start. */
const featVideoPool=new Map();
function featPoolHost(){
  let host=document.getElementById('feat-video-pool');
  if(host) return host;
  host=document.createElement('div');
  host.id='feat-video-pool';
  host.setAttribute('aria-hidden','true');
  host.style.cssText='position:fixed;left:-9999px;top:0;width:640px;height:360px;opacity:0;overflow:hidden;pointer-events:none';
  document.body.appendChild(host);
  return host;
}
/* GitHub Pages can stall a moov-at-end MP4 after the browser aborts the first
   range request and resumes. Those films are small; play them from a full blob
   so hover does not freeze when the resume range never finishes. Faststart
   films keep streaming. */
function featReadBox(view, off){
  if(off+8>view.byteLength) return null;
  let size=view.getUint32(off);
  const typ=String.fromCharCode(view.getUint8(off+4),view.getUint8(off+5),view.getUint8(off+6),view.getUint8(off+7));
  if(size===1){
    if(off+16>view.byteLength) return null;
    size=view.getUint32(off+8)*2**32+view.getUint32(off+12);
  }else if(size===0){
    size=view.byteLength-off;
  }
  if(size<8) return null;
  return {typ, size};
}
async function featMp4IndexAtEnd(src){
  const res=await fetch(src,{headers:{Range:'bytes=0-262143'}});
  if(!(res.ok||res.status===206)) return false;
  const view=new DataView(await res.arrayBuffer());
  let off=0;
  while(off+8<=view.byteLength){
    const box=featReadBox(view, off);
    if(!box) break;
    if(box.typ==='moov') return false;
    // moov after media: Chrome has to seek the tail, then resume. Treat that as index-at-end
    // even when this response already contains the whole file.
    if(box.typ==='mdat') return true;
    off+=box.size;
  }
  return false;
}
function attachFeatSrc(video, src){
  const key=featAbsSrc(src);
  if(video._featPrep&&video._featSrcKey===key) return video._featPrep;
  video._featSrcKey=key;
  video._featPrep=(async()=>{
    let playSrc=src;
    try{
      if(await featMp4IndexAtEnd(src)){
        const res=await fetch(src);
        if(res.ok){
          playSrc=URL.createObjectURL(await res.blob());
          video._featObjectUrl=playSrc;
        }
      }
    }catch(e){}
    if(video._featSrcKey!==key) return;
    if(video.getAttribute('src')!==playSrc) video.src=playSrc;
    try{video.pause()}catch(e){}
  })();
  return video._featPrep;
}
function getFeatVideo(src, poster, title){
  const key=featAbsSrc(src);
  let video=featVideoPool.get(key);
  if(!video){
    video=makeFeatVideo(poster);
    video.className='feat-main';
    if(title) video.setAttribute('aria-label', title);
    video.style.width='1px';
    video.style.height='1px';
    featVideoPool.set(key, video);
    featPoolHost().appendChild(video);
    attachFeatSrc(video, src);
  }else{
    if(poster&&!video.getAttribute('poster')) video.poster=poster;
    if(title) video.setAttribute('aria-label', title);
    if(!video.isConnected) featPoolHost().appendChild(video);
    attachFeatSrc(video, src);
  }
  return video;
}
function stashFeatVideos(box){
  if(!box) return;
  const host=featPoolHost();
  [...box.querySelectorAll('video')].forEach(video=>{
    video.pause();
    video.autoplay=false;
    video.style.width='1px';
    video.style.height='1px';
    host.appendChild(video);
  });
}
function playFeatVideo(video){
  if(!video) return;
  const start=()=>video.play().catch(()=>{});
  const arm=()=>{
    if(video.readyState>=2) start();
    else if(!video._featPlayWait){
      video._featPlayWait=true;
      video.addEventListener('loadeddata',()=>{video._featPlayWait=false;start()},{once:true});
    }
    if(video.getAttribute('src')) start();
  };
  if(video._featPrep) video._featPrep.then(arm).catch(arm);
  else arm();
}
function warmFeatVideos(works){
  if(!matchMedia('(hover:hover) and (min-width:821px)').matches) return;
  const videos=[];
  featuredOrdered(works||window.__fileWorks||[]).forEach(w=>{
    if(w&&w.mainVideo) videos.push(getFeatVideo('img/'+w.mainVideo, w.thumb?`img/${w.thumb}`:'', w.title));
  });
  // Decode a first frame off-screen so the first hover is a play(), not a cold decoder start.
  let i=0, priming=false;
  const primeNext=()=>{
    if(priming) return;
    const video=videos[i++];
    if(!video) return;
    priming=true;
    let done=false;
    const finish=()=>{
      if(done) return;
      done=true;
      if(!video.closest('#feat-stage, .feat-inline')) try{video.pause()}catch(e){}
      priming=false;
      primeNext();
    };
    const run=()=>{
      const play=video.play();
      if(play&&typeof play.then==='function') play.then(()=>{
        if(video.requestVideoFrameCallback) video.requestVideoFrameCallback(()=>finish());
        else setTimeout(finish, 40);
      }).catch(finish);
      else finish();
    };
    const begin=()=>{
      if(video.readyState>=2) run();
      else{
        video.addEventListener('loadeddata', run, {once:true});
        video.addEventListener('error', finish, {once:true});
        setTimeout(finish, 6000);
      }
    };
    if(video._featPrep) video._featPrep.then(begin).catch(finish);
    else begin();
  };
  primeNext();
}
/* Blur the letterbox once into the canvas. A live CSS blur on the stage re-filters every video frame and shakes playback. */
function paintFeatBleed(box, url){
  if(!box||!url) return null;
  const bleed=document.createElement('canvas');
  bleed.className='feat-bleed';
  bleed.setAttribute('aria-hidden','true');
  box.append(bleed);
  const tip=new Image();
  tip.decoding='async';
  tip.onload=()=>{
    if(!bleed.isConnected) return;
    const dw=Math.max(2, box.clientWidth||900);
    const dh=Math.max(2, box.clientHeight||506);
    bleed.width=dw; bleed.height=dh;
    try{
      const ctx=bleed.getContext('2d',{alpha:false});
      if(!ctx) return;
      const nw=tip.naturalWidth||dw, nh=tip.naturalHeight||dh;
      const ir=nw/nh, br=dw/dh, scale=1.22;
      let dwid, dhei;
      if(ir>br){ dhei=dh*scale; dwid=dhei*ir; }
      else { dwid=dw*scale; dhei=dwid/ir; }
      ctx.filter='blur(42px) saturate(1.2) brightness(.92)';
      ctx.drawImage(tip, (dw-dwid)/2, (dh-dhei)/2, dwid, dhei);
      ctx.filter='none';
    }catch(e){}
  };
  tip.src=url;
  return bleed;
}
function mountFeatBleed(box, {src, isVideo, title, thumb, delayMs=0}){
  if(!box||!src) return;
  clearFeatArm(box);
  const poster=thumb?`img/${thumb}`:'';
  if(isVideo){
    const existing=box.querySelector('video.feat-main');
    if(existing&&featAbsSrc(existing.currentSrc||existing.src||'')===featAbsSrc(src)){
      playFeatVideo(existing);
      return;
    }
    stashFeatVideos(box);
    box.querySelectorAll('.feat-bleed, img.feat-main').forEach(el=>el.remove());
    // Permanent still bleed — avoids a second 20–35MB video decode for letterbox color.
    if(poster) paintFeatBleed(box, poster);
    const main=getFeatVideo(src, poster, title);
    const arm=()=>{
      if(!box.isConnected) return;
      if(main.parentNode!==box) box.append(main);
      main.style.width='';
      main.style.height='';
      playFeatVideo(main);
    };
    if(delayMs>0) box._featArm=setTimeout(arm, delayMs);
    else arm();
  }else{
    stashFeatVideos(box);
    box.querySelectorAll('.feat-bleed, img.feat-main').forEach(el=>el.remove());
    paintFeatBleed(box, src);
    const main=new Image();
    main.className='feat-main';
    main.alt=title||'';
    main.decoding='async';
    main.src=src;
    box.append(main);
  }
}

/* ---------- render content.js ---------- */
const esc=t=>String(t==null?'':t);
document.title=C.brand.title||C.brand.name;
[$('#logo-img'),$('#i-logo')].forEach(i=>{i.src=C.brand.logo;i.alt=C.brand.name});$('#home').setAttribute('aria-label',C.brand.name);
{const nl=$('#nav-lbl');if(nl){if(C.navLabel)nl.innerHTML=esc(C.navLabel);else nl.remove()}}
{const ig=$('#f-ig');if(C.contact.instagram)ig.href=C.contact.instagram;else ig.remove();$('#f-mail').textContent=C.contact.email}
{const cc=C.consulting;
 $('#c-whot').textContent=cc.title||'Who we are.';
 $('#c-lead').textContent=cc.lead||'';
 $('#c-who').textContent=cc.leadSub||'';
 $('#c-howt').textContent=cc.howTitle||'';
 $('#c-howen').textContent=cc.lead||'';
 $('#c-howko').textContent=String(cc.who||'').replace(/<br>/g,' ');
 const groups=cc.can||[];
 $('#c-can').textContent=cc.canTitle||'';
 $('#c-groups').innerHTML=groups.map((g,i)=>{
   const body=g.text
     ? `<p class="copy">${esc(g.text)}</p>`
     : `<ul>${(g.items||[]).map(item=>`<li>${esc(item)}</li>`).join('')}</ul>`;
   return `<section><h3>${esc(g.title)}<sup>${i+1}</sup></h3><p class="kicker">${esc(g.kicker)}</p>${body}</section>`;
 }).join('');
 $('#c-part').innerHTML=esc(cc.partnersTitle||'').split('\n').join('<br>');
 $('#c-parten').textContent=cc.partnersEn||'';
 $('#c-partko').textContent=cc.partnersKo||'';
 const clientGrid=$('#client-grid');
 const exts=['svg','png','webp','jpg','jpeg'];
 const placeClients=(n)=>{
   if(n>80) return;
   const num=String(n).padStart(2,'0');
   let e=0;
   const tryExt=()=>{
     if(e>=exts.length) return;
     const img=new Image();
     img.alt='';
     img.onload=()=>{const cell=document.createElement('div');cell.className='client-mark';cell.appendChild(img);clientGrid.appendChild(cell);placeClients(n+1)};
     img.onerror=()=>{e++;tryExt()};
     img.src=`img/clients/${num}.${exts[e]}`;
   };
   tryExt();
 };
 const placeClientsFromCatalog=catalog=>{
   const paths=[...catalog].filter(p=>/^clients\//i.test(p)).sort();
   const seen=new Set();
   paths.forEach(path=>{
     const m=path.match(/^clients\/(\d{2})\./i);
     if(!m||seen.has(m[1])) return;
     seen.add(m[1]);
     const img=new Image();
     img.alt='';
     img.onload=()=>{const cell=document.createElement('div');cell.className='client-mark';cell.appendChild(img);clientGrid.appendChild(cell)};
     img.src='img/'+path;
   });
 };
 afterIntro(()=>{
   discoverFileWorks().then(()=>{
     if(window.__mediaCatalog) placeClientsFromCatalog(window.__mediaCatalog);
     else placeClients(1);
   });
 });
 const cBg=$('#c-bg');
 cBg.innerHTML=(cc.bgColors||[]).slice(0,3).map((c,i)=>['width:46vw;height:46vw;left:4vw;top:30vh','width:38vw;height:38vw;right:6vw;top:6vh;animation-delay:-6s','width:30vw;height:30vw;left:38vw;bottom:-6vh;animation-delay:-12s'][i]).map((st,i)=>`<i style="${st};background:${cc.bgColors[i]}"></i>`).join('');
 const caseList=$('#c-cases');
 if(caseList){
 $('#c-casest').textContent=cc.casesTitle||'Beauty';
 const cImgs={};
 bySec('consulting').forEach((w,i)=>{
   const row=document.createElement('div');row.className='c-case';
   row.innerHTML=`<span>${pad(i+1)}.</span><span>${w.title} <span class="y">— ${w.sub}</span></span><span class="y year">${w.year}</span>`;
   if(w.imgs.length){afterIntro(()=>{const im=new Image();im.src=`img/${w.imgs[0]}.jpg`;im.alt='';shadeBrightCover(im);cBg.appendChild(im);cImgs[w.id]=im})}
   row.onmouseenter=()=>{Object.values(cImgs).forEach(x=>x.classList.remove('on'));if(cImgs[w.id])cImgs[w.id].classList.add('on');setViewing(SECTIONS.consulting.label+' / '+w.title);cursorLabel('Open case')};
   row.onmouseleave=()=>{Object.values(cImgs).forEach(x=>x.classList.remove('on'));setViewing(SECTIONS.consulting.label+' / Overview');cursorLabel('')};
   row.onclick=()=>{cursorLabel('');openViewer(w)};
   caseList.appendChild(row);
 });
 }
}
{const cc=C.consulting;
 const sBg=$('#s-bg');
 sBg.innerHTML=(cc.bgColors||[]).slice(0,3).map((c,i)=>['width:46vw;height:46vw;left:4vw;top:30vh','width:38vw;height:38vw;right:6vw;top:6vh;animation-delay:-6s','width:30vw;height:30vw;left:38vw;bottom:-6vh;animation-delay:-12s'][i]).map((st,i)=>`<i style="${st};background:${cc.bgColors[i]}"></i>`).join('');
 const sImgs={};
 const stage=$('#feat-stage');
 let hoverId='';
 const featuredDesktop=()=>matchMedia('(hover:hover) and (min-width:821px)').matches;
 const featuredOpen=w=>'project.html?'+new URLSearchParams({id:w.id,from:'selected'});
 const clearFeatInline=()=>{
   $$('#s-selected .feat-inline').forEach(box=>{
     clearFeatArm(box);
     stashFeatVideos(box);
     box.remove();
   });
 };
 const closeFeatStage=()=>{
   hoverId='';
   clearFeatArm(stage);
   stage.classList.remove('on');
   stage.removeAttribute('data-id');
   stage.removeAttribute('data-src');
   stashFeatVideos(stage);
   stage.replaceChildren();
   clearFeatInline();
   $$('#s-selected .c-case.picked').forEach(el=>el.classList.remove('picked'));
 };
 const showFeatInline=(w,row)=>{
   clearFeatInline();
   const src=w.mainVideo?`img/${w.mainVideo}`:w.thumb?`img/${w.thumb}`:'';
   if(!src) return;
   const box=document.createElement('div');
   box.className='feat-inline';
   box.setAttribute('role','link');
   box.setAttribute('aria-label', (w.title?String(w.title).replace(/<br\s*\/?>/gi,' '):'Project')+' — open project');
   // Second mobile tap: video stage opens the project (row title alone does not).
   box.addEventListener('click',e=>{
     e.preventDefault();
     e.stopPropagation();
     location.assign(featuredOpen(w));
   });
   // Append before arming so delayMs:0 can set video src (arm checks isConnected).
   row.append(box);
   mountFeatBleed(box,{src,isVideo:!!w.mainVideo,title:w.title,thumb:w.thumb,delayMs:0});
 };
 const FEAT_LIST_GAP=40;
 let featListRight=34;
 const featSection=$('#s-selected');
 const featList=$('#s-cases');
 const featBar=$('#feat-list-bar');
 const featThumb=featBar.firstElementChild;
 let featBox=null;
 const syncFeatBar=()=>{
   const view=featList.clientHeight, total=featList.scrollHeight;
   const on=!!featBox&&total>view+1;
   featBar.classList.toggle('on',on);
   if(!on) return;
   const track=featBar.clientHeight-featThumb.offsetTop*2;
   const h=Math.max(24, track*view/total);
   featThumb.style.height=h+'px';
   featThumb.style.transform=`translateY(${(track-h)*featList.scrollTop/(total-view)}px)`;
 };
 const lockFeatListColumn=()=>{
   const list=document.querySelector('#s-cases');
   if(!list){featListRight=34;return}
   if(innerWidth<=820){
     list.style.width='';
     featListRight=34;
     featBox=null;
     featSection.classList.remove('feat-aligned');
     syncFeatBar();
     return;
   }
   const keepScroll=list.scrollTop;
   const cases=[...list.querySelectorAll('.c-case')];
   const picked=cases.filter(row=>row.classList.contains('picked'));
   cases.forEach(row=>row.style.setProperty('transition','none'));
   picked.forEach(row=>row.classList.remove('picked'));
   list.style.width='max-content';
   void list.offsetWidth;
   const natural=list.getBoundingClientRect().width;
   // Cap the list column so one long title doesn't leave a huge dead gap;
   // long titles ellipsis inside the column (see #s-selected .c-case .t).
   const cap=Math.min(natural, Math.max(360, innerWidth*0.30));
   list.style.width=cap+'px';
   featListRight=list.getBoundingClientRect().right;
   picked.forEach(row=>row.classList.add('picked'));
   cases.forEach(row=>row.style.removeProperty('transition'));
   // Pin the list to the preview box so its top and bottom lines match the video edges.
   featBox=featStageBox();
   featSection.classList.toggle('feat-aligned',!!featBox);
   if(featBox){
     featSection.style.setProperty('--feat-top',featBox.top+'px');
     featSection.style.setProperty('--feat-h',featBox.height+'px');
     featSection.scrollTop=0;
     list.scrollTop=keepScroll;
   }
   syncFeatBar();
 };
 const featFrame=()=>{
   const vh=innerHeight, vw=innerWidth;
   const clock=document.querySelector('#clock');
   const edge=clock?clock.getBoundingClientRect().right:vw-34;
   const span=Math.min(vw, vh*16/9);
   // Prefer a large 16:9 preview; clamp so a clear gutter stays beside the list.
   let width=span*0.7251;
   let height=width*9/16;
   const maxWidth=Math.max(0, edge-featListRight-FEAT_LIST_GAP);
   if(width>maxWidth){
     width=maxWidth;
     height=width*9/16;
   }
   if(edge-width<34){
     width=Math.max(0, edge-34);
     height=width*9/16;
   }
   return {vh,vw,edge,width,height};
 };
 const featStageBox=()=>{
   const {vh,edge,width:frameWidth,height:frameHeight}=featFrame();
   let width=frameWidth, height=frameHeight;
   let left=edge-width;
   const minLeft=featListRight+FEAT_LIST_GAP;
   if(left<minLeft){
     left=minLeft;
     width=Math.max(0, edge-left);
     height=width*9/16;
   }
   let top=(vh-height)/2;
   const topLimit=16, bottomLimit=vh-16;
   if(top<topLimit) top=topLimit;
   if(top+height>bottomLimit){
     height=Math.max(120, bottomLimit-top);
     width=height*16/9;
     left=edge-width;
     if(left<minLeft){
       left=minLeft;
       width=Math.max(0, edge-left);
       height=width*9/16;
     }
     top=Math.max(topLimit, (vh-height)/2);
     if(top+height>bottomLimit) top=Math.max(topLimit, bottomLimit-height);
   }
   if(width<220||height<120) return null;
   return {top,left,width,height};
 };
 const placeFeatStage=()=>{
   if(!featBox){stage.classList.remove('on');return false}
   const {top,left,width,height}=featBox;
   stage.style.top=top+'px';
   stage.style.left=left+'px';
   stage.style.width=width+'px';
   stage.style.height=height+'px';
   return true;
 };
 const showFeatStage=w=>{
   if(!placeFeatStage()) return;
   const src=w.mainVideo?`img/${w.mainVideo}`:w.thumb?`img/${w.thumb}`:'';
   if(stage.dataset.id===w.id&&stage.dataset.src===src&&stage.classList.contains('on')) return;
   clearFeatArm(stage);
   stashFeatVideos(stage);
   stage.replaceChildren();
   stage.dataset.id=w.id;
   stage.dataset.src=src;
   if(!src){stage.classList.remove('on');return}
   // Reused/preloaded films start immediately; stills stay cheap.
   mountFeatBleed(stage,{src,isVideo:!!w.mainVideo,title:w.title,thumb:w.thumb,delayMs:0});
   stage.classList.add('on');
 };
 window.__closeFeatStage=closeFeatStage;
 let featPlaceRaf=0;
 const requestFeatPlace=()=>{
   if(featPlaceRaf||!hoverId) return;
   featPlaceRaf=requestAnimationFrame(()=>{featPlaceRaf=0;if(hoverId) placeFeatStage()});
 };
 featList.addEventListener('scroll',syncFeatBar,{passive:true});
 featBar.addEventListener('pointerdown',e=>{
   if(e.button!==0) return;
   e.preventDefault();
   const thumbH=featThumb.offsetHeight;
   const inset=featThumb.offsetTop;
   const track=featBar.clientHeight-inset*2-thumbH;
   if(track<=0) return;
   const barTop=featBar.getBoundingClientRect().top+featBar.clientTop+inset;
   const grab=e.target===featThumb?e.clientY-featThumb.getBoundingClientRect().top:thumbH/2;
   const move=ev=>{
     const ratio=Math.min(1,Math.max(0,(ev.clientY-barTop-grab)/track));
     featList.scrollTop=ratio*(featList.scrollHeight-featList.clientHeight);
   };
   const end=()=>{
     featBar.classList.remove('drag');
     featBar.removeEventListener('pointermove',move);
     featBar.removeEventListener('pointerup',end);
     featBar.removeEventListener('pointercancel',end);
   };
   featBar.setPointerCapture(e.pointerId);
   featBar.classList.add('drag');
   featBar.addEventListener('pointermove',move);
   featBar.addEventListener('pointerup',end);
   featBar.addEventListener('pointercancel',end);
   move(e);
 });
 featBar.addEventListener('wheel',e=>{featList.scrollTop+=e.deltaY},{passive:true});
 addEventListener('resize',()=>{lockFeatListColumn();requestFeatPlace()});
 if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>{
   if(document.body.classList.contains('intro-on')) return;
   lockFeatListColumn();
   requestFeatPlace();
 });
 const appendCases=(listId,works)=>{
   const list=$(listId);
   works.forEach(w=>{
     const row=document.createElement('div');row.className='c-case';
     const lineTitle=String(w.title).replace(/<br\s*\/?>/gi,' ');
     const subText=w.sub&&w.sub!=='—'?w.sub:'';
     const num=(listId==='#s-cases'?featuredSortKey(w):designWorkNum(w))||(list.querySelectorAll('.c-case').length+1);
     row.innerHTML=`<span class="n">${pad(num)}.</span><span class="t"><b>${lineTitle}</b>${subText?`<span class="sub y">${subText}</span>`:''}</span>`;
     if(!sImgs[w.id]&&!w.mainVideo&&w.thumb){
       afterIntro(()=>{
         if(sImgs[w.id]) return;
         const el=new Image();
         el.alt='';
         el.src=`img/${w.thumb}`;
         shadeBrightCover(el);sBg.appendChild(el);sImgs[w.id]=el;
       });
     }
     row.onmouseenter=()=>{
       if(!featuredDesktop()) return;
       showFeatBg(w.id);
       setViewing(SECTIONS.selected.label+' / '+w.title);
       $$('#s-selected .c-case.picked').forEach(el=>el.classList.remove('picked'));
       row.classList.add('picked');
       hoverId=w.id;
       showFeatStage(w);
     };
     row.onmouseleave=e=>{
       if(!featuredDesktop()) return;
       showFeatBg('');
       setViewing(SECTIONS.selected.label+' / Overview');
       const next=e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest('#s-selected .c-case');
       if(next) return;
       row.classList.remove('picked');
       closeFeatStage();
     };
     row.onclick=()=>{
       // Desktop: click opens project. Mobile: first tap selects + plays; video stage opens.
       if(featuredDesktop()){location.assign(featuredOpen(w));return}
       if(row.classList.contains('picked')) return;
       $$('#s-selected .c-case.picked').forEach(el=>el.classList.remove('picked'));
       row.classList.add('picked');
       showFeatBg(w.id);
       showFeatInline(w,row);
     };
     list.appendChild(row);
   });
 };
 const fillFeaturedList=(files=[],requireMedia=true)=>{
   const list=$('#s-cases');
   if(!list) return;
   list.replaceChildren();
   list.style.width='';
   appendCases('#s-cases',featuredOrdered(files,requireMedia));
   if(!document.body.classList.contains('intro-on')) lockFeatListColumn();
   else afterIntro(()=>lockFeatListColumn());
 };
 fillFeaturedList([],false);
 const showFeatBg=id=>{
   Object.entries(sImgs).forEach(([key,el])=>{
     const on=key===id;
     el.classList.toggle('on',on);
     if(el.tagName!=='VIDEO') return;
     if(on) el.play().catch(()=>{});
     else{el.pause();try{el.currentTime=0}catch(e){}}
   });
 };
 discoverFileWorks().then(files=>{
   window.__fileWorks=files;
   const applyFiles=()=>{
     fillFeaturedList(files);
     warmFeatVideos(files);
     bySec('design').forEach(w=>document.querySelectorAll(`[data-work="${CSS.escape(w.id)}"]`).forEach(node=>{
      const slot=node.matches('.sq, .im')?node:node.querySelector('.sq, .im');
      mountWorkPreview(w, slot);
    }));
    const visibleDesign=bySec('design').filter(workHasMedia);
    bySec('design').forEach(w=>{
      if(workHasMedia(w)) return;
      document.querySelectorAll(`[data-work="${CSS.escape(w.id)}"]`).forEach(node=>node.remove());
    });
    const designSup=document.querySelector('#sections button[data-sec=design] sup');
    if(designSup) designSup.textContent=pad(visibleDesign.length);
    const featSup=document.querySelector('#sections button[data-sec=selected] sup');
    if(featSup) featSup.textContent=pad(inFeatured().filter(workHasMedia).length+files.length);
    const allBtn=document.querySelector('#d-filters button');
    if(allBtn&&allBtn.classList.contains('on')) allBtn.textContent='All '+pad(visibleDesign.length);
    const designIndex=document.querySelector('#ix-grid .ix-col[data-sec=design] .ix-h span');
    if(designIndex) designIndex.textContent=pad(visibleDesign.length);
    if(D.updateReel) D.updateReel();
     inFeatured().forEach(w=>{
       let el=sImgs[w.id];
       const src=w.mainVideo?`img/${w.mainVideo}`:(w.thumb?`img/${w.thumb}`:'');
       if(!src){
         if(el){el.remove();delete sImgs[w.id]}
         return;
       }
       // Featured ambient uses still thumbs only at boot — videos load on hover via stage.
       if(w.mainVideo && w.thumb){
         const thumbSrc=`img/${w.thumb}`;
         if(!el||el.tagName==='VIDEO'){
           if(el) el.remove();
           el=new Image();
           el.alt='';
           shadeBrightCover(el);sBg.appendChild(el);sImgs[w.id]=el;
         }
         if(el.src!==new URL(thumbSrc,location.href).href) el.src=thumbSrc;
         return;
       }
       const wantVideo=false;
       if(!el||wantVideo!==(el.tagName==='VIDEO')){
         if(el) el.remove();
         el=new Image();
         el.alt='';
         shadeBrightCover(el);sBg.appendChild(el);sImgs[w.id]=el;
       }
       if(el.src!==new URL(src,location.href).href) el.src=src;
     });
     const total=inFeatured().filter(workHasMedia).length+files.length;
     const sup=document.querySelector('#sections button[data-sec=selected] sup');
     if(sup)sup.textContent=pad(total);
     if(window.__addFileIndex)window.__addFileIndex(files);
     if(hoverId){
       const picked=document.querySelector('#s-selected .c-case.picked');
       const work=featuredOrdered(files).find(item=>item.id===hoverId);
       if(picked&&work) showFeatStage(work);
     }
   };
   if(introSettled) applyFiles();
   else afterIntro(applyFiles);
 });
}
{const ab=C.about;
 $$('[data-open="about"]').forEach(button=>button.textContent='Studio profile');
 $('#ab-title').textContent='Studio profile — '+C.brand.person;$('#ab-h').innerHTML=esc(ab.headline);$('#ab-txt').innerHTML=esc(ab.text);
 $('#ab-rows').innerHTML=(ab.rows||[]).map(([a,b])=>`<tr><td class="up">${a}</td><td>${b}</td></tr>`).join('');
 if(ab.image){$('#ab-img').src=ab.image;$('#ab-img').alt=C.brand.person}else $('#ab-img').remove();
 if(ab.record){$('#ab-rec-tab').textContent=ab.record.tab||'Record';$('#rec-h').innerHTML=esc(ab.record.headline);$('#rec-foot').innerHTML=esc(ab.record.footnote)}else $('#ab-tabs').remove()}
/* ---------- Contact inquiry form ---------- */
const INQ=C.inquiry||{};
const openContact=()=>{
  const w=$('#contact');
  if(!w)return;
  w.classList.remove('dragged');
  w.style.left=w.style.top='';
  w.classList.add('open');
  setNavOpen(false);
  setViewing('Contact / Inquiry');
  const first=$('#ct-agree')||$('#ct-brand');
  if(first)setTimeout(()=>first.focus(),60);
};
const closeContact=()=>{
  const w=$('#contact');
  const wasOpen=w&&w.classList.contains('open');
  if(w)w.classList.remove('open');
  closePrivacy();
  if(wasOpen&&SECTIONS[SEC])setViewing(SECTIONS[SEC].label+' / Overview');
};
const openPrivacy=()=>{
  const p=$('#ct-policy');
  if(!p)return;
  p.hidden=false;
  requestAnimationFrame(()=>p.classList.add('open'));
};
const closePrivacy=()=>{
  const p=$('#ct-policy');
  if(!p)return;
  p.classList.remove('open');
  setTimeout(()=>{if(!p.classList.contains('open'))p.hidden=true},320);
};
{const title=INQ.title||C.contactHeadline||'Contact';
  $('#ct-title').textContent=title.replace(/<[^>]+>/g,'');
  $('#ct-services').innerHTML=(INQ.services||[]).map(line=>`<p>${esc(line)}</p>`).join('');
  const metaBits=[`<a class="hov" href="mailto:${esc(C.contact.email)}">${esc(C.contact.email)}</a>`];
  if(C.location.basedIn)metaBits.push(esc(C.location.basedIn));
  $('#ct-meta').innerHTML=metaBits.join(' · ');
  $('#ct-policy-title').textContent=INQ.privacyTitle||'개인정보 수집·이용 동의';
  $('#ct-policy-body').innerHTML=INQ.privacyHtml||'';
  $('#ct-policy-open').onclick=e=>{e.preventDefault();openPrivacy()};
  $('#ct-policy-close').onclick=()=>closePrivacy();
  $('#ct-policy').addEventListener('click',e=>{if(e.target===$('#ct-policy'))closePrivacy()});
  const statusEl=$('#ct-status');
  const setStatus=(msg,kind='')=>{statusEl.textContent=msg||'';statusEl.className='ct-status'+(kind?' '+kind:'')};
  const validEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v||'').trim());
  $('#ct-form').addEventListener('input',()=>setStatus(''));
  $('#ct-form').addEventListener('change',()=>setStatus(''));
  $('#ct-form').addEventListener('submit',async e=>{
    e.preventDefault();
    const agree=$('#ct-agree').checked;
    const brand=$('#ct-brand').value.trim();
    const email=$('#ct-email').value.trim();
    const budget=$('#ct-budget').value.trim();
    const message=$('#ct-message').value.trim();
    if(!agree||!brand||!email||!budget||!message){setStatus(INQ.errorIncomplete||'필수 항목을 확인해 주세요.','err');return}
    if(!validEmail(email)){setStatus(INQ.errorEmail||'올바른 이메일을 입력해 주세요.','err');return}
    const payload={
      brand,
      email,
      budget:budget.replace(/\s*원$/,'')+'원',
      message,
      agree:'yes',
      source:location.href
    };
    const endpoint=String(INQ.formEndpoint||'').trim();
    if(endpoint){
      setStatus('보내는 중…');
      try{
        const res=await fetch(endpoint,{
          method:'POST',
          headers:{'Content-Type':'application/json','Accept':'application/json'},
          body:JSON.stringify(payload)
        });
        if(!res.ok)throw new Error('bad status');
        setStatus(INQ.successEndpoint||'문의가 접수되었습니다.','ok');
        $('#ct-form').reset();
      }catch(err){
        setStatus('전송에 실패했습니다. 이메일로 직접 문의해 주세요.','err');
      }
      return;
    }
    const subject=`[CHIF 문의] ${brand}`;
    const body=[
      `브랜드/프로젝트: ${brand}`,
      `이메일: ${email}`,
      `예산: ${payload.budget}`,
      '',
      '의뢰 내용:',
      message,
      '',
      `개인정보 수집동의: 예`,
      `페이지: ${location.href}`
    ].join('\n');
    const mailto=`mailto:${encodeURIComponent(C.contact.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href=mailto;
    setStatus(INQ.successMailto||'메일 앱이 열리면 전송해 주세요.','ok');
  });
}
const stripLogo=w=>{const m=Object.entries(C.stripLogos||{}).find(([k])=>String(w.client).includes(k));return m?`<img class="ed-logo" src="${m[1]}" alt="${m[0]}">`:`<span>${esc(C.brand.name)}</span>`};

/* ---------- sections nav / switching ---------- */
const secNav=$('#sections');
const sheetNav=$('#nav-sheet');
Object.entries(SECTIONS).forEach(([k,v])=>{
  const b=document.createElement('button');b.className='hov';b.dataset.sec=k;
  b.innerHTML=`${v.label}<sup>${pad((k==='selected'?inFeatured():bySec(k)).length)}</sup>`;b.onclick=()=>show(k);secNav.appendChild(b);
  const m=document.createElement('button');m.dataset.sec=k;m.textContent=v.label;m.onclick=()=>show(k);sheetNav.appendChild(m);
});
{const ctNav=document.createElement('button');ctNav.className='hov';ctNav.dataset.open='contact';ctNav.textContent='Contact';
  ctNav.onclick=e=>{e.preventDefault();if(location.hash!=='#contact')location.hash='contact';else openContact()};
  secNav.appendChild(ctNav);
  const ctSheet=document.createElement('button');ctSheet.dataset.open='contact';ctSheet.textContent='Contact';
  ctSheet.onclick=e=>{e.preventDefault();if(location.hash!=='#contact')location.hash='contact';else openContact()};
  sheetNav.appendChild(ctSheet);
}
const navToggle=$('#nav-toggle');
const setNavOpen=open=>{document.body.classList.toggle('nav-open',open);navToggle.setAttribute('aria-expanded',open?'true':'false')};
navToggle.onclick=()=>setNavOpen(!document.body.classList.contains('nav-open'));
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if($('#ct-policy')&&$('#ct-policy').classList.contains('open')){closePrivacy();return}
  setNavOpen(false);
});
function setViewing(t){$('#viewing').textContent='Viewing: '+t}
const workThumbnail = '#d-grid .sq, #d-reel .im';
function updateWorkViewing(element) {
  if (SEC !== 'design') return;
  const thumbnail = element instanceof Element && element.closest(workThumbnail);
  const title = thumbnail && thumbnail.getAttribute('aria-label');
  setViewing(title ? SECTIONS.design.label + ' / ' + title : 'CHIF PROJCET');
}
document.addEventListener('pointerover', event => {
  if (event.pointerType !== 'touch') updateWorkViewing(event.target);
});
document.addEventListener('pointerout', event => {
  if (event.pointerType !== 'touch' && !event.relatedTarget) updateWorkViewing(null);
});

function setAccent(c){document.documentElement.style.setProperty('--accent',c)}
function show(k,opts={}){
  $('#s-design').hidden = k !== 'design';
  if ($('#index').classList.contains('open')) toggleIndex(false);
  closeContact();
  peek.classList.remove('on');
  peek.replaceChildren();
  SEC=k;document.body.dataset.sec=k;
  $$('.sec').forEach(s=>s.classList.toggle('on',s.id==='s-'+k));
  setNavOpen(false);
  $$('#sections button, #nav-sheet button').forEach(b=>b.classList.toggle('on',b.dataset.sec===k));
  setAccent(SECTIONS[k].color);
  if(k!=='strategy'&&S.syncVideos)S.syncVideos();
  if(k==='consulting'){const about=$('#s-consulting');about.scrollTop=0;setViewing(SECTIONS.consulting.label+' / Overview')}
  if(k==='selected'){const page=$('#s-selected');page.scrollTop=0;setViewing(SECTIONS.selected.label+' / Overview');if(window.__closeFeatStage)window.__closeFeatStage();if(opts.id)setTimeout(()=>openViewer(WORKS.find(w=>w.id===opts.id)),350)}
  if(k==='strategy'){let i=opts.id?S.view.findIndex(w=>w.id===opts.id):S.cur;S.cur=Math.max(0,i);S.update()}
  if(k==='design'){updateWorkViewing(null);if(opts.id)setTimeout(()=>openViewer(WORKS.find(w=>w.id===opts.id)),350)}
  if(k==='consulting'&&opts.id)setTimeout(()=>openViewer(WORKS.find(w=>w.id===opts.id)),350);
  if(k!=='selected'&&window.__closeFeatStage)window.__closeFeatStage();
  if(k!=='strategy')try{if(location.hash.slice(1)!==k)history.replaceState(null,'','#'+k)}catch(e){}
}
$$('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));window.__showSec=k=>show(k);
$('#home').onclick=e=>{
  e.preventDefault();
  toggleIndex(false);
  if(document.body.dataset.sec==='selected'){setNavOpen(false);playIntro();return}
  show('selected');
};

/* ---------- clock ---------- */
function tick(){let t;try{t=new Intl.DateTimeFormat('en-GB',{timeZone:C.location.timezone,hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date())}catch(e){t=new Date().toTimeString().slice(0,8)}
  $('#clock').textContent=`${t}${C.location.label?' / '+C.location.label:''}`}
tick();setInterval(tick,1000);

/* ================= CONSULTING ================= */

/* ================= STRATEGY ================= */
const S={view:bySec('strategy'),cur:0,slides:[],imgIdx:{}};
const stage=$('#stage');
const ROMAN=n=>['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][n]||n;
function edCard(w,i,total){
  const d=document.createElement('div');d.className='ed'+(w.imgs.length||w.video?'':' noimg');
  const years=String(w.year).match(/\d{4}/g)||[];const lastY=years.length?years[years.length-1]:'—';
  d.innerHTML=`<div class="ed-bg">${w.video?`<video class="show" src="img/${w.video}" ${w.poster?`poster="img/${w.poster}"`:''} muted loop playsinline preload="none"></video>`:''}${w.imgs.map((n,j)=>`<img src="img/${n}.jpg" alt="${w.title}" draggable="false" class="${j?'':'show'}">`).join('')}</div>
   <div class="ed-main">
     <div class="ed-top"><span>${SECTIONS[w.sec]?SECTIONS[w.sec].label:''}</span><span>${ROMAN(i+1)}</span><span>${ROMAN(total)}</span></div>
     <div class="ed-mid"><div>${w.year}</div><div class="sb">${w.sub||''}</div><h3>${w.title}</h3></div>
     <p class="ed-body"><b>${w.client},</b> ${w.desc.join(' ')} ${Object.entries(w.meta||{}).map(([k,v])=>`<b>${k}</b> ${v}.`).join(' ')}</p>
     <button class="ed-more">Read more +</button>
   </div>
   <aside class="ed-strip">${stripLogo(w)}<span>${w.sub||''}</span><span>${lastY}</span></aside>`;
  return d;
}
afterIntro(()=>{
S.view.forEach((w,i)=>{
  const s=document.createElement('div');s.className='slide';
  s.appendChild(edCard(w,i,S.view.length));
  s.querySelector('.ed-more').onclick=e=>{e.stopPropagation();const p=$('#panel');p.classList.remove('min');$('#p-min').textContent='—';p.classList.remove('swap');void p.offsetWidth;p.classList.add('swap');if(i!==S.cur)S.go(i)};
  s.onclick=()=>{if(moved)return; i===S.cur?S.cycle():S.go(i)};
  s.onmousemove=e=>cursorLabel(e.target.closest('.ed-more')?'':i===S.cur?(w.imgs.length>1?`${(S.imgIdx[w.id]||0)+1}/${w.imgs.length} →`:''):(i<S.cur?'← Prev':'Next →'));
  s.onmouseleave=()=>cursorLabel('');
  stage.appendChild(s);S.slides.push(s);
});
if(typeof S.layout==='function') S.layout();
});
S.layout=function(){
  const W=innerWidth,cx=W*.33,nx=W*.98,px=-W*.04;
  this.slides.forEach((s,i)=>{
    const d=i-this.cur,sc=d===0?1:Math.abs(d)===1?.86:.8,w=s.firstChild.offsetWidth||300;
    const x=d===0?cx:d===1?nx:d===-1?px:(d>0?W*1.4:-W*.6);
    s.dataset.sc=sc;s.style.transform=`translate3d(${x-w/2}px,-50%,0) scale(${sc})`;
    s.classList.toggle('far',Math.abs(d)>1);s.classList.toggle('side',d!==0);s.style.zIndex=d===0?3:1;
  });
  const c=this.slides[this.cur];if(!c)return;const cw=c.firstChild.offsetWidth;
  $('#prev').style.transform=`translateX(${cx-cw/2-58}px)`;$('#next').style.transform=`translateX(${cx+cw/2+24}px)`;
};
S.update=function(){
  const w=this.view[this.cur];setAccent(accentOf(w));setViewing(`${SECTIONS.strategy.label} / ${w.title}`);
  const b=$('#p-body');b.classList.remove('swap');void b.offsetWidth;b.classList.add('swap');
  $('#p-title').innerHTML=`${w.title}<small>${w.sub||''}</small>`;
  $('#p-num').textContent=`${pad(this.cur+1)} / ${pad(this.view.length)}`;
  $('#p-client').textContent=w.client;$('#p-year').textContent=w.year;$('#p-desc').innerHTML=metaHTML(w);
  $('#p-imgrow').style.display=w.imgs.length>1?'':'none';if(w.imgs.length>1)this.dots(w);
  this.syncVideos();
  this.layout();if(this.scrub&&!$('#scrub').classList.contains('drag'))this.scrub(this.cur);
  if(SEC==='strategy')try{history.replaceState(null,'','#'+w.id)}catch(e){}
};
S.syncVideos=function(){this.slides.forEach((sl,i)=>{const v=sl.querySelector('.ed-bg video');if(!v)return;
  if(i===this.cur&&SEC==='strategy'){if(v.paused){const p=v.play();if(p&&p.catch)p.catch(()=>{})}}
  else if(!v.paused||v.currentTime>0){v.pause();v.currentTime=0;v.load()}})};
S.dots=function(w){const k=this.imgIdx[w.id]||0,d=$('#p-dots');d.innerHTML='';$('#p-imgn').textContent=`${k+1}/${w.imgs.length}`;
  w.imgs.forEach((_,j)=>{const b=document.createElement('button');if(j===k)b.className='on';b.onclick=()=>this.img(w,j);d.appendChild(b)})};
S.img=function(w,j){this.imgIdx[w.id]=j;this.slides[this.view.indexOf(w)].querySelectorAll('.ed-bg img').forEach((im,x)=>im.classList.toggle('show',x===j));this.dots(w);requestAnimationFrame(()=>this.layout())};
S.cycle=function(){const w=this.view[this.cur];if(w.imgs.length>1){this.img(w,((this.imgIdx[w.id]||0)+1)%w.imgs.length);cursorLabel(`${this.imgIdx[w.id]+1}/${w.imgs.length} →`)}};
S.go=function(i){this.cur=(i+this.view.length)%this.view.length;this.update()};

/* scrub bar */
{const tr=$('#sc-track'),n=S.view.length,pos=i=>n>1?i/(n-1)*100:0;
 S.view.forEach((w,i)=>{const t=document.createElement('span');t.className='scrub-tick';t.style.left=pos(i)+'%';tr.insertBefore(t,$('#sc-knob'));
   const b=document.createElement('button');b.innerHTML=`${ROMAN(i+1)}<span> · ${w.title}</span>`;b.onclick=()=>S.go(i);$('#sc-labels').appendChild(b)});
 S.scrub=i=>{$('#sc-knob').style.left=pos(i)+'%';$('#sc-fill').style.width=pos(i)+'%';$$('#sc-labels button').forEach((b,j)=>b.classList.toggle('on',j===i))};
 const idxAt=x=>{const r=tr.getBoundingClientRect();return Math.round(Math.max(0,Math.min(1,(x-r.left)/r.width))*(n-1))};
 let on=false;
 tr.addEventListener('pointerdown',e=>{on=true;$('#scrub').classList.add('drag');tr.setPointerCapture(e.pointerId);const i=idxAt(e.clientX);if(i!==S.cur)S.go(i)});
 tr.addEventListener('pointermove',e=>{if(!on)return;const r=tr.getBoundingClientRect(),f=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*100;
   $('#sc-knob').style.left=f+'%';$('#sc-fill').style.width=f+'%';const i=idxAt(e.clientX);if(i!==S.cur)S.go(i)});
 tr.addEventListener('pointerup',()=>{on=false;$('#scrub').classList.remove('drag');S.scrub(S.cur)});
}
$('#prev').onclick=()=>S.go(S.cur-1);$('#next').onclick=()=>S.go(S.cur+1);$('#p-next').onclick=()=>S.go(S.cur+1);
$('#p-min').onclick=()=>{const p=$('#panel');p.classList.toggle('min');$('#p-min').textContent=p.classList.contains('min')?'+':'—'};

let sx=null,moved=false;
stage.addEventListener('pointerdown',e=>{sx=e.clientX;moved=false});
addEventListener('pointerup',e=>{if(sx===null)return;const dx=e.clientX-sx;if(Math.abs(dx)>50&&SEC==='strategy'){moved=true;S.go(S.cur+(dx<0?1:-1));setTimeout(()=>moved=false,50)}sx=null});
let wl=0;stage.addEventListener('wheel',e=>{const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY,n=Date.now();if(Math.abs(d)<12||n-wl<700)return;wl=n;S.go(S.cur+(d>0?1:-1))},{passive:true});

/* ================= DESIGN ================= */
const D={filter:'All'};
// Design: a playable sibling MP4 takes the place of the first JPG.
const designMedia = new Map();
let activeWorkVideo = null;
let gridHoverChanged = true;
// 재생을 멈출 때 영상을 처음으로 되돌려 poster(썸네일)가 다시 보이게 한다.
function stopWorkVideo(video) {
  video.pause();
  try{if(video.currentTime>0) video.currentTime=0}catch(e){}
}
function setWorkVideo(next) {
  if (next && next.classList.contains('hover-main')) return;
  if (next === activeWorkVideo) return;
  if (activeWorkVideo && !activeWorkVideo.classList.contains('hover-main')) stopWorkVideo(activeWorkVideo);
  activeWorkVideo = next;
  if (next) next.play().catch(() => {});
}
function markGridHoverChanged() { gridHoverChanged = true; }
$('#s-design').addEventListener('scroll', markGridHoverChanged, {passive:true});
addEventListener('resize', markGridHoverChanged);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) setWorkVideo(null);
  markGridHoverChanged();
});
addEventListener('pagehide', () => setWorkVideo(null));
addEventListener('pageshow', markGridHoverChanged);

const workGrid = $('#d-grid');
let gridPointerCanHover = matchMedia('(hover: hover)').matches;
function updateGridHover(event) {
  gridPointerCanHover = event.pointerType !== 'touch';
  markGridHoverChanged();
}
workGrid.addEventListener('pointerover', updateGridHover);
workGrid.addEventListener('pointerout', updateGridHover);
workGrid.addEventListener('pointerdown', updateGridHover);
function hoveredGridVideo() {
  if (!gridPointerCanHover) return null;
  return workGrid.querySelector('.d-card:not(.hide) .sq:hover video');
}
function designVideo(work) {
  const video = document.createElement('video');
  video.muted = true;
  video.preload = 'metadata';
  video.loop = true;
  video.playsInline = true;
  video.setAttribute('aria-label', work.title);
  if (work.poster) video.poster = 'img/' + work.poster;
  video.src = 'img/' + work.video;
  return video;
}
function workThumb(work){
  if(!work.thumb) return null;
  const image=new Image();
  image.alt=work.title;
  image.draggable=false;
  image.src='img/'+work.thumb;
  return image;
}
function designPreview(work) {
  const thumb=workThumb(work);
  if(thumb) return thumb;
  if (work.video) return designVideo(work);
  if (!work.imgs.length) return null;
  const image = new Image();
  image.alt = work.title;
  image.draggable = false;
  image.src = 'img/' + work.imgs[0] + '.jpg';
  return image;
}
function mountWorkPreview(work, slot){
  if(!slot) return;
  slot.querySelectorAll(':scope > img, :scope > video, :scope > .cover').forEach(el=>el.remove());
  if(slot.classList.contains('sq')&&work.mainVideo){
    const video=document.createElement('video');
    video.className='fg';
    video.muted=true;
    video.defaultMuted=true;
    video.loop=true;
    video.playsInline=true;
    video.preload='none';
    video.controls=false;
    video.setAttribute('muted','');
    video.setAttribute('loop','');
    video.setAttribute('playsinline','');
    video.setAttribute('webkit-playsinline','');
    video.setAttribute('aria-label', work.title);
    video.dataset.src='img/'+work.mainVideo;
    slot.prepend(video);
    // Grid films load/play only while Work grid is on screen — never under Featured hover.
    const gridLive=document.body.dataset.sec==='design'&&!document.body.classList.contains('reel-on');
    if(gridLive){
      video.preload='metadata';
      video.src=video.dataset.src;
      video.autoplay=true;
      video.setAttribute('autoplay','');
      const start=()=>video.play().catch(()=>{});
      video.addEventListener('canplay', start, {once:true});
      start();
    }
    return;
  }
  const preview=designPreview(work);
  if(!preview) return;
  preview.classList.add('fg');
  slot.prepend(preview);
  if(!work.mainVideo) return;
  const video=document.createElement('video');
  video.className='fg hover-main';
  video.muted=true;
  video.loop=true;
  video.playsInline=true;
  video.preload='none';
  video.dataset.src='img/'+work.mainVideo;
  video.setAttribute('aria-label', work.title);
  if(work.thumb) video.poster='img/'+work.thumb;
  video.defaultMuted=true;
  video.setAttribute('muted','');
  slot.prepend(video);
  if(slot.classList.contains('show-main')||slot.matches(':hover')){
    if(!video.src) video.src=video.dataset.src;
    activeWorkVideo=video;
    video.play().catch(()=>{});
  }
}
function playHover(slot){
  if(!slot||slot.classList.contains('sq')) return;
  document.querySelectorAll('.im.show-main, .sq.show-main').forEach(el=>{if(el!==slot)stopHover(el)});
  const video=slot.querySelector('video.hover-main');
  if(!video) return;
  slot.classList.add('show-main');
  video.muted=true;
  if(!video.getAttribute('src')&&video.dataset.src) video.src=video.dataset.src;
  if(activeWorkVideo&&activeWorkVideo!==video&&!activeWorkVideo.classList.contains('hover-main')) stopWorkVideo(activeWorkVideo);
  activeWorkVideo=video;
  video.play().catch(()=>{});
}
function stopHover(slot){
  if(!slot) return;
  slot.classList.remove('show-main');
  const video=slot.querySelector('video.hover-main');
  if(!video) return;
  video.pause();
  try{video.currentTime=0}catch(e){}
  if(activeWorkVideo===video) activeWorkVideo=null;
}
function bindHoverPlay(root){
  if(!root) return;
  root.addEventListener('pointerover',e=>{
    const slot=e.target.closest('.im, .sq');
    if(slot&&root.contains(slot)) playHover(slot);
  });
  root.addEventListener('pointerout',e=>{
    const slot=e.target.closest('.im, .sq');
    if(!slot||!root.contains(slot)) return;
    const next=e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest('.im, .sq');
    if(next===slot) return;
    stopHover(slot);
  });
}
bindHoverPlay(workGrid);
const ensureDesignMedia=w=>{
  if(!designMedia.has(w)) designMedia.set(w, prepareWorkMedia(w));
  return designMedia.get(w);
};
const publicDesign=()=>bySec('design').filter(isPublicDesignWork);
const tags=['All',...new Set(publicDesign().map(w=>w.tag).filter(Boolean))];
tags.forEach(t=>{const b=document.createElement('button');b.textContent=t+(t==='All'?` ${pad(publicDesign().length)}`:'');if(t==='All')b.className='on';
  b.setAttribute('aria-pressed',String(t==='All'));
  b.onclick=()=>{D.filter=t;D.updateReel();$$('#d-filters button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',String(x===b))});
    $$('.d-card').forEach(c=>{const show=t==='All'||c.dataset.tag===t;c.classList.toggle('hide',!show);c.classList.remove('in');if(show)requestAnimationFrame(()=>requestAnimationFrame(()=>c.classList.add('in')))});
    updateWorkViewing(null)};
  $('#d-filters').appendChild(b)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{root:$('#s-design'),threshold:.08});
publicDesign().forEach(w=>{
  const c=document.createElement('article');c.className='d-card';c.dataset.tag=w.tag;c.dataset.work=w.id;
  c.innerHTML=`<a class="sq"><span class="pill up">${w.client}</span></a>
    <div class="d-txt"><b>${w.title}</b>${w.desc[0] ? `<span class="ko"> — ${w.desc[0]}</span>` : ''}<span class="s up">${w.sub}</span></div>`;
  const sq=c.querySelector('.sq');
  afterIntro(()=>{
    ensureDesignMedia(w).then(() => {
      mountWorkPreview(w, sq);
      markGridHoverChanged();
      const preview=sq.querySelector('img.fg');
      if (w.thumb || w.mainVideo || w.video || !w.imgs.length || !preview) return;
      const background = preview.cloneNode();
      background.className = 'bgb';
      background.alt = '';
      sq.prepend(background);
      if (w.imgs.length < 2) return;
      const count = document.createElement('span');
      count.className = 'cnt up';
      count.textContent = '1/' + w.imgs.length;
      sq.append(count);
      let k = 0, timer;
      sq.onmouseenter = () => {
        timer = setInterval(() => {
          k = (k + 1) % w.imgs.length;
          preview.src = background.src = 'img/' + w.imgs[k] + '.jpg';
          count.textContent = (k + 1) + '/' + w.imgs.length;
        }, 1100);
      };
      sq.onmouseleave = () => clearInterval(timer);
    });
  });
  sq.onmousemove=()=>cursorLabel('View');sq.addEventListener('mouseleave',()=>cursorLabel(''));
  sq.href=workURL(w);
  sq.setAttribute('aria-label',w.title);
  sq.onclick=()=>{sq.href=workURL(w,D.filter);cursorLabel('')};
  $('#d-grid').appendChild(c);io.observe(c);
});
/* Instagram: 실제 사이트에 올릴 때 #ig-feed 안에 피드 위젯 코드를 붙여넣으면 됩니다 */
if(C.contact.instagram){const ig=document.createElement('a');ig.className='d-ig up';ig.href=C.contact.instagram;ig.target='_blank';ig.rel='noopener';
 ig.innerHTML='<span>Instagram</span><span>Follow →</span>';
 const feed=document.createElement('div');feed.id='ig-feed';feed.style.gridColumn='1/-1';
 $('#d-grid').append(feed);document.body.appendChild(ig);}

/* ================= VIEWER ================= */
async function openViewer(w,opts={}){
  if(!w)return;
  const popup=opts.popup||(V.popup&&V.list&&V.list.includes(w));
  if (w.sec === 'design' && !popup) {
    location.assign(workURL(w,D.filter));
    return;
  }
  if (w.sec==='design') await ensureDesignMedia(w);
  V.popup=popup;
  V.w=w;V.k=0;V.list=opts.list||(popup&&V.list&&V.list.includes(w)?V.list:w.sec==='design'?bySec('design').filter(x=>D.filter==='All'||x.tag===D.filter):bySec(w.sec));
  const label=opts.label||(popup&&V.label)||SECTIONS[w.sec].label;
  V.label=label;
  $('#v-head').textContent=`${label} — ${pad(V.list.indexOf(w)+1)} / ${pad(V.list.length)}`;
  $('#v-title').innerHTML=`${w.title}<small>${w.sub||''}</small>`;$('#v-client').textContent=w.client;$('#v-year').textContent=w.year;$('#v-desc').innerHTML=metaHTML(w);
  setAccent(accentOf(w));vImg();
  const win=$('#viewer');if(!win.classList.contains('open')){win.classList.remove('dragged');win.style.left=win.style.top=''}win.classList.add('open');
}
$('#v-img').onclick=advanceImage;
$('#v-img').onmousemove=()=>{const n=V.w?vItems(V.w).length:0;cursorLabel(n>1?`${V.k+1}/${n} →`:'')};$('#v-img').onmouseleave=()=>cursorLabel('');
$('#v-prev').onclick=()=>openViewer(V.list[(V.list.indexOf(V.w)-1+V.list.length)%V.list.length]);
$('#v-next').onclick=()=>openViewer(V.list[(V.list.indexOf(V.w)+1)%V.list.length]);

/* ================= shared: blob, cursor, windows, index, keys ================= */
const blob=$('#blob');let bx=-40,by=-50,tx=-40,ty=-50;
addEventListener('pointermove',e=>{
  const k=mobile()?0:1;tx=-40+Math.min(e.clientX*.06,90)*k;ty=-50+Math.min(e.clientY*.05,60)*k;
  $('#cur').style.transform=`translate(${e.clientX+14}px,${e.clientY+14}px)`;
  $('#peek').style.transform=`translate(${Math.min(e.clientX+22,innerWidth-220)}px,${Math.min(e.clientY-40,innerHeight-280)}px)`;
});
/* blob follow paused: every section currently sets #blob {opacity:0} */
function cursorLabel(t){const c=$('#cur');c.textContent=t;c.classList.toggle('on',!!t)}

function draggable(win,handle){
  let ox,oy,on=false;
  handle.addEventListener('pointerdown',e=>{if(e.target.closest('button')||mobile())return;const r=win.getBoundingClientRect();ox=e.clientX-r.left;oy=e.clientY-r.top;on=true;
    win.classList.add('dragged');Object.assign(win.style,{left:r.left+'px',top:r.top+'px',right:'auto'});handle.setPointerCapture(e.pointerId)});
  handle.addEventListener('pointermove',e=>{if(!on)return;win.style.left=Math.max(-win.offsetWidth+80,Math.min(innerWidth-80,e.clientX-ox))+'px';win.style.top=Math.max(0,Math.min(innerHeight-40,e.clientY-oy))+'px'});
  handle.addEventListener('pointerup',()=>on=false);
}
draggable($('#panel'),$('#bar'));$$('.win').forEach(w=>draggable(w,w.querySelector('.bar')));
$$('[data-open]').forEach(b=>b.addEventListener('click',e=>{
  if(b.dataset.open==='contact'){
    e.preventDefault();
    if(location.hash!=='#contact')location.hash='contact';
    else openContact();
    return;
  }
  const w=$('#'+b.dataset.open);w.classList.remove('dragged');w.style.left=w.style.top='';w.classList.add('open');
}));
$$('[data-close]').forEach(b=>b.onclick=()=>{
  const win=b.closest('.win');
  if(win&&win.id==='contact'){
    closeContact();
    if(location.hash==='#contact')history.replaceState(null,'',location.pathname+location.search+(SEC?('#'+SEC):''));
  }else{
    win.classList.remove('open');
  }
  if(SEC!=='strategy')setAccent(SECTIONS[SEC].color);
});

/* About — record tab (content.js → about.record) */
if(C.about.record){afterIntro(()=>{const R=C.about.record,SK=R.years||[];
 const all=SK.flatMap(y=>y.items||[]),cats=['All',...new Set(all.map(i=>i.c).filter(Boolean))];let f='All';
 const statV={years:SK.length,items:all.length,new:all.filter(i=>i.nw).length};
 $('#sk-sum').innerHTML=(R.stats||[]).map(([k,b])=>`<div><b>${statV[k]!=null?statV[k]:k}</b><span>${b}</span></div>`).join('');
 if(!(R.stats||[]).length)$('#sk-sum').remove();
 const draw=()=>{$('#sk-list').innerHTML=SK.map(y=>{const its=(y.items||[]).filter(i=>f==='All'||i.c===f);if(!its.length)return'';
   return `<div class="sk-year"><div class="sk-y"><b>${y.y}</b><em>${y.label||''}</em>${(y.marks||[]).map(m=>`<i>${m}</i>`).join(' ')}</div><div>${its.map(i=>`<div class="sk-it"><div class="t">${i.n}${i.nw?'<sup>NEW</sup>':''}</div><div class="c">${i.c||''}</div><div class="d"><span>Issue</span><div>${i.p||''}</div><span>Result</span><div>${i.s||''}</div></div></div>`).join('')}</div></div>`}).join('');
   $$('#sk-list .sk-it').forEach(el=>el.onclick=()=>el.classList.toggle('open'))};
 cats.forEach(c=>{const b=document.createElement('button');b.textContent=c;if(c==='All')b.className='on';b.onclick=()=>{f=c;$$('#sk-filter button').forEach(x=>x.classList.toggle('on',x===b));draw()};$('#sk-filter').appendChild(b)});draw();
 $$('[data-ab]').forEach(b=>b.onclick=()=>{const sk=b.dataset.ab==='sk';$$('[data-ab]').forEach(x=>x.classList.toggle('on',x===b));$('#ab-profile').hidden=sk;$('#ab-sk').hidden=!sk;$('#about').classList.toggle('wide',sk)});
})}

const peek=$('#peek');
afterIntro(()=>{
Object.entries(SECTIONS).forEach(([k,v])=>{
  const col=document.createElement('div');col.className='ix-col';col.dataset.sec=k;
  const raw=k==='selected'?featuredOrdered([],false):bySec(k);
  // Skip cleared work slots (e.g. deleted #18) so Index has no blank ghost rows.
  const list=raw.filter(w=>String(w.title||'').trim());
  col.innerHTML=`<div class="ix-h up"><strong>${v.label}</strong><span>${pad(list.length)}</span></div>`;
  list.forEach(w=>{const r=document.createElement('div');r.className='ix-row';r.dataset.work=w.id;
    const num=k==='selected'?featuredSortKey(w):k==='design'?designWorkNum(w):WORKS.indexOf(w)+1;
    r.innerHTML=`<span class="c">${pad(num)}</span><span>${w.title}<br><span class="c">${w.client}</span></span><span class="c">${w.year}</span>`;
    r.onmouseenter=()=>{peek.innerHTML='';peek.appendChild(w.sec==='design'?designPreview(w):w.imgs.length?Object.assign(new Image(),{src:`img/${w.imgs[0]}.jpg`}):cover(w));peek.classList.add('on')};
    r.onmouseleave=()=>peek.classList.remove('on');
    r.onclick=()=>{peek.classList.remove('on');toggleIndex(false);show(k,{id:w.id})};
    col.appendChild(r)});
  $('#ix-grid').appendChild(col);
});
if(window.__fileWorks)window.__addFileIndex(window.__fileWorks);
});
window.__addFileIndex=files=>{
  const col=document.querySelector('#ix-grid .ix-col[data-sec=selected]');
  if(!col||col.dataset.files)return;
  col.dataset.files='1';
  col.querySelectorAll('.ix-row').forEach(r=>r.remove());
  const list=featuredOrdered(files,false).filter(w=>String(w.title||'').trim());
  const head=col.querySelector('.ix-h span');
  if(head)head.textContent=pad(list.length);
  list.forEach(w=>{
    const r=document.createElement('div');r.className='ix-row';r.dataset.work=w.id;
    r.innerHTML=`<span class="c">${pad(featuredSortKey(w))}</span><span>${w.title}<br><span class="c">${featuredGroup(w)||w.client||''}</span></span><span class="c">${w.year}</span>`;
    r.onmouseenter=()=>{peek.innerHTML='';
      if(w.thumb)peek.appendChild(Object.assign(new Image(),{src:'img/'+w.thumb,alt:''}));
      else if(w.mainVideo){const v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.preload='metadata';v.poster='';v.src='img/'+w.mainVideo;peek.appendChild(v);v.play().catch(()=>{})}
      else if(w.video){const v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.preload='metadata';if(w.poster)v.poster='img/'+w.poster;v.src='img/'+w.video;peek.appendChild(v);v.play().catch(()=>{})}
      else if(w.imgs.length)peek.appendChild(Object.assign(new Image(),{src:`img/${w.imgs[0]}.jpg`}));
      peek.classList.add('on')};
    r.onmouseleave=()=>peek.classList.remove('on');
    r.onclick=()=>{peek.classList.remove('on');toggleIndex(false);location.assign('project.html?id='+encodeURIComponent(w.id)+'&from=selected')};
    col.appendChild(r);
  });
};
if(window.__fileWorks)window.__addFileIndex(window.__fileWorks);
function toggleIndex(f){const o=$('#index'),open=f===undefined?!o.classList.contains('open'):f;o.classList.toggle('open',open);$('#f-index').classList.toggle('on',open);if(!open)peek.classList.remove('on')}
$('#f-index').onclick=()=>toggleIndex();$('#p-index').onclick=()=>toggleIndex(true);

addEventListener('keydown',e=>{
  const tag=(e.target&&e.target.tagName||'').toLowerCase();
  const typing=tag==='input'||tag==='textarea'||tag==='select'||(e.target&&e.target.isContentEditable);
  if(typing&&e.key!=='Escape')return;
  const vOpen=$('#viewer').classList.contains('open');
  if(e.key==='ArrowRight'){vOpen?$('#v-next').click():SEC==='strategy'&&S.go(S.cur+1)}
  if(e.key==='ArrowLeft'){vOpen?$('#v-prev').click():SEC==='strategy'&&S.go(S.cur-1)}
  if(e.key==='i'||e.key==='I')toggleIndex();
  if(e.key==='Escape'){
    if($('#ct-policy')&&$('#ct-policy').classList.contains('open')){closePrivacy();return}
    toggleIndex(false);
    const contactOpen=$('#contact')&&$('#contact').classList.contains('open');
    if(contactOpen){
      closeContact();
      if(location.hash==='#contact')history.replaceState(null,'',location.pathname+location.search+(SEC?('#'+SEC):''));
    }
    $$('.win.open').forEach(w=>w.classList.remove('open'));
  }
  if(/^[1-9]$/.test(e.key)&&!vOpen){const key=Object.keys(SECTIONS)[+e.key-1];if(key)show(key)}
});
addEventListener('resize',()=>S.layout());
const setHH=()=>{
  const root=document.documentElement;
  root.style.setProperty('--hh',document.querySelector('header').offsetHeight+'px');
  const foot=document.querySelector('footer');
  if(foot) root.style.setProperty('--fh',foot.offsetHeight+'px');
};setHH();addEventListener('resize',setHH);


/* ===== intro splash ===== */
function playIntro(){
  const progressBar = $('#i-bar');
  const counter = $('#i-count');
  if(counter) counter.hidden = true;
  const el=$('#intro'),sl=$('#i-slash');
  // Avoid restarting CSS slashIn on first boot — that hitch is the stutter people feel.
  const replaying=el.classList.contains('gone')||el.classList.contains('done')||el.classList.contains('out')||el.classList.contains('zoom');
  if(replaying){el.className='';sl.className='i-slash';sl.style.transform=''}
  document.body.classList.add('intro-on');
  // Solid black by default. Re-add <video class="intro-film" src="img/chif-intro.mp4" …> in index.html to play film again.
  const backgroundFilm = el.querySelector('.intro-film');
  if (backgroundFilm?.getAttribute('src') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    backgroundFilm.muted = true;
    backgroundFilm.defaultMuted = true;
    backgroundFilm.playsInline = true;
    backgroundFilm.setAttribute('muted', '');
    backgroundFilm.setAttribute('playsinline', '');
    backgroundFilm.setAttribute('webkit-playsinline', '');
    if (backgroundFilm.readyState >= 1 && backgroundFilm.currentTime > 0.05) {
      try{backgroundFilm.currentTime=0}catch(e){}
    }
    const startFilm = () => backgroundFilm.play().catch(() => {});
    backgroundFilm.addEventListener('canplay', startFilm, {once:true});
    startFilm();
  }
  let ended=false,ang=24,tAng=24,lastMove=0,hold=false,holdT=0,mx=innerWidth/2,my=innerHeight/2,lx=mx,ly=my;
  const end=()=>{if(ended)return;ended=true;sl.classList.add('tick');el.classList.add('out','zoom');clearInterval(flip);
    setTimeout(()=>{
      el.classList.add('done');
      document.body.classList.remove('intro-on');
      const land=window.__POST_INTRO_SEC||'selected';
      if(typeof window.__showSec==='function') window.__showSec(land);
      else if(typeof show==='function') show(land);
      try{if(location.hash.slice(1)!==land) history.replaceState(null,'','#'+land)}catch(e){}
      if(window.__flushAfterIntro) window.__flushAfterIntro();
    },1050);
    setTimeout(()=>{el.classList.add('gone');backgroundFilm?.pause()},1700)};
  const pairs=(C.intro.pairs&&C.intro.pairs.length)?C.intro.pairs:[[C.brand.name,'']];
  const secI={};Object.values(SECTIONS).forEach((v,i)=>secI[v.label]=i);let k=0,done100=false;
  const setPair=i=>{if(done100)return;k=(i+pairs.length)%pairs.length;const [l,r]=pairs[k];$('#i-wl i').textContent=l;$('#i-wr i').textContent=r;
    $$('#i-secs span').forEach((x,j)=>x.classList.toggle('on',j===secI[l]))};
  setPair(0);
  const flip=setInterval(()=>{if(performance.now()-lastMove>900)setPair(k+1)},260);
  let shown=0;const t0=performance.now();
  /* slash trail */
  const trail=$('#i-trail');trail.innerHTML='';let tx=null,ty=null;
  const spawn=(x,y,big)=>{return;const g=document.createElement('span');g.textContent='/';const sz=big?90+Math.random()*80:14+Math.random()*34;
    g.style.cssText=`left:${x}px;top:${y}px;font-size:${sz}px;--r:${(Math.random()-.5)*50}deg;--dx:${(Math.random()-.5)*60}px;--dy:${-20-Math.random()*50}px`;
    trail.appendChild(g);setTimeout(()=>g.remove(),1100)};
  (function tick(){if(ended)return;
    const now=performance.now(),time=Math.min((now-t0)/2800,1);
    let target=time*100;
    if(hold){holdT+=1;shown=Math.min(100,shown+1.6)}else shown+=(target-shown)*.1;
    const n=Math.min(100,Math.round(shown+.4));
    if (progressBar) progressBar.style.width = n + '%';
    el.style.setProperty('--hold',hold?1:0);
    /* slash follows cursor */
    if(now-lastMove<1200){const dx=mx-innerWidth/2,dy=my-innerHeight/2;tAng=Math.atan2(dx,-dy)*180/Math.PI;if(tAng>90)tAng-=180;if(tAng<-90)tAng+=180}else tAng=24;
    ang+=(tAng-ang)*.12;const gp=Math.min((now-t0)/900,1),grow=1-Math.pow(1-gp,3);sl.classList.add('tick');sl.style.transform=`translate(-50%,-50%) rotate(${ang}deg) scaleY(${grow*(1+(hold?.12:0))})`;
    lx+=(mx-lx)*.08;const px=lx/innerWidth-.5;
    $('#i-wl').style.transform=`translate(${-px*10}px,-50%)`;$('#i-wr').style.transform=`translate(${-px*10}px,-50%)`;
    if(n>=100&&!done100){done100=true;$('#i-wl i').textContent=C.brand.name;$('#i-wr i').textContent=C.intro.finalRight||'Enter';$$('#i-secs span').forEach(x=>x.classList.remove('on'));
      for(let i=0;i<14;i++)setTimeout(()=>spawn(innerWidth*(.15+Math.random()*.7),innerHeight*(.2+Math.random()*.6),true),i*25);setTimeout(end,hold?150:700)}
    requestAnimationFrame(tick)})();
  el.onpointermove=e=>{if(ended)return;mx=e.clientX;my=e.clientY;lastMove=performance.now();
    setPair(Math.floor(e.clientX/innerWidth*pairs.length));
    if(tx===null||Math.hypot(e.clientX-tx,e.clientY-ty)>34){spawn(e.clientX,e.clientY);tx=e.clientX;ty=e.clientY}};
  let downAt=0;
  el.onpointerdown=e=>{downAt=performance.now();hold=true;el.classList.add('holding')};
  el.onpointerup=e=>{hold=false;el.classList.remove('holding');if(performance.now()-downAt<220)end()};
  el.onpointerleave=()=>{hold=false;el.classList.remove('holding')};
  el.onclick=null;
  addEventListener('keydown',function kd(){end();removeEventListener('keydown',kd)});
}
$('#i-topc').textContent=C.intro.topCenter||'';$('#i-hint').textContent=C.intro.hint||'';
$('#i-secs').innerHTML=Object.values(SECTIONS).map((v,i)=>`<span>${pad(i+1)} ${v.label}</span>`).join('');
if(location.hash==='#design'||location.hash==='#selected'){$('#intro').className='gone';document.body.classList.remove('intro-on');flushAfterIntro()}else if(C.intro.enabled===false){$('#intro').className='gone';document.body.classList.remove('intro-on');flushAfterIntro()}else playIntro();

/* ===== custom cursor ===== */
if(matchMedia('(pointer:fine)').matches){
  const root=document.documentElement;root.classList.add('cc');
  const dot=$('#cc-dot'),ring=$('#cc-ring'),cur=$('#cur');
  let mx=-100,my=-100,rx=-100,ry=-100,lx=-100,ly=-100,cursorDirty=true;
  addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;cursorDirty=true;root.classList.remove('cc-out');
    const h=e.target.closest('a,button,.sq,.slide,.c-case,.ix-row,.sk-it,.v-img,[data-open],[data-go]');root.classList.toggle('cc-hover',!!h)});
  addEventListener('pointerdown',()=>root.classList.add('cc-down'));addEventListener('pointerup',()=>root.classList.remove('cc-down'));
  document.addEventListener('mouseleave',()=>root.classList.add('cc-out'));
  (function loop(){
    if(!document.body.classList.contains('intro-on')&&!document.hidden&&cursorDirty){
      rx+=(mx-rx)*.18;ry+=(my-ry)*.18;lx+=(mx-lx)*.12;ly+=(my-ly)*.12;
      dot.style.transform=`translate(${mx}px,${my}px)`;ring.style.transform=`translate(${rx}px,${ry}px)`;
      cur.style.transform=`translate(${lx+22}px,${ly+18}px)`;
      if(Math.abs(mx-rx)<0.15&&Math.abs(my-ry)<0.15&&Math.abs(mx-lx)<0.15&&Math.abs(my-ly)<0.15) cursorDirty=false;
    }
    requestAnimationFrame(loop);
  })();
}

/* ===== DESIGN reel ===== */
(function(){
  const box=$('#d-reel');
  const allWorks=publicDesign();
  const workRows=new Map(allWorks.map(w=>{
    const r=document.createElement('div');r.className='r-row';r.dataset.work=w.id;
    r.innerHTML=`<div class="r-title"><small></small>${w.title}</div><span class="lab l">${w.title}</span><span class="lab r">${[w.client,w.year].filter(Boolean).join(' · ')}</span><a class="im"></a>`;
    afterIntro(()=>ensureDesignMedia(w).then(() => mountWorkPreview(w, r.querySelector('.im'))));
    const link=r.querySelector('.im');
    link.href=workURL(w);
    link.setAttribute('aria-label',w.title);
    link.onclick=e=>{if(dragMoved)e.preventDefault()};
    r.querySelector('.im').onmousemove=()=>cursorLabel('View');r.querySelector('.im').onmouseleave=()=>cursorLabel('');
    box.appendChild(r);
    return [w,r];
  }));
  let items=[],rows=[],N=0;
  const mod=(a,n)=>((a%n)+n)%n,short=d=>{d=mod(d+N/2,N)-N/2;return d};
  let cur=0,target=0,act=-1,dragMoved=false;
  D.updateReel=()=>{
    markGridHoverChanged();
    items=allWorks.filter(w=>workHasMedia(w)&&(D.filter==='All'||w.tag===D.filter));
    N=items.length;
    rows=items.map(w=>workRows.get(w));
    workRows.forEach(row=>{row.hidden=true});
    items.forEach((w,i)=>{
      const row=rows[i];
      row.hidden=false;
      row.querySelector('small').textContent=pad(i+1)+' / '+pad(N)+(w.client?' — '+w.client:'');
      row.querySelector('.im').href=workURL(w,D.filter);
    });
    cur=target=0;
    act=-1;
  };
  D.updateReel();
  const H=()=>innerHeight,SQ=()=>Math.min(H()*.82,innerWidth*.50,900),minH=()=>Math.max(54,H()*.085);
  const inset=6,narrow=()=>innerWidth<=820;
  let rowMax=400,syncedW=-1,syncedH=-1;
  const syncMedia=()=>{
    const h=box.clientHeight||H();
    if(h===syncedH && innerWidth===syncedW) return;
    syncedW=innerWidth;syncedH=h;
    if(!narrow()){
      const original=SQ()*9/16+52;
      const edge=parseFloat(getComputedStyle(document.body).getPropertyValue('--work-edge'))||34;
      const byWidth=Math.max(180,innerWidth-edge*2);
      const avail=Math.max(120,h-inset*2-16);
      const large=Math.min(byWidth*9/16,avail);
      const height=(original+large)/2;
      box.style.setProperty('--media-width',(height*16/9)+'px');
      rowMax=height+inset*2+1;
      return;
    }
    const edge=parseFloat(getComputedStyle(document.body).getPropertyValue('--work-edge'))||18;
    const byWidth=Math.max(180,innerWidth-edge*2);
    const avail=Math.max(120,h-inset*2-16);
    const height=Math.min(byWidth*9/16,avail);
    box.style.setProperty('--media-width',(height*16/9)+'px');
    rowMax=height+inset*2+1;
  };
  const maxH=()=>rowMax;
  syncMedia();
  addEventListener('resize',syncMedia);
  const K=(()=>{let t=0;for(let x=-.5;x<.5;x+=.001)t+=Math.exp(-x*x*1.6)*.001;return t})();const h=u=>minH()+(maxH()-minH())/K*Math.exp(-u*u*1.6);
  const Y=u=>{const st=.05;let y=0,s=Math.sign(u),a=Math.abs(u);for(let x=0;x<a;x+=st)y+=h(x+st/2)*Math.min(st,a-x);return s*y};
  function frame(){
    if(document.body.classList.contains('intro-on')||document.hidden){
      requestAnimationFrame(frame);return;
    }
    const onDesign=document.body.dataset.sec==='design';
    const settling=Math.abs(target-cur)>0.002;
    if(onDesign||settling) cur+=(target-cur)*.09;
    if(N && onDesign&&document.body.classList.contains('reel-on')){
      syncMedia();
      const c=box.clientHeight/2,m=mod(cur,N);
      rows.forEach((r,i)=>{let u=short(i-m);const top=c+Y(u-.5),bot=c+Y(u+.5);
        if(bot<-50||top>H()+50){r.style.visibility='hidden';return}r.style.visibility='';
        r.style.transform=`translateY(${top}px)`;r.style.height=(bot-top)+'px';r.classList.toggle('act',Math.abs(u)<.5)});
      act=Math.round(m)%N;
    }
    const workVisible = onDesign && !$('#index').classList.contains('open');
    const gridLive = workVisible && !document.body.classList.contains('reel-on');
    if (!gridLive) {
      document.querySelectorAll('#d-grid video').forEach(video=>{if(!video.paused) video.pause()});
    } else {
      document.querySelectorAll('#d-grid video.fg').forEach(video=>{
        if(!video.getAttribute('src') && video.dataset.src){
          video.preload='metadata';
          video.src=video.dataset.src;
        }
        if(video.paused && (video.currentSrc||video.src)) video.play().catch(()=>{});
      });
    }
    if (!workVisible) {
      if(activeWorkVideo) setWorkVideo(null);
    } else if (document.body.classList.contains('reel-on')) {
      if(!box.querySelector('.im.show-main video.hover-main')) setWorkVideo(rows[act]?.querySelector('.im video:not(.hover-main)') || null);
    } else if (gridHoverChanged) {
      gridHoverChanged = false;
      setWorkVideo(hoveredGridVideo());
    }
    requestAnimationFrame(frame)}
  frame();
  bindHoverPlay(box);
  box.addEventListener('wheel',e=>{e.preventDefault();if(N<2)return;target+=(Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX)/180},{passive:false});
  let sy=null,st0=0;
  box.addEventListener('pointerdown',e=>{sy=N>1?e.clientY:null;st0=target;dragMoved=false});
  addEventListener('pointermove',e=>{if(sy===null)return;const d=(sy-e.clientY)/90;if(Math.abs(sy-e.clientY)>6)dragMoved=true;target=st0+d});
  addEventListener('pointerup',()=>{if(sy!==null){sy=null;target=Math.round(target);setTimeout(()=>dragMoved=false,30)}});
  let snapT;box.addEventListener('wheel',()=>{clearTimeout(snapT);snapT=setTimeout(()=>target=Math.round(target),160)},{passive:true});
  addEventListener('keydown',e=>{if(document.body.dataset.sec!=='design'||!document.body.classList.contains('reel-on')||$('#viewer').classList.contains('open'))return;
    if(N>1 && e.key==='ArrowDown')target=Math.round(target)+1;if(N>1 && e.key==='ArrowUp')target=Math.round(target)-1;if(e.key==='Enter' && !e.target.closest('a,button'))openViewer(items[act])});
  $$('[data-rv]').forEach(b=>b.onclick=()=>{$$('[data-rv]').forEach(x=>x.classList.toggle('on',x===b));document.body.classList.toggle('reel-on',b.dataset.rv==='reel')});
  window.__openWorkGrid=()=>{document.body.classList.remove('reel-on');$$('[data-rv]').forEach(x=>x.classList.toggle('on',x.dataset.rv==='grid'))};
  $('[data-rt]').onclick=()=>{const d=box.classList.toggle('dark');document.body.classList.toggle('reel-dark',d)};
})();
/* ---------- start ---------- */
function fromHash(){const h=location.hash.slice(1);
  const openGrid=new URLSearchParams(location.search).get('view')==='grid';
  // Under the flash, never reveal About — post-intro landing is Featured.
  if(document.body.classList.contains('intro-on') && h!=='design' && h!=='selected' && h!=='contact'){
    show(window.__POST_INTRO_SEC||'selected');
    return;
  }
  if(h==='contact'){
    if(!SECTIONS[SEC])show(window.__POST_INTRO_SEC||'selected');
    afterIntro(openContact);
    if(!document.body.classList.contains('intro-on'))openContact();
    return;
  }
  closeContact();
  if(SECTIONS[h]){show(h);if(h==='design'&&openGrid)window.__openWorkGrid();return}
  const w=WORKS.find(x=>x.id===h);if(w&&SECTIONS[w.sec])return show(w.sec,{id:w.id});show(window.__POST_INTRO_SEC||'selected')}
fromHash();addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h==='contact'||h!==SEC&&!(SEC==='strategy'&&S.view[S.cur].id===h))fromHash()});
setTimeout(()=>document.body.classList.add('ready'),120);

}

// Intro text compositing over the background film.
if (!document.getElementById('chif-intro-text-blend')) {
  const style = document.createElement('style');
  style.id = 'chif-intro-text-blend';
  style.textContent = `#intro > .i-top { mix-blend-mode:normal; }
#intro .i-top span,
#intro > :is(.i-word,.i-cap,.i-secs) {
  mix-blend-mode:normal;
  color:#ebebe9;
  opacity:1;
}
#intro > .i-slash { mix-blend-mode:normal; background:#ebebe9; }`;
  document.head.appendChild(style);
}
