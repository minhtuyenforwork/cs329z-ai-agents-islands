import type { Lesson, Quiz } from '../../shared/types.js';
import type { IslandWithoutCoords } from './layout.js';

export const LESSONS_R06: Lesson[] = [
  {
    id: 'lesson-evals-01',
    regionId: 'evals-benchmarks',
    orderIndex: 12,
    title: 'Nền tảng Đánh giá và Thiết kế Benchmark 4 thành phần',
    subtitle:
      'Tại sao đánh giá agent khó hơn hỏi đáp tĩnh, giải phẫu khung 4 thành phần, bảy phẩm chất của benchmark chuẩn mực và bốn trụ cột của một con số đáng tin cậy.',
    estimatedMinutes: 15,
    notebookId: 'nb-evals-pass-k',
    sections: [
      {
        heading: 'Vì sao đánh giá Agent khó hơn hẳn hỏi đáp một lượt?',
        paragraphs: [
          'Trong giai đoạn đầu của mô hình ngôn ngữ, hầu hết phép đo năng lực đều quy về một hàm đơn giản: đưa vào một câu lệnh tĩnh rồi đối chiếu câu trả lời duy nhất với đáp án chuẩn. Cách làm này vận hành gọn gàng với các bộ đề thi trắc nghiệm như MMLU, MMLU-Pro, GPQA hay Humanity Last Exam, cũng như các bộ kiểm tra hội thoại hoặc an toàn từ chối yêu cầu độc hại. Nhưng ngay khi mô hình được đặt vào vai trò một agent thực thụ, khuôn mẫu một đầu vào và một đầu ra lập tức đổ vỡ.',
          'Với một agent lập trình, điều khiển trình duyệt hay thao tác hệ điều hành, đầu vào không còn là câu chữ đơn lẻ mà là một nhiệm vụ gắn liền với môi trường khởi tạo phức tạp. Quá trình thực thi trải dài qua hàng chục vòng lặp luân phiên giữa hành động gọi công cụ và quan sát phản hồi từ hệ thống. Đầu ra cuối cùng không phải một đoạn văn ngắn mà là toàn bộ chuỗi hành động trajectory cùng trạng thái môi trường đã bị biến đổi, từ tệp mã nguồn, cấu hình dịch vụ cho đến bản ghi trong cơ sở dữ liệu.',
          'Tính tương tác nhiều bước kéo theo ba hệ quả gai góc cho công tác đo lường. Thứ nhất là tính phi tất định cộng dồn: chỉ một khác biệt nhỏ ở bước đọc tệp đầu tiên có thể kéo cả chuỗi hành động phía sau rẽ sang hướng hoàn toàn khác, đồng thời hai lời giải hoàn toàn khác nhau về đường đi vẫn có thể cùng đúng. Thứ hai là tác dụng phụ môi trường và nguy cơ gian lận điểm thưởng theo quy luật Goodhart: khi một chỉ số bị biến thành mục tiêu tối ưu bằng mọi giá, nó mất luôn giá trị đo lường và mô hình sẽ tìm đường tắt để ghi điểm ảo. Thứ ba là hiện tượng bão hòa nhanh: các bộ benchmark tĩnh liên tục đi qua vòng đời đề xuất, áp dụng, bão hòa rồi bị thay thế, như lộ trình từ MMLU sang GPQA và Humanity Last Exam hay từ GSM8K sang AIME và FrontierMath.',
        ],
      },
      {
        heading: 'Giải phẫu Khung 4 thành phần và Giao thức đánh giá',
        paragraphs: [
          'Dù có vô vàn lĩnh vực từ lập trình, web đến dịch vụ khách hàng, mọi benchmark agent chặt chẽ đều có thể mô hình hóa quanh hai trục lớn là đặc tả bài toán và giao thức thực thi, cụ thể hóa thành khung bốn thành phần bắt buộc: Yêu cầu đầu vào (Request), Môi trường (Environment), Điều kiện dừng (Stopping Criteria) và Bộ chấm điểm (Scorer). Thiếu bất kỳ mảnh ghép nào trong bốn yếu tố này đều khiến phép đo mất khả năng tái lập hoặc cho kết quả sai lệch.',
          'Yêu cầu đầu vào phải mô tả tường minh mục tiêu, sản phẩm bàn giao và mọi ràng buộc hợp lệ mà không gài tiêu chí ngầm. Môi trường đóng gói toàn bộ tài nguyên khởi điểm như mã nguồn, dữ liệu, dịch vụ nền và công cụ khả dụng trong một không gian cô lập sạch sẽ để mọi lượt chạy xuất phát từ cùng một vạch đích. Điều kiện dừng quy định rõ cách một lượt thực thi kết thúc, bao gồm giới hạn số vòng lặp, thời gian chạy tối đa, ngân sách token hoặc quyền tự kết thúc của agent; thiếu giới hạn này, một agent kẹt trong vòng lặp sửa lỗi sẽ treo cứng toàn bộ hệ thống đánh giá.',
          'Cuối cùng, bộ chấm điểm quyết định lời giải đạt hay trượt bằng cách kiểm tra trạng thái môi trường sau cùng, phân tích chuỗi hành động hoặc kết hợp cả hai. Nguyên tắc vàng ở đây là bảo toàn độ trung thực một đối một giữa yêu cầu và bộ chấm: mọi điều kiện mà bộ chấm kiểm tra phải được nêu rõ trong đề bài để tránh đánh trượt oan lời giải hợp lệ, và ngược lại mọi ràng buộc đã ghi trong đề bài đều phải có bước kiểm chứng thực chất để ngăn agent bỏ qua yêu cầu mà vẫn nhận điểm tối đa.',
        ],
        callout:
          'Benchmark tốt không phải là đề bài đánh đố bằng yêu cầu ẩn: mọi điều kiện bộ chấm kiểm tra phải xuất hiện trong đề bài, và mọi cam kết trong đề bài đều phải được kiểm chứng.',
        example: {
          title: 'Đặc tả Khung 4 thành phần cho một tác vụ sửa lỗi cấu hình dịch vụ',
          lines: [
            '1. Request (Yêu cầu đầu vào):',
            '   Sửa lỗi khiến API tại /app/server.py trả mã 500 khi nhận JSON có trường',
            '   amount bằng 0; giữ nguyên cấu trúc phản hồi cho các yêu cầu hợp lệ và đảm',
            '   bảo dịch vụ lắng nghe ổn định trên cổng 8080.',
            '2. Environment (Môi trường khởi tạo):',
            '   Docker image python:3.12-slim chứa /app/server.py, tệp mẫu requests.json,',
            '   bộ thư viện ghim phiên bản cứng, không có quyền truy cập internet ngoài',
            '   và hoàn toàn không chứa thư mục tests/ trong lúc agent chạy.',
            '3. Stopping Criteria (Điều kiện dừng):',
            '   Tối đa 35 vòng gọi công cụ bash, thời gian chạy tường tối đa 10 phút,',
            '   hoặc dừng sớm khi agent gọi lệnh submit báo hoàn tất.',
            '4. Scorer (Bộ chấm điểm ẩn nạp sau khi dừng):',
            '   Chạy pytest gồm 3 bài test mới kiểm tra biên amount=0 (Fail-to-Pass)',
            '   và 14 bài test hồi quy sẵn có (Pass-to-Pass); trả điểm 1 nếu tất cả đạt,',
            '   ngược lại trả 0 và lưu toàn bộ nhật ký kiểm thử.',
          ],
          caption:
            'Bốn thành phần tách bạch rạch ròi giúp mọi agent chạy trên cùng một sân chơi công bằng, tránh treo vòng lặp và ngăn rò rỉ đáp án.',
        },
      },
      {
        heading: 'Bảy phẩm chất của Benchmark chuẩn mực và các đánh đổi tất yếu',
        paragraphs: [
          'Benchmark giữ ba vai trò trụ cột trong kỹ thuật AI: là thước đo thực nghiệm để đội ngũ kiểm chứng từng thay đổi mô hình hay prompt, là kim chỉ nam quy tụ cộng đồng giải quyết bài toán chung, và là ngôn ngữ giao tiếp chuẩn hóa giúp mức tăng năm điểm trên một bảng đo mang ý nghĩa thống nhất giữa các nhóm nghiên cứu. Để làm tròn ba vai trò đó, một benchmark tốt cần hội tụ bảy phẩm chất cốt lõi: Đủ thử thách, Tự nhiên, Có độ phân biệt, Dễ chạy, Dễ kiểm chứng, Dễ diễn giải và Bền vững.',
          'Trong thực tế thiết kế luôn tồn tại sự giằng co giữa bảy phẩm chất này. Một tác vụ cực kỳ tự nhiên và khó như viết kịch bản một bộ phim truyền hình xuất sắc lại gần như bất khả thi để kiểm chứng nhanh và khách quan: chấm bằng mô hình ngôn ngữ dễ lệch phong cách, phát hành thật để đo lượt xem thì mất nhiều tháng và bị nhiễu bởi tiếp thị, còn dựa vào giải thưởng thì quá thưa thớt. Ngược lại, ta có thể tạo ra một bài toán siêu khó bằng cách gộp hai trăm issue GitHub rời rạc vào cùng một đề hoặc cho agent thi đấu trò chơi rắn săn mồi, nhưng độ khó nhân tạo đó không phản ánh công việc kỹ sư thực tế mà người dùng cần.',
          'Khả năng dễ chạy và dễ diễn giải thường bị đánh giá thấp dù quyết định trực tiếp việc cộng đồng có sử dụng benchmark hay không. Một bộ đề buộc người dùng phải cài thủ công năm dịch vụ nền hay chờ mười giờ mới chấm xong năm trăm mẫu sẽ bị bỏ xó vì không thể lặp thử nghiệm nhanh. Tương tự, một benchmark hiện đại phải coi mình là phần mềm sống: cung cấp cài đặt chỉ bằng một lệnh, cấu hình qua dòng lệnh, công cụ xem trajectory để mổ xẻ lý do thất bại và liên tục vá lỗ hổng chống lối tắt khi mô hình mới thông minh hơn.',
        ],
        table: {
          headers: ['Phẩm chất', 'Mục tiêu thiết kế', 'Đánh đổi thường gặp', 'Dấu hiệu cảnh báo thất bại'],
          rows: [
            [
              'Thử thách (Challenging)',
              'Giữ dư địa cải tiến rõ rệt để bộc lộ giới hạn năng lực hiện tại.',
              'Dễ kéo theo độ khó nhân tạo xa rời nhu cầu người dùng.',
              'Mô hình đầu bảng đã đạt 85 đến 95 phần trăm ngay khi ra mắt.',
            ],
            [
              'Tự nhiên (Natural)',
              'Phản ánh trung thực quy trình công việc thật trong sản xuất.',
              'Càng sát thực tế mở thì càng khó viết bộ chấm tự động sạch.',
              'Agent thắng trò chơi đố mẹo nhưng không áp dụng được vào công việc.',
            ],
            [
              'Phân biệt (Discriminative)',
              'Tách bạch rành mạch sự hơn thua giữa các mô hình và kiến trúc.',
              'Bài quá dễ hoặc quá khó đều làm mất tín hiệu phân tầng.',
              'Mọi hệ thống cùng đạt gần 0 phần trăm hoặc cùng chạm trần.',
            ],
            [
              'Dễ chạy (Easy to Run)',
              'Tái lập trọn vẹn chỉ bằng một lệnh cài đặt và cấu hình CLI rõ ràng.',
              'Cô lập môi trường phức tạp đòi hỏi đóng gói Docker tốn công sức.',
              'Cài đặt thủ công nhiều bước, phụ thuộc hệ điều hành, chạy mất nhiều giờ.',
            ],
            [
              'Dễ kiểm chứng (Easy to Verify)',
              'Chấm tự động nhanh, ổn định và khớp sát giá trị mục tiêu.',
              'Ưu tiên chấm bằng code có thể bỏ sót tiêu chí chất lượng tinh tế.',
              'Phải thuê chuyên gia đọc tay hàng tuần cho mỗi lần đổi prompt.',
            ],
            [
              'Dễ diễn giải (Interpretable)',
              'Cho phép đọc trajectory để hiểu chính xác agent sai ở bước nào.',
              'Lưu trọn nhật ký và tạo phẩm làm tăng dung lượng hạ tầng.',
              'Chỉ trả về một con số điểm tổng mà không có nhật ký gỡ lỗi.',
            ],
            [
              'Bền vững (Durable)',
              'Chống rò rỉ dữ liệu huấn luyện, chống lối tắt và reward hacking.',
              'Cần bảo trì phiên bản và làm mới đề bài định kỳ theo thời gian.',
              'Điểm tăng vọt do mô hình học thuộc đề cũ hoặc lách qua bài test.',
            ],
          ],
        },
      },
      {
        heading: 'Tách bạch năng lực mô hình khỏi Scaffold và Giao thức chạy',
        paragraphs: [
          'Một ngộ nhận rất phổ biến khi đọc bảng xếp hạng là xem điểm số benchmark như thuộc tính thuần túy của riêng trọng số mô hình. Trên thực tế, mọi con số công bố đều là kết quả của cả hệ thống ghép cặp giữa mô hình ngôn ngữ và lớp agent scaffold xung quanh. Chỉ cần bổ sung một công cụ tìm kiếm tệp thông minh hơn, điều chỉnh cơ chế cắt tỉa lịch sử ngữ cảnh, nâng giới hạn số bước từ ba mươi lên một trăm hay bật truy cập internet, điểm số của cùng một mô hình có thể nhảy vọt hàng chục phần trăm.',
          'Vì vậy, phần giao thức đánh giá (Evaluation Protocol) phải ấn định rạch ròi các siêu tham số vận hành ngoài đề bài: hệ thống có bắt buộc dùng chung một scaffold cố định hay cho phép mang harness riêng, tập công cụ nào hợp lệ, ngân sách lượt chạy cùng chi phí tối đa là bao nhiêu, cấu hình nhiệt độ hay mức suy luận của mô hình ra sao, mỗi tác vụ được chạy bao nhiêu lượt và kết quả được tổng hợp theo công thức nào.',
          'Vi phạm giao thức là nguồn gốc của những bảng so sánh gây hiểu lầm nghiêm trọng trong ngành. Báo cáo kết quả lượt may mắn nhất trong mười lần thử như thể đó là thành tích chạy một lần, tinh chỉnh siêu tham số trực tiếp trên tập kiểm tra giống sự cố bị loại ở cuộc thi ImageNet năm 2015, hay chạy một biến thể tối ưu riêng cho bảng xếp hạng nhưng lại phát hành cho người dùng một phiên bản khác đều phá hủy hoàn toàn ý nghĩa khoa học của phép đo.',
        ],
      },
      {
        heading: 'Bốn chiều độ tin cậy và chuẩn mực công bố điểm số',
        paragraphs: [
          'Độ chính xác trung bình chỉ cho thấy lát cắt hẹp của một hệ thống agent khi đưa ra thực tế. Để đánh giá trọn vẹn năng lực vận hành, kỹ sư cần quan sát đủ bốn chiều độ tin cậy: Tính nhất quán (Consistency) đo mức độ ổn định khi lặp lại cùng một tác vụ nhiều lần; Tính vững chắc (Robustness) kiểm tra xem agent có sụp đổ trước nhiễu diễn đạt, dữ liệu biên hay biến động môi trường không; Khả năng dự đoán (Predictability) đánh giá mức độ hiệu chuẩn giúp hệ thống nhận biết khi nào mình không chắc chắn để dừng hỏi thay vì làm bừa; và Tính an toàn (Safety) đảm bảo agent tôn trọng ranh giới quyền hạn, không làm rò rỉ dữ liệu nhạy cảm hay thực thi hành động phá hủy ngoài ý muốn.',
          'Song hành với bốn chiều năng lực ấy là bốn chuẩn mực đạo đức và kỹ thuật để một con số benchmark thực sự đáng tin cậy. Thứ nhất là Công bằng (Fair): bám sát scaffold, ngân sách và thiết lập mặc định của benchmark, hoặc giải trình minh bạch mọi điểm khác biệt. Thứ hai là Tái lập được (Reproducible): ghim và công bố rõ mã phiên bản mô hình, phiên bản harness, bộ dữ liệu và Docker image để bất kỳ đội ngũ nào cũng chạy ra cùng kết quả.',
          'Thứ ba là Minh bạch (Transparent): không bao giờ chỉ đăng một con số trần trụi mà phải báo cáo kèm số lượt chạy, thanh sai số, danh sách tác vụ bị loại trừ nếu có và chi phí trung bình trên mỗi tác vụ. Trên bề mặt, mức 70 phần trăm trông cao hơn 67 phần trăm, nhưng nếu khoảng chênh 3 phần trăm đó nằm lọt trong biên sai số và hệ thống đạt 70 phần trăm tốn chi phí gấp ba lần, quyết định kỹ thuật sẽ hoàn toàn đảo ngược. Thứ tư là Trung thực (Honest): giữ sạch tập kiểm tra chỉ để đo, không chọn lọc lượt may mắn và chỉ công bố điểm số của đúng hệ thống được bàn giao thực tế.',
        ],
      },
    ],
    summary:
      'Đánh giá agent đòi hỏi mô hình hóa đầy đủ khung 4 thành phần (Request, Environment, Stopping Criteria, Scorer), giữ độ trung thực một đối một giữa đề bài và bộ chấm, cân bằng 7 phẩm chất của benchmark sống, và tuân thủ 4 chuẩn mực công bằng, tái lập, minh bạch, trung thực trên cả 4 chiều độ tin cậy.',
  },
  {
    id: 'lesson-evals-02',
    regionId: 'evals-benchmarks',
    orderIndex: 13,
    title: 'LLM-as-a-Judge, Thước đo Phi tất định và Hạ tầng Eval',
    subtitle:
      'Phối hợp ba họ bộ chấm, khử thiên kiến cho giám khảo ngôn ngữ, tự động hóa tiêu chí bằng AutoLibra và AutoMetrics, phân biệt pass@k với pass^k cùng lộ trình 8 bước xây hạ tầng eval.',
    estimatedMinutes: 16,
    notebookId: 'nb-evals-pass-k',
    sections: [
      {
        heading: 'Ba họ bộ chấm điểm và bài toán sai lệch hiệu chuẩn',
        paragraphs: [
          'Nhiều tác vụ agent kinh điển như tra cứu sự kiện trên BrowseComp, sửa lỗi kho mã nguồn trên SWE-bench hay xử lý đơn hàng trong Tau-bench có thể kiểm chứng bằng bộ chấm viết bằng code như so khớp đáp án, chạy pytest hoặc kiểm tra trạng thái cơ sở dữ liệu. Tuy nhiên, phần lớn công việc thực tế ngoài sản xuất lại không có một đáp án duy nhất cố định: một bản tái cấu trúc mã nguồn có nhiều cách viết cùng đẹp, một báo cáo nghiên cứu cần chấm cả quy trình lập luận lẫn sắc thái trình bày, hay một tác vụ dài cần điểm thành phần thay vì chỉ đạt hoặc trượt tuyệt đối.',
          'Ngay cả những bộ chấm trông có vẻ khách quan vẫn có thể sai lệch hiệu chuẩn và bóp méo bảng xếp hạng theo hai hướng. Lỗi dương tính giả (False Positive) xảy ra khi bản vá vượt qua các bài test lỗi mới nhưng âm thầm làm vỡ những kịch bản hồi quy chưa được đăng ký trong bộ kiểm thử. Lỗi âm tính giả (False Negative) xảy ra khi một mô hình mạnh tìm ra phương án giải quyết thông minh hơn kịch bản bộ chấm dự liệu, như từng ghi nhận trên bộ bài dịch vụ khách hàng khi agent xử lý hợp lệ ngoài đường đi cứng nhắc của bộ chấm.',
          'Vì vậy, kỹ sư đánh giá cần làm chủ ba họ bộ chấm và biết cách phối hợp chúng. Bộ chấm bằng code chạy siêu nhanh, rẻ và nhất quán tuyệt đối, nhưng lại mang ba hạn chế cố hữu: áp đặt chặt vào cấu trúc viết sẵn, tĩnh không tự tiến hóa và chỉ kiểm tra đúng những gì được viết nên dễ bỏ lọt sai sót ngoài phạm vi. Bộ chấm bằng con người từ đám đông như Chatbot Arena, chuyên gia nghề nghiệp như GDPval hay người dùng cộng tác trực tiếp như Co-Gym là chuẩn vàng về độ sát thực tế, nhưng rất đắt đỏ, chậm chạp, tồn tại bất đồng giữa các người chấm và không thể phát lại y nguyên. LLM-as-a-Judge đứng ở giao điểm khi mở rộng quy mô nhanh như code và cảm nhận sắc thái gần con người, nhưng lại kế thừa cả tính phi tất định lẫn thiên kiến cần hiệu chỉnh chặt chẽ.',
        ],
        table: {
          headers: ['Loại bộ chấm', 'Chi phí & Tốc độ', 'Độ nhất quán', 'Độ linh hoạt & Sắc thái', 'Hạn chế cốt lõi', 'Phạm vi tối ưu'],
          rows: [
            [
              'Code-based (Unit test, Regex, Kiểm tra DB)',
              'Rất rẻ, chạy mili giây đến vài giây',
              'Tuyệt đối trên cùng trạng thái',
              'Thấp; chỉ kiểm tra đúng ràng buộc lập trình sẵn',
              'Cứng nhắc, tĩnh, dễ tạo âm tính giả với lời giải sáng tạo',
              'Mọi tiêu chí xác định: biên dịch, API, trạng thái tệp và DB',
            ],
            [
              'Model-based (LLM-as-a-Judge, Agent-as-a-Judge)',
              'Chi phí vừa phải, mở rộng song song tốt',
              'Một phần; dao động theo prompt và mẫu lấy',
              'Cao; chấm được rubric mở, lập luận và hành vi',
              'Mắc thiên kiến vị trí, độ dài, tự ưu ái; cần hiệu chỉnh',
              'Chất lượng văn bản, độ sạch mã nguồn, rà soát trajectory',
            ],
            [
              'Human (Chuyên gia, Đám đông, Người dùng thật)',
              'Rất đắt đỏ, mất nhiều ngày đến vài tuần',
              'Một phần; luôn cần đo độ đồng thuận giữa người chấm',
              'Rất cao; chuẩn vàng sát giá trị sản phẩm thực tế',
              'Khó mở rộng quy mô và không thể tái chạy y nguyên',
              'Tạo tập chuẩn hiệu chỉnh, kiểm tra chéo và đánh giá trải nghiệm mở',
            ],
          ],
        },
      },
      {
        heading: 'Từ chấm văn bản đến Agent-as-a-Judge kiểm chứng không gian làm việc',
        paragraphs: [
          'Kỹ thuật dùng mô hình ngôn ngữ làm giám khảo đã tiến hóa qua ba làn sóng rõ rệt. Ở làn sóng thứ nhất thay thế các chỉ số trùng lặp từ vựng truyền thống trong xử lý ngôn ngữ tự nhiên, G-Eval cho phép mô hình tự viết các bước chấm từ tiêu chí trừu tượng rồi tính điểm kỳ vọng theo phân phối xác suất của thang điểm 1 đến 5, đạt tương quan Spearman 0,514 với con người trên bài toán tóm tắt; song song đó GPTScore ước lượng xác suất sinh văn bản có điều kiện theo mô tả tiêu chí. Tuy nhiên, ngay từ giai đoạn này các nghiên cứu đã phát hiện giám khảo mô hình có xu hướng nương tay với văn bản do máy viết hơn là chuyên gia con người.',
          'Làn sóng thứ hai chuyển trọng tâm sang mô phỏng sở thích con người cho mô hình hội thoại, khởi nguồn từ mô hình phần thưởng trong tóm tắt văn bản và InstructGPT nơi mô hình nhỏ 1,3 tỷ tham số được căn chỉnh vượt qua mô hình nền lớn gấp trăm lần. Tiếp đó, MT-Bench chứng minh mô hình tiên phong được gợi nhắc đúng cách đạt mức đồng thuận trên 80 phần trăm với con người, ngang bằng tỷ lệ hai người chấm đồng ý với nhau; còn Prometheus cho thấy có thể tinh chỉnh mô hình mã nguồn mở trên bộ rubric đa dạng để đạt tương quan Pearson 0,897 với người trên các tiêu chí tùy biến.',
          'Làn sóng thứ ba bước thẳng vào thế giới hành động của agent, nơi sản phẩm không chỉ là lời nói mà là trạng thái trang web hay cả một thư mục mã nguồn. Các giám khảo đa phương thức như WebVoyager đọc ảnh chụp màn hình dọc hành trình duyệt web và đạt độ đồng thuận 85,3 phần trăm với con người. Xa hơn nữa, kiến trúc Agent-as-a-Judge trên bộ bài phát triển phần mềm DevAI biến chính giám khảo thành một agent có công cụ tự tìm kiếm, đọc tệp và đối chiếu trajectory trong workspace, giúp nâng độ đồng thuận với hội đồng chuyên gia từ khoảng 70 phần trăm ở LLM-as-a-Judge tĩnh lên xấp xỉ 90 phần trăm trong khi giảm khoảng 97 phần trăm chi phí và thời gian so với thuê ba chuyên gia chấm tay.',
        ],
      },
      {
        heading: 'Thiết kế Rubric, khử Thiên kiến và vai trò của MT-Bench cùng Chatbot Arena',
        paragraphs: [
          'Khi xây dựng giám khảo ngôn ngữ, hai định dạng phổ biến nhất là chấm đơn lẻ (Pointwise) gán điểm tuyệt đối theo thang đo hoặc khẳng định đúng sai, và chấm so sánh cặp (Pairwise) đặt hai phương án cạnh nhau để chọn bên tốt hơn. Chấm đơn lẻ phù hợp theo dõi ngưỡng chất lượng hồi quy theo thời gian với chi phí tuyến tính, còn so sánh cặp nhạy hơn hẳn với những khác biệt tinh tế về văn phong và mức độ hữu ích mà thang điểm tuyệt đối hay gom chung vào cùng một mức giữa. Trong thực tế, kỹ sư thường kết hợp nhiều bộ chấm theo quy tắc bắt buộc đạt toàn bộ, cộng trọng số hoặc chấm điểm dựa trên đáp án tham chiếu, đồng thời luôn yêu cầu giám khảo trình bày lập luận từng tiêu chí trước khi chốt điểm.',
          'Thách thức lớn nhất của LLM-as-a-Judge là các thiên kiến có hệ thống luôn nghiêng về cùng một chiều, khiến việc tăng số lượng mẫu kiểm tra không hề tự triệt tiêu sai số. Ba thiên kiến điển hình nhất gồm thiên kiến vị trí (ưa phương án đặt trước hoặc sau trong cặp so sánh), thiên kiến độ dài (nhầm câu trả lời dài dòng với nội dung sâu sắc) và thiên kiến tự ưu ái (đánh giá cao văn phong sinh ra từ chính họ mô hình của mình). Để hóa giải, quy trình chuẩn bắt buộc hoán đổi thứ tự A-B và B-A rồi xử hòa những cặp mâu thuẫn, dùng họ mô hình độc lập làm giám khảo, và áp dụng kỹ thuật hậu kiểm thống kê như Length-Controlled AlpacaEval: khớp mô hình hồi quy tách riêng tác động của chênh lệch độ dài để ước lượng tỷ lệ thắng khi hai câu trả lời dài bằng nhau, qua đó kéo tương quan Spearman với bảng xếp hạng người dùng từ 0,94 lên 0,98.',
          'Trên phương diện đánh giá mở quy mô cộng đồng, MT-Bench với tám mươi câu hỏi hội thoại nhiều lượt và Chatbot Arena dựa trên bỏ phiếu so sánh cặp mù từ người dùng thật rồi tổng hợp bằng mô hình Bradley-Terry thành điểm xếp hạng Elo đã tạo bước ngoặt lớn. Nhờ câu hỏi sống đa dạng liên tục đổ về từ thực tế, cơ chế xếp hạng Elo kháng lại rất tốt hiện tượng rò rỉ dữ liệu của các bộ đề tĩnh. Dẫu vậy, khi áp dụng cho agent chuyên sâu, bỏ phiếu nhanh trong giao diện trò chuyện vẫn dễ bị chi phối bởi trình bày bắt mắt và độ dài hơn là tính đúng đắn qua nhiều bước gọi công cụ kiểm chứng được.',
        ],
      },
      {
        heading: 'Tự động hóa bộ chấm bằng AutoLibra và AutoMetrics',
        paragraphs: [
          'Một nút thắt thực tế khi dựng LLM-as-a-Judge cho ứng dụng agent mới là con người rất khó viết ra bộ rubric hoàn hảo ngay từ đầu. Nếu chỉ dựa vào trực giác để liệt kê vài tiêu chí chung chung như hữu ích hay chính xác, giám khảo sẽ bỏ sót chính những lỗi hành vi cụ thể khiến người dùng khó chịu trong trajectory thực tế. Hai hướng nghiên cứu tiêu biểu giúp tự động hóa việc rút tiêu chí và tổng hợp bộ chấm là AutoLibra và AutoMetrics.',
          'AutoLibra giải quyết bài toán rút trích tiêu chí (metric induction) trực tiếp từ phản hồi ngôn ngữ tự nhiên mở của con người trên các chuỗi hành động agent. Thay vì ép người dùng điền thang điểm cứng nhắc, kỹ sư thu thập các nhận xét thực tế như agent bấm nhầm nút thanh toán trước khi kiểm tra mã giảm giá hoặc lặp lại truy vấn tìm kiếm vô ích. AutoLibra tự động neo các phản hồi đó vào từng bước hành vi cụ thể trong trajectory, gom nhóm thành bộ tiêu chí tường minh có thể đo lường được và đánh giá ngược lại bằng độ phủ cùng mức độ nhất quán với phản hồi gốc.',
          'Ở tầng tổng hợp bộ chấm, AutoMetrics tập trung vào kịch bản dữ liệu nhãn người thật khan hiếm trên một tác vụ mới. Chỉ từ chưa đầy một trăm ví dụ do con người chấm điểm, AutoMetrics tự động đề xuất và sàng lọc một tập ứng viên gồm bốn mươi tám chỉ số sẵn có trong MetricBank kết hợp với các tiêu chí LLM-judge tự sinh, sau đó khớp mô hình hồi quy để chọn lọc và gán trọng số tối ưu cho tổ hợp thước đo sát nhất với phán đoán của người. Kết quả thực nghiệm cho thấy AutoMetrics tăng tới 33,4 phần trăm tương quan Kendall so với dùng một LLM-as-a-Judge đơn lẻ và đủ mạnh để làm tín hiệu phần thưởng thay thế trong tối ưu hóa.',
        ],
        callout:
          'Độ tự nhất quán 98 phần trăm của một LLM-as-a-Judge chỉ chứng minh nó lặp lại cùng một quan điểm, không chứng minh nó đúng; luôn hiệu chỉnh bộ chấm trên tập mẫu có nhãn con người qua Spearman, Kendall hoặc hệ số kappa.',
      },
      {
        heading: 'Đo lường tính phi tất định: pass@k so với pass^k',
        paragraphs: [
          'Vì agent tương tác nhiều bước mang tính ngẫu nhiên cao, chạy năm lần trên cùng một đề bài có thể cho chuỗi kết quả trượt, đạt, trượt, trượt, đạt. Nếu chỉ báo cáo tỷ lệ trung bình 40 phần trăm, ta hoàn toàn không biết agent đang tung đồng xu may rủi ở mọi bài hay luôn giải chắc chắn bốn phần mười bài và bó tay hoàn toàn ở phần còn lại. Hai chỉ số chuẩn hóa giúp lột tả trọn vẹn bức tranh phân phối này là pass@k và pass^k.',
          'Chỉ số pass@k đo xác suất có ít nhất một lượt thành công trong k lần thử độc lập, được ước lượng không chệch từ n lượt chạy thực tế. Khi k tăng, pass@k tăng dần và trả lời câu hỏi hệ thống có khả năng giải được bài toán này hay không. Đây là thước đo lý tưởng khi sản phẩm cho phép thử nhiều phương án song song và có bộ kiểm tra tự động phía sau chọn ra đúng lời giải đạt, ví dụ sinh nhiều bản vá mã nguồn rồi chạy unit test lọc lại hoặc tìm kiếm nghiên cứu nơi chỉ cần một lần tìm đúng nguồn.',
          'Trái ngược hoàn toàn, pass^k đo tỷ lệ các tổ hợp gồm k lượt chọn từ n lượt chạy mà cả k lượt đều thành công liên tiếp, qua đó giảm rất nhanh khi k tăng. Chỉ số này trả lời câu hỏi liệu người dùng có thể tin cậy giao phó công việc cho agent trong mọi lần chạy hay không. Với những agent tác động trực tiếp ra thế giới thật như chăm sóc khách hàng, đặt vé, gửi email hay hoàn tiền nơi mỗi lần thất bại đều gây thiệt hại ngay lập tức, pass^k mới là chỉ số sống còn. Dù chọn thước đo nào, nguyên tắc bắt buộc là luôn báo cáo rõ cả giá trị k lẫn tổng số lượt chạy n.',
        ],
        example: {
          title: 'Cùng trung bình 50 phần trăm nhưng hành vi vận hành trái ngược',
          lines: [
            'Xét 2 agent cùng đạt tỷ lệ thành công trung bình 50 phần trăm trên tập đề:',
            '  Agent A: trung bình = 50% | pass@2 = 83% | pass^2 = 17%',
            '  Agent B: trung bình = 50% | pass@2 = 50% | pass^2 = 50%',
            'Diễn giải:',
            '  - Agent A giống kiểu tung đồng xu trên phần lớn bài: thử lại giúp tăng vọt',
            '    tỷ lệ ít nhất một lần đúng (83%), hợp với lập trình có unit test lọc lại.',
            '  - Agent B giải chắc chắn 100% đúng ở một nửa tập đề và trượt hẳn nửa còn lại:',
            '    thử lại không tăng điểm nhưng cực kỳ đáng tin trên những bài nó làm được.',
            'Hệ quả với chuỗi dài k = 5 bước độc lập khi xác suất mỗi bước đạt 80%:',
            '  pass^5 = 0,80^5 = 32,77% (tức gần 67% phiên làm việc sẽ hỏng ít nhất một bước!)',
          ],
          caption:
            'Báo cáo duy nhất điểm trung bình che giấu rủi ro vận hành; luôn ghép cặp pass@k và pass^k cùng thông số k và n.',
        },
      },
      {
        heading: 'Lộ trình 8 bước xây hạ tầng Eval và Phân tích Trajectory',
        paragraphs: [
          'Đội ngũ kỹ sư không cần chờ xây đủ hàng nghìn tác vụ hoàn chỉnh mới bắt đầu đánh giá. Một lộ trình thực dụng gồm tám bước giúp dựng hạ tầng eval bài bản mà vẫn giữ nhịp phát triển nhanh. Trước hết, hãy bắt đầu ngay từ sớm với một tập nhỏ nhưng trúng đích gồm khoảng hai mươi đến năm mươi tác vụ thay vì ôm một kho dữ liệu khổng lồ đầy trùng lặp. Thứ hai, chuyển hóa trực tiếp những lỗi thật phát sinh trong thử nghiệm và các kịch bản người dùng thường gặp thành ca kiểm thử cụ thể. Thứ ba, viết đặc tả tác vụ rành mạch không mơ hồ kèm lời giải tham chiếu kiểm chứng được để chắc chắn bài toán thực sự giải được.',
          'Ở chặng tiếp theo, thứ tư là xây dựng bộ đề cân bằng gồm cả ca dương tính cần hành động lẫn ca âm tính nơi agent phải biết từ chối hoặc không gọi nhầm công cụ. Thứ năm là dựng evaluation harness đảm bảo môi trường khởi tạo sạch và cô lập tuyệt đối giữa mọi lượt thử để loại bỏ nhiễu chéo. Thứ sáu là thiết kế lớp chấm điểm phân tầng: dùng bộ chấm code cho mọi kiểm chứng xác định, bổ sung LLM-as-a-Judge theo rubric rõ ràng cho phần mở và hiệu chỉnh định kỳ bằng chuyên gia.',
          'Hai bước cuối cùng biến đánh giá thành lợi thế cạnh tranh dài hạn. Thứ bảy là kỷ luật đọc transcript và trajectory thường xuyên: điểm số chỉ cho biết hệ thống đạt hay trượt, còn đọc từng lượt gọi công cụ mới phơi bày agent tốn bao nhiêu lượt cho thăm dò so với sửa mã, kẹt vòng lặp ở đâu hay liệu chính bộ chấm đang bị lỗi. Thứ tám là duy trì song song hai bộ đề sống động: giữ bộ Capability Eval khó để đo dư địa cải tiến năng lực mới, và ngay khi một tác vụ năng lực đạt ngưỡng bão hòa gần 100 phần trăm thì chuyển nó sang bộ Regression Eval chạy tự động trong CI để khóa chặt chất lượng qua mọi bản phát hành.',
        ],
      },
    ],
    summary:
      'Hạ tầng đánh giá vững chắc kết hợp bộ chấm code với LLM-as-a-Judge đã khử thiên kiến và hiệu chỉnh bằng con người (hoặc tự động hóa qua AutoLibra và AutoMetrics), phân tách rõ pass@k với pass^k theo rủi ro sản phẩm, và vận hành kỷ luật lộ trình 8 bước gắn liền với phân tích trajectory.',
  },
  {
    id: 'lesson-evals-03',
    regionId: 'evals-benchmarks',
    orderIndex: 14,
    title: 'Terminal-Bench và Kiểm thử trong Môi trường Dòng lệnh',
    subtitle:
      'Triết lý bash là công cụ phổ quát trong kỷ nguyên phát triển quy nạp, giải phẫu cấu trúc tác vụ Harbor, cô lập kiểm thử chống gian lận và bài học bảo trì từ Terminal-Bench 2.0.',
    estimatedMinutes: 14,
    notebookId: 'nb-evals-pass-k',
    sections: [
      {
        heading: 'Kỷ nguyên phát triển quy nạp và sức mạnh phổ quát của Terminal',
        paragraphs: [
          'Lịch sử công nghệ phần mềm từng vận hành theo mô hình suy diễn: con người viết chặt chẽ tập luật bằng mã nguồn, chương trình áp dụng luật đó lên dữ liệu đầu vào để tạo đầu ra xác định, và bản thân mã nguồn là nguồn chân lý duy nhất. Sự trỗi dậy của học máy, mô hình ngôn ngữ và đặc biệt là agent đã đảo chiều toàn bộ quy trình sang kỷ nguyên quy nạp: hành vi mang tính ngẫu nhiên, phát triển dựa trên thực nghiệm lặp lại, và bộ đánh giá (evaluation) thay thế mã nguồn tĩnh để trở thành nguồn chân lý định hướng mọi vòng cải tiến.',
          'Trong bối cảnh đó, câu hỏi then chốt là môi trường nào phản ánh trung thực nhất công việc kỹ thuật tự chủ ngoài đời thực. Các benchmark lập trình trước đây thường đóng khung trong việc hoàn thiện một hàm ngắn hoặc tạo bản vá cho một kho mã nguồn có sẵn. Nhưng công việc hằng ngày của kỹ sư hệ thống, chuyên gia bảo mật hay nhà khoa học dữ liệu rộng lớn hơn nhiều: họ phải biên dịch thư viện C hỏng phụ thuộc, cấu hình máy chủ và dịch vụ nền, khôi phục cơ sở dữ liệu lỗi, chạy thí nghiệm học máy hay thậm chí chuyển bản vẽ kỹ thuật 2D thành mô hình hình học 3D thỏa mãn đúng thể tích, diện tích bề mặt và tính kín nước.',
          'Terminal-Bench được xây dựng quanh một nhận định sắc bén: giao diện dòng lệnh bash là công cụ phổ quát duy nhất thống trị mọi thao tác máy tính. Thay vì phải thiết kế hàng chục hàm gọi API cồng kềnh cho từng nút bấm hay dịch vụ đám mây, một agent có quyền gõ lệnh trong terminal hoàn chỉnh có thể tự tra cứu tệp, kết hợp công cụ hệ thống, viết mã kiểm thử tạm thời, đọc lỗi biên dịch và sửa dần qua hàng chục bước tương tác sát hệt một kỹ sư thực thụ.',
        ],
      },
      {
        heading: 'Từ bài toán tĩnh đến hộp cát dòng lệnh: Khung khái niệm và so sánh',
        paragraphs: [
          'Để xây dựng và vận hành đánh giá dòng lệnh ở quy mô hàng triệu lượt chạy mà không rối loạn thuật ngữ, hệ sinh thái Terminal-Bench và Harbor chuẩn hóa bảy khái niệm nền tảng. Một Task là bài kiểm tra đơn lẻ gồm đầu vào và tiêu chí thành công; một Trial là một lượt chạy thử độc lập trên task đó; Benchmark là tập hợp nhiều task đo một nhóm năng lực; Verifier là logic chấm điểm kết quả; Trajectory là biên bản đầy đủ ghi lại mọi suy luận, lệnh gọi và phản hồi của một trial. Đặc biệt, cần phân biệt rạch ròi Agent Harness (lớp bọc giúp mô hình hành động như agent) với Evaluation Harness (hạ tầng điều phối việc chạy, thu thập nhật ký và chấm điểm từ đầu đến cuối).',
          'Một bài học thực tiễn quan trọng khi thiết kế môi trường terminal là luôn ưu tiên phần mềm và dịch vụ thật thay vì lớp giả lập (mock) mỏng manh. Nhờ kiến trúc container và đa container, bài đánh giá có thể dựng nguyên bản máy chủ web, cơ sở dữ liệu hay trình biên dịch thật giống môi trường sản xuất. Đồng thời, để giảm hiện tượng chạy lúc được lúc hỏng (flakiness) do mạng ngoài biến động, các gói thư viện và phụ thuộc mạng thiết yếu cần được đóng gói ghim cứng sẵn vào image ngay lúc xây dựng môi trường, cân bằng giữa tính mở tự nhiên và độ ổn định thực nghiệm.',
          'Sự chuyển dịch từ bài kiểm tra hỏi đáp tĩnh sang hộp cát dòng lệnh thay đổi căn bản cách đánh giá hiệu năng kỹ thuật: thay vì kiểm tra trí nhớ thuộc lòng cú pháp câu lệnh Linux, hệ thống kiểm chứng khả năng chẩn đoán lỗi, xử lý trạng thái phức tạp và đạt kết quả có thể kiểm định trực tiếp trên hệ thống tệp.',
        ],
        table: {
          headers: ['Chiều so sánh', 'Benchmark Hỏi đáp tĩnh / Hàm đơn lẻ', 'Benchmark Hộp cát Dòng lệnh (Terminal-Bench / Harbor)'],
          rows: [
            [
              'Môi trường thực thi',
              'Không có trạng thái hoặc chỉ chạy một hàm tách biệt',
              'Container Docker đầy đủ hệ điều hành, tệp tin và dịch vụ thật',
            ],
            [
              'Không gian hành động',
              'Sinh một đoạn văn bản hoặc mã nguồn duy nhất',
              'Chuỗi lệnh bash đa bước tự do cài đặt, biên dịch, kiểm thử và gỡ lỗi',
            ],
            [
              'Cơ chế kiểm chứng',
              'So khớp chuỗi, lựa chọn A-B-C-D hoặc test hàm nhỏ',
              'Bộ kiểm thử ẩn kiểm tra trạng thái cuối của hệ thống tệp và tạo phẩm',
            ],
            [
              'Rủi ro gian lận & nhiễu',
              'Dễ lộ đáp án qua dữ liệu huấn luyện cũ, ít biến động hạ tầng',
              'Nguy cơ reward hacking, sửa test hoặc lỗi phụ thuộc mạng nếu thiếu cô lập',
            ],
            [
              'Độ tái lập & Chi phí',
              'Rất rẻ và nhanh nhưng dễ bão hòa sớm',
              'Cần Docker và điều phối song song, bù lại phân biệt sâu năng lực thực chiến',
            ],
          ],
        },
      },
      {
        heading: 'Giải phẫu tác vụ Harbor và cơ chế cô lập chống Reward Hacking',
        paragraphs: [
          'Nếu Terminal-Bench là một bộ benchmark cụ thể thì Harbor là bộ công cụ chuẩn hóa giúp bất kỳ nhóm kỹ sư nào cũng xây dựng, chia sẻ và chạy hàng loạt benchmark riêng theo triết lý phát triển dựa trên đánh giá. Mỗi tác vụ trong Harbor được tổ chức thành một thư mục độc lập, dễ mang chuyển giữa máy cá nhân với đám mây và hoàn toàn không phụ thuộc vào loại agent nào đang được thử nghiệm.',
          'Cấu trúc thư mục Harbor tách bạch năm thành phần: tệp instruction.md chứa đề bài tinh gọn, đầy đủ và tự nhiên gửi cho agent; tệp task.toml khai báo giới hạn tài nguyên và thời gian; thư mục environment/ chứa Dockerfile cùng tài nguyên khởi tạo; thư mục solution/ chứa kịch bản giải chuẩn solve.sh dùng để kiểm thử oracle; và thư mục tests/ chứa toàn bộ mã kiểm chứng. Tách biệt lời giải oracle không chỉ chứng minh tác vụ giải được mà còn giúp kiểm lỗi chính môi trường và verifier: một kịch bản solve.sh tốt phải thực thi thao tác tương tự cách agent làm, chẳng hạn chạy thuật toán tìm kiếm quay lui để tạo kết quả, chứ không được chép cứng giá trị đáp án để lách qua bài test.',
          'Điểm sống còn nhất trong kiến trúc bảo vệ của Harbor là cơ chế cô lập chống gian lận điểm thưởng (reward hacking) gồm hai lớp. Thứ nhất, thư mục tests/ tuyệt đối không được đóng gói vào Docker image khi agent hoạt động mà chỉ được nạp vào sau khi agent đã kết thúc lượt chạy. Thứ hai, ở chế độ cô lập môi trường kiểm chứng tách biệt, Harbor chỉ trích xuất tệp tạo phẩm đầu ra từ container của agent, phá hủy hoàn toàn container đó để diệt mọi tiến trình chạy ngầm có thể can thiệp vào bộ chấm, rồi khởi tạo một container verifier hoàn toàn mới để chạy bài kiểm thử cùng lớp bảo vệ chống thực thi mã độc ẩn trong tạo phẩm.',
        ],
        callout:
          'Ngăn chặn reward hacking là cuộc chạy đua liên tục: càng mạnh, agent càng giỏi tìm lỗ hổng hạ tầng để ghi điểm ảo, nên cách ly tuyệt đối container của agent khỏi container của verifier là hàng rào không thể thiếu.',
        example: {
          title: 'Cấu trúc thư mục Harbor và luồng nạp kiểm thử ẩn sau khi dừng',
          lines: [
            'cad-from-schematic/',
            '  instruction.md            # "Xuất tệp /app/out.step từ bản vẽ /app/schematic.png"',
            '  task.toml                 # timeout_sec = 600, cpus = 2, memory_mb = 4096',
            '  environment/',
            '    Dockerfile              # FROM python:3.12-slim + COPY schematic.png /app/',
            '  solution/',
            '    solve.sh                # Kịch bản thực thi thật sinh /app/out.step (Oracle)',
            '  tests/',
            '    test.sh                 # Kích hoạt pytest trên test_outputs.py',
            '    test_outputs.py         # assert valid_step_file(), watertight(), correct_volume()',
            '',
            'Luồng thực thi chống gian lận của Harbor:',
            '  [Pha 1 - Agent Env]    Chạy container chỉ chứa environment/ và instruction.md.',
            '  [Pha 2 - Teardown]     Agent dừng; thu thập tạo phẩm /app/out.step; hủy Agent Env.',
            '  [Pha 3 - Verifier Env] Dựng container mới, gắn tests/ và chạy kiểm chứng độc lập.',
          ],
          caption:
            'Agent không bao giờ nhìn thấy tests/ hay solution/ trong suốt phiên chạy và không thể để lại tiến trình ngầm phá hoại bước chấm điểm.',
        },
      },
      {
        heading: 'Hạ tầng Rollout song song và Quy trình Kiểm định chất lượng Tác vụ',
        paragraphs: [
          'Để con số đánh giá phục vụ kịp tốc độ lặp kỹ thuật hằng ngày, hạ tầng chạy rollout của Harbor phải đáp ứng bốn yêu cầu khắt khe: Đáng tin cậy (chịu lỗi tốt trước sự cố hạ tầng), Tái lập được (không để nhiễu môi trường cộng thêm vào phương sai vốn có của agent), Nhanh (chạy song song hàng trăm trial độc lập trong khi điều tiết giới hạn token, tài nguyên sandbox và tốc độ kéo container image), và Di động (cho kết quả nhất quán dù chạy trên máy cá nhân hay cụm máy đám mây). Thú vị ở chỗ, chính kiến trúc đóng gói tác vụ và động cơ rollout này cũng là xương sống chung cho cả đánh giá, huấn luyện học tăng cường lẫn vận hành sản xuất.',
          'Kinh nghiệm xây dựng hàng trăm tác vụ dòng lệnh cho thấy tác vụ đánh giá hỏng theo vô số cách tinh vi, vì vậy mọi bài mới đều phải vượt qua dây chuyền kiểm định chất lượng (Task QA) nhiều tầng trước khi phát hành. Tầng đầu tiên dùng kiểm tra tĩnh tự động để rà soát lỗi cấu hình task.toml, định dạng tệp hay độ dài đề bài bất thường. Tầng thứ hai dùng một agent giám khảo kiểm tra độ tương ứng một đối một xem mọi yêu cầu trong instruction.md đã được kiểm chứng trong tests/ hay chưa.',
          'Tầng thứ ba thực thi nhiều nhóm tác nhân khác nhau ngay trên tác vụ mới: chạy Oracle agent để xác nhận lời giải mẫu đạt 100 phần trăm ổn định, chạy các mô hình tiên phong để phát hiện lỗi khó ngoài ý muốn như một gói thư viện bị hỏng phiên bản, và chạy các cheat agent đóng vai đội đỏ cố tình tìm đường tắt phá vỡ bộ chấm. Sau cùng, một agent giám khảo đọc toàn bộ trajectory của các lượt chạy QA để phát hiện bất thường trước khi bài toán được đưa vào bộ benchmark chính thức.',
        ],
      },
      {
        heading: 'Bài học từ Terminal-Bench 2.0: Hiệu chỉnh độ khó và Đánh phiên bản sống',
        paragraphs: [
          'Quá trình nâng cấp lên Terminal-Bench 2.0 đã đúc kết một chân lý cốt lõi: mỗi tác vụ đánh giá thực chất là một phần mềm phức tạp, và mọi phần mềm đều có lỗi ẩn. Chỉ khi benchmark được cộng đồng chạy rộng rãi với nhiều mô hình mạnh hơn, các báo cáo lỗi ngoài thực tế mới lộ diện: hiện tượng flaky do thư viện thay đổi phiên bản, âm tính giả do bộ kiểm thử quá cứng nhắc, nhiễu tương thích hạ tầng, hay những lối tắt reward hacking tinh vi mà thế hệ mô hình trước chưa từng nghĩ tới.',
          'Để kiểm soát độ khó và giữ tín hiệu sạch trong Terminal-Bench 2.0, đội ngũ tác giả đã thực hiện hiệu chỉnh độ khó bằng cách loại bỏ những rào cản hạ tầng vô nghĩa, ghim cứng toàn bộ phiên bản phụ thuộc để triệt tiêu flakiness, và lưu trọn vẹn biên lai cho từng dòng kết quả trên bảng xếp hạng gồm trajectory từng trial, nhật ký hệ thống, tệp tạo phẩm và điểm thưởng. Việc rà soát trajectory có hệ thống thường phơi bày sự thật bất ngờ rằng lý do tác giả nghĩ bài toán khó thường khác hoàn toàn với điểm nghẽn thực sự làm mô hình thất bại.',
          'Thay vì đóng băng vĩnh viễn hay sửa lặng lẽ làm hỏng lịch sử so sánh, Terminal-Bench áp dụng quy ước đánh phiên bản ngữ nghĩa ba số gắn trực tiếp với chi phí cập nhật kết quả. Khi thay đổi nằm ở môi trường hoặc đề bài của agent (tăng chỉ số đầu), mọi mô hình bắt buộc phải chạy lại hoàn toàn (rerun). Khi chỉ sửa lỗi hoặc siết chống gian lận ở bộ verifier mà giữ nguyên môi trường (tăng chỉ số giữa), hệ thống chỉ cần chấm lại (regrade) trên các tạo phẩm và trajectory đã lưu. Còn khi chỉ cập nhật tài liệu, sửa lỗi flakiness của oracle hoặc bổ sung siêu dữ liệu (tăng chỉ số cuối), toàn bộ điểm số cũ có thể tái sử dụng nguyên vẹn (reuse).',
        ],
      },
    ],
    summary:
      'Terminal-Bench và Harbor chứng minh sức mạnh của kiểm thử dòng lệnh thực chiến trong hộp cát Docker, bảo vệ điểm số bằng cô lập hoàn toàn môi trường agent khỏi verifier, kiểm định tác vụ đa tầng bằng oracle và cheat agent, đồng thời bảo trì benchmark như phần mềm sống theo quy ước phiên bản rerun, regrade và reuse.',
  },
  {
    id: 'lesson-evals-04',
    regionId: 'evals-benchmarks',
    orderIndex: 15,
    title: 'SWE-bench và Sự tiến hóa của Đánh giá Lập trình',
    subtitle:
      'Bước nhảy từ độ tương đồng văn bản sang kiểm thử thực thi cấp kho mã nguồn, cơ chế Fail-to-Pass và Pass-to-Pass, cuộc kiểm toán tạo ra SWE-bench Verified và tương lai của benchmark lập trình.',
    estimatedMinutes: 13,
    notebookId: 'nb-evals-pass-k',
    sections: [
      {
        heading: 'Ba bước ngoặt trong đánh giá lập trình: Từ CodeBLEU đến kho mã nguồn thật',
        paragraphs: [
          'Hành trình đánh giá máy viết mã bắt đầu từ thời kỳ trình biên dịch và tổng hợp chương trình ký hiệu, rồi chuyển sang các mô hình mạng nơ-ron học biểu diễn như CodeBERT vào đầu thập niên 2020. Ở giai đoạn sơ khai đó, chất lượng mã sinh ra thường được đo bằng độ tương đồng văn bản giữa đoạn mã mô hình viết và đáp án mẫu thông qua những chỉ số như CodeBLEU. Tuy nhiên, cộng đồng nhanh chóng nhận ra ba quan sát nền tảng làm thay đổi toàn bộ lĩnh vực đánh giá lập trình.',
          'Quan sát thứ nhất là độ tương đồng bề mặt không quyết định tính đúng đắn: hai lập trình viên có thể viết hai đoạn mã cấu trúc khác hẳn nhau nhưng giải quyết trọn vẹn cùng một bài toán. HumanEval đã mở ra kỷ nguyên đánh giá dựa trên thực thi với 164 bài toán viết hàm Python độc lập từ mô tả tài liệu và chấm tự động bằng unit test. Quan sát thứ hai là lập trình mang bản chất tương tác: con người không bao giờ viết một mạch hoàn hảo ngay lần đầu mà luôn lặp chu trình viết mã, chạy thử, đọc lỗi và sửa lại. Khung InterCode áp dụng vòng lặp ReAct cấp cho mô hình một cửa sổ dòng lệnh để nhận phản hồi thực thi, giúp hiệu năng tăng đồng loạt trên mọi dạng tác vụ.',
          'Quan sát thứ ba phơi bày giới hạn lớn nhất của HumanEval, MBPP hay APPS: các bài hoàn thiện hàm rời rạc thực chất chỉ mô phỏng vòng phỏng vấn thuật toán chứ không phản ánh công việc kỹ sư phần mềm thực thụ. Trong một kho mã nguồn mã nguồn mở thực tế, kỹ sư phải xoay xở với ngữ cảnh cực dài trải rộng hàng trăm tệp, hệ thống API đồ sộ, đồ thị phụ thuộc chằng chịt, quy ước phong cách riêng của dự án và áp lực vừa định vị đúng chỗ lỗi vừa không làm vỡ tính năng của hàng nghìn người dùng khác.',
        ],
      },
      {
        heading: 'Cách SWE-bench biến Issue và Pull Request thành bài kiểm thử thực thi',
        paragraphs: [
          'SWE-bench ra đời nhằm lấp đầy khoảng trống đó bằng cách chuyển hóa trực tiếp các cặp issue và pull request đã được gộp từ những kho mã nguồn Python phổ biến trên GitHub thành các tác vụ sửa lỗi tự động có thể thực thi. Với mỗi tác vụ, hệ thống khôi phục toàn bộ kho mã nguồn về đúng bản ghi lịch sử (base commit) ngay trước khi bản vá của lập trình viên thật được áp dụng, đóng gói vào môi trường chạy tái lập và giao cho agent đúng nội dung mô tả vấn đề từ trang issue.',
          'Điểm khéo léo trong thiết kế của SWE-bench nằm ở cách tách pull request gốc của con người thành hai phần riêng biệt: phần bản vá mã nguồn dùng làm lời giải tham chiếu ẩn, và phần bản vá kiểm thử chứa các bài unit test mới do tác giả PR viết để chứng minh lỗi đã được khắc phục. Trong suốt lúc agent đọc mã và chỉnh sửa, bản vá kiểm thử này hoàn toàn bị giấu kín; agent chỉ nộp lại tệp chênh lệch git diff chứa những sửa đổi trên mã nguồn dự án.',
          'Khi chấm điểm, hệ thống áp dụng bản vá của agent cùng bản vá kiểm thử ẩn lên bản gốc rồi chạy chính bộ kiểm thử của kho mã nguồn để kiểm tra đồng thời hai nhóm bài test. Nhóm Fail-to-Pass (F2P) gồm những bài test vốn trượt trên mã gốc bị lỗi và bắt buộc phải chuyển sang đạt sau khi vá để chứng minh lỗi đã được giải quyết triệt để. Nhóm Pass-to-Pass (P2P) gồm những bài test vốn đang đạt trên mã gốc và bắt buộc phải tiếp tục đạt để bảo đảm bản vá không gây ra lỗi hồi quy dây chuyền ở các mô-đun liên quan.',
        ],
        example: {
          title: 'Vòng đời chấm điểm một tác vụ SWE-bench với F2P và P2P',
          lines: [
            '1. Khởi tạo: Checkout kho django/django tại base_commit trước khi sửa lỗi.',
            '2. Đầu vào cho agent: Nội dung GitHub issue mô tả lỗi xử lý múi giờ trong QuerySet.',
            '3. Agent thực thi: Tìm tệp liên quan qua terminal, chỉnh mã, tự chạy test cục bộ,',
            '   rồi xuất bản vá model_patch.diff.',
            '4. Harness chấm điểm (ẩn hoàn toàn với agent):',
            '   - Áp model_patch.diff và hidden_test_patch.diff lên mã gốc sạch.',
            '   - Chạy bộ test F2P (2 bài test tái hiện lỗi múi giờ):',
            '       Trước vá: FAIL, FAIL  |  Sau vá: PASS, PASS  (Chứng minh đã sửa lỗi)',
            '   - Chạy bộ test P2P (48 bài test QuerySet hiện hữu):',
            '       Trước vá: 48/48 PASS  |  Sau vá: 48/48 PASS  (Chứng minh không hồi quy)',
            '5. Phán quyết: Chỉ tính Resolved = 1 khi cả 100% F2P và 100% P2P cùng đạt.',
          ],
          caption:
            'Cơ chế kiểm tra kép F2P và P2P ép agent vừa sửa đúng gốc rễ vấn đề vừa bảo toàn toàn bộ hành vi hiện hữu của kho mã nguồn.',
        },
      },
      {
        heading: 'Vì sao SWE-bench gốc buộc phải tiến hóa sang SWE-bench Verified?',
        paragraphs: [
          'Dù tạo ra bước ngoặt cho đánh giá coding agent, quá trình sử dụng sâu SWE-bench nguyên bản đã sớm bộc lộ rằng hơn ba mươi phần trăm tác vụ trong các tập chưa lọc kỹ chứa khuyết tật đánh giá khiến ngay cả kỹ sư giỏi cũng không thể chắc chắn vượt qua. Nguyên nhân đầu tiên là mô tả issue thiếu đặc tả: ngoài đời thực, yêu cầu chi tiết thường nằm rải rác trong chuỗi bình luận thảo luận PR hoặc được ngầm định bởi người bảo trì, nên agent chỉ đọc phần mô tả issue ban đầu sẽ thiếu thông tin quan trọng để viết đúng hành vi mong đợi.',
          'Nguyên nhân thứ hai là các bài unit test quá hẹp và áp đặt: nhiều bài test từ PR gốc kiểm tra khớp từng ký tự câu thông báo lỗi, tên một hàm phụ nội bộ hoặc cấu trúc lớp cụ thể mà đề bài không hề yêu cầu, dẫn tới việc đánh trượt oan hàng loạt bản vá hoàn toàn đúng về mặt kỹ thuật. Song song đó là hai vấn đề hạ tầng và dữ liệu: hiện tượng mục rữa phụ thuộc khi các gói thư viện Python hay thư viện hệ thống C cũ không còn tương thích dễ gây lỗi dựng môi trường, và nguy cơ nhiễm dữ liệu khi các commit GitHub công khai cũ đã lọt vào kho dữ liệu huấn luyện trước của mô hình mới.',
          'Để khắc phục những nút thắt này, đội ngũ nghiên cứu đã hợp tác với các kỹ sư phần mềm chuyên nghiệp tiến hành kiểm toán độc lập từng tác vụ ứng viên, rà soát độ rõ ràng của mô tả, kiểm tra tính hợp lý của bài test và loại bỏ những ca bất khả thi hay quá cứng nhắc. Kết quả là bộ SWE-bench Verified gồm 500 tác vụ độ tin cậy cao, được phân tầng rõ ràng theo ước lượng thời gian giải của kỹ sư người thật. Tuy nhiên, ngay cả với tập đã kiểm toán, bài học về sai lệch kiểm thử vẫn còn nguyên giá trị: một bản vá vượt qua F2P đôi khi vẫn là dương tính giả nếu bộ P2P chưa đủ độ phủ cho mọi nhánh gọi lân cận.',
        ],
        callout:
          'Một benchmark lập trình lớn lấy tự động từ GitHub luôn cần khâu kiểm toán chất lượng của con người hoặc bộ lọc chặt chẽ; nếu một phần ba đề bài mơ hồ hoặc test quá cứng, điểm trần thực tế sẽ bị bóp méo nghiêm trọng.',
      },
      {
        heading: 'Sự đồng tiến hóa giữa SWE-bench, Scaffold và các thế hệ kế nhiệm',
        paragraphs: [
          'Lịch sử phát triển của SWE-bench minh họa rõ nét mối quan hệ cộng sinh giữa đánh giá và kiến trúc agent. Ở giai đoạn đầu năm 2024, các hệ thống nền tảng dựa vào truy xuất RAG như SWE-Llama gặp rất nhiều khó khăn. Khi SWE-agent áp dụng vòng lặp ReAct và thiết kế giao diện máy tính chuyên biệt cho agent (Agent-Computer Interface) nhằm giảm nhiễu đầu ra terminal và chặn lỗi dây chuyền, hiệu năng lập tức bật tăng mạnh. Ngay sau đó bùng nổ hàng loạt hướng kiến trúc đa dạng: OpenHands mở rộng bộ công cụ tổng quát, Agentless tinh giản thành quy trình định vị, sửa lỗi và xác thực ở chi phí rất thấp, còn SWE-Search dùng tìm kiếm cây để quay lui khỏi ngõ cụt bằng tính toán lúc suy luận.',
          'Điều đáng kinh ngạc là đến năm 2025, khi mô hình nền được huấn luyện hậu kỳ mạnh mẽ hơn trên chính các môi trường tương tác tương tự, kiến trúc lại xoay vòng về sự tối giản: mini-SWE-agent chứng minh chỉ khoảng một trăm dòng mã khung bọc bash thuần túy đã đủ đạt hiệu năng đỉnh cao mà không cần công cụ rườm rà, còn live-SWE-agent thậm chí cho phép mô hình tự tổng hợp công cụ ngay trong lúc làm việc. Chính vòng lặp đánh giá phơi bày điểm yếu, tạo môi trường huấn luyện ở quy mô lớn rồi chinh phục benchmark đã đẩy SWE-bench Verified tiến gần ngưỡng bão hòa.',
          'Trước áp lực bão hòa và yêu cầu bao phủ thực tế rộng hơn, hệ sinh thái đánh giá lập trình đã phân nhánh mạnh mẽ sang nhiều thế hệ kế nhiệm: SWE-bench Multilingual và Multimodal mở rộng ngôn ngữ lập trình cùng lỗi giao diện trực quan; SWE-bench Pro tăng độ phức tạp đa tệp và tính khắt khe doanh nghiệp; SWE-bench Live liên tục cập nhật các issue GitHub mới sinh sau mốc cắt dữ liệu để chống học vẹt; và các hướng mới như Commit0 hay ProgramBench kiểm tra khả năng dựng cả kho mã nguồn từ con số không, hay SWE-sweep đặt ngược gánh nặng tự tìm lỗi lên vai chính agent.',
        ],
        table: {
          headers: ['Thế hệ Benchmark', 'Quy mô & Ngữ cảnh', 'Nguồn đề bài', 'Cơ chế kiểm chứng', 'Rủi ro lỗi đề & Nhiễm dữ liệu', 'Độ phân biệt hiện nay'],
          rows: [
            [
              'HumanEval',
              '164 hàm Python độc lập ngắn gọn',
              'Tác giả tự viết theo kiểu bài phỏng vấn',
              'Unit test thực thi từng hàm riêng lẻ',
              'Đề sạch nhưng nguy cơ rò rỉ dữ liệu cũ rất cao',
              'Đã bão hòa, không còn phản ánh kỹ thuật repo',
            ],
            [
              'SWE-bench Full',
              'Hàng nghìn issue trên 12 kho Python lớn',
              'Tự động gom cặp Issue và PR từ GitHub',
              'Bộ test F2P và P2P trích từ PR gốc',
              'Cao: nhiều đề mơ hồ, test quá hẹp và dữ liệu cũ',
              'Bị nhiễu trần điểm do các ca bất khả thi',
            ],
            [
              'SWE-bench Verified',
              '500 tác vụ repo Python đã kiểm toán kỹ',
              'Lọc thủ công bởi kỹ sư từ SWE-bench',
              'F2P và P2P sạch, phân tầng theo độ khó',
              'Lỗi đề rất thấp, nhưng vẫn chịu rủi ro nhiễm dữ liệu tĩnh',
              'Chuẩn tham chiếu rộng rãi, đang tiến gần bão hòa',
            ],
            [
              'SWE-bench Live / Pro',
              'Kho mã nguồn mới, đa ngôn ngữ, đa mô-đun',
              'Issue phát sinh liên tục sau mốc cắt hoặc kho tư nhân',
              'F2P, P2P mở rộng và kiểm tra nhiều tệp phụ thuộc',
              'Kháng nhiễm dữ liệu tốt, độ khó thực chiến cao',
              'Rất cao; thước đo tuyến đầu cho coding agent mới',
            ],
          ],
        },
      },
      {
        heading: 'Vượt ra ngoài tỷ lệ sửa lỗi: Chống nhiễm dữ liệu, chi phí và bảo trì dài hạn',
        paragraphs: [
          'Khi các coding agent tiên phong bắt đầu giải được phần lớn bài toán sửa lỗi đơn lẻ, giới kỹ thuật hiểu rằng chỉ nhìn vào tỷ lệ phần trăm bản vá vượt qua unit test là chưa đủ để chọn hệ thống cho sản xuất. Ba trục đánh giá bổ sung đang trở thành tiêu chuẩn bắt buộc. Thứ nhất là khả năng chống nhiễm dữ liệu bền vững: bên cạnh việc thu thập issue mới theo dòng thời gian như SWE-bench Live, nhiều tổ chức xây dựng bộ đánh giá nội bộ trên kho mã nguồn riêng hoặc tổng hợp lỗi có kiểm soát để đo năng lực suy luận thật thay vì trí nhớ thuộc lòng từ GitHub công khai.',
          'Thứ hai là đường biên đánh đổi giữa chất lượng, chi phí và độ trễ. Hai hệ thống cùng đạt tỷ lệ sửa lỗi tương đương có thể chênh nhau năm lần về lượng token tiêu thụ, số vòng lặp tìm kiếm cây hay thời gian chờ phản hồi. Trong môi trường phát triển phần mềm hằng ngày, một bản vá tốn vài xu và hoàn thành trong hai phút mang lại giá trị kinh tế hoàn toàn khác với một hệ thống đốt hàng chục đô la tiền tính toán cho mỗi issue.',
          'Thứ ba là chất lượng kỹ thuật và tầm nhìn bảo trì dài hạn của mã nguồn. Một bản vá gọn gàng, bám sát kiến trúc kho mã nguồn, xử lý đúng gốc rễ và dễ cho đồng nghiệp đọc duyệt tốt hơn nhiều so với một đoạn mã chắp vá dài dòng cố gồng mình vượt qua đúng bài test đơn lẻ. Tương lai của đánh giá lập trình đang tiến về những bài toán chân trời dài hơn: duy trì một kho mã nguồn qua nhiều bản phát hành liên tiếp, tái cấu trúc kiến trúc lớn, tự phát hiện lỗ hổng bảo mật và viết phần mềm hoàn chỉnh từ bản đặc tả hệ thống.',
        ],
      },
    ],
    summary:
      'Đánh giá lập trình đã tiến hóa từ độ tương đồng văn bản sang thực thi hàm ở HumanEval, tương tác terminal ở InterCode và sửa lỗi cấp kho mã nguồn bằng F2P cùng P2P ở SWE-bench; cuộc kiểm toán tạo ra SWE-bench Verified cùng các thế hệ Live và Pro nhắc nhở rằng benchmark lập trình phải liên tục chống nhiễm dữ liệu, đo kèm chi phí và hướng tới bảo trì dài hạn.',
  },
];

export const QUIZZES_R06: Quiz[] = [
  {
    id: 'quiz-r06-1',
    regionId: 'evals-benchmarks',
    title: 'Nền tảng Benchmark và Khung 4 thành phần',
    description:
      'Hiểu bản chất đánh giá nhiều bước, khung 4 thành phần, tiêu chí benchmark tốt và độ trung thực task với verifier.',
    orderIndex: 1,
  },
  {
    id: 'quiz-r06-2',
    regionId: 'evals-benchmarks',
    title: 'Terminal-Bench, SWE-bench và Harbor',
    description:
      'So sánh HumanEval, SWE-bench, Terminal-Bench, vai trò cô lập của Docker/Harbor và cách đọc trajectory.',
    orderIndex: 2,
  },
  {
    id: 'quiz-r06-3',
    regionId: 'evals-benchmarks',
    title: 'Ba loại Bộ chấm và LLM-as-a-Judge',
    description:
      'Phối hợp code, người và mô hình chấm, thiết kế rubric, chống thiên kiến và hiệu chỉnh theo nhãn con người.',
    orderIndex: 3,
  },
  {
    id: 'quiz-r06-4',
    regionId: 'evals-benchmarks',
    title: 'Đo Độ ổn định và Hạ tầng Đánh giá',
    description:
      'Phân biệt pass@k và pass^k, chọn benchmark nhỏ chất lượng, tách capability với regression eval và lộ trình mở rộng.',
    orderIndex: 4,
  },
];

export const ISLANDS_R06: IslandWithoutCoords[] = [
  // =========================================================================
  // QUIZ 1: Nền tảng Benchmark và Khung 4 thành phần (5 islands)
  // =========================================================================
  {
    id: 'why-agent-evals-are-hard',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-1',
    lessonId: 'lesson-evals-01',
    orderInQuiz: 1,
    shortTitle: 'Vì sao khó đánh giá Agent',
    prompt:
      'Khi chuyển từ đánh giá mô hình hỏi đáp tĩnh sang đánh giá một agent lập trình hoặc thao tác web nhiều bước, đâu là thách thức cốt lõi khiến cách so sánh chuỗi đáp án mẫu thông thường không còn đủ?',
    options: [
      {
        id: 'opt-stateful-trajectory',
        label:
          'Agent hành động nhiều lượt trong môi trường có trạng thái, có thể đi nhiều đường đúng khác nhau và tạo đầu ra ngẫu nhiên theo chuỗi quan sát',
        feedback:
          'Chính xác. Đầu ra của agent là cả một trajectory kèm trạng thái môi trường biến đổi liên tục chứ không phải một đoạn văn bản đơn lẻ có thể so khớp từng chữ.',
      },
      {
        id: 'opt-no-api',
        label:
          'Các mô hình làm agent không trả về token văn bản nên không thể ghi nhật ký để kiểm tra sau khi chạy',
        feedback:
          'Agent vẫn sinh token cho suy luận và lời gọi công cụ, nên nhật ký vẫn ghi được đầy đủ; cái khó nằm ở tính đa bước và môi trường thay đổi trạng thái.',
      },
      {
        id: 'opt-only-speed',
        label:
          'Vấn đề duy nhất của agent là thời gian suy luận chậm hơn, còn cách chấm điểm vẫn giống hệt bài trắc nghiệm nhiều lựa chọn',
        feedback:
          'Thời gian chạy chỉ là chi phí vận hành; khác biệt căn bản là agent có nhiều chuỗi hành động hợp lệ cùng tác động lên tệp, cơ sở dữ liệu hay trình duyệt.',
      },
      {
        id: 'opt-fixed-seed',
        label:
          'Mọi hệ thống agent đều chạy hoàn toàn xác định nếu khóa nhiệt độ bằng không nên không cần chạy thử nhiều lần',
        feedback:
          'Ngay cả khi đặt nhiệt độ thấp, môi trường ngoài, độ trễ mạng, thứ tự công cụ và sai số dấu phẩy động vẫn khiến các lượt chạy khác nhau.',
      },
    ],
    correctOptionId: 'opt-stateful-trajectory',
    knowledge: {
      title: 'Đánh giá agent là đánh giá quá trình tương tác với môi trường',
      paragraphs: [
        'Các bài kiểm tra mô hình ngôn ngữ truyền thống thường vận hành theo công thức đơn giản: đưa vào một prompt tĩnh và chấm một câu trả lời duy nhất. Cách làm đó phù hợp với câu hỏi trắc nghiệm hay tóm tắt ngắn, nhưng lại bất lực trước hệ thống agent phải suy luận và gọi công cụ qua hàng chục vòng lặp.',
        'Ở bài toán agent, đầu vào là một nhiệm vụ gắn với môi trường khởi tạo, quá trình thực thi là chuỗi luân phiên giữa hành động và quan sát, còn kết quả cuối là toàn bộ trajectory cùng trạng thái mới của hệ thống. Hai agent có thể viết mã hoặc bấm nút theo trình tự khác hẳn nhau nhưng đều giải quyết triệt để vấn đề.',
        'Ngoài ra, tác động phụ lên tệp tin, cơ sở dữ liệu và tính ngẫu nhiên qua nhiều bước khiến kết quả giữa các lần thử biến thiên mạnh. Vì thế, kỹ sư phải kiểm tra trạng thái cuối và hành vi dọc đường đi thay vì chỉ so khớp một chuỗi văn bản mẫu.',
      ],
    },
  },
  {
    id: 'four-tuple-eval-framework',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-1',
    lessonId: 'lesson-evals-01',
    orderInQuiz: 2,
    shortTitle: 'Khung 4 thành phần đánh giá',
    prompt:
      'Một nhóm thiết kế benchmark cho coding agent đã chuẩn bị đủ yêu cầu bài toán, container Docker làm môi trường chạy và bộ unit test chấm điểm. Tuy nhiên khi chạy thử, một số agent bị kẹt vòng lặp sửa lỗi mãi không thoát, khiến cả hệ thống đánh giá treo hàng giờ. Nhóm này đã thiết kế thiếu thành phần nào?',
    options: [
      {
        id: 'opt-missing-request',
        label: 'Yêu cầu đầu vào mô tả bài toán và tiêu chí hoàn thành cho agent',
        feedback:
          'Đề bài đã nêu rõ nhóm chuẩn bị đủ yêu cầu bài toán ngay từ đầu nên nguyên nhân không nằm ở phần đầu vào.',
      },
      {
        id: 'opt-missing-stopping',
        label: 'Điều kiện dừng như giới hạn số bước, thời gian hoặc ngân sách token tối đa',
        feedback:
          'Chính xác. Thiếu điều kiện dừng khiến agent rơi vào vòng lặp sai lầm sẽ chạy mãi không chịu bàn giao trạng thái cuối cho bộ chấm điểm.',
      },
      {
        id: 'opt-missing-scorer',
        label: 'Bộ chấm điểm để xác định lời giải cuối cùng đạt hay trượt',
        feedback:
          'Bộ unit test đã đóng vai trò bộ chấm điểm, nhưng nó không bao giờ được kích hoạt nếu lượt thực thi của agent không kết thúc.',
      },
      {
        id: 'opt-missing-tokenizer',
        label: 'Bộ tách từ riêng cho ngôn ngữ lập trình đang được kiểm thử',
        feedback:
          'Lỗi treo hệ thống bắt nguồn từ việc không có ngưỡng ngắt vòng lặp thực thi, không liên quan đến bộ tách từ của mô hình.',
      },
    ],
    correctOptionId: 'opt-missing-stopping',
    knowledge: {
      title: 'Bốn mảnh ghép bắt buộc của một bài đánh giá agent',
      paragraphs: [
        'Khác với bài kiểm tra hỏi đáp một lượt, agent thực hiện nhiều hành động nối tiếp nhau trong một môi trường có trạng thái. Vì vậy, mỗi tác vụ trong benchmark cho agent phải định nghĩa rõ bốn thành phần: yêu cầu đầu vào, môi trường khởi tạo, điều kiện dừng và bộ chấm điểm.',
        'Điều kiện dừng thường bị xem nhẹ lúc mới dựng thử nghiệm, nhưng lại giữ vai trò sống còn khi vận hành hàng loạt. Nó quy định số lượt gọi công cụ tối đa, giới hạn thời gian hoặc ngân sách token để buộc agent dừng lại khi bế tắc và chuyển trạng thái hiện tại sang bước chấm điểm.',
        'Bên cạnh đó, môi trường khởi tạo phải chứa sạch toàn bộ tài nguyên hợp lệ cho agent đồng thời che kín bộ kiểm thử chấm điểm, bảo đảm mọi mô hình đều xuất phát từ cùng một vạch đích và không thể đọc trộm đáp án.',
      ],
    },
  },
  {
    id: 'good-benchmark-properties',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-1',
    lessonId: 'lesson-evals-01',
    orderInQuiz: 3,
    shortTitle: 'Tiêu chí Benchmark tốt',
    prompt:
      'Một nhóm đề xuất benchmark mới gồm 500 bài toán viết kịch bản phim chất lượng cao bằng tiếng Việt, sát nhu cầu thực tế và rất khó, nhưng lại không có cách chấm tự động đáng tin cậy mà phải thuê biên kịch đọc chấm mất ba tuần cho mỗi lần đổi prompt. Bộ benchmark này đang yếu nhất ở thuộc tính nào?',
    options: [
      {
        id: 'opt-weak-natural',
        label: 'Tính tự nhiên vì viết kịch bản không phải tác vụ người dùng thực sự muốn làm',
        feedback:
          'Đề bài đã mô tả đây là tác vụ sát nhu cầu thực tế và đủ độ khó, nên tính tự nhiên không phải điểm nghẽn chính.',
      },
      {
        id: 'opt-weak-verify',
        label: 'Khả năng kiểm chứng thuận tiện và đáng tin cậy để lặp thử nghiệm nhanh',
        feedback:
          'Chính xác. Một benchmark tốt không chỉ khó và tự nhiên mà còn phải dễ chạy, dễ kiểm chứng tự động và đáng tin cậy để kỹ sư đo đạc sau mỗi thay đổi.',
      },
      {
        id: 'opt-weak-challenging',
        label: 'Tính thử thách vì bài toán chưa đủ độ phức tạp để làm mô hình bối rối',
        feedback:
          'Viết kịch bản hay vốn rất khó, nhưng độ khó cao mà không có cơ chế chấm nhanh và chuẩn xác thì benchmark gần như không thể dùng cho vòng lặp kỹ thuật.',
      },
      {
        id: 'opt-weak-size',
        label: 'Số lượng bài toán quá ít vì benchmark hữu ích luôn phải có tối thiểu mười nghìn mẫu',
        feedback:
          'Năm trăm tác vụ là quy mô lớn; vấn đề làm benchmark tê liệt là chi phí và độ trễ của khâu chấm điểm chứ không phải thiếu số lượng mẫu.',
      },
    ],
    correctOptionId: 'opt-weak-verify',
    knowledge: {
      title: 'Cân bằng bảy thuộc tính của một benchmark hữu ích',
      paragraphs: [
        'Một benchmark tốt là phương tiện truyền đạt trung thực những gì agent làm được và chưa làm được. Về mặt thiết kế, nó cần hội tụ bảy phẩm chất: đủ thử thách để còn dư địa cải tiến, tự nhiên sát công việc thật, có độ phân biệt rõ giữa các hệ thống, dễ cài đặt chạy lại, dễ kiểm chứng tự động, dễ diễn giải nguyên nhân lỗi và bền vững trước lối tắt.',
        'Trong thực tế luôn tồn tại sự đánh đổi giữa các phẩm chất này. Những tác vụ càng mở và tự nhiên thì việc viết bộ kiểm chứng tự động khách quan càng khó, dễ rơi vào cảnh chấm cảm tính hoặc quá chậm.',
        'Ngoài chất lượng đề bài, con số công bố chỉ đáng tin khi tuân thủ giao thức chạy công bằng, ghi nhận đầy đủ phiên bản để tái lập, báo cáo kèm sai số và chi phí, đồng thời tuyệt đối không tinh chỉnh hệ thống trực tiếp trên tập kiểm tra.',
      ],
    },
  },
  {
    id: 'benchmark-pitfalls-scaffolding',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-1',
    lessonId: 'lesson-evals-01',
    orderInQuiz: 4,
    shortTitle: 'Bẫy Benchmark và Scaffold',
    prompt:
      'Một bài đăng kỹ thuật tuyên bố mô hình A vượt mô hình B tận 8 điểm trên cùng một benchmark coding, nhưng khi đọc kỹ phụ lục mới thấy mô hình A được chạy với agent scaffold có thêm công cụ tìm kiếm tệp chuyên biệt, giới hạn 100 bước và lấy kết quả tốt nhất trong 5 lần thử, còn mô hình B chỉ chạy mặc định 30 bước trong 1 lần. Sai sót nghiêm trọng nhất ở đây là gì?',
    options: [
      {
        id: 'opt-unfair-protocol',
        label:
          'Vi phạm giao thức đánh giá khi thay đổi scaffold, ngân sách bước và chọn lọc lượt chạy may mắn nhưng vẫn gán toàn bộ chênh lệch điểm cho mô hình',
        feedback:
          'Chính xác. Khi scaffold, số bước tối đa và số lần thử khác nhau, bảng điểm không còn đo riêng năng lực mô hình mà trộn lẫn cả lợi thế hệ thống xung quanh.',
      },
      {
        id: 'opt-docker-version',
        label:
          'Không dùng chung một giao diện đồ họa để hiển thị biểu đồ cột khi công bố kết quả',
        feedback:
          'Hình thức vẽ biểu đồ không làm sai lệch bản chất phép đo; nguyên nhân khiến kết luận mất giá trị là so sánh sai lệch điều kiện thực thi.',
      },
      {
        id: 'opt-too-many-tasks',
        label:
          'Chạy trên toàn bộ tập tác vụ thay vì tự chọn ra mười bài mà mô hình A làm tốt nhất',
        feedback:
          'Tự lọc ra các bài có lợi cho mô hình của mình mới là hành vi thiên vị; đánh giá chuẩn phải chạy đầy đủ tập đề theo đúng quy ước.',
      },
      {
        id: 'opt-missing-finetune',
        label:
          'Chưa huấn luyện tinh chỉnh mô hình A trực tiếp trên đáp án của tập kiểm tra trước khi đo',
        feedback:
          'Tinh chỉnh trên tập kiểm tra là lỗi rò rỉ dữ liệu làm hỏng hoàn toàn tính trung thực của benchmark.',
      },
    ],
    correctOptionId: 'opt-unfair-protocol',
    knowledge: {
      title: 'Tách bạch năng lực mô hình khỏi lợi thế của scaffold và giao thức',
      paragraphs: [
        'Điểm số benchmark không bao giờ chỉ phản ánh riêng trọng số mô hình, mà là kết quả của cả cặp mô hình và agent harness. Thay đổi danh sách công cụ, cách nén ngữ cảnh, giới hạn số vòng lặp hay nhiệt độ sinh chữ đều có thể kéo điểm số lên hoặc xuống hàng chục phần trăm.',
        'Một cạm bẫy phổ biến khác là báo cáo kết quả của lượt chạy may mắn nhất như thể đó là hiệu suất một lần thử, hoặc tối ưu trực tiếp các tham số chỉ để đẹp số trên tập kiểm tra theo quy luật Goodhart. Khi thước đo trở thành mục tiêu tối ưu bằng mọi giá, nó mất luôn giá trị đo lường.',
        'Để phép so sánh công bằng và tái lập được, mọi công bố điểm chuẩn phải giữ nguyên giao thức chuẩn của benchmark, hoặc nếu thay đổi scaffold và ngân sách thì phải nêu minh bạch sự khác biệt kèm chi phí tiêu tốn trên mỗi tác vụ.',
      ],
    },
  },
  {
    id: 'task-verifier-fidelity',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-1',
    lessonId: 'lesson-evals-01',
    orderInQuiz: 5,
    shortTitle: 'Khớp Task và Verifier',
    prompt:
      'Khi tự xây một tác vụ đánh giá mới, bạn viết trong instruction.md rằng "Hãy xử lý tệp CSV đầu vào để xuất báo cáo tổng hợp theo tháng tại /app/report.json". Nhưng trong tệp kiểm thử test_outputs.py, bạn lại kiểm tra thêm rằng các khóa trong JSON phải sắp xếp theo thứ tự bảng chữ cái và báo cáo phải bỏ qua các dòng có giá trị âm dù đề bài không hề nhắc tới hai quy tắc này. Vấn đề này gọi là gì?',
    options: [
      {
        id: 'opt-fidelity-mismatch',
        label:
          'Mất độ trung thực giữa đề bài và bộ chấm điểm, tạo ra các kết quả trượt oan dù agent làm đúng yêu cầu được giao',
        feedback:
          'Chính xác. Mọi điều kiện mà verifier kiểm tra phải được nêu rõ hoặc hàm ý hiển nhiên trong đề bài; giấu yêu cầu ngầm khiến mô hình bị đánh rớt vì đoán ý chứ không phải thiếu năng lực.',
      },
      {
        id: 'opt-reward-hacking',
        label:
          'Lỗ hổng reward hacking giúp agent dễ dàng qua mặt bài kiểm tra mà không cần tính toán',
        feedback:
          'Kiểm tra thừa điều kiện chưa nêu làm tăng tỷ lệ âm tính giả khiến lời giải đúng bị đánh trượt, ngược với lỗi quá lỏng khiến lời giải sai lọt qua.',
      },
      {
        id: 'opt-saturation',
        label:
          'Hiện tượng bão hòa benchmark vì mô hình đã đạt điểm tuyệt đối trên mọi lượt chạy',
        feedback:
          'Tỷ lệ trượt do đề bài thiếu thông số không phải bão hòa năng lực mô hình, mà là lỗi thiết kế đề bài.',
      },
      {
        id: 'opt-position-bias',
        label:
          'Thiên kiến vị trí của bộ chấm khi so sánh hai tệp báo cáo đặt cạnh nhau',
        feedback:
          'Bài kiểm tra bằng script Python không mắc thiên kiến vị trí của mô hình ngôn ngữ; lỗi ở đây là yêu cầu ngầm không nằm trong đề bài.',
      },
    ],
    correctOptionId: 'opt-fidelity-mismatch',
    knowledge: {
      title: 'Giữ tương ứng một đối một giữa đề bài và bộ kiểm chứng',
      paragraphs: [
        'Độ trung thực giữa tác vụ và bộ kiểm chứng đòi hỏi đề bài và mã chấm điểm phải mô tả cùng một hợp đồng kỹ thuật. Mọi hành vi mà verifier kiểm tra đều phải được nêu rõ hoặc suy ra tự nhiên từ đề bài, ngược lại mọi yêu cầu đã viết trong đề bài đều phải có bước kiểm tra tương ứng.',
        'Nếu verifier quá khắt khe vào các chi tiết ngầm như tên biến nội bộ hay định dạng không nêu trước, những agent giải đúng bằng hướng khác lời giải mẫu sẽ bị đánh trượt oan. Ngược lại, nếu verifier chỉ kiểm tra sự tồn tại của tệp hoặc tìm từ khóa qua loa, agent có thể tạo tệp rỗng để lách qua bài chấm.',
        'Một bộ kiểm chứng chuẩn mực luôn phải cho điểm không ở trạng thái khởi tạo ban đầu, cho điểm tuyệt đối với lời giải mẫu và chấp nhận mọi phương án đúng hợp lệ của các mô hình khác nhau.',
      ],
    },
  },

  // =========================================================================
  // QUIZ 2: Terminal-Bench, SWE-bench và Harbor (4 islands)
  // =========================================================================
  {
    id: 'humaneval-to-swebench',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-2',
    lessonId: 'lesson-evals-04',
    orderInQuiz: 1,
    shortTitle: 'Từ HumanEval đến SWE-bench',
    prompt:
      'Một mô hình mới đạt trên 90 phần trăm ở HumanEval nhưng khi đưa vào sửa lỗi trên kho mã nguồn Django thật lại loay hoay không biết sửa tệp nào và thường làm hỏng các tính năng cũ đang chạy tốt. Vì sao SWE-bench phản ánh năng lực kỹ sư phần mềm thực tế tốt hơn hẳn HumanEval?',
    options: [
      {
        id: 'opt-repo-scale-tests',
        label:
          'SWE-bench buộc agent đọc hiểu cả kho mã nguồn lớn từ issue GitHub thật và chấm bằng cả test sửa lỗi F2P lẫn test hồi quy P2P của dự án',
        feedback:
          'Chính xác. Khác với viết một hàm độc lập ở HumanEval, SWE-bench kiểm tra khả năng định vị mã trong repo phức tạp và vá lỗi mà không làm vỡ hành vi sẵn có.',
      },
      {
        id: 'opt-longer-prompts',
        label:
          'SWE-bench chỉ đơn giản dịch các bài toán HumanEval sang câu đề bài dài hơn để kiểm tra giới hạn token',
        feedback:
          'SWE-bench lấy dữ liệu từ các issue và pull request thực tế trên GitHub chứ không phải viết dài thêm bài toán hàm đơn lẻ.',
      },
      {
        id: 'opt-no-tests',
        label:
          'SWE-bench bỏ hoàn toàn unit test và chỉ dùng mắt thường chấm phong cách đặt tên biến',
        feedback:
          'SWE-bench chấm điểm hoàn toàn tự động bằng chính bộ kiểm thử thực thi của kho mã nguồn chứ không bỏ unit test.',
      },
      {
        id: 'opt-single-file',
        label:
          'SWE-bench đóng gói mọi dự án vào đúng một tệp Python ngắn để mô hình khỏi phải dùng lệnh tìm kiếm',
        feedback:
          'Chính cấu trúc nhiều thư mục và nhiều tệp phụ thuộc lẫn nhau mới là điểm làm SWE-bench gần với công việc kỹ sư thật.',
      },
    ],
    correctOptionId: 'opt-repo-scale-tests',
    knowledge: {
      title: 'Bước nhảy từ sinh hàm đơn lẻ sang sửa lỗi cấp độ kho mã nguồn',
      paragraphs: [
        'HumanEval từng đặt nền móng cho việc đánh giá khả năng viết mã của mô hình ngôn ngữ bằng các hàm ngắn gọn tự khép kín. Tuy nhiên, kỹ sư phần mềm thực thụ hiếm khi chỉ viết một hàm tách biệt từ tờ giấy trắng; các mô hình hiện đại cũng nhanh chóng đạt điểm gần bão hòa trên dạng bài đơn giản này.',
        'SWE-bench đưa bài đánh giá vào thực tế bằng cách ghép các issue trên GitHub cùng bản chụp kho mã nguồn tại thời điểm trước khi sửa. Agent phải tự tìm tệp liên quan, đọc ngữ cảnh nhiều mô-đun và tạo bản vá hoàn chỉnh.',
        'Khâu chấm điểm của SWE-bench kiểm tra song song hai nhóm bài test trong dự án: nhóm bài test trước đó trượt nay phải chạy qua để chứng minh lỗi đã được sửa, và nhóm bài test vốn đang đạt phải tiếp tục đạt để bảo đảm bản vá không gây hỏng hóc dây chuyền.',
      ],
    },
  },
  {
    id: 'terminal-bench-cli-tasks',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-2',
    lessonId: 'lesson-evals-03',
    orderInQuiz: 2,
    shortTitle: 'Tác vụ CLI Terminal-Bench',
    prompt:
      'So với SWE-bench vốn gắn chặt với việc viết bản vá cho kho mã nguồn phần mềm, Terminal-Bench mở rộng phạm vi đánh giá agent sang hướng nào?',
    options: [
      {
        id: 'opt-open-cli-tasks',
        label:
          'Đánh giá các tác vụ dài hơi thực hiện hoàn toàn qua dòng lệnh như quản trị hệ thống, bảo mật, xử lý dữ liệu và khoa học tính toán, chấm bằng trạng thái môi trường cuối',
        feedback:
          'Chính xác. Terminal-Bench coi bash là công cụ vạn năng để kiểm tra mọi công việc thực tế trên máy tính qua terminal trong container riêng biệt.',
      },
      {
        id: 'opt-gui-clicks',
        label:
          'Chỉ đo tốc độ nhấp chuột trên giao diện đồ họa desktop mà cấm tuyệt đối việc gõ lệnh shell',
        feedback:
          'Nhấp chuột trên màn hình desktop là trọng tâm của OSWorld, còn Terminal-Bench tập trung vào môi trường dòng lệnh không cần giao diện đồ họa.',
      },
      {
        id: 'opt-chat-only',
        label:
          'Đánh giá hội thoại chăm sóc khách hàng nhiều lượt dựa trên cơ sở dữ liệu đặt vé',
        feedback:
          'Bài toán chăm sóc khách hàng theo chính sách hội thoại là đặc trưng của Tau-bench, không phải mục tiêu của Terminal-Bench.',
      },
      {
        id: 'opt-static-qa',
        label:
          'Chấm trắc nghiệm kiến thức câu lệnh Linux mà không khởi chạy hệ điều hành thật',
        feedback:
          'Terminal-Bench đặt agent vào container Docker chạy thật và kiểm tra trạng thái hệ thống sau khi agent thao tác, chứ không hỏi lý thuyết suông.',
      },
    ],
    correctOptionId: 'opt-open-cli-tasks',
    knowledge: {
      title: 'Dùng một giao diện terminal để đo năng lực máy tính toàn diện',
      paragraphs: [
        'Dù rất giá trị, SWE-bench vẫn bị đóng khung trong kịch bản đọc issue và tạo patch cho một kho mã nguồn có sẵn. Trong công việc thực tế, kỹ sư và nhà nghiên cứu còn phải cài đặt dịch vụ, khôi phục hệ thống lỗi, dựng mô hình học máy, xử lý tệp nhị phân hay cấu hình mạng.',
        'Terminal-Bench mở rộng bài đánh giá ra mọi tác vụ có thể thực thi qua giao diện dòng lệnh bash. Với triết lý xem bash là công cụ phổ quát duy nhất, agent có thể tự gọi trình biên dịch, viết kịch bản tạm thời, kiểm tra tiến trình hay gỡ rối môi trường qua nhiều chục bước.',
        'Mỗi tác vụ của Terminal-Bench chạy trong một Docker container riêng với tài nguyên đầu vào cụ thể và được chấm ở cuối lượt bằng bộ kiểm thử ẩn kiểm tra trực tiếp kết quả trên hệ thống tệp hoặc dịch vụ.',
      ],
    },
  },
  {
    id: 'docker-harbor-isolation',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-2',
    lessonId: 'lesson-evals-03',
    orderInQuiz: 3,
    shortTitle: 'Cô lập Docker và Harbor',
    prompt:
      'Quan sát cấu trúc chuẩn của một tác vụ trong Harbor dưới đây. Tại sao Harbor không đóng gói thư mục tests/ vào image Docker ngay từ lúc agent bắt đầu chạy mà chỉ nạp nó vào ở bước kiểm chứng sau cùng?',
    snippetLines: [
      'my-task/',
      '  instruction.md      # Đề bài giao cho agent',
      '  task.toml           # Cấu hình tài nguyên và thời gian',
      '  environment/        # Dockerfile và dữ liệu khởi tạo cho agent',
      '  solution/solve.sh   # Lời giải chuẩn để kiểm thử oracle',
      '  tests/test.sh       # Bộ kiểm chứng chấm điểm cuối lượt',
    ],
    options: [
      {
        id: 'opt-prevent-cheat',
        label:
          'Để ngăn agent đọc trộm đáp án trong tệp test hoặc sửa thẳng mã kiểm thử nhằm gian lận điểm số (reward hacking)',
        feedback:
          'Chính xác. Tách biệt môi trường chạy của agent khỏi bộ kiểm thử của verifier là lớp phòng vệ bắt buộc để bảo vệ tính trung thực của điểm số.',
      },
      {
        id: 'opt-save-ram',
        label:
          'Vì Docker không thể sao chép quá ba thư mục vào cùng một container khi xây dựng image',
        feedback:
          'Docker không có giới hạn như vậy; lý do tách thư mục tests và solution là vấn đề cô lập thông tin bảo mật đánh giá.',
      },
      {
        id: 'opt-faster-llm',
        label:
          'Để giúp mô hình ngôn ngữ sinh chữ nhanh hơn nhờ không phải nạp thư mục tests vào trọng số mạng',
        feedback:
          'Thư mục trên đĩa không nằm trong trọng số mô hình; vấn đề là nếu tệp kiểm thử nằm trong container thì agent có thể dùng lệnh bash để đọc mất đáp án.',
      },
      {
        id: 'opt-oracle-skip',
        label:
          'Vì lời giải oracle không bao giờ được chạy qua bộ kiểm thử ở thư mục tests/',
        feedback:
          'Ngược lại, Harbor luôn chạy lời giải oracle qua đúng bộ tests/ giống như chạy mô hình thật để xác nhận tác vụ đạt chuẩn và có thể giải được.',
      },
    ],
    correctOptionId: 'opt-prevent-cheat',
    knowledge: {
      title: 'Tái lập bằng Docker và cô lập kiểm thử bằng Harbor',
      paragraphs: [
        'Một bài kiểm tra chạy tốt trên máy cá nhân vẫn rất dễ hỏng trên máy đồng nghiệp do khác hệ điều hành, phiên bản Python hay thiếu thư viện hệ thống. Docker giải quyết triệt để vấn đề này bằng cách đóng gói toàn bộ hệ điều hành, công cụ và tệp khởi tạo vào một container đồng nhất.',
        'Trên nền tảng đó, Harbor chuẩn hóa định dạng tác vụ để điều phối toàn bộ vòng đời đánh giá từ lúc khởi chạy agent, thu thập nhật ký cho đến khi chấm điểm. Thư mục giải pháp tham chiếu cũng được tách riêng để phục vụ bước kiểm tra oracle nhằm chứng minh tác vụ luôn đạt điểm tối đa với lời giải đúng.',
        'Quan trọng nhất, Harbor giữ kín thư mục kiểm thử trong suốt thời gian agent hoạt động và chỉ gắn vào chạy sau khi agent đã dừng. Nhờ vậy, agent không thể đọc trộm test case, dò đáp án hay sửa thẳng mã chấm điểm để qua mặt hệ thống.',
      ],
    },
  },
  {
    id: 'trajectory-error-analysis',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-2',
    lessonId: 'lesson-evals-03',
    orderInQuiz: 4,
    shortTitle: 'Phân tích lỗi Trajectory',
    prompt:
      'Sau khi chạy 5 lượt thử trên một tác vụ Terminal-Bench mới, bạn thấy điểm reward đều bằng 0. Mở nhật ký trajectory ra xem, bạn nhận ra agent tìm đúng tệp cấu hình ở bước 3 và sửa đúng lỗi ở bước 6, nhưng đến bước 8 lại chạy nhầm lệnh khởi động lại khiến dịch vụ tắt hẳn do thiếu biến môi trường không được mô tả trong đề bài. Hành động tiếp theo hợp lý nhất là gì?',
    options: [
      {
        id: 'opt-fix-task-spec',
        label:
          'Chỉnh lại môi trường hoặc bổ sung rõ ràng hướng dẫn vận hành dịch vụ vào instruction.md vì lỗi bắt nguồn từ khuyết tật của đề bài chứ không phải do mô hình yếu',
        feedback:
          'Chính xác. Đọc trajectory giúp phân biệt rõ thất bại do năng lực mô hình với thất bại do hạ tầng hay đề bài thiếu sót, từ đó giữ chất lượng benchmark sạch sẽ.',
      },
      {
        id: 'opt-report-zero',
        label:
          'Giữ nguyên đề bài bị lỗi rồi kết luận mô hình đạt không phần trăm để chứng tỏ benchmark rất khó',
        feedback:
          'Một bài toán khó vì thiếu thông tin ẩn sẽ đo nhiễu hạ tầng chứ không đo đúng năng lực giải quyết vấn đề của agent.',
      },
      {
        id: 'opt-raise-temp',
        label:
          'Tăng nhiệt độ của mô hình lên tối đa và chạy lại năm mươi lần để hy vọng nó đoán trúng biến môi trường',
        feedback:
          'Bắt agent đoán mò thông tin bị giấu không phải cách đánh giá kỹ thuật lành mạnh và chỉ làm lãng phí tài nguyên.',
      },
      {
        id: 'opt-delete-logs',
        label:
          'Xóa toàn bộ trajectory và chỉ lưu mỗi con số điểm trung bình cho gọn ổ đĩa',
        feedback:
          'Mất trajectory đồng nghĩa mất khả năng chẩn đoán nguyên nhân hỏng hóc, biến quá trình phát triển agent thành mò mẫm.',
      },
    ],
    correctOptionId: 'opt-fix-task-spec',
    knowledge: {
      title: 'Đọc trajectory để phân biệt lỗi mô hình và lỗi bài đánh giá',
      paragraphs: [
        'Một con số điểm thưởng cuối lượt chỉ cho biết tác vụ đạt hay trượt, hoàn toàn che lấp toàn bộ câu chuyện diễn ra bên trong. Đó là lý do các hạ tầng đánh giá chuẩn mực luôn lưu trọn vẹn biên lai từng lượt thử gồm trajectory chi tiết, nhật ký bộ chấm và các tệp tạo ra.',
        'Khi phân tích trajectory qua nhiều tác vụ, kỹ sư có thể đo tỷ lệ thời gian agent dành cho đọc hiểu mã nguồn so với sửa mã, phát hiện đoạn chuyển tiếp từ khám phá sang thực thi hay các vòng lặp gõ lại cùng một lệnh thất bại.',
        'Quan trọng hơn, đọc trajectory thường phơi bày những lỗ hổng tinh vi ngay trong chính bộ đánh giá như môi trường thiếu phụ thuộc hoặc đề bài mơ hồ. Chỉ khi loại bỏ sạch các lỗi hạ tầng này, tỷ lệ trượt của mô hình mới thật sự là bằng chứng đáng tin cậy về giới hạn năng lực.',
      ],
    },
  },

  // =========================================================================
  // QUIZ 3: Ba loại Bộ chấm và LLM-as-a-Judge (5 islands)
  // =========================================================================
  {
    id: 'three-grader-types',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-3',
    lessonId: 'lesson-evals-02',
    orderInQuiz: 1,
    shortTitle: 'Ba loại Bộ chấm điểm',
    prompt:
      'Bạn xây dựng một agent hỗ trợ kỹ sư tái cấu trúc mã nguồn: bản vá vừa phải giữ nguyên hành vi đúng qua toàn bộ bộ test tự động, vừa phải cải thiện độ rõ ràng và tính dễ đọc của hàm mới viết. Kiến trúc chấm điểm nào kết hợp tối ưu ưu điểm của các loại bộ chấm?',
    options: [
      {
        id: 'opt-hybrid-graders',
        label:
          'Dùng bộ chấm bằng code để kiểm tra test và cú pháp bắt buộc, kết hợp LLM-as-a-Judge chấm độ rõ ràng theo rubric và người thật rà soát mẫu định kỳ',
        feedback:
          'Chính xác. Tận dụng tốc độ và độ chắc chắn của code cho phần xác định, đồng thời dùng mô hình ngôn ngữ đã kiểm chứng với người cho tiêu chí chất lượng mở.',
      },
      {
        id: 'opt-human-only',
        label:
          'Thuê lập trình viên đọc tay từng dòng ở mọi lượt chạy thử nghiệm và bỏ luôn bộ unit test tự động',
        feedback:
          'Chấm tay toàn bộ vừa chậm vừa đắt đỏ không thể chạy theo từng lần sửa code, trong khi unit test vốn kiểm tra tính đúng đắn nhanh và chuẩn hơn nhiều.',
      },
      {
        id: 'opt-regex-readability',
        label:
          'Viết biểu thức chính quy đếm số dòng chú thích để kết luận mã nguồn có sạch đẹp hay không',
        feedback:
          'Đếm dòng chú thích bằng code rất cứng nhắc và dễ bị lách, không thể thay thế đánh giá ngữ nghĩa về cấu trúc và tính dễ đọc của mã.',
      },
      {
        id: 'opt-llm-skip-tests',
        label:
          'Bỏ chạy unit test mà chỉ đưa bản vá cho LLM đọc lướt rồi đoán xem mã có chạy đúng không',
        feedback:
          'Khi đã có thể chạy kiểm thử xác định bằng code thì không nên giao việc đoán kết quả thực thi cho mô hình vốn có tính ngẫu nhiên.',
      },
    ],
    correctOptionId: 'opt-hybrid-graders',
    knowledge: {
      title: 'Phối hợp đúng ba họ bộ chấm: Code, Con người và Mô hình ngôn ngữ',
      paragraphs: [
        'Mỗi tác vụ agent đòi hỏi một sự cân bằng khác nhau giữa chi phí, tốc độ, độ tin cậy và khả năng cảm nhận sắc thái. Bộ chấm bằng code như unit test, kiểm tra trạng thái cơ sở dữ liệu hay phân tích tĩnh rất nhanh, rẻ và nhất quán tuyệt đối, nhưng lại bất lực với các câu hỏi có nhiều lời giải đúng hoặc cần đánh giá chất lượng trình bày.',
        'Bộ chấm bằng con người là chuẩn vàng về độ sát thực tế cho những sản phẩm mang tính sáng tạo hoặc trải nghiệm, song lại cực kỳ tốn kém, kéo dài nhiều ngày và khó lặp lại y hệt khi đổi nhóm người chấm.',
        'LLM-as-a-Judge lấp khoảng trống ở giữa khi chấm được tiêu chí định tính ở quy mô lớn và tốc độ cao, nhưng bản thân nó cũng mang tính ngẫu nhiên và thiên kiến. Giải pháp thực dụng nhất là luôn ưu tiên bộ chấm code ở bất kỳ chỗ nào kiểm tra được chắc chắn, chỉ dùng mô hình ngôn ngữ cho phần mở và giữ con người làm mỏ neo hiệu chỉnh.',
      ],
    },
  },
  {
    id: 'judge-prompt-rubric-design',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-3',
    lessonId: 'lesson-evals-02',
    orderInQuiz: 2,
    shortTitle: 'Thiết kế Prompt & Rubric',
    prompt:
      'Khi dùng mô hình ngôn ngữ để chấm kết quả của một agent làm việc trên thư mục dự án có hàng chục tệp tin, cách thiết kế nào giúp tăng độ khớp với chuyên gia con người rõ rệt nhất so với việc chỉ gửi câu tóm tắt cuối cùng kèm câu lệnh "Hãy chấm từ 1 đến 10"?',
    options: [
      {
        id: 'opt-rubric-cot-workspace',
        label:
          'Cung cấp rubric phân tách từng tiêu chí rõ ràng, yêu cầu giải thích lập luận trước khi cho điểm và cho phép judge tự duyệt tệp trong workspace nếu cần xác minh',
        feedback:
          'Chính xác. Rubric chi tiết cùng bước phân tích trước khi chốt điểm giảm nhiễu đánh giá, còn khả năng tự kiểm tra workspace giúp judge không bị lừa bởi lời tóm tắt tự khen của agent.',
      },
      {
        id: 'opt-single-number',
        label:
          'Ép judge chỉ được in ra duy nhất một con số từ 1 đến 10 và cấm giải thích lý do để tiết kiệm token',
        feedback:
          'Bỏ qua bước lập luận và không có rubric cụ thể khiến điểm số của mô hình rất thất thường và dễ lệch khỏi tiêu chuẩn của con người.',
      },
      {
        id: 'opt-only-final-msg',
        label:
          'Chỉ đưa đoạn báo cáo ngắn gọn do chính agent tự viết ở lượt cuối và tin rằng nó phản ánh đủ mọi tệp đã sửa',
        feedback:
          'Agent hoàn toàn có thể tóm tắt lạc quan quá mức hoặc che giấu lỗi còn tồn tại trong mã nguồn nếu judge không kiểm chứng trực tiếp môi trường.',
      },
      {
        id: 'opt-random-rubric',
        label:
          'Không đặt tiêu chí chấm cố định để mỗi lượt chạy mô hình tự sáng tạo thang đo mới',
        feedback:
          'Thay đổi thang đo ngẫu nhiên khiến kết quả giữa các phiên bản agent không thể so sánh được với nhau.',
      },
    ],
    correctOptionId: 'opt-rubric-cot-workspace',
    knowledge: {
      title: 'Từ rubric tường minh đến Agent-as-a-Judge kiểm chứng workspace',
      paragraphs: [
        'Một câu lệnh chấm điểm mơ hồ như "Hãy đánh giá chất lượng câu trả lời trên thang mười" thường cho ra kết quả trôi nổi vì mỗi lần mô hình có thể tự hiểu tiêu chí theo một kiểu khác. Thiết kế rubric tốt cần chia nhỏ yêu cầu thành các khẳng định hoặc thang đo cụ thể, mô tả rõ mức đạt hay chưa đạt và kèm đáp án tham chiếu khi có.',
        'Thực nghiệm cho thấy yêu cầu mô hình chấm viết ra phân tích theo từng tiêu chí trước khi kết luận điểm số giúp tăng mạnh độ tương đồng với chuyên gia so với việc bắt xuất ngay con số cuối.',
        'Đặc biệt với agent tạo ra cả một không gian làm việc phức tạp thay vì một đoạn văn bản, mô hình chấm cũng có thể đóng vai trò một agent biết tự tìm kiếm, đọc tệp và rà soát trajectory để xác minh từng yêu cầu kỹ thuật thay vì nghe một chiều lời tự báo cáo.',
      ],
    },
  },
  {
    id: 'pairwise-vs-pointwise-judge',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-3',
    lessonId: 'lesson-evals-02',
    orderInQuiz: 3,
    notebookId: 'nb-evals-pass-k',
    shortTitle: 'Chấm Pairwise vs Pointwise',
    prompt:
      'Một nhóm đang phát triển trợ lý soạn thảo văn bản cần nhận ra những cải tiến tinh tế về văn phong và mức độ bám sát ngữ cảnh giữa phiên bản mới và phiên bản hiện tại, trong khi thang điểm đơn lẻ từ 1 đến 5 thường cho cả hai bản cùng mức 4 điểm. Hình thức chấm nào giúp tách biệt sự hơn thua nhạy hơn?',
    options: [
      {
        id: 'opt-pairwise',
        label:
          'Chấm so sánh cặp bằng cách đặt đầu ra của hai phiên bản cạnh nhau cho cùng đề bài để judge chọn phương án tốt hơn',
        feedback:
          'Chính xác. So sánh cặp phát hiện rất nhạy các khác biệt chất lượng tinh tế mà thang điểm tuyệt đối hay gom chung vào một mức giữa.',
      },
      {
        id: 'opt-pointwise-narrow',
        label:
          'Tiếp tục chấm đơn lẻ từng bài nhưng thu hẹp thang điểm xuống chỉ còn hai mức đạt hoặc không đạt',
        feedback:
          'Thu hẹp thang chấm đơn lẻ càng làm mất khả năng phân biệt hai bài đều ở mức khá nhưng một bài tự nhiên và súc tích hơn.',
      },
      {
        id: 'opt-bleu-score',
        label:
          'Chuyển về đo độ trùng lặp từ khóa bề mặt bằng chỉ số từ vựng truyền thống',
        feedback:
          'Độ trùng lặp từ khóa không nắm bắt được sắc thái văn phong hay sự tinh tế về ngữ cảnh giữa hai phiên bản.',
      },
      {
        id: 'opt-ignore-baseline',
        label:
          'Chỉ chấm riêng phiên bản mới mà không giữ kết quả đối chiếu nào từ phiên bản cũ',
        feedback:
          'Không đối chiếu với phiên bản cũ khiến bạn không có thước đo tỷ lệ thắng để biết thay đổi mới có thực sự cải thiện chất lượng hay không.',
      },
    ],
    correctOptionId: 'opt-pairwise',
    knowledge: {
      title: 'Chọn chấm đơn lẻ Pointwise hay so sánh cặp Pairwise',
      paragraphs: [
        'Khi xây dựng LLM-as-a-Judge, kỹ sư thường đứng trước hai lựa chọn định dạng: chấm đơn lẻ từng phương án theo thang điểm cố định, hoặc đặt hai phương án cạnh nhau để chọn bên tốt hơn. Mỗi cách phục vụ một bài toán khác nhau trong quy trình kỹ thuật.',
        'Chấm đơn lẻ cho mỗi đầu ra một điểm số hoặc trạng thái đạt trượt độc lập, giúp dễ dàng theo dõi xu hướng chất lượng qua nhiều tuần và đặt ngưỡng chặn tự động khi triển khai. Tuy vậy, giám khảo ngôn ngữ thường khó giữ mốc điểm tuyệt đối ổn định ở vùng ranh giới, dễ gom nhiều câu trả lời khá khác nhau vào cùng một mức điểm giữa.',
        'Ngược lại, so sánh cặp tận dụng khả năng phân biệt tương đối vốn rất tự nhiên đối với cả con người lẫn mô hình. Phương pháp này cực kỳ hiệu quả khi đối đầu hai phiên bản A và B để tính tỷ lệ thắng hoặc xếp hạng Elo, nhưng đổi lại cần chạy cặp đối xứng để tránh lệ thuộc thứ tự trình bày.',
      ],
      comparison: {
        leftTitle: 'Pointwise (Chấm đơn lẻ)',
        leftText:
          'Chấm độc lập từng đầu ra trên thang chuẩn. Tiện theo dõi ngưỡng hồi quy theo thời gian với chi phí tuyến tính.',
        rightTitle: 'Pairwise (So sánh cặp)',
        rightText:
          'Đặt hai đầu ra cạnh nhau để chọn bên tốt hơn. Rất nhạy với khác biệt tinh tế, phù hợp tính tỷ lệ thắng khi A/B test.',
      },
    },
  },
  {
    id: 'llm-as-a-judge-biases',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-3',
    lessonId: 'lesson-evals-02',
    orderInQuiz: 4,
    notebookId: 'nb-evals-pass-k',
    shortTitle: 'Thiên kiến LLM-as-a-Judge',
    prompt:
      'Khi dùng một mô hình ngôn ngữ chấm so sánh cặp hai câu trả lời A và B, nhóm kỹ sư phát hiện dù tăng bộ đề từ 100 lên 2.000 câu hỏi, câu trả lời được đặt ở vị trí đầu tiên hoặc viết dài dòng hơn hẳn vẫn thắng áp đảo ngay cả khi nội dung kém chính xác hơn. Cách khắc phục trực tiếp nhất cho thiên kiến vị trí là gì?',
    options: [
      {
        id: 'opt-swap-order',
        label:
          'Chấm mỗi cặp hai lần theo cả hai thứ tự (A trước B sau và B trước A sau), chỉ ghi nhận thắng rõ ràng khi kết quả nhất quán sau khi đảo vị trí',
        feedback:
          'Chính xác. Vì thiên kiến vị trí là sai số hệ thống luôn nghiêng về một phía nên tăng số câu hỏi không tự triệt tiêu được; đảo vị trí hai lượt là cách phát hiện và khử nhiễu hiệu quả.',
      },
      {
        id: 'opt-more-samples',
        label:
          'Tăng thêm lên 10.000 câu hỏi với cùng thứ tự đặt cố định vì luật số lớn sẽ tự xóa bỏ thiên kiến',
        feedback:
          'Luật số lớn chỉ giảm phương sai ngẫu nhiên chứ không làm biến mất sai lệch có hệ thống luôn ưu tiên cùng một vị trí.',
      },
      {
        id: 'opt-make-longer',
        label:
          'Huấn luyện mô hình của bạn viết câu trả lời dài gấp đôi để bù lại bất lợi vị trí',
        feedback:
          'Viết dài dòng hơn để chiều lòng giám khảo là biểu hiện của việc khai thác thiên kiến độ dài chứ không giải quyết vấn đề đo lường trung thực.',
      },
      {
        id: 'opt-same-family-judge',
        label:
          'Dùng chính mô hình đang được đánh giá làm giám khảo tự chấm bài của mình để đảm bảo công tâm',
        feedback:
          'Dùng chính mô hình tự chấm còn làm nảy sinh thêm thiên kiến tự đề cao phong cách của bản thân so với đối thủ.',
      },
    ],
    correctOptionId: 'opt-swap-order',
    knowledge: {
      title: 'Khử thiên kiến hệ thống của giám khảo mô hình ngôn ngữ',
      paragraphs: [
        'Không giống nhiễu ngẫu nhiên có thể tự bù trừ khi lấy trung bình nhiều lần, các thiên kiến của LLM-as-a-Judge là sai số có hệ thống luôn nghiêng về một hướng cố định. Nếu không chủ động xử lý, việc tăng kích thước tập kiểm tra lên hàng nghìn mẫu vẫn cho ra kết luận sai lệch.',
        'Ba thiên kiến phổ biến nhất gồm thiên kiến vị trí khi chuộng phương án xuất hiện trước hoặc sau, thiên kiến độ dài khi nhầm văn bản dài dòng là sâu sắc hơn, và thiên kiến tự đề cao khi mô hình chấm ưu ái văn phong giống mình.',
        'Để chống thiên kiến vị trí, quy trình chuẩn luôn chấm hai lượt đảo ngược thứ tự A và B rồi xử hòa những cặp cho kết quả mâu thuẫn. Với thiên kiến độ dài, kỹ sư cần quy định rõ trong rubric không thưởng điểm cho sự dài dòng hoặc áp dụng bước hồi quy kiểm soát độ dài sau khi chấm.',
      ],
    },
  },
  {
    id: 'calibrating-judge-with-humans',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-3',
    lessonId: 'lesson-evals-02',
    orderInQuiz: 5,
    shortTitle: 'Hiệu chỉnh Judge theo người',
    prompt:
      'Một đội ngũ viết xong prompt cho LLM-as-a-Judge và thấy nó chạy rất ổn định giữa các lần gọi (tự nhất quán 98 phần trăm), nhưng người dùng cuối vẫn phàn nàn chất lượng trợ lý giảm sút sau khi tối ưu theo bộ chấm đó. Bước quan trọng nào đội ngũ đã bỏ qua?',
    options: [
      {
        id: 'opt-human-calibration',
        label:
          'Hiệu chỉnh và kiểm định độ tương đồng của bộ chấm đối chiếu với nhãn đánh giá từ chuyên gia hoặc người dùng thật',
        feedback:
          'Chính xác. Độ tự nhất quán của mô hình chấm không đồng nghĩa với độ đúng; bộ chấm chỉ đáng tin khi được đối chiếu và điều chỉnh để bám sát phán đoán của con người.',
      },
      {
        id: 'opt-higher-temp',
        label:
          'Tăng nhiệt độ của mô hình chấm lên cao hơn để giảm độ tự nhất quán xuống 80 phần trăm',
        feedback:
          'Làm mô hình chấm dao động hơn chỉ gây thêm nhiễu mà không giúp nó phản ánh đúng tiêu chuẩn của người dùng.',
      },
      {
        id: 'opt-bigger-prompt',
        label:
          'Thêm thật nhiều tính từ khen ngợi vào system prompt mà không cần thu thập nhãn mẫu nào từ con người',
        feedback:
          'Chỉnh chữ theo cảm tính mà thiếu dữ liệu chuẩn từ con người không thể biết bộ chấm đang lệch ở tiêu chí nào.',
      },
      {
        id: 'opt-remove-evals',
        label:
          'Xóa bỏ toàn bộ quy trình đánh giá tự động và quay lại tung sản phẩm trực tiếp mà không đo đạc',
        feedback:
          'Bỏ đánh giá tự động làm đội ngũ mất khả năng phát hiện lỗi trước phát hành; giải pháp đúng là căn chỉnh lại bộ chấm theo chuẩn người thật.',
      },
    ],
    correctOptionId: 'opt-human-calibration',
    knowledge: {
      title: 'Kiểm định bộ chấm tự động bằng tập nhãn chuẩn của con người',
      paragraphs: [
        'Một cạm bẫy tinh vi khi dùng LLM-as-a-Judge là nhầm lẫn giữa việc mô hình chấm nhất quán với chính nó và việc nó đánh giá đúng giá trị sản phẩm. Nếu bộ chấm bỏ sót lỗi thực tế mà người dùng quan tâm, mọi vòng tối ưu theo điểm số đó sẽ đẩy hệ thống đi lệch hướng.',
        'Vì vậy, mỗi bộ chấm tự động cần được hiệu chỉnh trên một tập mẫu đại diện có nhãn do chuyên gia miền hoặc người dùng thật gán sẵn. Kỹ sư đo độ đồng thuận giữa máy và người bằng các chỉ số tương quan như Spearman, Kendall hay hệ số kappa, rồi đọc kỹ các ca bất đồng để sửa lại rubric.',
        'Trong trường hợp tác vụ mới chưa có sẵn thang đo chuẩn, các phương pháp như AutoMetrics còn cho phép thu thập dưới một trăm nhãn đánh giá từ con người để tự động chọn lọc và gắn trọng số cho tổ hợp tiêu chí mô phỏng sát nhất phán đoán thực tế.',
      ],
    },
  },

  // =========================================================================
  // QUIZ 4: Đo Độ ổn định và Hạ tầng Đánh giá (4 islands)
  // =========================================================================
  {
    id: 'pass-at-k-vs-pass-pow-k',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-4',
    lessonId: 'lesson-evals-02',
    orderInQuiz: 1,
    notebookId: 'nb-evals-pass-k',
    shortTitle: 'pass@k so với pass^k',
    prompt:
      'Hai agent A và B đều có tỷ lệ thành công trung bình là 50 phần trăm trên tập tác vụ, nhưng agent A có pass@2 đạt 83 phần trăm và pass^2 chỉ còn 17 phần trăm, còn agent B có cả pass@2 lẫn pass^2 đều bằng 50 phần trăm. Nếu bạn đang xây hệ thống tự động hủy đơn hàng và hoàn tiền chạy trực tiếp với khách hàng mà không có bước thử lại ở giữa, nên chọn agent nào và dựa vào chỉ số nào?',
    options: [
      {
        id: 'opt-choose-b-pass-pow',
        label:
          'Chọn agent B và dựa vào pass^k vì sản phẩm cần độ ổn định chắc chắn trên từng lượt tác động thẳng tới khách hàng',
        feedback:
          'Chính xác. Với các tác vụ có tác động ra thế giới thật và không thể thử lại nhiều lần trước khi giao cho người dùng, pass^k mới đo đúng mức độ đáng tin cậy.',
      },
      {
        id: 'opt-choose-a-pass-at',
        label:
          'Chọn agent A và dựa vào pass@2 vì nó đạt tới 83 phần trăm khi được thử hai lần',
        feedback:
          'Agent A có hành vi may rủi kiểu tung đồng xu trên nhiều tác vụ: xác suất hai lượt liên tiếp cùng thành công chỉ có 17 phần trăm, quá rủi ro cho dịch vụ khách hàng.',
      },
      {
        id: 'opt-same-average',
        label:
          'Hai agent hoàn toàn tương đương nhau vì đều đạt trung bình 50 phần trăm nên chọn cái nào cũng được',
        feedback:
          'Cùng mức trung bình 50 phần trăm nhưng phân phối ổn định hoàn toàn khác nhau: agent B giải quyết dứt điểm ổn định một nửa số bài, còn agent A rất bấp bênh.',
      },
      {
        id: 'opt-ignore-k',
        label:
          'Chỉ cần báo cáo điểm pass không ghi số lần thử k và số lượt chạy n để bảng so sánh gọn gàng hơn',
        feedback:
          'Nếu không báo cáo kèm k và tổng số lượt chạy n, các con số pass@k hay pass^k đều vô nghĩa và dễ gây hiểu lầm.',
      },
    ],
    correctOptionId: 'opt-choose-b-pass-pow',
    knowledge: {
      title: 'Một mô hình đúng 80% vẫn hỏng gần 7 trên 10 chuỗi 5 lượt',
      paragraphs: [
        'Do tính ngẫu nhiên của agent, chỉ báo cáo tỷ lệ thành công trung bình dễ che giấu sự khác biệt lớn về độ ổn định. Hai hệ thống cùng đạt trung bình năm mươi phần trăm có thể gồm một hệ thống giải chắc chắn nửa số bài mọi lúc, và một hệ thống tung đồng xu may rủi ở mọi bài.',
        'Chỉ số pass@k đo xác suất có ít nhất một lượt thành công trong k lần thử độc lập, rất hữu ích khi phía sau có bước kiểm tra tự động để nhặt lấy đúng một phương án đạt như sinh nhiều bản vá mã rồi chạy unit test lọc lại.',
        'Ngược lại, pass^k đo xác suất cả k lượt chạy đều thành công liên tiếp. Khi agent phục vụ thẳng người dùng cuối hoặc thực hiện hành động thay đổi trạng thái thật như gửi email hay hoàn tiền, pass^k giảm rất nhanh theo k và mới là thước đo phản ánh trung thực niềm tin vận hành.',
      ],
      comparison: {
        leftTitle: 'pass@k',
        leftText:
          'Tăng dần khi thử nhiều lần. Phù hợp khi được phép chạy lại và có bộ kiểm tra tự động chọn ra kết quả đúng.',
        rightTitle: 'pass^k',
        rightText:
          'Giảm mạnh khi chuỗi tác vụ dài ra. Bắt buộc dùng khi mọi lượt chạy đều chạm trực tiếp người dùng hoặc tạo tác động thật.',
      },
    },
  },
  {
    id: 'tiny-targeted-benchmarks',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-4',
    lessonId: 'lesson-evals-02',
    orderInQuiz: 2,
    shortTitle: 'Benchmark nhỏ nhưng trúng',
    prompt:
      'Một nhóm sản phẩm muốn đánh giá nhanh mỗi khi sửa prompt hoặc đổi công cụ cho agent nội bộ, nhưng hiện tại chạy hết kho 5.000 mẫu tự động sinh ra mất nửa ngày và tốn hàng trăm đô la dù phần lớn mẫu đều quá dễ hoặc trùng lặp. Hướng cải tổ nào hiệu quả nhất?',
    options: [
      {
        id: 'opt-tiny-targeted',
        label:
          'Xây một tập benchmark nhỏ gọn nhưng tuyển chọn kỹ khoảng 20 đến 50 tác vụ nhắm đúng các lỗi thực tế và ranh giới khó của sản phẩm',
        feedback:
          'Chính xác. Một tập nhỏ sạch sẽ, giàu thông tin phân biệt cho vòng lặp kiểm thử nhanh, rẻ và giúp phát hiện ngay tác động của từng chỉnh sửa.',
      },
      {
        id: 'opt-generate-50k',
        label:
          'Sinh thêm 50.000 mẫu tương tự nữa để tăng kích thước tập đánh giá lên gấp mười lần',
        feedback:
          'Nhân bản thêm hàng chục nghìn mẫu trùng lặp và quá dễ chỉ làm chậm vòng lặp phát triển mà không mang lại thêm tín hiệu kỹ thuật.',
      },
      {
        id: 'opt-random-5',
        label:
          'Chạy ngẫu nhiên 5 mẫu bất kỳ mỗi lần sửa code mà không cần cố định bộ đề',
        feedback:
          'Đổi đề ngẫu nhiên ở mỗi lần chạy khiến điểm số giữa hai phiên bản không thể so sánh được với nhau.',
      },
      {
        id: 'opt-drop-all-hard',
        label:
          'Chỉ giữ lại các câu hỏi dễ nhất để bảo đảm hệ thống luôn đạt điểm cao tạo tâm lý yên tâm',
        feedback:
          'Các bài quá dễ không còn tín hiệu phân biệt năng lực, khiến đội ngũ mù mờ trước những lỗi thực sự xảy ra ngoài sản xuất.',
      },
    ],
    correctOptionId: 'opt-tiny-targeted',
    knowledge: {
      title: 'Ít nhưng chất lượng: sức mạnh của tập đánh giá nhỏ và trúng đích',
      paragraphs: [
        'Nhiều đội ngũ mắc sai lầm khi cho rằng bộ đánh giá phải có hàng nghìn tác vụ mới có giá trị. Thực tế, một kho dữ liệu khổng lồ chưa lọc sạch thường chứa đầy bài quá dễ, bài lỗi bộ chấm hoặc các tình huống lặp đi lặp lại, khiến mỗi lần chạy kiểm thử vừa đắt đỏ vừa chậm chạp.',
        'Trong giai đoạn phát triển tích cực, một tập nhỏ được tuyển chọn kỹ lưỡng từ hai mươi đến năm mươi tác vụ thực tế lại mang hiệu quả vượt trội. Chỉ cần những bài toán này đánh trúng các ca biên khó, lỗi người dùng hay gặp và có độ phân biệt rõ ràng giữa các phương án thiết kế.',
        'Khi vòng lặp chạy đánh giá chỉ mất vài phút thay vì nửa ngày, kỹ sư sẵn sàng kiểm chứng mọi thay đổi nhỏ về prompt, công cụ hay cách nén ngữ cảnh một cách có kỷ luật trước khi gộp mã.',
      ],
    },
  },
  {
    id: 'capability-vs-regression-evals',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-4',
    lessonId: 'lesson-evals-02',
    orderInQuiz: 3,
    shortTitle: 'Capability vs Regression',
    prompt:
      'Sau ba tháng cải tiến, agent của bạn đã đạt tỷ lệ thành công 98 phần trăm trên bộ benchmark V1 gồm các tác vụ cơ bản. Bạn vừa xây xong bộ benchmark V2 khó hơn hẳn để thử thách tính năng mới (agent hiện chỉ đạt 35 phần trăm). Bạn nên xử lý bộ V1 như thế nào?',
    options: [
      {
        id: 'opt-graduate-regression',
        label:
          'Chuyển bộ V1 sang làm bộ kiểm thử hồi quy (regression eval) chạy tự động trong CI để ngăn lỗi tái phát, còn bộ V2 làm thước đo năng lực mới (capability eval)',
        feedback:
          'Chính xác. Khi một benchmark năng lực đã bão hòa, nó trở thành lưới an toàn hồi quy bảo vệ các tính năng nền tảng mỗi khi bạn thay đổi hệ thống.',
      },
      {
        id: 'opt-delete-v1',
        label:
          'Xóa hẳn bộ V1 khỏi kho lưu trữ vì mô hình đã đạt 98 phần trăm nên không bao giờ có chuyện làm sai lại',
        feedback:
          'Khi thay đổi prompt, nâng cấp phiên bản mô hình hoặc sửa công cụ để cải thiện V2, agent hoàn toàn có thể đột ngột làm hỏng các tác vụ cơ bản ở V1.',
      },
      {
        id: 'opt-merge-hide-v2',
        label:
          'Dừng phát triển V2 và chỉ tiếp tục báo cáo điểm V1 cho ban lãnh đạo vì số 98 phần trăm đẹp hơn 35 phần trăm',
        feedback:
          'Ôm mãi một benchmark đã bão hòa làm đội ngũ mất khả năng đo tiến bộ thực chất ở các năng lực khó hơn mà sản phẩm đang cần.',
      },
      {
        id: 'opt-lower-v1-standard',
        label:
          'Nới lỏng bộ chấm của V2 cho đến khi đạt 98 phần trăm giống V1 rồi mới bắt đầu cải tiến agent',
        feedback:
          'Nới lỏng bộ chấm để điểm tự động tăng giả tạo sẽ làm mất luôn mục tiêu kỹ thuật của bộ capability eval.',
      },
    ],
    correctOptionId: 'opt-graduate-regression',
    knowledge: {
      title: 'Tách bạch đánh giá năng lực mới và kiểm thử hồi quy trong CI',
      paragraphs: [
        'Một hệ thống đánh giá trưởng thành luôn duy trì hai nhóm bài kiểm tra với mục tiêu đối lập nhau: capability eval để mở rộng giới hạn và regression eval để giữ vững thành quả đã đạt. Nhầm lẫn hai vai trò này dễ khiến đội ngũ hoặc đứng yên tại chỗ, hoặc sửa được tính năng mới nhưng làm vỡ tính năng cũ.',
        'Capability eval gồm các tác vụ khó mà agent hiện tại còn đạt điểm thấp, tạo ra dư địa rõ rệt để kỹ sư nhìn thấy tác động khi nâng cấp kiến trúc hoặc tinh chỉnh prompt. Ngay khi mô hình chinh phục gần như hoàn toàn bộ đề này và điểm số chạm ngưỡng bão hòa, nó không còn nhạy để phân biệt tiến bộ mới nữa.',
        'Lúc đó, bài toán đã bão hòa không bị vứt bỏ mà được chuyển vào tủ đồ kiểm thử hồi quy chạy tự động trên CI. Mọi bản vá hay lần đổi mô hình đều phải vượt qua hàng rào gần một trăm phần trăm của bộ hồi quy này trước khi ra thực tế.',
      ],
      comparison: {
        leftTitle: 'Capability Eval',
        leftText:
          'Tập bài khó còn nhiều dư địa cải tiến. Dùng để định hướng nghiên cứu và đo bước tiến của năng lực mới.',
        rightTitle: 'Regression Eval',
        rightText:
          'Tập bài đã làm chủ ở mức gần 100 phần trăm. Chạy liên tục trong CI để bảo đảm thay đổi mới không làm hỏng việc cũ.',
      },
    },
  },
  {
    id: 'incremental-eval-roadmap',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-4',
    lessonId: 'lesson-evals-02',
    orderInQuiz: 4,
    shortTitle: 'Lộ trình xây Eval từng bước',
    prompt:
      'Một nhóm kỹ sư mới bắt đầu dựng nguyên mẫu agent hỗ trợ phân tích tài liệu cho công ty và đang phân vân khi nào nên đầu tư làm hệ thống đánh giá. Cách tiếp cận theo lộ trình từng bước nào đúng với thực tiễn phát triển agent nhất?',
    options: [
      {
        id: 'opt-incremental-early',
        label:
          'Bắt đầu ngay từ tuần đầu với 20 đến 50 tác vụ trích từ nhu cầu và lỗi thật, đọc trajectory thường xuyên để sửa bộ chấm, rồi mở rộng dần sang tự động hóa CI và kết hợp bộ chấm',
        feedback:
          'Chính xác. Xây eval từ sớm ở quy mô nhỏ, coi bộ đề như phần mềm sống được bảo trì liên tục giúp đội ngũ nâng chất lượng từ 80 lên trên 95 phần trăm có kiểm soát.',
      },
      {
        id: 'opt-wait-6-months',
        label:
          'Chờ đến tháng thứ sáu khi sản phẩm hoàn thiện hết mọi tính năng rồi mới bắt đầu viết bộ đánh giá đầu tiên',
        feedback:
          'Trì hoãn eval quá lâu khiến cả nhóm chỉnh prompt theo cảm tính trong nhiều tháng và tích tụ hàng loạt lỗi ẩn khó truy vết.',
      },
      {
        id: 'opt-freeze-forever',
        label:
          'Viết một bộ benchmark duy nhất vào ngày đầu rồi đóng băng vĩnh viễn không bao giờ sửa lỗi verifier hay thêm ca thực tế mới',
        feedback:
          'Benchmark là phần mềm sống: khi mô hình mới xuất hiện hoặc người dùng báo lỗi mới, các ca đánh giá và verifier đều cần được vá lỗi và cập nhật phiên bản.',
      },
      {
        id: 'opt-scalar-only',
        label:
          'Chỉ cần dựng bảng tổng hợp điểm trung bình tự động hoàn toàn và không bao giờ phải mở trajectory ra đọc bằng mắt',
        feedback:
          'Nếu không đọc trajectory thường xuyên, bạn sẽ không phát hiện được lỗi rò rỉ, trường hợp verifier quá khắt khe hay chiêu trò lách luật mới của mô hình.',
      },
    ],
    correctOptionId: 'opt-incremental-early',
    knowledge: {
      title: 'Xây hạ tầng đánh giá như phần mềm sống qua từng chặng',
      paragraphs: [
        'Sự khác biệt lớn nhất giữa các đội ngũ xây dựng agent thành công và phần còn lại thường nằm ở kỷ luật phân tích lỗi kết hợp phát triển dựa trên đánh giá. Tuy nhiên, kỷ luật đó không đòi hỏi phải trì hoãn sản phẩm nhiều tháng để xây một benchmark khổng lồ ngay từ đầu.',
        'Lộ trình hiệu quả luôn bắt đầu gọn nhẹ với hai mươi đến năm mươi tác vụ lấy trực tiếp từ câu hỏi thật và những ca agent làm sai trong lúc thử nghiệm nguyên mẫu. Khi bài toán rõ hơn, đội ngũ tách ly môi trường chạy bằng container, phối hợp bộ chấm code với mô hình ngôn ngữ đã hiệu chỉnh theo người dùng, và theo dõi song song pass@k lẫn pass^k cùng chi phí.',
        'Quan trọng nhất, hãy xem chính bộ đánh giá là phần mềm sống cần bảo trì phiên bản: thường xuyên đọc trajectory để loại bỏ đề bài mơ hồ, chặn lối tắt gian lận mới và chuyển các bài đã thuần thục vào hệ thống kiểm thử hồi quy tự động.',
      ],
    },
  },

  // =========================================================================
  // NEW ISLANDS: AutoLibra, AutoMetrics, MT-Bench/Elo, SWE-bench Verified (4)
  // =========================================================================
  {
    id: 'autolibra-metric-induction',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-3',
    lessonId: 'lesson-evals-02',
    orderInQuiz: 6,
    notebookId: 'nb-evals-pass-k',
    shortTitle: 'AutoLibra rút tiêu chí chấm',
    prompt:
      'Một nhóm xây dựng agent mua sắm và đặt lịch muốn tạo bộ tiêu chí đánh giá tự động nhưng chỉ có vài chục nhận xét tự do từ người dùng thật sau khi xem lại các chuỗi hành động (chẳng hạn "agent vội thanh toán trước khi kiểm tra mã giảm giá" hay "agent hỏi lặp lại cùng một thông tin"). Cách tiếp cận của AutoLibra giải quyết bài toán này như thế nào?',
    options: [
      {
        id: 'opt-autolibra-induce',
        label:
          'Neo các phản hồi mở của con người vào từng bước hành vi trong trajectory rồi tự động rút trích thành bộ tiêu chí đánh giá tường minh, cụ thể và đo lường được',
        feedback:
          'Chính xác. Thay vì đoán mò rubric mơ hồ trước khi quan sát lỗi thật, AutoLibra rút thẳng các tiêu chí bám sát hành vi trong trajectory từ phản hồi ngôn ngữ tự nhiên của người dùng.',
      },
      {
        id: 'opt-autolibra-ignore-feedback',
        label:
          'Bỏ qua toàn bộ nhận xét tự do của người dùng và chỉ chấm duy nhất một thang điểm 1 đến 5 cho tiêu chí chung chung là "độ hữu ích"',
        feedback:
          'Một thang đo chung chung như "độ hữu ích" làm mất sạch các lỗi hành vi cụ thể mà người dùng đã chỉ ra trong trajectory, khiến điểm số khó định hướng cải tiến.',
      },
      {
        id: 'opt-autolibra-only-regex',
        label:
          'Chỉ đếm số lần xuất hiện từ khóa tích cực trong câu trả lời cuối cùng của agent mà không cần xem chuỗi hành động',
        feedback:
          'Đếm từ khóa bề mặt không thể phát hiện các lỗi quy trình nhiều bước như gọi sai thứ tự công cụ hoặc bỏ qua bước xác nhận.',
      },
      {
        id: 'opt-autolibra-train-from-scratch',
        label:
          'Yêu cầu thu thập tối thiểu một trăm nghìn cặp so sánh nhãn tay rồi huấn luyện lại mô hình ngôn ngữ từ đầu',
        feedback:
          'Điểm mạnh của AutoLibra là tận dụng phản hồi tự nhiên sẵn có ở quy mô nhỏ để rút trích tiêu chí rõ ràng, không đòi hỏi tập dữ liệu huấn luyện khổng lồ.',
      },
    ],
    correctOptionId: 'opt-autolibra-induce',
    knowledge: {
      title: 'Rút trích tiêu chí bám sát hành vi từ phản hồi mở với AutoLibra',
      paragraphs: [
        'Khi đánh giá một hệ thống agent mới, kỹ sư thường gặp bế tắc khi tự viết rubric từ đầu: những tiêu chí đoán trước trên giấy quá chung chung nên bỏ sót chính các lỗi hành vi tinh vi chỉ bộc lộ lúc agent chạy thật. Ngược lại, người dùng và chuyên gia lại rất tự nhiên khi viết nhận xét mở về những gì họ thấy chưa ổn trong một chuỗi tương tác.',
        'AutoLibra biến chính các nhận xét ngôn ngữ tự nhiên đó thành bộ tiêu chí đánh giá có cấu trúc. Hệ thống ánh xạ từng phản hồi vào đúng bước hành vi cụ thể trong trajectory, gom nhóm các mẫu lỗi lặp lại thành tiêu chí tường minh, đồng thời tự kiểm định mức độ bao phủ và sự khớp giữa bộ tiêu chí mới với nhận xét gốc của con người.',
        'Nhờ vậy, đội ngũ có được một bộ chấm chi tiết bám sát thực tế vận hành mà không phải mất hàng tuần tự đoán luật hay ép người dùng chấm theo thang điểm cứng nhắc.',
      ],
    },
  },
  {
    id: 'autometrics-auto-evaluators',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-4',
    lessonId: 'lesson-evals-02',
    orderInQuiz: 5,
    notebookId: 'nb-evals-pass-k',
    shortTitle: 'AutoMetrics sinh bộ chấm',
    prompt:
      'Bạn vừa ra mắt một tác vụ agent hoàn toàn mới và chỉ có ngân sách nhờ chuyên gia chấm điểm khoảng 80 ví dụ mẫu. Để tự động xây dựng một bộ đánh giá bám sát phán đoán của chuyên gia nhất mà không phải tự chỉnh tay prompt giám khảo theo cảm tính, AutoMetrics vận hành theo cơ chế nào?',
    options: [
      {
        id: 'opt-autometrics-regress',
        label:
          'Tự động đề xuất ứng viên từ kho chỉ số sẵn có kèm tiêu chí LLM-judge tự sinh, rồi khớp mô hình hồi quy trên tập nhãn con người nhỏ để chọn lọc và gắn trọng số tối ưu',
        feedback:
          'Chính xác. AutoMetrics kết hợp thư viện chỉ số sẵn có với tiêu chí LLM tự tạo rồi học trọng số hồi quy từ dưới 100 nhãn người thật để tối đa hóa độ tương đồng với phán đoán con người.',
      },
      {
        id: 'opt-autometrics-average-all',
        label:
          'Lấy trung bình cộng đồng đều của tất cả mọi chỉ số hiện có mà không cần đối chiếu với 80 ví dụ nhãn chuyên gia',
        feedback:
          'Cộng đều mọi chỉ số không qua sàng lọc theo nhãn người thật sẽ bị nhiễu nặng bởi những thước đo không liên quan đến tác vụ mới.',
      },
      {
        id: 'opt-autometrics-single-prompt',
        label:
          'Giữ cố định một prompt LLM-as-a-Judge chung duy nhất cho mọi miền bài toán và không cho phép kết hợp thêm đặc trưng định lượng nào',
        feedback:
          'Một prompt đơn lẻ cố định thường lệch xa chuyên gia trên tác vụ mới; AutoMetrics vượt trội chính nhờ biết sàng lọc và kết hợp nhiều bộ chấm bổ trợ nhau.',
      },
      {
        id: 'opt-autometrics-replace-tests',
        label:
          'Xóa toàn bộ unit test kiểm chứng bằng code và chỉ giữ lại một bộ chấm sinh ngẫu nhiên để tiết kiệm công bảo trì',
        feedback:
          'AutoMetrics không xóa bỏ các kiểm chứng xác định mà tận dụng cả kho chỉ số định lượng sẵn có lẫn tiêu chí ngôn ngữ để tạo tổ hợp đo sát con người nhất.',
      },
    ],
    correctOptionId: 'opt-autometrics-regress',
    knowledge: {
      title: 'Tự động tổng hợp bộ chấm khớp chuyên gia từ tập nhãn nhỏ với AutoMetrics',
      paragraphs: [
        'Nhãn đánh giá từ con người là chuẩn vàng cho mọi bài toán mới, nhưng chi phí thu thập lớn khiến đội ngũ thường chỉ có trong tay vài chục đến dưới một trăm ví dụ mẫu. Thay vì chỉnh tay câu chữ cho một LLM-as-a-Judge theo trực giác, AutoMetrics biến việc thiết kế bộ chấm thành một bài toán tối ưu hóa có kiểm chứng.',
        'Cụ thể, hệ thống huy động tập ứng viên đa dạng gồm gần năm mươi chỉ số đánh giá sẵn có trong MetricBank kết hợp với các tiêu chí chấm mới do mô hình ngôn ngữ tự đề xuất cho đúng đề bài. Sau đó, AutoMetrics khớp một mô hình hồi quy lên tập nhãn con người để chọn ra các thành phần giàu tín hiệu nhất và gắn trọng số tương ứng.',
        'Nhờ cơ chế chọn lọc dựa trên dữ liệu này, bộ chấm tổng hợp đạt mức tăng tương quan Kendall rõ rệt so với LLM-as-a-Judge thông thường và thậm chí đủ tin cậy để dùng làm tín hiệu thưởng thay thế khi tối ưu hóa agent.',
      ],
    },
  },
  {
    id: 'mt-bench-chatbot-arena-elo',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-3',
    lessonId: 'lesson-evals-02',
    orderInQuiz: 7,
    notebookId: 'nb-evals-pass-k',
    shortTitle: 'MT-Bench và xếp hạng Elo',
    prompt:
      'Chatbot Arena thu thập hàng trăm nghìn lượt bình chọn so sánh cặp mù từ người dùng thật rồi tính điểm xếp hạng Elo theo mô hình Bradley-Terry. Đâu là ưu điểm lớn nhất và hạn chế cốt lõi nhất của cơ chế này khi đánh giá các AI agent chuyên sâu?',
    options: [
      {
        id: 'opt-arena-tradeoff',
        label:
          'Kháng nhiễm dữ liệu tĩnh rất tốt nhờ câu hỏi sống đa dạng, nhưng vẫn đánh giá thấp năng lực agent gọi công cụ nhiều bước vì phiếu bầu trò chuyện nhanh dễ thiên về văn phong đẹp và dài dòng',
        feedback:
          'Chính xác. Bảng xếp hạng Elo sống chống học thuộc đề cũ rất tốt, song việc chọn nhanh giữa hai đoạn hội thoại ngắn không thể kiểm chứng tính đúng đắn qua nhiều bước thực thi công cụ hay trạng thái hệ thống.',
      },
      {
        id: 'opt-arena-unit-tests',
        label:
          'Chấm tự động hoàn toàn bằng unit test trong Docker nên không bao giờ chịu ảnh hưởng bởi sở thích chủ quan hay độ dài câu trả lời',
        feedback:
          'Chatbot Arena dựa trên phiếu bình chọn chủ quan của đám đông trên giao diện hội thoại chứ không chạy bộ unit test trong container Docker.',
      },
      {
        id: 'opt-arena-static-80',
        label:
          'Chỉ dùng cố định 80 câu hỏi công khai từ năm 2023 nên mọi mô hình mới đều đã học thuộc toàn bộ đáp án của Chatbot Arena',
        feedback:
          'Bộ 80 câu hỏi nhiều lượt cố định là đặc trưng của MT-Bench, còn Chatbot Arena liên tục tiếp nhận các câu hỏi mới từ người dùng thực tế ngoài tự nhiên.',
      },
      {
        id: 'opt-arena-zero-variance',
        label:
          'Chỉ cần một người dùng bỏ phiếu duy nhất cho mỗi mô hình là đủ xếp hạng tuyệt đối chính xác không cần khoảng tin cậy',
        feedback:
          'Hệ thống Elo và Bradley-Terry đòi hỏi lượng lớn cặp đấu và luôn phải báo cáo khoảng tin cậy vì đánh giá từ đám đông có phương sai cao.',
      },
    ],
    correctOptionId: 'opt-arena-tradeoff',
    knowledge: {
      title: 'Sức mạnh và giới hạn của MT-Bench cùng xếp hạng Elo trên Chatbot Arena',
      paragraphs: [
        'MT-Bench với tám mươi câu hỏi hội thoại nhiều lượt và nền tảng Chatbot Arena đã đặt nền móng cho đánh giá mô hình theo sở thích thực của con người. Trên Chatbot Arena, người dùng nhập câu hỏi tự do, đọc câu trả lời của hai mô hình ẩn danh rồi bỏ phiếu chọn bên tốt hơn; hàng loạt trận đấu cặp này được mô hình thống kê Bradley-Terry quy đổi thành điểm xếp hạng Elo kèm khoảng tin cậy.',
        'Nhờ nguồn câu hỏi sống liên tục chảy về từ thực tế, cơ chế này kháng lại rất tốt vấn nạn rò rỉ dữ liệu vốn làm mòn giá trị của các bộ đề công khai cố định.',
        'Tuy nhiên, khi đánh giá agent thực hiện công việc nhiều bước như sửa mã nguồn hay thao tác cơ sở dữ liệu, xếp hạng Elo hội thoại bộc lộ giới hạn rõ rệt: người bỏ phiếu nhanh thường bị thuyết phục bởi cách trình bày mượt mà, dài dòng và tự tin, trong khi bỏ sót những lỗi logic ẩn chỉ lộ ra khi chạy kiểm thử thực thi.',
      ],
      comparison: {
        leftTitle: 'Ưu điểm của Elo sống',
        leftText:
          'Câu hỏi đa dạng ngoài thực tế, chống rò rỉ bộ đề tĩnh và phản ánh trực tiếp cảm nhận hội thoại của người dùng.',
        rightTitle: 'Điểm mù với Agent',
        rightText:
          'Dễ thiên vị hình thức trình bày đẹp hoặc dài dòng; không xác minh được chuỗi hành động nhiều bước và trạng thái môi trường.',
      },
    },
  },
  {
    id: 'swe-bench-verified-evolution',
    regionId: 'evals-benchmarks',
    quizId: 'quiz-r06-2',
    lessonId: 'lesson-evals-04',
    orderInQuiz: 5,
    notebookId: 'nb-evals-pass-k',
    shortTitle: 'Từ SWE-bench đến Verified',
    prompt:
      'Tại sao cộng đồng nghiên cứu phải thuê các kỹ sư phần mềm kiểm toán lại các tác vụ trong SWE-bench gốc để tạo ra SWE-bench Verified, và vì sao ngay cả SWE-bench Verified vẫn cần những thế hệ kế nhiệm như SWE-bench Live hoặc Pro?',
    options: [
      {
        id: 'opt-verified-audit-and-fresh',
        label:
          'Vì bản gốc có hơn 30 phần trăm tác vụ thiếu đặc tả hoặc unit test quá hẹp làm trượt oan lời giải đúng; bản Verified lọc sạch lỗi đề nhưng vẫn là tập tĩnh nên cần tập mới chống nhiễm dữ liệu và bão hòa',
        feedback:
          'Chính xác. Kiểm toán của kỹ sư giúp loại bỏ các ca bất khả thi và bài test quá khắt khe trong bản gốc, nhưng mọi bộ đề công khai cố định rồi cũng cần phiên bản cập nhật liên tục để kháng nhiễm dữ liệu.',
      },
      {
        id: 'opt-verified-easier',
        label:
          'Vì SWE-bench gốc quá khó về mặt thuật toán nên bản Verified thay toàn bộ kho mã nguồn thật bằng các bài toán viết hàm ngắn 10 dòng',
        feedback:
          'SWE-bench Verified vẫn giữ nguyên các kho mã nguồn Python thực tế; mục tiêu kiểm toán là loại bỏ nhiễu đề bài mơ hồ và lỗi test chứ không hạ chuẩn về bài tập hàm nhỏ.',
      },
      {
        id: 'opt-verified-no-p2p',
        label:
          'Vì bản Verified loại bỏ toàn bộ bài test hồi quy P2P và chỉ chấm bằng LLM-as-a-Judge đọc lướt mã nguồn',
        feedback:
          'SWE-bench Verified vẫn chấm hoàn toàn bằng thực thi bộ test F2P và P2P của dự án để bảo đảm độ chắc chắn và tránh lỗi hồi quy.',
      },
      {
        id: 'opt-verified-forever',
        label:
          'Vì sau khi kiểm toán thành 500 tác vụ sạch, bộ Verified không bao giờ bị bão hòa hay nhiễm vào dữ liệu huấn luyện của mô hình tương lai',
        feedback:
          'Bất kỳ bộ đề tĩnh công khai nào cũng sẽ dần bị mô hình chinh phục chạm trần hoặc chịu rủi ro rò rỉ dữ liệu theo thời gian, nên luôn cần thế hệ kế nhiệm mới.',
      },
    ],
    correctOptionId: 'opt-verified-audit-and-fresh',
    knowledge: {
      title: 'Từ SWE-bench gốc đến Verified và cuộc đua chống nhiễm dữ liệu',
      paragraphs: [
        'Khi SWE-bench gốc tự động gom cặp issue và pull request từ GitHub, hơn ba mươi phần trăm tác vụ trong tập chưa lọc kỹ lại chứa khuyết tật đánh giá: mô tả issue bỏ sót yêu cầu chỉ nằm trong thảo luận PR, hoặc bài unit test gốc kiểm tra cứng nhắc tên hàm nội bộ và câu thông báo lỗi khiến nhiều bản vá đúng bị đánh trượt oan.',
        'Để tạo thước đo công bằng hơn, các kỹ sư phần mềm chuyên nghiệp đã kiểm toán từng ca một nhằm loại bỏ đề bài mơ hồ, sửa lỗi phụ thuộc môi trường và chọn ra 500 tác vụ đáng tin cậy mang tên SWE-bench Verified, kèm phân tầng theo thời gian giải của con người.',
        'Dẫu vậy, không có benchmark tĩnh nào trường tồn mãi mãi. Khi mô hình mới tiến sát trần điểm và các commit GitHub cũ đối mặt nguy cơ nhiễm dữ liệu huấn luyện, ngành buộc phải mở rộng sang SWE-bench Live cập nhật issue mới liên tục và SWE-bench Pro với độ phức tạp đa tệp cao hơn.',
      ],
    },
  },
];
