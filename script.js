// ---------- JSON VERİSİ DOĞRUDAN JS'DE ----------
const universitiesData = {
  usa: {
    "Harvard University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Cambridge, Massachusetts",
      sıralama: "Dünya 4.",
      açıklama: "Harvard, dünyanın en prestijli üniversitelerinden biridir. Akademik mükemmeliyet ve geniş araştırma imkânlarıyla tanınır."
    },
    "Stanford University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "California",
      sıralama: "Dünya 2.",
      açıklama: "Stanford, yenilikçi ruhu ve Silikon Vadisi’ne yakınlığıyla öne çıkar. Mühendislik, işletme ve bilgisayar bilimlerinde güçlüdür."
    },
    "Massachusetts Institute of Technology (MIT)": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Massachusetts",
      sıralama: "Dünya 3.",
      açıklama: "MIT, dünyanın en saygın teknik üniversitelerinden biridir. Mühendislik, bilgisayar bilimi, yapay zeka ve fizik gibi alanlarda çığır açan araştırmalara imza atar. Girişimcilik ekosistemiyle tanınan MIT, öğrencilerine yenilikçi düşünmeyi ve dünyayı dönüştürmeyi öğretir."
    },
    "California Institute of Technology (Caltech)": {
    ülke: "Amerika Birleşik Devletleri",
    şehir: "Pasadena, California",
    sıralama: "Dünya 7.",
    açıklama: "Caltech, bilim ve mühendislikte araştırma odaklı bir üniversitedir. Küçük ama etkili yapısıyla Nobel ödüllü araştırmacılar yetiştirir."
    },
    "University of California, Berkeley": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Berkeley, California",
      sıralama: "Dünya 9.",
      açıklama: "UC Berkeley, kamu üniversiteleri arasında liderdir. Bilim, teknoloji ve sosyal bilimlerde öncü araştırmalar yapar."
    },
    "Princeton University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Princeton, New Jersey",
      sıralama: "Dünya 6.",
      açıklama: "Princeton, akademik mükemmeliyet ve araştırma kalitesiyle tanınır. Özellikle matematik ve fizik alanlarında öne çıkar."
    },
    "Yale University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "New Haven, Connecticut",
      sıralama: "Dünya 10.",
      açıklama: "Yale, sosyal bilimler, sanat ve hukuk alanlarında prestijlidir. Güçlü mezun ağıyla küresel etkisi büyüktür."
    },
    "Columbia University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "New York City, New York",
      sıralama: "Dünya 17.",
      açıklama: "Columbia, New York’un kalbinde yer alır. Gazetecilik, tıp ve uluslararası ilişkilerde güçlü bir üniversitedir."
    },
    "University of Chicago": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Chicago, Illinois",
      sıralama: "Dünya 13.",
      açıklama: "Chicago Üniversitesi, ekonomi ve sosyal bilimlerde derin akademik çalışmalarıyla tanınır. Nobel ödüllü birçok mezunu vardır."
    },
    "University of Pennsylvania (UPenn)": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Philadelphia, Pennsylvania",
      sıralama: "Dünya 16.",
      açıklama: "UPenn, iş dünyası ve girişimcilik alanında güçlüdür. Wharton İşletme Okulu dünyaca ünlüdür."
    },
    "Cornell University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Ithaca, New York",
      sıralama: "Dünya 20.",
      açıklama: "Cornell, geniş fakülte yapısıyla hem mühendislik hem de sosyal bilimlerde kaliteli eğitim sunar."
    },
    "University of California, Los Angeles (UCLA)": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Los Angeles, California",
      sıralama: "Dünya 18.",
      açıklama: "UCLA, kültürel çeşitliliği ve akademik başarısıyla öne çıkar. Film, sanat ve tıp programlarıyla tanınır."
    },
    "Johns Hopkins University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Baltimore, Maryland",
      sıralama: "Dünya 15.",
      açıklama: "Johns Hopkins, tıp ve sağlık bilimleri alanında dünyanın önde gelen üniversitelerindendir."
    },
    "New York University (NYU)": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "New York City, New York",
      sıralama: "Dünya 27.",
      açıklama: "NYU, sanat, medya ve işletme alanlarında güçlüdür. Manhattan merkezli kampüsüyle öğrencilerine küresel bir ortam sunar."
    },
    "Duke University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Durham, North Carolina",
      sıralama: "Dünya 26.",
      açıklama: "Duke, tıp, mühendislik ve hukuk alanlarında güçlü bir akademik yapıya sahiptir. Modern kampüsüyle öne çıkar."
    },
    "University of Michigan": {
    ülke: "Amerika Birleşik Devletleri",
    şehir: "Ann Arbor, Michigan",
    sıralama: "Dünya 23.",
    açıklama: "Michigan Üniversitesi, mühendislik, işletme ve tıp alanlarında öncüdür. Araştırma bütçesiyle ABD’nin en güçlü devlet üniversitelerindendir."
    },
    "Northwestern University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Evanston, Illinois",
      sıralama: "Dünya 28.",
      açıklama: "Northwestern, gazetecilik, iletişim ve ekonomi alanlarında mükemmelliğiyle tanınır. Chicago’ya yakınlığı avantaj sağlar."
    },
    "Brown University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Providence, Rhode Island",
      sıralama: "Dünya 64.",
      açıklama: "Brown, özgür akademik sistem ve öğrenci merkezli eğitim anlayışıyla öne çıkar. Liberal sanatlar alanında güçlüdür."
    },
    "Rice University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Houston, Texas",
      sıralama: "Dünya 119.",
      açıklama: "Rice Üniversitesi, küçük sınıflar ve güçlü mühendislik programlarıyla tanınır. NASA’ya yakın konumuyla araştırmalarda aktiftir."
    },
    "Vanderbilt University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Nashville, Tennessee",
      sıralama: "Dünya 92.",
      açıklama: "Vanderbilt, tıp ve eğitim alanlarında güçlü bir geçmişe sahiptir. Kampüsüyle ABD’nin en güzel üniversitelerinden biridir."
    },
    "University of California, San Diego (UCSD)": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "San Diego, California",
      sıralama: "Dünya 34.",
      açıklama: "UCSD, biyoteknoloji, deniz bilimi ve mühendislik alanlarında önde gelen araştırma üniversitelerindendir."
    },
    "Carnegie Mellon University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Pittsburgh, Pennsylvania",
      sıralama: "Dünya 24.",
      açıklama: "Carnegie Mellon, bilgisayar bilimi, robotik ve yapay zeka alanlarında küresel bir liderdir."
    },
    "Georgia Institute of Technology (Georgia Tech)": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Atlanta, Georgia",
      sıralama: "Dünya 36.",
      açıklama: "Georgia Tech, mühendislik ve teknoloji eğitimiyle tanınır. Uygulamalı araştırma odaklı bir devlet üniversitesidir."
    },
    "University of Washington": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Seattle, Washington",
      sıralama: "Dünya 25.",
      açıklama: "UW, bilgisayar bilimi, biyoteknoloji ve tıp alanlarında önemli araştırmalar yürütür. Microsoft ve Amazon’la yakın iş birlikleri vardır."
    },
    "University of Southern California (USC)": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Los Angeles, California",
      sıralama: "Dünya 74.",
      açıklama: "USC, film, medya ve mühendislik alanlarında güçlüdür. Hollywood’a yakın konumuyla yaratıcı sektörlerde etkilidir."
    },
    "Boston University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Boston, Massachusetts",
      sıralama: "Dünya 78.",
      açıklama: "Boston Üniversitesi, uluslararası öğrencilere açık yapısıyla bilinir. İşletme, mühendislik ve sosyal bilimlerde kalitelidir."
    },
    "University of Wisconsin–Madison": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Madison, Wisconsin",
      sıralama: "Dünya 63.",
      açıklama: "UW-Madison, tarım, biyoloji ve mühendislik alanlarında ABD’nin en iyi devlet üniversitelerindendir."
    },
    "University of Texas at Austin": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Austin, Texas",
      sıralama: "Dünya 52.",
      açıklama: "UT Austin, mühendislik ve işletme alanlarında güçlüdür. Austin’in teknoloji ekosistemiyle yakın çalışır."
    },
    "Emory University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Atlanta, Georgia",
      sıralama: "Dünya 106.",
      açıklama: "Emory, tıp ve biyoloji alanlarında araştırmalarıyla tanınır. Güçlü akademik kadrosu ve kampüs yaşamıyla dikkat çeker."
    }
  },
  uk: {
    "University of Oxford": {
      ülke: "Birleşik Krallık",
      şehir: "Oxford",
      sıralama: "Dünya 1.",
      açıklama: "Oxford, dünyanın en eski İngilizce eğitim veren üniversitesidir. Akademik geçmişi ve burs imkânlarıyla bilinir."
    },
    "University of Cambridge": {
      ülke: "Birleşik Krallık",
      şehir: "Cambridge",
      sıralama: "Dünya 5.",
      açıklama: "Cambridge, bilim, sanat ve mühendislik alanlarında önde gelen araştırma merkezlerinden biridir."
    },
    "Imperial College London": {
      ülke: "Birleşik Krallık",
      şehir: "Londra, İngiltere",
      sıralama: "Dünya 8.",
      açıklama: "Imperial, mühendislik, tıp ve doğa bilimlerinde uzmanlaşmıştır. Yenilikçi araştırmalarıyla öne çıkar."
    },
    "London School of Economics (LSE)": {
      ülke: "Birleşik Krallık",
      şehir: "Londra, İngiltere",
      sıralama: "Dünya 46.",
      açıklama: "LSE, ekonomi, siyaset ve sosyal bilimlerde dünyanın önde gelen kurumlarından biridir."
    },
    "University of Edinburgh": {
      ülke: "Birleşik Krallık",
      şehir: "Edinburgh, İskoçya",
      sıralama: "Dünya 30.",
      açıklama: "Edinburgh Üniversitesi, tıp, felsefe ve bilgisayar bilimlerinde köklü bir geçmişe sahiptir."
    },
    "University of Manchester": {
      ülke: "Birleşik Krallık",
      şehir: "Manchester, İngiltere",
      sıralama: "Dünya 51.",
      açıklama: "Manchester, mühendislik ve kimya alanlarında öncüdür. Alan Turing’in de görev yaptığı bir üniversitedir."
    },
    "King’s College London": {
      ülke: "Birleşik Krallık",
      şehir: "Londra, İngiltere",
      sıralama: "Dünya 38.",
      açıklama: "King’s College, hukuk, sağlık bilimleri ve beşeri bilimlerde güçlüdür. Londra’nın merkezinde yer alır."
    },
    "University of Bristol": {
      ülke: "Birleşik Krallık",
      şehir: "Bristol, İngiltere",
      sıralama: "Dünya 81.",
      açıklama: "Bristol, mühendislik, ekonomi ve sosyal bilimlerde yenilikçi yaklaşımlarıyla tanınır."
    },
    "University of Warwick": {
      ülke: "Birleşik Krallık",
      şehir: "Coventry, İngiltere",
      sıralama: "Dünya 106.",
      açıklama: "Warwick, işletme ve ekonomi bölümleriyle güçlüdür. Sanat ve kültür alanında da etkin bir kampüs yaşamı vardır."
    },
    "University of Glasgow": {
      ülke: "Birleşik Krallık",
      şehir: "Glasgow, İskoçya",
      sıralama: "Dünya 87.",
      açıklama: "Glasgow, tıp ve mühendislikte önemli bir araştırma merkezidir. 1451’de kurulmuştur."
    },
    "University of Leeds": {
      ülke: "Birleşik Krallık",
      şehir: "Leeds, İngiltere",
      sıralama: "Dünya 129.",
      açıklama: "Leeds, işletme ve mühendislik alanlarında güçlüdür. Endüstriyle iş birliğiyle öne çıkar."
    },
    "University of Birmingham": {
      ülke: "Birleşik Krallık",
      şehir: "Birmingham, İngiltere",
      sıralama: "Dünya 101.",
      açıklama: "Birmingham, fen bilimleri ve sosyal bilimlerde güçlü araştırma odaklı bir üniversitedir."
    },
    "University of Nottingham": {
      ülke: "Birleşik Krallık",
      şehir: "Nottingham, İngiltere",
      sıralama: "Dünya 130.",
      açıklama: "Nottingham, mühendislik ve hukukta güçlüdür. Asya’da kampüsleriyle uluslararası bir yapıya sahiptir."
    },
    "University of Southampton": {
      ülke: "Birleşik Krallık",
      şehir: "Southampton, İngiltere",
      sıralama: "Dünya 97.",
      açıklama: "Southampton, denizcilik ve elektronik mühendisliğinde öncüdür."
    },
    "University of York": {
      ülke: "Birleşik Krallık",
      şehir: "York, İngiltere",
      sıralama: "Dünya 147.",
      açıklama: "York, sosyal bilimler ve biyoloji alanında tanınır. Modern kampüsüyle bilinir."
    },
    "University of St Andrews": {
      ülke: "Birleşik Krallık",
      şehir: "St Andrews, İskoçya",
      sıralama: "Dünya 193.",
      açıklama: "St Andrews, İskoçya’nın en eski üniversitesidir. Beşeri bilimler ve siyaset alanında öne çıkar."
    },
    "Durham University": {
      ülke: "Birleşik Krallık",
      şehir: "Durham, İngiltere",
      sıralama: "Dünya 174.",
      açıklama: "Durham, mimari kampüsü ve yüksek akademik seviyesiyle tanınır. Özellikle hukuk ve tarih bölümleri güçlüdür."
    },
    "University of Exeter": {
      ülke: "Birleşik Krallık",
      şehir: "Exeter, İngiltere",
      sıralama: "Dünya 177.",
      açıklama: "Exeter, çevre bilimleri ve ekonomi bölümleriyle öne çıkar. Kampüsü doğayla iç içedir."
    },
    "University of Liverpool": {
      ülke: "Birleşik Krallık",
      şehir: "Liverpool, İngiltere",
      sıralama: "Dünya 168.",
      açıklama: "Liverpool, mühendislik ve sağlık bilimlerinde güçlüdür. Kültürel çeşitliliğiyle bilinir."
    },
    "University of Sheffield": {
      ülke: "Birleşik Krallık",
      şehir: "Sheffield, İngiltere",
      sıralama: "Dünya 105.",
      açıklama: "Sheffield, mühendislik ve şehir planlama bölümlerinde öncüdür. Öğrenci memnuniyeti yüksek bir okuldur."
    },
    "University of Reading": {
      ülke: "Birleşik Krallık",
      şehir: "Reading, İngiltere",
      sıralama: "Dünya 201-250",
      açıklama: "Reading, tarım, meteoroloji ve işletme alanlarında öne çıkar."
    },
    "University of Aberdeen": {
      ülke: "Birleşik Krallık",
      şehir: "Aberdeen, İskoçya",
      sıralama: "Dünya 201-250.",
      açıklama: "Aberdeen, tıp ve enerji mühendisliği araştırmalarıyla bilinir."
    },
    "University of Dundee": {
      ülke: "Birleşik Krallık",
      şehir: "Dundee, İskoçya",
      sıralama: "Dünya 301-350.",
      açıklama: "Dundee, biyoteknoloji ve tasarım alanında güçlüdür. Modern bir eğitim anlayışına sahiptir."
    },
    "University of Bath": {
      ülke: "Birleşik Krallık",
      şehir: "Bath, İngiltere",
      sıralama: "Dünya 251-300.",
      açıklama: "Bath, mühendislik ve işletme programlarıyla tanınır. Kampüsü modern ve yenilikçidir."
    },
    "University of Surrey": {
      ülke: "Birleşik Krallık",
      şehir: "Guildford, İngiltere",
      sıralama: "Dünya 251-300.",
      açıklama: "Surrey, havacılık ve uzay mühendisliğiyle bilinir. Endüstri bağlantıları güçlüdür."
    },
    "Queen’s University Belfast": {
      ülke: "Birleşik Krallık",
      şehir: "Belfast, Kuzey İrlanda",
      sıralama: "Dünya 201-250.",
      açıklama: "Queen’s University, mühendislik ve tıp alanında güçlüdür. Tarihi kampüsüyle dikkat çeker."
    },
    "Lancaster University": {
      ülke: "Birleşik Krallık",
      şehir: "Lancaster, İngiltere",
      sıralama: "Dünya 155.",
      açıklama: "Lancaster, işletme ve psikoloji alanlarında öne çıkar. İngiltere’nin en yüksek öğrenci memnuniyetine sahip üniversitelerindendir."
    },
    "University of Leicester": {
      ülke: "Birleşik Krallık",
      şehir: "Leicester, İngiltere",
      sıralama: "Dünya 201-250.",
      açıklama: "Leicester, uzay bilimi ve genetik araştırmalarda güçlüdür. DNA parmak izi teknolojisinin geliştirildiği yerdir."
    },
    "University of Kent": {
      ülke: "Birleşik Krallık",
      şehir: "Canterbury, İngiltere",
      sıralama: "Dünya 401-500.",
      açıklama: "Kent, sosyal bilimler ve hukuk alanlarında saygın bir üniversitedir."
    }
  },
  germany: {
    "Technical University of Munich": {
      ülke: "Almanya",
      şehir: "Münih",
      sıralama: "Dünya 30.",
      açıklama: "TUM, mühendislik ve teknoloji alanlarında Almanya’nın en saygın üniversitelerindendir."
    },
    "Heidelberg University": {
      ülke: "Almanya",
      şehir: "Heidelberg",
      sıralama: "Dünya 47.",
      açıklama: "Heidelberg, Almanya’nın en eski üniversitesidir. Tıp ve doğa bilimlerinde öncüdür."
    },
    "Humboldt University of Berlin": {
      ülke: "Almanya",
      şehir: "Berlin",
      sıralama: "Dünya 87.",
      açıklama: "Humboldt, beşeri bilimler ve sosyal bilimlerde öne çıkar ve Berlin’in kültürel merkezine yakınlığı avantaj sağlar."
    },
    "University of Bonn": {
      ülke: "Almanya",
      şehir: "Bonn",
      sıralama: "Dünya 91.",
      açıklama: "Bonn Üniversitesi, matematik ve temel bilimler alanlarında tanınmıştır."
    },
    "RWTH Aachen University": {
      ülke: "Almanya",
      şehir: "Aachen",
      sıralama: "Dünya 90.",
      açıklama: "RWTH Aachen, mühendislik ve teknolojide Almanya’nın önde gelen üniversitelerindendir."
    },
    "University of Tübingen": {
      ülke: "Almanya",
      şehir: "Tübingen",
      sıralama: "Dünya 95.",
      açıklama: "Tübingen Üniversitesi, tıp ve biyoloji alanlarında güçlü bir akademik gelenek taşır."
    },
    "Free University of Berlin": {
      ülke: "Almanya",
      şehir: "Berlin",
      sıralama: "Dünya 102.",
      açıklama: "Freie Universität Berlin, disiplinlerarası araştırmalarıyla bilinir."
    },
    "University of Göttingen": {
      ülke: "Almanya",
      şehir: "Göttingen",
      sıralama: "Dünya 111.",
      açıklama: "Göttingen Üniversitesi, matematik, fizik ve beşeri bilimlerde güçlü bir itibar sahibidir."
    },
    "University of Hamburg": {
      ülke: "Almanya",
      şehir: "Hamburg",
      sıralama: "Dünya 136.",
      açıklama: "Hamburg Üniversitesi geniş program yelpazesi ile dikkat çeker."
    },
    "University of Freiburg": {
      ülke: "Almanya",
      şehir: "Freiburg",
      sıralama: "Dünya 128.",
      açıklama: "Freiburg Üniversitesi, çevre bilimleri ve biyoloji programlarıyla ön plandadır."
    },
    "Technical University of Berlin (TU Berlin)": {
      ülke: "Almanya",
      şehir: "Berlin",
      sıralama: "Dünya 136.",
      açıklama: "TU Berlin, mühendislik ve teknoloji disiplinlerinde aktif araştırmalarıyla tanınır."
    },
    "University of Cologne": {
      ülke: "Almanya",
      şehir: "Köln",
      sıralama: "Dünya 160.",
      açıklama: "Köln Üniversitesi, hukuk ve ekonomi alanlarında güçlüdür."
    },
    "Karlsruhe Institute of Technology (KIT)": {
      ülke: "Almanya",
      şehir: "Karlsruhe",
      sıralama: "Dünya 140.",
      açıklama: "KIT, mühendislik ve doğa bilimlerinde Almanya’nın öne çıkan üniversitelerinden biridir."
    },
    "TU Dresden": {
      ülke: "Almanya",
      şehir: "Dresden",
      sıralama: "Dünya 161.",
      açıklama: "Dresden Teknik Üniversitesi, mimarlık, malzeme ve makine mühendisliğinde güçlüdür."
    },
    "University of Würzburg": {
      ülke: "Almanya",
      şehir: "Würzburg",
      sıralama: "Dünya 175.",
      açıklama: "Würzburg Üniversitesi, tıp araştırmalarıyla tanınır."
    },
    "University of Münster": {
      ülke: "Almanya",
      şehir: "Münster",
      sıralama: "Dünya 193.",
      açıklama: "Münster Üniversitesi, sosyal bilimler ve beşeri bilimlerde saygın bir kurumdur."
    },
    "Friedrich Schiller University Jena": {
      ülke: "Almanya",
      şehir: "Jena",
      sıralama: "Dünya 201–250.",
      açıklama: "Jena Üniversitesi, optik, fizik ve biyoloji alanlarında araştırma odaklıdır."
    },
    "Goethe University Frankfurt": {
      ülke: "Almanya",
      şehir: "Frankfurt",
      sıralama: "Dünya 201–250.",
      açıklama: "Goethe Üniversitesi, finans, işletme ve sosyoloji alanlarında güçlüdür."
    },
    "University of Erlangen–Nurnberg": {
      ülke: "Almanya",
      şehir: "Erlangen / Nurnberg",
      sıralama: "Dünya 193.",
      açıklama: "FAU (Erlangen-Nürnberg), mühendislik, bilgisayar bilimi ve sağlık bilimlerinde etkilidir."
    },
    "University of Mannheim": {
      ülke: "Almanya",
      şehir: "Mannheim",
      sıralama: "Dünya 187.",
      açıklama: "Mannheim Üniversitesi, ekonomi ve iş dünyası alanlarında dikkat çeker."
    },
    "University of Potsdam": {
      ülke: "Almanya",
      şehir: "Potsdam",
      sıralama: "Dünya 201–250.",
      açıklama: "Potsdam Üniversitesi, çevre bilimleri ve beşeri programlarla bilinir."
    },
    "Technical University of Darmstadt": {
      ülke: "Almanya",
      şehir: "Darmstadt",
      sıralama: "Dünya 251–300.",
      açıklama: "Darmstadt Teknik Üniversitesi, enerji sistemleri ve makine mühendisliği ile öne çıkar."
    },
    "Ruhr University Bochum": {
      ülke: "Almanya",
      şehir: "Bochum",
      sıralama: "Dünya 251–300.",
      açıklama: "Bochum Üniversitesi, tıp ve mühendislik alanlarında dengeli bir eğitim sunar."
    },
    "Ulm University": {
      ülke: "Almanya",
      şehir: "Ulm",
      sıralama: "Dünya 193.",
      açıklama: "Ulm Üniversitesi, biyoteknoloji ve mühendislik alanlarında uzmanlaşmış bir kurumdur."
    },
    "University of Bremen": {
      ülke: "Almanya",
      şehir: "Bremen",
      sıralama: "Dünya 301–350.",
      açıklama: "Bremen Üniversitesi, deniz bilimleri ve yenilikçi araştırmalarıyla bilinir."
    },
    "University of Bayreuth": {
      ülke: "Almanya",
      şehir: "Bayreuth",
      sıralama: "Dünya 351-400.",
      açıklama: "Bayreuth Üniversitesi, çevresel bilimler ve biyoloji programlarıyla dikkat çeker."
    },
    "University of Hohenheim": {
      ülke: "Almanya",
      şehir: "Stuttgart / Hohenheim",
      sıralama: "Dünya 251-300.",
      açıklama: "Hohenheim Üniversitesi, tarım ve biyocuk programlarıyla tanınır."
    }
  },
  ca: {
     "University of Toronto": {
    ülke: "Kanada",
    şehir: "Toronto, Ontario",
    sıralama: "Dünya 21.",
    açıklama: "Kanada'nın en büyük ve en prestijli araştırma üniversitelerinden biridir. Tıp, mühendislik, yapay zeka, işletme ve beşeri bilimler alanlarında dünya çapında üne sahiptir."
  },
  "McGill University": {
    ülke: "Kanada",
    şehir: "Montréal, Québec",
    sıralama: "Dünya 49.",
    açıklama: "Kanada'nın en tanınmış üniversitelerinden biri olup tıp, hukuk, mühendislik ve temel bilimlerde güçlüdür. Uluslararası öğrenci oranı yüksektir."
  },
  "University of British Columbia": {
    ülke: "Kanada",
    şehir: "Vancouver, British Columbia",
    sıralama: "Dünya 41.",
    açıklama: "Çevre bilimi, mühendislik, orman bilimleri ve sosyal bilimlerde öne çıkan büyük bir araştırma üniversitesidir."
  },
  "University of Waterloo": {
    ülke: "Kanada",
    şehir: "Waterloo, Ontario",
    sıralama: "Dünya 158.",
    açıklama: "Bilgisayar bilimi ve mühendislik programlarıyla ünlüdür. Dünyanın en büyük co-op sistemlerinden birine sahiptir."
  },
  "University of Alberta": {
    ülke: "Kanada",
    şehir: "Edmonton, Alberta",
    sıralama: "Dünya 109.",
    açıklama: "Enerji araştırmaları, mühendislik, tıp ve tarım bilimlerinde dünya standartlarında bir kurumdur."
  },
  "McMaster University": {
    ülke: "Kanada",
    şehir: "Hamilton, Ontario",
    sıralama: "Dünya 103.",
    açıklama: "Özellikle tıp ve sağlık bilimleri alanındaki yenilikçi eğitim modeliyle tanınır."
  },
  "Université de Montréal": {
    ülke: "Kanada",
    şehir: "Montréal, Québec",
    sıralama: "Dünya 111.",
    açıklama: "Fransızca eğitim veren büyük bir araştırma üniversitesi. Biyomedikal araştırmalar, mühendislik ve sosyal bilimlerde güçlüdür."
  },
  "University of Calgary": {
    ülke: "Kanada",
    şehir: "Calgary, Alberta",
    sıralama: "Dünya 201-250.",
    açıklama: "Enerji, mühendislik ve uygulamalı bilimler alanlarında uzmanlaşmıştır."
  },
  "Queen's University": {
    ülke: "Kanada",
    şehir: "Kingston, Ontario",
    sıralama: "Dünya 251-300.",
    açıklama: "Kanada'nın köklü üniversitelerinden biri. İşletme, hukuk ve mühendislik alanlarında güçlüdür."
  },
  "Western University": {
    ülke: "Kanada",
    şehir: "London, Ontario",
    sıralama: "Dünya 201-250.",
    açıklama: "İşletme (Ivey), sosyal bilimler ve sağlık alanında güçlü eğitim sunar."
  },
  "University of Ottawa": {
    ülke: "Kanada",
    şehir: "Ottawa, Ontario",
    sıralama: "Dünya 177.",
    açıklama: "Kanada'nın iki dilli (Fransızca/İngilizce) en büyük üniversitesidir. Hukuk, sosyal bilimler ve politika alanlarında öne çıkar."
  },
  "Simon Fraser University": {
    ülke: "Kanada",
    şehir: "Burnaby, British Columbia",
    sıralama: "Dünya 251-300.",
    açıklama: "Bilgisayar bilimi, iletişim, sanat ve çevre bilimlerinde güçlüdür."
  },
  "Dalhousie University": {
    ülke: "Kanada",
    şehir: "Halifax, Nova Scotia",
    sıralama: "Dünya 301-350.",
    açıklama: "Deniz bilimleri, hukuk ve sağlık programları ile tanınan bir araştırma üniversitesidir."
  },
  "Université Laval": {
    ülke: "Kanada",
    şehir: "Québec City, Québec",
    sıralama: "Dünya 251-300.",
    açıklama: "Köklü ve Fransızca eğitim veren bir kurum. Tarım, orman bilimleri, mühendislik ve sağlık alanlarında güçlüdür."
  },
  "University of Saskatchewan": {
    ülke: "Kanada",
    şehir: "Saskatoon, Saskatchewan",
    sıralama: "Dünya 351-400.",
    açıklama: "Veterinerlik, tarım, tıp ve biyolojik bilimlerde öne çıkan bir araştırma üniversitesidir."
  },
  "Concordia University": {
    ülke: "Kanada",
    şehir: "Montréal, Québec",
    sıralama: "Dünya 501-600.",
    açıklama: "İletişim, mühendislik, tasarım ve işletme programlarıyla bilinir. Öğrenci toplulukları oldukça aktiftir."
  },
  "Carleton University": {
    ülke: "Kanada",
    şehir: "Ottawa, Ontario",
    sıralama: "Dünya 501-600.",
    açıklama: "Medya, iletişim, mühendislik, kamu politikası ve uluslararası ilişkiler alanlarında güçlüdür."
  },
  "York University": {
    ülke: "Kanada",
    şehir: "Toronto, Ontario",
    sıralama: "Dünya 351-400.",
    açıklama: "Kanada'nın en büyük üniversitelerinden biri; hukuk, işletme ve sosyal bilimlerde ünlüdür."
  },
  "Memorial University of Newfoundland": {
    ülke: "Kanada",
    şehir: "St. John's, Newfoundland",
    sıralama: "Dünya 501-600.",
    açıklama: "Deniz bilimleri, mühendislik ve yer bilimi araştırmalarıyla tanınır."
  },
  "University of Guelph": {
    ülke: "Kanada",
    şehir: "Guelph, Ontario",
    sıralama: "Dünya 401-500.",
    açıklama: "Tarım, gıda bilimi, veterinerlik ve çevre alanlarında Kanada’nın en iyi üniversitelerindendir."
  },
  "Toronto Metropolitan University": {
    ülke: "Kanada",
    şehir: "Toronto, Ontario",
    sıralama: "Dünya 601-800.",
    açıklama: "Kent odaklı bir üniversite; medya, tasarım, mühendislik ve işletme alanlarında öne çıkar."
  },
  "University of Victoria": {
    ülke: "Kanada",
    şehir: "Victoria, British Columbia",
    sıralama: "Dünya 351-400.",
    açıklama: "Deniz bilimleri, mühendislik ve çevre bilimlerinde güçlüdür."
  },
  "University of New Brunswick": {
    ülke: "Kanada",
    şehir: "Fredericton, New Brunswick",
    sıralama: "Dünya 601-800.",
    açıklama: "Kanada'nın en eski üniversitelerinden biri; mühendislik ve bilgisayar bilimleri ile tanınır."
  },
  "University of Regina": {
    ülke: "Kanada",
    şehir: "Regina, Saskatchewan",
    sıralama: "Dünya 801-1000.",
    açıklama: "Enerji, çevre bilimleri ve uygulamalı araştırmalarda öne çıkar."
  },
  "University of Lethbridge": {
    ülke: "Kanada",
    şehir: "Lethbridge, Alberta",
    sıralama: "Dünya 1201-1500.",
    açıklama: "Sanat, sosyal bilimler ve çevre alanlarında güçlü küçük bir araştırma üniversitesidir."
  },
  "Lakehead University": {
    ülke: "Kanada",
    şehir: "Thunder Bay, Ontario",
    sıralama: "Dünya 801-1000.",
    açıklama: "Ormancılık, sağlık bilimleri, mühendislik ve doğal kaynaklar alanlarında güçlüdür."
  },
  "University of Windsor": {
    ülke: "Kanada",
    şehir: "Windsor, Ontario",
    sıralama: "Dünya 501-600.",
    açıklama: "Otomotiv mühendisliği, hukuk ve işletme programlarıyla bilinir."
  }
  }
};

// ---------- ELEMENTLERİ SEÇ ----------
const countrySelect = document.getElementById("countrySelect");
const universitySelect = document.getElementById("universitySelect");
const showInfo = document.getElementById("showInfo");
const infoBox = document.getElementById("infoBox");

// ---------- ÜLKE DROPDOWNUNU DOLDUR ----------
function populateCountries() {
  Object.keys(universitiesData).forEach(countryCode => {
    const option = document.createElement("option");
    let countryName = "";
    switch(countryCode) {
      case "usa": countryName = "Amerika Birleşik Devletleri"; break;
      case "uk": countryName = "Birleşik Krallık"; break;
      case "germany": countryName = "Almanya"; break;
      case "ca": countryName = "Kanada"; break;
      default: countryName = countryCode; break;
    }
    option.value = countryCode;
    option.textContent = countryName;
    countrySelect.appendChild(option);
  });
}
populateCountries(); // sayfa açılır açılmaz ülkeleri yükle

// ---------- ÜLKE SEÇİLDİĞİNDE ----------
countrySelect.addEventListener("change", function() {
  const country = this.value;
  universitySelect.innerHTML = "";

  if (!country) {
    universitySelect.disabled = true;
    showInfo.disabled = true;
    universitySelect.innerHTML = '<option>Önce ülke seçiniz</option>';
    return;
  }

  const uniList = Object.keys(universitiesData[country]);
  universitySelect.innerHTML = '<option value="">Üniversite Seç</option>';
  uniList.forEach(u => {
    const opt = document.createElement("option");
    opt.value = u;
    opt.textContent = u;
    universitySelect.appendChild(opt);
  });

  universitySelect.disabled = false;
  showInfo.disabled = true;
});

// ---------- ÜNİVERSİTE SEÇİLDİĞİNDE ----------
universitySelect.addEventListener("change", function() {
  showInfo.disabled = !this.value;
});

// ---------- BUTONA BASILDIĞINDA ----------
showInfo.addEventListener("click", function() {
  const country = countrySelect.value;
  const uni = universitySelect.value;

  if (country && uni) {
    const data = universitiesData[country][uni];
    infoBox.innerHTML = `
      <h3>${uni}</h3>
      <p><strong>Ülke:</strong> ${data.ülke}</p>
      <p><strong>Şehir:</strong> ${data.şehir}</p>
      <p><strong>Dünya Sıralaması:</strong> ${data.sıralama}</p>
      <p>${data.açıklama}</p>
    `;
    infoBox.style.display = "block";
    infoBox.scrollIntoView({ behavior: "smooth" });
  }
});

// Hakkımızda kısmını yükle
fetch('about.json')
    .then(response => response.json())
    .then(data => {
        document.getElementById("about-text").textContent = data.about;
    })
    .catch(error => {
        console.error("Hakkımızda yüklenemedi:", error);
    });

{
    about: "Sitemiz, dünya çapındaki üniversiteleri kolayca karşılaştırabilmeniz için hazırlanmış modern bir prototiptir. Öğrencilerin doğru bilgiye hızlıca ulaşabilmesi, eğitim fırsatlarını karşılaştırabilmesi ve yurt dışı üniversite araştırmalarını daha kolay yapabilmesi amacıyla geliştirilmiştir. Bu alanı dilediğiniz gibi düzenleyerek kendinize göre uyarlayabilirsiniz."
}
