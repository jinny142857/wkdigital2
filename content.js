/**
 * ============================================================================
 * 서울원광초등학교 〔AI·에듀테크 활용 약속〕 콘텐츠 설정 파일
 * ============================================================================
 * 학교명, 약속 이름, 교표, 배지 이미지, 가치별 만화·설명·미션·약속은
 * 모두 이 파일 한곳에서만 수정하시면 됩니다.
 * ============================================================================
 */

window.APP_CONTENT = {
  // 1. 학교 및 앱 기본 정보
  schoolName: "서울원광초등학교",
  appTitle: "〔AI·에듀테크 활용 약속〕",
  subtitle: "다섯 개의 보물섬을 탐험하며 우리들의 AI 활용 약속을 모아 보아요!",
  startButtonText: "탐험 시작하기",

  // 교표 이미지 경로 (비워 두면 회색 자리에 '교표' 글자가 보입니다)
  // 예시: "./images/school_emblem.png"
  emblemImage: "",
  emblemPlaceholderText: "교표",

  // 보물섬 지도 배경 이미지 경로 (비워 두면 기본 바다 배경이 보입니다)
  mapImage: "src/assets/images/road_map_1797307451283.jpg",

  // 열린 보물상자 이미지 경로
  chestImage: "src/assets/images/treasure_chest_open.png",

  // 학교 상징색 및 포인트 색상 (원하는 색상 코드로 바꾸면 앱 전체 포인트 색이 바뀝니다)
  themeColors: {
    schoolPrimary: "#0284C7",   // 주요 버튼 및 강조색 (시원한 오션 블루)
    schoolSecondary: "#0D9488", // 보조 강조색 (에메랄드 바다)
    treasureGold: "#F59E0B"     // 보물상자·상장 황금색
  },

  // 2. 다짐서(상장) 문구 설정
  certificate: {
    title: "AI·에듀테크 활용 다짐서",
    introText: "나는 다섯 개의 보물섬 탐험을 마치고, 다음의 약속을 소중히 지키겠습니다.",
    sealText: "서울원광초\n약속 인증",
    downloadFileName: "서울원광초등학교_AI에듀테크_활용약속_다짐서.png"
  },

  // 3. 5대 핵심 가치 (보물섬 5개)
  // - comicPanels: 4컷 만화 데이터 배열. 비워 두면([]) 설명부터 시작합니다.
  //   각 항목은 이미지 경로 문자열이거나 { image, text, speaker, bubble } 객체입니다.
  // - description: 핵심 가치 설명 문장 (아직 비어 있으면 "(설명 자리)")
  // - mission: 모의 디벗 화면 상황 미션 객체 (type: "sequence" | "dismiss" | "rewrite" | "mask" | "sticker"). 비워 두면(null) 건너뜁니다.
  // - pledges: 약속 체크 항목 3개 ({ text: "약속 문장", source: "출처" })
  // - badgeImage: 배지 이미지 경로 (비워 두면 원형 배지 자리에 가치 이름만 보입니다)
  values: [
    {
      id: "agency",
      order: 1,
      name: "주도성",
      islandName: "1섬 · 주도성 섬",
      color: "#0284C7",
      badgeImage: "src/assets/images/badge_1_agency.png",
      comicPanels: [
        {
          image: "src/assets/images/comic_agency_1.jpg",
          audio: "src/assets/audio/comic_agency_1.wav",
          speaker: "지우",
          text: "디벗에서 필요한 자료를 바로 찾았어!",
          bubble: "pos-p1"
        },
        {
          image: "src/assets/images/comic_agency_2.jpg",
          audio: "src/assets/audio/comic_agency_2.wav",
          speaker: "지우",
          text: "확인 안 하고 이대로 공책에 옮겨 적을까?",
          bubble: "pos-p2"
        },
        {
          image: "src/assets/images/comic_agency_3.jpg",
          audio: "src/assets/audio/comic_agency_3.wav",
          speaker: "선생님",
          text: "지우야, 맞는지 책으로 다시 확인해 볼까?",
          bubble: "pos-p3"
        },
        {
          image: "src/assets/images/comic_agency_4.jpg",
          audio: "src/assets/audio/comic_agency_4.wav",
          speaker: "지우",
          text: "책으로 직접 확인하니 정확히 알겠어요!",
          bubble: "pos-p4"
        }
      ],
      description: "AI·에듀테크는 도구일 뿐, 스스로 판단하고 결정해요.",
      mission: {
        type: "sequence",
        deviceTitle: "과제 해결 순서 보드",
        title: "스스로 생각하는 순서 누르기",
        situation: "사회 보고서를 쓰기 위해 디벗을 막 켜려고 해요.",
        instruction: "디벗을 주도적으로 쓰는 올바른 순서를 처음 할 일부터 차례대로 눌러요.",
        items: [
          { emoji: "🔍", text: "디벗에서 궁금한 자료 찾아보기", correctOrder: 2 },
          { emoji: "✏️", text: "내 생각과 느낌을 담아 보고서 완성하기", correctOrder: 4 },
          { emoji: "💭", text: "내 머릿속 생각 먼저 공책에 적기", correctOrder: 1 },
          { emoji: "📖", text: "찾은 내용이 맞는지 책이나 선생님께 확인하기", correctOrder: 3 }
        ],
        hint: "디벗을 켜기 전에 먼저 할 일과, 자료를 찾은 뒤에 무엇을 확인해야 할지 차례대로 떠올려 봐요.",
        learned: "디벗을 쓰기 전에 스스로 먼저 생각하고, 찾은 정보는 꼭 확인한 뒤 나의 생각이 담기도록 완성해요."
      },
      pledges: [
        { text: "디벗과 에듀테크를 쓰기 전에 스스로 먼저 생각하겠습니다.", source: "활용 전·40쪽" },
        { text: "디벗에서 찾은 정보가 맞는지 책이나 선생님께 다시 확인하겠습니다.", source: "활용 중·40쪽" },
        { text: "활동을 마친 뒤 최종 결과물에 나의 생각이 담겨 있는지 확인하겠습니다.", source: "활용 후·41쪽" }
      ]
    },
    {
      id: "purposefulness",
      order: 2,
      name: "합목적성",
      islandName: "2섬 · 합목적성 섬",
      color: "#F97316",
      badgeImage: "src/assets/images/badge_2_purposefulness.png",
      comicPanels: [
        {
          image: "src/assets/images/comic_purposefulness_1.jpg",
          audio: "src/assets/audio/comic_purposefulness_1.wav",
          speaker: "지우",
          text: "오늘 수업 자료를 디벗으로 찾아볼까?",
          bubble: "pos-p1"
        },
        {
          image: "src/assets/images/comic_purposefulness_2.jpg",
          audio: "src/assets/audio/comic_purposefulness_2.wav",
          speaker: "지우",
          text: "우와, 재미있는 영상도 잠깐만 볼까?",
          bubble: "pos-p2"
        },
        {
          image: "src/assets/images/comic_purposefulness_3.jpg",
          audio: "src/assets/audio/comic_purposefulness_3.wav",
          speaker: "민준",
          text: "지우야, 우리 먼저 학습 목표부터 찾자!",
          bubble: "pos-p3"
        },
        {
          image: "src/assets/images/comic_purposefulness_4.jpg",
          audio: "src/assets/audio/comic_purposefulness_4.wav",
          speaker: "지우",
          text: "그래! 수업에 꼭 필요한 자료만 찾을게.",
          bubble: "pos-p4"
        }
      ],
      description: "우리의 배움과 성장에 꼭 도움이 될 때만 바르게 활용해요.",
      mission: {
        type: "dismiss",
        deviceTitle: "수업 중 디벗 알림 창",
        title: "수업과 상관없는 알림 닫기",
        situation: "과학 시간에 '식물의 자람'을 조사하려고 디벗을 열었는데 여러 알림이 떴어요.",
        instruction: "오늘 과학 학습 목표와 상관없는 알림만 오른쪽 ✕ 버튼을 눌러 닫아요.",
        items: [
          { emoji: "🌱", text: "[우리 반 학습방] 강낭콩 자람 관찰 기록지", shouldDismiss: false },
          { emoji: "🦒", text: "[추천 영상] 세상에서 가장 키 큰 기린의 비밀", shouldDismiss: true },
          { emoji: "📖", text: "[과학 교과서] 식물의 잎과 줄기 비교 사진", shouldDismiss: false },
          { emoji: "🌸", text: "[인기 퀴즈] 나와 닮은 꽃 찾기 테스트", shouldDismiss: true },
          { emoji: "🎮", text: "[새 알림] 친구가 보낸 쉬는 시간 게임 초대", shouldDismiss: true }
        ],
        hint: "재미있거나 궁금해 보여도 오늘 과학 학습 목표인 '식물의 자람 조사'와 상관없다면 닫아야 해요.",
        learned: "디벗은 단순한 호기심이나 재미가 아니라 정해진 수업 학습 목표에 맞게 활용해요."
      },
      pledges: [
        { text: "디벗과 에듀테크는 수업을 위한 도구이므로 수업 목적으로만 쓰겠습니다.", source: "활용 전·40쪽" },
        { text: "단순한 호기심이나 재미가 아니라 정해진 학습 목표에 맞게 활용하겠습니다.", source: "활용 중·40쪽" },
        { text: "수업의 학습 목적과 관련 없이 디벗을 무분별하게 쓰지 않겠습니다.", source: "활용 후·41쪽" }
      ]
    },
    {
      id: "inclusiveness",
      order: 3,
      name: "포용성",
      islandName: "3섬 · 포용성 섬",
      color: "#F43F5E",
      badgeImage: "src/assets/images/badge_3_inclusiveness.png",
      comicPanels: [
        {
          image: "src/assets/images/comic_inclusiveness_1.jpg",
          audio: "src/assets/audio/comic_inclusiveness_1.wav",
          speaker: "지우",
          text: "내 디벗으로 과제 준비를 빨리 시작해야지!",
          bubble: "pos-top-left-jiwoo"
        },
        {
          image: "src/assets/images/comic_inclusiveness_2.jpg",
          audio: "src/assets/audio/comic_inclusiveness_2.wav",
          speaker: "지우",
          text: "혼자 하면 훨씬 빠르게 끝낼 수 있겠지?",
          bubble: "pos-top-left-jiwoo"
        },
        {
          image: "src/assets/images/comic_inclusiveness_3.jpg",
          audio: "src/assets/audio/comic_inclusiveness_3.wav",
          speaker: "지우",
          text: "어? 민준이가 힘들어하네. 같이 해야겠다!",
          bubble: "pos-top-left-jiwoo"
        },
        {
          image: "src/assets/images/comic_inclusiveness_4.jpg",
          audio: "src/assets/audio/comic_inclusiveness_4.wav",
          speaker: "민준",
          text: "지우야 고마워! 같이 하니 훨씬 재밌다!",
          bubble: "pos-top-right-down"
        }
      ],
      description: "누구도 소외되지 않고 모두가 함께 배우며 참여하도록 써요.",
      mission: {
        type: "rewrite",
        deviceTitle: "우리 반 모둠 채팅방",
        title: "속상한 말을 다정한 말로 바꾸기",
        situation: "모둠 친구들과 디벗으로 발표를 함께 준비하는 채팅방이에요.",
        instruction: "친구를 속상하게 하거나 따돌리는 말풍선을 눌러 다정하고 존중하는 말로 바꿔요.",
        items: [
          { emoji: "💬", text: "\"민준아, 여기까지 찾았는데 다음 사진도 같이 골라 볼래?\"", shouldRewrite: false },
          { emoji: "😤", text: "\"너 왜 이렇게 느려? 답답하니까 내가 혼자 다 할게.\"", shouldRewrite: true, revisedEmoji: "😊", revisedText: "\"천천히 해도 괜찮아! 어려운 부분 있으면 같이 해 보자.\"" },
          { emoji: "🙄", text: "\"네가 찾은 자료는 별로니까 말하지 말고 내 것만 쓰자.\"", shouldRewrite: true, revisedEmoji: "🤝", revisedText: "\"네가 찾은 자료도 좋다! 우리 생각도 함께 합쳐 보자.\"" },
          { emoji: "✨", text: "\"우리 모둠 발표 자료가 점점 멋져지고 있어. 고마워!\"", shouldRewrite: false }
        ],
        hint: "친구가 이 말을 읽었을 때 존중받는 기분이 들고 함께 참여하고 싶을지 생각해 봐요.",
        learned: "온오프라인에서 친구를 존중하는 말과 행동을 하고, 혼자만이 아니라 친구와 함께 협력하며 성장해요."
      },
      pledges: [
        { text: "선생님, 친구와 함께 사용하며 서로 협력할 마음을 준비하겠습니다.", source: "활용 전·40쪽" },
        { text: "기기를 쓸 때 온오프라인에서 친구를 존중하는 말과 행동을 하겠습니다.", source: "활용 중·40쪽" },
        { text: "나 혼자만의 성취가 아니라 친구들과 함께 성장하도록 노력하겠습니다.", source: "활용 후·41쪽" }
      ]
    },
    {
      id: "safety",
      order: 4,
      name: "안전성",
      islandName: "4섬 · 안전성 섬",
      color: "#059669",
      badgeImage: "src/assets/images/badge_4_safety.png",
      comicPanels: [
        {
          image: "src/assets/images/comic_safety_1.jpg",
          audio: "src/assets/audio/comic_safety_1.wav",
          speaker: "지우",
          text: "디벗에서 수업에 필요한 사진을 찾고 있어.",
          bubble: "pos-p1"
        },
        {
          image: "src/assets/images/comic_safety_2.jpg",
          audio: "src/assets/audio/comic_safety_2.wav",
          speaker: "지우",
          text: "어? 갑자기 이상한 화면이 떴어. 어떡하지?",
          bubble: "pos-p2"
        },
        {
          image: "src/assets/images/comic_safety_3.jpg",
          audio: "src/assets/audio/comic_safety_3.wav",
          speaker: "선생님",
          text: "놀랐지? 바로 알려 줘서 정말 고마워!",
          bubble: "pos-p3"
        },
        {
          image: "src/assets/images/comic_safety_4.jpg",
          audio: "src/assets/audio/comic_safety_4.wav",
          speaker: "지우",
          text: "이상할 땐 혼자 누르지 않고 바로 말해요!",
          bubble: "pos-top-right-down"
        }
      ],
      description: "몸과 마음의 건강, 소중한 개인정보를 안전하게 지켜요.",
      mission: {
        type: "mask",
        deviceTitle: "학습 게시판 질문 입력창",
        title: "질문 올리기 전에 개인정보 가리기",
        situation: "모두가 볼 수 있는 학습 게시판 질문 입력창에 글을 다 적었어요.",
        instruction: "올리기 버튼을 누르기 전에, 남에게 알려지면 안 되는 개인정보 조각만 눌러서 🔒 가려요.",
        items: [
          { emoji: "📛", text: "이름: 김지우", shouldMask: true },
          { emoji: "🏠", text: "주소: 행복로 15번길 햇살아파트", shouldMask: true },
          { emoji: "📱", text: "전화번호: 010-1234-5678", shouldMask: true },
          { emoji: "🦕", text: "관심 주제: 공룡 화석", shouldMask: false },
          { emoji: "❓", text: "질문: 화석은 어떻게 오랜 시간 남을 수 있나요?", shouldMask: false }
        ],
        hint: "다른 사람이 내 이름, 집 주소, 전화번호를 알게 되면 위험할 수 있으니 소중한 개인정보만 콕 눌러 가려요.",
        learned: "이름·주소·전화번호 같은 개인정보와 계정 정보는 남에게 알리거나 함부로 입력하지 않고 안전하게 지켜요."
      },
      pledges: [
        { text: "이름·주소·전화번호 같은 개인정보와 계정 정보를 남에게 알리거나 함부로 입력하지 않겠습니다.", source: "활용 전·40쪽" },
        { text: "수업 중에는 게임이나 유튜브처럼 수업과 관련 없는 내용을 찾지 않겠습니다.", source: "활용 중·40쪽" },
        { text: "불편하거나 이상한 내용을 보게 되면 선생님이나 부모님께 바로 말씀드리겠습니다.", source: "활용 후·41쪽" }
      ]
    },
    {
      id: "transparency",
      order: 5,
      name: "투명성",
      islandName: "5섬 · 투명성 섬",
      color: "#7C3AED",
      badgeImage: "src/assets/images/badge_5_transparency.png",
      comicPanels: [
        {
          image: "src/assets/images/comic_transparency_1.jpg",
          audio: "src/assets/audio/comic_transparency_1.wav",
          speaker: "지우",
          text: "디벗에서 찾은 멋진 자료를 보고서에 적자!",
          bubble: "pos-p1"
        },
        {
          image: "src/assets/images/comic_transparency_2.jpg",
          audio: "src/assets/audio/comic_transparency_2.wav",
          speaker: "지우",
          text: "다 옮겨 적었으니 이대로 바로 제출할까?",
          bubble: "pos-p2"
        },
        {
          image: "src/assets/images/comic_transparency_3.jpg",
          audio: "src/assets/audio/comic_transparency_3.wav",
          speaker: "선생님",
          text: "지우야, 어디서 찾은 자료인지도 적어 볼까?",
          bubble: "pos-p3"
        },
        {
          image: "src/assets/images/comic_transparency_4.jpg",
          audio: "src/assets/audio/comic_transparency_4.wav",
          speaker: "지우",
          text: "네! 가져온 자료의 출처를 꼭 밝힐게요.",
          bubble: "pos-top-right-down"
        }
      ],
      description: "어디서 어떤 도움을 받았는지 솔직히 밝혀 믿음을 지켜요.",
      mission: {
        type: "sticker",
        deviceTitle: "디벗 발표 자료 슬라이드",
        title: "가져온 자료에 출처 스티커 붙이기",
        situation: "'바다 동물 보호' 발표 자료를 만들고 마지막으로 슬라이드를 살펴보고 있어요.",
        instruction: "내가 직접 만들지 않고 밖에서 가져왔거나 도움을 받은 자료 칸을 눌러 🏷️ 출처 스티커를 붙여요.",
        items: [
          { emoji: "🎨", text: "내가 공책에 직접 그려 찍은 바다 그림", needsSticker: false },
          { emoji: "🌐", text: "인터넷 백과사전에서 찾아 옮긴 고래 설명", needsSticker: true },
          { emoji: "📷", text: "내가 바닷가 체험 학습에서 직접 찍은 사진", needsSticker: false },
          { emoji: "🤖", text: "에듀테크 도구의 도움으로 정리한 보호 방법", needsSticker: true },
          { emoji: "🖼️", text: "뉴스 기사에서 저장해 온 바다거북 사진", needsSticker: true }
        ],
        hint: "내가 직접 그리거나 찍은 것이 아니라 인터넷·책·AI 등에서 가져오거나 도움받은 부분에는 모두 표시해야 해요.",
        learned: "과제를 만들 때 내가 스스로 생각한 부분과 가져오거나 도움받은 자료를 구분해 출처를 정직하게 밝혀요."
      },
      pledges: [
        { text: "선생님께 디벗과 에듀테크를 어디까지 써도 되는지 미리 안내받겠습니다.", source: "활용 전·40쪽" },
        { text: "과제를 만들 때 가져온 자료의 출처를 정직하게 밝히고 표시하겠습니다.", source: "활용 중·40쪽" },
        { text: "가져온 자료에서 도움받은 부분과 내가 스스로 생각한 부분을 구분해 밝히겠습니다.", source: "활용 후·41쪽" }
      ]
    }
  ]
};
