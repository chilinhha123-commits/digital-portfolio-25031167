const projects = [
  {
    id: 1,
    title: "Thao tác cơ bản với tệp tin và thư mục",
    tags: ["Windows", "OneDrive", "Quản lý tệp"],
    lead: "Thực hành tổ chức và thao tác tệp trên Windows, kết hợp OneDrive để lưu trữ, đồng bộ và khôi phục dữ liệu.",
    takeaway: "Sắp xếp tệp có quy tắc giúp lưu, tìm và khôi phục tài liệu an toàn.",
    objective: "Rèn kỹ năng quản lý tệp tin và thư mục có hệ thống; thực hành các thao tác cơ bản an toàn trên máy tính và môi trường lưu trữ đám mây.",
    method: [
      "Tạo thư mục ThucHanh_HaThiLinhChi trên OneDrive và tổ chức tài liệu trong thư mục Tailieu.",
      "Tạo GhiChuQuanTrong.txt; thực hành đổi tên, chọn tệp, copy/cut/paste giữa các vị trí.",
      "Xóa một tệp thử nghiệm, khôi phục tệp đã xóa và kiểm tra trạng thái đồng bộ trên OneDrive."
    ],
    results: [
      "Hoàn thành bài thực hành quản lý tệp trên Windows và OneDrive; bài gốc đã nộp đầu kỳ.",
      "Thực hiện được quy trình tạo thư mục, đổi tên, sao chép, di chuyển, xóa và khôi phục tệp."
    ],
    reflection: "Khi tự đánh giá lại, em nhận ra cấu trúc thư mục tổng thể cần rộng và nhất quán hơn, phân chia rõ theo học kỳ, học phần và loại tài liệu. Em sẽ thống nhất quy tắc đặt tên gồm ngày tháng, nội dung và phiên bản để dễ tìm kiếm và tránh nhầm bản.",
    product: "Thư mục thực hành, ghi chú văn bản và quy trình thao tác tệp trên OneDrive.",
    tools: ["File Explorer", "OneDrive"],
    illustration: "assets/thumb-bai-1.svg",
    illustrationAlt: "Thư mục lưu trữ giữa các dải mây và đồi xanh rêu.",
    document: "docs/bai-1.docx"
  },
  {
    id: 2,
    title: "Tìm kiếm và đánh giá thông tin học thuật",
    tags: ["Tìm kiếm học thuật", "10 nguồn", "Harvard"],
    lead: "Khảo sát tác động kinh tế - xã hội của hiện tượng già hóa dân số tại Nhật Bản bằng cách tìm kiếm, thẩm định và đối chiếu nguồn.",
    takeaway: "Đánh giá nguồn theo tiêu chí, đối chiếu bằng chứng và trích dẫn đúng chuẩn.",
    objective: "Xây dựng một tập hợp tài liệu có căn cứ, biết phân loại độ tin cậy của từng nguồn và trích dẫn tài liệu tham khảo theo chuẩn Harvard.",
    method: [
      "Tìm tài liệu về già hóa dân số Nhật Bản trên Wiley Online Library, Google Scholar, Viện Kinh tế, VnEconomy và các nguồn liên quan.",
      "Tổng hợp 10 nguồn; ghi nhận xuất xứ, tác giả hoặc cơ quan công bố, bằng chứng, thời điểm và mức độ liên quan.",
      "Xếp hạng độ tin cậy theo 5 tiêu chí: thẩm quyền tác giả/cơ quan; phương pháp và bằng chứng; tính cập nhật; mức độ liên quan; tính minh bạch và khả năng đối chiếu.",
      "Đối chiếu các nhận định và số liệu, sau đó lập trích dẫn trong bài cùng danh mục tham khảo chuẩn Harvard."
    ],
    results: [
      "Danh mục 10 nguồn về tác động kinh tế - xã hội của già hóa dân số tại Nhật Bản.",
      "Bảng xếp hạng độ tin cậy áp dụng thống nhất 5 tiêu chí.",
      "Danh mục tham khảo được trình bày theo chuẩn Harvard."
    ],
    reflection: "Em rút ra rằng vị trí xuất hiện trên trang tìm kiếm không thể thay thế việc thẩm định. Cần xem ai chịu trách nhiệm về nội dung, dữ liệu được tạo ra bằng cách nào, tài liệu có còn phù hợp với câu hỏi hay không và liệu kết luận có thể kiểm chứng bằng nguồn độc lập.",
    product: "Bảng tổng hợp và đánh giá 10 nguồn, kèm danh mục tham khảo Harvard.",
    tools: ["Wiley Online Library", "Google Scholar"],
    illustration: "assets/thumb-bai-2.svg",
    illustrationAlt: "Núi Phú Sĩ, cổng torii và kính lúp tượng trưng cho tìm kiếm học thuật.",
    document: "docs/bai-2.docx"
  },
  {
    id: 3,
    title: "Viết Prompt hiệu quả cho các tác vụ học tập",
    tags: ["Prompt", "C-R-E-A-T", "AI trong học tập"],
    lead: "Thử nghiệm ba cấp độ prompt cho ba nhiệm vụ học tập và điều chỉnh yêu cầu dựa trên mức độ rõ ràng, hữu ích của kết quả.",
    takeaway: "Prompt rõ bối cảnh và đầu ra giúp AI tạo kết quả phù hợp, dễ kiểm chứng.",
    objective: "Biết chuyển mục tiêu học tập thành yêu cầu có bối cảnh, vai trò, đối tượng và định dạng đầu ra rõ ràng; đánh giá kết quả thay vì sao chép phản hồi đầu tiên.",
    method: [
      "Tóm tắt tài liệu chuyển đổi số: so sánh prompt Cơ bản yêu cầu tóm tắt, prompt Cải tiến nêu đối tượng và phạm vi, prompt Nâng cao quy định cấu trúc, độ dài và các ý cần đối chiếu.",
      "Giải thích Attention/Transformer theo phương pháp Feynman: đi từ câu hỏi khái quát, đến giải thích bằng ngôn ngữ giản dị, rồi yêu cầu ví dụ và kiểm tra lại các khái niệm.",
      "Thiết kế câu hỏi ôn tập Cung–Cầu theo thang Bloom: tạo yêu cầu cơ bản, bổ sung mức độ nhận thức, sau đó phân tầng câu hỏi và đáp án từ nhớ/hiểu đến vận dụng/phân tích.",
      "Đúc kết khung C-R-E-A-T: Context, Role, Explicit task, Audience và Tone/format; thử lại prompt sau khi phát hiện đầu ra thiếu hoặc lệch mục tiêu."
    ],
    results: [
      "Ba cấp độ prompt Cơ bản → Cải tiến → Nâng cao được áp dụng trên cả ba tác vụ.",
      "Bộ yêu cầu tóm tắt tài liệu chuyển đổi số, giải thích Attention/Transformer theo Feynman và thiết kế câu hỏi Cung–Cầu theo Bloom.",
      "Khung C-R-E-A-T giúp kiểm tra bối cảnh, vai trò, nhiệm vụ, người đọc và định dạng."
    ],
    reflection: "Một prompt hiệu quả không chỉ dài hơn mà làm rõ điều gì sẽ được xem là câu trả lời tốt. Em học cách bổ sung ràng buộc có thể kiểm tra, yêu cầu ví dụ phù hợp và điều chỉnh prompt dựa trên điểm thiếu cụ thể của kết quả.",
    product: "Bộ prompt ba cấp độ cho ba tác vụ học tập và phần đúc kết khung C-R-E-A-T.",
    tools: ["ChatGPT", "Google Gemini"],
    illustration: "assets/thumb-bai-3.svg",
    illustrationAlt: "Bong bóng hội thoại với ký hiệu lệnh dành cho prompt học tập.",
    document: "docs/bai-3.docx"
  },
  {
    id: 4,
    title: "Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm",
    tags: ["Nhóm 6", "Trello Kanban", "Cộng tác trực tuyến"],
    lead: "Phối hợp nhóm 6 nghiên cứu tác động của AI đến phương pháp học tập của sinh viên đại học bằng bộ công cụ cộng tác trực tuyến.",
    takeaway: "Kanban, tài liệu chung và quy ước lưu trữ giúp nhóm phối hợp minh bạch.",
    objective: "Phân công công việc rõ ràng, theo dõi tiến độ chung và duy trì tài liệu nhóm tập trung để các thành viên phối hợp nhất quán.",
    method: [
      "Thiết lập bảng Trello Kanban gồm 4 cột: Việc cần làm, Đang thực hiện, Chờ phản hồi và Hoàn thành; cập nhật thẻ theo tiến độ.",
      "Cùng soạn Phần I và Phần IV trên Google Docs, ghi nhận nội dung chỉnh sửa và trao đổi để thống nhất bản thảo.",
      "Lưu trữ tài liệu trên Google Drive theo quy tắc [MSSV]-[Họ tên], giúp phân biệt tệp của từng thành viên.",
      "Tổ chức họp nhóm và trao đổi công việc qua Messenger."
    ],
    results: [
      "Dự án nhóm 6 với đề tài “Tác động của AI đến phương pháp học tập của sinh viên đại học”.",
      "Bảng Trello Kanban 4 cột theo dõi đầu việc và trạng thái.",
      "Phần I và Phần IV được soạn cộng tác trên Google Docs; tệp nhóm lưu trên Google Drive theo quy ước."
    ],
    reflection: "Công cụ cộng tác chỉ giúp nhóm làm việc rõ ràng hơn khi mọi người thống nhất cách cập nhật. Việc ghi người phụ trách, thời hạn và trạng thái trên bảng chung giúp nhận ra sớm phần đang chờ, đồng thời hạn chế nhiều bản tài liệu rời rạc.",
    product: "Bảng Kanban, phần nội dung cộng tác và cấu trúc lưu trữ dự án nhóm.",
    tools: ["Trello", "Google Docs", "Google Drive", "Messenger"],
    illustration: "assets/thumb-bai-4.svg",
    illustrationAlt: "Các thành viên phối hợp quanh bảng Kanban bốn cột.",
    document: "docs/bai-4.docx"
  },
  {
    id: 5,
    title: "Sử dụng AI tạo sinh hỗ trợ sáng tạo nội dung",
    tags: ["Infographic", "Quyền riêng tư", "AI tạo sinh"],
    lead: "Thiết kế infographic “Cẩm nang Bảo vệ Quyền riêng tư & An toàn Thông tin cho Sinh viên” theo kích thước 800 × 2000 px.",
    takeaway: "AI gợi ý và tạo tài nguyên; cá nhân kiểm chứng, biên tập và chịu trách nhiệm.",
    contribution: { ai: "40%", personal: "60%" },
    objective: "Kết hợp công cụ AI tạo sinh với năng lực biên tập và thiết kế cá nhân; kiểm tra thông tin, tính dễ đọc và các vấn đề đạo đức trong quá trình tạo nội dung.",
    method: [
      "Dùng Google Gemini để lên ý tưởng, cấu trúc và nội dung cho cẩm nang về quyền riêng tư, an toàn thông tin dành cho sinh viên.",
      "Dùng Microsoft Designer/DALL-E 3 để tạo hình minh họa vector phục vụ chủ đề infographic.",
      "Dàn trang sản phẩm kích thước 800 × 2000 px bằng Canva AI; điều chỉnh bố cục, thứ bậc thông tin và khả năng đọc.",
      "Rà soát nội dung, quyền sử dụng hình ảnh và những điểm cần công khai khi có AI tham gia sáng tạo."
    ],
    results: [
      "Infographic “Cẩm nang Bảo vệ Quyền riêng tư & An toàn Thông tin cho Sinh viên” kích thước 800 × 2000 px.",
      "Tỷ trọng tham gia: AI 40% ở khâu gợi ý nội dung và hình ảnh; cá nhân 60% ở khâu chọn lọc, kiểm chứng, biên tập và dàn trang.",
      "Nhận diện yêu cầu đạo đức: kiểm tra thông tin, lưu ý quyền hình ảnh, minh bạch về phần AI hỗ trợ và chịu trách nhiệm với sản phẩm cuối."
    ],
    reflection: "AI giúp mở rộng phương án nội dung và hình ảnh nhưng không thay thế việc chọn lọc. Phần đóng góp cá nhân quan trọng ở khả năng kiểm chứng, chỉnh sửa cho đúng đối tượng và chịu trách nhiệm về thông tin được đưa vào infographic.",
    product: "Infographic 800 × 2000 px về quyền riêng tư và an toàn thông tin cho sinh viên.",
    tools: ["Google Gemini", "Microsoft Designer/DALL-E 3", "Canva AI"],
    illustration: "assets/thumb-bai-5.svg",
    illustrationAlt: "Tia sáng vàng và hình ảnh AI tạo sinh cho một infographic.",
    document: "docs/bai-5.docx"
  },
  {
    id: 6,
    title: "Sử dụng AI có trách nhiệm trong học tập và nghiên cứu",
    tags: ["Đạo đức AI", "Minh bạch", "Bảo vệ dữ liệu"],
    lead: "Đối chiếu chính sách AI của ĐHQGHN, HUST và FPTU; ghi nhật ký tương tác Gemini về chuyển đổi số bảo tồn di sản văn hóa Việt Nam.",
    takeaway: "Tư duy, kiểm chứng, minh bạch và bảo mật đặt giới hạn cho việc dùng AI.",
    objective: "Hình thành cách sử dụng AI minh bạch, có kiểm chứng và phù hợp quy định học thuật; chủ động bảo vệ dữ liệu và trách nhiệm với nội dung do mình nộp.",
    method: [
      "So sánh chính sách AI của ĐHQGHN, HUST và FPTU; lưu ý yêu cầu khai báo, giới hạn sử dụng và trách nhiệm của người học.",
      "Ghi nhật ký tương tác Google Gemini về chuyển đổi số trong bảo tồn di sản văn hóa Việt Nam; phân biệt nội dung AI gợi ý với thông tin đã kiểm chứng.",
      "Đối chiếu thông tin bằng nguồn phù hợp, không nhập dữ liệu nhạy cảm và tuân thủ quy định của giảng viên.",
      "Tổng hợp bộ 6 nguyên tắc cá nhân thành infographic minh họa."
    ],
    results: [
      "Bảng đối chiếu chính sách AI của ĐHQGHN, HUST và FPTU.",
      "Nhật ký tương tác Gemini về chuyển đổi số bảo tồn di sản văn hóa Việt Nam.",
      "Infographic minh họa bộ 6 nguyên tắc sử dụng AI cá nhân."
    ],
    principles: [
      "Tư duy trước – AI sau",
      "Không sao chép nguyên văn",
      "Kiểm chứng chéo 100%",
      "Minh bạch tuyệt đối",
      "Bảo mật dữ liệu",
      "Tuân thủ quy định giảng viên"
    ],
    reflection: "Sử dụng AI có trách nhiệm bắt đầu từ việc tự suy nghĩ trước khi hỏi, kiểm tra chéo trước khi tin và công khai khi có AI hỗ trợ. Em xem bảo mật dữ liệu, quy định của giảng viên và trách nhiệm với sản phẩm cuối là những giới hạn không thể bỏ qua.",
    product: "Bảng so sánh chính sách, nhật ký Gemini và infographic 6 nguyên tắc cá nhân.",
    tools: ["Google Gemini"],
    illustration: "assets/thumb-bai-6.svg",
    illustrationAlt: "Chip AI nằm trong khiên, biểu trưng cho sử dụng AI có trách nhiệm.",
    document: "docs/bai-6.docx"
  }
];

const pages = [
  { index: 0, title: "Bìa" },
  { index: 1, title: "Lời mở đầu" },
  ...projects.map(project => ({ index: project.id + 1, title: `Bài 0${project.id} · ${project.title}` })),
  { index: 8, title: "Tổng quan & Lời kết" }
];

const courseTitle = "Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo";
const allTools = [...new Set(projects.flatMap(project => project.tools))];
const stage = document.querySelector("#page-stage");
const printBook = document.querySelector("#print-book");
const pageIndicator = document.querySelector("#page-indicator");
const previousLink = document.querySelector("#page-previous");
const nextLink = document.querySelector("#page-next");
const tocDrawer = document.querySelector("#toc-drawer");
const drawerBackdrop = document.querySelector("#drawer-backdrop");
const tocOpenButton = document.querySelector("#toc-open");
const tocCloseButton = document.querySelector("#toc-close");
const tocList = document.querySelector("#toc-list");
const themeButton = document.querySelector("#theme-toggle");
const musicButton = document.querySelector("#music-toggle");
tocDrawer.inert = true;
printBook.inert = true;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

document.addEventListener("error", event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.getAttribute("src")?.startsWith("assets/")) return;

  const illustration = image.closest(".project-illustration");
  if (illustration) {
    illustration.remove();
    return;
  }

  image.hidden = true;
  const tocVisual = image.closest(".toc-visual");
  if (tocVisual) tocVisual.hidden = true;
}, true);

function pageDecoration() {
  return `<svg class="page-decoration" viewBox="0 0 760 790" preserveAspectRatio="none" role="presentation" aria-hidden="true" focusable="false">
    <g class="decoration-frame">
      <rect class="frame-outer" x="9" y="9" width="742" height="772" rx="18"/>
      <rect class="frame-inner" x="16" y="16" width="728" height="758" rx="13"/>
      <g class="frame-arch">
        <path d="M28 91V45Q28 28 45 28h45m642 63V45q0-17-17-17h-45M28 699v46q0 17 17 17h45m642-63v46q0 17-17 17h-45"/>
        <path d="M42 91V48q0-6 6-6h42m622 49V48q0-6-6-6h-42M42 699v43q0 6 6 6h42m622-49v43q0 6-6 6h-42"/>
      </g>
      <g class="frame-ribbon" transform="translate(23 23)">
        <path d="M0 0C8-7 18-7 25 0c-8 1-13 6-15 14L4 10-2 18-7 11C0 7 2 3 0 0z"/>
      </g>
      <g class="frame-ribbon" transform="translate(737 23) scale(-1 1)">
        <path d="M0 0C8-7 18-7 25 0c-8 1-13 6-15 14L4 10-2 18-7 11C0 7 2 3 0 0z"/>
      </g>
      <g class="frame-ribbon" transform="translate(23 767) scale(1 -1)">
        <path d="M0 0C8-7 18-7 25 0c-8 1-13 6-15 14L4 10-2 18-7 11C0 7 2 3 0 0z"/>
      </g>
      <g class="frame-ribbon" transform="translate(737 767) scale(-1 -1)">
        <path d="M0 0C8-7 18-7 25 0c-8 1-13 6-15 14L4 10-2 18-7 11C0 7 2 3 0 0z"/>
      </g>
      <g class="frame-blossom" transform="translate(172 18)">
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(90)"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(180)"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(270)"/>
        <circle class="frame-flower-center" r="1.8"/>
      </g>
      <g class="frame-blossom" transform="translate(380 18)">
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(90)"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(180)"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(270)"/>
        <circle class="frame-flower-center" r="1.8"/>
      </g>
      <g class="frame-blossom" transform="translate(588 18)">
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(90)"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(180)"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(270)"/>
        <circle class="frame-flower-center" r="1.8"/>
      </g>
      <g class="frame-blossom" transform="translate(172 772)">
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(90)"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(180)"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(270)"/>
        <circle class="frame-flower-center" r="1.8"/>
      </g>
      <g class="frame-blossom" transform="translate(380 772)">
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(90)"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(180)"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(270)"/>
        <circle class="frame-flower-center" r="1.8"/>
      </g>
      <g class="frame-blossom" transform="translate(588 772)">
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(90)"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(180)"/>
        <path d="M0 0C-4-3-4-7 0-9 4-7 4-3 0 0z" transform="rotate(270)"/>
        <circle class="frame-flower-center" r="1.8"/>
      </g>
      <g class="frame-star">
        <path d="M0-5C1-1 1-1 5 0 1 1 1 1 0 5-1 1-1 1-5 0-1-1-1-1 0-5z" transform="translate(86 18)"/>
        <path d="M0-5C1-1 1-1 5 0 1 1 1 1 0 5-1 1-1 1-5 0-1-1-1-1 0-5z" transform="translate(294 18)"/>
        <path d="M0-5C1-1 1-1 5 0 1 1 1 1 0 5-1 1-1 1-5 0-1-1-1-1 0-5z" transform="translate(466 18)"/>
        <path d="M0-5C1-1 1-1 5 0 1 1 1 1 0 5-1 1-1 1-5 0-1-1-1-1 0-5z" transform="translate(674 18)"/>
        <path d="M0-5C1-1 1-1 5 0 1 1 1 1 0 5-1 1-1 1-5 0-1-1-1-1 0-5z" transform="translate(86 772)"/>
        <path d="M0-5C1-1 1-1 5 0 1 1 1 1 0 5-1 1-1 1-5 0-1-1-1-1 0-5z" transform="translate(294 772)"/>
        <path d="M0-5C1-1 1-1 5 0 1 1 1 1 0 5-1 1-1 1-5 0-1-1-1-1 0-5z" transform="translate(466 772)"/>
        <path d="M0-5C1-1 1-1 5 0 1 1 1 1 0 5-1 1-1 1-5 0-1-1-1-1 0-5z" transform="translate(674 772)"/>
      </g>
      <g class="frame-leaf">
        <path d="M0 0C7-7 15-7 20 0 13 7 6 7 0 0z" transform="translate(19 165) rotate(-25 10 0)"/>
        <path d="M0 0C7-7 15-7 20 0 13 7 6 7 0 0z" transform="translate(19 362) rotate(25 10 0)"/>
        <path d="M0 0C7-7 15-7 20 0 13 7 6 7 0 0z" transform="translate(19 559) rotate(-25 10 0)"/>
        <path d="M0 0C7-7 15-7 20 0 13 7 6 7 0 0z" transform="translate(721 165) rotate(155 10 0)"/>
        <path d="M0 0C7-7 15-7 20 0 13 7 6 7 0 0z" transform="translate(721 362) rotate(205 10 0)"/>
        <path d="M0 0C7-7 15-7 20 0 13 7 6 7 0 0z" transform="translate(721 559) rotate(155 10 0)"/>
      </g>
    </g>
    <g class="decoration-clouds">
      <path d="M3 14c-2-1-3-3-3-5 0-4 3-6 7-6 2-3 5-4 9-3 4 0 7 3 8 6 5-1 9 2 9 7 0 1-.3 1.5-.7 2H3z"/>
      <path d="M728 14c-2-1-3-3-3-5 0-4 3-6 7-6 2-3 5-4 9-3 4 0 7 3 8 6 5-1 9 2 9 7 0 1-.3 1.5-.7 2H728z"/>
      <path d="M688 765c-2-1-3-3-3-5 0-4 3-6 7-6 2-3 5-4 9-3 4 0 7 3 8 6 5-1 9 2 9 7 0 1-.3 1.5-.7 2h-29z"/>
    </g>
    <g class="decoration-branch">
      <path class="branch-stem" d="M16 68c13 66-8 122 4 186s-9 123 3 187-10 122 1 188 0 76 2 91"/>
      <path class="branch-leaf" d="M19 142C8 136 4 127 4 116c12 2 19 10 15 26z"/>
      <path class="branch-leaf" d="M18 188c5-8 10-9 16-6-4 8-9 11-16 6z"/>
      <path class="branch-leaf" d="M21 265C9 261 3 253 1 242c12 0 20 7 20 23z"/>
      <path class="branch-leaf" d="M20 314c5-8 10-9 16-5-4 8-9 10-16 5z"/>
      <path class="branch-leaf" d="M23 390c-12-4-18-12-20-23 12 0 20 7 20 23z"/>
      <path class="branch-leaf" d="M22 438c5-8 10-9 16-5-4 8-9 10-16 5z"/>
      <path class="branch-leaf" d="M22 514c-12-4-18-12-19-23 12 0 19 7 19 23z"/>
      <path class="branch-leaf" d="M23 562c5-8 10-9 16-5-4 8-9 10-16 5z"/>
      <path class="branch-leaf" d="M25 639c-12-3-19-11-21-22 12-1 20 6 21 22z"/>
      <path class="branch-leaf" d="M25 687c5-8 10-9 16-5-4 8-9 10-16 5z"/>
      <path class="branch-vein" d="M19 142Q10 132 4 116m-1 172Q9 278 18 188m-16 77Q9 255 1 242m-1 118Q9 331 20 314m-17 76Q11 382 3 367m-1 71Q11 425 22 438m-19 76Q10 506 3 491m0 71Q12 549 23 562m-19 77Q13 631 4 617m-1 70Q17 676 25 687"/>
    </g>
  </svg>`;
}

function currentPageIndex() {
  const match = window.location.hash.match(/^#trang-(\d)$/);
  if (!match) return 0;
  const index = Number(match[1]);
  return index >= 0 && index <= 8 ? index : 0;
}

function coverPage() {
  const coverProjectLinks = projects.map(project => {
    const pageIndex = project.id + 1;
    const isViewed = viewedPages.has(pageIndex);
    return `<a class="cover-project-card" href="#trang-${pageIndex}">
      <span class="cover-project-number">0${project.id}</span>
      <span class="cover-project-copy">
        <strong class="cover-project-title">${escapeHtml(project.title)}</strong>
        <span class="cover-project-tools">${escapeHtml(project.tools.join(" · "))}</span>
      </span>
      <span class="cover-project-check"${isViewed ? ' aria-label="Đã xem"' : ' aria-hidden="true"'}>${isViewed ? "✓" : ""}</span>
    </a>`;
  }).join("");
  return `<article class="page-sheet cover-page">
    ${pageDecoration()}
    <div class="cover-content">
      <div class="cover-intro">
        <span class="cover-monogram" aria-hidden="true"><img src="assets/label-cover.svg" alt=""><span>LC</span></span>
        <div class="eyebrow vintage-label plain-label">HỒ SƠ HỌC TẬP</div>
        <h1 class="cover-title">Digital<br>Portfolio</h1>
        <p class="cover-subtitle course-label">${escapeHtml(courseTitle)}</p>
        <div class="cover-rule"></div>
        <section class="student-card" aria-label="Thông tin sinh viên">
          <div class="student-field"><span>Họ và tên</span><strong>Hà Thị Linh Chi</strong></div>
          <div class="student-field"><span>Mã số sinh viên</span><strong>25031167</strong></div>
          <div class="student-field"><span>Lớp</span><strong>K70 Nhật Bản học</strong></div>
          <div class="student-field course-code-field"><span>Mã lớp học phần</span><strong>VNU1001 QHX1</strong></div>
          <div class="student-field"><span>Đơn vị</span><strong>USSH - ĐHQGHN</strong></div>
        </section>
      </div>
      <nav class="cover-project-grid" aria-label="Sáu bài thực hành">
        ${coverProjectLinks}
      </nav>
      <div class="cover-actions">
        <a class="primary-button" href="#trang-1">Lật mở Portfolio <span aria-hidden="true">→</span></a>
      </div>
      <div class="cover-footnote"><span>Hà Thị Linh Chi · 25031167</span><span>01 / 09</span></div>
    </div>
  </article>`;
}

function openingPage() {
  return `<article class="page-sheet">
    ${pageDecoration()}
    <div class="page-kicker"><span class="eyebrow">TRANG 01 · LỜI MỞ ĐẦU</span><span>Hà Thị Linh Chi</span></div>
    <h1 class="opening-title">Nhật Bản học qua lăng kính công nghệ số.</h1>
    <p class="opening-lead">Mình là Hà Thị Linh Chi, sinh viên lớp K70 Nhật Bản học, Trường Đại học Khoa học Xã hội và Nhân văn - ĐHQGHN. Mình yêu thích công nghệ số và học thuật, đặc biệt là cách những công cụ mới có thể hỗ trợ quá trình tìm hiểu, tổ chức kiến thức và chia sẻ điều mình học được.</p>
    <section class="text-section">
      <h3>Mục tiêu học tập</h3>
      <p>Qua học phần ${escapeHtml(courseTitle)}, mình đặt mục tiêu sử dụng công cụ số thành thạo hơn, tìm kiếm và đánh giá thông tin có căn cứ, cộng tác hiệu quả, đồng thời biết sử dụng trí tuệ nhân tạo một cách chủ động, minh bạch và có trách nhiệm.</p>
    </section>
    <section class="text-section">
      <h3>Cách đọc portfolio</h3>
      <ol class="reading-steps">
        <li>Đi từ bìa đến lời mở đầu để biết thông tin và mục tiêu học tập.</li>
        <li>Mở từng bài thực hành trong mục lục hoặc dùng nút phân trang bên dưới.</li>
        <li>Mở hoặc tải báo cáo gốc từ thư mục docs để xem chi tiết từng bài.</li>
        <li>Khép lại bằng trang tổng quan, trải nghiệm và lời kết.</li>
      </ol>
    </section>
    <section class="text-section">
      <h3>Học phần</h3>
      <p>${escapeHtml(courseTitle)} · Mã lớp học phần: <span class="course-chip">VNU1001 QHX1</span> · Trường Đại học Khoa học Xã hội và Nhân văn (USSH) - ĐHQGHN.</p>
    </section>
  </article>`;
}

function renderList(items, ordered) {
  const tag = ordered ? "ol" : "ul";
  const className = ordered ? "" : ' class="result-list"';
  return `<${tag}${className}>${items.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</${tag}>`;
}

function previewText(value, limit = 86) {
  const text = String(value).trim();
  if (text.length <= limit) return text;
  const excerpt = text.slice(0, limit);
  const wordBoundary = excerpt.lastIndexOf(" ");
  return `${excerpt.slice(0, wordBoundary > 0 ? wordBoundary : limit).trimEnd()}…`;
}

function renderDetailCard(projectId, renderId, key, title, preview, content, className = "") {
  const panelId = `${renderId}-project-${projectId}-${key}`;
  return `<section class="content-card ${className}" id="${panelId}" data-section-panel="${key}">
    <button class="content-card-toggle" type="button" aria-expanded="true" aria-controls="${panelId}-body">
      <span class="content-card-title" role="heading" aria-level="3">${escapeHtml(title)}</span>
      <span class="card-teaser">${escapeHtml(preview)}</span>
      <span class="details-prompt"><span class="details-open-label">Xem chi tiết</span><span class="details-close-label">Thu gọn</span></span>
    </button>
    <div class="content-card-body" id="${panelId}-body">${content}</div>
  </section>`;
}

function renderProject(project, renderId = "live") {
  const kpis = [
    { label: "Bài thực hành", value: `0${project.id}` },
    { label: "Công cụ chính", value: project.tools.join(" · ") },
    ...(project.contribution ? [
      { label: "AI tham gia", value: project.contribution.ai },
      { label: "Cá nhân", value: project.contribution.personal }
    ] : [])
  ];
  const kpiMarkup = kpis.map(item => `<div class="project-kpi">
    <span class="kpi-label">${escapeHtml(item.label)}</span>
    <strong class="kpi-value">${escapeHtml(item.value)}</strong>
  </div>`).join("");
  const sections = [
    {
      key: "objective",
      title: "Mục tiêu",
      preview: project.objective,
      content: `<p class="project-summary-callout"><strong>ĐIỂM CỐT LÕI</strong> · ${escapeHtml(project.takeaway)}</p><p class="project-summary">${escapeHtml(project.lead)}</p><p>${escapeHtml(project.objective)}</p>`
    },
    {
      key: "method",
      title: "Cách thực hiện",
      preview: project.method[0],
      content: renderList(project.method, true)
    },
    {
      key: "results",
      title: "Kết quả",
      preview: project.results[0],
      content: `${renderList(project.results, false)}${project.principles
        ? `<h3 class="principles-heading">6 nguyên tắc cá nhân</h3>${renderList(project.principles, true)}`
        : ""}`
    },
    {
      key: "reflection",
      title: "Điều mình rút ra",
      preview: project.takeaway,
      content: `<p>${escapeHtml(project.reflection)}</p>`,
      className: "reflection-card"
    }
  ];
  const sectionMarkup = sections.map(section => renderDetailCard(
    project.id,
    renderId,
    section.key,
    section.title,
    previewText(section.preview),
    section.content,
    section.className || ""
  )).join("");
  return `<article class="page-sheet project-page" data-project-id="${project.id}">
    ${pageDecoration()}
    <div class="project-left">
      <div class="page-kicker project-kicker"><span class="eyebrow">TRANG 0${project.id + 1} · BÀI 0${project.id}</span><span>Hà Thị Linh Chi</span></div>
      <header class="project-heading">
        <span class="project-stamp"><span class="number-badge" aria-label="Bài ${project.id}">0${project.id}</span></span>
        <div><h1 class="project-title">${escapeHtml(project.title)}</h1><div class="tag-list">${project.tags.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div></div>
      </header>
      <figure class="project-illustration">
        <img src="${escapeHtml(project.illustration)}" alt="${escapeHtml(project.illustrationAlt)}" width="800" height="300" loading="lazy" decoding="async">
      </figure>
      <div class="project-kpis" aria-label="Điểm nổi bật">${kpiMarkup}</div>
      <div class="report-actions" data-report-project="${project.id}">
        <a class="report-link" href="${escapeHtml(project.document)}" target="_blank" rel="noopener">Xem bài làm ↗</a>
        <a class="report-link" href="${escapeHtml(project.document)}" download="bai-${project.id}.docx">Tải bài làm ↓</a>
      </div>
    </div>
    <section class="project-right" aria-label="Nội dung bài thực hành">
      <aside class="tldr-callout" aria-label="Điểm cốt lõi">
        <span class="tldr-label"><span aria-hidden="true">✦</span> ĐIỂM CỐT LÕI</span>
        <p>${escapeHtml(project.takeaway)}</p>
      </aside>
      <div class="project-sections">
        ${sectionMarkup}
      </div>
    </section>
  </article>`;
}

function summaryPage() {
  const reportCount = projects.filter(project => Boolean(project.document)).length;
  const productRows = projects.map(project => `<li>
    <span class="product-number">0${project.id}</span>
    <span><a href="#trang-${project.id + 1}">${escapeHtml(project.product)}</a></span>
  </li>`).join("");
  const tools = allTools.map(tool => `<span class="tool-chip">${escapeHtml(tool)}</span>`).join("");
  return `<article class="page-sheet">
    ${pageDecoration()}
    <div class="page-kicker"><span class="eyebrow">TRANG 08 · TỔNG QUAN & LỜI KẾT</span><span>Hà Thị Linh Chi</span></div>
    <header class="summary-heading">
      <div class="eyebrow">NHÌN LẠI HÀNH TRÌNH</div>
      <h1 class="summary-title">Học hỏi, thực hành,<br>và sử dụng có trách nhiệm.</h1>
      <p class="summary-intro">Tổng hợp sản phẩm, công cụ và những điều mình rút ra sau sáu bài thực hành.</p>
      <p class="summary-identity">Hà Thị Linh Chi · MSSV 25031167 · K70 Nhật Bản học · VNU1001 QHX1 · USSH - ĐHQGHN</p>
    </header>
    <section class="stat-grid" aria-label="Thống kê portfolio">
      <div class="stat-card"><span class="stat-value">${projects.length}</span><span class="stat-label">Bài thực hành</span></div>
      <div class="stat-card"><span class="stat-value">${allTools.length}</span><span class="stat-label">Công cụ số & AI</span></div>
      <div class="stat-card"><span class="stat-value">${pages.length}</span><span class="stat-label">Trang portfolio</span></div>
      <div class="stat-card"><span class="stat-value">${reportCount}</span><span class="stat-label">Báo cáo gốc</span></div>
    </section>
    <section class="summary-section"><h3>Sản phẩm từng bài</h3><ol class="product-list">${productRows}</ol></section>
    <section class="summary-section"><h3>Công cụ số & AI</h3><div class="tool-chips">${tools}</div></section>
    <section class="summary-section">
      <h3>Trải nghiệm & thách thức</h3>
      <p class="summary-copy">Tự xây dựng portfolio bằng HTML, CSS và JavaScript trên VS Code giúp mình gắn nội dung môn học với việc tạo sản phẩm số. Quy trình VS Code → GitHub → Netlify là một trải nghiệm mới: cần tổ chức nội dung, kiểm tra đường dẫn và bảo đảm các trang hiển thị dễ đọc. Thách thức lớn nhất là giữ giao diện nhất quán, điều hướng rõ ràng và thể hiện quá trình học tập thay vì chỉ liệt kê công cụ.</p>
      <p class="summary-copy">Sáu bài thực hành giúp mình rèn kỹ năng quản lý tệp, đánh giá nguồn, viết prompt, cộng tác, sáng tạo nội dung và cân nhắc trách nhiệm khi dùng AI. Mình muốn tiếp tục học với sự tò mò, kiểm chứng thông tin và chủ động chịu trách nhiệm cho sản phẩm của mình.</p>
      <button class="primary-button print-button" type="button" data-print>Xuất PDF <span aria-hidden="true">↗</span></button>
    </section>
  </article>`;
}

function renderPrintBook() {
  printBook.innerHTML = [
    coverPage(),
    openingPage(),
    ...projects.map(project => renderProject(project, "print")),
    summaryPage()
  ].join("");
  printBook.querySelectorAll(".content-card-toggle").forEach(toggle => {
    toggle.setAttribute("aria-expanded", "true");
    toggle.nextElementSibling.hidden = false;
  });
}

function pageMarkup(index) {
  if (index === 0) return coverPage();
  if (index === 1) return openingPage();
  if (index >= 2 && index <= 7) return renderProject(projects[index - 2]);
  return summaryPage();
}

function renderCurrentPage() {
  const index = currentPageIndex();
  stage.innerHTML = pageMarkup(index);
  markPageViewed(index);
  stage.dataset.pageIndex = String(index);
  pageIndicator.textContent = `Trang ${index + 1} / ${pages.length}`;
  setPaginationLink(previousLink, index - 1, index === 0);
  setPaginationLink(nextLink, index + 1, index === pages.length - 1);
  document.title = `${pages[index].title} | Hà Thị Linh Chi`;
  document.querySelectorAll(".toc-link").forEach(link => {
    if (Number(link.dataset.page) === index) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  window.scrollTo({ top: 0, behavior: "auto" });
}

function setPaginationLink(link, targetPage, disabled) {
  link.href = `#trang-${Math.max(0, Math.min(8, targetPage))}`;
  link.classList.toggle("disabled", disabled);
  link.setAttribute("aria-disabled", String(disabled));
  if (disabled) link.tabIndex = -1;
  else link.removeAttribute("tabindex");
}

const viewedPagesStorageKey = "linhchi-viewed-pages";

function readViewedPages() {
  try {
    const storedPages = localStorage.getItem(viewedPagesStorageKey);
    if (storedPages === null) return new Set();

    const parsedPages = JSON.parse(storedPages);
    if (!Array.isArray(parsedPages)) {
      console.warn("Tiến độ trang đã lưu không hợp lệ.");
      return new Set();
    }
    return new Set(parsedPages.filter(index => Number.isInteger(index) && index >= 0 && index < pages.length));
  } catch (error) {
    console.warn("Không đọc được tiến độ portfolio đã lưu.", error);
    return new Set();
  }
}

let viewedPages = readViewedPages();
function markPageViewed(index) {
  if (!viewedPages.has(index)) {
    viewedPages.add(index);
    try {
      localStorage.setItem(viewedPagesStorageKey, JSON.stringify([...viewedPages]));
    } catch (error) {
      console.warn("Không lưu được tiến độ portfolio.", error);
    }
  }
  updateProgress();
}

function updateProgress() {
  const count = viewedPages.size;
  const progressTrack = document.querySelector(".progress-track");
  document.querySelector("#progress-count").textContent = `Đã xem ${count}/${pages.length} trang`;
  document.querySelector("#progress-fill").style.width = `${count / pages.length * 100}%`;
  progressTrack.setAttribute("aria-valuemax", String(pages.length));
  progressTrack.setAttribute("aria-valuenow", String(count));
  document.querySelectorAll(".toc-check").forEach(check => {
    const pageIndex = Number(check.closest(".toc-link").dataset.page);
    const isViewed = viewedPages.has(pageIndex);
    check.textContent = isViewed ? "✓" : "";
    check.setAttribute("aria-label", isViewed ? "Đã xem" : "Chưa xem");
  });
}

function renderToc() {
  const links = pages.map(page => {
    const project = projects.find(item => item.id === page.index - 1);
    const visual = project
      ? `<img class="toc-thumb" src="${escapeHtml(project.illustration)}" alt="" width="36" height="24" loading="lazy" decoding="async">`
      : '<span class="toc-symbol" aria-hidden="true">✦</span>';
    return `<a class="toc-link" href="#trang-${page.index}" data-page="${page.index}">
      <span class="toc-visual">${visual}</span>
      <span class="toc-index">${String(page.index).padStart(2, "0")}</span>
      <span class="toc-title">${escapeHtml(page.title)}</span>
      <span class="toc-check" aria-label="Chưa xem"></span>
    </a>`;
  }).join("");
  tocList.innerHTML = links;
  updateProgress();
}

let previousFocus;
let drawerTimeout;
function openDrawer() {
  window.clearTimeout(drawerTimeout);
  previousFocus = document.activeElement;
  drawerBackdrop.hidden = false;
  tocDrawer.inert = false;
  requestAnimationFrame(() => tocDrawer.classList.add("is-open"));
  tocDrawer.setAttribute("aria-hidden", "false");
  tocOpenButton.setAttribute("aria-expanded", "true");
  tocCloseButton.focus();
}
function closeDrawer(restoreFocus) {
  if (restoreFocus && previousFocus instanceof HTMLElement) previousFocus.focus();
  else stage.focus({ preventScroll: true });
  tocDrawer.classList.remove("is-open");
  tocDrawer.setAttribute("aria-hidden", "true");
  tocDrawer.inert = true;
  tocOpenButton.setAttribute("aria-expanded", "false");
  drawerTimeout = window.setTimeout(() => { drawerBackdrop.hidden = true; }, 270);
}

function handleHashChange() {
  renderCurrentPage();
}

window.addEventListener("hashchange", handleHashChange);
window.addEventListener("beforeprint", renderPrintBook);
window.addEventListener("afterprint", () => printBook.replaceChildren());
if (!/^#trang-[0-8]$/.test(window.location.hash)) {
  history.replaceState(null, "", "#trang-0");
}
renderToc();
renderCurrentPage();

stage.addEventListener("click", event => {
  if (!(event.target instanceof Element)) return;
  const detailToggle = event.target.closest(".content-card-toggle");
  if (detailToggle) {
    const isExpanded = detailToggle.getAttribute("aria-expanded") !== "true";
    detailToggle.setAttribute("aria-expanded", String(isExpanded));
    document.getElementById(detailToggle.getAttribute("aria-controls")).hidden = !isExpanded;
  }
});

function updateThemeButton() {
  const isDark = document.body.dataset.theme === "dark";
  document.querySelector("#theme-label").textContent = isDark ? "Tối" : "Sáng";
  themeButton.setAttribute("aria-label", isDark ? "Bật chế độ sáng" : "Bật chế độ tối");
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#1d1613" : "#f7eed8";
}
if (localStorage.getItem("linhchi-theme") === "dark") document.body.dataset.theme = "dark";
updateThemeButton();
themeButton.addEventListener("click", () => {
  const isDark = document.body.dataset.theme !== "dark";
  if (isDark) document.body.dataset.theme = "dark";
  else delete document.body.dataset.theme;
  localStorage.setItem("linhchi-theme", isDark ? "dark" : "light");
  updateThemeButton();
});

tocOpenButton.addEventListener("click", openDrawer);
tocCloseButton.addEventListener("click", () => closeDrawer(true));
drawerBackdrop.addEventListener("click", () => closeDrawer(true));
tocList.addEventListener("click", event => {
  if (event.target.closest("a")) closeDrawer(false);
});

document.addEventListener("click", event => {
  if (event.target.closest("[data-print]")) window.print();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (tocDrawer.classList.contains("is-open")) closeDrawer(true);
    return;
  }
  if (event.altKey || event.ctrlKey || event.metaKey || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  const target = event.target;
  if (target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(target.tagName))) return;
  const nextPage = currentPageIndex() + (event.key === "ArrowRight" ? 1 : -1);
  if (nextPage < 0 || nextPage > 8) return;
  event.preventDefault();
  window.location.hash = `trang-${nextPage}`;
});

let audioElement;
let audioContext;
let ambientGain;
let musicPlaying = false;
let audioAvailability;

function setMusicState(playing, trackName) {
  musicPlaying = playing;
  document.querySelector("#music-label").textContent = playing ? "Tạm dừng" : "Nhạc";
  musicButton.setAttribute("aria-label", playing ? "Tạm dừng nhạc" : "Phát nhạc");
  musicButton.querySelector(".track-name").textContent = trackName;
  document.body.classList.toggle("music-playing", playing);
}

async function startAmbient() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    setMusicState(false, "Không khả dụng");
    return;
  }
  if (!audioContext) {
    audioContext = new AudioContextClass();
    ambientGain = audioContext.createGain();
    ambientGain.gain.value = 0.025;
    ambientGain.connect(audioContext.destination);
    const lowTone = audioContext.createOscillator();
    const highTone = audioContext.createOscillator();
    const highGain = audioContext.createGain();
    lowTone.type = "sine";
    lowTone.frequency.value = 130.81;
    highTone.type = "sine";
    highTone.frequency.value = 196;
    highGain.gain.value = 0.35;
    lowTone.connect(ambientGain);
    highTone.connect(highGain);
    highGain.connect(ambientGain);
    lowTone.start();
    highTone.start();
  }
  try {
    await audioContext.resume();
    setMusicState(true, "Ambient synth");
  } catch (error) {
    console.error("Không thể phát âm thanh nền.", error);
    setMusicState(false, "Không khả dụng");
  }
}

async function startMusic() {
  if (audioElement) {
    try {
      await audioElement.play();
      setMusicState(true, "BGM");
      return;
    } catch (error) {
      if (error.name !== "NotAllowedError" && error.name !== "NotSupportedError") throw error;
      audioElement = null;
    }
  }
  if (audioAvailability === undefined) {
    try {
      const response = await fetch("assets/audio/bgm.mp3", { method: "HEAD" });
      audioAvailability = response.ok;
    } catch (error) {
      console.warn("Không kiểm tra được tệp nhạc nền; sẽ dùng ambient synth.", error);
      audioAvailability = false;
    }
  }
  if (audioAvailability) {
    audioElement = new Audio("assets/audio/bgm.mp3");
    audioElement.loop = true;
    audioElement.preload = "none";
    try {
      await audioElement.play();
      setMusicState(true, "BGM");
      return;
    } catch (error) {
      if (error.name !== "NotAllowedError" && error.name !== "NotSupportedError") {
        console.warn("Không phát được tệp nhạc nền; sẽ dùng ambient synth.", error);
      }
      audioElement = null;
    }
  }
  await startAmbient();
}

musicButton.addEventListener("click", async () => {
  if (musicPlaying) {
    if (audioElement) audioElement.pause();
    if (audioContext) await audioContext.suspend();
    setMusicState(false, audioElement ? "BGM" : "Ambient");
    return;
  }
  await startMusic();
});
