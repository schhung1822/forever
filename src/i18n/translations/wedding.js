// src/i18n/translations/wedding.js
//
// TOÀN BỘ chữ hiển thị của website Forever - Thiệp cưới online.
// File này được ghép đè lên vi.js (xem ./index.js): key trùng thì lấy ở đây, nên muốn sửa
// nội dung trang chủ, bảng giá, câu hỏi thường gặp, form đặt thiệp... chỉ cần sửa file này.
// (vi.js giữ chữ của các section mẫu cũ để tái sử dụng dần.)
//
// LƯU Ý: giá, thời gian hoàn thành và chính sách bên dưới là NỘI DUNG MẪU - hãy chỉnh theo
// thực tế kinh doanh trước khi đưa website lên mạng. Tìm "GIÁ MẪU" / "CHÍNH SÁCH MẪU".
export default {
    common: {
        learnMore: 'Xem thêm',
        consultNow: 'Tư vấn miễn phí',
        partnerNow: 'Đặt thiệp ngay',
        orderNow: 'Đặt thiệp ngay',
        viewProjects: 'Xem mẫu thiệp',
        viewTemplates: 'Xem mẫu thiệp',
        viewAll: 'Xem tất cả',
        chatMessenger: 'Nhắn Messenger',
        chatZalo: 'Nhắn Zalo',
        callNow: 'Gọi ngay',
        facebook: 'Fanpage',
        tiktok: 'TikTok',
        instagram: 'Instagram',
        threads: 'Threads',
        hotline: 'Hotline',
        email: 'Email',
        website: 'Website',
        address: 'Địa chỉ',
        addressValue: 'Hà Nội, Việt Nam',
        home: 'Trang chủ',
        customers: 'Cặp đôi',
        trustedCustomers: 'Cặp đôi tin chọn'
    },

    nav: {
        templates: 'Mẫu thiệp',
        features: 'Tính năng',
        pricing: 'Bảng giá',
        news: 'Cẩm nang cưới',
        about: 'Giới thiệu',
        contact: 'Liên hệ',
        cta: 'Đặt thiệp ngay',
        openMenu: 'Mở menu',
        closeMenu: 'Đóng menu'
    },

    footer: {
        tagline: 'Thiệp cưới online',
        description:
            'Forever thiết kế thiệp cưới online: một đường link nhỏ gói trọn lời mời, câu chuyện và những khoảnh khắc đẹp nhất của hai bạn.',
        exploreTitle: 'Khám phá',
        explore: {
            templates: 'Kho mẫu thiệp',
            pricing: 'Bảng giá',
            features: 'Tính năng thiệp',
            process: 'Quy trình đặt thiệp',
            faq: 'Câu hỏi thường gặp'
        },
        supportTitle: 'Về Forever',
        support: {
            about: 'Giới thiệu',
            news: 'Cẩm nang cưới',
            contact: 'Liên hệ',
            privacy: 'Chính sách bảo mật'
        },
        contactTitle: 'Kết nối với Forever',
        contactDescription: 'Nhắn cho Forever để xem thêm mẫu và được tư vấn miễn phí.',
        copyright: '© {{year}} Forever - Thiệp cưới online.',
        rights: 'Kể chuyện tình yêu của bạn.'
    },

    form: {
        name: 'Tên của bạn *',
        namePlaceholder: 'Ví dụ: Ngọc Anh',
        phone: 'Số điện thoại / Zalo *',
        phonePlaceholder: 'Nhập số điện thoại',
        email: 'Email',
        emailPlaceholder: 'example@gmail.com (không bắt buộc)',
        couple: 'Tên cô dâu & chú rể',
        couplePlaceholder: 'Ví dụ: Ngọc Anh & Minh Quân',
        weddingDate: 'Ngày cưới dự kiến',
        template: 'Mẫu thiệp bạn thích',
        templateAny: 'Chưa chọn - nhờ Forever tư vấn',
        plan: 'Gói quan tâm',
        planAny: 'Chưa chọn - nhờ Forever tư vấn',
        note: 'Lời nhắn',
        notePlaceholder: 'Phong cách bạn muốn, tông màu, yêu cầu riêng...',
        submit: 'Gửi thông tin',
        submitNow: 'Gửi yêu cầu đặt thiệp',
        submitting: 'Đang gửi...',
        success: 'Cảm ơn bạn! Forever sẽ liên hệ lại trong thời gian sớm nhất.',
        error: 'Chưa gửi được, bạn thử lại hoặc nhắn Messenger cho Forever nhé.',
        privacyNote: 'Thông tin của bạn chỉ dùng để tư vấn và thiết kế thiệp.'
    },

    popup: {
        title: 'Đặt thiệp cưới online',
        subtitle: 'Để lại thông tin, Forever sẽ liên hệ tư vấn mẫu và gói phù hợp.',
        perks: [
            'Tư vấn chọn mẫu miễn phí',
            'Xem bản nháp trước khi chốt',
            'Chỉnh sửa tới khi ưng ý'
        ],
        orMessage: 'Muốn trao đổi nhanh hơn?'
    },

    consultation: {
        badge: 'Đặt thiệp',
        title: 'Bắt đầu tấm thiệp của hai bạn',
        description:
            'Điền vài thông tin bên dưới, Forever sẽ liên hệ để gửi thêm mẫu, tư vấn gói phù hợp và lên bản thiệp nháp cho hai bạn xem trước.',
        points: [
            'Tư vấn miễn phí, không ràng buộc',
            'Xem bản nháp trước khi quyết định',
            'Hỗ trợ tới sau ngày cưới'
        ]
    },

    contact: {
        badge: 'Liên hệ',
        title: 'Forever luôn sẵn sàng lắng nghe',
        description:
            'Bạn cần xem thêm mẫu, hỏi về gói thiệp hay muốn một thiết kế riêng? Nhắn cho Forever qua kênh bạn thấy tiện nhất, hoặc để lại thông tin để được gọi lại.',
        channelsTitle: 'Kênh liên hệ',
        messengerDescription: 'Phản hồi nhanh nhất - gửi ảnh, chọn mẫu ngay trong khung chat.',
        facebookDescription: 'Theo dõi mẫu thiệp mới và ưu đãi trên fanpage.',
        tiktokDescription: 'Xem video các mẫu thiệp cưới online trên TikTok.',
        instagramDescription: 'Ngắm ảnh các mẫu thiệp mới trên Instagram.',
        threadsDescription: 'Theo dõi Forever trên Threads.',
        zaloDescription: 'Trao đổi và nhận bản thiệp nháp qua Zalo.',
        phoneDescription: 'Gọi trực tiếp để được tư vấn.',
        emailDescription: 'Gửi yêu cầu chi tiết qua email.',
        addressDescription: 'Forever làm việc online, phục vụ cặp đôi trên toàn quốc.'
    },

    home: {
        hero: {
            badge: 'Thiệp cưới online',
            titleLine1: 'Thiệp cưới online',
            titleLine2: 'kể chuyện tình yêu của bạn',
            description:
                'Forever thiết kế thiệp cưới online đẹp như một trang web của riêng hai bạn: album ảnh, đếm ngược ngày cưới, bản đồ chỉ đường, xác nhận tham dự và mừng cưới qua mã QR. Gửi lời mời tới mọi khách chỉ bằng một đường link.',
            ctaPrimary: 'Xem mẫu thiệp',
            ctaSecondary: 'Đặt thiệp ngay',
            highlights: ['Gửi qua Zalo, Messenger', 'Mở đẹp trên mọi điện thoại', 'Không cần cài ứng dụng'],
            noteSent: 'Đã gửi thiệp mời',
            noteRsvp: 'Đếm ngược ngày cưới',
            imageAlt: 'Mẫu thiệp cưới online của Forever'
        },

        marquee: {
            label: 'Tính năng có trong thiệp cưới online của Forever',
            items: [
                'Album ảnh cưới',
                'Đếm ngược ngày cưới',
                'Bản đồ chỉ đường',
                'Xác nhận tham dự',
                'Sổ lời chúc',
                'Mừng cưới qua QR',
                'Nhạc nền',
                'Tên riêng từng khách mời',
                'Gửi qua Zalo & Messenger'
            ]
        },

        about: {
            badge: 'Vì sao nên dùng thiệp online',
            titleLine1: 'Một đường link,',
            titleLine2: 'trọn vẹn lời mời',
            description:
                'Thiệp giấy đẹp nhưng không thể tới tay tất cả mọi người. Thiệp cưới online của Forever giúp hai bạn mời bạn bè, đồng nghiệp, người thân ở xa một cách trang trọng - và kể được nhiều hơn một tấm thiệp giấy.',
            points: [
                {
                    title: 'Gửi trong vài giây',
                    description: 'Dán link vào Zalo, Messenger là xong. Không lo thất lạc, không cần hẹn gặp để đưa thiệp.'
                },
                {
                    title: 'Tiết kiệm mà vẫn chỉn chu',
                    description: 'Không tốn chi phí in ấn cho những vị khách ở xa, thông tin sai có thể sửa ngay trên thiệp.'
                },
                {
                    title: 'Lưu giữ kỷ niệm',
                    description: 'Album ảnh, câu chuyện tình yêu và lời chúc của mọi người nằm lại ở một nơi để hai bạn xem lại.'
                }
            ],
            cta: 'Tìm hiểu về Forever',
            imageAlt: 'Forever - Thiệp cưới online, kể chuyện tình yêu của bạn'
        },

        features: {
            badge: 'Tính năng',
            title: 'Mọi thứ khách mời cần, gói trong một tấm thiệp',
            description: 'Chọn một tính năng để xem nó hiển thị thế nào trên thiệp.',
            items: [
                {
                    key: 'album',
                    name: 'Album ảnh cưới',
                    title: 'Album ảnh & video cưới',
                    description:
                        'Khoe trọn bộ ảnh cưới của hai bạn trong một album trình bày tinh tế, khách mời vuốt xem ngay trên điện thoại.',
                    points: ['Ảnh hiển thị sắc nét, tải nhanh', 'Chèn được video hoặc clip pre-wedding', 'Sắp xếp theo câu chuyện của hai bạn']
                },
                {
                    key: 'countdown',
                    name: 'Đếm ngược',
                    title: 'Lịch & đếm ngược ngày cưới',
                    description:
                        'Ngày cưới được đánh dấu nổi bật trên lịch, kèm đồng hồ đếm ngược từng ngày, giờ, phút để ai cũng háo hức.',
                    points: ['Lịch tháng đánh dấu ngày cưới', 'Đồng hồ đếm ngược theo thời gian thực', 'Hiển thị cả ngày âm lịch nếu cần']
                },
                {
                    key: 'map',
                    name: 'Bản đồ chỉ đường',
                    title: 'Địa điểm & bản đồ chỉ đường',
                    description:
                        'Khách bấm một nút là mở Google Maps dẫn tới đúng nơi tổ chức, không còn cảnh gọi điện hỏi đường.',
                    points: ['Nút chỉ đường mở thẳng Google Maps', 'Hiển thị nhiều địa điểm: nhà trai, nhà gái, nhà hàng', 'Ghi rõ giờ đón khách, giờ làm lễ']
                },
                {
                    key: 'rsvp',
                    name: 'Xác nhận tham dự',
                    title: 'Xác nhận tham dự (RSVP)',
                    description:
                        'Khách mời báo có tham dự hay không ngay trên thiệp, giúp hai bạn chủ động số bàn tiệc.',
                    points: ['Khách chọn tham dự và số người đi cùng', 'Danh sách xác nhận tổng hợp gửi cho hai bạn', 'Giảm đặt thừa, đặt thiếu bàn tiệc']
                },
                {
                    key: 'wishes',
                    name: 'Sổ lời chúc',
                    title: 'Sổ lời chúc online',
                    description:
                        'Bạn bè, người thân viết lời chúc ngay trên thiệp. Những dòng nhắn ấy được lưu lại như một cuốn lưu bút.',
                    points: ['Ai cũng gửi được lời chúc', 'Lời chúc hiển thị trên thiệp', 'Lưu lại làm kỷ niệm sau ngày cưới']
                },
                {
                    key: 'gift',
                    name: 'Mừng cưới QR',
                    title: 'Mừng cưới qua mã QR',
                    description:
                        'Khách ở xa không tới được vẫn gửi được tấm lòng: quét mã QR ngân hàng của cô dâu, chú rể ngay trên thiệp.',
                    points: ['Mã QR tài khoản của cô dâu và chú rể', 'Tế nhị, khách tự chọn mở khi cần', 'Tiện cho khách ở xa, ở nước ngoài']
                },
                {
                    key: 'music',
                    name: 'Nhạc nền',
                    title: 'Nhạc nền theo yêu cầu',
                    description:
                        'Bài hát của riêng hai bạn vang lên khi khách mở thiệp, để lời mời có thêm cảm xúc.',
                    points: ['Chọn bài hát hai bạn yêu thích', 'Khách tự bật / tắt nhạc', 'Phù hợp với phong cách của mẫu thiệp']
                },
                {
                    key: 'guest',
                    name: 'Tên khách mời',
                    title: 'Tên riêng cho từng khách mời',
                    description:
                        'Mỗi vị khách nhận một đường link có sẵn tên mình trên thiệp - trang trọng như được mời tận tay.',
                    points: ['Lời mời ghi đúng tên, đúng xưng hô', 'Tạo link hàng loạt từ danh sách khách', 'Khách thấy mình được trân trọng']
                }
            ]
        },

        templates: {
            badge: 'Kho mẫu thiệp',
            title: 'Chọn phong cách của hai bạn',
            description:
                'Từ lãng mạn, tối giản tới truyền thống - mẫu nào cũng chỉnh được màu sắc, hình ảnh và nội dung theo đám cưới của bạn.',
            viewAll: 'Xem tất cả mẫu thiệp',
            viewDetail: 'Xem chi tiết',
            order: 'Chọn mẫu này',
            sampleNote: 'Ảnh mẫu mang tính minh hoạ'
        },

        process: {
            badge: 'Quy trình',
            title: 'Đặt thiệp chỉ với 4 bước',
            description: 'Hai bạn chỉ cần chọn mẫu và gửi thông tin, phần còn lại để Forever lo.',
            steps: [
                {
                    title: 'Chọn mẫu thiệp',
                    description: 'Xem kho mẫu và chọn phong cách bạn thích, hoặc nhờ Forever gợi ý theo concept đám cưới.'
                },
                {
                    title: 'Gửi thông tin & hình ảnh',
                    description: 'Tên cô dâu chú rể, ngày giờ, địa điểm và ảnh cưới. Chưa có ảnh vẫn làm được, bổ sung sau.'
                },
                {
                    title: 'Duyệt bản nháp',
                    description: 'Forever gửi link thiệp nháp để hai bạn xem thử trên điện thoại và góp ý chỉnh sửa.'
                },
                {
                    title: 'Nhận link & gửi khách mời',
                    description: 'Thiệp hoàn thiện, hai bạn nhận link để gửi qua Zalo, Messenger tới tất cả khách mời.'
                }
            ]
        },

        // ---------------------------------------------------------------- GIÁ MẪU
        // Tên gói, giá và quyền lợi dưới đây là ví dụ - chỉnh lại theo bảng giá thật của bạn.
        pricing: {
            badge: 'Bảng giá',
            title: 'Gói thiệp cho mọi đám cưới',
            description: 'Thanh toán một lần cho cả tấm thiệp, không phí ẩn.',
            popular: 'Forever gợi ý',
            choose: 'Chọn gói này',
            note: 'Giá đã gồm thiết kế theo mẫu có sẵn và hỗ trợ chỉnh sửa nội dung.',
            plans: [
                {
                    key: 'basic',
                    name: 'Gói Cơ Bản',
                    price: '199.000',
                    unit: 'đ / thiệp',
                    description: 'Đủ đầy thông tin cho một lời mời chỉn chu.',
                    features: [
                        'Chọn 1 mẫu trong kho mẫu',
                        'Thông tin lễ cưới & tiệc cưới',
                        'Lịch và đếm ngược ngày cưới',
                        'Bản đồ chỉ đường Google Maps',
                        'Album tối đa 10 ảnh',
                        'Thiệp hoạt động 3 tháng'
                    ]
                },
                {
                    key: 'full',
                    name: 'Gói Trọn Vẹn',
                    price: '399.000',
                    unit: 'đ / thiệp',
                    description: 'Đầy đủ tính năng tương tác với khách mời.',
                    highlight: true,
                    features: [
                        'Mọi quyền lợi của Gói Cơ Bản',
                        'Xác nhận tham dự (RSVP)',
                        'Sổ lời chúc online',
                        'Mừng cưới qua mã QR',
                        'Nhạc nền theo yêu cầu',
                        'Album tối đa 30 ảnh',
                        'Tên riêng cho từng khách mời',
                        'Thiệp hoạt động 6 tháng'
                    ]
                },
                {
                    key: 'premium',
                    name: 'Gói Cao Cấp',
                    price: '699.000',
                    unit: 'đ / thiệp',
                    description: 'Thiết kế theo câu chuyện riêng của hai bạn.',
                    features: [
                        'Mọi quyền lợi của Gói Trọn Vẹn',
                        'Tuỳ chỉnh màu sắc, bố cục theo yêu cầu',
                        'Chèn video, câu chuyện tình yêu',
                        'Thiệp song ngữ Việt - Anh',
                        'Album không giới hạn ảnh',
                        'Thiệp hoạt động 12 tháng',
                        'Ưu tiên hỗ trợ trong tuần cưới'
                    ]
                }
            ],
            custom: {
                title: 'Cần một thiết kế hoàn toàn riêng?',
                description:
                    'Thiệp theo concept đám cưới, tên miền riêng hay thiệp cho sự kiện khác (sinh nhật, thôi nôi, tân gia) - nhắn Forever để nhận báo giá.',
                cta: 'Nhận báo giá riêng'
            }
        },

        // ---------------------------------------------------------- CHÍNH SÁCH MẪU
        commitment: {
            badge: 'Cam kết',
            title: 'Forever đồng hành tới ngày vui',
            items: [
                {
                    title: 'Giao thiệp nhanh',
                    description: 'Bản thiệp nháp được gửi trong 24 - 48 giờ sau khi nhận đủ thông tin và hình ảnh.'
                },
                {
                    title: 'Chỉnh sửa tới khi ưng ý',
                    description: 'Đổi ảnh, sửa chữ, cập nhật địa điểm - Forever chỉnh lại cho tới khi hai bạn hài lòng.'
                },
                {
                    title: 'Hỗ trợ tận tình',
                    description: 'Giải đáp qua Messenger, Zalo trong suốt quá trình chuẩn bị và cả tuần cưới.'
                },
                {
                    title: 'Bảo mật thông tin',
                    description: 'Hình ảnh và thông tin của hai bạn chỉ dùng để làm thiệp, không chia sẻ cho bên thứ ba.'
                }
            ]
        },

        faq: {
            badge: 'Hỏi đáp',
            title: 'Câu hỏi thường gặp',
            description: 'Chưa thấy điều bạn thắc mắc? Nhắn cho Forever, chúng mình trả lời ngay.',
            items: [
                {
                    q: 'Thiệp cưới online là gì?',
                    a: 'Là một trang web nhỏ dành riêng cho đám cưới của hai bạn. Khách mời bấm vào đường link là xem được lời mời, ngày giờ, địa điểm, album ảnh và có thể xác nhận tham dự, gửi lời chúc ngay trên điện thoại.'
                },
                {
                    q: 'Khách mời có cần cài ứng dụng gì không?',
                    a: 'Không. Thiệp mở trực tiếp trên trình duyệt của điện thoại hoặc máy tính. Bạn chỉ cần gửi link qua Zalo, Messenger, tin nhắn hay bất kỳ kênh nào.'
                },
                {
                    q: 'Bao lâu thì mình nhận được thiệp?',
                    a: 'Thông thường Forever gửi bản thiệp nháp trong 24 - 48 giờ kể từ khi nhận đủ thông tin và hình ảnh. Thiết kế riêng theo yêu cầu sẽ cần thêm thời gian, Forever sẽ báo trước cho bạn.'
                },
                {
                    q: 'Thiệp làm xong rồi có sửa được không?',
                    a: 'Được. Nếu thay đổi giờ đón khách, địa điểm hay muốn đổi ảnh, bạn chỉ cần nhắn Forever. Nội dung được cập nhật ngay trên chính đường link đã gửi, khách mời không cần nhận link mới.'
                },
                {
                    q: 'Mình chưa có ảnh cưới thì có làm thiệp được không?',
                    a: 'Được. Nhiều mẫu thiệp dùng chữ và hoạ tiết làm điểm nhấn nên không bắt buộc có ảnh. Khi có ảnh cưới, bạn gửi thêm để Forever bổ sung vào album.'
                },
                {
                    q: 'Có ghi tên riêng từng khách mời trên thiệp không?',
                    a: 'Có, với các gói hỗ trợ tính năng này. Bạn gửi danh sách khách, Forever tạo cho mỗi người một đường link có sẵn tên và cách xưng hô trên thiệp.'
                },
                {
                    q: 'Thiệp tồn tại trong bao lâu?',
                    a: 'Tuỳ gói bạn chọn - xem chi tiết ở bảng giá. Nếu muốn giữ thiệp lâu hơn làm kỷ niệm, bạn có thể gia hạn.'
                },
                {
                    q: 'Thanh toán như thế nào?',
                    a: 'Forever nhận thanh toán bằng chuyển khoản ngân hàng. Thông tin chi tiết được gửi khi bạn chốt mẫu thiệp và gói.'
                }
            ]
        },

        cta: {
            title: 'Sẵn sàng gửi lời mời đẹp nhất?',
            description: 'Chọn một mẫu bạn thích, phần còn lại để Forever lo.'
        }
    },

    pricing: {
        hero: {
            badge: 'Bảng giá',
            title: 'Bảng giá thiệp cưới online',
            description:
                'Chọn gói phù hợp với đám cưới của hai bạn. Chưa biết nên chọn gói nào? Nhắn Forever để được tư vấn miễn phí.'
        }
    },

    about: {
        hero: {
            badge: 'Về Forever',
            titleLine1: 'Forever',
            titleLine2: 'kể chuyện tình yêu của bạn',
            description:
                'Forever là studio thiết kế thiệp cưới online. Chúng mình tin lời mời cưới không chỉ là thông tin ngày giờ - đó là trang mở đầu cho câu chuyện của hai người, và nó xứng đáng được kể thật đẹp.',
            cta: 'Đặt thiệp ngay',
            cards: {
                innovation: {
                    subtitle: 'Tận tâm',
                    description: 'Lắng nghe câu chuyện của từng cặp đôi'
                },
                strategy: {
                    subtitle: 'Tinh tế',
                    description: 'Chăm chút từng chi tiết trên thiệp'
                },
                partnership: {
                    subtitle: 'Đồng hành',
                    description: 'Hỗ trợ tới sau ngày cưới'
                }
            }
        },
        story: {
            badge: 'Câu chuyện Forever',
            titleLine1: 'Vì sao',
            titleLine2: 'có Forever',
            subtitle: 'Lời mời cưới xứng đáng được trao đi trọn vẹn',
            paragraph1:
                'Ai từng chuẩn bị đám cưới cũng hiểu cảm giác ấy: danh sách khách mời dài, bạn bè mỗi người một nơi, thiệp giấy không kịp gửi tới tất cả. Một dòng tin nhắn mời cưới thì lại quá vội vàng so với một ngày trọng đại.',
            paragraph2:
                'Forever ra đời để lấp khoảng trống đó. Chúng mình thiết kế những tấm thiệp cưới online đẹp như một trang web của riêng hai bạn - có ảnh, có nhạc, có câu chuyện - để mỗi vị khách dù ở xa vẫn cảm nhận được sự trân trọng. Với Forever, mỗi tấm thiệp là một câu chuyện tình yêu được kể bằng sự chăm chút.'
        }
    },

    // Kho mẫu thiệp (dữ liệu: src/content/projects, sửa ở /admin → Mẫu thiệp)
    projects: {
        viewDetail: 'Xem thiệp demo',
        list: {
            badge: 'Kho mẫu thiệp',
            title: 'Mẫu thiệp cưới online',
            subtitle:
                'Chọn phong cách hai bạn yêu thích. Mẫu nào cũng chỉnh được màu sắc, hình ảnh và nội dung theo đám cưới của bạn.',
            searchLabel: 'Tìm kiếm',
            searchPlaceholder: 'Tìm theo tên mẫu, phong cách, tông màu...',
            categoryLabel: 'Phong cách',
            technologyLabel: 'Tính năng',
            allCategories: 'Tất cả',
            allTechnologies: 'Tất cả tính năng',
            selecting: 'Đang chọn',
            partner: 'Tông màu:',
            other: 'Khác',
            count: '{{count}} mẫu thiệp',
            viewDetail: 'Xem chi tiết',
            order: 'Chọn mẫu này',
            empty: 'Chưa có mẫu phù hợp. Bạn thử từ khoá khác hoặc nhắn Forever để xem thêm mẫu nhé.'
        },
        detail: {
            notFoundTitle: 'Không tìm thấy mẫu thiệp',
            notFoundDescription: 'Mẫu thiệp bạn tìm không tồn tại hoặc đã được cập nhật.',
            backToList: 'Quay lại kho mẫu thiệp',
            backShort: 'Kho mẫu thiệp',
            // Đứng trước tên mẫu trong thẻ <title>, tiêu đề H1 và chú thích ảnh ("Mẫu thiệp cưới online Hồng Mộng Mơ")
            namePrefix: 'Mẫu thiệp cưới online',
            namePrefixOther: 'Mẫu thiệp mời online', // mẫu không phải thiệp cưới: sinh nhật, thôi nôi...
            previous: 'Trước',
            next: 'Sau',
            slide: 'Màn hình {{index}}',
            date: 'Ra mắt',
            category: 'Phong cách',
            partner: 'Tông màu chủ đạo',
            technologies: 'Tính năng có trong mẫu',
            results: 'Thông tin thêm',
            video: 'Video giới thiệu mẫu',
            other: 'Khác',
            experience: 'Xem thiệp demo',
            order: 'Đặt mẫu này',
            ask: 'Hỏi về mẫu này',
            customTitle: 'Tuỳ chỉnh theo đám cưới của bạn',
            customDescription:
                'Tên, ngày giờ, địa điểm, màu sắc và hình ảnh trong mẫu đều thay được. Forever gửi bản nháp để hai bạn duyệt trước khi hoàn thiện.',
            highlightsTitle: 'Điểm nổi bật',
            relatedTitle: 'Mẫu thiệp khác'
        }
    },

    news: {
        list: {
            badge: 'Cẩm nang cưới',
            title: 'Cẩm nang cưới',
            subtitle:
                'Kinh nghiệm chuẩn bị đám cưới, cách viết lời mời và mẹo dùng thiệp cưới online - Forever tổng hợp để hai bạn nhàn hơn.',
            searchLabel: 'Tìm kiếm bài viết',
            searchPlaceholder: 'Tìm bài viết...',
            allCategories: 'Tất cả',
            count: '{{count}} bài viết',
            featured: 'Bài mới nhất',
            readArticle: 'Đọc bài viết',
            clearFilters: 'Xóa bộ lọc',
            empty: 'Không tìm thấy bài viết phù hợp.',
            emptyHint: 'Thử từ khóa khác hoặc xóa bộ lọc để xem tất cả bài viết.',
            loadMore: 'Xem thêm bài viết'
        },
        detail: {
            breadcrumb: 'Cẩm nang cưới',
            home: 'Trang chủ',
            notFoundTitle: 'Không tìm thấy bài viết',
            notFoundDescription: 'Bài viết bạn đang tìm có thể đã bị thay đổi hoặc không còn tồn tại.',
            backToNews: 'Quay lại Cẩm nang cưới',
            readingTime: '{{count}} phút đọc',
            toc: 'Mục lục',
            share: 'Chia sẻ',
            shareFacebook: 'Chia sẻ lên Facebook',
            shareLinkedin: 'Chia sẻ lên LinkedIn',
            copyLinkLabel: 'Sao chép liên kết bài viết:',
            copied: 'Đã sao chép',
            copyLink: 'Sao chép link',
            previous: 'Bài trước',
            next: 'Bài sau',
            ctaTitle: 'Sẵn sàng làm thiệp cưới online?',
            ctaDescription: 'Xem kho mẫu và nhắn Forever để nhận bản thiệp nháp của riêng hai bạn.',
            related: 'Đọc thêm',
            relatedTitle: 'Bài viết liên quan',
            viewAll: 'Xem tất cả bài viết'
        }
    },

    notFound: {
        seoTitle: 'Không tìm thấy trang | Forever',
        seoDescription: 'Đường dẫn bạn truy cập không tồn tại hoặc đã được chuyển sang địa chỉ khác.',
        title: 'Trang này không tồn tại',
        description:
            'Đường dẫn có thể đã đổi địa chỉ hoặc bị gõ sai. Bạn thử quay lại hoặc đi tới một trong những trang bên dưới nhé.',
        homeCta: 'Về trang chủ',
        backCta: 'Quay lại trang trước',
        links: {
            templates: {title: 'Kho mẫu thiệp', description: 'Xem các mẫu thiệp cưới online của Forever.'},
            pricing: {title: 'Bảng giá', description: 'Các gói thiệp và quyền lợi đi kèm.'},
            news: {title: 'Cẩm nang cưới', description: 'Kinh nghiệm chuẩn bị đám cưới.'},
            contact: {title: 'Liên hệ', description: 'Nhắn Forever để được tư vấn.'}
        }
    }
};
