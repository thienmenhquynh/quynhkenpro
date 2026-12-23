/* Product descriptions and source-reported case studies from docs/netspace-products.md.
   Existing personal role descriptions are retained; profile metrics are attributed to NetSpace. */
window.PRODUCT_DETAILS = {
  "NS-20": {
    "vi": {
      "d": "Antory là mạng xã hội để người dân chia sẻ những gì đang diễn ra quanh mình, từ giao thông, thời tiết đến dịch vụ và sự kiện địa phương. AI kiểm tra bài viết trước khi đăng và cộng đồng cùng giám sát.",
      "a": "Người dân địa phương: Chia sẻ thông tin hữu ích và theo dõi những cập nhật gần mình.",
      "f": [
        "Chia sẻ nhanh: AI giúp viết bài từ thông tin người dùng cung cấp. Bài viết hữu ích được nhận SUGAR.",
        "Kiểm duyệt cộng đồng: AI kiểm tra bài trước khi đăng. Cộng đồng có thể báo cáo nội dung vi phạm.",
        "Thông tin gần bạn: Khám phá cập nhật địa phương theo khu vực trên bản đồ.",
        "Minh bạch nguồn tin: Bài đăng hiển thị người đóng góp và nhãn Được hỗ trợ bởi AI."
      ]
    },
    "en": {
      "d": "Antory is a community social network where residents share local updates about traffic, weather, services and events. AI checks posts before publication, and the community helps moderate them.",
      "a": "Local residents: Share useful information and follow updates nearby.",
      "f": [
        "Quick sharing: AI drafts posts from details people submit. Helpful posts earn SUGAR.",
        "Community moderation: AI checks posts before publication. Community members can report violations.",
        "Nearby updates: Find local information by area on the map.",
        "Source transparency: Posts show who contributed and carry an AI-assisted label."
      ]
    }
  },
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
      "a": "Ban tổ chức: Bán vé, quản lý vận động viên và check-in.\nVận động viên: Đăng ký giải, nhận vé và tìm ảnh.\nNhiếp ảnh gia: Tải lên và phân phối ảnh sau giải.",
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
      "a": "Race organisers: Sell tickets, manage entrants and run check-in.\nRunners: Register for races, receive tickets and find photos.\nPhotographers: Upload and distribute race photos.",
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
      "a": "Cơ quan quản lý: Theo dõi hồ sơ, kênh và dữ liệu tương tác của nhà sáng tạo.\nNhà sáng tạo nội dung (KOL/KOC): Đăng ký hồ sơ và theo dõi thứ hạng.\nMạng lưới đa kênh (MCN): Đăng ký vào danh sách xét duyệt và theo dõi thứ hạng MCN.\nNgười tra cứu: Xem bảng xếp hạng và dữ liệu công khai theo nền tảng.",
      "problem": "Thu thập dữ liệu ổn định từ các kênh trong danh sách đã thống nhất với Cục.\nSo sánh công bằng trong từng nền tảng và giữa các nền tảng.",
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
      "a": "Regulators: Monitor creator profiles, channels and engagement data.\nContent creators (KOLs/KOCs): Register profiles and track rankings.\nMulti-channel networks (MCNs): Apply for the allowlist and track network rankings.\nPublic visitors: Browse rankings and public data by platform.",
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
      "highlights": [
        ["2", "Tòa soạn NetSpace thí điểm"],
        ["<24 giờ", "Mục tiêu triển khai mỗi tòa soạn"],
        ["+50%", "Mục tiêu tăng năng suất biên tập"]
      ],
      "d": "NetCMS giúp tòa soạn và đội ngũ nội dung quản lý từ khâu soạn, duyệt đến xuất bản trên một nền tảng.\nTừ một bài nguồn, AI hỗ trợ tạo eMagazine, video và podcast.\nXuất bản đa kênh và tối ưu nội dung để công cụ tìm kiếm AI dễ tìm thấy.",
      "s": [],
      "r": "Đảm nhiệm BA, UI/UX và PO khi đội kỹ thuật có 4–5 người.\nViết tài liệu nghiệp vụ, dựng wireframe và thiết kế giao diện để đưa sản phẩm vào tòa soạn.\nChốt MVP và luồng biên tập với các bên liên quan, sau đó thí điểm tại 2 tòa soạn của NetSpace để hoàn thiện sản phẩm.",
      "a": "Phóng viên: Soạn bài và gửi biên tập.\nBiên tập viên: Góp ý, chỉnh bài và kiểm tra nội dung bằng AI.\nThư ký tòa soạn: Duyệt bài trước khi xuất bản.\nĐội ngũ nội dung doanh nghiệp: Sản xuất và phân phối nội dung đa kênh.",
      "problem": "Tòa soạn cần số hóa quy trình mà vẫn giữ cách viết, duyệt và xuất bản quen thuộc.\nMỗi bài viết còn phải được chuyển sang nhiều định dạng cho web, mobile và mạng xã hội.",
      "f": [
        "Tổ chức quy trình biên tập theo vai trò và từng bước duyệt.",
        "Quản lý nhuận bút và theo dõi KPI xuất bản trong cùng hệ thống.",
        "Dùng AI để hỗ trợ viết, soát chính tả và tối ưu SEO/GEO.",
        "Theo dõi rủi ro sao chép để bảo vệ bản quyền nội dung."
      ],
      "roadmap": [
        ["Triển khai nhanh", "Mục tiêu đưa tòa soạn vào hệ thống trong dưới 24 giờ.\nTự động chuyển dữ liệu và hướng tới chuyển đổi không gián đoạn."],
        ["Năng suất biên tập", "Mục tiêu tăng 50% năng suất nhờ tự động hóa các bước lặp lại trong quy trình biên tập."],
        ["Độ ổn định và bảo mật", "Mục tiêu uptime 99,99% và đáp ứng 50 triệu yêu cầu mỗi ngày.\nƯu tiên bảo mật dữ liệu và kiểm soát quyền truy cập."]
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    },
    "en": {
      "highlights": [
        ["2", "NetSpace newsrooms in the pilot"],
        ["<24 h", "Target onboarding time per newsroom"],
        ["+50%", "Target editorial productivity gain"]
      ],
      "d": "NetCMS gives newsrooms and content teams one platform to draft, review and publish stories.\nUse AI to turn one source article into an eMagazine, video or podcast.\nPublish across channels and optimise content for discovery through AI search.",
      "s": [],
      "r": "Worked as business analyst, UI/UX designer and product owner on an engineering team of four to five people.\nWrote requirements, built wireframes and designed the interface before rolling it out to newsrooms.\nAgreed the MVP and editorial workflow with stakeholders, then piloted it in two NetSpace newsrooms to refine the product.",
      "a": "Reporters: Draft stories and submit them for review.\nEditors: Review copy and use AI to check articles.\nManaging editors: Approve articles before publication.\nBusiness content teams: Produce and distribute content across channels.",
      "problem": "Newsrooms needed to digitise their work while keeping familiar writing, approval and publishing workflows.\nEach article also needed to be adapted for web, mobile and social media.",
      "f": [
        "Organise editorial work by role and approval stage.",
        "Manage contributor fees and track publishing KPIs in one place.",
        "Use AI to draft copy, check spelling and optimise for SEO and GEO.",
        "Monitor potential copying to protect content rights."
      ],
      "roadmap": [
        ["Fast rollout", "Target newsroom onboarding in under 24 hours.\nAutomate data migration and aim for a cutover with no downtime."],
        ["Editorial productivity", "Target a 50% increase in editorial productivity by automating repetitive tasks."],
        ["Reliability and security", "Target 99.99% uptime and capacity for 50 million requests per day.\nPrioritise data security and access control."]
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    }
  },
  "NS-01": {
    "vi": {
      "highlights": [
        ["50%", "Tiết kiệm thời gian và chi phí thiết kế tại Góc Nhìn Mới, theo hồ sơ"],
        ["2", "Tòa soạn trong hồ sơ triển khai"],
        ["1", "Bài nguồn cho mỗi ấn phẩm"]
      ],
      "d": "NetStory là công cụ chuyển đổi một bài báo thành E-magazine, long-form chuyên nghiệp. Toàn bộ khâu dàn trang và thiết kế ấn phẩm được AI hỗ trợ xử lý.",
      "s": [],
      "r": "PM: định hình luồng tạo e-magazine bằng AI, thiết kế bằng Vibe Design.",
      "a": "Tòa soạn: Chuyển bài báo thành eMagazine và bài long-form.\nĐội ngũ nội dung doanh nghiệp: Dành ít thời gian hơn cho việc dàn trang ấn phẩm số.",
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
      "highlights": [
        ["50%", "Design time and cost saved at Góc Nhìn Mới, as reported"],
        ["2", "Newsrooms profiled"],
        ["1", "Source article per publication"]
      ],
      "d": "Turns an article into a professional e-magazine or long-form story, with AI-assisted layout and publication design.",
      "s": [],
      "r": "PM: shaped the AI e-magazine flow, designed with Vibe Design.",
      "a": "Newsrooms: Turn articles into eMagazines and long-form stories.\nBusiness content teams: Spend less time laying out digital publications.",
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
      "highlights": [
        ["3", "Giai đoạn trước, trong và sau sự kiện"],
        ["5–10", "Kịch bản chăm sóc khách cài sẵn"],
        ["3", "Kênh tự động gồm Email, Zalo OA và SMS"]
      ],
      "d": "Tự động hóa quy trình truyền thông sự kiện cho doanh nghiệp.\nQuản lý và đồng hành cùng người tham dự trước, trong và sau sự kiện.",
      "s": [],
      "r": "PM: định hình luồng cho ban tổ chức và ưu tiên NetEvent cùng NetFoto trong năm 2026 để đội Media và Truyền thông có giải pháp chào bán.",
      "a": "Ban tổ chức: Quản lý hội nghị, hội thảo và sự kiện doanh nghiệp.\nĐội vận hành sự kiện: Truyền thông, bán vé và chăm sóc khách tham dự.",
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
      "highlights": [
        ["3", "Stages before, during and after an event"],
        ["5–10", "Built-in attendee care workflows"],
        ["3", "Automated channels: email, Zalo OA and SMS"]
      ],
      "d": "Tools for automating event communications and attendee management across the entire event lifecycle.",
      "s": [],
      "r": "PM: shaped the organiser flow and prioritised NetEvent alongside NetFoto in 2026 so the media and communications teams could offer event solutions to clients.",
      "a": "Event organisers: Manage conferences, workshops and corporate events.\nEvent operations teams: Handle communications, ticketing and attendee care.",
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
      "highlights": [
        ["3", "Mục nội dung gồm Spotlight, Nghe & Xem và eMagazine"],
        ["1", "CMS dùng để xuất bản"]
      ],
      "a": "Độc giả Góc Nhìn Mới: Đọc bài chuyên sâu, xem eMagazine, nghe và xem nội dung đa phương tiện.",
      "d": "Mạng xã hội nội dung chiều sâu của Báo Góc Nhìn Mới: Spotlight, Nghe & Xem, eMagazine; nội dung được xuất bản từ NetCMS.",
      "s": [],
      "r": ""
    },
    "en": {
      "highlights": [
        ["3", "Content sections: Spotlight, Listen & Watch and eMagazine"],
        ["1", "CMS for publishing"]
      ],
      "a": "Góc Nhìn Mới readers: Explore in-depth stories, eMagazines, audio and video.",
      "d": "An in-depth content social network for Goc Nhin Moi: Spotlight, Listen & Watch and eMagazine, published from NetCMS.",
      "s": [],
      "r": ""
    }
  },
  "pc-guglu": {
    "vi": {
      "highlights": [
        [
          "3",
          "Ways to browse: list, split view and map"
        ],
        [
          "3",
          "Areas in one app: Buy, Rent and Services"
        ]
      ],
      "d": "Guglu Homes is a Canadian real estate marketplace that puts buying, renting and home services in one place.\nBuyers and renters search as a list, in split view or on the map, open a detailed listing page and ask the Guglu AI assistant in plain language.\nA Services area connects owners and tenants with photographers, chefs and other home professionals.\nTraffic figures below are Similarweb estimates for guglu.ca, November 2026.",
      "s": [
        [
          "2.9K",
          "Monthly visits to guglu.ca (Similarweb est., Nov 2026)"
        ],
        [
          "#2,124",
          "Rank in Canada's Real Estate category"
        ],
        [
          "100%",
          "Of visits come from Canada"
        ],
        [
          "31.94%",
          "Bounce rate"
        ],
        [
          "1.93",
          "Pages per visit"
        ],
        [
          "39.6%",
          "Of visits from organic search"
        ]
      ],
      "r": "",
      "a": "Buyers: Search homes for sale across Canada as a list, in split view or on the map, and narrow results with filters and the AI assistant.\nRenters: Browse monthly rentals in a dedicated Rent view.\nSellers: Find listing photography, drone photos, twilight shoots and floor plans to prepare a home for sale.\nRealtors and agents: Feature listings and receive enquiries through the contact form on each listing page.\nMortgage brokers and lawyers: Appear as contacts on each listing page for buyers who need financing or legal help.\nService providers: Photographers, chefs and other home service pros are listed by city with starting prices.",
      "problem": "Home search in Canada is spread across listing sites, map tools, agent contacts and separate service providers.\nBuyers and renters repeat the same filters on each site, and have to jump between tools to compare homes, see them on a map and find help with photos, legal or mortgage questions.\nGuglu Homes brings these steps into one consistent experience on desktop and mobile.",
      "motion": {
        "title": "Voice Motion",
        "text": "When someone talks to the Guglu AI assistant, the background reacts to how loud they speak. Five prototype looks were explored on the same Talk screen.\nSwipe through the five options, or open the live prototype to try them with a sample voice or your own microphone.",
        "items": [
          {
            "image": "/assets/optimized/feat/guglu-vm-1-breathing-glow.webp",
            "name": "1 · Breathing glow",
            "text": "The screen's soft colours swell and brighten as the voice gets louder."
          },
          {
            "image": "/assets/optimized/feat/guglu-vm-2-sound-waves.webp",
            "name": "2 · Sound waves",
            "text": "Three blurred waves rise and roll faster with each word."
          },
          {
            "image": "/assets/optimized/feat/guglu-vm-3-ripples.webp",
            "name": "3 · Ripples from the bar",
            "text": "Soft rings spread from the message box on every loud syllable."
          },
          {
            "image": "/assets/optimized/feat/guglu-vm-4-rising-horizon.webp",
            "name": "4 · Rising horizon",
            "text": "A band of light climbs from the bottom with the volume, with a bright crest."
          },
          {
            "image": "/assets/optimized/feat/guglu-vm-5-edge-glow.webp",
            "name": "5 · Edge glow",
            "text": "Light runs round the screen edge and thickens as you speak."
          }
        ],
        "url": "https://guglu-ai-options.vercel.app/voice-motion",
        "cta": "Try Voice Motion"
      },
      "cases": [
        {
          "name": "Buying a home",
          "text": "Start from featured homes or search by city, narrow with filters, compare in split view, then open the listing for details, rooms and agent contacts."
        },
        {
          "name": "Renting a home",
          "text": "Switch to the Rent view to browse monthly rentals with the same filters, map and listing details."
        },
        {
          "name": "Asking the AI assistant",
          "text": "Describe the home you want in plain language and let Guglu AI help narrow the results instead of setting every filter by hand."
        },
        {
          "name": "Preparing a home for sale",
          "text": "Open Services to book photography, drone shots, twilight shoots and floor plans from providers listed by city."
        }
      ]
    },
    "en": {
      "highlights": [
        [
          "3",
          "Ways to browse: list, split view and map"
        ],
        [
          "3",
          "Areas in one app: Buy, Rent and Services"
        ]
      ],
      "d": "Guglu Homes is a Canadian real estate marketplace that puts buying, renting and home services in one place.\nBuyers and renters search as a list, in split view or on the map, open a detailed listing page and ask the Guglu AI assistant in plain language.\nA Services area connects owners and tenants with photographers, chefs and other home professionals.\nTraffic figures below are Similarweb estimates for guglu.ca, November 2026.",
      "s": [
        [
          "2.9K",
          "Monthly visits to guglu.ca (Similarweb est., Nov 2026)"
        ],
        [
          "#2,124",
          "Rank in Canada's Real Estate category"
        ],
        [
          "100%",
          "Of visits come from Canada"
        ],
        [
          "31.94%",
          "Bounce rate"
        ],
        [
          "1.93",
          "Pages per visit"
        ],
        [
          "39.6%",
          "Of visits from organic search"
        ]
      ],
      "r": "",
      "a": "Buyers: Search homes for sale across Canada as a list, in split view or on the map, and narrow results with filters and the AI assistant.\nRenters: Browse monthly rentals in a dedicated Rent view.\nSellers: Find listing photography, drone photos, twilight shoots and floor plans to prepare a home for sale.\nRealtors and agents: Feature listings and receive enquiries through the contact form on each listing page.\nMortgage brokers and lawyers: Appear as contacts on each listing page for buyers who need financing or legal help.\nService providers: Photographers, chefs and other home service pros are listed by city with starting prices.",
      "problem": "Home search in Canada is spread across listing sites, map tools, agent contacts and separate service providers.\nBuyers and renters repeat the same filters on each site, and have to jump between tools to compare homes, see them on a map and find help with photos, legal or mortgage questions.\nGuglu Homes brings these steps into one consistent experience on desktop and mobile.",
      "motion": {
        "title": "Voice Motion",
        "text": "When someone talks to the Guglu AI assistant, the background reacts to how loud they speak. Five prototype looks were explored on the same Talk screen.\nSwipe through the five options, or open the live prototype to try them with a sample voice or your own microphone.",
        "items": [
          {
            "image": "/assets/optimized/feat/guglu-vm-1-breathing-glow.webp",
            "name": "1 · Breathing glow",
            "text": "The screen's soft colours swell and brighten as the voice gets louder."
          },
          {
            "image": "/assets/optimized/feat/guglu-vm-2-sound-waves.webp",
            "name": "2 · Sound waves",
            "text": "Three blurred waves rise and roll faster with each word."
          },
          {
            "image": "/assets/optimized/feat/guglu-vm-3-ripples.webp",
            "name": "3 · Ripples from the bar",
            "text": "Soft rings spread from the message box on every loud syllable."
          },
          {
            "image": "/assets/optimized/feat/guglu-vm-4-rising-horizon.webp",
            "name": "4 · Rising horizon",
            "text": "A band of light climbs from the bottom with the volume, with a bright crest."
          },
          {
            "image": "/assets/optimized/feat/guglu-vm-5-edge-glow.webp",
            "name": "5 · Edge glow",
            "text": "Light runs round the screen edge and thickens as you speak."
          }
        ],
        "url": "https://guglu-ai-options.vercel.app/voice-motion",
        "cta": "Try Voice Motion"
      },
      "cases": [
        {
          "name": "Buying a home",
          "text": "Start from featured homes or search by city, narrow with filters, compare in split view, then open the listing for details, rooms and agent contacts."
        },
        {
          "name": "Renting a home",
          "text": "Switch to the Rent view to browse monthly rentals with the same filters, map and listing details."
        },
        {
          "name": "Asking the AI assistant",
          "text": "Describe the home you want in plain language and let Guglu AI help narrow the results instead of setting every filter by hand."
        },
        {
          "name": "Preparing a home for sale",
          "text": "Open Services to book photography, drone shots, twilight shoots and floor plans from providers listed by city."
        }
      ]
    }
  },
  "NS-05": {
    "vi": {
      "d": "Chuyển một bài nguồn thành bài đăng mạng xã hội, video ngắn hoặc podcast ngay trong cùng một quy trình.\nAI hỗ trợ viết kịch bản, lồng tiếng và dựng bản đầu.\nBiên tập viên duyệt nội dung, chỉnh sửa và quyết định bản đăng.",
      "s": [
        ["10–20 phút", "Mỗi video hoặc podcast, kể cả chỉnh sửa (trước đây 30–60 phút)"],
        ["10+", "Tòa soạn được hỗ trợ"],
        ["30+", "Doanh nghiệp được hỗ trợ"],
        ["6–12", "Video/podcast mỗi ngày, công suất ước tính với 2 giờ sản xuất/người"]
      ],
      "r": "Phụ trách PM từ POC đến khi sản phẩm chạy thực tế tại NetSpace.\nReview UI/UX trong các vòng thử nghiệm để đội phát triển chủ động dựng và chỉnh nhanh bằng vibe coding.\nPhối hợp tích hợp NetSocial với CMS của các đơn vị sử dụng.",
      "a": "Biên tập viên tòa soạn: Chuyển bài báo thành video, podcast hoặc bài đăng mạng xã hội.\nĐội media và MCN: Sản xuất và biên tập nội dung cho nhiều kênh.\nĐội marketing doanh nghiệp: Duy trì lịch đăng nội dung đa định dạng.",
      "problem": "Lượt truy cập dịch chuyển từ báo điện tử sang Facebook, TikTok, YouTube và Instagram.\nBiên tập viên cần chuyển một bài nguồn sang nhiều định dạng để duy trì nhịp đăng trên từng kênh.",
      "f": [
        "Nhập nội dung nguồn: Dán link bài báo, nhập văn bản hoặc chọn bài đã đồng bộ từ CMS tòa soạn.",
        "Thiết lập đầu ra: Chọn bài đăng, video hoặc podcast và điều chỉnh giọng đọc, tỷ lệ khung hình, phong cách theo định dạng.",
        "Duyệt kịch bản: Kiểm tra cấu trúc, chỉnh lời dẫn và duyệt bản kịch bản trước khi hệ thống dựng nội dung.",
        "Dựng và tinh chỉnh: Xem bản dựng video hoặc nghe bản podcast, rồi sửa nội dung, hình ảnh hoặc giọng đọc theo nhu cầu.",
        "Đăng hoặc tải về: Tải bản hoàn chỉnh hoặc đăng tự động qua các kênh mạng xã hội đã kết nối."
      ],
      "cases": [
        { "name": "NetSpace", "text": "Đội nội bộ đang dùng để sản xuất nội dung bán tự động cho media, marketing, MCN và các kênh mạng xã hội." },
        { "name": "Góc Nhìn Mới và VietPress", "text": "Hỗ trợ tòa soạn chuyển bài báo thành nội dung cho các kênh mạng xã hội." },
        { "name": "Thiên Khôi Group, Thiên Khôi CDC và Thiên Khôi Travel", "text": "Hỗ trợ đội truyền thông doanh nghiệp sản xuất nội dung đa định dạng." }
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    },
    "en": {
      "d": "Turn one source story into a social post, a short video or a podcast in one workflow.\nAI helps draft the script, generate narration and assemble a first cut.\nEditors review and refine the content and decide what goes live.",
      "s": [
        ["10–20 min", "Per video or podcast, including edits (previously 30–60 min)"],
        ["10+", "Newsrooms supported"],
        ["30+", "Businesses supported"],
        ["6–12", "Videos or podcasts per day, estimated at 2 production hours per editor"]
      ],
      "r": "Led NetSocial as PM from proof of concept to live internal use at NetSpace.\nReviewed UI and UX in each iteration so developers could prototype and refine the product quickly with vibe coding.\nHelped integrate NetSocial with partner CMS platforms.",
      "a": "Newsroom editors: Adapt articles into videos, podcasts or social posts.\nMedia teams and MCNs: Produce and edit content for multiple channels.\nBusiness marketing teams: Keep a regular schedule across content formats.",
      "problem": "Audience traffic shifted from news sites to Facebook, TikTok, YouTube and Instagram.\nEditors needed to turn each source story into multiple formats to keep up with each channel’s publishing schedule.",
      "f": [
        "Bring in source content: Paste an article link or text, or select an article synced from the newsroom CMS.",
        "Set the output: Choose a post, video or podcast, then set options such as voice, aspect ratio and style as applicable.",
        "Review the script: Check the structure, revise the copy and approve the script before production.",
        "Render and refine: Review the video or podcast and adjust the copy, visuals or narration as needed.",
        "Publish or download: Download the finished content or publish it automatically to connected social channels."
      ],
      "cases": [
        { "name": "NetSpace", "text": "Internal teams use it to produce content for media, marketing, MCNs and social channels with partial automation." },
        { "name": "Góc Nhìn Mới and VietPress", "text": "Helps newsrooms adapt stories for social channels." },
        { "name": "Thiên Khôi Group, Thiên Khôi CDC and Thiên Khôi Travel", "text": "Helps corporate communications teams produce content in multiple formats." }
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    }
  },
  "NS-06": {
    "vi": {
      "highlights": [
        ["0–100", "Thang điểm An toàn video"],
        ["3", "Nền tảng quét kênh"],
        ["6", "Nhóm tiêu chí nghiệm thu"]
      ],
      "d": "KOLSafety dùng AI để kiểm duyệt video tiếng Việt trước khi xuất bản theo Bộ Quy tắc ứng xử trên môi trường số (QĐ 423/QĐ-BVHTTDL). Phân hệ Brand Safety giúp nhãn hàng và agency nghiệm thu video KOL/KOC theo tiêu chí từng chiến dịch.",
      "s": [],
      "r": "PM: xây quy trình quét → cảnh báo → xử lý, bộ quy tắc và ngưỡng vi phạm, admin portal.",
      "a": "KOL và KOC: Rà soát video trước khi đăng.\nMCN: Kiểm duyệt video của nhiều nhà sáng tạo.\nAgency và nhãn hàng: Nghiệm thu video theo tiêu chí chiến dịch.",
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
      "highlights": [
        ["0–100", "Video safety score range"],
        ["3", "Platforms supported for channel scans"],
        ["6", "Campaign review criteria groups"]
      ],
      "d": "KOLSafety uses AI to review Vietnamese videos before publishing against the online code of conduct in Decision 423/QD-BVHTTDL. Its Brand Safety module helps brands and agencies review KOL/KOC videos against campaign criteria.",
      "s": [],
      "r": "PM: built the scan → alert → action flow, rule sets and thresholds, and the admin portal.",
      "a": "Creators: Review videos before publishing.\nMCNs: Review videos across their creator network.\nAgencies and brands: Check videos against campaign requirements.",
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
      "highlights": [
        ["5", "Giai đoạn giao dịch trong prototype"],
        ["3", "Vai trò vận hành chính"],
        ["4", "Kết nối dữ liệu đề xuất"]
      ],
      "a": "Chuyên viên nguồn hàng: Nhận ký gửi và đăng tin bất động sản.\nChuyên viên dẫn khách: Xếp lịch xem nhà.\nQuản trị viên: Duyệt tin và theo dõi giao dịch.",
      "d": "Sàn giao dịch bất động sản trực tuyến.\nChuyên viên nguồn hàng nhận ký gửi, khảo sát và đăng tin.\nChuyên viên dẫn khách xếp lịch xem nhà, báo cáo và lập phiếu YCCCDV.\nAdmin duyệt tin, theo dõi giao dịch, dòng tiền và chi trả hoa hồng.",
      "s": [],
      "r": "PM: định hình luồng giao dịch và phân quyền. Giữ sàn ở phạm vi beta với Thiên Khôi, tạm hoãn tính năng mới. Đội BA Thiên Khôi phụ trách vận hành, đội kỹ thuật bảo trì.",
      "f": [
        "Luồng trên prototype: 5 giai đoạn từ đăng tin đến bàn giao, với 3 vai trò chính gồm quản trị, nguồn hàng và dẫn khách.",
        "Phạm vi prototype: đề xuất liên thông VNeID, dữ liệu đất đai, thuế và ngân hàng."
      ]
    },
    "en": {
      "highlights": [
        ["5", "Transaction stages in the prototype"],
        ["3", "Core operating roles"],
        ["4", "Proposed data integrations"]
      ],
      "a": "Listing agents: Take consignments and publish property listings.\nShowing agents: Schedule property viewings.\nAdministrators: Approve listings and track transactions.",
      "d": "An online real estate marketplace.\nListing agents take consignments, survey properties and publish listings.\nShowing agents schedule viewings and file reports and service requests.\nThe central admin approves listings and tracks deals, cash flow and commission payouts.",
      "s": [],
      "r": "PM: shaped the transaction flow and permissions. Kept the marketplace at beta scope with Thiên Khôi and deferred new features. Thiên Khôi’s business analysis team owns operations, and engineering handles maintenance.",
      "f": [
        "Prototype workflow: five phases from listing to handover and three main roles: admin, listing agent and showing agent.",
        "Prototype scope: proposed integrations with VNeID, the land registry, tax systems and banking."
      ]
    }
  },
  "NS-08": {
    "vi": {
      "highlights": [
        ["7 ngày", "Khoảng thời gian trên biểu đồ lượt xem"],
        ["30×", "Mức tăng lượt xem tối đa công bố cho gói nổi bật"]
      ],
      "d": "Nhadat247 là kênh tìm kiếm và cung cấp thông tin bất động sản xác thực trên toàn quốc, kết nối người bán, cho thuê nhà với người mua, thuê nhà.",
      "s": [["3.000+", "Tài khoản mới trong 30 ngày"]],
      "r": "",
      "a": "Người mua và người thuê: Tìm tin bất động sản đã xác thực.\nChủ nhà: Đăng tin bán hoặc cho thuê.\nMôi giới: Đăng và quản lý tin bất động sản.",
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
      "highlights": [
        ["7 days", "Views chart window"],
        ["30×", "Advertised maximum view lift with featured placement"]
      ],
      "d": "A nationwide channel for verified real estate information, connecting sellers and landlords with buyers and tenants.",
      "s": [["3,000+", "New accounts in 30 days"]],
      "r": "",
      "a": "Buyers and tenants: Find verified property listings.\nOwners: List properties for sale or rent.\nBrokers: Publish and manage property listings.",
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
      "highlights": [
        ["2", "Phần phụ trách gồm Storefront và Page Builder"]
      ],
      "a": "Chủ shop và nhà bán lẻ: Tự tạo và cập nhật website bán hàng bằng KiotViet.",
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
      "highlights": [
        ["2", "Areas led: Storefront and Page Builder"]
      ],
      "a": "Shop owners and retailers: Build and update an online store with KiotViet.",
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
      "highlights": [
        ["2", "Hệ thống mua trong ứng dụng: Apple và Google"]
      ],
      "a": "Độc giả truyện tranh và tiểu thuyết: Đọc truyện trên điện thoại.",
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
      "highlights": [
        ["2", "In-app purchase systems: Apple and Google"]
      ],
      "a": "Comic and novel readers: Read stories on mobile.",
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
      "a": "Ban tổ chức: Chia sẻ kho ảnh sau sự kiện.\nNhiếp ảnh gia: Tải và quản lý ảnh theo album.\nNgười tham dự: Dùng selfie để tìm và tải ảnh của mình.",
      "f": [
        "Tạo album sự kiện nhanh: Điền tên, ngày, địa điểm và ảnh bìa; mỗi sự kiện có một đường dẫn riêng để chia sẻ cho khách.",
        "Tải ảnh lên đám mây & theo dõi xử lý: Ban tổ chức hoặc nhiếp ảnh gia tải ảnh theo lô; hệ thống xử lý và nhận diện khuôn mặt, hiển thị tiến độ (ví dụ 226/226 ảnh, 100%).",
        "Tìm ảnh bằng selfie: Người tham dự chọn một ảnh selfie, AI nhận diện khuôn mặt và trả về mọi ảnh có mặt họ; selfie chỉ dùng để tìm ảnh, không được lưu.",
        "Ảnh nổi bật trên trang sự kiện: Ban tổ chức chọn tối đa 12 ảnh nổi bật cho sự kiện; các ảnh còn lại chỉ hiện khi khách tìm bằng selfie.",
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
      "a": "Event organisers: Share photos with attendees.\nPhotographers: Upload and manage photos by album.\nAttendees: Use a selfie to find and download their own photos.",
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
      "r": "Làm PM, cùng 2 PO lập kế hoạch theo tuần và theo sprint.\nHỗ trợ các PO tìm phương án và phối hợp giữa các nhóm để gỡ vướng.\nGiữ tiến độ đã cam kết với ban lãnh đạo.",
      "a": "Môi giới Thiên Khôi: Tra cứu và khai thác nguồn hàng bất động sản.\nTrụ sở và chi nhánh: Điều phối nguồn hàng trong hệ thống 21 trụ sở và chi nhánh toàn quốc.\nĐại lý kinh doanh: Tra cứu nguồn hàng đất nền trong mạng lưới 448 đại lý.",
      "problem": "Backlog có lúc vượt 400 hạng mục từ các bên liên quan và môi giới.\nPM và PO liên tục phân loại, đánh giá và thống nhất thứ tự triển khai.\nMục tiêu là phân bổ nguồn lực hợp lý và giảm nguy cơ phát sinh lỗi, yêu cầu thay đổi.",
      "f": [
        "Nhập và duyệt nguồn hàng: Luồng phức tạp nhất, áp dụng cho đất nền, dự án thứ cấp và BĐS cho thuê.\n36 trường dữ liệu qua khoảng 8 bước.\nKiểm tra hồ sơ và đánh dấu “Chuẩn” hoặc “Chưa chuẩn”.\nChỉ hồ sơ đã duyệt mới lên danh sách nguồn hàng.\nLiên tục so sánh và tinh chỉnh các phương án UI/UX.",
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
      "r": "As PM, planned weekly delivery and sprints with two POs.\nHelped the POs evaluate options and coordinated across teams to resolve blockers.\nKept delivery on track against commitments to leadership.",
      "a": "Thien Khoi brokers: Find and work with property listings.\nOffices and branches: Coordinate listings across 21 locations nationwide.\nSales agencies: Find land listings across a network of 448 agencies.",
      "problem": "The backlog sometimes exceeded 400 requests from stakeholders and brokers.\nThe PM and POs continually triaged requests, assessed trade-offs and agreed on delivery priorities.\nThe aim was to allocate resources effectively and limit defects and late change requests.",
      "f": [
        "Property intake and approval: The most complex workflow covers land plots, secondary-market properties and rentals.\n36 fields across about eight steps.\nCheck whether each submission meets data standards.\nOnly approved submissions appear in the inventory.\nCompare and refine multiple UI/UX options for the workflow.",
        "Connectivity and automatic posting: Use AI to find property information and distribute listings across property advertising platforms.",
        "Intelligent classification: Organise data using 30 criteria to find properties matching client needs."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    }
  },
  "NS-16": {
    "vi": {
      "highlights": [
        ["4", "Nghiệp vụ nhân sự gồm đào tạo, cơ cấu, điều chuyển và phân quyền"],
        ["2", "Nhóm nghiệp vụ được hỗ trợ: tư vấn và môi giới"],
        ["1", "Hệ thống nhân sự tập trung"]
      ],
      "d": "Quản lý nhân sự Thiên Khôi Group trên một hệ thống.\nHỗ trợ quản lý năng lực của đội ngũ tư vấn và môi giới.",
      "s": [],
      "r": "",
      "a": "Đội ngũ nhân sự Thiên Khôi: Quản lý đào tạo, điều chuyển và phân quyền.\nTư vấn viên và môi giới: Tham gia đào tạo và phát triển năng lực.",
      "f": [
        "Tối ưu năng lực đội ngũ: Hệ thống tinh năng giúp tối ưu hóa năng lực, hỗ trợ các nhà Tư vấn, nhà Môi giới.",
        "Quản lý nhân sự chủ động: Chủ động quản lý đào tạo, cơ cấu, điều chuyển và phân quyền nhân sự.",
        "Phát triển nguồn lực: Hỗ trợ, theo dõi, điều phối phát triển nguồn lực tập trung và hiệu quả."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    },
    "en": {
      "highlights": [
        ["4", "HR functions: training, organisation, transfers and permissions"],
        ["2", "Professional groups supported: consultants and brokers"],
        ["1", "Central HR platform"]
      ],
      "d": "A streamlined HR system for managing personnel and supporting Thien Khoi Group’s consultants and brokers.",
      "s": [],
      "r": "",
      "a": "Thien Khoi HR teams: Manage training, transfers and permissions.\nConsultants and brokers: Take part in training and professional development.",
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
      "highlights": [
        ["2", "Cách liên lạc: nhắn tin và gọi điện"],
        ["3", "Cấp trao đổi: cá nhân, nhóm và phòng ban"],
        ["1", "Không gian trao đổi nội bộ"]
      ],
      "d": "Trong môi trường làm việc quy mô lớn, tốc độ kết nối và trao đổi thông tin ảnh hưởng trực tiếp đến hiệu quả vận hành. Thiên Khôi ID giúp đội ngũ trao đổi công việc nhanh chóng, thuận tiện và an toàn trên cùng một nền tảng.",
      "s": [],
      "r": "",
      "a": "Phòng ban và đội kinh doanh: Nhắn tin, gọi điện và phối hợp nội bộ.\nTư vấn viên và môi giới: Trao đổi về nguồn hàng, khách hàng và nghiệp vụ.",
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
      "highlights": [
        ["2", "Ways to communicate: messaging and calls"],
        ["3", "Communication levels: individual, team and department"],
        ["1", "Internal communications platform"]
      ],
      "d": "A shared platform for fast, convenient and secure communication across large teams.",
      "s": [],
      "r": "",
      "a": "Departments and sales teams: Message, call and coordinate internally.\nConsultants and brokers: Discuss listings, customers and procedures.",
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
      "d": "Một trợ lý AI, có mặt ngay trong công cụ các đội đang dùng.\nNetAgent đưa tri thức nội bộ vào Lark, thông tin BĐS vào app Thiên Khôi Proptech và trợ lý AI vào các giải pháp dành cho đối tác.",
      "s": [
        ["1", "Nền tảng cộng tác nội bộ tích hợp"],
        ["1", "Ứng dụng BĐS tích hợp"],
        ["4", "Đối tác tiêu biểu đã tích hợp"]
      ],
      "r": "Phụ trách PM, quản lý tiến độ của đội phát triển.\nĐiều phối giai đoạn tích hợp và phối hợp với các bên đối tác.",
      "a": "Nhân sự NetSpace: Tra cứu tài liệu, quy định và quy trình trên Lark.\nTư vấn viên và môi giới Thiên Khôi: Tìm nguồn hàng, thông tin và pháp lý bất động sản.\nNgười dùng giải pháp đối tác: Hỏi đáp ngay trên sản phẩm đã tích hợp trợ lý AI.",
      "f": [
        "Lark nội bộ NetSpace: Tra quy định, quy trình, tài liệu và nội dung về văn hóa công ty ngay trên Lark.\nHỏi đáp nghiệp vụ và hỗ trợ soạn nội dung trong công việc hằng ngày.",
        "App Thiên Khôi Proptech: Hỗ trợ môi giới tìm thông tin, nguồn hàng và nguồn lực.\nTra cứu thông tin pháp lý bất động sản ngay trong app.",
        "Giải pháp cho đối tác: Tích hợp trợ lý AI vào các giải pháp triển khai cho đối tác của Thiên Khôi Group.\nCác triển khai tiêu biểu gồm Thiên Khôi Travel, Thiên Khôi CDC, Atera Central và Starworld.",
        "Nguồn dữ liệu có kiểm soát: Kết hợp mô hình ngôn ngữ lớn với nguồn dữ liệu được chọn lọc và quản lý.",
        "Vận hành thực tế: NetAgent đang chạy ổn định trên Lark, Thiên Khôi Proptech và các giải pháp đối tác kể trên."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    },
    "en": {
      "d": "An AI assistant built into the tools teams already use.\nNetAgent brings internal knowledge to Lark, property information to the Thien Khoi Proptech app, and AI assistance to partner solutions.",
      "s": [
        ["1", "Internal collaboration platform integrated"],
        ["1", "Real estate app integrated"],
        ["4", "Named partners with integrations"]
      ],
      "r": "As PM, I managed the development team’s delivery timeline.\nI coordinated the integration phase with partner teams.",
      "a": "NetSpace staff: Look up documents, policies and procedures in Lark.\nThien Khoi consultants and brokers: Find listings, property information and legal guidance.\nPartner users: Ask questions inside the product with the integrated AI assistant.",
      "f": [
        "NetSpace’s internal Lark workspace: Find policies, procedures, company culture resources and internal documents in Lark.\nGet answers to work questions and help drafting content.",
        "Thien Khoi Proptech app: Help brokers find information, property listings and resources.\nLook up real estate legal information directly in the app.",
        "Partner solutions: Integrate the AI assistant into solutions deployed for Thien Khoi Group’s partners.\nNamed deployments include Thien Khoi Travel, Thien Khoi CDC, Atera Central and Starworld.",
        "Controlled data sources: Combine a large language model with selected, managed sources.",
        "Live operations: NetAgent is running reliably across Lark, Thien Khoi Proptech and these partner solutions."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html"
    }
  },
  "NS-18": {
    "vi": {
      "highlights": [
        ["3", "Bước tổ chức thi: giao đề, chấm điểm và trả kết quả"],
        ["4", "Chỉ số theo dõi học tập"],
        ["2", "Nhóm tham gia: đào tạo và học viên"]
      ],
      "d": "Thiên Khôi Elearning là nền tảng đào tạo trực tuyến kết nối giảng viên với học viên, giúp học tập, ôn luyện thi mọi lúc, mọi nơi.",
      "s": [],
      "r": "",
      "a": "Giảng viên và đội đào tạo: Giao khóa học, tổ chức thi và theo dõi kết quả.\nHọc viên môi giới: Học nghiệp vụ và ôn thi chứng chỉ hành nghề.",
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
      "highlights": [
        ["3", "Exam steps: assign, grade and release results"],
        ["4", "Learning progress measures"],
        ["2", "User groups: instructors and learners"]
      ],
      "d": "An online learning platform connecting instructors and learners for study, revision and examinations at any time and location.",
      "s": [],
      "r": "",
      "a": "Instructors and training teams: Assign courses, run exams and track results.\nBrokerage learners: Study property brokerage and prepare for certification.",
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
      "highlights": [
        ["3", "Nhóm người dùng: người mua, chủ nhà và môi giới"],
        ["2", "Thông tin được làm rõ: giá và pháp lý"],
        ["2", "Đầu mối liên hệ: chủ nhà và môi giới"]
      ],
      "d": "Bannha888 là nền tảng mua bán bất động sản với tin đăng được kiểm duyệt, kết nối người bán với người mua có nhu cầu thật, minh bạch về giá và pháp lý.",
      "s": [],
      "r": "",
      "a": "Người mua: Tìm bất động sản có giá và thông tin pháp lý rõ ràng.\nChủ nhà: Đăng tin bán và kết nối với người mua.\nMôi giới đã xác thực: Quản lý tin đăng và thông tin khách hàng.",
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
      "highlights": [
        ["3", "User groups: buyers, owners and brokers"],
        ["2", "Listing details made clear: price and legal status"],
        ["2", "Direct contact types: owners and brokers"]
      ],
      "d": "A property marketplace with moderated listings that connects sellers with genuine buyers and provides transparent pricing and legal information.",
      "s": [],
      "r": "",
      "a": "Buyers: Find properties with clear pricing and legal information.\nOwners: List properties for sale and connect with buyers.\nVerified brokers: Manage listings and customer information.",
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
      "highlights": [
        ["3", "Thao tác: làm trống, bố trí lại và đổi phong cách"],
        ["2", "Nhóm sử dụng: môi giới và khách hàng"],
        ["1", "Buổi tư vấn để thử các phương án"]
      ],
      "d": "NetRoom là công cụ trực tuyến giúp đội ngũ môi giới lên ý tưởng không gian ngay lúc tư vấn, giúp buổi tư vấn sinh động và tăng sức thuyết phục với khách hàng.",
      "s": [],
      "r": "",
      "a": "Môi giới: Minh họa phương án nội thất trong buổi tư vấn.\nKhách hàng: Hình dung cách bố trí và phong cách của căn hộ.",
      "f": [
        "Xóa chi tiết trong không gian: Làm trống căn phòng để khách dễ hình dung.",
        "Thay đổi bố trí nội thất: Dựng phương án bố trí ngay trong buổi tư vấn.",
        "Thay đổi phong cách: Thử nhiều phong cách nội thất cho cùng một không gian."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html",
      "problem": "Khách hàng khó hình dung căn hộ trong buổi tư vấn."
    },
    "en": {
      "highlights": [
        ["3", "Editing tools: clear, rearrange and restyle"],
        ["2", "User groups: brokers and customers"],
        ["1", "Consultation to explore layout options"]
      ],
      "d": "An online tool that helps brokers illustrate interior concepts during consultations so customers can better picture the space.",
      "s": [],
      "r": "",
      "a": "Brokers: Show interior options during consultations.\nCustomers: Visualise apartment layouts and interior styles.",
      "f": [
        "Remove room details: Clear a room so customers can imagine the space.",
        "Change furniture layouts: Build a layout during the consultation.",
        "Explore styles: Try multiple interior styles for the same space."
      ],
      "source": "https://netspace-profile.vercel.app/giai-phap.html",
      "problem": "Customers struggle to visualise the apartment during a consultation."
    }
  },
  "CS-02": {
    "vi": {
      "highlights": [
        ["2", "Trọng tâm thiết kế: AI và Web3"],
        ["1", "Ứng dụng trên điện thoại"]
      ],
      "d": "Ứng dụng điện toán biên và chia sẻ tài nguyên tính toán cho AI.",
      "s": [],
      "a": "Người quan tâm đến điện toán biên: Tìm hiểu mô hình chia sẻ tài nguyên tính toán cho AI."
    },
    "en": {
      "highlights": [
        ["2", "Design themes: AI and Web3"],
        ["1", "Mobile app"]
      ],
      "d": "An edge computing app for sharing compute resources for AI.",
      "s": [],
      "a": "Edge computing enthusiasts: Explore a model for sharing compute resources for AI."
    }
  },
  "CS-04": {
    "vi": {
      "highlights": [
        ["3", "Định dạng: Truyện audio, radio và podcast"],
        ["1", "Ứng dụng nghe trên điện thoại"]
      ],
      "d": "Ứng dụng nghe truyện audio, radio và podcast.",
      "s": [],
      "a": "Người nghe nội dung audio: Khám phá truyện audio, radio và podcast."
    },
    "en": {
      "highlights": [
        ["3", "Audio formats: stories, radio and podcasts"],
        ["1", "Mobile listening app"]
      ],
      "d": "An app for audio stories, radio and podcasts.",
      "s": [],
      "a": "Audio listeners: Explore audio stories, radio and podcasts."
    }
  },
  "CS-05": {
    "vi": {
      "highlights": [
        ["24/7", "Cập nhật tin tức"],
        ["1", "Ứng dụng theo dõi tin trên điện thoại"]
      ],
      "d": "Ứng dụng tin tức cập nhật 24/7 với gợi ý theo sở thích.",
      "s": [],
      "a": "Độc giả tin tức: Theo dõi tin hằng ngày trên điện thoại theo chủ đề quan tâm."
    },
    "en": {
      "highlights": [
        ["24/7", "News updates"],
        ["1", "Mobile news app"]
      ],
      "d": "A 24/7 news app with personalised recommendations.",
      "s": [],
      "a": "News readers: Follow daily stories on mobile by topic."
    }
  },
  "CS-06": {
    "vi": {
      "highlights": [
        ["2", "Hoạt động chính: Xây thành phố và khám phá"],
        ["1", "Game xây thành phố trong metaverse"]
      ],
      "d": "Game xây dựng thành phố NFT trong thế giới ảo.",
      "s": [],
      "a": "Người chơi game xây dựng: Xây thành phố và khám phá thế giới ảo."
    },
    "en": {
      "highlights": [
        ["2", "Core activities: city building and exploration"],
        ["1", "Metaverse city-building game"]
      ],
      "d": "A game about building an NFT city in a virtual world.",
      "s": [],
      "a": "City-building players: Build a city and explore a virtual world."
    }
  }
};
