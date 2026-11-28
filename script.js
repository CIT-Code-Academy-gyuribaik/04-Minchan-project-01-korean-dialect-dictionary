// 방언 데이터: 필요한 항목은 여기에 계속 추가하면 됩니다.
// 예문과 뜻은 예시이므로, 지역 화자의 검수를 거쳐 보강해 주세요.
// pronunciation: 실제로 읽는 소리를 한글로 적은 것입니다 (예: 옵서예 → 옵써예).
// romanization: 같은 소리를 알파벳으로 적은 것입니다. 대략적인 표기이므로 참고용으로 봐 주세요.

const ENTRIES = [
  {
    word: "혼저옵서예",
    pronunciation: "혼저옵써예",
    romanization: "hon-jeo-op-sseo-ye",
    region: "제주",
    meaning: "어서 오세요 (환영의 인사)",
    example: "먼 길 오느라 고생했저. 혼저옵서예.",
  },
  {
    word: "하영",
    pronunciation: "하영",
    romanization: "ha-yeong",
    region: "제주",
    meaning: "많이",
    example: "밥을 하영 먹어사 힘이 나곡.",
  },
  {
    word: "오데",
    pronunciation: "오데",
    romanization: "o-de",
    region: "경상",
    meaning: "어디",
    example: "니 오데 갔다 인자 왔노?",
  },
  {
    word: "머",
    pronunciation: "머",
    romanization: "meo",
    region: "경상",
    meaning: "무엇, 뭐",
    example: "머 하고 있노?",
  },
  {
    word: "거시기",
    pronunciation: "거시기",
    romanization: "geo-si-gi",
    region: "전라",
    meaning: "이름이 금방 떠오르지 않는 사람이나 물건을 가리킬 때 쓰는 말",
    example: "그거 거시기 어디 뒀냐?",
  },
  {
    word: "허벌나게",
    pronunciation: "허벌라게",
    romanization: "heo-beol-la-ge",
    region: "전라",
    meaning: "매우, 몹시",
    example: "날씨가 허벌나게 덥네잉.",
  },
  {
    word: "그려유",
    pronunciation: "그려유",
    romanization: "geu-ryeo-yu",
    region: "충청",
    meaning: "그래요 (동의할 때 쓰는 말)",
    example: "오늘 저녁에 비 온다구유? 그려유.",
  },
  {
    word: "감자바우",
    pronunciation: "감자바우",
    romanization: "gamja-bau",
    region: "강원",
    meaning: "감자를 많이 먹고 사는 강원도 사람을 놀리거나 친근하게 부르는 말",
    example: "우리 할아버지는 영락없는 감자바우셨지.",
  },
  {
    word: "쉐",
    pronunciation: "쉐",
    romanization: "swe",
    region: "제주",
    meaning: "소(牛)",
    example: "쉐 한 마리가 밭에서 풀을 뜯고 이서.",
  },
  {
    word: "도새기",
    pronunciation: "도새기",
    romanization: "do-sae-gi",
    region: "제주",
    meaning: "돼지",
    example: "도새기 새끼가 막 태어났저.",
  },
  {
    word: "구젱기",
    pronunciation: "구젱기",
    romanization: "gu-jeng-gi",
    region: "제주",
    meaning: "달팽이",
    example: "비 온 뒤라 돌담에 구젱기가 많아.",
  },
  {
    word: "올레",
    pronunciation: "올레",
    romanization: "ol-le",
    region: "제주",
    meaning: "집 대문에서 큰길까지 이어지는 좁은 골목길",
    example: "올레를 지나 바당까지 걸어갔저.",
  },
  {
    word: "다 아이가",
    pronunciation: "다 아이가",
    romanization: "da ai-ga",
    region: "경상",
    meaning: "~잖아 (당연한 사실을 강조할 때 쓰는 말)",
    example: "이거 참 좋다 아이가.",
  },
  {
    word: "와",
    pronunciation: "와",
    romanization: "wa",
    region: "경상",
    meaning: "왜",
    example: "와 벌써 가노? 조금 더 있다 가래이.",
  },
  {
    word: "마이",
    pronunciation: "마이",
    romanization: "ma-i",
    region: "경상",
    meaning: "많이",
    example: "오늘 손님이 마이 왔다.",
  },
  {
    word: "하이소",
    pronunciation: "하이소",
    romanization: "ha-i-so",
    region: "경상",
    meaning: "하세요 (높임을 나타내는 어미)",
    example: "앉으이소. 차 한잔 하이소.",
  },
  {
    word: "싸게",
    pronunciation: "싸게",
    romanization: "ssa-ge",
    region: "경상",
    meaning: "빨리",
    example: "싸게 온나, 밥 식는다.",
  },
  {
    word: "쪼매",
    pronunciation: "쪼매",
    romanization: "jjo-mae",
    region: "경상",
    meaning: "조금, 약간",
    example: "쪼매만 기다리래이.",
  },
  {
    word: "오메",
    pronunciation: "오메",
    romanization: "o-me",
    region: "전라",
    meaning: "놀라거나 감탄할 때 내는 소리",
    example: "오메, 이게 누구여!",
  },
  {
    word: "징하다",
    pronunciation: "징하다",
    romanization: "jing-ha-da",
    region: "전라",
    meaning: "지긋지긋하다, 몹시 대단하다",
    example: "비가 징허게도 오네잉.",
  },
  {
    word: "뭣이여",
    pronunciation: "뭐시여",
    romanization: "meo-si-yeo",
    region: "전라",
    meaning: "무엇이냐, 무엇이야",
    example: "그건 뭣이여?",
  },
  {
    word: "시방",
    pronunciation: "시방",
    romanization: "si-bang",
    region: "전라",
    meaning: "지금",
    example: "시방 어디 가는 중이여?",
  },
  {
    word: "안즉",
    pronunciation: "안즉",
    romanization: "an-jeuk",
    region: "전라",
    meaning: "아직",
    example: "밥은 안즉 안 먹었어라.",
  },
  {
    word: "아녀유",
    pronunciation: "아녀유",
    romanization: "a-nyeo-yu",
    region: "충청",
    meaning: "아니에요",
    example: "아녀유, 지가 한 게 아니구먼유.",
  },
  {
    word: "올매나",
    pronunciation: "올매나",
    romanization: "ol-mae-na",
    region: "충청",
    meaning: "얼마나",
    example: "올매나 기다렸는지 몰라유.",
  },
  {
    word: "구먼",
    pronunciation: "구먼",
    romanization: "gu-meon",
    region: "충청",
    meaning: "~군요 (새로 알게 되었을 때 쓰는 어미)",
    example: "그 사람 참 부지런하구먼.",
  },
  {
    word: "슈",
    pronunciation: "슈",
    romanization: "syu",
    region: "충청",
    meaning: "~요 (해요체를 나타내는 어미)",
    example: "점심 먹었슈?",
  },
  {
    word: "땜시",
    pronunciation: "땜시",
    romanization: "ttaem-si",
    region: "충청",
    meaning: "때문에",
    example: "비 땜시 소풍이 취소됐슈.",
  },
  {
    word: "강냉이",
    pronunciation: "강냉이",
    romanization: "gang-naeng-i",
    region: "강원",
    meaning: "옥수수",
    example: "여름에 강냉이 쪄 먹는 게 최고지.",
  },
  {
    word: "마실",
    pronunciation: "마실",
    romanization: "ma-sil",
    region: "강원",
    meaning: "이웃집이나 이웃 마을에 놀러 감",
    example: "저녁 먹고 마실 가자.",
  },
  {
    word: "뽀시래기",
    pronunciation: "뽀시래기",
    romanization: "ppo-si-rae-gi",
    region: "강원",
    meaning: "어린아이를 귀엽게 이르는 말",
    example: "저 뽀시래기가 벌써 이렇게 컸네.",
  },
  {
    word: "할망",
    pronunciation: "할망",
    romanization: "hal-mang",
    region: "제주",
    meaning: "할머니",
    example: "할망이 지슬을 쪄 줬저.",
  },
  {
    word: "하르방",
    pronunciation: "하르방",
    romanization: "ha-reu-bang",
    region: "제주",
    meaning: "할아버지",
    example: "하르방은 아침마다 밭에 나가곡.",
  },
  {
    word: "지슬",
    pronunciation: "지슬",
    romanization: "ji-seul",
    region: "제주",
    meaning: "감자",
    example: "지슬 한 소쿠리를 쪄서 먹었저.",
  },
  {
    word: "식게",
    pronunciation: "식께",
    romanization: "sik-kke",
    region: "제주",
    meaning: "제사",
    example: "내일이 큰아방 식게라 일찍 가사 해.",
  },
  {
    word: "머들",
    pronunciation: "머들",
    romanization: "meo-deul",
    region: "제주",
    meaning: "밭 가장자리에 돌을 쌓아 만든 돌무더기",
    example: "밭 머들 옆에 노랭이가 숨어 이서.",
  },
  {
    word: "행님",
    pronunciation: "행님",
    romanization: "haeng-nim",
    region: "경상",
    meaning: "형님, 형",
    example: "행님, 같이 밥 묵으러 가이소.",
  },
  {
    word: "보소",
    pronunciation: "보소",
    romanization: "bo-so",
    region: "경상",
    meaning: "여보세요, 여보게 (상대를 부를 때 쓰는 말)",
    example: "보소, 거기 잠깐만 있어 보소.",
  },
  {
    word: "모하노",
    pronunciation: "모하노",
    romanization: "mo-ha-no",
    region: "경상",
    meaning: "뭐 하니?",
    example: "저녁에 모하노?",
  },
  {
    word: "얼라",
    pronunciation: "얼라",
    romanization: "eol-la",
    region: "경상",
    meaning: "어린아이",
    example: "저 얼라 참 똘똘하데이.",
  },
  {
    word: "깨복쟁이",
    pronunciation: "깨복쨍이",
    romanization: "kkae-bok-jjaeng-i",
    region: "경상",
    meaning: "어릴 때부터 함께 자란 친구",
    example: "우리는 깨복쟁이 때부터 같이 놀았다.",
  },
  {
    word: "당께",
    pronunciation: "당께",
    romanization: "dang-kke",
    region: "전라",
    meaning: "~다니까 (강조하여 확인할 때 쓰는 말)",
    example: "그 집 음식이 참말로 맛있당께.",
  },
  {
    word: "그랑께",
    pronunciation: "그랑께",
    romanization: "geu-rang-kke",
    region: "전라",
    meaning: "그러니까",
    example: "그랑께 내가 뭐라고 했어.",
  },
  {
    word: "워매",
    pronunciation: "워매",
    romanization: "wo-mae",
    region: "전라",
    meaning: "놀라거나 당황했을 때 내는 소리",
    example: "워매, 소나기가 쏟아지네잉.",
  },
  {
    word: "쥬",
    pronunciation: "쥬",
    romanization: "ju",
    region: "충청",
    meaning: "~죠 (동의하거나 확인할 때 쓰는 어미)",
    example: "그렇쥬, 오늘 날씨가 좋쥬.",
  },
  {
    word: "맹글다",
    pronunciation: "맹글다",
    romanization: "maeng-geul-da",
    region: "충청",
    meaning: "만들다",
    example: "할머니가 떡을 맹글어 주셨슈.",
  },
  {
    word: "옥시기",
    pronunciation: "옥씨기",
    romanization: "ok-ssi-gi",
    region: "강원",
    meaning: "옥수수",
    example: "옥시기를 삶아서 한 입씩 나눠 먹었지.",
  },
  {
    word: "괘않다",
    pronunciation: "괘안타",
    romanization: "gwae-an-ta",
    region: "경상",
    meaning: "괜찮다",
    example: "괘않다, 천천히 와도 된다.",
  },
  {
    word: "인자",
    pronunciation: "인자",
    romanization: "in-ja",
    region: "경상",
    meaning: "이제, 지금",
    example: "인자 다 왔다, 조금만 더 가면 된다.",
  },
  {
    word: "묵다",
    pronunciation: "묵따",
    romanization: "muk-da",
    region: "경상",
    meaning: "먹다",
    example: "밥 묵었나?",
  },
  {
    word: "래이",
    pronunciation: "래이",
    romanization: "rae-i",
    region: "경상",
    meaning: "~거라, ~아라 (아랫사람에게 명령할 때 쓰는 어미)",
    example: "조심히 가래이.",
  },
  {
    word: "데이",
    pronunciation: "데이",
    romanization: "de-i",
    region: "경상",
    meaning: "~다, ~야 (확신이나 강조를 나타내는 어미)",
    example: "그건 내가 먼저 봤데이.",
  },
  {
    word: "우야노",
    pronunciation: "우야노",
    romanization: "u-ya-no",
    region: "경상",
    meaning: "어떡하니, 어떻게 하니",
    example: "지갑을 두고 왔다, 우야노?",
  },
  {
    word: "문디",
    pronunciation: "문디",
    romanization: "mun-di",
    region: "경상",
    meaning: "바보, 멍청이를 낮잡아 이르는 말 (친한 사이에서 농담으로 쓰기도 함)",
    example: "문디야, 그것도 모르나?",
  },
  {
    word: "아짐",
    pronunciation: "아짐",
    romanization: "a-jim",
    region: "전라",
    meaning: "아주머니",
    example: "아짐, 여그 김치 한 종지 더 주씨요.",
  },
  {
    word: "아재",
    pronunciation: "아재",
    romanization: "a-jae",
    region: "전라",
    meaning: "아저씨",
    example: "아재, 이것 얼마여?",
  },
  {
    word: "잉",
    pronunciation: "잉",
    romanization: "ing",
    region: "전라",
    meaning: "~네, ~지 (말끝을 부드럽게 하거나 확인할 때 쓰는 말)",
    example: "날씨가 참 좋구만잉.",
  },
  {
    word: "고맙수다",
    pronunciation: "고맙쑤다",
    romanization: "go-map-su-da",
    region: "제주",
    meaning: "고맙습니다",
    example: "도와줘서 고맙수다.",
  },
  {
    word: "이녁",
    pronunciation: "이녁",
    romanization: "i-nyeok",
    region: "제주",
    meaning: "당신, 자기 (상대방이나 자신을 가리킬 때 쓰는 말)",
    example: "이녁이 제일 좋아마씸.",
  },
  {
    word: "무사",
    pronunciation: "무사",
    romanization: "mu-sa",
    region: "제주",
    meaning: "왜",
    example: "무사 벌써 감서?",
  },
  {
    word: "이추룩",
    pronunciation: "이추룩",
    romanization: "i-chu-ruk",
    region: "제주",
    meaning: "이렇게",
    example: "이추룩 하면 안 된다.",
  },
  {
    word: "오름",
    pronunciation: "오름",
    romanization: "o-reum",
    region: "제주",
    meaning: "제주도의 작은 화산 언덕이나 산봉우리",
    example: "오름 위에 올라서 보니 바다가 다 보였저.",
  },
  {
    word: "바당",
    pronunciation: "바당",
    romanization: "ba-dang",
    region: "제주",
    meaning: "바다",
    example: "바당에서 물질하는 할망들이 많아.",
  },
  {
    word: "겨",
    pronunciation: "겨",
    romanization: "gyeo",
    region: "충청",
    meaning: "~거야, ~는 거야 (되묻거나 확인할 때 쓰는 어미)",
    example: "그걸 지금 뭐 하는겨?",
  },
  {
    word: "어데",
    pronunciation: "어데",
    romanization: "eo-de",
    region: "경상",
    meaning: "어디",
    example: "어데 갔다 왔노?",
  },
  {
    word: "이라노",
    pronunciation: "이라노",
    romanization: "i-ra-no",
    region: "경상",
    meaning: "이러니, 이러는 거니 (의외이거나 못마땅할 때 쓰는 말)",
    example: "와 이라노?",
  },
  {
    word: "뭐꼬",
    pronunciation: "뭐꼬",
    romanization: "mwo-kko",
    region: "경상",
    meaning: "뭐야, 뭐니",
    example: "이거 뭐꼬?",
  },
  {
    word: "자슥",
    pronunciation: "자슥",
    romanization: "ja-seuk",
    region: "경상",
    meaning: "자식 (친근하게 또는 얕잡아 부르는 말)",
    example: "이 자슥아, 밥 묵었나?",
  },
  {
    word: "니",
    pronunciation: "니",
    romanization: "ni",
    region: "경상",
    meaning: "너",
    example: "니는 어데 가노?",
  },
  {
    word: "머시마",
    pronunciation: "머시마",
    romanization: "meo-si-ma",
    region: "경상",
    meaning: "사내아이, 남자아이",
    example: "저 머시마 참 씩씩하데이.",
  },
  {
    word: "마",
    pronunciation: "마",
    romanization: "ma",
    region: "경상",
    meaning: "그냥, 그만 (가볍게 던지거나 거절할 때 쓰는 말)",
    example: "마 됐다, 신경 쓰지 마래이.",
  },
  {
    word: "뿌다",
    pronunciation: "뿌다",
    romanization: "ppu-da",
    region: "경상",
    meaning: "~버리다 (동작을 끝내 버렸음을 나타내는 말)",
    example: "밥을 다 먹어뿌렀다.",
  },
  {
    word: "단디",
    pronunciation: "단디",
    romanization: "dan-di",
    region: "경상",
    meaning: "단단히, 똑바로, 정신 차려서",
    example: "길 조심해서 단디 가래이.",
  },
  {
    word: "뭐라카노",
    pronunciation: "뭐라카노",
    romanization: "mwo-ra-ka-no",
    region: "경상",
    meaning: "뭐라고 하니?",
    example: "니 방금 뭐라카노?",
  },
  {
    word: "느그",
    pronunciation: "느그",
    romanization: "neu-geu",
    region: "경상",
    meaning: "너희",
    example: "느그 집에 언제 갈래?",
  },
  {
    word: "그라제",
    pronunciation: "그라제",
    romanization: "geu-ra-je",
    region: "전라",
    meaning: "그렇지",
    example: "그라제, 내가 뭐랬어.",
  },
  {
    word: "가꼬",
    pronunciation: "가꼬",
    romanization: "ga-kko",
    region: "전라",
    meaning: "가지고",
    example: "이것 좀 가꼬 와 봐.",
  },
  {
    word: "야그",
    pronunciation: "야그",
    romanization: "ya-geu",
    region: "전라",
    meaning: "이야기",
    example: "재미난 야그 좀 해 봐.",
  },
  {
    word: "참말로",
    pronunciation: "참말로",
    romanization: "cham-mal-lo",
    region: "전라",
    meaning: "정말로, 참으로",
    example: "참말로 고맙구만.",
  },
  {
    word: "여",
    pronunciation: "여",
    romanization: "yeo",
    region: "전라",
    meaning: "~야 (상대에게 묻거나 설명할 때 쓰는 어미)",
    example: "그 사람이 누구여?",
  },
  {
    word: "쪼까",
    pronunciation: "쪼까",
    romanization: "jjo-kka",
    region: "전라",
    meaning: "조금, 잠깐",
    example: "쪼까만 기다려 주씨요.",
  },
  {
    word: "여그",
    pronunciation: "여그",
    romanization: "yeo-geu",
    region: "전라",
    meaning: "여기",
    example: "여그 앉아 보쇼.",
  },
  {
    word: "거그",
    pronunciation: "거그",
    romanization: "geo-geu",
    region: "전라",
    meaning: "거기",
    example: "거그서 기다려.",
  },
  {
    word: "아따",
    pronunciation: "아따",
    romanization: "a-tta",
    region: "전라",
    meaning: "아이고, 대단하다 (감탄하거나 놀랄 때 내는 말)",
    example: "아따, 맛있구마이.",
  },
  {
    word: "꼬솜하다",
    pronunciation: "꼬솜하다",
    romanization: "kko-so-mha-da",
    region: "전라",
    meaning: "따뜻하고 포근하다",
    example: "아랫목이 꼬솜하구만.",
  },
  {
    word: "씨나락",
    pronunciation: "씨나락",
    romanization: "ssi-na-rak",
    region: "전라",
    meaning: "볍씨",
    example: "씨나락을 물에 담가 놨어라.",
  },
  {
    word: "어멍",
    pronunciation: "어멍",
    romanization: "eo-meong",
    region: "제주",
    meaning: "어머니",
    example: "어멍이 밥 해 줬저.",
  },
  {
    word: "아방",
    pronunciation: "아방",
    romanization: "a-bang",
    region: "제주",
    meaning: "아버지",
    example: "아방은 지금 밭에 감수다.",
  },
  {
    word: "삼춘",
    pronunciation: "삼춘",
    romanization: "sam-chun",
    region: "제주",
    meaning: "삼촌, 또는 이웃의 나이 든 어른을 높여 부르는 말",
    example: "삼춘, 어디 감수과?",
  },
  {
    word: "혼저",
    pronunciation: "혼저",
    romanization: "hon-jeo",
    region: "제주",
    meaning: "어서, 빨리",
    example: "혼저 먹읍서.",
  },
  {
    word: "어떵",
    pronunciation: "어떵",
    romanization: "eo-tteong",
    region: "제주",
    meaning: "어떻게",
    example: "이 일을 어떵 하지?",
  },
  {
    word: "밭담",
    pronunciation: "받땀",
    romanization: "bat-ttam",
    region: "제주",
    meaning: "밭 둘레를 돌로 쌓아 만든 담",
    example: "밭담 너머로 바당이 보였저.",
  },
  {
    word: "물질",
    pronunciation: "물질",
    romanization: "mul-jil",
    region: "제주",
    meaning: "해녀가 바닷속에 들어가 해산물을 따는 일",
    example: "할망은 아침마다 물질 나갔저.",
  },
  {
    word: "허고",
    pronunciation: "허고",
    romanization: "heo-go",
    region: "제주",
    meaning: "~와/과 (함께함을 나타내는 조사)",
    example: "나허고 같이 가게.",
  },
  {
    word: "우영팟",
    pronunciation: "우영받",
    romanization: "u-yeong-bat",
    region: "제주",
    meaning: "집 근처의 텃밭",
    example: "우영팟에 무를 심었저.",
  },
  {
    word: "정지",
    pronunciation: "정지",
    romanization: "jeong-ji",
    region: "제주",
    meaning: "부엌",
    example: "정지에서 국 끓이는 소리가 난다.",
  },
  {
    word: "족은",
    pronunciation: "조근",
    romanization: "jo-geun",
    region: "제주",
    meaning: "작은",
    example: "족은 배가 바당에 떠 이서.",
  },
  {
    word: "비바리",
    pronunciation: "비바리",
    romanization: "bi-ba-ri",
    region: "제주",
    meaning: "처녀, 젊은 여자 (특히 해녀를 가리킬 때 쓰는 말)",
    example: "저기 물질하는 비바리 보이지?",
  },
  {
    word: "드르",
    pronunciation: "드르",
    romanization: "deu-reu",
    region: "제주",
    meaning: "들판, 벌판",
    example: "드르에 소들이 풀을 뜯고 이서.",
  },
  {
    word: "옹심이",
    pronunciation: "옹심이",
    romanization: "ong-sim-i",
    region: "강원",
    meaning: "감자나 옥수수 가루를 반죽해 동글게 빚어 끓인 음식",
    example: "여름에 옹심이 한 그릇 먹고 싶다.",
  },
  {
    word: "개꽃",
    pronunciation: "개꼳",
    romanization: "gae-kkot",
    region: "강원",
    meaning: "철쭉",
    example: "봄이면 산에 개꽃이 가득 피어난다.",
  },
  {
    word: "바뗑이",
    pronunciation: "바뗑이",
    romanization: "ba-tteng-i",
    region: "강원",
    meaning: "대님 (바지 끝을 발목에서 묶는 끈)",
    example: "바뗑이를 단단히 매고 나가거라.",
  },
  {
    word: "윤두",
    pronunciation: "윤두",
    romanization: "yun-du",
    region: "강원",
    meaning: "인두",
    example: "윤두를 달궈서 옷을 다렸다.",
  },
  {
    word: "자부름",
    pronunciation: "자부름",
    romanization: "ja-bu-reum",
    region: "강원",
    meaning: "졸음",
    example: "점심을 먹고 나니 자부름이 쏟아진다.",
  },
  {
    word: "남새",
    pronunciation: "남새",
    romanization: "nam-sae",
    region: "강원",
    meaning: "채소",
    example: "텃밭에 남새를 가꾸어 먹는다.",
  },
  {
    word: "새미",
    pronunciation: "새미",
    romanization: "sae-mi",
    region: "강원",
    meaning: "샘",
    example: "새미에서 물을 떠 마셨다.",
  },
  {
    word: "대간하다",
    pronunciation: "대간하다",
    romanization: "dae-gan-ha-da",
    region: "충청",
    meaning: "고단하다, 피곤하다",
    example: "하루 종일 일했더니 대간하네유.",
  },
  {
    word: "탑세기",
    pronunciation: "탑세기",
    romanization: "tap-se-gi",
    region: "충청",
    meaning: "먼지",
    example: "방을 쓸었더니 탑세기가 풀풀 날린다.",
  },
  {
    word: "구락쟁이",
    pronunciation: "구락쨍이",
    romanization: "gu-rak-jjaeng-i",
    region: "충청",
    meaning: "아궁이",
    example: "구락쟁이에 장작을 넣어라.",
  },
  {
    word: "워디",
    pronunciation: "워디",
    romanization: "wo-di",
    region: "충청",
    meaning: "어디",
    example: "워디 갔다 왔슈?",
  },
  {
    word: "그려",
    pronunciation: "그려",
    romanization: "geu-ryeo",
    region: "충청",
    meaning: "그래 (친한 사이에서 쓰는 반말)",
    example: "그려, 내일 보자.",
  },
];

const REGIONS = ["전체", ...new Set(ENTRIES.map((entry) => entry.region))];

const state = {
  query: "",
  region: "전체",
};

const searchInput = document.getElementById("search");
const filterBox = document.getElementById("region-filters");
const entryList = document.getElementById("entry-list");
const resultCount = document.getElementById("result-count");

const CHO = ["ㄱ", "ㄲ", "ㄴ", "ㄷ", "ㄸ", "ㄹ", "ㅁ", "ㅂ", "ㅃ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅉ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];
const JUNG = ["ㅏ", "ㅐ", "ㅑ", "ㅒ", "ㅓ", "ㅔ", "ㅕ", "ㅖ", "ㅗ", "ㅘ", "ㅙ", "ㅚ", "ㅛ", "ㅜ", "ㅝ", "ㅞ", "ㅟ", "ㅠ", "ㅡ", "ㅢ", "ㅣ"];
const JONG = ["", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];

function isHangulSyllable(ch) {
  return ch >= "가" && ch <= "힣";
}

function isConsonantJamo(ch) {
  return ch >= "ㄱ" && ch <= "ㅎ";
}

function isVowelJamo(ch) {
  return ch >= "ㅏ" && ch <= "ㅣ";
}

// 글자를 음절 단위(초성·중성·종성)로 나눕니다. 자모만 입력된 경우도 함께 처리합니다.
function splitIntoUnits(text) {
  const chars = [...text];
  const units = [];
  let current = null;

  const flush = () => {
    if (current) units.push(current);
    current = null;
  };

  chars.forEach((ch, i) => {
    if (isHangulSyllable(ch)) {
      flush();
      const code = ch.charCodeAt(0) - 0xac00;
      const unit = [CHO[Math.floor(code / 588)], JUNG[Math.floor((code % 588) / 28)]];
      const jong = JONG[code % 28];
      if (jong) unit.push(jong);
      units.push(unit);
    } else if (isConsonantJamo(ch)) {
      // 모음 뒤의 자음은 다음 글자가 모음이면 다음 음절의 초성이 됩니다.
      if (current && current.length === 2 && !isVowelJamo(chars[i + 1])) {
        current.push(ch);
      } else {
        flush();
        current = [ch];
      }
    } else if (isVowelJamo(ch)) {
      if (current && current.length === 1 && isConsonantJamo(current[0])) {
        current.push(ch);
      } else {
        flush();
        current = [ch];
      }
    } else {
      flush();
      units.push([ch]);
    }
  });
  flush();

  return units;
}

// 검색어의 자모가 대상 음절의 앞부분과 같은지 확인합니다. (예: "호" → "혼")
function unitStartsWith(unit, prefix) {
  return prefix.length <= unit.length && prefix.every((jamo, k) => unit[k] === jamo);
}

function containsUnits(targetUnits, queryUnits) {
  for (let start = 0; start + queryUnits.length <= targetUnits.length; start++) {
    if (queryUnits.every((unit, k) => unitStartsWith(targetUnits[start + k], unit))) {
      return true;
    }
  }
  return false;
}

function matchesQuery(entry, query) {
  if (!query) return true;
  const q = query.trim().toLowerCase();
  const queryUnits = splitIntoUnits(q);
  const word = entry.word.toLowerCase();
  return (
    word.includes(q) || containsUnits(splitIntoUnits(word), queryUnits)
  );
}

function getVisibleEntries() {
  return ENTRIES.filter((entry) => {
    const regionOk = state.region === "전체" || entry.region === state.region;
    return regionOk && matchesQuery(entry, state.query);
  });
}

function renderFilters() {
  filterBox.innerHTML = "";
  REGIONS.forEach((region) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = region;
    button.setAttribute("aria-pressed", String(region === state.region));
    button.addEventListener("click", () => {
      state.region = region;
      renderFilters();
      renderEntries();
    });
    filterBox.appendChild(button);
  });
}

function createEntryItem(entry) {
  const item = document.createElement("li");
  item.className = "entry";

  const head = document.createElement("div");
  head.className = "entry-head";

  const word = document.createElement("span");
  word.className = "entry-word";
  word.textContent = entry.word;

  const region = document.createElement("span");
  region.className = "entry-region";
  region.dataset.region = entry.region;
  region.textContent = entry.region;

  head.append(word, region);

  const pronunciation = document.createElement("p");
  pronunciation.className = "entry-pronunciation";
  pronunciation.textContent = `발음: ${entry.pronunciation} (${entry.romanization})`;

  const meaning = document.createElement("p");
  meaning.className = "entry-meaning";
  meaning.textContent = entry.meaning;

  const example = document.createElement("p");
  example.className = "entry-example";
  example.textContent = `예문: ${entry.example}`;

  item.append(head, pronunciation, meaning, example);
  return item;
}

function renderEntries() {
  const visible = getVisibleEntries();
  entryList.innerHTML = "";

  if (visible.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "검색 결과가 없습니다.";
    entryList.appendChild(empty);
  } else {
    visible.forEach((entry) => entryList.appendChild(createEntryItem(entry)));
  }

  resultCount.textContent = `총 ${visible.length}개의 항목`;
}

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderEntries();
});

renderFilters();
renderEntries();
