import { monkeyParadoxPost } from "./monkeyParadox.js";

export const postsByStyle = {
  den_dau: [
    // Each quote was traced to the earliest source found (Dec 2026); the
    // same set, with fuller notes, is on hung-blog's quotes page. The
    // reputation quote's second sentence is first attested in The Tao of
    // Warren Buffett (2006), so its source line names both.
    {
      title: "Warren Buffett",
      date: "1/12/2026",
      type: "Danh ngôn",
      seal: "WB",
      sealLarge: true,
      body: [
        {
          text: '"The best investment you can make is an investment in yourself."\n"The more you learn, the more you\'ll earn."',
          source: "Phỏng vấn Yahoo Finance, 2013",
        },
        {
          text: '"Be fearful when others are greedy, and be greedy when others are fearful."',
          source: "The New York Times, 2008",
        },
        {
          text: '"Risk comes from not knowing what you\'re doing."',
          source: "Omaha World-Herald, 1994",
        },
        {
          text: '"You can\'t make a good deal with a bad person."',
          source: "Đại hội cổ đông Berkshire Hathaway, 1995",
        },
        {
          text: '"It takes 20 years to build a reputation and five minutes to ruin it. If you think about that, you\'ll do things differently."',
          source:
            "Con trai Howard kể lại, 1991; câu sau theo sách The Tao of Warren Buffett, 2006",
        },
        {
          text: '"When you get to my age, you\'ll really measure your success in life by how many of the people you want to have love you actually do love you."',
          source: "Nói chuyện với sinh viên, trích trong The Snowball, 2008",
        },
        {
          text: '"Someone\'s sitting in the shade today because someone planted a tree a long time ago." 🌳',
          source: "Trích trong tiểu sử của Andrew Kilpatrick, 1992",
        },
      ],
      tags: ["#Buffett", "#DanhNgôn"],
      readMore: false,
    },
    {
      title: "Tam Mao · Ba Sợi Tóc Giữa Nhân Gian",
      date: "21/7/2026",
      type: "Nhân vật",
      seal: "三毛",
      sealLarge: true,
      intro: "Ba sợi tóc, hai bàn chân trần, một trái tim chưa học cách lạnh đi.",
      vignette: "tam-mao",
      body: [
        "Tam Mao (三毛) là cậu bé mồ côi do họa sĩ Trương Lạc Bình sáng tạo: gầy guộc, lang thang giữa Thượng Hải cũ, sống nhờ chút trí khôn và lòng tử tế lớn hơn hoàn cảnh. Em khiến người ta bật cười rồi chợt nghẹn, bởi sau nét vẽ hóm hỉnh là một câu hỏi rất thật: giữa đói rét và thờ ơ, một đứa trẻ phải mạnh mẽ đến bao nhiêu mới giữ được phần người?",
      ],
      tags: ["#TamMao", "#NhânVật"],
      readMore: false,
    },
    monkeyParadoxPost,
    {
      title: "Hai Mũi Tên",
      date: "31/5/2026",
      type: "Cập nhật",
      seal: "🏹",
      sealLarge: true,
      body: [
        '⛰️ Một người nọ lên núi tìm đại sư để thỉnh giáo. Đại sư hỏi: "Có hai con quỷ muốn ăn thịt ngươi. Quỷ đỏ 👹 chỉ cần một mũi tên là bị tiêu diệt. Quỷ xanh 😈 cần tới tận hai mũi tên. Nhưng trong tay ngươi chỉ có hai mũi tên. Ngươi làm sao để sống sót?"',
        'Người nọ nhìn thẳng vào mắt đại sư, gằn giọng nói: "Đơn giản thôi, tôi sẽ bắn con quỷ xanh một mũi trước. Mũi tên còn lại, kẻ nào dám tấn công tôi, tôi sẽ bắn kẻ đó!"',
      ],
      lesson:
        "🎯 Khi bị dồn vào đường cùng với nguồn lực hạn hẹp, đừng cố tìm cách an toàn tuyệt đối. Hãy dùng đòn phủ đầu để răn đe kẻ mạnh nhất. Giữ lại con bài cuối cùng để kẻ thù khiếp sợ mà không manh động. 🛡️",
      tags: ["#Trí"],
      readMore: false,
    },
  ],
  sap_bao_dem: [
    {
      title: "8 Vạn 6 Ngàn Thương",
      date: "15/7/2026",
      seal: "86K",
      body: [
        '"8 vạn 6 ngàn 400 lần nhớ em".',
        "24 giờ × 60 phút × 60 giây = 86.400 giây.",
        "Anh chưa từng nghĩ, sẽ có ai đó nhung nhớ anh nhiều đến vậy. Thật tình, người ta hay lấy con số ra để đong đếm phải không?",
        "Nhưng người muốn trở về, đâu cần đủ 1000 cái máy bay rồi mới trở về đâu, phải không?",

        "Chờ đợi, là lời tỏ tình dài nhất, và cũng là lời tỏ tình chân thành nhất. Anh chợt nhận ra rằng, nó chỉ đáng giá nếu như hai người thực sự hướng về nhau.",
        "Tình cảm đẹp nhất, là khi cả hai đều chân thành với nhau.",
        '"Còn tình yêu đẹp nhất, là khi không ai có ý định rời đi, cho dù thế nào đi chăng nữa..."',
        "~ Sưu Tầm ~",
      ],
      mediaLink: {
        href: "https://youtu.be/33i7ym_gI3k?si=IsA86470ecvHCRxg",
        title: "8 Vạn 6 Ngàn Thương · AIR Remix",
        artist: "Hạo Thiên · Air Remix",
        eyebrow: "Nhạc khuya · YouTube",
        thumbnail: "https://i.ytimg.com/vi/33i7ym_gI3k/hqdefault.jpg",
      },
      readMore: false,
    },
    {
      title: "Mạnh Bà",
      seal: "MB",
      date: "6/2026",
      body: [
        "Bỉ ngạn hoa nở bên bờ sinh tử\nSông Vong Xuyên nhuộm đỏ cả một dòng\nCanh Mạnh Bà, là ai quên ai nhớ\nCầu Nại Hà, là ai ngóng ai trông",
        '"Mạnh Bà chưa uống đã say\nHà chi Nguyệt Lão cắt dây tơ hồng\nNhân gian một cõi hư không\nCanh thừa, dây đứt khiến lòng ngỗn ngang."',
      ],
      mediaLink: {
        href: "https://youtu.be/xUgHL-6_QS4?si=ttDfI89XbP4I7qxf",
        title: "Mạnh Bà",
        artist: "Linh Hương Luz · Finn T · SinKra",
        eyebrow: "Nhạc khuya · YouTube",
        thumbnail: "https://i.ytimg.com/vi/xUgHL-6_QS4/hqdefault.jpg",
      },
      readMore: false,
    },
  ],
  quan_coc_toi: [
    {
      title: "Liên Minh Huyền Thoại",
      type: "Trò chơi",
      image: `${import.meta.env.BASE_URL}/img/leage_icon.jpg`,
      body: ["Chơi từ hồi gà rán Garena còn khuyến mãi"],
      readMore: false,
    },
    {
      title: "Megaman X4 / Rockman X4",
      type: "Trò chơi",
      image: `${import.meta.env.BASE_URL}/img/mgx4.png`,
      body: ["Chơi trong giờ tin học"],
      readMore: false,
    },
  ],
  hoa_dao: [
    {
      title: "Đối lập với yêu thương là sự thờ ơ",
      small: true,
      body: [],
      readMore: false,
    },
  ],
};
