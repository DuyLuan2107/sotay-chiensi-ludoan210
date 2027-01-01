/* =====================================================================
   DỮ LIỆU CHÍNH THỨC — SỔ TAY CHIẾN SĨ SỐ (LỮ ĐOÀN PHÒNG KHÔNG 210)
   Quân khu 1 • 2 lần Anh hùng Lực lượng vũ trang nhân dân (1999 & 2020)
   Toàn bộ nội dung được tách riêng tại đây để đơn vị dễ dàng cập nhật.
   ===================================================================== */

window.HANDBOOK_DATA = {
  meta: {
    title: "Sổ tay chiến sĩ số",
    subtitle: "Hệ thống tra cứu học tập & tuyên huấn",
    unit: "Lữ đoàn Phòng không 210",
    parentUnit: "Quân khu 1",
    unitFull: "Lữ đoàn Phòng không 210 – Quân khu 1",
    heroBadge: "2 lần Anh hùng LLVT nhân dân (1999 • 2020)",
    motto12: "Trung dũng – Quyết thắng – Cần kiệm – Sáng tạo – Đoàn kết – Nghiêm minh",
    emblem: "assets/images/logo-ludoan-210.png",
    qk1Emblem: "assets/images/symbol-quan-khu-1.jpg",
    forewordTitle: "Chào mừng đồng chí đến với mô hình “SỔ TAY CHIẾN SĨ SỐ”",
    forewordBody:
      "Mô hình ứng dụng công nghệ thông tin, chuyển đổi số trong công tác tuyên huấn. Đầy đủ các nội dung cốt lõi của cuốn sổ tay giấy truyền thống, đồng thời bổ sung các tiện ích trực quan, sinh động nhằm giúp chiến sĩ dễ dàng tra cứu, tiếp cận thông tin và học tập mọi lúc, mọi nơi.",
    // Khi deploy lên Vercel / Cloudflare Pages / GitHub Pages, điền URL cố định vào đây.
    // Để trống ("") thì mã QR sẽ tự lấy đúng địa chỉ đang mở.
    shareUrl: "https://duyluan2107.github.io/sotay-chiensi-ludoan210/",
    // Tùy chọn: dán link tải trực tiếp bản nén (.zip) trên GitHub Releases / Google Drive cho máy tính.
    offlineZipUrl: ""
  },

  navGroups: [
    { id: "overview", label: "Tổng quan" },
    { id: "core", label: "Truyền thống & Điều lệnh" },
    { id: "tools", label: "Học tập & Tiện ích" }
  ],

  sections: [
    {
      id: "home",
      group: "overview",
      num: "01",
      title: "Trang bìa & Lời mở đầu",
      shortTitle: "Trang bìa",
      icon: "home",
      desc: "Lời mở đầu, giới thiệu nhanh và mã QR quét mở trên điện thoại"
    },
    {
      id: "symbols",
      group: "overview",
      num: "02",
      title: "Biểu trưng Tổ quốc & Quân đội",
      shortTitle: "Biểu trưng",
      icon: "flag",
      desc: "Quốc huy, Quốc kỳ, Quân hiệu, Quân kỳ và Biểu trưng Quân khu 1"
    },
    {
      id: "holidays",
      group: "core",
      num: "03",
      title: "Ngày lễ & Kỷ niệm",
      shortTitle: "Ngày lễ",
      icon: "calendar",
      desc: "Các ngày lễ lớn của đất nước, QĐND Việt Nam, Quân khu 1 và Lữ đoàn 210"
    },
    {
      id: "tradition",
      group: "core",
      num: "04",
      title: "Lịch sử truyền thống Lữ đoàn 210",
      shortTitle: "Truyền thống",
      icon: "award",
      desc: "Tóm tắt lịch sử từ 25/4/1959, thành tích chiến đấu và 2 lần Anh hùng"
    },
    {
      id: "duties",
      group: "core",
      num: "05",
      title: "Chức trách & Mối quan hệ",
      shortTitle: "Chức trách",
      icon: "fileText",
      desc: "Mục 1 – Quân nhân (Điều 6–8) và Mục 2 – Quan hệ quân nhân (Điều 9–13)"
    },
    {
      id: "knowledge",
      group: "core",
      num: "06",
      title: "Kiến thức cần ghi nhớ",
      shortTitle: "Ghi nhớ",
      icon: "shield",
      desc: "10 lời thề danh dự, 12 điều kỷ luật, 11 & 3 chế độ, Thi đua Quyết thắng 2027"
    },
    {
      id: "safety",
      group: "core",
      num: "07",
      title: "Những điều cần lưu ý",
      shortTitle: "Lưu ý",
      icon: "shieldAlert",
      desc: "Quy tắc nên làm và không nên làm trong huấn luyện, bảo mật và sinh hoạt"
    },
    {
      id: "songs",
      group: "tools",
      num: "08",
      title: "15 bài hát quy định",
      shortTitle: "Bài hát",
      icon: "music",
      desc: "15 bản nhạc thật do đơn vị cung cấp kèm lời chuẩn và lưu nghe offline"
    },
    {
      id: "calendar",
      group: "tools",
      num: "09",
      title: "Lịch năm 2027",
      shortTitle: "Lịch 2027",
      icon: "layers",
      desc: "12 tờ lịch của đơn vị kết hợp bảng lịch tương tác đánh dấu ngày lễ lớn"
    },
    {
      id: "quiz",
      group: "tools",
      num: "10",
      title: "Trắc nghiệm kiến thức",
      shortTitle: "Trắc nghiệm",
      icon: "target",
      desc: "20 câu hỏi ôn tập bám sát tài liệu Lữ đoàn 210 và Điều lệnh QĐNDVN"
    }
  ],

  qrSteps: [
    {
      step: "1",
      title: "Quét mã QR bằng điện thoại",
      desc: "Dùng camera mặc định hoặc Zalo hướng vào mã QR cạnh màn hình trưng bày."
    },
    {
      step: "2",
      title: "Tự động lưu trọn bộ về máy",
      desc: "Ngay sau khi mở, toàn bộ chữ, 22 ảnh, 12 lịch 2027 và 15 bài hát tự tải ngầm về máy."
    },
    {
      step: "3",
      title: "Dùng offline không cần mạng",
      desc: "Tắt 4G/Wi-Fi vẫn xem đủ nội dung và nghe trọn 15 bài. Bấm “Lưu về máy” để gắn biểu tượng ra màn hình chính."
    }
  ],

  symbols: [
    {
      id: "quoc-huy",
      title: "Quốc huy nước Cộng hòa xã hội chủ nghĩa Việt Nam",
      short: "Quốc huy",
      image: "assets/images/symbol-quoc-huy.jpg",
      bg: "#ffffff",
      paragraphs: [
        "Mẫu Quốc huy được Quốc hội khóa đầu tiên thông qua tại kỳ họp thứ 5 (từ ngày 15 đến 20-9-1955).",
        "Quốc hội nước Cộng hòa xã hội chủ nghĩa Việt Nam khóa VI, kỳ họp thứ nhất (từ ngày 24-6-1976 đến 3-7-1976) quyết nghị Quốc huy nước Cộng hòa xã hội chủ nghĩa Việt Nam hình tròn, nền đỏ, ở giữa có ngôi sao vàng năm cánh, xung quanh có bông lúa, ở dưới có nửa bánh xe răng cưa và dòng chữ “Cộng hòa xã hội chủ nghĩa Việt Nam”."
      ]
    },
    {
      id: "quoc-ky",
      title: "Quốc kỳ nước Cộng hòa xã hội chủ nghĩa Việt Nam",
      short: "Quốc kỳ",
      image: "assets/images/symbol-quoc-ky.svg",
      bg: "#da251d",
      paragraphs: [
        "Ngày 23 tháng 11 năm 1940: Cờ đỏ sao vàng xuất hiện lần đầu tiên tại khởi nghĩa Nam Kỳ, việc dùng lá cờ là thực hiện theo Di huấn của đồng chí Trần Phú.",
        "Tháng 8 năm 1945: Hội nghị Tân Trào thống nhất lấy lá cờ đỏ sao vàng làm cờ Tổ quốc.",
        "Hiến pháp nước Việt Nam dân chủ cộng hòa 1946 quyết định lấy cờ đỏ sao vàng làm Quốc kỳ.",
        "Quốc hội nước Cộng hòa xã hội chủ nghĩa Việt Nam khóa VI, kỳ họp thứ nhất (từ ngày 24-6-1976 đến 3-7-1976) quyết nghị Quốc kỳ nước Cộng hòa xã hội chủ nghĩa Việt Nam nền đỏ, ở giữa có ngôi sao vàng năm cánh."
      ]
    },
    {
      id: "quan-hieu",
      title: "Quân hiệu Quân đội nhân dân Việt Nam",
      short: "Quân hiệu",
      image: "assets/images/symbol-quan-hieu.jpg",
      bg: "#ffffff",
      paragraphs: [
        "Biểu tượng chính thức của Quân đội nhân dân Việt Nam, hình tròn nền đỏ thẫm, chính giữa là ngôi sao vàng năm cánh nổi, hai bên là cành lúa vàng bao quanh và phía dưới là nửa bánh xe răng cưa tượng trưng cho khối liên minh công – nông vững chắc dưới sự lãnh đạo của Đảng."
      ]
    },
    {
      id: "quan-ky",
      title: "Quân kỳ Quyết thắng",
      short: "Quân kỳ",
      image: "assets/images/symbol-quan-ky.svg",
      bg: "#da251d",
      paragraphs: [
        "Lá cờ Quyết thắng nền đỏ, chính giữa có ngôi sao vàng năm cánh và dòng chữ “QUYẾT THẮNG” màu vàng ở góc trên bên trái — biểu trưng cho truyền thống quyết chiến, quyết thắng và ý chí sắt đá của Quân đội nhân dân Việt Nam."
      ]
    },
    {
      id: "quan-khu-1",
      title: "Biểu trưng Lực lượng vũ trang Quân khu 1",
      short: "Biểu trưng QK1",
      image: "assets/images/symbol-quan-khu-1.jpg",
      bg: "#ffffff",
      paragraphs: [
        "Ngày thành lập lực lượng vũ trang Quân khu 1: 16/10/1945.",
        "Truyền thống vẻ vang được khắc trên vành biểu trưng: “Trung hiếu, tiên phong, đoàn kết, chiến thắng”."
      ]
    }
  ],

  holidays: {
    posterImage: "assets/images/poster-ngay-le.jpg",
    posterCaption: "Bảng tổng hợp các ngày lễ kỷ niệm do đơn vị biên soạn",
    groups: [
      {
        name: "Các ngày lễ lớn của đất nước",
        tone: "crimson",
        items: [
          {
            date: "03/02/1930",
            title: "Ngày thành lập Đảng Cộng sản Việt Nam",
            note: "Bước ngoặt vĩ đại của cách mạng Việt Nam dưới sự lãnh đạo của Đảng Cộng sản Việt Nam."
          },
          {
            date: "19/08/1945",
            title: "Ngày Cách mạng tháng Tám thành công",
            note: "Nhân dân cả nước vùng lên Tổng khởi nghĩa giành chính quyền về tay nhân dân."
          },
          {
            date: "02/09/1945",
            title: "Ngày Quốc khánh nước Cộng hòa xã hội chủ nghĩa Việt Nam",
            note: "Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập tại Quảng trường Ba Đình, Hà Nội."
          }
        ]
      },
      {
        name: "Truyền thống Quân đội nhân dân Việt Nam",
        tone: "navy",
        items: [
          {
            date: "22/12/1944",
            title: "Ngày thành lập Quân đội nhân dân Việt Nam & Ngày hội Quốc phòng toàn dân",
            note: "Đội Việt Nam Tuyên truyền Giải phóng quân thành lập tại khu rừng Trần Hưng Đạo, tỉnh Cao Bằng."
          },
          {
            date: "07/05/1954",
            title: "Ngày Chiến thắng Điện Biên Phủ",
            note: "Chiến thắng lịch sử “lừng lẫy năm châu, chấn động địa cầu”, kết thúc thắng lợi kháng chiến chống Pháp."
          },
          {
            date: "30/04/1975",
            title: "Ngày Giải phóng miền Nam, thống nhất đất nước",
            note: "Chiến dịch Hồ Chí Minh toàn thắng, thu non sông về một mối."
          }
        ]
      },
      {
        name: "Truyền thống Quân khu 1 & Lữ đoàn Phòng không 210",
        tone: "gold",
        items: [
          {
            date: "16/10/1945",
            title: "Ngày truyền thống Lực lượng vũ trang Quân khu 1",
            note: "Truyền thống: “Trung hiếu, tiên phong, đoàn kết, chiến thắng”."
          },
          {
            date: "25/04/1959",
            title: "Ngày thành lập Lữ đoàn Phòng không 210 – Quân khu 1",
            note: "Thành lập tại xã Dân Chủ (nay là thị trấn Hóa Thượng), huyện Đồng Hỷ, tỉnh Thái Nguyên."
          }
        ]
      }
    ]
  },

  tradition: {
    title: "Tóm tắt truyền thống Lữ đoàn Phòng không 210 – Quân khu 1",
    founding: "Thành lập ngày 25/4/1959 tại xã Dân Chủ (nay là thị trấn Hóa Thượng), huyện Đồng Hỷ, tỉnh Thái Nguyên.",
    stats: [
      { value: "25/4/1959", label: "Ngày thành lập" },
      { value: "> 5.600", label: "Trận chiến đấu" },
      { value: "66", label: "Máy bay Mỹ bắn rơi, bắn cháy" },
      { value: "147", label: "Ngày đêm tại Ngã ba Đồng Lộc" }
    ],
    narrative:
      "Lữ đoàn Phòng không 210 thành lập ngày 25/4/1959 tại xã Dân Chủ (nay là thị trấn Hóa Thượng), huyện Đồng Hỷ, tỉnh Thái Nguyên. Đơn vị đã tham gia chiến đấu tại chiến trường miền Bắc, miền Trung, miền Nam và hai nước bạn Lào, Campuchia. Chiến đấu trên 5.600 trận, bắn rơi, bắn cháy 66 máy bay các loại của đế quốc Mỹ (trong đó có chiếc thứ 999 và 1.000 trên bầu trời miền Bắc). Đặc biệt là 147 ngày, đêm chiến đấu tại huyện Can Lộc, tỉnh Hà Tĩnh, dệt nên huyền thoại Ngã ba Đồng Lộc.",
    awardsTitle: "Những phần thưởng cao quý được Đảng, Nhà nước và bạn bè quốc tế trao tặng",
    awards: [
      "Chủ tịch Hồ Chí Minh trao tặng một lẵng hoa.",
      "Huân chương Quân công hạng Ba.",
      "Huân chương Chiến công hạng Nhất, Nhì, Ba.",
      "Huân chương Bảo vệ Tổ quốc hạng Nhì, Ba.",
      "Các nước bạn trao tặng nhiều Huân, Huy chương và phần thưởng cao quý khác.",
      "Năm 1999 được Đảng, Nhà nước phong tặng danh hiệu “Anh hùng Lực lượng vũ trang nhân dân”; năm 2020 được phong tặng danh hiệu “Anh hùng Lực lượng vũ trang nhân dân” lần thứ 2."
    ],
    heroYears: [
      { year: "1999", title: "Anh hùng LLVT nhân dân (lần thứ nhất)", desc: "Ghi nhận những thành tích đặc biệt xuất sắc trong cuộc kháng chiến chống Mỹ, cứu nước." },
      { year: "2020", title: "Anh hùng LLVT nhân dân (lần thứ hai)", desc: "Tiếp nối truyền thống vẻ vang trong sự nghiệp xây dựng và bảo vệ Tổ quốc thời kỳ mới." }
    ],
    posters: [
      {
        src: "assets/images/poster-lich-su-210.jpg",
        title: "Tóm tắt truyền thống Lữ đoàn Phòng không 210",
        caption: "Bản tổng hợp truyền thống Lữ đoàn Phòng không 210 – Quân khu 1"
      },
      {
        src: "assets/images/poster-truyen-thong-210.jpg",
        title: "Biểu trưng 12 chữ vàng truyền thống",
        caption: "Trung dũng – Quyết thắng – Cần kiệm – Sáng tạo – Đoàn kết – Nghiêm minh"
      }
    ]
  },

  duties: {
    source: "Trích Điều lệnh Quản lý bộ đội Quân đội nhân dân Việt Nam",
    part1: {
      title: "Mục 1 – Quân nhân",
      articles: [
        {
          code: "Điều 6",
          name: "Vị trí, nhiệm vụ của quân nhân",
          items: [
            "1. Quân nhân trong Quân đội nhân dân Việt Nam là công dân nước Cộng hòa xã hội chủ nghĩa Việt Nam phục vụ trực tiếp trong Quân đội, được nhân dân giao cho nhiệm vụ bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa.",
            "2. Quân nhân phải tuyệt đối trung thành với Đảng, với Tổ quốc, chế độ xã hội chủ nghĩa; triệt để chấp hành chủ trương, đường lối, chính sách của Đảng, pháp luật của Nhà nước và kỷ luật Quân đội; bảo vệ danh dự của quân nhân cách mạng, truyền thống vinh quang của Quân đội và đơn vị mình phục vụ."
          ]
        },
        {
          code: "Điều 7",
          name: "Chức trách quân nhân",
          items: [
            "1. Thực hiện đúng 10 lời thề danh dự và 12 điều kỷ luật khi quan hệ với nhân dân. Luôn rèn luyện ý chí chiến đấu, khắc phục mọi khó khăn, không sợ hy sinh gian khổ, quyết tâm hoàn thành xuất sắc mọi nhiệm vụ được giao.",
            "2. Tuyệt đối phục tùng lãnh đạo, chỉ huy, chấp hành nghiêm mệnh lệnh, chỉ thị của cấp trên và điều lệnh, điều lệ, chế độ, quy định của Quân đội.",
            "3. Tích cực học tập chính trị, quân sự, văn hóa, khoa học kỹ thuật và pháp luật để không ngừng nâng cao phẩm chất và năng lực. Rèn luyện thể lực, tác phong chiến đấu và công tác, sử dụng thành thạo vũ khí, khí tài và các phương tiện kỹ thuật được trang bị.",
            "4. Giữ gìn đoàn kết nội bộ, đề cao tự phê bình và phê bình, trung thực, bình đẳng, thương yêu, tôn trọng, bảo vệ, giúp đỡ lẫn nhau lúc thường cũng như khi chiến đấu.",
            "5. Giữ gìn vũ khí, trang bị, tài sản của Quân đội, bảo vệ và tiết kiệm của công, không tham ô, lãng phí.",
            "6. Tuyệt đối giữ bí mật của Nhà nước và Quân đội, đề cao cảnh giác cách mạng. Nếu bị địch bắt quyết một lòng trung thành với sự nghiệp cách mạng, không phản bội, xưng khai.",
            "7. Đoàn kết, bảo vệ và giúp đỡ nhân dân; tôn trọng lợi ích chính đáng và phong tục tập quán của nhân dân; tuyên truyền vận động nhân dân chấp hành đường lối, chủ trương, chính sách của Đảng và Nhà nước.",
            "8. Gương mẫu chấp hành pháp luật của Nhà nước, quy tắc sinh hoạt xã hội; bảo vệ cơ quan Đảng và Nhà nước; cùng với nhân dân và chính quyền địa phương giữ gìn an ninh chính trị và trật tự, an toàn xã hội.",
            "9. Nêu cao tinh thần đoàn kết quốc tế vô sản, làm tròn nghĩa vụ quốc tế, góp phần vào sự nghiệp cách mạng của các dân tộc đang đấu tranh chống chủ nghĩa đế quốc và các thế lực phản động quốc tế, vì hòa bình, độc lập dân tộc và chủ nghĩa xã hội.",
            "10. Chấp hành đúng chính sách đối với tù binh, hàng binh, tích cực tiến hành công tác tuyên truyền đặc biệt."
          ]
        },
        {
          code: "Điều 8",
          name: "Quyền và nghĩa vụ của quân nhân",
          items: [
            "1. Quân nhân có các quyền và nghĩa vụ như mọi công dân Việt Nam được quy định trong Hiến pháp nước Cộng hòa xã hội chủ nghĩa Việt Nam, được hưởng đầy đủ những chính sách, chế độ, tiêu chuẩn đãi ngộ của Nhà nước và Quân đội theo quy định của pháp luật.",
            "2. Quân nhân khi thực hiện chức trách nhiệm vụ, nếu lập được thành tích thì được xét khen thưởng, nếu vi phạm pháp luật sẽ bị xử lý theo pháp luật của Nhà nước, nếu vi phạm kỷ luật của Quân đội, sẽ bị kỷ luật theo quy định của Điều lệnh Quản lý bộ đội Quân đội nhân dân Việt Nam."
          ]
        }
      ]
    },
    part2: {
      title: "Mục 2 – Quan hệ quân nhân",
      articles: [
        {
          code: "Điều 9",
          name: "Quan hệ đồng chí, đồng đội và quan hệ cấp trên, cấp dưới",
          items: [
            "1. Quan hệ đồng chí, đồng đội là quan hệ thuộc về bản chất của quân đội cách mạng. Mọi quân nhân đều chung lý tưởng cách mạng và mục đích phục vụ Tổ quốc và đều là đồng chí, đồng đội của nhau.",
            "2. Quan hệ cấp trên, cấp dưới là quan hệ thuộc về nguyên tắc tổ chức, được xác định theo chức vụ, cấp bậc quân hàm của quân nhân để hành động được thống nhất, có tổ chức, có kỷ luật."
          ]
        },
        {
          code: "Điều 10",
          name: "Quan hệ cấp trên, cấp dưới thuộc quyền và không thuộc quyền",
          items: [
            "1. Quan hệ cấp trên, cấp dưới thuộc quyền là quan hệ giữa quân nhân giữ chức vụ chỉ huy một đơn vị nhất định với mọi quân nhân thuộc biên chế trong đơn vị đó. Người chỉ huy và chính ủy, chính trị viên gần nhất là cấp trên trực tiếp.",
            "2. Quan hệ cấp trên, cấp dưới không thuộc quyền là quan hệ giữa quân nhân có cấp bậc, chức vụ cao hơn với quân nhân có cấp bậc, chức vụ thấp hơn, nhưng không cùng biên chế trong một đơn vị nhất định.",
            "3. Trường hợp nhiều quân nhân không biên chế trong cùng một tổ chức bộ đội nhất định, nhưng cùng thực hiện một nhiệm vụ trong một thời gian nhất định, thì quân nhân có chức vụ, cấp bậc cao hơn là chỉ huy."
          ]
        },
        {
          code: "Điều 11",
          name: "Trách nhiệm của cấp trên, cấp dưới",
          items: [
            "Cấp trên phải tôn trọng danh dự, thương yêu, giúp đỡ, lắng nghe ý kiến, tâm tư nguyện vọng của cấp dưới. Cấp trên phải gương mẫu về đạo đức và hành động để cấp dưới học tập.",
            "Cấp dưới trong bất cứ điều kiện, hoàn cảnh nào cũng tuyệt đối phục tùng cấp trên, nghe lời khuyên bảo đúng đắn của đồng đội, không bao che cho người vi phạm kỷ luật quân đội và pháp luật của Nhà nước."
          ]
        },
        {
          code: "Điều 12",
          name: "Quân nhân khi quan hệ với nhân dân",
          items: [
            "Trong quan hệ với nhân dân, quân nhân phải thực hiện nghiêm “12 điều kỷ luật khi quan hệ với nhân dân”, giữ đúng bản chất “Bộ đội Cụ Hồ”. Khi quan hệ với các tổ chức ngoài quân đội, quân nhân phải tôn trọng và chấp hành các quy định nơi mình đến quan hệ. Thực hiện tốt lễ tiết tác phong quân nhân, không làm điều gì ảnh hưởng đến uy tín của Quân đội."
          ]
        },
        {
          code: "Điều 13",
          name: "Quân nhân khi quan hệ với người nước ngoài",
          items: [
            "Khi quan hệ với người nước ngoài dù ở trong hay ngoài nước, quân nhân phải chấp hành nghiêm chỉnh quy chế ngoại giao, các quy định của Quân đội và pháp luật của Nhà nước; phải tôn trọng pháp luật, phong tục, tập quán của nước đó, không làm điều gì hại đến danh dự của Quốc thể, của Quân đội và tình đoàn kết quốc tế; phải giữ gìn đạo đức, phẩm chất tốt đẹp của một quân nhân trong Quân đội."
          ]
        }
      ]
    }
  },

  knowledge: {
    oathsIntro:
      "Chúng tôi, quân nhân trong Quân đội nhân dân Việt Nam, lấy danh dự người chiến sĩ cách mạng, xin thề dưới lá cờ vinh quang của Tổ quốc:",
    oaths: [
      {
        text: "Hy sinh tất cả vì Tổ quốc Việt Nam; dưới sự lãnh đạo của Đảng Cộng sản Việt Nam, phấn đấu thực hiện một nước Việt Nam hòa bình, độc lập và xã hội chủ nghĩa, góp phần tích cực vào cuộc đấu tranh của nhân dân thế giới vì hòa bình, độc lập dân tộc, dân chủ và chủ nghĩa xã hội."
      },
      {
        text: "Tuyệt đối phục tùng mệnh lệnh cấp trên; khi nhận bất cứ nhiệm vụ gì đều tận tâm, tận lực thi hành nhanh chóng và chính xác."
      },
      {
        text: "Không ngừng nâng cao tinh thần yêu nước xã hội chủ nghĩa, tinh thần quốc tế vô sản, rèn luyện ý chí chiến đấu kiên quyết và bền bỉ, thắng không kiêu, bại không nản, dù gian lao khổ hạnh cũng không sờn lòng, vào sống ra chết cũng không nản chí. “Nhiệm vụ nào cũng hoàn thành, khó khăn nào cũng vượt qua, kẻ thù nào cũng đánh thắng”."
      },
      {
        text: "Ra sức học tập nâng cao trình độ chính trị, quân sự, văn hóa, khoa học kỹ thuật, nghiệp vụ, triệt để chấp hành điều lệnh, điều lệ, rèn luyện tính tổ chức, tính kỷ luật và tác phong chính quy, xây dựng quân đội ngày càng hùng mạnh, luôn luôn sẵn sàng chiến đấu."
      },
      {
        text: "Nêu cao tinh thần làm chủ tập thể xã hội chủ nghĩa, làm tròn nhiệm vụ chiến đấu bảo vệ Tổ quốc, xây dựng chủ nghĩa xã hội và làm tròn nghĩa vụ quốc tế. Gương mẫu chấp hành và vận động nhân dân thực hiện mọi đường lối, chủ trương của Đảng, chính sách và luật pháp của Nhà nước."
      },
      {
        text: "Luôn luôn cảnh giác, tuyệt đối giữ bí mật quân sự và bí mật quốc gia. Nếu bị quân địch bắt, dù phải chịu cực hình tàn khốc thế nào cũng cương quyết một lòng trung thành với sự nghiệp cách mạng, không bao giờ phản bội xưng khai."
      },
      {
        text: "Đoàn kết chặt chẽ với nhau như ruột thịt trên tình thương yêu giai cấp; hết lòng giúp đỡ nhau lúc thường cũng như lúc ra trận; thực hiện toàn quân một ý chí."
      },
      {
        text: "Ra sức giữ gìn vũ khí trang bị, quyết không để hư hỏng hoặc rơi vào tay quân thù. Luôn nêu cao tinh thần bảo vệ của công, không tham ô, lãng phí."
      },
      {
        text: "Khi tiếp xúc với nhân dân làm đúng ba điều nên và ba điều răn, để gây lòng tin cậy, yêu mến của nhân dân, thực hiện quân với dân một ý chí.",
        dos: ["Kính trọng dân", "Giúp đỡ dân", "Bảo vệ dân"],
        donts: ["Không lấy của dân", "Không dọa nạt dân", "Không quấy nhiễu dân"]
      },
      {
        text: "Giữ vững phẩm chất tốt đẹp và truyền thống quyết chiến, quyết thắng của Quân đội nhân dân, luôn tự phê bình và phê bình, không làm điều gì hại tới danh dự của Quân đội và quốc thể nước Cộng hòa xã hội chủ nghĩa Việt Nam."
      }
    ],
    disciplines: [
      "Không lấy cái kim, sợi chỉ của nhân dân.",
      "Mua bán phải công bằng, sòng phẳng.",
      "Mượn cái gì của nhân dân phải hỏi, dùng xong phải trả, làm hỏng, làm mất phải đền.",
      "Đóng quân nhà dân không được làm phiền nhiễu nhân dân, phải gìn giữ nhà cửa sạch sẽ.",
      "Phải nghiêm chỉnh chấp hành chính sách dân tộc, tôn trọng tự do, tín ngưỡng, phong tục tập quán của nhân dân.",
      "Phải đoàn kết chặt chẽ với nhân dân, kính già, yêu trẻ, đứng đắn với phụ nữ.",
      "Không dọa nạt, đánh mắng nhân dân.",
      "Phải bảo vệ tính mạng, tài sản của tập thể và của Nhà nước.",
      "Phải đoàn kết, tôn trọng và ủng hộ các cơ quan dân, chính, đảng, các lực lượng vũ trang địa phương.",
      "Phải gương mẫu chấp hành mọi đường lối, chính sách của Đảng và pháp luật của Nhà nước.",
      "Phải tích cực tuyên truyền, vận động, giúp đỡ nhân dân thực hiện mọi đường lối chính sách của Đảng và pháp luật của Nhà nước.",
      "Phải giữ gìn bí mật và vận động nhân dân giữ bí mật của Nhà nước và quân đội."
    ],
    dailyRegimes: [
      { num: "01", name: "Treo quốc kỳ", desc: "Thực hiện trang trọng vào buổi sáng theo quy định của đơn vị." },
      { num: "02", name: "Thức dậy", desc: "Dậy ngay khi có hiệu lệnh báo thức, gấp chăn màn (nội vụ) gọn gàng." },
      { num: "03", name: "Thể dục sáng", desc: "Luyện tập bài thể dục buổi sáng thống nhất để rèn luyện thể lực." },
      { num: "04", name: "Kiểm tra sáng", desc: "Kiểm tra quân phục, đầu tóc, tác phong và vệ sinh cá nhân đầu ngày." },
      { num: "05", name: "Học tập", desc: "Học tập chính trị, quân sự, hậu cần, kỹ thuật trên lớp hoặc thao trường." },
      { num: "06", name: "Ăn uống", desc: "Ăn tập trung đúng giờ, đảm bảo định lượng và vệ sinh an toàn thực phẩm." },
      { num: "07", name: "Bảo quản vũ khí, khí tài, trang bị", desc: "Lau chùi, bảo dưỡng súng đạn và trang bị, bảo đảm sẵn sàng chiến đấu." },
      { num: "08", name: "Thể thao, tăng gia sản xuất", desc: "Rèn luyện thể thao và tăng gia sản xuất cải thiện đời sống đơn vị." },
      { num: "09", name: "Đọc báo, nghe tin", desc: "Cập nhật thời sự trong nước, quốc tế và sinh hoạt chính trị buổi tối." },
      { num: "10", name: "Điểm danh, điểm quân số", desc: "Kiểm tra, nắm chắc quân số đơn vị trước giờ nghỉ." },
      { num: "11", name: "Ngủ nghỉ", desc: "Tắt đèn, giữ trật tự và nghỉ ngơi đúng giờ quy định." }
    ],
    weeklyRegimes: [
      { num: "01", name: "Chào cờ, duyệt đội ngũ", time: "Sáng thứ Hai", desc: "Chào cờ, hát Quốc ca, đọc 10 lời thề danh dự và duyệt đội ngũ." },
      { num: "02", name: "Thông báo chính trị", time: "Thứ Hai hằng tuần", desc: "Thông báo tình hình thời sự nổi bật và quán triệt nhiệm vụ tuần mới." },
      { num: "03", name: "Tổng vệ sinh doanh trại", time: "Cuối tuần", desc: "Tổng dọn phòng ở, hành lang, sân đường và củng cố cảnh quan môi trường." }
    ],
    emulation2027: {
      title: "Phong trào Thi đua Quyết thắng năm 2027",
      theme: "Đoàn kết, kỷ cương, tự chủ, sáng tạo, Quyết thắng",
      direction: "Tăng cường đoàn kết, giữ vững kỷ cương, đề cao tự chủ, đổi mới sáng tạo, thi đua hoàn thành xuất sắc nhiệm vụ.",
      pillars: [
        { title: "Đoàn kết", desc: "Phát huy sức mạnh tập thể, gắn bó đồng chí, đồng đội và quân – dân." },
        { title: "Kỷ cương", desc: "Giữ nghiêm điều lệnh, chế độ, nền nếp chính quy và an toàn tuyệt đối." },
        { title: "Tự chủ", desc: "Chủ động trong huấn luyện, sẵn sàng chiến đấu và làm chủ vũ khí khí tài." },
        { title: "Sáng tạo", desc: "Đẩy mạnh sáng kiến cải tiến kỹ thuật và chuyển đổi số trong đơn vị." },
        { title: "Quyết thắng", desc: "Thi đua hoàn thành xuất sắc mọi nhiệm vụ được giao năm 2027." }
      ],
      image: "assets/images/poster-thi-dua-2027.jpg"
    }
  },

  safety: [
    {
      icon: "target",
      group: "Huấn luyện & Sử dụng vũ khí",
      title: "Bảo đảm an toàn tuyệt đối trong huấn luyện và canh trực",
      dos: [
        "Kiểm tra kỹ tình trạng vũ khí, trang bị trước và sau khi thực hành huấn luyện.",
        "Chấp hành nghiêm mệnh lệnh, khẩu lệnh của người chỉ huy tại thao trường, bãi tập.",
        "Nắm chắc chức trách, nhiệm vụ ca trực; duy trì nghiêm chế độ trực sẵn sàng chiến đấu."
      ],
      donts: [
        "Tuyệt đối không đùa nghịch, chĩa nòng súng vào người khác trong bất kỳ tình huống nào.",
        "Không tự ý tháo lắp, sửa chữa đạn dược, vật liệu nổ khi chưa có lệnh.",
        "Không bỏ vị trí canh gác, không ngủ gật hoặc làm việc riêng trong ca trực."
      ]
    },
    {
      icon: "lock",
      group: "An toàn thông tin & Mạng xã hội",
      title: "Chấp hành quy định bảo mật và sử dụng mạng xã hội",
      dos: [
        "Tuân thủ nghiêm quy định quản lý điện thoại, thiết bị thu phát sóng tại đơn vị.",
        "Chỉ tiếp nhận thông tin từ các kênh báo chí chính thống của Đảng, Nhà nước và Quân đội.",
        "Tích cực lan tỏa hình ảnh đẹp, gương người tốt việc tốt trong đơn vị."
      ],
      donts: [
        "Không chụp ảnh, quay phim, phát trực tiếp (livestream) trong khu vực quân sự, trận địa, khí tài.",
        "Không đăng tải tài liệu nội bộ, phiên hiệu, quân số, kế hoạch huấn luyện lên mạng.",
        "Không bình luận, chia sẻ tin giả, thông tin xấu độc, chưa được kiểm chứng."
      ]
    },
    {
      icon: "heartPulse",
      group: "Sinh hoạt, sức khỏe & Phòng chống cháy nổ",
      title: "Giữ gìn sức khỏe, vệ sinh và an toàn doanh trại",
      dos: [
        "Thực hiện ăn chín, uống sôi; giữ gìn vệ sinh cá nhân và nơi ăn ở gọn gàng, sạch sẽ.",
        "Báo cáo ngay cho cán bộ chỉ huy và quân y khi có dấu hiệu bất thường về sức khỏe.",
        "Tắt các thiết bị điện không cần thiết trước khi rời khỏi phòng ở, nhà kho."
      ],
      donts: [
        "Không tự ý sử dụng thuốc ngoài danh mục quân y cấp phát.",
        "Không đun nấu, đốt lửa, hút thuốc lá ở nơi cấm lửa hoặc gần kho tàng, trạm xăng dầu.",
        "Không tự ý rời khỏi doanh trại khi chưa được phép của chỉ huy."
      ]
    },
    {
      icon: "users",
      group: "Mối quan hệ đồng chí, đồng đội",
      title: "Xây dựng đoàn kết nội bộ, giúp đỡ nhau cùng tiến bộ",
      dos: [
        "Tôn trọng, lắng nghe và hỗ trợ đồng đội mới nhập ngũ còn bỡ ngỡ với môi trường quân ngũ.",
        "Mạnh dạn trao đổi với cán bộ tiểu đội, trung đội khi gặp khó khăn về tư tưởng hoặc gia đình.",
        "Giữ gìn lời nói chuẩn mực, văn minh trong sinh hoạt tập thể."
      ],
      donts: [
        "Không cục bộ địa phương, bè phái hoặc phân biệt chiến sĩ cũ – chiến sĩ mới.",
        "Không vay mượn tiền bạc, tài sản trái quy định hoặc tham gia các hình thức cá cược.",
        "Không giấu giếm khuyết điểm của bản thân và đồng đội."
      ]
    }
  ],

  // 15 bài hát theo đúng thứ tự file MP3 thật khách gửi trong thư mục 7/
  songs: [
    {
      id: 1,
      title: "Tiến quân ca (Quốc ca)",
      composer: "Nhạc và lời: Văn Cao",
      year: "1944",
      category: "Nghi lễ",
      audio: "assets/audio/01_tien_quan_ca.m4a",
      lyrics: `Đoàn quân Việt Nam đi, chung lòng cứu quốc
Bước chân dồn vang trên đường gập ghềnh xa
Cờ in máu chiến thắng mang hồn nước
Súng ngoài xa chen khúc quân hành ca
Đường vinh quang xây xác quân thù
Thắng gian lao cùng nhau lập chiến khu
Vì nhân dân chiến đấu không ngừng
Tiến mau ra sa trường
Tiến lên! Cùng tiến lên!
Nước non Việt Nam ta vững bền.

Đoàn quân Việt Nam đi, sao vàng phấp phới
Dắt giống nòi quê hương qua nơi lầm than
Cùng chung sức phấn đấu xây đời mới
Đứng đều lên gông xích ta đập tan
Từ bao lâu ta nuốt căm hờn
Quyết hy sinh đời ta tươi thắm hơn
Vì nhân dân chiến đấu không ngừng
Tiến mau ra sa trường
Tiến lên! Cùng tiến lên!
Nước non Việt Nam ta vững bền.`
    },
    {
      id: 2,
      title: "Quốc tế ca",
      composer: "Nhạc: Pierre Degeyter, Lời: Eugène Pottier",
      year: "1888",
      category: "Nghi lễ",
      audio: "assets/audio/02_quoc_te_ca.m4a",
      lyrics: `Vùng lên hỡi các nô lệ ở thế gian!
Vùng lên hỡi ai cực khổ bần hàn!
Sục sôi nhiệt huyết trong tim đầy chứa rồi
Quyết phen này sống chết mà thôi.
Chế độ xưa ta mau phá sạch tan tành
Toàn nô lệ vùng đứng lên đi!
Nay mai cuộc đời của toàn dân khác xưa
Bao nhiêu lợi quyền ắt qua tay mình.

[Điệp khúc]
Đấu tranh này là trận cuối cùng
Kết đoàn lại để ngày mai
Lanh-téc-na-xi-ông-na-lơ
Sẽ là xã hội tương lai.
Đấu tranh này là trận cuối cùng
Kết đoàn lại để ngày mai
Lanh-téc-na-xi-ông-na-lơ
Sẽ là xã hội tương lai.`
    },
    {
      id: 3,
      title: "Chào mừng Đảng Cộng sản Việt Nam",
      composer: "Nhạc và lời: Đỗ Minh",
      year: "1951",
      category: "Nghi lễ",
      audio: "assets/audio/03_chao_mung_dang.m4a",
      lyrics: `Vừng trời đông ánh hồng tươi sáng bừng lên
Đàn bồ câu trắng bay về trong nắng mới
Ngàn triệu dân siết tay nhau
Đứng quanh Đảng Cộng sản Việt Nam.

Khối kết đoàn công nông bền vững
Đời cần lao tâm tình chiếu sáng niềm tin
Vì ngày mai ấm no, tự do, hạnh phúc
Nào cầm tay siết vai nhau
Súng búa liềm trên đường chiến đấu tới hòa bình.

Nhà máy búa rền, lúa vàng ngập đồng
Đảng Cộng sản Việt Nam
Vì nhân dân tiền phong đấu tranh.`
    },
    {
      id: 4,
      title: "Ca ngợi Hồ Chủ tịch",
      composer: "Nhạc: Lưu Hữu Phước, Lời: Lưu Hữu Phước & Nguyễn Đình Thi",
      year: "1947",
      category: "Nghi lễ",
      audio: "assets/audio/04_ca_ngoi_ho_chu_tich.m4a",
      lyrics: `Sao vàng phấp phới ánh hồng sáng tươi
Toàn Việt Nam đón chào ngày mới
Hồ Chí Minh dắt toàn dân nước ta
Vững bền tranh đấu cho đời chúng ta.
Hồ Chí Minh muôn năm!
Giải phóng cho nhân dân
Xây dựng non nước Việt Nam.

Tiếng Người tha thiết kêu gọi bốn phương
Cờ vùng lên quân thù gục xuống
Hồ Chí Minh sáng ngời gương đấu tranh
Vững bền đưa chúng ta vượt khó khăn.
Hồ Chí Minh muôn năm!
Chỉ lối cho nhân dân
Đến ngày chiến thắng vẻ vang.

Muôn lòng sung sướng, muôn lời hát ca
Trời Việt Nam hòa bình nở hoa
Hồ Chí Minh muốn toàn dân sướng vui
Vững bền xây đắp nên đời thắm tươi.
Hồ Chí Minh muôn năm!
Ngời sáng cho tương lai
Ơn này ghi nhớ nào phai.`
    },
    {
      id: 5,
      title: "Vì nhân dân quên mình",
      composer: "Nhạc và lời: Doãn Quang Khải",
      year: "1951",
      category: "Hành khúc",
      audio: "assets/audio/05_vi_nhan_dan_quen_minh.m4a",
      lyrics: `Vì nhân dân quên mình, vì nhân dân hy sinh
Anh em ơi! Vì nhân dân quên mình.
Đoàn Vệ quốc chúng ta ở nhân dân mà ra
Được dân mến, được dân tin muôn phần.
Thề vì dân suốt đời, thề tranh đấu không ngừng
Vì đất nước thân yêu mà hy sinh.
Thề diệt hết đế quốc kia, giành tự do hòa bình
Đoàn Vệ quốc quên mình vì nhân dân.

Thề noi gương Bác Hồ, vì nhân dân gian lao
Trong bao năm Người tranh đấu không ngừng.
Người chỉ biết có dân, ngày ngày lo sao cho
Toàn dân ấm, toàn dân no, được học hành.
Người chỉ vui khi nào toàn dân hết đau thương
Người tranh đấu đem tương lai về cho dân.
Đoàn Vệ quốc chúng ta là con yêu của Người
Thề noi gương suốt đời vì nhân dân.`
    },
    {
      id: 6,
      title: "Tiến bước dưới quân kỳ",
      composer: "Nhạc và lời: Doãn Nho",
      year: "1958",
      category: "Hành khúc",
      audio: "assets/audio/06_tien_buoc_duoi_quan_ky.m4a",
      lyrics: `Vừng đông đã hửng sáng, núi non xanh ngàn trùng xa
Tổ quốc bao la hiền hòa, tươi thắm bóng cờ vờn bay trên cao.
Muôn trái tim này hòa nhịp cùng ngàn lời ca trong sóng lúa
Lấp lánh sao bay trên quân kỳ.

Nghe rung núi đồi từng bước ta đi, nhắc tới chiến công ngàn năm xưa
Nhìn cờ hồng bay rực rỡ, gương bao anh hùng bừng cháy trong tim.
Quên thân mình, một niềm tin trong phong ba tô thắm tươi thêm màu cờ
Giữ vững hòa bình, dựng xây tương lai, chân trời mới sáng ngời quân ta đi.

Ghi sâu trong lòng từng bước ta đi, mãi mãi vững tin Đảng tiền phong
Bộ đội của ta đã mạnh lớn, lớp lớp sóng người vững bước dưới cờ.
Vinh quang này là đoàn quân đã chiến thắng, đây ánh quân kỳ chiếu sáng ngời!`
    },
    {
      id: 7,
      title: "Giải phóng Điện Biên",
      composer: "Nhạc và lời: Đỗ Nhuận",
      year: "1954",
      category: "Truyền thống",
      audio: "assets/audio/07_giai_phong_dien_bien.m4a",
      lyrics: `Giải phóng Điện Biên, bộ đội ta tiến quân trở về
Giữa mùa này hoa nở, miền Tây Bắc tưng bừng vui.
Bản mường xưa nương lúa mới trồng
Kìa đàn em bé giữa đồng nắm tay xòe hoa.
Dọc đường chiến thắng ta tiến về, đoàn dân công tiền tuyến vẫy chào pháo binh vượt qua.
Súng đại bác quấn lá ngụy trang, từng đàn bươm bướm trắng giỡn lá ngụy trang.
Xiết bao sướng vui từ ngày lên Tây Bắc, đồng bào nao nức mong đón ta trở về.
Giờ chiến thắng ta đã về, vui mừng đón chúng ta tiến về.
Núi sông bừng lên, đất nước ta sáng ngời, cánh đồng Điện Biên cờ chiến thắng tưng bừng trên trời.

Giải phóng miền Tây, bộ đội ta đã mau trưởng thành
Thắng trận Điện Biên Phủ càng tin quyết tâm ở trên.
Đổ mồ hôi phá núi bắc cầu, vượt rừng qua suối đắp đường thắng lợi về đây.
Phương châm đánh chắc ta tiến lên, lực lượng như bão táp quân thù mấy cũng phải tan.
Vang lừng tiếng súng khi mừng công, thỏa lòng ta dâng Bác bấy lâu chờ mong.
Xiết bao sướng vui nhìn đồng quê phơi phới, nông dân hăng hái khi chúng ta trở về.
Ruộng đất chúng ta đã về, vui mừng đón chúng ta tiến về.
Chiến sĩ Điện Biên, thế giới đang đón mừng, chiến dịch đại thắng lợi góp sức xây dựng hòa bình.`
    },
    {
      id: 8,
      title: "Bác đang cùng chúng cháu hành quân",
      composer: "Nhạc và lời: Huy Thục",
      year: "1970",
      category: "Hành khúc",
      audio: "assets/audio/08_bac_dang_cung_chung_chau.m4a",
      lyrics: `Đêm nay trên đường hành quân ra mặt trận
Trùng trùng đoàn quân tiến bước theo con đường của Bác.
Nở ngàn hoa chiến công ta dâng lên Người
Dâng lên tới Đảng cả niềm tin chiếu sáng ngời.
Cờ sao quyết thắng lấp lánh soi sáng đường cháu đi.
Đi, ta đi giải phóng miền Nam
Khi quê hương nhà vẫn còn bóng quân xâm lược thì ta còn chiến đấu quét sạch nó đi.
Lời Bác thúc giục chúng ta
Chiến đấu cho quê nhà Nam Bắc hòa lời ca.

Năm xưa Bác cùng đoàn con đi chiến dịch
Núi rừng vẫn nhớ, suối vẫn in bóng hình của Bác.
Cả đoàn quân tiến theo Người như thác đổ
Điện Biên năm nào vọng lời Bác giữa chiến hào.
Toàn quân hôm nay vẫn phất cao cờ đỏ Bác trao.
Đi, ta đi giải phóng miền Nam
Khi quê hương nhà vẫn còn bóng quân xâm lược thì ta còn chiến đấu quét sạch nó đi.
Lời Bác thúc giục chúng ta
Bác kính yêu đang cùng chúng cháu hành quân.

Hôm nay Bác gọi cả non sông đáp lời
Giương lê xốc tới quyết tiến lên ta giành chiến thắng.
Đường hành quân dốc núi cao bao vực thẳm
Gian nan nào bằng lòng hờn căm cao ngút trời.
Miền Nam ta ơi, hãy phất cao cờ đỏ thắm tươi.
Ta xông lên giải phóng thành đô, phá hết bót đồn quét sạch hết quân xâm lược
Vì độc lập tự do quyết giành ấm no giành lấy những mùa xuân
Bác kính yêu đang cùng chúng cháu hành quân!`
    },
    {
      id: 9,
      title: "Cuộc đời vẫn đẹp sao",
      composer: "Nhạc: Phan Huỳnh Điểu, Thơ: Dương Hương Ly",
      year: "1971",
      category: "Đời lính",
      audio: "assets/audio/09_cuoc_doi_van_dep_sao.m4a",
      lyrics: `Cuộc đời vẫn đẹp sao, tình yêu vẫn đẹp sao!
Dù đạn bom man rợ thét gào
Dù thân thể thiên nhiên mang đầy thương tích
Dù xa cách hai ngả đường chiến dịch
Ta vẫn còn chung nhau một ánh trăng ngần.

Một tiếng chim ngân
Một làn gió thổi
Một sớm mai xuân trước cửa hầm dã chiến
Thấy trời xanh xao xuyến ở trên đầu
Ta vẫn thầm hái hoa tặng nhau.

Ôi! Trái tim Việt Nam
Như mặt trời trước ngực
Giữa thế kỷ hai mươi cháy rực
Sáng ngàn năm... ngàn năm...

Cuộc đời vẫn đẹp sao! Tình yêu vẫn đẹp sao!`
    },
    {
      id: 10,
      title: "Trái tim chiến sĩ",
      composer: "Nhạc và lời: Trần Viết Được",
      year: "1979",
      category: "Đời lính",
      audio: "assets/audio/10_trai_tim_chien_si.m4a",
      lyrics: `Là người chiến sĩ nhiệm vụ đẹp biết bao
Gìn giữ quê hương, gian khổ coi thường, vì nhân dân chiến đấu.
Là người chiến sĩ nhiệm vụ đẹp biết bao
Lời Bác đinh ninh, vì nước quên mình, giành chiến thắng vinh quang.
Nêu cao truyền thống thời Trần - Đinh xưa
Nay cháu Bác Hồ, Đảng cho anh một trái tim.

[Điệp khúc]
Một trái tim biết yêu tha thiết đất nước quê hương
Một trái tim biết căm thù quân xâm lược
Một trái tim rực lửa anh hùng.

Cuộc đời chiến sĩ giản dị thật đáng yêu
Một chiếc ba lô, một khẩu súng trường, một ngôi sao trên mũ.
Cuộc đời chiến sĩ giản dị thật đáng yêu
Một túi lương khô, một tấm vải dù, một đôi dép cao su.
Nhưng anh đẹp lắm, đẹp hồn nhiên như chân lý cuộc đời
Vì anh có một trái tim. (hát lại Điệp khúc)

Tình người chiến sĩ dệt đẹp nhiều ước mơ
Và trái tim anh mang nặng nghĩa tình của quê hương yêu dấu.
Tình người chiến sĩ dệt đẹp nhiều ước mơ
Và trái tim anh mang trái tim người mà anh nhớ, anh thương.
Vui sao đời lính vượt đường xa
Anh có trái tim hồng, người chiến sĩ có một trái tim.

Có gì đẹp bằng trái tim, đẹp bằng trái tim người chiến sĩ
Có gì đẹp bằng trái tim, đẹp bằng trái tim người chiến sĩ Việt Nam!`
    },
    {
      id: 11,
      title: "Như có Bác Hồ trong ngày vui đại thắng",
      composer: "Nhạc và lời: Phạm Tuyên",
      year: "1975",
      category: "Truyền thống",
      audio: "assets/audio/11_nhu_co_bac.m4a",
      lyrics: `Như có Bác Hồ trong ngày vui đại thắng
Lời Bác nay đã thành chiến thắng huy hoàng
Ba mươi năm đấu tranh giành toàn vẹn non sông
Ba mươi năm dân chủ cộng hòa kháng chiến đã thành công!

Việt Nam Hồ Chí Minh!
Việt Nam Hồ Chí Minh!
Việt Nam Hồ Chí Minh!
Việt Nam Hồ Chí Minh!`
    },
    {
      id: 12,
      title: "Tổ quốc trong tim",
      composer: "Nhạc và lời: Trần Quốc Đạt",
      year: "2019",
      category: "Hành khúc",
      audio: "assets/audio/12_to_quoc_trong_tim.m4a",
      lyrics: `Ngàn trùng sóng, bạt ngàn trùng khơi xa
Thềm lục địa của cha ông để lại.
Trập trùng núi, ghềnh gập ghềnh sông
Mẹ Việt Nam ta yêu dấu.
Chúng con đi với tự hào truyền thống
Nòi giống rồng tiên, người lính của Bác Hồ.

Việt Nam ơi, Tổ quốc kính yêu
Khắc trong tim trên đường hành quân.
Quyết giữ vững độc lập, quyết giữ vững biển trời của cha ông ngàn năm.
Quyết giữ vững chủ quyền, quyết giữ vững biển đảo, Việt Nam ôi Việt Nam!
Giữ vững hòa bình, đất nước giàu mạnh vì tương lai Tổ quốc.
Súng chắc không sờn lòng, trái tim dâng mẹ hiền, Việt Nam ôi Việt Nam!`
    },
    {
      id: 13,
      title: "Ước mơ chiến sĩ",
      composer: "Nhạc và lời: Lưu Hà An",
      year: "2006",
      category: "Đời lính",
      audio: "assets/audio/13_uoc_mo_chien_si.m4a",
      lyrics: `Nào cùng nhau ta hát lên chúng ta là chiến sĩ
Nào cùng nhau ta hát lên chúng ta yêu cuộc đời.
Bạn hãy vui cùng những người lính trẻ rất yêu đời và luôn mơ ước
Ước mơ được sưởi ấm trong tim mình những tháng năm đồng đội bên nhau.

Người lính có khi thật nhớ nhà
Nhờ gió đem lời yêu thương gửi tới nơi quê nhà
Nơi có những vì sao đợi mong.
Người lính có cây đàn tâm tình
Hòa tiếng khi lòng buồn vui
Đàn theo ta đi khắp nơi, theo bước chân hành quân suốt cuộc đời.`
    },
    {
      id: 14,
      title: "Thanh niên làm theo lời Bác",
      composer: "Nhạc và lời: Hoàng Hòa",
      year: "1953",
      category: "Thanh niên",
      audio: "assets/audio/14_thanh_nien_lam_theo_loi_bac.m4a",
      lyrics: `Kết liên lại thanh niên chúng ta cùng nhau đi lên
Giơ nắm tay thề, gìn giữ hòa bình độc lập tự do.
Kết liên lại thanh niên chúng ta cùng quyết tiến bước
Đánh tan quân thù xây đắp cuộc đời hạnh phúc ấm no.

Đi lên thanh niên chớ ngại ngần chi
Đi lên thanh niên làm theo lời Bác:
“Không có việc gì khó
Chỉ sợ lòng không bền
Đào núi và lấp biển
Quyết chí ắt làm nên.”`
    },
    {
      id: 15,
      title: "Hát mãi khúc quân hành",
      composer: "Nhạc và lời: Diệp Minh Tuyền",
      year: "1984",
      category: "Hành khúc",
      audio: "assets/audio/15_hat_mai_khuc_quan_hanh.m4a",
      lyrics: `Đời mình là một khúc quân hành
Đời mình là bài ca chiến sĩ
Ta ca vang triền miên qua tháng ngày
Lượn bay trên núi rừng biên cương đến nơi đảo xa.
Mãi mãi lòng chúng ta
Ca bài ca người lính
Mãi mãi lòng chúng ta
Vẫn hát khúc quân hành ca.

Dù rằng đời ta thích hoa hồng
Kẻ thù buộc ta ôm cây súng
Ta yêu sao làng quê non nước mình
Tình quê hương vút thành âm thanh khúc quân hành ca.
Mãi mãi lòng chúng ta
Ca bài ca người lính
Mãi mãi lòng chúng ta
Vẫn hát khúc quân hành ca.`
    }
  ],

  calendar2027: {
    year: 2027,
    months: Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      label: `Tháng ${i + 1}`,
      image: `assets/images/calendar/thang-${String(i + 1).padStart(2, "0")}.jpg`
    })),
    events: [
      { month: 1, day: 1, title: "Tết Dương lịch 2027", group: "Đất nước" },
      { month: 2, day: 3, title: "Ngày thành lập Đảng Cộng sản Việt Nam (03/02/1930)", group: "Đất nước" },
      { month: 3, day: 26, title: "Ngày thành lập Đoàn TNCS Hồ Chí Minh (26/03/1931)", group: "Đoàn thể" },
      { month: 4, day: 25, title: "Ngày thành lập Lữ đoàn Phòng không 210 (25/04/1959)", group: "Lữ đoàn 210" },
      { month: 4, day: 30, title: "Ngày Giải phóng miền Nam, thống nhất đất nước (30/04/1975)", group: "Quân đội" },
      { month: 5, day: 1, title: "Ngày Quốc tế Lao động", group: "Đất nước" },
      { month: 5, day: 7, title: "Ngày Chiến thắng Điện Biên Phủ (07/05/1954)", group: "Quân đội" },
      { month: 5, day: 19, title: "Ngày sinh Chủ tịch Hồ Chí Minh (19/05/1890)", group: "Đất nước" },
      { month: 7, day: 27, title: "Ngày Thương binh – Liệt sĩ (27/07/1947)", group: "Tri ân" },
      { month: 8, day: 19, title: "Ngày Cách mạng tháng Tám thành công (19/08/1945)", group: "Đất nước" },
      { month: 9, day: 2, title: "Ngày Quốc khánh nước CHXHCN Việt Nam (02/09/1945)", group: "Đất nước" },
      { month: 10, day: 16, title: "Ngày truyền thống LLVT Quân khu 1 (16/10/1945)", group: "Quân khu 1" },
      { month: 12, day: 22, title: "Ngày thành lập QĐND Việt Nam & Ngày hội QPTD (22/12/1944)", group: "Quân đội" }
    ]
  },

  quiz: [
    {
      category: "Lữ đoàn 210",
      q: "Lữ đoàn Phòng không 210 – Quân khu 1 được thành lập vào ngày tháng năm nào?",
      choices: ["25/04/1959", "16/10/1945", "22/12/1944", "07/05/1954"],
      answer: 0,
      explain: "Lữ đoàn Phòng không 210 thành lập ngày 25/4/1959 tại xã Dân Chủ (nay là thị trấn Hóa Thượng), huyện Đồng Hỷ, tỉnh Thái Nguyên."
    },
    {
      category: "Lữ đoàn 210",
      q: "Trong chiến đấu, Lữ đoàn Phòng không 210 đã bắn rơi, bắn cháy bao nhiêu máy bay các loại của đế quốc Mỹ?",
      choices: ["46 máy bay", "56 máy bay", "66 máy bay", "76 máy bay"],
      answer: 2,
      explain: "Đơn vị chiến đấu trên 5.600 trận, bắn rơi, bắn cháy 66 máy bay Mỹ (trong đó có chiếc thứ 999 và 1.000 trên bầu trời miền Bắc)."
    },
    {
      category: "Lữ đoàn 210",
      q: "Lữ đoàn Phòng không 210 đã chiến đấu bao nhiêu ngày, đêm tại huyện Can Lộc (Hà Tĩnh), gắn liền với huyền thoại Ngã ba Đồng Lộc?",
      choices: ["56 ngày, đêm", "81 ngày, đêm", "120 ngày, đêm", "147 ngày, đêm"],
      answer: 3,
      explain: "Đặc biệt là 147 ngày, đêm chiến đấu tại huyện Can Lộc, tỉnh Hà Tĩnh, dệt nên huyền thoại Ngã ba Đồng Lộc."
    },
    {
      category: "Lữ đoàn 210",
      q: "Lữ đoàn Phòng không 210 được Đảng, Nhà nước phong tặng danh hiệu “Anh hùng Lực lượng vũ trang nhân dân” vào hai năm nào?",
      choices: ["1975 và 2005", "1999 và 2020", "1989 và 2019", "1995 và 2015"],
      answer: 1,
      explain: "Năm 1999 Lữ đoàn được phong tặng lần đầu và năm 2020 được phong tặng danh hiệu Anh hùng LLVT nhân dân lần thứ 2."
    },
    {
      category: "Lữ đoàn 210",
      q: "12 chữ vàng truyền thống của Lữ đoàn Phòng không 210 là gì?",
      choices: [
        "Trung hiếu – Tiên phong – Đoàn kết – Chiến thắng",
        "Trung dũng – Quyết thắng – Cần kiệm – Sáng tạo – Đoàn kết – Nghiêm minh",
        "Đoàn kết – Kỷ cương – Tự chủ – Sáng tạo – Quyết thắng",
        "Chủ động – Sáng tạo – Kỷ luật – Quyết thắng"
      ],
      answer: 1,
      explain: "Truyền thống của Lữ đoàn 210 là: Trung dũng – Quyết thắng – Cần kiệm – Sáng tạo – Đoàn kết – Nghiêm minh."
    },
    {
      category: "Quân khu 1",
      q: "Ngày truyền thống của Lực lượng vũ trang Quân khu 1 là ngày nào?",
      choices: ["16/10/1945", "19/08/1945", "02/09/1945", "22/12/1944"],
      answer: 0,
      explain: "LLVT Quân khu 1 thành lập ngày 16/10/1945 với truyền thống “Trung hiếu, tiên phong, đoàn kết, chiến thắng”."
    },
    {
      category: "Biểu trưng",
      q: "Cờ đỏ sao vàng xuất hiện lần đầu tiên tại khởi nghĩa Nam Kỳ vào ngày tháng năm nào?",
      choices: ["03/02/1930", "23/11/1940", "19/08/1945", "02/09/1945"],
      answer: 1,
      explain: "Ngày 23 tháng 11 năm 1940, cờ đỏ sao vàng xuất hiện lần đầu tiên tại khởi nghĩa Nam Kỳ theo Di huấn của đồng chí Trần Phú."
    },
    {
      category: "Biểu trưng",
      q: "Mẫu Quốc huy Việt Nam được Quốc hội khóa đầu tiên thông qua vào kỳ họp nào?",
      choices: [
        "Kỳ họp thứ 1 (1946)",
        "Kỳ họp thứ 3 (1953)",
        "Kỳ họp thứ 5 (15 đến 20-9-1955)",
        "Kỳ họp thứ 6 (1976)"
      ],
      answer: 2,
      explain: "Mẫu Quốc huy được Quốc hội khóa đầu tiên thông qua tại kỳ họp thứ 5 (từ ngày 15 đến 20-9-1955)."
    },
    {
      category: "Ngày lễ",
      q: "Chiến thắng lịch sử Điện Biên Phủ kết thúc vào ngày nào?",
      choices: ["30/04/1954", "07/05/1954", "19/05/1954", "25/04/1954"],
      answer: 1,
      explain: "Ngày 07/05/1954 là ngày Chiến thắng Điện Biên Phủ."
    },
    {
      category: "Chức trách",
      q: "Trong Điều lệnh Quản lý bộ đội, điều nào quy định “Chức trách quân nhân” gồm 10 nội dung?",
      choices: ["Điều 6", "Điều 7", "Điều 8", "Điều 9"],
      answer: 1,
      explain: "Điều 6: Vị trí, nhiệm vụ của quân nhân; Điều 7: Chức trách quân nhân (10 khoản); Điều 8: Quyền và nghĩa vụ."
    },
    {
      category: "Chức trách",
      q: "Điều nào quy định trách nhiệm “Khi quan hệ với nhân dân, quân nhân phải thực hiện nghiêm 12 điều kỷ luật”?",
      choices: ["Điều 9", "Điều 10", "Điều 11", "Điều 12"],
      answer: 3,
      explain: "Điều 12 (Mục 2 – Quan hệ quân nhân) quy định về quan hệ giữa quân nhân với nhân dân."
    },
    {
      category: "Chức trách",
      q: "Theo Điều 9, quan hệ đồng chí, đồng đội thuộc về yếu tố nào của quân đội cách mạng?",
      choices: [
        "Bản chất của quân đội cách mạng",
        "Quy ước sinh hoạt tạm thời",
        "Quan hệ hành chính ngoài quân đội",
        "Chỉ áp dụng trong cùng tiểu đội"
      ],
      answer: 0,
      explain: "Điều 9 khẳng định quan hệ đồng chí, đồng đội là quan hệ thuộc về bản chất của quân đội cách mạng."
    },
    {
      category: "Ghi nhớ",
      q: "Chủ đề Phong trào Thi đua Quyết thắng năm 2027 là gì?",
      choices: [
        "Trung hiếu, tiên phong, đoàn kết, chiến thắng",
        "Đoàn kết, kỷ cương, tự chủ, sáng tạo, Quyết thắng",
        "Dân chủ, đoàn kết, kỷ luật, an toàn",
        "Học tập tốt, rèn luyện nghiêm, sẵn sàng chiến đấu cao"
      ],
      answer: 1,
      explain: "Chủ đề Phong trào Thi đua Quyết thắng năm 2027: “Đoàn kết, kỷ cương, tự chủ, sáng tạo, Quyết thắng”."
    },
    {
      category: "Ghi nhớ",
      q: "Lời thề danh dự số 9 nêu ba điều nên khi tiếp xúc với nhân dân là gì?",
      choices: [
        "Kính trọng dân, Giúp đỡ dân, Bảo vệ dân",
        "Lắng nghe dân, Học tập dân, Phục vụ dân",
        "Tin tưởng dân, Thương yêu dân, Bảo vệ dân",
        "Gần gũi dân, Tuyên truyền dân, Vận động dân"
      ],
      answer: 0,
      explain: "Ba điều nên: Kính trọng dân, Giúp đỡ dân, Bảo vệ dân; ba điều răn: Không lấy của dân, Không dọa nạt dân, Không quấy nhiễu dân."
    },
    {
      category: "Ghi nhớ",
      q: "Quân nhân thực hiện bao nhiêu chế độ trong ngày và bao nhiêu chế độ trong tuần?",
      choices: [
        "10 chế độ trong ngày, 3 chế độ trong tuần",
        "11 chế độ trong ngày, 2 chế độ trong tuần",
        "11 chế độ trong ngày, 3 chế độ trong tuần",
        "12 chế độ trong ngày, 3 chế độ trong tuần"
      ],
      answer: 2,
      explain: "Theo Điều lệnh Quản lý bộ đội QĐNDVN: 11 chế độ trong ngày và 3 chế độ trong tuần."
    },
    {
      category: "Ghi nhớ",
      q: "Điều 1 trong 12 điều kỷ luật khi quan hệ với nhân dân là gì?",
      choices: [
        "Mua bán phải công bằng, sòng phẳng.",
        "Không lấy cái kim, sợi chỉ của nhân dân.",
        "Không dọa nạt, đánh mắng nhân dân.",
        "Đóng quân nhà dân không được gây phiền nhiễu."
      ],
      answer: 1,
      explain: "Điều 1 quy định rõ: “Không lấy cái kim, sợi chỉ của nhân dân.”"
    },
    {
      category: "Lưu ý",
      q: "Hành động nào sau đây bị nghiêm cấm khi chiến sĩ sử dụng mạng xã hội?",
      choices: [
        "Đọc báo Quân đội nhân dân điện tử",
        "Chụp ảnh doanh trại, trận địa, khí tài đăng lên mạng xã hội",
        "Theo dõi kênh thông tin chính thống của Nhà nước",
        "Tìm hiểu lịch sử truyền thống đơn vị"
      ],
      answer: 1,
      explain: "Chụp ảnh, quay phim, phát trực tiếp khu vực quân sự, khí tài hoặc đăng tài liệu nội bộ lên mạng là vi phạm nghiêm trọng quy định bảo mật."
    },
    {
      category: "Lưu ý",
      q: "Khi có dấu hiệu bất thường về sức khỏe trong quá trình huấn luyện, chiến sĩ cần làm gì?",
      choices: [
        "Tự ý mua thuốc ngoài uống",
        "Giấu bệnh để tiếp tục tập luyện",
        "Báo cáo ngay cho cán bộ chỉ huy và quân y",
        "Chờ hết tuần mới đi khám"
      ],
      answer: 2,
      explain: "Phải báo cáo ngay cho cán bộ chỉ huy và quân y khi có dấu hiệu bất thường về sức khỏe, không tự ý dùng thuốc ngoài danh mục."
    },
    {
      category: "Bài hát",
      q: "Trong danh sách 15 bài hát quy định do đơn vị cung cấp, bài hát số 1 và bài hát số 2 lần lượt là gì?",
      choices: [
        "Quốc tế ca và Tiến quân ca",
        "Tiến quân ca và Quốc tế ca",
        "Tiến quân ca và Ca ngợi Hồ Chủ tịch",
        "Vì nhân dân quên mình và Tiến bước dưới quân kỳ"
      ],
      answer: 1,
      explain: "Theo đúng danh sách của đơn vị: Bài 1 là Tiến quân ca (Quốc ca), Bài 2 là Quốc tế ca."
    },
    {
      category: "Bài hát",
      q: "Bài hát “Hát mãi khúc quân hành” (bài số 15) do nhạc sĩ nào sáng tác?",
      choices: ["Văn Cao", "Doãn Nho", "Diệp Minh Tuyền", "Trần Quốc Đạt"],
      answer: 2,
      explain: "Nhạc sĩ Diệp Minh Tuyền sáng tác bài hát “Hát mãi khúc quân hành” năm 1984."
    }
  ]
};
