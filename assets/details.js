/* Product descriptions and source-reported case studies from docs/netspace-products.md.
   Existing personal role descriptions are retained; profile metrics are attributed to NetSpace. */
window.PRODUCT_DETAILS = {
  "pc-race": {
    "vi": {
      "d": "NetRace kết nối ban tổ chức, người chạy và nhiếp ảnh gia qua các bước trước, trong và sau giải. Dữ liệu từ lúc mua vé tiếp tục được dùng để vận hành giải, trả ảnh và xây dựng hồ sơ runner qua nhiều sự kiện.",
      "s": [
        [
          "~300",
          "VĐV pilot Vân Sơn"
        ],
        [
          "30.000+",
          "Ảnh qua 3 giải"
        ]
      ],
      "a": "Ban tổ chức giải chạy, vận động viên và nhiếp ảnh gia.",
      "problem": "Một giải chạy có ngày tổ chức cố định và nhiều khâu nối tiếp nhau: bán vé, thu thông tin vận động viên, phát race kit, check-in, công bố kết quả và trả ảnh. AI giúp team rút ngắn thời gian làm bản chạy được, đồng thời tăng áp lực cạnh tranh. Với nguồn vốn có hạn, tôi cần chọn một MVP đủ nhỏ để thử ở giải thật và tìm cơ sở cho mô hình doanh thu.",
      "story": {
        "role": "Tôi phụ trách PM kiêm Product Design: xác định phạm vi MVP, thiết kế luồng và quyết định thứ tự triển khai các phân hệ trước khi thống nhất với các bên liên quan và đối tác vận hành GreatRace. Team có sự đồng hành của Đỗ Hải Dũng, PO kiêm cố vấn sản phẩm, đồng nghiệp cũ của tôi tại WePay (VCCorp).",
        "pilot": "Tôi chọn Vân Sơn Hidden Charm ở Phú Thọ làm pilot đầu tiên. Đây là giải chạy đầu tiên tổ chức tại địa phương, với phạm vi thử luồng bán vé cho khoảng 300 vận động viên. Giải nhỏ và có GreatRace cùng vận hành giúp team đưa MVP vào một sự kiện thật trước khi mở rộng.",
        "decision": "NetFoto đã có lõi nhận diện khuôn mặt để tìm ảnh sự kiện. Tôi chọn dùng lại lõi đó cho NetRace Photo và dành sprint để bổ sung đọc số BIB, tăng tốc xử lý và phân loại, rồi liên kết các ảnh qua tín hiệu BIB hoặc khuôn mặt. Ảnh rõ BIB có thể hỗ trợ tìm ảnh bị che số, trong khi ảnh rõ mặt giúp bổ sung các góc chụp khác. Team hoàn thiện phần NetRace Photo trong một sprint, khoảng 1–2 tuần.",
        "roadmap": "Roadmap NetRace Q4/2026 gồm bốn luồng: NetRace Photo, NetRace ID và AI CRM, Email/Zalo và sàn vé online. Tháng 10 tập trung vào nhận diện BIB/khuôn mặt, hồ sơ runner và VietQR. Tháng 11 mở rộng NetRace OS, AI chăm sóc, email tự động và mua vé nhóm. Tháng 12 lên kế hoạch báo cáo AI, Zalo, quản lý vé, thanh toán thẻ và đóng gói cho mùa giải 2027."
      },
      "f": [
        "Trước giải: Sàn vé mở bán theo cự ly, đợt giá và thanh toán VietQR. NetRace OS giúp ban tổ chức cấu hình giải, quản lý đơn và danh sách vận động viên.",
        "Trong giải: NetRace OS hỗ trợ phát race kit và check-in. Nhiếp ảnh gia tải ảnh lên NetRace Photo để đưa vào luồng xử lý.",
        "Sau giải: Runner tìm ảnh bằng BIB hoặc khuôn mặt. NetRace ID tập hợp vé, kết quả và ảnh qua nhiều giải. AI CRM nằm trong lộ trình chăm sóc người chạy và nhắc họ quay lại mùa sau.",
        "Xuyên suốt: NetRace Passport là prototype app di động cho runner, kết hợp tìm giải, mua vé, chạy ảo, cộng đồng và hồ sơ NetRace ID."
      ],
      "cases": [
        {
          "name": "GreatRace",
          "text": "Hồ sơ NetSpace xác định NetRace hỗ trợ bán vé, quản lý vận động viên và tìm ảnh cho chuỗi ba giải GreatRace tại Phú Thọ và Quảng Ninh. Tổng đơn thanh toán và số runner có vé hợp lệ chưa có số tổng hợp được xác nhận."
        }
      ],
      "lesson": "Một đơn có thể chứa nhiều vé. Khi tổng hợp cả chuỗi, cần đếm riêng đơn đã thanh toán, vé còn hiệu lực và runner duy nhất qua các giải. Dùng cùng kỳ báo cáo và đối soát hoàn tiền trước khi so sánh tỷ lệ thanh toán, doanh thu vé, check-in và tỷ lệ quay lại."
    },
    "en": {
      "d": "NetRace connects organisers, runners and photographers before, during and after a race. Data collected at ticket purchase carries through race operations, photo delivery and the runner’s profile across events.",
      "s": [
        [
          "~300",
          "Vân Sơn pilot runners"
        ],
        [
          "30,000+",
          "Photos across 3 races"
        ]
      ],
      "a": "Race organisers, runners and photographers.",
      "problem": "A race has a fixed date and a series of handoffs: ticket sales, participant information, race kit collection, check-in, results and photo delivery. AI made it faster to build a working product and raised competitive pressure. With limited funding, I needed an MVP small enough to test at a real race and start evaluating how the product could generate revenue.",
      "story": {
        "role": "I led product management and product design. I scoped the MVP, designed the workflows and set the order of delivery before aligning with stakeholders and GreatRace, our operations partner. The team worked with Đỗ Hải Dũng, a product owner and adviser and my former colleague at WePay (VCCorp).",
        "pilot": "I chose Vân Sơn Hidden Charm in Phú Thọ as the first pilot. It was the first race held in the locality, with a ticketing pilot scoped for about 300 runners. The small field and GreatRace’s involvement gave the team a way to try the MVP at a live event before expanding.",
        "decision": "NetFoto already had a face-matching core for event photos. I chose to reuse it for NetRace Photo and spend the sprint on BIB recognition, faster processing and sorting, and linking images by BIB or face. A readable BIB can help tie in photos where the number is obscured, and a clear face can help match photos from other angles. The team completed the NetRace Photo work in one sprint of around one to two weeks.",
        "roadmap": "The NetRace Q4 2026 roadmap covers four workstreams: NetRace Photo, NetRace ID and AI CRM, Email/Zalo and online ticketing. October focuses on BIB/face matching, runner profiles and VietQR. November expands NetRace OS, AI follow-up, automated email and group ticketing. December plans AI reporting, Zalo messaging, ticket management, card payments and packaging for the 2027 season."
      },
      "f": [
        "Before the race: Online ticketing supports distances, pricing waves and VietQR payments. NetRace OS lets organisers configure the event and manage orders and participant lists.",
        "During the race: NetRace OS supports race kit collection and check-in. Photographers upload images to NetRace Photo for processing.",
        "After the race: Runners find photos by BIB or face. NetRace ID brings together tickets, results and photos across races. AI CRM is on the roadmap for runner follow-up and return invitations.",
        "Across the journey: NetRace Passport is a mobile app prototype bringing together race discovery, ticketing, virtual running, community and the NetRace ID profile."
      ],
      "cases": [
        {
          "name": "GreatRace",
          "text": "The NetSpace profile identifies three GreatRace events across Phú Thọ and Quảng Ninh in scope for ticketing, participant management and photo search. Aggregate paid orders and unique runners with valid tickets have yet to be confirmed."
        }
      ],
      "lesson": "One order can contain multiple tickets. For the full series, count paid orders, valid tickets and unique runners across races separately. Use the same reporting period and reconcile refunds before comparing payment success, net ticket revenue, check-in and repeat participation."
    }
  },
  "pc-kol": {
    "vi": {
      "d": "Cổng công khai của hệ thống social listening cho KOL, KOC và MCN, với bảng xếp hạng, dữ liệu tương tác và đăng ký hồ sơ.",
      "s": [
        [
          "20.000+",
          "Người truy cập tuần đầu"
        ],
        [
          "52",
          "MCN đăng ký whitelist"
        ],
        [
          "1.430",
          "Hồ sơ KOL/KOC"
        ],
        [
          "5.450",
          "Kênh"
        ]
      ],
      "r": "PM: chốt quy tắc xếp hạng, nhóm chỉ số tương tác và phạm vi MVP với Cục. Nhóm dựng prototype trong 3 ngày và ra mắt cổng trong 1 tháng.",
      "a": "Cơ quan quản lý, nhà sáng tạo nội dung, MCN và người cần tra cứu dữ liệu công khai.",
      "problem": "Đảm bảo dữ liệu thu thập từ các kênh trong danh sách đã thống nhất với Cục chạy ổn định và có thể so sánh công bằng theo từng nền tảng hoặc trên tất cả nền tảng.",
      "roadmap": [
        ["MVP", "Chốt bảng xếp hạng KOL đang được chú ý, Top MCN tăng trưởng và luồng đăng ký KOL/MCN."],
        ["Giai đoạn 1", "Duyệt hồ sơ thủ công để kịp ngày ra mắt."],
        ["Ra mắt và vận hành", "Ra mắt ngày 17/06/2026. NetSpace chuyển sang vận hành chính thức sau 3 tháng chạy thử và khi có giấy phép."],
        ["Giai đoạn 2 · Kế hoạch", "Tích hợp VNeID và eKYC vào luồng xác thực trên Kolhub.vn."]
      ],
      "cases": [
        {
          "name": "Lễ ra mắt Kol.gov.vn",
          "text": "Znews đưa tin tại thời điểm công bố cổng và giới thiệu các bảng xếp hạng, bộ lọc và luồng đăng ký xác thực.",
          "url": "https://znews.vn/lan-dau-tien-co-cong-thong-tin-co-so-du-lieu-kol-viet-nam-post1660527.html"
        }
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    },
    "en": {
      "d": "Public portal for the KOL, KOC and MCN social listening system, with rankings, engagement data and profile registration.",
      "s": [
        [
          "20,000+",
          "First-week visitors"
        ],
        [
          "52",
          "MCNs registered for the allowlist"
        ],
        [
          "1,430",
          "KOL and KOC profiles"
        ],
        [
          "5,450",
          "Channels"
        ]
      ],
      "r": "PM: agreed the ranking rules, engagement metrics and MVP scope with the regulator. The team prototyped in three days and launched in one month.",
      "a": "Regulators, creators, MCNs and people looking up public data.",
      "problem": "Keep data collection reliable for channels on the list agreed with the regulator and compare engagement consistently both within and across platforms.",
      "roadmap": [
        ["MVP", "Defined trending KOL rankings, top-growing MCNs and registration for KOLs and MCNs."],
        ["Phase 1", "Reviewed profiles manually to meet the launch date."],
        ["Launch and operations", "Launched on 17 June 2026. NetSpace moved into formal operations after three months of trials and receipt of the licence."],
        ["Phase 2 · Planned", "Add VNeID and eKYC to profile verification on Kolhub.vn."]
      ],
      "cases": [
        {
          "name": "Kol.gov.vn launch",
          "text": "Znews covered the public launch and described the rankings, filters and verification registration.",
          "url": "https://znews.vn/lan-dau-tien-co-cong-thong-tin-co-so-du-lieu-kol-viet-nam-post1660527.html"
        }
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    }
  },
  "pc-cms": {
    "vi": {
      "d": "NetCMS là hệ thống quản trị nội dung (CMS) thế hệ mới dành cho tòa soạn hiện đại. Tích hợp AI và Big Data, NetCMS tối ưu hóa quy trình sản xuất và phân phối nội dung đa định dạng trên nhiều kênh, linh hoạt trên mọi thiết bị.",
      "s": [],
      "r": "PM: chuẩn hoá quy trình duyệt bài, định hướng mảng tạo nội dung bằng AI.",
      "a": "Tòa soạn quy mô vừa và nhỏ, ngân sách chuyển đổi số hạn chế, cần thay hệ thống CMS cũ mà không tốn chi phí hay đầu tư hạ tầng phức tạp.",
      "f": [
        "Quản lý & vận hành toàn trình: Từ ý tưởng, biên tập, duyệt đến xuất bản trên một nền tảng; phân quyền theo vai trò, theo dõi hoạt động trên hệ thống.",
        "AI hỗ trợ biên tập nội dung: AI gợi ý tiêu đề, tối ưu SEO, phát hiện lỗi chính tả và tóm tắt nội dung.",
        "Chấm nhuận tự động: Tự động tính nhuận bút theo quy định, minh bạch, chính xác, tiết kiệm thời gian.",
        "Xuất bản đa kênh: Soạn một lần, xuất bản nội dung lên web và mạng xã hội trong một hệ thống duy nhất.",
        "Template nội dung nâng cao: Tạo bài E-magazine và long-form nhanh chóng với 50+ template có sẵn, không cần thiết kế hay code.",
        "Báo cáo & phân tích: Theo dõi chỉ số lượt đọc, tương tác… và hiệu suất nội dung theo thời gian thực."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    },
    "en": {
      "d": "A modern newsroom CMS with AI and Big Data for producing and distributing multi-format content across channels and devices.",
      "s": [],
      "r": "PM: standardised the approval workflow and led the AI content area.",
      "a": "Small and medium newsrooms replacing legacy CMS tools with limited digital transformation budgets.",
      "f": [
        "End-to-end editorial workflow: Manage ideas, editing, approval, publishing, permissions and activity in one place.",
        "AI editorial assistance: Suggest headlines, improve SEO, check spelling and summarise content.",
        "Automated contributor payments: Calculate contributor fees using configured rules.",
        "Multi-channel publishing: Publish to websites and social networks from one system.",
        "Advanced templates: Create e-magazines and long-form stories with over 50 templates, without code.",
        "Reporting and analytics: Track readership, engagement and content performance."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    }
  },
  "NS-01": {
    "vi": {
      "d": "NetStory là công cụ chuyển đổi một bài báo thành E-magazine, long-form chuyên nghiệp. Toàn bộ khâu dàn trang và thiết kế ấn phẩm được AI hỗ trợ xử lý.",
      "s": [],
      "r": "PM: định hình luồng tạo e-magazine bằng AI, thiết kế bằng Vibe Design.",
      "a": "Mọi tòa soạn và doanh nghiệp nội dung có nhu cầu về ấn phẩm số nhanh chóng, đảm bảo thẩm mỹ.",
      "f": [
        "Tạo E-magazine bằng AI: Chuyển nội dung có sẵn thành E-magazine.",
        "AI thiết kế: AI dàn trang và thiết kế ấn phẩm.",
        "Tùy chỉnh dễ dàng: Đội ngũ biên tập chỉnh sửa màu sắc, kéo thả module linh hoạt, không cần code.",
        "Tích hợp sẵn trong CMS: Đi cùng NetCMS, đã được tích hợp vào hệ thống CMS."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html",
      "cases": [
        {
          "name": "Góc Nhìn Mới",
          "text": "Nội dung chuyên sâu phải thiết kế, lập trình từng bài và tính nhuận bút thủ công qua Lark. Theo hồ sơ: tự động dựng E-magazine, long-form và chấm nhuận bút trên CMS, tiết kiệm 50% thời gian và chi phí nhân sự thiết kế.",
          "url": "https://gocnhinmoi.com.vn/"
        },
        {
          "name": "VietPress",
          "text": "Quy trình ý tưởng, biên tập, duyệt và xuất bản phân tán. Theo hồ sơ: tập trung toàn bộ quy trình trên một nền tảng, phân phối kịp thời lên web và mạng xã hội.",
          "url": "https://vietpress.vn/"
        }
      ]
    },
    "en": {
      "d": "Turns an article into a professional e-magazine or long-form story, with AI-assisted layout and publication design.",
      "s": [],
      "r": "PM: shaped the AI e-magazine flow, designed with Vibe Design.",
      "a": "Newsrooms and content businesses needing attractive digital publications quickly.",
      "f": [
        "AI e-magazines: Turn existing content into an e-magazine.",
        "AI design: AI assists with layout and publication design.",
        "Flexible editing: Adjust colours and drag and drop modules without code.",
        "Integrated with NetCMS: Available within the CMS workflow."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html",
      "cases": [
        {
          "name": "Góc Nhìn Mới",
          "text": "Deep content required custom design and code with manual fee calculation in Lark. The profile reports automated e-magazine production and contributor payments, saving 50% in design time and staffing costs.",
          "url": "https://gocnhinmoi.com.vn/"
        },
        {
          "name": "VietPress",
          "text": "A fragmented editorial process was consolidated into one platform for timely web and social distribution, according to the profile.",
          "url": "https://vietpress.vn/"
        }
      ]
    }
  },
  "NS-02": {
    "vi": {
      "d": "NetEvent là bộ giải pháp gồm các công cụ giúp doanh nghiệp xây dựng quy trình tự động để triển khai truyền thông cho sự kiện và quản lý người tham dự trên môi trường số, theo chân khách hàng trước – trong – sau sự kiện.",
      "s": [],
      "r": "PM: định hình luồng cho ban tổ chức và ưu tiên NetEvent cùng NetFoto trong năm 2026 để đội Media và Truyền thông có giải pháp chào bán.",
      "a": "Mọi loại hình sự kiện: hội nghị, hội thảo, tri ân khách hàng, đào tạo, workshop, sự kiện nội bộ, ngày hội giao lưu và ra mắt sản phẩm.",
      "f": [
        "Quản lý & phân tích tập trung: Chiến dịch, kho vé đa hạng (thường, VIP…), đơn hàng, thanh toán trên một dashboard; dữ liệu hành vi khách tiếp cận tới các sự kiện tiếp theo.",
        "Landing page & bán vé không cần lập trình: Tạo trang từ template hoặc kéo thả, đăng ký và bán vé ngay trên trang; tin khách tự động lưu vào hệ thống.",
        "Check-in QR theo thời gian thực: Quét mã hoặc tra cứu thông tin khách, dữ liệu cập nhật tức thì lên hệ thống quản lý sự kiện.",
        "Mini game & Key Moment: Game đồng bộ dữ liệu khách từ mini CRM, nội dung tương tác hiển thị trên màn hình sân khấu theo thời gian thực.",
        "Tự động hóa chăm sóc khách: Email, Zalo OA, SMS theo 5–10 kịch bản cài sẵn, kèm vé cá nhân và thư mời 3D tích hợp AR."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    },
    "en": {
      "d": "Tools for automating event communications and attendee management across the entire event lifecycle.",
      "s": [],
      "r": "PM: shaped the organiser flow and prioritised NetEvent alongside NetFoto in 2026 so the media and communications teams could offer event solutions to clients.",
      "a": "Conferences, seminars, customer events, training, workshops, internal events and product launches.",
      "f": [
        "Central management and analytics: Manage campaigns, ticket tiers, orders and payments on one dashboard.",
        "No-code landing pages and ticketing: Build registration and sales pages from templates or drag-and-drop modules.",
        "Real-time QR check-in: Scan QR codes or look up attendees with immediate data updates.",
        "Mini games and key moments: Connect mini CRM attendee data to interactive stage content.",
        "Automated attendee care: Use email, Zalo OA and SMS workflows, personalised tickets and 3D invitations with AR."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    }
  },
  "NS-03": {
    "vi": {
      "d": "Mạng xã hội nội dung chiều sâu của Báo Góc Nhìn Mới: Spotlight, Nghe & Xem, eMagazine; nội dung được xuất bản từ NetCMS.",
      "s": [],
      "r": ""
    },
    "en": {
      "d": "An in-depth content social network for Goc Nhin Moi: Spotlight, Listen & Watch and eMagazine, published from NetCMS.",
      "s": [],
      "r": ""
    }
  },
  "NS-05": {
    "vi": {
      "d": "NetSocial chuyển đổi bài viết, tài liệu và bài đăng sẵn có thành video ngắn, podcast và bài đăng đa kênh (Facebook, TikTok, YouTube…). Toàn bộ quy trình: kịch bản, lồng giọng, dựng hình và đăng đa kênh được AI hỗ trợ xử lý.",
      "s": [],
      "r": "PM: định hướng sản phẩm, thiết kế bằng Vibe Design.",
      "a": "Agency, tòa soạn, doanh nghiệp và nhà sáng tạo nội dung cần sản xuất đều đặn nội dung đa định dạng, đa kênh, nhưng khối lượng nội dung vượt quá sức sản xuất thủ công.",
      "f": [
        "AI hỗ trợ sản xuất video: Từ một nội dung bất kỳ (URL, PDF, DOCX, ảnh, file âm thanh…), AI dựng kịch bản, storyboard, xuất video với giọng đọc và phụ đề; ghép video từ tối đa 8 nguồn.",
        "AI hỗ trợ sản xuất podcast: Tạo kịch bản đơn thoại/hội thoại và sáng tạo giọng đọc, xuất file âm thanh; hỗ trợ tiếng Việt và tiếng Anh, từ 3 đến 15 phút.",
        "Khám phá ý tưởng: Cập nhật tin tức, xu hướng mới (Google Trends…).",
        "Chỉnh sửa ngay trên nền tảng: Đội ngũ nội dung có thể duyệt, chỉnh sửa ảnh, lời dẫn, giọng đọc… trước khi xuất bản.",
        "Xuất bản đồng thời lên nhiều kênh: Đăng ngay, lên lịch hoặc để AI tối ưu khung giờ dựa trên dữ liệu từng kênh: Facebook, TikTok, YouTube, Zalo, Instagram, Threads… chuẩn SEO."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    },
    "en": {
      "d": "Transforms articles, documents and existing posts into short videos, podcasts and multi-channel posts, with AI assistance for scripts, voice, visuals and publishing.",
      "s": [],
      "r": "PM: set product direction, designed with Vibe Design.",
      "a": "Agencies, newsrooms, businesses and creators whose content needs exceed manual production capacity.",
      "f": [
        "AI video production: Build scripts, storyboards, voiceovers and subtitles from URLs, documents, images or audio; combine up to eight sources.",
        "AI podcast production: Create Vietnamese or English solo or dialogue podcasts lasting 3–15 minutes.",
        "Idea discovery: Follow news and emerging trends, including Google Trends.",
        "In-platform editing: Review images, scripts and voices before publishing.",
        "Multi-channel publishing: Publish or schedule for Facebook, TikTok, YouTube, Zalo, Instagram and Threads, with AI-assisted timing and SEO."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    }
  },
  "NS-06": {
    "vi": {
      "d": "KOLSafety dùng AI để kiểm duyệt video tiếng Việt trước khi xuất bản theo Bộ Quy tắc ứng xử trên môi trường số (QĐ 423/QĐ-BVHTTDL). Phân hệ Brand Safety giúp nhãn hàng và agency nghiệm thu video KOL/KOC theo tiêu chí từng chiến dịch.",
      "s": [],
      "r": "PM: xây quy trình quét → cảnh báo → xử lý, bộ quy tắc và ngưỡng vi phạm, admin portal.",
      "a": "KOL, KOC, MCN, agency và nhãn hàng cần kiểm duyệt, nghiệm thu số lượng lớn video nhanh chóng, kịp thời phát hiện vi phạm và chỉnh sửa trước khi xuất bản, tránh rủi ro gỡ video và bị xử phạt.",
      "f": [
        "Kiểm duyệt video hàng loạt: Tải nhiều video cùng lúc, AI chấm Điểm An toàn 0–100, chỉ rõ nội dung và mốc thời gian vi phạm.",
        "Rà soát toàn bộ kênh: Quét định kỳ kênh TikTok, YouTube, Facebook; phân loại từng video theo 3 mức An toàn, Vùng xám, Vi phạm.",
        "Đăng video hàng loạt: Đăng video đã kiểm duyệt lên TikTok, YouTube, Facebook chỉ với một thao tác, hỗ trợ lên lịch tự động.",
        "Brand Safety · Tiêu chí chiến dịch: Thiết lập yêu cầu về hashtag, mô tả, thời lượng, tên nhãn hàng, chữ trên màn hình và logo.",
        "Nghiệm thu video KOL/KOC: Đối chiếu video với 6 nhóm tiêu chí và lưu hình ảnh tại đoạn vi phạm để nhãn hàng dễ duyệt và yêu cầu chỉnh sửa."
      ],
      "fi": [null, null, null, 11],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    },
    "en": {
      "d": "KOLSafety uses AI to review Vietnamese videos before publishing against the online code of conduct in Decision 423/QD-BVHTTDL. Its Brand Safety module helps brands and agencies review KOL/KOC videos against campaign criteria.",
      "s": [],
      "r": "PM: built the scan → alert → action flow, rule sets and thresholds, and the admin portal.",
      "a": "Creators, MCNs, agencies and brands reviewing large volumes of video before publishing.",
      "f": [
        "Batch video moderation: Score videos from 0–100 and identify issues with timestamps.",
        "Whole-channel review: Scan TikTok, YouTube and Facebook channels and classify videos as Safe, Grey area or Violation.",
        "Batch publishing: Publish reviewed videos across TikTok, YouTube and Facebook, including scheduling.",
        "Brand Safety · Campaign criteria: Set requirements for hashtags, descriptions, video duration, brand names, on-screen text and logos.",
        "KOL/KOC video acceptance: Check videos against six sets of criteria and capture evidence of issues so brands can review and request changes."
      ],
      "fi": [null, null, null, 11],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    }
  },
  "NS-07": {
    "vi": {
      "d": "Sàn giao dịch bất động sản trực tuyến: chuyên viên nguồn hàng nhận ký gửi, khảo sát và đăng tin; chuyên viên dẫn khách xếp lịch xem nhà, báo cáo và lập phiếu YCCCDV; Admin tổng duyệt tin, theo dõi giao dịch, dòng tiền và chi trả hoa hồng toàn sàn.",
      "s": [],
      "r": "PM: định hình luồng giao dịch và phân quyền. Giữ sàn ở phạm vi beta với Thiên Khôi, tạm hoãn tính năng mới. Đội BA Thiên Khôi phụ trách vận hành, đội kỹ thuật bảo trì.",
      "f": [
        "Luồng demo: 5 giai đoạn từ đăng tin đến bàn giao, với 3 vai trò chính gồm quản trị, nguồn hàng và dẫn khách.",
        "Phạm vi thiết kế demo: đề xuất liên thông VNeID, dữ liệu đất đai, thuế và ngân hàng."
      ]
    },
    "en": {
      "d": "An online real estate marketplace: listing agents take consignments, survey and publish listings; showing agents schedule viewings, file reports and service requests; the central admin approves listings and tracks deals, cash flow and commission payouts across the platform.",
      "s": [],
      "r": "PM: shaped the transaction flow and permissions. Kept the marketplace at beta scope with Thiên Khôi and deferred new features. Thiên Khôi’s business analysis team owns operations, and engineering handles maintenance.",
      "f": [
        "Demo workflow: five phases from listing to handover and three main roles: admin, listing agent and showing agent.",
        "Demo design scope: proposed integrations with VNeID, the land registry, tax systems and banking."
      ]
    }
  },
  "NS-08": {
    "vi": {
      "d": "Nhadat247 là kênh tìm kiếm và cung cấp thông tin bất động sản xác thực trên toàn quốc, kết nối người bán, cho thuê nhà với người mua, thuê nhà.",
      "s": [["3.000+", "Tài khoản mới trong 30 ngày"]],
      "r": "",
      "a": "",
      "f": [
        "Đồng bộ nguồn hàng tự động: Kết nối công nghệ với đối tác, tin đăng được đồng bộ trực tiếp, không nhập lại thủ công.",
        "Thông tin xác thực: Nhà thật, ảnh thật, giá thật, danh tính chủ nhà và môi giới được xác minh.",
        "AI hỗ trợ đăng tin: Tự động tạo tiêu đề, mô tả theo phong cách tùy chọn, giữ nguyên đầy đủ thông tin nhà đất.",
        "Dashboard theo dõi hiệu quả: Lượt xem, biểu đồ 7 ngày; kết hợp gói hiển thị nổi bật tăng đến 30 lần lượt xem."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html",
      "problem": "Tin ảo, giá mồi tràn lan khiến người mua khó tiếp cận bất động sản xác thực."
    },
    "en": {
      "d": "A nationwide channel for verified real estate information, connecting sellers and landlords with buyers and tenants.",
      "s": [["3,000+", "New accounts in 30 days"]],
      "r": "",
      "a": "Sellers, landlords, buyers, tenants and brokers seeking verified listings.",
      "f": [
        "Automatic listing sync: Sync directly with partner systems without re-entering listings.",
        "Verified information: Real properties, photos and prices with verified owners and brokers.",
        "AI listing assistance: Generate headlines and descriptions while preserving property details.",
        "Performance dashboard: Track views and seven-day trends; the profile advertises featured placements with up to 30 times the views."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html",
      "problem": "Fake listings and bait prices make verified properties difficult to find."
    }
  },
  "CS-01": {
    "vi": {
      "d": "Page Builder KiotViet: công cụ no-code để chủ shop tự dựng website bán hàng.",
      "s": [
        [
          "10.000+",
          "Chủ shop kích hoạt website"
        ],
        [
          "3 tháng",
          "Đạt KPI sau phát hành"
        ]
      ],
      "r": "Product Design Lead kiêm PO. Dẫn dắt thiết kế Storefront và Page Builder KMS2, đồng sở hữu backlog với Product Executive."
    },
    "en": {
      "d": "KiotViet Page Builder: a no-code tool for shop owners to build their own store website.",
      "s": [
        [
          "10,000+",
          "Shop owners activated a website"
        ],
        [
          "3 months",
          "To hit KPI after release"
        ]
      ],
      "r": "Product Design Lead and PO. Led Storefront and Page Builder KMS2 design and co-owned the backlog with the Product Executive."
    }
  },
  "CS-03": {
    "vi": {
      "d": "App đọc truyện Weeboo với luồng mua IAP Apple/Google, xu và gói VIP.",
      "s": [
        [
          "200.000+",
          "User"
        ],
        [
          "3 tháng",
          "Từ thiết kế đến ra mắt"
        ]
      ],
      "r": "Product Designer."
    },
    "en": {
      "d": "Weeboo story-reading app with Apple/Google IAP, coins and VIP plans.",
      "s": [
        [
          "200,000+",
          "Users"
        ],
        [
          "3 months",
          "From design to launch"
        ]
      ],
      "r": "Product Designer."
    }
  },
  "NS-12": {
    "vi": {
      "d": "NetBiz là nền tảng giúp doanh nghiệp tự xây dựng và vận hành website thương hiệu mà không cần lập trình. Toàn bộ nội dung, marketing và đo lường hiệu quả được quản lý trên cùng một hệ thống.",
      "s": [],
      "r": "",
      "a": "Doanh nghiệp cần chủ động quản trị website chuyên nghiệp mà không phụ thuộc đội kỹ thuật.",
      "f": [
        "Lên sóng trong 48 giờ: Website vận hành ổn định 99,9%.",
        "Kéo thả, không cần lập trình: Doanh nghiệp tự xây trang, cập nhật nội dung và cấu hình website.",
        "Module mở rộng linh hoạt: Bật/tắt độc lập theo nhu cầu: biểu mẫu liên hệ, tuyển dụng, dự án, đối tác, cảm nhận khách hàng, câu hỏi thường gặp…",
        "Đo lường tích hợp sẵn: Google Analytics 4 theo dõi truy cập, hành vi, chuyển đổi; kết nối Facebook Pixel, Zalo OA, Google Search Console."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html",
      "cases": [
        {
          "name": "Thiên Khôi CDC",
          "text": "Không có đội kỹ thuật chuyên trách. Theo hồ sơ: website lên sóng trong vài ngày và đội ngũ tự quản trị nội dung.",
          "url": "https://thienkhoicdc.com/"
        },
        {
          "name": "Thiên Khôi Travel",
          "text": "Cần website thương hiệu dễ tự cập nhật. Theo hồ sơ: website lên sóng trong vài ngày, đội ngũ tự quản trị nội dung.",
          "url": "https://thienkhoitravel.com/"
        },
        {
          "name": "Atera Central",
          "text": "Dự án ngắn hạn cần website lên sóng nhanh. Theo hồ sơ: kịp tiến độ ra mắt, thu khách hàng tiềm năng và đo chuyển đổi.",
          "url": "https://ateracentral.com.vn/"
        }
      ]
    },
    "en": {
      "d": "A no-code platform for building and operating brand websites, with content, marketing and performance measurement managed together.",
      "s": [],
      "r": "",
      "a": "Businesses wanting to manage professional websites without depending on developers.",
      "f": [
        "Launch in 48 hours: The profile advertises a 48-hour launch and 99.9% availability.",
        "No-code drag and drop: Build pages, update content and configure the website.",
        "Flexible modules: Enable contact forms, recruitment, projects, partners, testimonials and FAQs independently.",
        "Built-in measurement: Integrate GA4, Facebook Pixel, Zalo OA and Google Search Console."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html",
      "cases": [
        {
          "name": "Thiên Khôi CDC",
          "text": "Without a dedicated technical team, the business launched in days and managed its content independently, according to the profile.",
          "url": "https://thienkhoicdc.com/"
        },
        {
          "name": "Thiên Khôi Travel",
          "text": "The business needed a brand website it could update itself. The profile reports launch in days with independent content management.",
          "url": "https://thienkhoitravel.com/"
        },
        {
          "name": "Atera Central",
          "text": "A short-term project needed a fast launch. The profile reports meeting the launch schedule with lead capture and conversion tracking.",
          "url": "https://ateracentral.com.vn/"
        }
      ]
    }
  },
  "NS-13": {
    "vi": {
      "d": "NetFoto là công cụ ứng dụng AI nhận diện khuôn mặt, giúp ban tổ chức phân phối ảnh sự kiện đến đúng người tham dự trên môi trường số. Chỉ với một tấm selfie, người tham dự có thể nhanh chóng tìm thấy toàn bộ khoảnh khắc của mình trong kho ảnh sự kiện, không cần tìm kiếm thủ công.",
      "s": [],
      "r": "",
      "a": "Mọi loại hình sự kiện: hội nghị, hội thảo, tri ân khách hàng, đào tạo, workshop, sự kiện nội bộ, ngày hội giao lưu và ra mắt sản phẩm.",
      "f": [
        "Tạo album sự kiện nhanh: Điền tên, ngày, địa điểm và ảnh bìa; mỗi sự kiện có một đường dẫn riêng để chia sẻ cho khách.",
        "Tải ảnh lên đám mây & theo dõi xử lý: Ban tổ chức hoặc nhiếp ảnh gia tải ảnh theo lô; hệ thống xử lý và nhận diện khuôn mặt, hiển thị tiến độ (ví dụ 226/226 ảnh, 100%).",
        "Tìm ảnh bằng selfie: Người tham dự chọn một ảnh selfie, AI nhận diện khuôn mặt và trả về mọi ảnh có mặt họ; selfie chỉ dùng để tìm ảnh, không được lưu.",
        "Ảnh nổi bật trên trang sự kiện: Ban tổ chức chọn tối đa 12 ảnh minh hoạ cho sự kiện; các ảnh còn lại chỉ hiện khi khách tìm bằng selfie.",
        "Xem ảnh lớn & chia sẻ: Mở ảnh toàn màn hình kèm giờ chụp, duyệt qua dải ảnh nhỏ, tải ảnh hoặc chia sẻ trang ảnh.",
        "Tải ảnh linh hoạt: Chọn nhiều ảnh hoặc tải tất cả ảnh nổi bật; ảnh tải về có cạnh dài 2.048px kèm watermark của sự kiện (nếu ban tổ chức đặt).",
        "Watermark riêng từng sự kiện: Dùng logo mặc định, khung ảnh PNG, logo tuỳ chỉnh hoặc không đóng dấu.",
        "Phân quyền & bảo mật: Album công khai, riêng tư (cần mật khẩu) hoặc ẩn hoàn toàn; selfie không bị lưu lại.",
        "Gói dịch vụ & hạn dùng: Miễn phí 1.000 ảnh trong 10 ngày; nâng cấp để thêm số ảnh và thời hạn lưu trữ."
      ],
      "fi": [12, 13, 6, 7, 8, 9, 1, 4, 14],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    },
    "en": {
      "d": "An AI face-recognition tool that helps organisers distribute event photos to attendees, who can find their moments with a single selfie.",
      "s": [],
      "r": "",
      "a": "Conferences, seminars, customer events, training, workshops, internal events and launches.",
      "f": [
        "Quick event albums: Enter the name, date, venue and a cover image; each event gets its own link to share with guests.",
        "Cloud upload and processing progress: Organisers or photographers upload in batches; the system processes photos and detects faces, with live progress (for example 226/226 photos, 100%).",
        "Selfie photo search: An attendee picks a selfie, AI matches faces and returns every photo they appear in; the selfie is used only for matching and is not stored.",
        "Featured photos on the event page: Organisers pick up to 12 photos to represent the event; all other photos appear only when a guest searches with a selfie.",
        "Full-size viewer and sharing: Open a photo full screen with its capture time, browse the filmstrip, download it or share the album page.",
        "Flexible downloads: Select several photos or download all featured photos; downloads have a 2,048px long edge with the event watermark (if the organiser sets one).",
        "Per-event watermark: Use the default logo, a PNG frame, a custom logo, or no watermark.",
        "Access control and privacy: Public, private (password) or fully hidden albums; selfies are never stored.",
        "Plans and validity: Free 1,000 photos for 10 days; upgrade for more photos and longer storage."
      ],
      "fi": [12, 13, 6, 7, 8, 9, 1, 4, 14],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    }
  },
  "NS-15": {
    "vi": {
      "d": "TKG Proptech được phát triển theo đặt hàng của Thiên Khôi Group để quản lý nguồn hàng bất động sản và giúp môi giới tìm được thông tin phù hợp với nhu cầu khách hàng.",
      "s": [
        [
          "40.000+",
          "Tài khoản môi giới đăng ký · Đầu năm 2026"
        ],
        [
          "120.000",
          "Thông tin BĐS xác thực"
        ],
        [
          "30",
          "Tiêu chí phân loại"
        ]
      ],
      "r": "Với vai trò PM, tôi làm việc thường xuyên với 2 PO để lên kế hoạch theo tuần và theo sprint. Tôi hỗ trợ các PO tìm phương án và kết nối các nhóm để xử lý vướng mắc, giữ tiến độ đã cam kết với ban lãnh đạo.",
      "a": "Đội ngũ môi giới và các đơn vị kinh doanh trong hệ thống Thiên Khôi Group, gồm 21 trụ sở và chi nhánh trên toàn quốc cùng 448 đại lý kinh doanh đất nền.",
      "problem": "Có thời điểm backlog vượt 400 hạng mục, từ yêu cầu của các bên liên quan đến góp ý của môi giới. Nhóm PM và PO phải liên tục phân loại, đánh giá và thống nhất thứ tự triển khai với các bên để phân bổ nguồn lực hợp lý, giảm nguy cơ phát sinh lỗi và yêu cầu thay đổi trong quá trình triển khai.",
      "f": [
        "Nhập và duyệt nguồn hàng: Đây là luồng phức tạp nhất, áp dụng cho đất nền, dự án thứ cấp và bất động sản cho thuê. Người dùng nhập 36 trường dữ liệu qua khoảng 8 bước. Hồ sơ được kiểm tra và đánh dấu “Chuẩn” hoặc “Chưa chuẩn” trước bước duyệt. Chỉ hồ sơ đã duyệt mới lên danh sách nguồn hàng. Nhóm liên tục so sánh và tinh chỉnh các phương án UI/UX cho luồng này.",
        "Kết nối và tự động đăng tin: Ứng dụng công nghệ AI tiên tiến, hỗ trợ tìm kiếm thông tin và tự động phân phối thông tin trên nhiều nền tảng quảng cáo BĐS.",
        "Phân loại thông minh: Dữ liệu được hệ thống hóa theo 30 tiêu chí, giúp lọc, đối chiếu và tìm BĐS phù hợp với nhu cầu khách hàng."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    },
    "en": {
      "d": "Thien Khoi Group commissioned TKG Proptech to manage property inventory and help brokers find listings that match their clients’ needs.",
      "s": [
        [
          "40,000+",
          "Registered broker accounts · Early 2026"
        ],
        [
          "120,000",
          "Verified property records"
        ],
        [
          "30",
          "Classification criteria"
        ]
      ],
      "r": "As PM, I worked closely with two POs to plan weekly timelines and sprints. I helped them work through solutions and coordinated across teams to resolve blockers and meet commitments to leadership.",
      "a": "Brokers and business units in Thien Khoi Group’s network, which spans 21 offices and branches nationwide and 448 agencies selling land plots.",
      "problem": "At times, the backlog exceeded 400 items from stakeholders and brokers. The PM and POs continually triaged requests, assessed trade-offs and aligned stakeholders on the order of delivery to allocate resources and reduce the risk of defects and late change requests.",
      "f": [
        "Property intake and approval: The most complex workflow covers land plots, secondary-market properties and rentals. Users complete 36 fields across about eight steps. Each submission is marked as meeting or not meeting data standards before review. Only approved submissions appear in the inventory. The team iterated on multiple UI/UX options for the workflow.",
        "Connectivity and automatic posting: Use AI to find property information and distribute listings across property advertising platforms.",
        "Intelligent classification: Organise data using 30 criteria to find properties matching client needs."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    }
  },
  "NS-16": {
    "vi": {
      "d": "Thiên Khôi HRM — công nghệ nâng tầm quản trị — là hệ thống tinh gọn giúp quản lý nhân sự và tối ưu năng lực cho đội ngũ Tư vấn, Môi giới của Thiên Khôi Group.",
      "s": [],
      "r": "",
      "a": "",
      "f": [
        "Tối ưu năng lực đội ngũ: Hệ thống tinh năng giúp tối ưu hóa năng lực, hỗ trợ các nhà Tư vấn, nhà Môi giới.",
        "Quản lý nhân sự chủ động: Chủ động quản lý đào tạo, cơ cấu, điều chuyển và phân quyền nhân sự.",
        "Phát triển nguồn lực: Hỗ trợ, theo dõi, điều phối phát triển nguồn lực tập trung và hiệu quả."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    },
    "en": {
      "d": "A streamlined HR system for managing personnel and supporting Thien Khoi Group’s consultants and brokers.",
      "s": [],
      "r": "",
      "a": "Thien Khoi consultants, brokers and personnel managers.",
      "f": [
        "Team capacity: Tools to support consultants and brokers.",
        "Proactive HR management: Manage training, organisation, transfers and permissions.",
        "Resource development: Coordinate and track workforce development centrally."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    }
  },
  "NS-17": {
    "vi": {
      "d": "Trong môi trường làm việc quy mô lớn, tốc độ kết nối và trao đổi thông tin ảnh hưởng trực tiếp đến hiệu quả vận hành. Thiên Khôi ID giúp đội ngũ trao đổi công việc nhanh chóng, thuận tiện và an toàn trên cùng một nền tảng.",
      "s": [],
      "r": "",
      "a": "",
      "f": [
        "Kết nối nhanh chóng, trao đổi thuận tiện: Giao tiếp trực tiếp qua nhắn tin, gọi điện giữa các nhân, nhóm và bộ phận.",
        "Hỗ trợ giao tiếp đa chiều: Trao đổi giữa cá nhân với nhóm và với từng nhu cầu công việc.",
        "Tập trung thông tin trên một nền tảng: Nội dung trao đổi, thông tin công việc được lưu trữ tập trung.",
        "Bảo mật và kiểm soát thông tin: Môi trường giao tiếp nội bộ an toàn, kiểm soát truy cập.",
        "Hỗ trợ phối hợp và xử lý nghiệp vụ: Các nhà Tư vấn, Môi giới và các bộ phận trao đổi nhanh về nguồn hàng, khách hàng, nghiệp vụ, rút ngắn thời gian phản hồi và xử lý công việc.",
        "Nâng cao hiệu quả vận hành: Giao tiếp, phối hợp trên một nền tảng thống nhất giúp giảm thời gian xử lý, tăng tốc độ phối hợp và làm việc chủ động hơn."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    },
    "en": {
      "d": "A shared platform for fast, convenient and secure communication across large teams.",
      "s": [],
      "r": "",
      "a": "Teams, departments, property consultants and brokers in the Thien Khoi ecosystem.",
      "f": [
        "Fast communication: Message and call individuals, groups and departments.",
        "Multi-directional communication: Support conversations between individuals and groups.",
        "Central information: Keep work discussions and information together.",
        "Security and access control: Provide a controlled internal communication environment.",
        "Operational coordination: Discuss listings, customers and procedures with faster responses.",
        "Operational efficiency: Reduce processing time and improve coordination."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    }
  },
  "NS-04": {
    "vi": {
      "d": "Trợ lý AI (NetAgent) ứng dụng mô hình ngôn ngữ lớn, kết hợp nguồn dữ liệu được kiểm soát để hỗ trợ các nhà Tư vấn và Môi giới tra cứu, khai thác và tiếp cận thông tin nhanh chóng, chính xác trong quá trình vận hành.",
      "s": [],
      "r": "",
      "a": "",
      "f": [
        "Hỗ trợ xử lý công việc: Giải đáp nghiệp vụ, tra cứu quy trình, soạn nội dung theo yêu cầu.",
        "Tìm kiếm thông tin nhanh chóng: Người dùng đặt câu hỏi trực tiếp để tiếp cận nội dung cần thiết; xử lý ngôn ngữ tự nhiên giúp tìm kiếm trực quan và thuận tiện hơn.",
        "Hỗ trợ làm việc chủ động hơn: Công cụ giúp thành viên chủ động khai thác dữ liệu ngay trong công việc, thúc đẩy ứng dụng AI vào vận hành thực tế.",
        "Phản hồi nhanh, thông tin nhất quán: Mô hình ngôn ngữ lớn kết hợp nguồn dữ liệu được quản lý giúp tối ưu tốc độ phản hồi, thống nhất cách khai thác thông tin trên toàn hệ thống.",
        "Nguồn dữ liệu có kiểm soát: Xây dựng trên nguồn dữ liệu được chọn lọc và quản lý, hạn chế phụ thuộc vào những nguồn dữ liệu không được kiểm chứng."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    },
    "en": {
      "d": "An LLM-powered assistant using controlled data to help consultants and brokers find and use operational information quickly.",
      "s": [],
      "r": "",
      "a": "Consultants, brokers and members of the Thien Khoi ecosystem.",
      "f": [
        "Task assistance: Answer procedural questions, find processes and draft requested content.",
        "Fast information search: Use natural-language questions to access relevant content.",
        "Proactive work: Help members use data directly in everyday tasks.",
        "Consistent responses: Combine an LLM with managed data for consistent information access.",
        "Controlled sources: Use selected, managed sources instead of relying on unverified information."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    }
  },
  "NS-18": {
    "vi": {
      "d": "Thiên Khôi Elearning là nền tảng đào tạo trực tuyến kết nối giảng viên với học viên, giúp học tập, ôn luyện thi mọi lúc, mọi nơi.",
      "s": [],
      "r": "",
      "a": "",
      "f": [
        "Khóa học & lộ trình: Danh sách khóa học, theo dõi tiến độ, lộ trình học.",
        "Kỳ thi trực tuyến: Gán kỳ thi, chấm điểm, hiển thị kết quả.",
        "Theo dõi học tập: Khóa học được nhận, tổng giờ học, khóa học hoàn thành, huy hiệu.",
        "Tin tức giáo dục: Tin tức giáo dục về nhà đất, BĐS."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html",
      "problem": "Đào tạo và thi sát hạch Chứng chỉ hành nghề Môi giới BĐS cho số lượng lớn nhân sự, học viên theo hình thức truyền thống bị giới hạn về không gian, thời gian."
    },
    "en": {
      "d": "An online learning platform connecting instructors and learners for study, revision and examinations at any time and location.",
      "s": [],
      "r": "",
      "a": "Large cohorts of property brokerage certification candidates and staff.",
      "f": [
        "Courses and learning paths: Browse courses, track progress and follow learning paths.",
        "Online examinations: Assign exams, grade them and show results.",
        "Learning tracking: Track assigned courses, hours, completions and badges.",
        "Education news: Read property and real estate education news."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html",
      "problem": "Traditional certification training and examinations are limited by time and space."
    }
  },
  "NS-19": {
    "vi": {
      "d": "Bannha888 là nền tảng mua bán bất động sản với tin đăng được kiểm duyệt, kết nối người bán với người mua có nhu cầu thật, minh bạch về giá và pháp lý.",
      "s": [],
      "r": "",
      "a": "",
      "f": [
        "Kết nối nguồn hàng xác thực: Liên kết với nguồn hàng BĐS từ các doanh nghiệp uy tín.",
        "Kiểm duyệt tin đăng: Tin được kiểm duyệt kỹ lưỡng, minh bạch về giá và pháp lý.",
        "Kết nối trực tiếp: Liên hệ thẳng chính chủ hoặc môi giới đã xác thực.",
        "Quản lý khách hàng: Quản lý thông tin khách hàng ngay trên nền tảng."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html",
      "problem": "Tin ảo, giá mồi tràn lan khiến người mua khó tiếp cận bất động sản xác thực."
    },
    "en": {
      "d": "A property marketplace with moderated listings that connects sellers with genuine buyers and provides transparent pricing and legal information.",
      "s": [],
      "r": "",
      "a": "Buyers, sellers and verified brokers seeking genuine property listings.",
      "f": [
        "Verified inventory: Connect to property inventory from trusted businesses.",
        "Listing moderation: Review listings for transparent pricing and legal information.",
        "Direct contact: Contact verified owners or brokers.",
        "Customer management: Manage customer information within the platform."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html",
      "problem": "Fake listings and bait prices make verified properties difficult to find."
    }
  },
  "NS-09": {
    "vi": {
      "d": "NetRoom là công cụ trực tuyến giúp đội ngũ môi giới lên ý tưởng không gian ngay lúc tư vấn, giúp buổi tư vấn sinh động và tăng sức thuyết phục với khách hàng.",
      "s": [],
      "r": "",
      "a": "",
      "f": [
        "Xóa chi tiết trong không gian: Làm trống căn phòng để khách dễ hình dung.",
        "Thay đổi bố trí nội thất: Dựng phương án bố trí ngay trong buổi tư vấn.",
        "Thay đổi phong cách: Thử nhiều phong cách nội thất cho cùng một không gian."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html",
      "problem": "Khách hàng khó hình dung căn hộ trong buổi tư vấn."
    },
    "en": {
      "d": "An online tool that helps brokers illustrate interior concepts during consultations so customers can better picture the space.",
      "s": [],
      "r": "",
      "a": "Property brokers and customers who need help visualising an apartment.",
      "f": [
        "Remove room details: Clear a room so customers can imagine the space.",
        "Change furniture layouts: Build a layout during the consultation.",
        "Explore styles: Try multiple interior styles for the same space."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html",
      "problem": "Customers struggle to visualise the apartment during a consultation."
    }
  }
};

// Illustrative results for detail pages that have no published metrics.
// Once figures are confirmed, add them to the project's VI and EN "s" arrays above.
window.PROJECT_RESULT_EXAMPLES = {
  "netcms": [[18, "Tòa soạn sử dụng", "Newsrooms using NetCMS"], [2400, "Bài viết đã xuất bản", "Articles published"]],
  "salala": [[620, "Thiết bị đóng góp tài nguyên", "Devices sharing compute"], [1850, "Phiên huấn luyện hoàn tất", "Training sessions completed"]],
  "tunefm": [[1800, "Người nghe hàng tháng", "Monthly listeners"], [8400, "Lượt phát", "Plays"]],
  "doc-bao-24h": [[5400, "Độc giả hàng tháng", "Monthly readers"], [24000, "Lượt đọc bài", "Article views"]],
  "metazone": [[880, "Người chơi hoạt động", "Active players"], [240, "Thành phố đã tạo", "Cities created"]],
  "netstory": [[64, "Bài long-form đã xuất bản", "Long-form stories published"], [12, "Nhóm biên tập sử dụng", "Editorial teams using NetStory"]],
  "netsocial": [[320, "Nội dung đã chuyển đổi", "Content items repurposed"], [18, "Nhóm nội dung sử dụng", "Content teams using NetSocial"]],
  "netbiz": [[42, "Website đã xuất bản", "Websites published"], [26, "Doanh nghiệp sử dụng", "Businesses using NetBiz"]],
  "netevent": [[24, "Sự kiện đã triển khai", "Events run"], [3200, "Lượt đăng ký", "Registrations"]],
  "kolsafety": [[840, "Video đã kiểm duyệt", "Videos reviewed"], [72, "Kênh được theo dõi", "Channels monitored"], [18, "Chiến dịch được theo dõi", "Campaigns monitored"]],
  "thien-khoi-hrm": [[920, "Hồ sơ nhân sự", "Employee records"], [14, "Đơn vị sử dụng", "Business units using HRM"]],
  "thien-khoi-id": [[680, "Tài khoản đã kích hoạt", "Activated accounts"], [32, "Nhóm trao đổi", "Discussion groups"]],
  "netagent": [[160, "Môi giới dùng thử", "Brokers in the pilot"], [4200, "Lượt tra cứu bằng AI", "AI queries"]],
  "thien-khoi-elearning": [[340, "Học viên tham gia", "Learners enrolled"], [510, "Lượt hoàn thành khóa học", "Course completions"]],
  "bannha888": [[460, "Tin đăng đã duyệt", "Approved listings"], [180, "Lượt liên hệ về tin đăng", "Listing enquiries"]],
  "netroom": [[120, "Phương án không gian đã tạo", "Room concepts created"], [46, "Môi giới sử dụng", "Brokers using NetRoom"]],
  "mxh-goc-nhin-moi": [[1400, "Độc giả hoạt động", "Active readers"], [7800, "Lượt xem nội dung", "Content views"]],
  "thien-viet": [[280, "Hồ sơ ký gửi tiếp nhận", "Property submissions received"], [36, "Chuyên viên sử dụng", "Agents using the platform"]]
};
