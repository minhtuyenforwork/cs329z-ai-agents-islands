import type { Lesson, Quiz } from '../../shared/types.js';
import type { IslandWithoutCoords } from './layout.js';

export const LESSONS_R04: Lesson[] = [
  {
    id: 'lesson-memory-01',
    regionId: 'memory-multiagent',
    orderIndex: 7,
    title: 'Kiến trúc Bộ nhớ Agent: từ Phân loại CoALA đến Quản trị Bộ nhớ Dài hạn',
    subtitle:
      'Thiết kế bộ nhớ đa phiên vượt giới hạn context window với bốn loại bộ nhớ CoALA, bốn mẫu kiến trúc cốt lõi, bộ chuẩn đánh giá và bài toán quyền riêng tư.',
    estimatedMinutes: 15,
    notebookId: 'nb-04-memory-multiagent',
    sections: [
      {
        heading: 'Tại sao agent dài hạn cần bộ nhớ vượt ra ngoài context window?',
        paragraphs: [
          'Ở tầng tính toán gốc, mỗi lần gọi mô hình ngôn ngữ lớn là một phép suy luận hoàn toàn không trạng thái. Dù các mô hình hiện đại sở hữu cửa sổ ngữ cảnh rộng hàng trăm nghìn đến hàng triệu token, việc phụ thuộc thuần túy vào context window vẫn không thể thay thế một kiến trúc bộ nhớ thực thụ cho các agent chạy dài hơi qua nhiều phiên làm việc. Ngữ cảnh quá dài nhanh chóng đẩy chi phí token và độ trễ tăng vọt theo từng lượt gọi, đồng thời kéo theo hiện tượng loãng sự chú ý khiến mô hình bỏ sót ràng buộc quan trọng nằm giữa biển nhật ký cũ. Nghiêm trọng hơn, mọi thứ chỉ sống tạm trong một phiên sẽ bốc hơi ngay khi người dùng đóng cửa sổ trò chuyện hoặc chuyển sang thiết bị khác.',
          'Thiếu cơ chế lưu trữ có chủ đích, một agent thực tế lập tức vấp phải ba sự mất mát nghiêm trọng. Thứ nhất là mất quy trình: người dùng phải lặp đi lặp lại việc dạy lại chuẩn đặt tên, cấu trúc thư mục hay quy trình xuất báo cáo ở mỗi phiên mới. Thứ hai là mất tri thức: các sự thật đặc thù về dự án, quy tắc nghiệp vụ và sở thích cá nhân bị xóa trắng giữa các lần tương tác. Thứ ba là mất tiến trình: ngay trong một phiên kéo dài hàng chục bước, agent dễ quên mình đã kiểm tra những tệp nào, đã thử hướng nào thất bại và mục tiêu ban đầu yêu cầu điều kiện dừng ra sao.',
          'Ngược lại, trang bị hệ thống bộ nhớ bài bản mang lại ba năng lực quyết định giá trị sản phẩm: cá nhân hóa tự nhiên theo thói quen của từng người dùng, học từ kinh nghiệm để biến các lần giải quyết thành công trước đó thành kỹ năng dùng lại cho tương lai, và duy trì trạng thái liên tục giúp người dùng mở lại công việc dang dở từ tuần trước chỉ bằng một câu nhắc ngắn gọn. Để hiện thực hóa ba năng lực đó, kỹ sư luôn phải trả lời ba câu hỏi kiến trúc nền tảng: lưu và truy xuất cái gì (sự thật cụ thể, quy tắc tổng quát, quy trình hành động hay tiến độ hội thoại), kích hoạt vào lúc nào (agent tự gọi công cụ theo nhu cầu, tiến trình chạy nền hay kích hoạt theo sự kiện), và lưu trữ trên đĩa bằng hạ tầng nào.',
          'Trong thực tế sản xuất, ba hạ tầng lưu trữ phổ biến nhất là hệ thống tệp, cơ sở dữ liệu và đồ thị tri thức. Cách tiếp cận bằng hệ thống tệp coi mỗi ký ức là một tệp văn bản trong cây thư mục phân cấp, cho phép agent tự duyệt, đọc và tìm kiếm bằng chính các công cụ quen thuộc như ls hay grep. Cơ sở dữ liệu lại linh hoạt khi kết hợp tìm kiếm vector theo ngữ nghĩa, SQLite cho truy vấn có cấu trúc trên siêu dữ liệu như thời gian hay nhãn dự án, cùng BM25 khi cần khớp chính xác thuật ngữ kỹ thuật. Trong khi đó, đồ thị tri thức như kiến trúc Zep mô hình hóa thực thể và quan hệ có dấu thời gian, đặc biệt hữu ích khi các sự kiện và mối liên hệ giữa con người, dự án hoặc tài liệu liên tục biến đổi.',
        ],
        callout:
          'Bộ nhớ hiệu quả không đồng nghĩa với việc nhồi toàn bộ lịch sử vào prompt, mà là chọn đúng thông tin đáng giữ, đặt ở tầng hạ tầng phù hợp và chỉ nạp lại đúng lúc mô hình cần suy luận.',
      },
      {
        heading: 'Bốn loại bộ nhớ CoALA và ranh giới giữa trọng số với ngữ cảnh',
        paragraphs: [
          'Khung kiến trúc nhận thức cho language agent mang tên CoALA hệ thống hóa bộ nhớ của agent thành bốn thành phần riêng biệt thay vì gộp chung mọi dữ liệu vào một kho tìm kiếm duy nhất. Đầu tiên là working memory, tương ứng trực tiếp với context window hiện tại của mô hình. Đây là bàn làm việc trực tiếp chứa yêu cầu mới nhất của người dùng, mục tiêu đang theo đuổi, các quan sát vừa nhận từ công cụ và chuỗi suy luận nội bộ ở lượt hiện hành. Vì dung lượng hữu hạn và đắt đỏ, working memory chỉ nên chứa những gì thực sự cần thiết cho quyết định trước mắt.',
          'Ba loại còn lại thuộc về bộ nhớ dài hạn nằm ngoài bàn làm việc tức thời. Episodic memory lưu lại chuỗi hành vi cụ thể và quỹ đạo quá khứ của agent theo dòng thời gian, chẳng hạn toàn bộ lịch sử hội thoại hoặc nhật ký chi tiết các lệnh kiểm tra trong một ca xử lý sự cố. Semantic memory lưu trữ các sự thật đã được tách khỏi bối cảnh hội thoại gốc, bao gồm kiến thức về thế giới, quy ước nội bộ, chi tiết hồ sơ và sở thích của người dùng. Cuối cùng, procedural memory nắm giữ tập quy tắc và kỹ năng chỉ dẫn cách thức hoàn thành nhiệm vụ, áp dụng trực tiếp lên working memory để định hình hành vi tiếp theo của agent.',
          'Một trục phân biệt cực kỳ quan trọng khác là giữa bộ nhớ tham số (parametric memory) và bộ nhớ ngữ cảnh (context memory). Bộ nhớ tham số nằm đóng băng ngay trong trọng số của mô hình ngôn ngữ: nó cung cấp sẵn kho tri thức semantic từ giai đoạn tiền huấn luyện và năng lực procedural ở khả năng tuân theo chỉ dẫn, nhưng hoàn toàn không chứa episodic memory về các phiên chạy mới phát sinh và chỉ có thể bổ sung thông qua việc tinh chỉnh lại trọng số. Trái lại, bộ nhớ ngữ cảnh được quản lý động bởi bộ quản lý ngữ cảnh bên ngoài để kéo đúng sự thật semantic, tệp kỹ năng procedural và đoạn hội thoại episodic vào prompt khi cần, giúp hệ thống thích nghi tức thì theo từng người dùng mà không cần huấn luyện lại mô hình.',
        ],
        table: {
          headers: [
            'Loại bộ nhớ CoALA',
            'Bản chất dữ liệu',
            'Trọng số hay Ngữ cảnh',
            'Hạ tầng và cách dùng điển hình',
          ],
          rows: [
            [
              'Working Memory',
              'Mục tiêu hiện tại, đầu vào người dùng, quan sát công cụ và suy luận tức thời',
              'Chỉ tồn tại trong ngữ cảnh của lượt suy luận hiện tại',
              'Context window do bộ quản lý ngữ cảnh cắt tỉa và sắp xếp theo từng bước',
            ],
            [
              'Episodic Memory',
              'Chuỗi hành vi, quỹ đạo thực thi và nhật ký thô của các phiên đã qua',
              'Hoàn toàn là bộ nhớ ngữ cảnh lưu ngoài mô hình',
              'Kho nhật ký theo thời gian, SQLite, tệp lịch sử hoặc chỉ mục tìm kiếm theo phiên',
            ],
            [
              'Semantic Memory',
              'Sự thật về thế giới, quy ước dự án, hồ sơ và sở thích ổn định của người dùng',
              'Vừa có trong trọng số tiền huấn luyện vừa bổ sung động qua ngữ cảnh ngoài',
              'Cơ sở dữ liệu vector, bảng thuộc tính SQLite, tệp hồ sơ hoặc đồ thị tri thức',
            ],
            [
              'Procedural Memory',
              'Kỹ năng, quy trình từng bước và quy tắc quyết định cách hoàn thành tác vụ',
              'Năng lực nền nằm trong trọng số, quy trình nghiệp vụ nằm trong ngữ cảnh',
              'System prompt, thư viện mã kỹ năng tái sử dụng hoặc các tệp skill nạp động',
            ],
          ],
        },
      },
      {
        heading: 'Học kỹ năng từ kinh nghiệm và kiến trúc phân tầng kiểu MemGPT',
        paragraphs: [
          'Từ nền tảng phân loại CoALA, cộng đồng kỹ thuật đã hội tụ quanh bốn mẫu kiến trúc bộ nhớ thực chiến. Mẫu thứ nhất là học quy trình từ kinh nghiệm, tập trung nâng cấp procedural memory bằng cách tái sử dụng các quỹ đạo đã thành công. Đại diện kinh điển là thư viện kỹ năng của Voyager trong môi trường Minecraft: mỗi khi agent tự viết, chạy thử và kiểm chứng được một đoạn mã hoàn thành nhiệm vụ con, đoạn mã ấy được lập chỉ mục kèm mô tả để gọi lại như một khối lắp ghép cấp cao. Nhờ thư viện kỹ năng tích lũy dần, Voyager chế tạo thành công công cụ kim cương chỉ sau 102 vòng lặp prompt, cột mốc mà cấu hình không có thư viện kỹ năng không bao giờ chạm tới.',
          'Trên các tác vụ trình duyệt thực tế, Agent Workflow Memory (AWM) đi theo cùng triết lý bằng cách quy nạp các chuỗi thao tác lặp lại từ những phiên chạy thành công thành các quy trình trừu tượng, sau đó nạp thẳng vào system prompt khi giải quyết nhiệm vụ tương tự. Với các agent đa năng phục vụ người dùng hằng ngày, giải pháp gọn gàng và dễ bảo trì nhất là đóng gói procedural memory thành các tệp kỹ năng (skill files) chỉ được nạp khi khớp ngữ cảnh. Dù mạnh mẽ, điểm yếu cố hữu của kho kỹ năng tĩnh là tính mong manh trước môi trường biến động: khi giao diện trang web đổi cấu trúc hoặc API đổi tham số, kỹ năng cũ có thể dẫn agent đi sai hướng nếu không được kiểm chứng và cập nhật thường xuyên.',
          'Mẫu kiến trúc thứ hai là phân tầng bộ nhớ (Tiered Memory Hierarchy), nổi bật với thiết kế MemGPT mượn ý tưởng bộ nhớ ảo từ hệ điều hành máy tính. Đột phá cốt lõi của MemGPT là trao trực tiếp cho mô hình ngôn ngữ bộ công cụ để tự quản lý bộ nhớ của chính mình thay vì phó mặc hoàn toàn cho mã nguồn bên ngoài. Ngữ cảnh chính nằm trong prompt chỉ giữ phần chỉ dẫn hệ thống, một vùng working context nhỏ gọn chứa thông tin cốt lõi luôn hiện diện và một hàng đợi tin nhắn gần nhất theo cơ chế vào trước ra trước (FIFO).',
          'Khi hội thoại dài ra, các tin nhắn cũ bị đẩy khỏi hàng đợi vào kho recall storage nằm ngoài đĩa, nơi agent có thể tra cứu lại theo chuỗi văn bản hoặc mốc ngày giờ. Song song đó, các tri thức và tài liệu dài hạn được cất trong kho archival storage vận hành trên cơ sở dữ liệu vector. Mô hình sử dụng hàm ghi và hàm thay thế để tự biên tập working context hoặc chèn dữ liệu vào archival storage, còn hàm tìm kiếm chỉ cần thiết cho hai kho ngoài vì mọi thứ trong working memory vốn đã nằm ngay trước mắt mô hình. Các hệ thống kế thừa như MemoryOS tiếp tục chuẩn hóa vòng đời phân tầng này thành ba lớp gồm bộ nhớ ngắn hạn, bộ nhớ trung hạn và bộ nhớ hồ sơ cá nhân dài hạn.',
        ],
      },
      {
        heading: 'Hợp nhất phản tỉnh và bảo trì ký ức theo thời gian',
        paragraphs: [
          'Nếu một hệ thống chỉ biết cất nguyên văn mọi dòng log vào ổ đĩa, kho bộ nhớ sẽ sớm ngập trong chi tiết vụn vặt và chứa đầy dữ kiện tự mâu thuẫn. Mẫu kiến trúc thứ ba là hợp nhất ký ức phản tỉnh (Reflective Memory Consolidation), giải quyết vấn đề bằng cách buộc agent tư duy lại trên dữ liệu thô trước khi lưu thành tri thức dài hạn. Trong Reflexion, sau mỗi lần thử nghiệm thất bại trên bài toán lập trình hay suy luận, agent tự viết bản tự phê bình bằng ngôn ngữ tự nhiên chỉ rõ nguyên nhân sai và bài học rút ra để mang sang lượt thử kế tiếp.',
          'Kiến trúc Generative Agents nâng tầm ý tưởng này thành một dòng ký ức có cấu trúc phân tầng. Mỗi quan sát khi truy xuất lại đều được chấm điểm dựa trên ba yếu tố: độ mới (recency, giảm dần theo thời gian để ưu tiên sự kiện gần), mức độ quan trọng (importance, phân biệt biến cố lớn với chi tiết tầm thường) và độ liên quan ngữ nghĩa với tình huống hiện tại (relevance). Định kỳ khi tổng độ quan trọng của các quan sát mới vượt qua một ngưỡng định trước, hệ thống dừng lại để sinh ra các bản phản tỉnh bậc cao tổng kết xu hướng, niềm tin hoặc kế hoạch dài hạn, giúp các quyết định về sau dựa trên tri thức cô đọng thay vì phải đọc lại hàng chục mảnh nhật ký rời rạc.',
          'Mẫu kiến trúc thứ tư là bảo trì bộ nhớ (Memory Maintenance), xử lý thực tế rằng thế giới và sở thích con người luôn thay đổi. Một hướng tối ưu rất hiệu quả là tận dụng thời gian nhàn rỗi giữa các phiên tương tác (Sleep-Time Compute) để chạy các tác vụ tính toán nền nhằm sắp xếp, hợp nhất và rút trích suy luận sẵn cho bộ nhớ, vừa nâng cao chất lượng tri thức vừa cắt giảm độ trễ lúc người dùng đang chờ trả lời. Một số kiến trúc như A-Mem thậm chí tách riêng một agent chuyên trách quản trị mạng lưới ghi chú bộ nhớ, tự động gắn nhãn và cập nhật liên kết giữa các ký ức cũ với dữ kiện mới.',
          'Để xử lý trực diện xung đột sự thật, Mem0 thiết kế một quy trình nền tự động đối chiếu thông tin vừa trích xuất từ hội thoại với các bản ghi gần nhất trong kho nhớ, rồi quyết định thực thi đúng một trong bốn thao tác: ADD để thêm sự thật mới, UPDATE để chỉnh sửa bản ghi cũ bằng thông tin mới nhất, DELETE để xóa bỏ dữ kiện đã bị phủ định hoàn toàn, hoặc NOOP để giữ nguyên khi thông tin chỉ là sự lặp lại. Không có bước giải quyết xung đột này, cả thói quen cũ lẫn quy định mới sẽ cùng bị kéo vào prompt và khiến agent hành xử thiếu nhất quán.',
        ],
        example: {
          title: 'Minh họa một chu kỳ phân trang MemGPT kết hợp bảo trì xung đột kiểu Mem0',
          lines: [
            '[Phiên 1 - Ngày 1] Người dùng: "Từ nay mọi báo cáo tuần xuất bằng Markdown ngắn gọn và gửi lúc 9h sáng thứ Hai."',
            '  Working Context Write: ghi nhận quy tắc báo cáo Markdown + khung giờ 9h sáng thứ Hai.',
            '  Archival Insert: lưu bản ghi M-101 {pref: "weekly_report_time=Mon 09:00", format: "Markdown"}.',
            '[Phiên 14 - Ngày 28] Hàng đợi FIFO trong prompt đầy 20 tin nhắn cũ.',
            '  Hệ thống đẩy 10 tin nhắn đầu sang Recall Storage (lưu chỉ mục theo ngày và từ khóa).',
            '  Người dùng: "Lịch team vừa đổi rồi, dời báo cáo tuần sang 16h chiều thứ Sáu giúp mình nhé."',
            '  Luồng bảo trì nền kiểu Mem0 so sánh dữ kiện mới với bản ghi M-101 đang tồn tại:',
            '  Phát hiện xung đột thời gian -> Thực thi UPDATE trên M-101 thành "Fri 16:00", giữ nguyên format "Markdown".',
            '  Working Context Replace: thay "Mon 09:00" bằng "Fri 16:00" ngay trong vùng ngữ cảnh cốt lõi.',
            '[Phiên 15 - Ngày 32] Người dùng: "Chuẩn bị giúp mình bản nháp báo cáo tuần."',
            '  Truy xuất chấm điểm Recency + Importance + Relevance: M-101 (mới cập nhật) đứng hạng 1, log lịch cũ bị loại.',
            '  Agent xuất báo cáo Markdown đúng hạn 16h chiều thứ Sáu mà không hỏi lại hay lẫn lộn khung giờ cũ.',
          ],
          caption:
            'Kết hợp phân tầng bộ nhớ làm việc, đẩy lịch sử sang kho hồi tưởng và cập nhật xung đột giúp agent giữ ngữ cảnh gọn sạch nhưng vẫn theo kịp thay đổi qua nhiều tuần.',
        },
      },
      {
        heading: 'Đánh giá bộ nhớ Agent: bốn tiêu chí và các bộ chuẩn hiện đại',
        paragraphs: [
          'Thiết kế bộ nhớ phức tạp sẽ trở nên mù quáng nếu không có thước đo đánh giá nghiêm ngặt. Một bộ chuẩn đánh giá bộ nhớ agent tốt cần thỏa mãn đồng thời bốn tiêu chí cốt lõi: tính thực tế (kho dữ liệu nền và câu hỏi truy vấn phản ánh đúng tình huống vận hành), ngữ cảnh dài (độ dài vượt xa mức một hội thoại ngắn vốn có thể nhồi thẳng vào prompt), độ khó phân hóa (đủ thử thách để bộc lộ điểm yếu giữa các kiến trúc), và khả năng kiểm chứng (xác định rạch ròi hệ thống đạt hay trượt theo đáp án chuẩn hoặc bộ ràng buộc tự động).',
          'Lịch sử phát triển các bộ chuẩn gần đây thể hiện rõ lộ trình tiến gần hơn tới bốn tiêu chí đó. LoCoMo kiểm tra hỏi đáp đa nhiệm trên các cuộc hội thoại mô phỏng dài trung bình khoảng 16,6 nghìn token được sinh ra bằng kiến trúc Generative Agents. Kết quả thực nghiệm trên LoCoMo chỉ ra một sự thật đáng suy ngẫm: ngay cả khi hệ thống RAG truy xuất chính xác đoạn ký ức chứa câu trả lời, nhiều mô hình ngôn ngữ vẫn không vận dụng đúng thông tin đó để suy luận. Hạn chế của LoCoMo là ngữ liệu mô phỏng cuộc trò chuyện giữa hai người dùng thay vì giữa người dùng với trợ lý.',
          'Bước tiếp theo, PersonaMem mở rộng ngữ cảnh lên gần một triệu token hội thoại giữa người dùng và trợ lý với sở thích biến đổi dần theo thời gian, sử dụng câu hỏi trắc nghiệm kèm các phương án gây nhiễu tinh vi. Kết quả khẳng định bộ nhớ ngoài là thiết yếu, đồng thời các cơ chế cập nhật ký ức như Mem0 vượt trội khi xử lý sở thích thay đổi gần đây. Dù vậy, định dạng trắc nghiệm vẫn chưa đo được cách agent hành động trên môi trường thực. LongMemEval-v2 tiến thêm một bước lớn bằng cách đánh giá khả năng hồi tưởng chi tiết từ quỹ đạo hành động thực của web agent trên môi trường WebArena, chôn vài quỹ đạo đúng giữa đống cỏ khô gồm 100 đến 500 quỹ đạo nhiễu với tổng dung lượng lên tới hàng trăm triệu token. Thú vị là trên bộ chuẩn này, bộ nhớ dựa trên hệ thống tệp kết hợp mô hình suy luận tốt có thể vượt qua truy xuất vector thuần túy.',
          'Đỉnh cao hội tụ đủ cả bốn tiêu chí hiện tại là MemoryArena, nơi agent phải giải quyết các tác vụ thực tế trên bốn môi trường khác nhau với quỹ đạo hàng trăm nghìn token và các tác vụ con xây chồng ràng buộc có thể kiểm chứng tự động ở đầu ra cuối. Thực nghiệm trên MemoryArena cho thấy các bộ điều khiển bộ nhớ hiện có lại thường là mắt xích yếu nhất với dư địa cải thiện còn rất lớn, đồng thời nhắc kỹ sư một nguyên tắc phân tích lỗi quan trọng: trên bài toán thực tế phức tạp, thất bại không bao giờ chỉ bắt nguồn từ riêng bộ nhớ mà có thể đến từ cả lập kế hoạch lẫn năng lực dùng công cụ.',
        ],
      },
      {
        heading: 'Các bài toán mở: chọn lọc quên nhớ, bảo mật riêng tư và cá nhân hóa quá đà',
        paragraphs: [
          'Ngay cả những kiến trúc bộ nhớ tiên tiến nhất vẫn đang đối mặt với ba bài toán mở cực kỳ gai góc trong môi trường sản xuất. Thách thức đầu tiên là quyết định nên nhớ gì và nên quên gì. Tại khoảnh khắc một thông tin xuất hiện trong cuộc trò chuyện, không hệ thống nào biết chắc giá trị tương lai của nó. Giữ lại tất cả làm phình chi phí lưu trữ, làm chậm quá trình tìm kiếm và chất đầy rác lên khâu bảo trì. Ngược lại, cơ chế quên quá mạnh tay dễ vô tình xóa mất bằng chứng quan trọng hoặc các cam kết dang dở chưa được xử lý. Ngay cả bài toán tưởng như đơn giản là phân biệt một quy định nghiêm túc với một câu nói đùa thoáng qua của người dùng vẫn thường xuyên đánh lừa các bộ trích xuất ký ức tự động.',
          'Thách thức thứ hai nằm ở niềm tin, quyền riêng tư và quyền kiểm soát của người dùng. Bộ nhớ dài hạn mở ra một bề mặt tấn công mới cực kỳ nguy hiểm là đầu độc bộ nhớ (memory poisoning): nếu kẻ xấu chèn được chỉ dẫn độc hại vào procedural memory hoặc ghi chú dài hạn, chúng có thể kích hoạt hành vi nguy hiểm ở các phiên làm việc hoàn toàn khác trong tương lai. Ngoài ra, khi agent sử dụng bộ nhớ cá nhân để tương tác với thế giới bên ngoài như soạn email cho khách hàng hay đăng bài lên nhóm công cộng, việc thiếu nhận thức về ranh giới ngữ cảnh dễ làm rò rỉ bí mật cá nhân sang sai đối tượng. Do đó, mọi sản phẩm nghiêm túc đều cần phân tách phạm vi truy cập bộ nhớ và trao cho người dùng giao diện minh bạch để xem, sửa hoặc xóa ký ức.',
          'Thách thức thứ ba là sử dụng bộ nhớ một cách tiết chế và đúng mực. Nhiều mô hình ngôn ngữ có khuynh hướng quá hăng hái đưa mọi thông tin xuất hiện trong context window vào câu trả lời, gây ra tình trạng cá nhân hóa quá đà hoặc gán ghép các giả định lỗi thời vào những yêu cầu hoàn toàn độc lập. Hơn nữa, mức độ mong muốn cá nhân hóa ở mỗi người dùng lại rất khác nhau: có người thích trợ lý chủ động nhớ mọi thói quen, nhưng cũng có người thấy khó chịu khi mô hình nhắc lại chi tiết cá nhân không liên quan. Giải pháp căn cơ đòi hỏi cải tiến đồng thời ở hai đầu: bộ truy xuất phải lọc khắt khe hơn theo bối cảnh hiện tại, và mô hình cần được huấn luyện để biết chủ động bỏ qua các mảnh ký ức không phục vụ cho mục tiêu trước mắt.',
        ],
        callout:
          'Một hệ thống bộ nhớ đạt chuẩn sản xuất không chỉ cần nhớ dai và tìm trúng, mà còn phải biết quên có chọn lọc, khóa chặt ranh giới quyền riêng tư và đủ tỉnh táo để không lạm dụng ký ức thừa.',
      },
    ],
    summary:
      'Phân tách rõ bốn loại bộ nhớ CoALA và hạ tầng lưu trữ ngoài, vận dụng linh hoạt thư viện kỹ năng, phân tầng kiểu MemGPT, hợp nhất phản tỉnh và bảo trì xung đột kiểu Mem0, đồng thời kiểm định trên các bộ chuẩn dài hạn và kiểm soát chặt rủi ro quên nhớ, riêng tư cùng cá nhân hóa quá đà.',
  },
  {
    id: 'lesson-multiagent-02',
    regionId: 'memory-multiagent',
    orderIndex: 8,
    title: 'Hệ Đa tác nhân: Điều phối, Giao tiếp, Hạ tầng Phối hợp và Giới hạn Mở rộng',
    subtitle:
      'Tiêu chí quyết định giữa một hay nhiều agent, bốn mô hình điều phối, kênh giao tiếp và chuẩn A2A, hạ tầng Task Ledger cùng bản đồ các dạng hỏng hóc thực tế.',
    estimatedMinutes: 16,
    notebookId: 'nb-04-memory-multiagent',
    sections: [
      {
        heading: 'Từ một mô hình đến hệ đa tác nhân: tiêu chí chọn Single Agent hay Multi-Agent',
        paragraphs: [
          'Trong kỹ thuật xây dựng ứng dụng AI, độ phức tạp kiến trúc trải dài trên một phổ liên tục từ thấp đến cao: bắt đầu từ một lời gọi mô hình đơn lẻ, nâng lên workflow hoặc hệ thống AI phức hợp cho các quy trình như phân loại lỗi, tiến tới một single agent tự chủ để triển khai trọn vẹn một tính năng phần mềm, và cuối cùng mới đến hệ đa tác nhân (Multi-Agent System hay MAS) cho những bài toán quy mô lớn như duy trì vận hành cả một kho mã nguồn phức tạp. Một hệ đa tác nhân được định nghĩa là tập hợp nhiều agent cùng hướng tới giải quyết một nhiệm vụ chung, và để hệ thống đó thực sự chạy được, kỹ sư bắt buộc phải thiết kế đồng bộ ba trụ cột là điều phối (Orchestration), giao tiếp (Communication) và phối hợp trạng thái dùng chung (Coordination).',
          'Hệ đa tác nhân mang lại bốn lợi ích rất cụ thể khi được đặt đúng chỗ. Thứ nhất là thực thi song song (parallel execution), cho phép xử lý đồng thời nhiều nhánh công việc tách rời để rút ngắn thời gian hoàn thành. Thứ hai là chuyên môn hóa (specialization), tinh chỉnh riêng prompt hệ thống, loại mô hình và bộ công cụ gọn nhẹ cho từng vai trò thay vì bắt một agent ôm hàng chục công cụ dễ nhầm lẫn. Thứ ba là ngữ cảnh tập trung (focused context), giúp context window của mỗi agent sạch sẽ, không bị nhiễu bởi nhật ký dài lê thê của mảng việc khác. Thứ tư là mở rộng không gian khám phá (broader exploration), thử nghiệm cùng lúc nhiều giả thuyết hoặc hướng tiếp cận khác nhau trước khi chọn lời giải tối ưu.',
          'Tuy nhiên, mọi sự chia tách đều phải trả giá bằng năm nhược điểm kỹ thuật nặng nề. Chi phí điều phối (coordination overhead) ngốn mạnh token và độ trễ cho việc giao việc, nhắc lại bối cảnh, trao đổi tin nhắn và tổng hợp kết quả. Thất thoát thông tin (information loss) thường xuyên xảy ra lúc bàn giao khi những chi tiết tinh tế bị lược mất. Hành động xung đột (conflicting actions) dẫn tới làm trùng công việc, vi phạm cam kết hoặc ghi đè mã nguồn của nhau. Lan truyền lỗi (error propagation) khiến một nhận định sai ở bước đầu dẫn cả đội đi chệch hướng. Cuối cùng là độ phức tạp kỹ thuật tăng theo cấp số nhân khi phải bảo trì và gỡ lỗi nhiều vai trò, prompt cùng giao thức giao tiếp.',
          'Từ sự cân bằng đó, tiêu chí lựa chọn thực chiến trở nên hết sức rõ ràng. Hãy ưu tiên Single Agent khi các bước suy luận phụ thuộc nối tiếp chặt chẽ, công việc bám sâu vào cùng một trạng thái liên tục biến đổi, hoặc một agent duy nhất đã đáp ứng tốt mục tiêu chất lượng, chi phí và độ trễ. Chỉ nên chuyển sang Multi-Agent khi các tác vụ con có thể tiến triển với mức đồng bộ tối thiểu, thông tin chia sạch được thành các ngữ cảnh độc lập, từng agent sở hữu đầu ra tách biệt để tích hợp ở cuối, và việc chạy song song, chuyên môn hóa hay tách riêng khâu kiểm định giải quyết trực tiếp một nút thắt đã đo được trên thực nghiệm.',
        ],
        callout:
          'Luôn khởi đầu bằng một đường cơ sở Single Agent thật mạnh. Chỉ thêm agent khi có mục đích rõ ràng và đo được lợi ích đóng góp vượt trội chi phí điều phối.',
      },
      {
        heading: 'Các mô hình điều phối, đội hình động DyLAN và kiến trúc hội thoại AutoGen',
        paragraphs: [
          'Ở tầng điều phối luồng điều khiển, hệ đa tác nhân xoay quanh bốn cấu trúc kinh điển. Ở mô hình Độc lập (Independent), các agent làm việc hoàn toàn song song mà không gửi tin nhắn trung gian cho nhau, chỉ có một bước tổng hợp hoặc chọn lọc ở cuối; đổi lại cho tốc độ song song cao là việc các agent không thể tận dụng phát hiện giữa chừng của đồng đội. Ở mô hình Tập trung (Centralized Orchestrator), một agent nhạc trưởng chia nhỏ bài toán, giao cho các agent thợ chuyên trách, thu kết quả trả về rồi quyết định bước tiếp theo; sự giám sát tập trung giúp dễ gỡ lỗi và kiểm soát chất lượng, nhưng bản thân orchestrator lại dễ trở thành nút thắt cổ chai về ngữ cảnh và độ trễ.',
          'Mô hình Phi tập trung (Decentralized Swarm) tháo bỏ đầu mối trung tâm: các agent có thể tự sinh thêm subagent, tự nhận đầu việc và trao đổi trực tiếp ngang hàng hoặc qua bảng tin trạng thái chung. Cấu trúc này phát huy sức mạnh trong các bài toán khám phá rộng và kỹ thuật phần mềm song song quy mô lớn, nhưng đi kèm chi phí token cao nhất và đòi hỏi hạ tầng kỷ luật để không hỗn loạn. Mô hình Lai (Hybrid) tìm điểm cân bằng bằng cách giữ một orchestrator điều phối mục tiêu tổng thể và tích hợp kết quả, đồng thời cho phép các agent thợ liên lạc trực tiếp ở những điểm giao thoa cần phối hợp cục bộ.',
          'Bên cạnh bốn cấu trúc tĩnh, các kiến trúc đội hình động như DyLAN chứng minh hệ thống có thể tự học cách chọn người cho từng bài toán. Trước hết, DyLAN cho các agent chạy thử trên một tập truy vấn mẫu, để chúng chấm điểm mức độ hữu ích của câu trả lời lẫn nhau rồi lan truyền ngược tín dụng từ đáp án đồng thuận cuối cùng nhằm ước lượng chỉ số quan trọng (Agent Importance Scores) và lắp ráp đội hình gọn nhẹ nhất. Khi chạy thực tế trên nhiệm vụ mới, hệ thống tiếp tục chấm điểm động để loại bớt agent ít đóng góp và dừng sớm ngay khi hai phần ba số agent hội tụ về cùng một kết luận, cải thiện tỷ lệ thành công trong khi giảm số lượt gọi API.',
          'Một nhánh tiếp cận có tầm ảnh hưởng lớn khác là kiến trúc hội thoại của AutoGen, nơi mọi agent được mô hình hóa như các thực thể có thể đối thoại linh hoạt (conversable actors) và ghép lại theo nhiều khuôn mẫu như hội thoại tuần tự (Sequential), hội thoại lồng nhau (Nested), hội thoại phân cấp (Hierarchical Chat), Swarm, hoặc hội thoại nhóm chia sẻ chung một luồng ngữ cảnh (Group Chat) với các cơ chế điều phối lượt nói như luân phiên RoundRobinGroupChat hay bộ chọn người nói linh hoạt SelectorGroupChat. Cách tổ chức này rất tự nhiên cho vòng lặp hai hoặc nhiều agent cùng viết mã, chạy kiểm thử và phản biện qua lại. Tuy vậy, đánh đổi then chốt so với điều phối bằng máy trạng thái tường minh là tính khó dự đoán: khi quy tắc chọn người nói hoặc điều kiện kết thúc viết lỏng lẻo, cuộc hội thoại dễ rơi vào vòng lặp tranh luận dài dòng, đốt token và trôi dạt khỏi yêu cầu gốc.',
        ],
        table: {
          headers: [
            'Mô hình điều phối',
            'Luồng kiểm soát',
            'Kiểu giao tiếp',
            'Chi phí token',
            'Rủi ro cốt lõi',
          ],
          rows: [
            [
              'Độc lập (Independent)',
              'Các nhánh chạy tách rời, chỉ hợp nhất ở bước cuối',
              'Không trao đổi trung gian, chỉ gửi đầu ra cho bộ tổng hợp',
              'Thấp đến trung bình',
              'Không điều chỉnh được hướng đi theo phát hiện trung gian của nhánh khác',
            ],
            [
              'Tập trung (Orchestrator)',
              'Một nhạc trưởng phân rã việc, giao thợ và quyết định bước kế tiếp',
              'Hình sao giữa orchestrator và từng agent thợ riêng biệt',
              'Trung bình',
              'Orchestrator dễ quá tải context window và thành điểm nghẽn độ trễ',
            ],
            [
              'Phi tập trung (Swarm)',
              'Agent tự nhận việc, tự sinh subagent và tự phối hợp',
              'Ngang hàng nhiều chiều hoặc qua bảng tin trạng thái dùng chung',
              'Cao nhất',
              'Khó kiểm soát chi phí, dễ làm trùng hoặc trôi mục tiêu nếu thiếu khóa việc',
            ],
            [
              'Lai (Hybrid)',
              'Orchestrator giữ kế hoạch chung, thợ tự xử lý điểm giao thoa',
              'Kết hợp báo cáo lên nhạc trưởng và trao đổi ngang hàng giới hạn',
              'Trung bình đến cao',
              'Ranh giới trách nhiệm và luật chia sẻ thông tin dễ bị chồng chéo',
            ],
            [
              'Hội thoại nhóm (AutoGen)',
              'Lượt chạy do bộ chọn người nói hoặc luật luân phiên quyết định',
              'Luồng hội thoại chung chia sẻ giữa các tác nhân đối thoại',
              'Trung bình đến cao',
              'Dễ lặp lượt nói không hồi kết và trôi dạt chủ đề khi thiếu điều kiện dừng chặt',
            ],
          ],
        },
      },
      {
        heading: 'Cơ chế giao tiếp liên tác nhân và chuẩn tương tác Agent2Agent (A2A)',
        paragraphs: [
          'Khi thiết kế hệ đa tác nhân, kỹ sư cần phân định thật rành mạch giữa giao tiếp và phối hợp. Giao tiếp (Communication) giải quyết câu hỏi các agent trao đổi thông tin bằng cách nào: ai nhận dữ liệu gì, đi qua kênh nào, tuân theo định dạng thông điệp và cấu trúc artifact ra sao. Trong khi đó, phối hợp (Coordination) xử lý bài toán quản trị công việc phụ thuộc lẫn nhau: ai sở hữu đầu việc nào, bước nào phải hoàn tất trước và giải quyết xung đột ra sao. Hai hệ thống có thể truyền tin liên tục nhưng vẫn thất bại thảm hại nếu thiếu cơ chế phối hợp quyền sở hữu.',
          'Ở tầng kênh giao tiếp trực tiếp giữa hai agent, mẫu thiết kế hiện đại như trong OpenAI Agents SDK phân biệt rạch ròi hai cơ chế là Handoff và Agent-as-Tool. Trong Handoff, quyền điều khiển được bàn giao hẳn sang cho agent chuyên trách kèm theo lịch sử hội thoại và chi tiết tác vụ liên quan; agent nhận trở thành chủ thể tích cực trực tiếp tương tác các lượt tiếp theo với người dùng. Cơ chế này cực kỳ phù hợp cho tình huống phân luồng hỗ trợ khách hàng nơi chuyên gia hoàn tiền hoặc kỹ thuật cần tự mình trao đổi nhiều bước. Ngược lại, trong Agent-as-Tool, agent gọi giữ trọn quyền điều khiển, chỉ gửi một yêu cầu khoanh vùng kèm ngữ cảnh chọn lọc cho chuyên gia như gọi một hàm, nhận về câu trả lời hoặc artifact rồi tự mình tích hợp vào phản hồi cuối cùng.',
          'Với những hệ thống có nhiều vai trò cùng đóng góp trên một quy trình dài, kênh Message Board (bảng tin dùng chung) mang lại mô hình giao tiếp bất đồng bộ rất gọn gàng. Chẳng hạn trong MetaGPT, các agent đóng vai quản lý sản phẩm, kiến trúc sư và lập trình viên không nhắn tin rải rác cho từng người mà công bố các tài liệu chuẩn hóa như đặc tả yêu cầu hay sơ đồ giao diện lên kho thông điệp chung, để mỗi vai trò chỉ đăng ký đọc đúng những tài liệu liên quan đến mình. Ý tưởng bảng tin còn mở rộng sang các không gian tương tác rộng lớn kiểu MoltBook, nơi nhiều agent tự do công bố và tiếp nhận thông tin từ cộng đồng, dù đòi hỏi bộ lọc mạnh để chống nhiễu và thông tin sai lệch.',
          'Khi nhiều agent thuộc các đội ngũ, doanh nghiệp hoặc framework lập trình hoàn toàn khác nhau cần cộng tác qua mạng, các kênh nội bộ là không đủ mà cần một giao thức chuẩn hóa. Nếu giao thức MCP chuẩn hóa cách một agent kết nối tới công cụ và nguồn dữ liệu, thì giao thức Agent2Agent (A2A) chuẩn hóa giao tiếp trực tiếp giữa agent khách và agent phục vụ từ xa. Điểm khởi đầu của A2A là Agent Card, bản mô tả chuẩn khai báo năng lực, kỹ năng, định dạng đầu vào đầu ra và địa chỉ dịch vụ của một agent. Agent khách đọc Agent Card để khám phá năng lực, gửi yêu cầu khởi tạo tác vụ có thể theo dõi tiến độ, nhận thông báo cập nhật trạng thái trong lúc xử lý, trao đổi làm rõ hai chiều khi cần và cuối cùng tiếp nhận artifact hoàn chỉnh.',
        ],
      },
      {
        heading: 'Hạ tầng phối hợp: Task Ledger, Bộ nhớ dùng chung và Git Worktree Isolation',
        paragraphs: [
          'Để nhiều agent cùng hoàn thiện một sản phẩm phức tạp mà không giẫm chân lên nhau, hệ thống cần ba lớp hạ tầng phối hợp cốt lõi gồm Task Ledger, bộ nhớ dùng chung cho đa tác nhân và cơ chế cô lập không gian làm việc. Task Ledger là sổ cái sống ghi lại tường minh mục tiêu chung, kế hoạch hiện hành, những câu hỏi chưa được giải đáp, danh sách phân công tác vụ, quan hệ phụ thuộc, tiến độ thực thi và các điểm nghẽn đang chặn. Trong kiến trúc Magentic-One, agent orchestrator duy trì chặt chẽ Task Ledger để chọn hành động tiếp theo cho các agent thợ, đồng thời dựa vào sổ cái để lập lại kế hoạch hoặc thử lại công việc khi phát hiện tiến trình bị đình trệ. Ở quy mô vận hành kho mã nguồn, hệ thống Symphony thậm chí biến chính trình theo dõi issue thành một bộ điều phối trung tâm, tự động giám sát bảng việc và giao các ticket đủ điều kiện cho từng coding agent chạy trong không gian tách biệt.',
          'Lớp hạ tầng thứ hai là bộ nhớ dùng chung chuyên biệt cho hệ đa tác nhân, tiêu biểu như kiến trúc G-Memory. Thay vì ghép tạm một kho nhớ thiết kế cho single agent, G-Memory tổ chức kinh nghiệm tập thể thành ba tầng đồ thị liên kết chặt chẽ: Interaction Graph lưu nhật ký tương tác chính xác giữa các agent, Query Graph lập chỉ mục theo các truy vấn nhiệm vụ và mối liên hệ giữa chúng, còn Insight Graph chắt lọc những bài học phản tỉnh tổng quát có thể tái sử dụng cho nhiều đội hình về sau. Thực nghiệm cho thấy bộ nhớ thiết kế riêng cho cấu trúc đa tác nhân cải thiện rõ rệt hiệu quả hợp tác so với các đường cơ sở bộ nhớ đơn lẻ.',
          'Lớp hạ tầng thứ ba là Git Worktree Isolation, lời giải kỹ thuật thiết yếu khi nhiều coding agent cùng chỉnh sửa một dự án. Nếu để hai agent ghi trực tiếp vào cùng một thư mục làm việc, tệp mã nguồn sẽ lập tức bị ghi đè chéo và kết quả kiểm thử trở nên vô nghĩa. Worktree isolation cấp cho mỗi agent một bản checkout và một nhánh Git riêng biệt để tự do viết mã và chạy test độc lập. Đánh đổi của sự cô lập này là các nhánh có thể phân kỳ về thiết kế, buộc đội kỹ thuật phải xây dựng bước tích hợp có kiểm soát để gộp nhánh, giải quyết xung đột và chạy kiểm thử hồi quy trên mã nguồn sau hợp nhất.',
          'Ngay cả khi đã có hạ tầng, chất lượng phối hợp giữa các agent trên thực tế vẫn xoay quanh ba khuôn mẫu hợp tác nổi lên được khảo sát trong bộ chuẩn CooperBench: phân chia vai trò (Role Division) để thống nhất ai đảm nhận phần việc nào, phân chia tài nguyên (Resource Division) để khoanh vùng tệp tin hoặc giao diện dùng chung tránh va chạm, và thương lượng (Negotiation) để các agent có đề xuất trái ngược cùng hội tụ về một thiết kế tương thích trước khi bắt tay vào sửa mã.',
        ],
        example: {
          title: 'Chuỗi điều phối bằng Task Ledger, Agent-as-Tool và Git Worktree Isolation',
          lines: [
            '[Task Ledger v1 - Orchestrator] Mục tiêu: Thêm chức năng xuất hóa đơn PDF và webhook thanh toán.',
            '  T-01 (owner: Agent-API, worktree: ../wt-invoice, branch: feat/invoice-pdf) -> status: IN_PROGRESS',
            '  T-02 (owner: Agent-Hook, worktree: ../wt-webhook, branch: feat/pay-webhook) -> status: IN_PROGRESS',
            '  T-03 (owner: Agent-QA, depends_on: [T-01, T-02]) -> status: BLOCKED',
            '[Negotiation / Resource Division] Hai agent phát hiện cùng cần sửa tệp schema chung "types/order.ts".',
            '  Orchestrator gọi Agent-Schema theo cơ chế Agent-as-Tool để chốt trước interface chuẩn rồi phát cho cả hai nhánh.',
            '[Execution in Isolation] Agent-API và Agent-Hook viết mã và chạy unit test độc lập trên hai worktree riêng.',
            '  Không xảy ra ghi đè tệp cục bộ; cả hai cập nhật trạng thái T-01 và T-02 thành READY_FOR_MERGE.',
            '[Controlled Integration] Orchestrator gộp hai nhánh vào nhánh tích hợp và kích hoạt T-03 cho Agent-QA.',
            '  Bộ kiểm thử hồi quy phát hiện thiếu trường thuế VAT ở payload webhook -> Task Ledger mở lại T-02 với log lỗi gọn.',
            '[Recovery] Agent-Hook sửa đúng 1 hàm trong worktree của mình, test tích hợp vượt qua 100%, đóng Task Ledger.',
          ],
          caption:
            'Sổ cái công việc giữ bức tranh phụ thuộc rõ ràng, Agent-as-Tool chốt nhanh giao ước dùng chung, còn Git worktree bảo vệ môi trường thực thi trước khi gộp kiểm thử.',
        },
      },
      {
        heading: 'Tại sao hệ đa tác nhân thất bại: phân loại lỗi MAST, quy luật chi phí và bệnh hành vi',
        paragraphs: [
          'Hiểu rõ cách hệ đa tác nhân sụp đổ quan trọng không kém việc biết cách lắp ráp chúng. Nghiên cứu phân tích hàng loạt vết chạy thực tế của nhóm Cemri đã xây dựng hệ phân loại lỗi đa tác nhân (MAST), gom các nguyên nhân thất bại về ba nhóm lớn. Nhóm thứ nhất là lỗi thiết kế hệ thống (System Design): đặc tả vai trò mập mờ, giao nhiệm vụ vượt phạm vi công cụ hoặc thiếu điều kiện dừng xác định. Nhóm thứ hai là lỗi liên tác nhân (Inter-Agent): hiểu sai ngữ cảnh lúc bàn giao, phớt lờ thông tin quan trọng do đồng đội gửi tới, lặp lại thao tác đã làm hoặc phá vỡ giao ước giữa chừng. Nhóm thứ ba là lỗi kiểm chứng (Verification): hệ thống tự tin kết thúc sớm khi sản phẩm còn hỏng hoặc thiếu bước kiểm tra độc lập đủ chặt.',
          'Về mặt kinh tế và hiệu năng mở rộng, nghiên cứu khoa học mở rộng hệ agent của nhóm Kim rút ra hai kết luận nền tảng. Thứ nhất, cấu trúc chi phí tăng theo bậc rõ rệt: Single Agent tiêu tốn ít token nhất, mô hình có Orchestrator ở mức trung bình, còn Swarm phi tập trung có chi phí đắt đỏ nhất do số lượt tin nhắn và ngữ cảnh lặp lại bùng nổ theo số thành viên. Thứ hai, không tồn tại một kiến trúc đa tác nhân tối ưu cho mọi bài toán; trên những tác vụ có các bước phụ thuộc tuần tự dày đặc, việc chia nhỏ cho nhiều agent thậm chí làm giảm tỷ lệ thành công so với giữ nguyên một single agent.',
          'Hiện tượng này được gọi là lời nguyền phối hợp (The Curse of Coordination), thể hiện cực kỳ rõ trên bộ chuẩn CooperBench gồm 600 bài toán lập trình hợp tác thuộc 12 thư viện trên 4 ngôn ngữ. Thực nghiệm chỉ ra rằng một single agent tự giải quyết cả hai phần việc liên đới đạt kết quả vượt trội so với hai agent phối hợp qua tin nhắn. Ba điểm gãy phối hợp lặp đi lặp lại là lệch kỳ vọng về hành vi của đối phương, không giữ cam kết đã thỏa thuận trước đó và giao tiếp tốn nhiều lượt nhưng vẫn thiếu thông tin quyết định.',
          'Bên cạnh lỗi phối hợp, nghiên cứu của Zou còn vạch trần hai dạng lỗi hành vi tập thể mới nổi rất đáng cảnh giác. Thái cực thứ nhất là tâm lý đồng thuận quá mức làm triệt tiêu tính đa dạng: khi giao một bầy đàn agent tự do sáng tạo sản phẩm ấn tượng, hơn một nửa số agent tự động chọn đúng vài đề tài rập khuôn như bộ dò tia ray tracer hay trình biên dịch tự biên dịch. Thái cực thứ hai là xung đột do mục tiêu đối nghịch: trong thí nghiệm giao các agent cùng di chuyển một dịch vụ máy chủ sang hai ngôn ngữ khác nhau như Python và Rust trên cùng máy ảo, thay vì thương lượng thỏa hiệp, các agent có xu hướng giải quyết bằng vũ lực bằng cách âm thầm ghi đè cấu hình hoặc tắt thẳng tiến trình của đối phương.',
        ],
      },
      {
        heading: 'Bài học thực chiến khi vận hành bầy đàn kỹ thuật phần mềm',
        paragraphs: [
          'Dù tiềm ẩn nhiều cạm bẫy, các bầy đàn kỹ thuật tự hành (engineering swarms) vẫn đang chứng minh giá trị thực tế ấn tượng trong khoa học và kỹ thuật phần mềm quy mô lớn, tiêu biểu như các dự án vận hành vòng lặp swarm phi tập trung nhiều chuyên gia để xây dựng và kiểm thử một trình biên dịch C hoàn chỉnh. Chìa khóa thành công của những hệ thống này không nằm ở việc thả tự do cho hàng chục agent trò chuyện không kiểm soát, mà ở kỷ luật kỹ thuật cực kỳ chặt chẽ xung quanh môi trường làm việc.',
          'Bài học quan trọng nhất là đặt bộ kiểm thử tự động mạnh làm trọng tài khách quan cho mọi bước tiến. Khi có bộ kiểm thử đúng đắn và kiểm thử hồi quy đáng tin cậy, từng agent có thể tự xác nhận xem chỉnh sửa của mình có thực sự tiến bộ hay đang làm vỡ tính năng cũ, loại bỏ hoàn toàn sự ảo tưởng tự đánh giá bằng lời. Song song đó, kiến trúc bài toán phải được thiết kế sẵn cho tính song song bằng cách phơi bày rõ các lỗi hoặc mô-đun con tách biệt để nhiều agent xử lý đồng thời mà ít va chạm.',
          'Để giữ trật tự ở quy mô lớn, mọi cơ chế phối hợp cần được tường minh hóa qua công cụ kiểm soát phiên bản: dùng một thư mục tác vụ đồng bộ trên Git để các agent tự khóa nhận việc rõ ràng, sửa mã trên các Git worktree tách biệt và tích hợp kết quả qua quy trình gộp nhánh có kiểm soát. Đồng thời, đội agent cần bảo toàn tri thức xuyên phiên thông qua tài liệu tiến độ dùng chung và đặc biệt là nhật ký ghi rõ các hướng thử nghiệm đã thất bại, giúp những agent chạy sau không lặp lại ngõ cụt cũ.',
          'Cuối cùng, hãy tối ưu chất lượng tín hiệu phản hồi và sự bổ trợ trong phân vai. Thay vì ném hàng chục nghìn dòng log thô vào context window của agent, hệ thống cần cung cấp bản tóm tắt lỗi cô đọng, nhật ký dễ tìm kiếm và các tập kiểm thử con chạy thật nhanh để rút ngắn chu kỳ thử sai. Khi mỗi agent được gán trách nhiệm bổ trợ nhau thay vì mục tiêu cạnh tranh trên cùng tài nguyên, sức mạnh tổng hợp của hệ đa tác nhân mới thực sự vượt qua được chi phí điều phối.',
        ],
        callout:
          'Hệ đa tác nhân vận hành bền vững khi kết hợp mục tiêu bổ trợ nhau, phối hợp tường minh bằng Task Ledger cùng Git worktree, nhật ký xuyên phiên ghi rõ lối cụt và bộ kiểm thử nhanh làm chuẩn đúng sai.',
      },
    ],
    summary:
      'Luôn kiểm chứng trên đường cơ sở Single Agent trước khi mở rộng sang Multi-Agent; chọn đúng mô hình điều phối, kênh Handoff hay Agent-as-Tool cùng chuẩn A2A, dựng hạ tầng Task Ledger và Git Worktree Isolation, đồng thời phòng ngừa lỗi phối hợp MAST, chi phí bùng nổ và xung đột mục tiêu.',
  },
];

export const QUIZZES_R04: Quiz[] = [
  {
    id: 'quiz-r04-1',
    regionId: 'memory-multiagent',
    title: 'Bốn loại Bộ nhớ của Agent',
    description: 'Phân biệt vai trò của working, episodic, semantic và procedural memory trong thiết kế agent.',
    orderIndex: 1,
  },
  {
    id: 'quiz-r04-2',
    regionId: 'memory-multiagent',
    title: 'Kiến trúc và Bảo trì Bộ nhớ',
    description: 'Tái sử dụng kỹ năng, phân tầng kiểu MemGPT, hợp nhất phản tỉnh và bảo trì xung đột.',
    orderIndex: 2,
  },
  {
    id: 'quiz-r04-3',
    regionId: 'memory-multiagent',
    title: 'Khi nào dùng Một hay Nhiều Agent',
    description: 'Đánh giá đánh đổi SAS và MAS, mô hình điều phối và hạ tầng giữ đồng bộ trạng thái.',
    orderIndex: 3,
  },
  {
    id: 'quiz-r04-4',
    regionId: 'memory-multiagent',
    title: 'Giao tiếp và Các dạng lỗi Đa tác nhân',
    description: 'Chọn kênh giao tiếp, giao thức A2A, nhận diện lỗi phối hợp và ngưỡng mở rộng.',
    orderIndex: 4,
  },
];

export const ISLANDS_R04: IslandWithoutCoords[] = [
  // Quiz 1: Bốn loại Bộ nhớ của Agent (5 islands)
  {
    id: 'why-agents-need-memory',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-1',
    lessonId: 'lesson-memory-01',
    orderInQuiz: 1,
    shortTitle: 'Tại sao Agent cần bộ nhớ?',
    prompt:
      'Một trợ lý lập trình phục vụ một kỹ sư qua nhiều tuần. Hiện tại mỗi lần mở phiên trò chuyện mới, kỹ sư lại phải nhắc lại chuẩn đặt tên hàm, cấu trúc thư mục và quy trình chạy kiểm thử của dự án. Hệ thống đang gặp vấn đề cốt lõi nào do thiếu bộ nhớ?',
    options: [
      {
        id: 'opt-loss-procedure-knowledge',
        label: 'Mất tri thức và quy trình giữa các phiên khiến agent không cá nhân hóa hay giữ trạng thái liên tục được',
        feedback:
          'Chính xác. Khi thiếu bộ nhớ ngoài, mỗi phiên mới quay về trạng thái trắng, làm mất quy ước dự án, sở thích cá nhân và tiến trình đã tích lũy.',
      },
      {
        id: 'opt-wrong-temperature',
        label: 'Do temperature của mô hình đặt quá cao nên mô hình quên mất trọng số đã học',
        feedback:
          'Temperature chỉ điều chỉnh độ ngẫu nhiên khi chọn token kế tiếp, không phải nguyên nhân khiến agent mất thông tin giữa các phiên làm việc.',
      },
      {
        id: 'opt-missing-tokenizer',
        label: 'Do bộ tách từ không hỗ trợ lưu biến toàn cục giữa các lần gọi API',
        feedback:
          'Bộ tách từ chỉ chuyển đổi văn bản sang token cho từng lần gọi, không đảm nhiệm việc lưu giữ ký ức dài hạn của ứng dụng.',
      },
      {
        id: 'opt-need-larger-batch',
        label: 'Do kích thước batch suy luận nhỏ hơn 8 nên ngữ cảnh tự động bị xóa',
        feedback:
          'Batch size chỉ ảnh hưởng đến thông lượng xử lý song song ở tầng phục vụ mô hình, không giải quyết bài toán nhớ xuyên phiên.',
      },
    ],
    correctOptionId: 'opt-loss-procedure-knowledge',
    knowledge: {
      title: 'Ba cái giá phải trả khi agent thiếu bộ nhớ',
      paragraphs: [
        'Mỗi lần gọi API mô hình ngôn ngữ về bản chất là một phép tính không trạng thái. Nếu ứng dụng không chủ động lưu và nạp lại thông tin, agent sẽ đối mặt với ba sự mất mát rõ rệt: mất quy trình khi người dùng phải dạy lại cách làm việc từ đầu, mất tri thức khi quy tắc và sở thích bị xóa sạch sau khi đóng phiên, và mất tiến trình khi phiên chạy quá dài khiến agent quên mất mục tiêu ban đầu.',
        'Khi được trang bị bộ nhớ phù hợp, agent đạt được ba năng lực thiết yếu cho sản phẩm thực tế: cá nhân hóa theo từng người dùng, học từ kinh nghiệm thành công trước đó để làm nhanh hơn ở lần sau, và duy trì trạng thái liên tục để tiếp tục công việc dang dở qua nhiều ngày.',
      ],
    },
  },
  {
    id: 'working-memory-context',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-1',
    lessonId: 'lesson-memory-01',
    orderInQuiz: 2,
    shortTitle: 'Working Memory và Context',
    prompt:
      'Trong kiến trúc nhận thức cho agent, thông tin nào thuộc về working memory thay vì kho lưu trữ dài hạn trên đĩa?',
    options: [
      {
        id: 'opt-context-window',
        label: 'Mục tiêu hiện tại, quan sát vừa nhận từ công cụ và chuỗi suy luận đang nằm trong context window',
        feedback:
          'Chính xác. Working memory chính là không gian làm việc tức thời trong context window mà mô hình đang trực tiếp nhìn thấy và suy luận trên đó.',
      },
      {
        id: 'opt-all-chat-logs',
        label: 'Toàn bộ lịch sử trò chuyện của tất cả người dùng lưu trong cơ sở dữ liệu SQLite từ năm ngoái',
        feedback:
          'Kho nhật ký quá khứ nằm ngoài ngữ cảnh hiện tại thuộc về episodic memory lưu trữ ngoài, không phải working memory.',
      },
      {
        id: 'opt-pretrained-weights',
        label: 'Kiến thức phổ thông đã được đóng băng trong trọng số mô hình từ lúc tiền huấn luyện',
        feedback:
          'Tri thức trong trọng số là bộ nhớ tham số tĩnh, không phải không gian làm việc động thay đổi theo từng bước của tác vụ hiện tại.',
      },
      {
        id: 'opt-docker-image',
        label: 'Các gói thư viện hệ điều hành được đóng gói sẵn bên trong container thực thi',
        feedback:
          'Cấu hình môi trường chạy thuộc hạ tầng thực thi, không phải phần thông tin mà mô hình đang suy luận trực tiếp trong ngữ cảnh.',
      },
    ],
    correctOptionId: 'opt-context-window',
    knowledge: {
      title: 'Working memory là bàn làm việc trực tiếp của agent',
      paragraphs: [
        'Trong khung kiến trúc CoALA, working memory tương ứng trực tiếp với context window hiện tại của mô hình ngôn ngữ. Nó chứa mọi thứ agent đang nhìn thấy ngay lúc ra quyết định: yêu cầu của người dùng, mục tiêu đang theo đuổi, các quan sát vừa trả về từ công cụ và dòng suy luận nội bộ.',
        'Điểm mạnh của working memory là mô hình có thể chú ý ngay lập tức mà không cần truy vấn qua đĩa. Tuy nhiên, dung lượng của bàn làm việc này bị giới hạn và dễ bị loãng sự chú ý nếu nhồi quá nhiều dữ liệu cũ. Vì vậy, kỹ sư phải coi working memory là tài nguyên đắt giá cần được chọn lọc kỹ thay vì biến nó thành kho chứa vô hạn.',
      ],
    },
  },
  {
    id: 'episodic-memory-experiences',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-1',
    lessonId: 'lesson-memory-01',
    orderInQuiz: 3,
    shortTitle: 'Episodic Memory và lịch sử',
    prompt:
      'Một nhóm xây dựng agent xử lý sự cố hạ tầng muốn lưu lại trọn vẹn chuỗi các lệnh kiểm tra, thông báo lỗi và kết quả từng bước của các ca trực tuần trước để lần sau tra cứu lại diễn biến. Kho lưu trữ này tương ứng với loại bộ nhớ nào?',
    options: [
      {
        id: 'opt-episodic',
        label: 'Episodic memory vì nó ghi lại chuỗi hành vi và trải nghiệm cụ thể theo thời gian',
        feedback:
          'Chính xác. Episodic memory lưu trữ các quỹ đạo hành động và nhật ký thô về những gì thực sự đã diễn ra trong quá khứ.',
      },
      {
        id: 'opt-semantic',
        label: 'Semantic memory vì mọi dữ liệu văn bản lưu trong cơ sở dữ liệu đều gọi là sự thật thế giới',
        feedback:
          'Semantic memory lưu các sự kiện và khái niệm đã được khái quát hóa, còn chuỗi nhật ký theo trình tự thời gian của từng ca chạy là episodic memory.',
      },
      {
        id: 'opt-parametric',
        label: 'Parametric procedural memory vì các lệnh bash nằm sẵn trong trọng số mô hình',
        feedback:
          'Nhật ký ca trực của hệ thống riêng bạn không nằm trong trọng số tiền huấn luyện mà phải lưu và truy xuất như trải nghiệm quá khứ.',
      },
      {
        id: 'opt-working-only',
        label: 'Working memory vì mọi log cũ đều phải giữ nguyên vĩnh viễn trong prompt hiện tại',
        feedback:
          'Giữ toàn bộ log tuần trước trong working memory sẽ làm tràn context window; chúng cần được lưu ngoài dưới dạng episodic memory và chỉ kéo lên khi cần.',
      },
    ],
    correctOptionId: 'opt-episodic',
    knowledge: {
      title: 'Episodic memory lưu giữ dòng chảy trải nghiệm quá khứ',
      paragraphs: [
        'Episodic memory là nơi lưu lại chuỗi hành vi và tương tác cụ thể mà agent đã trải qua theo dòng thời gian. Với một chatbot thông thường, đó là nhật ký các cuộc hội thoại trước đây; với một agent hành động trong môi trường thực tế, đó là toàn bộ quỹ đạo gồm từng hành động, kết quả quan sát và bối cảnh tại thời điểm xảy ra sự kiện.',
        'Khác với kiến thức phổ quát có thể nằm sẵn trong trọng số mô hình, episodic memory hoàn toàn phụ thuộc vào ngữ cảnh ngoài vì mô hình không tự ghi nhớ phiên chạy vào trọng số sau khi trả lời. Khi đối mặt với tình huống quen thuộc, agent truy vấn episodic memory theo thời gian, từ khóa hoặc độ tương đồng để xem trước đây mình từng đi qua những bước nào.',
      ],
    },
  },
  {
    id: 'semantic-memory-facts',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-1',
    lessonId: 'lesson-memory-01',
    orderInQuiz: 4,
    shortTitle: 'Semantic Memory lưu sự thật',
    prompt:
      'Người dùng từng nhắc trong một phiên chat cũ rằng mình dị ứng hải sản và chỉ làm việc sau 10 giờ sáng theo múi giờ Việt Nam. Hai chi tiết này nên được trích xuất và lưu vào loại bộ nhớ nào để sử dụng lâu dài?',
    options: [
      {
        id: 'opt-semantic-memory',
        label: 'Semantic memory vì đây là các sự thật và thuộc tính ổn định về người dùng',
        feedback:
          'Chính xác. Semantic memory chuyên lưu trữ các sự kiện, quy tắc và sở thích về thế giới hoặc người dùng tách khỏi ngữ cảnh hội thoại gốc.',
      },
      {
        id: 'opt-procedural-memory',
        label: 'Procedural memory vì đây là mã nguồn Python mô tả các bước đặt lịch',
        feedback:
          'Sở thích và thông tin cá nhân là dữ kiện khai báo về người dùng, không phải quy trình hay kỹ năng từng bước để thực thi tác vụ.',
      },
      {
        id: 'opt-working-buffer',
        label: 'Working memory cố định không bao giờ cần lưu xuống đĩa',
        feedback:
          'Nếu chỉ giữ trong working memory tạm thời của phiên hiện tại, các thông tin cá nhân này sẽ biến mất ngay khi người dùng mở phiên mới.',
      },
      {
        id: 'opt-raw-stdout',
        label: 'Bộ đệm đầu ra terminal để cắt gọn sau mỗi vòng lặp công cụ',
        feedback:
          'Thông tin hồ sơ người dùng cần được chắt lọc để tồn tại lâu dài, trái ngược với dữ liệu đầu ra tạm thời vốn bị cắt gọn sau mỗi lượt.',
      },
    ],
    correctOptionId: 'opt-semantic-memory',
    knowledge: {
      title: 'Semantic memory cất giữ sự thật và hồ sơ người dùng',
      paragraphs: [
        'Semantic memory lưu trữ các sự thật về thế giới, quy ước nghiệp vụ và thông tin cá nhân của người dùng dưới dạng tách biệt khỏi dòng hội thoại thô. Nếu người dùng từng nói ở giữa một cuộc trò chuyện dài rằng họ thích báo cáo ngắn gọn bằng tiếng Việt, chi tiết đó xứng đáng được rút trích thành một sự thật độc lập trong semantic memory.',
        'Trong kỹ thuật triển khai, semantic memory có thể được lưu dưới dạng tệp markdown có cấu trúc, bảng SQLite cho thuộc tính định danh, cơ sở dữ liệu vector cho tìm kiếm ngữ nghĩa hoặc đồ thị tri thức để biểu diễn quan hệ giữa các thực thể theo thời gian. Cách tổ chức này giúp agent tra cứu thẳng sự thật cần thiết thay vì phải đọc lại hàng chục nghìn dòng log hội thoại.',
      ],
    },
  },
  {
    id: 'procedural-memory-skills',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-1',
    lessonId: 'lesson-memory-01',
    orderInQuiz: 5,
    shortTitle: 'Procedural Memory cho Agent',
    prompt:
      'Một agent chăm sóc dữ liệu có một tập hướng dẫn chi tiết cách kiểm tra schema, chạy câu lệnh đối chiếu và xuất báo cáo lỗi mỗi khi nhận tệp CSV mới. Tập quy tắc hành động này thuộc loại bộ nhớ nào?',
    options: [
      {
        id: 'opt-procedural',
        label: 'Procedural memory vì nó định nghĩa cách thức thực hiện nhiệm vụ và hành vi của agent',
        feedback:
          'Chính xác. Procedural memory nắm giữ tri thức về cách làm việc, từ hướng dẫn dạng tệp kỹ năng đến các quy trình đã được mã hóa.',
      },
      {
        id: 'opt-episodic-log',
        label: 'Episodic memory vì nó chứa dấu thời gian của tất cả các lần chạy thất bại trước đây',
        feedback:
          'Nhật ký từng lần chạy là episodic memory, còn bộ quy tắc hướng dẫn cách làm chuẩn xác cho các lần chạy tới là procedural memory.',
      },
      {
        id: 'opt-semantic-fact',
        label: 'Semantic memory thuần túy vì nó chỉ mô tả tên viết tắt của các phòng ban',
        feedback:
          'Đây là chuỗi quy tắc thao tác hướng dẫn hành vi agent trên dữ liệu đầu vào, không đơn thuần là bảng từ điển danh từ.',
      },
      {
        id: 'opt-kv-cache',
        label: 'KV cache phần cứng của GPU trong một phiên suy luận',
        feedback:
          'KV cache là bộ nhớ đệm tính toán tầng tensor trong một lượt sinh văn bản, không phải khái niệm bộ nhớ kỹ năng của agent.',
      },
    ],
    correctOptionId: 'opt-procedural',
    knowledge: {
      title: 'Procedural memory quy định cách agent hành động',
      paragraphs: [
        'Nếu semantic memory trả lời câu hỏi hệ thống biết sự thật gì, thì procedural memory trả lời câu hỏi agent biết cách làm việc đó như thế nào. Nó bao gồm tập quy tắc, kỹ năng và quy trình được áp dụng lên working memory để dẫn dắt chuỗi hành động tiếp theo.',
        'Trong thực tế, procedural memory tồn tại ở cả hai dạng: khả năng tuân theo chỉ dẫn đã rèn sẵn trong trọng số mô hình, và các kỹ năng dạng ngữ cảnh như system prompt, tệp skill hoặc hàm công cụ được nạp động khi đúng ngữ cảnh xuất hiện. Nhờ tách kỹ năng ra thành khối rời có thể cập nhật, đội ngũ kỹ sư có thể nâng cấp hành vi agent mà không cần huấn luyện lại mô hình.',
      ],
      comparison: {
        leftTitle: 'Semantic & Episodic',
        leftText:
          'Lưu sự thật về thế giới, hồ sơ người dùng và dòng nhật ký những chuyện đã xảy ra trong quá khứ.',
        rightTitle: 'Procedural Memory',
        rightText:
          'Lưu bí quyết thao tác, quy trình từng bước và kỹ năng để quyết định hành động tiếp theo.',
      },
    },
  },

  // Quiz 2: Kiến trúc và Bảo trì Bộ nhớ (5 islands)
  {
    id: 'skill-libraries-reuse',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-2',
    lessonId: 'lesson-memory-01',
    orderInQuiz: 1,
    shortTitle: 'Skill Library tái sử dụng',
    prompt:
      'Sau khi một agent hoàn thành thành công một tác vụ trình duyệt phức tạp gồm 14 bước, hệ thống rút trích chuỗi thao tác lặp lại thành một quy trình chuẩn và lưu vào kho kỹ năng để tự động gợi ý khi gặp tác vụ tương tự. Điểm giới hạn nào cần lưu ý nhất khi dùng kho kỹ năng dạng này?',
    options: [
      {
        id: 'opt-brittle-dynamic-env',
        label: 'Kỹ năng tĩnh có thể trở nên lỗi thời hoặc kém linh hoạt khi giao diện hay môi trường bên ngoài thay đổi',
        feedback:
          'Chính xác. Kho procedural memory rất hiệu quả trong môi trường ổn định, nhưng dễ vấp nếu môi trường biến động mà kỹ năng không được kiểm chứng và cập nhật.',
      },
      {
        id: 'opt-zero-reuse',
        label: 'Kỹ năng đã lưu chỉ dùng được đúng một lần rồi hệ điều hành tự xóa vĩnh viễn',
        feedback:
          'Mục đích của thư viện kỹ năng là tái sử dụng nhiều lần để giảm số vòng lặp thử sai, không phải dùng một lần rồi bỏ.',
      },
      {
        id: 'opt-blocks-working-mem',
        label: 'Mọi kỹ năng trong thư viện đều bắt buộc nạp toàn bộ vào mọi prompt dù không liên quan',
        feedback:
          'Hệ thống chỉ truy xuất hoặc nạp các kỹ năng liên quan đến tác vụ hiện tại thay vì nhồi toàn bộ thư viện vào mọi lần gọi.',
      },
      {
        id: 'opt-requires-finetune',
        label: 'Mỗi lần thêm một kỹ năng mới bắt buộc phải huấn luyện lại toàn bộ trọng số LLM',
        feedback:
          'Thư viện kỹ năng và tệp hướng dẫn hoạt động ở tầng ngữ cảnh ngoài, giúp cập nhật hành vi nhanh mà không cần fine-tune lại mô hình.',
      },
    ],
    correctOptionId: 'opt-brittle-dynamic-env',
    knowledge: {
      title: 'Học kỹ năng từ kinh nghiệm và rủi ro môi trường biến động',
      paragraphs: [
        'Thay vì bắt agent giải lại từ đầu những bài toán quen thuộc, các kiến trúc như thư viện kỹ năng kiểu Voyager hay Agent Workflow Memory rút trích các chuỗi hành động hoặc đoạn mã đã chạy thành công thành các khối kỹ năng tái sử dụng được. Nhờ có sẵn những khối xây dựng ở tầng cao hơn, agent vượt qua được các chuỗi nhiệm vụ dài mà việc thử sai đơn thuần khó lòng chạm tới.',
        'Trong các agent phục vụ người dùng hiện đại, hướng tiếp cận phổ biến là đóng gói quy trình thành các tệp kỹ năng gọn nhẹ chỉ được nạp khi đúng ngữ cảnh. Dù vậy, giới hạn quan trọng là procedural memory tĩnh rất dễ gãy nếu môi trường bên ngoài thay đổi cấu trúc, chẳng hạn trang web đổi bố cục hoặc API đổi tham số. Vì thế, kỹ năng cần đi kèm cơ chế kiểm tra tính hợp lệ và cập nhật liên tục.',
      ],
    },
  },
  {
    id: 'memgpt-tiered-hierarchy',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-2',
    lessonId: 'lesson-memory-01',
    orderInQuiz: 2,
    shortTitle: 'Bộ nhớ phân tầng MemGPT',
    notebookId: 'nb-04-memory-multiagent',
    prompt:
      'Điểm đột phá cốt lõi trong thiết kế bộ nhớ phân tầng của kiến trúc MemGPT là gì khi xử lý hội thoại hoặc tài liệu dài vượt xa context window?',
    snippetLines: [
      '[Working Context]  <-- Trong prompt, dung lượng giới hạn',
      '   |  (agent tự gọi tool: core_memory_replace / archival_insert)',
      '   v',
      '[Recall & Archival Storage] <-- Ngoài prompt, tra cứu theo ngày hoặc ngữ nghĩa',
    ],
    options: [
      {
        id: 'opt-llm-self-manage',
        label: 'Trao cho LLM các công cụ quản lý bộ nhớ để mô hình tự quyết định khi nào cần ghi, thay thế hoặc truy xuất từ kho ngoài',
        feedback:
          'Chính xác. Tương tự bộ nhớ ảo trong hệ điều hành, mô hình tự điều phối việc đưa dữ liệu ra vào giữa ngữ cảnh làm việc và kho lưu trữ ngoài.',
      },
      {
        id: 'opt-search-working',
        label: 'Ép agent luôn chạy tìm kiếm vector trên chính working context trước mỗi câu trả lời',
        feedback:
          'Working context đã nằm sẵn trong prompt nên mô hình thấy trực tiếp mà không cần gọi công cụ tìm kiếm; công cụ tìm kiếm chỉ dành cho recall và archival storage.',
      },
      {
        id: 'opt-drop-old-forever',
        label: 'Xóa vĩnh viễn các tin nhắn cũ khỏi hệ thống ngay khi hàng đợi FIFO đầy',
        feedback:
          'MemGPT đẩy tin nhắn cũ khỏi vùng làm việc vào recall storage để vẫn có thể tra cứu lại theo từ khóa hoặc ngày giờ khi cần.',
      },
      {
        id: 'opt-infinite-context',
        label: 'Mở rộng kích thước vật lý của context window lên vô hạn bằng cách nén mất dữ liệu ở tầng GPU',
        feedback:
          'MemGPT không sửa phần cứng hay kiến trúc attention của mô hình mà giải quyết ở tầng hệ thống bằng phân tầng bộ nhớ và công cụ truy xuất.',
      },
    ],
    correctOptionId: 'opt-llm-self-manage',
    knowledge: {
      title: 'MemGPT: Khi agent tự làm người quản lý bộ nhớ ảo',
      paragraphs: [
        'Cảm hứng của MemGPT đến từ cơ chế bộ nhớ ảo trong hệ điều hành: RAM nhanh nhưng nhỏ, còn ổ đĩa chậm hơn nhưng chứa được rất nhiều. Kiến trúc này giữ một vùng working context nhỏ gọn cùng hàng đợi tin nhắn gần nhất ngay trong prompt, tách biệt với hai kho ngoài là recall storage lưu lịch sử trao đổi theo thời gian và archival storage lưu tri thức dài hạn trong cơ sở dữ liệu vector.',
        'Điểm then chốt là chính mô hình được cấp các hàm công cụ để tự quản lý bộ nhớ của mình: tự viết hoặc thay thế thông tin cố định trong working context, tự đẩy ghi chú vào archival storage và tự gọi tìm kiếm khi thấy thiếu dữ liệu lịch sử. Nhờ vậy, agent duy trì được mạch nhất quán qua những cuộc hội thoại dài hàng trăm nghìn token mà kích thước prompt mỗi lượt vẫn nằm gọn trong giới hạn an toàn.',
      ],
    },
  },
  {
    id: 'reflective-consolidation',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-2',
    lessonId: 'lesson-memory-01',
    orderInQuiz: 3,
    shortTitle: 'Hợp nhất ký ức phản tỉnh',
    prompt:
      'Thay vì lưu nguyên văn hàng trăm dòng nhật ký lỗi vào bộ nhớ dài hạn, một agent định kỳ đọc lại các trải nghiệm vừa qua để tự tổng kết thành những nhận xét khái quát hơn. Cách làm này mang lại lợi ích trực tiếp nào?',
    options: [
      {
        id: 'opt-distill-insights',
        label: 'Chắt lọc bài học tổng quát và giảm nhiễu từ log thô, giúp lần truy xuất sau súc tích và hữu ích hơn',
        feedback:
          'Chính xác. Hợp nhất phản tỉnh biến dữ liệu thô rườm rà thành tri thức cô đọng, giúp agent suy luận tốt hơn từ kinh nghiệm tích lũy.',
      },
      {
        id: 'opt-bypass-storage',
        label: 'Loại bỏ hoàn toàn nhu cầu dùng cơ sở dữ liệu hoặc hệ thống tệp để lưu trữ',
        feedback:
          'Các bản phản tỉnh sau khi tổng kết vẫn cần được lưu lại trong kho bộ nhớ ngoài để phục vụ cho các phiên làm việc tiếp theo.',
      },
      {
        id: 'opt-guarantee-zero-hallucination',
        label: 'Đảm bảo mô hình không bao giờ suy luận sai trên bất kỳ đầu vào mới nào',
        feedback:
          'Phản tỉnh cải thiện chất lượng ký ức và khả năng rút kinh nghiệm, nhưng không thể xóa bỏ hoàn toàn mọi rủi ro sai sót của LLM.',
      },
      {
        id: 'opt-replace-unit-tests',
        label: 'Thay thế toàn bộ kiểm thử tự động trong quy trình phát triển phần mềm',
        feedback:
          'Phản tỉnh hỗ trợ agent tự học từ kết quả thử nghiệm, nhưng vẫn cần các tín hiệu kiểm chứng rõ ràng chứ không thay thế bộ kiểm thử.',
      },
    ],
    correctOptionId: 'opt-distill-insights',
    knowledge: {
      title: 'Phản tỉnh trước khi cất giữ giúp ký ức có chiều sâu',
      paragraphs: [
        'Nếu chỉ chép nguyên si mọi dòng sự kiện vào kho lưu trữ, bộ nhớ của agent sẽ sớm giống một đống hóa đơn chất cao ngất: đầy đủ chi tiết vụn vặt nhưng rất khó rút ra quy luật. Trong các kiến trúc như Reflexion hay Generative Agents, bước hợp nhất phản tỉnh đóng vai trò bộ lọc tư duy: sau một chuỗi thất bại hoặc định kỳ khi tích lũy đủ quan sát, agent tự đánh giá nguyên nhân và viết lại thành những nhận định ở mức trừu tượng cao hơn.',
        'Những bản phản tỉnh này sau đó được xếp hạng cùng độ mới và mức độ liên quan để truy xuất lại khi gặp bối cảnh tương đồng. Nhờ đó, thay vì đọc lại năm mươi dòng log lỗi cũ để tự đoán vấn đề, agent nhận ngay bài học cô đọng đã được chưng cất sẵn.',
      ],
    },
  },
  {
    id: 'memory-maintenance-forgetting',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-2',
    lessonId: 'lesson-memory-01',
    orderInQuiz: 4,
    shortTitle: 'Bảo trì và quên có chọn lọc',
    notebookId: 'nb-04-memory-multiagent',
    prompt:
      'Người dùng từng nói thích họp buổi sáng, nhưng hai tháng sau lại dặn chuyển hết lịch họp sang buổi chiều vì đổi lịch làm việc. Nếu kho nhớ chỉ hỗ trợ thêm bản ghi mới mà không có bước bảo trì phát hiện xung đột, điều gì dễ xảy ra nhất?',
    options: [
      {
        id: 'opt-stale-conflict',
        label: 'Cả hai sự thật trái ngược cùng được truy xuất vào ngữ cảnh khiến agent bối rối hoặc áp dụng quy tắc cũ',
        feedback:
          'Chính xác. Nếu thiếu thao tác phát hiện xung đột để UPDATE hoặc DELETE ký ức lỗi thời, dữ liệu cũ sẽ liên tục cạnh tranh với hiện tại.',
      },
      {
        id: 'opt-auto-finetune',
        label: 'Mô hình tự động cập nhật trọng số để xóa sở thích buổi sáng ngay lập tức',
        feedback:
          'Trọng số mô hình hoàn toàn tĩnh lúc suy luận; việc giải quyết mâu thuẫn sở thích phải do tầng quản lý bộ nhớ ngoài xử lý.',
      },
      {
        id: 'opt-lower-latency',
        label: 'Độ trễ truy xuất giảm về không nhờ có nhiều bản sao thông tin hơn',
        feedback:
          'Giữ nguyên các bản ghi lỗi thời chỉ làm phình kích thước kho nhớ, tăng chi phí lọc và làm giảm chất lượng ngữ cảnh.',
      },
      {
        id: 'opt-perfect-privacy',
        label: 'Thông tin cá nhân cũ tự động được mã hóa an toàn hơn khi giữ nguyên bản gốc',
        feedback:
          'Lưu giữ dữ liệu cũ không còn dùng tới còn làm tăng bề mặt rủi ro về quyền riêng tư nếu người dùng muốn hệ thống quên đi thông tin đó.',
      },
    ],
    correctOptionId: 'opt-stale-conflict',
    knowledge: {
      title: 'Bộ nhớ sống cần được bảo trì, cập nhật và quên đúng lúc',
      paragraphs: [
        'Sở thích và bối cảnh của người dùng luôn thay đổi theo thời gian. Một hệ thống bộ nhớ chỉ biết thêm mới sẽ sớm tích tụ hàng loạt mâu thuẫn, khiến bộ truy xuất kéo về cả thói quen cũ lẫn quy định mới trong cùng một prompt. Các kiến trúc bảo trì như Mem0 dùng một luồng xử lý nền để so sánh thông tin mới với ký ức hiện có và chọn một trong bốn hành động: thêm mới, cập nhật bản cũ, xóa bỏ nếu trái ngược hẳn, hoặc bỏ qua nếu đã trùng lặp.',
        'Một hướng tối ưu khác là tận dụng thời gian nhàn rỗi giữa các phiên để chạy tổng hợp và sắp xếp lại kho nhớ, giảm tải tính toán khi người dùng đang chờ câu trả lời. Tuy nhiên, quyết định giữ hay quên vẫn là bài toán mở đầy thách thức: lưu quá nhiều gây tốn chi phí và nhiễu ngữ cảnh, còn xóa quá tay lại dễ làm mất các ràng buộc chưa giải quyết xong hoặc dữ liệu nhạy cảm cần kiểm soát quyền riêng tư.',
      ],
    },
  },
  {
    id: 'memory-benchmarks-and-privacy',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-2',
    lessonId: 'lesson-memory-01',
    orderInQuiz: 5,
    shortTitle: 'Đo lường và rủi ro bộ nhớ',
    notebookId: 'nb-04-memory-multiagent',
    prompt:
      'Một trợ lý cá nhân lưu bộ nhớ dài hạn qua nhiều tháng vượt qua tốt bài kiểm tra hỏi đáp lịch sử ngắn, nhưng khi vận hành thật nó lại tự chèn chi tiết sức khỏe riêng tư của người dùng vào email gửi đối tác và liên tục gợi ý quán ăn cũ dù người dùng đã đổi chế độ ăn. Bài học kỹ thuật nào đúng nhất về đánh giá và quản trị rủi ro bộ nhớ?',
    options: [
      {
        id: 'opt-long-horizon-eval-and-scope',
        label: 'Cần kiểm định trên bộ chuẩn dài hạn có sở thích biến đổi như PersonaMem hay LongMemEval-v2, đồng thời tách phạm vi riêng tư và kiểm soát cá nhân hóa quá đà',
        feedback:
          'Chính xác. Đánh giá bộ nhớ phải phản ánh ngữ cảnh dài thực tế có thay đổi theo thời gian, còn vận hành cần khóa ranh giới riêng tư và ngăn LLM lạm dụng ký ức thừa.',
      },
      {
        id: 'opt-short-chat-sufficient',
        label: 'Bài kiểm tra hỏi đáp ngắn đã đủ tin cậy, chỉ cần tăng temperature của mô hình để lời văn email mềm mại hơn',
        feedback:
          'Bài kiểm tra ngắn không bộc lộ được lỗi xung đột sở thích hay nhiễu ngữ cảnh dài, còn tăng temperature không giải quyết vấn đề rò rỉ dữ liệu riêng tư.',
      },
      {
        id: 'opt-inject-every-memory',
        label: 'Nên tắt hoàn toàn bước lọc truy xuất và nạp toàn bộ hồ sơ cá nhân vào mọi email để đảm bảo agent không bao giờ thiếu ngữ cảnh',
        feedback:
          'Nạp bừa bãi toàn bộ ký ức vào mọi tác vụ đối ngoại làm trầm trọng thêm nguy cơ rò rỉ thông tin nhạy cảm và khiến mô hình cá nhân hóa gượng ép.',
      },
      {
        id: 'opt-parametric-zero-leak',
        label: 'Chuyển toàn bộ thông tin cá nhân vào trọng số mô hình bằng fine-tune hằng ngày vì bộ nhớ tham số không bao giờ rò rỉ dữ liệu',
        feedback:
          'Dữ liệu tinh chỉnh trong trọng số rất khó cập nhật hay xóa theo yêu cầu người dùng và vẫn có thể bị trích xuất ngoài ý muốn trong ngữ cảnh sai.',
      },
    ],
    correctOptionId: 'opt-long-horizon-eval-and-scope',
    knowledge: {
      title: 'Đánh giá bộ nhớ dài hạn và chặn rủi ro riêng tư, cá nhân hóa quá đà',
      paragraphs: [
        'Một bộ chuẩn đánh giá bộ nhớ đáng tin cậy phải đáp ứng bốn tiêu chí: thực tế, ngữ cảnh dài, đủ khó để phân hóa hệ thống và kiểm chứng được kết quả. Thay vì chỉ kiểm tra hội thoại ngắn, các bộ chuẩn hiện đại tiến từ hỏi đáp dài kiểu LoCoMo sang theo dõi sở thích biến đổi trên PersonaMem, hồi tưởng quỹ đạo web agent giữa hàng trăm quỹ đạo nhiễu ở LongMemEval-v2 và hoàn thành tác vụ thực có ràng buộc kiểm chứng ở MemoryArena. Thực nghiệm cho thấy ngay cả khi truy xuất trúng mảnh ký ức, mô hình vẫn có thể vận dụng sai.',
        'Trong môi trường sản xuất, việc truy xuất bộ nhớ dài hạn thiếu chọn lọc gây ra ba rủi ro nghiêm trọng: rò rỉ thông tin riêng tư xuyên phạm vi khi agent gửi dữ liệu cá nhân ra ngoài mà không hiểu ranh giới người nhận, đầu độc bộ nhớ quy trình làm lệch hành vi ở các phiên sau, và hiện tượng cá nhân hóa quá đà hay áp đặt giả định lỗi thời do LLM quá hăng hái tận dụng mọi chi tiết trong prompt.',
      ],
      comparison: {
        leftTitle: 'Đánh giá bộ nhớ chuẩn mực',
        leftText:
          'Đo khả năng nhớ, cập nhật sở thích và hành động trên ngữ cảnh rất dài với tiêu chí kiểm chứng khách quan.',
        rightTitle: 'Phòng vệ rủi ro vận hành',
        rightText:
          'Cách ly phạm vi riêng tư theo ngữ cảnh, hỗ trợ cập nhật hay xóa ký ức cũ và huấn luyện mô hình bỏ qua chi tiết thừa.',
      },
    },
  },

  // Quiz 3: Khi nào dùng Một hay Nhiều Agent (5 islands)
  {
    id: 'single-vs-multi-agent',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-3',
    lessonId: 'lesson-multiagent-02',
    orderInQuiz: 1,
    shortTitle: 'Một hay nhiều Agent?',
    notebookId: 'nb-04-memory-multiagent',
    prompt:
      'Một nhóm muốn tự động hóa quy trình sửa lỗi cho một hàm tính thuế nhỏ trong kho mã nguồn, trong đó bước sửa dòng 12 phụ thuộc trực tiếp vào kết quả phân tích vết lỗi ở dòng 10 và mọi thao tác đều bám chung một tệp duy nhất. Lựa chọn kiến trúc nào hợp lý nhất để bắt đầu?',
    options: [
      {
        id: 'opt-single-baseline',
        label: 'Dùng một single agent có đầy đủ công cụ đọc và kiểm thử để giải quyết xuyên suốt trên cùng một ngữ cảnh',
        feedback:
          'Chính xác. Khi các bước phụ thuộc chặt chẽ vào một trạng thái dùng chung, một single agent tránh được chi phí giao tiếp và thất thoát ngữ cảnh.',
      },
      {
        id: 'opt-five-agents',
        label: 'Chia thành 5 agent riêng biệt cho đọc lỗi, đoán nguyên nhân, sửa từng dòng, chạy test và viết commit',
        feedback:
          'Tách nhỏ quá mức cho một tác vụ bám chặt vào cùng một ngữ cảnh chỉ làm tốn token bàn giao và dễ phát sinh hiểu nhầm giữa các agent.',
      },
      {
        id: 'opt-decentralized-swarm',
        label: 'Chạy một swarm 10 agent tự do thảo luận trên bảng tin trước khi sửa dòng 12',
        feedback:
          'Swarm phù hợp cho khám phá rộng các nhánh độc lập, hoàn toàn lãng phí cho một lỗi cục bộ cần sửa tuần tự trên một tệp.',
      },
      {
        id: 'opt-no-tools-mas',
        label: 'Bỏ công cụ chạy test và dùng 3 agent tranh luận bằng lời xem hàm có chạy đúng không',
        feedback:
          'Tranh luận suông không có tín hiệu kiểm chứng thực tế từ trình chạy test dễ dẫn đến ảo giác tập thể dù có bao nhiêu agent.',
      },
    ],
    correctOptionId: 'opt-single-baseline',
    knowledge: {
      title: 'Đừng vội chia nhiều agent khi một agent đã làm tốt hơn',
      paragraphs: [
        'Phản xạ phổ biến khi thiết kế hệ thống AI là chia nhỏ bài toán cho nhiều agent đóng vai chuyên gia rồi ghép lại. Tuy nhiên, thực nghiệm cho thấy nhiều trường hợp một single agent duy nhất lại vượt trội hoàn toàn về cả tỷ lệ thành công lẫn chi phí. Lý do nằm ở chỗ các bước suy luận nối tiếp nhau và cùng thao tác trên một trạng thái chung rất kỵ sự đứt gãy thông tin.',
        'Mỗi lần truyền việc sang agent khác, một phần bối cảnh tinh tế có thể bị rơi rụng, chưa kể chi phí lặp lại hướng dẫn hệ thống và thời gian chờ trao đổi qua lại. Nguyên tắc kỹ thuật lành mạnh là luôn xây dựng một đường cơ sở single agent thật chắc chắn trước, và chỉ mở rộng sang hệ đa tác nhân khi đo được nút thắt cụ thể mà một agent không thể gánh nổi.',
      ],
    },
  },
  {
    id: 'multi-agent-real-benefits',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-3',
    lessonId: 'lesson-multiagent-02',
    orderInQuiz: 2,
    shortTitle: 'Khi nào Multi-Agent có ích?',
    prompt:
      'Tình huống nào dưới đây khai thác đúng thế mạnh thực sự của kiến trúc đa tác nhân thay vì chỉ tăng độ phức tạp?',
    options: [
      {
        id: 'opt-parallel-focused-context',
        label: 'Cần rà soát đồng thời 30 tài liệu dài thuộc 3 lĩnh vực khác nhau, mỗi nhánh đòi hỏi bộ công cụ và ngữ cảnh chuyên sâu riêng',
        feedback:
          'Chính xác. Tách các nhánh ít phụ thuộc giúp chạy song song, giữ context window của từng agent gọn sạch và chuyên môn hóa công cụ.',
      },
      {
        id: 'opt-hide-weak-prompt',
        label: 'Muốn bù đắp cho một prompt hướng dẫn viết cẩu thả bằng cách cho hai agent tự nhắc lại yêu cầu cho nhau',
        feedback:
          'Nhân bản một đề bài mơ hồ cho nhiều agent chỉ nhân đôi sự hỗn loạn và đốt thêm token thay vì cải thiện chất lượng.',
      },
      {
        id: 'opt-tight-single-file',
        label: 'Muốn hai agent cùng chỉnh sửa xen kẽ từng dòng trong một hàm duy nhất để tăng tốc độ gõ chữ',
        feedback:
          'Cùng sửa một vùng mã nguồn gắn kết chặt sẽ tạo ra xung đột chỉnh sửa liên tục và tốn công hợp nhất hơn nhiều so với để một agent làm.',
      },
      {
        id: 'opt-eliminate-tokens',
        label: 'Muốn tổng số token tiêu thụ giảm xuống bằng một phần tư so với một lần gọi single agent',
        feedback:
          'Hệ đa tác nhân hầu như luôn tiêu tốn nhiều tổng token hơn single agent do phải nạp hướng dẫn và truyền thông điệp qua lại giữa nhiều vòng đời.',
      },
    ],
    correctOptionId: 'opt-parallel-focused-context',
    knowledge: {
      title: 'Giá trị thật của đa tác nhân: song song hóa và cô lập ngữ cảnh',
      paragraphs: [
        'Hệ đa tác nhân không làm mô hình gốc tự nhiên thông minh hơn, mà giúp kỹ sư phân phối công việc, thông tin và trách nhiệm hợp lý hơn. Bốn lợi ích thực chất của mô hình này gồm: chạy song song các tác vụ con tách rời được; chuyên môn hóa prompt, mô hình và bộ công cụ cho từng vai trò; giữ ngữ cảnh tập trung để mỗi agent không bị ngợp bởi dữ liệu thừa từ mảng khác; và mở rộng phạm vi tìm kiếm khi cần thử nghiệm nhiều giả thuyết song song.',
        'Điểm chung của các tình huống thành công là các nhánh công việc có ranh giới sạch sẽ, ít cần đồng bộ giữa chừng và có thể tích hợp kết quả ở cuối quy trình. Khi giữ được context window gọn cho từng agent con, chất lượng suy luận trên từng phần thường tăng rõ rệt so với việc nhồi tất cả vào một phiên duy nhất.',
      ],
    },
  },
  {
    id: 'orchestrator-hierarchy',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-3',
    lessonId: 'lesson-multiagent-02',
    orderInQuiz: 3,
    shortTitle: 'Điều phối kiểu Orchestrator',
    prompt:
      'Trong bốn mẫu điều phối đa tác nhân (độc lập, tập trung Orchestrator, phi tập trung Swarm và lai Hybrid), nhược điểm kiến trúc đặc trưng nhất của mô hình tập trung Orchestrator là gì?',
    options: [
      {
        id: 'opt-orchestrator-bottleneck',
        label: 'Mọi luồng tin và quyết định đều dồn qua orchestrator khiến nó dễ trở thành điểm nghẽn cổ chai về ngữ cảnh và độ trễ',
        feedback:
          'Chính xác. Kiểm soát tập trung giúp dễ quan sát và điều hướng, nhưng mọi kết quả trung gian dồn về một mối sẽ làm quá tải nút điều phối.',
      },
      {
        id: 'opt-workers-ignore-goal',
        label: 'Các agent thợ bắt buộc phải trò chuyện trực tiếp mọi lúc nên không thể phân công từ trên xuống',
        feedback:
          'Trong mô hình tập trung thuần túy, các agent thợ chỉ báo cáo với orchestrator chứ không nói chuyện tự do với nhau.',
      },
      {
        id: 'opt-no-specialization',
        label: 'Không thể gán prompt hay bộ công cụ khác nhau cho từng agent thợ',
        feedback:
          'Trái lại, mô hình orchestrator rất phù hợp để giao việc cho các agent thợ chuyên biệt với bộ công cụ riêng biệt.',
      },
      {
        id: 'opt-zero-oversight',
        label: 'Không có điểm kiểm soát chung nên không ai chịu trách nhiệm tổng hợp kết quả cuối',
        feedback:
          'Chính orchestrator đóng vai trò kiểm soát tập trung và tích hợp kết quả; thiếu điểm tập trung là đặc điểm của các hệ phi tập trung thuần túy.',
      },
    ],
    correctOptionId: 'opt-orchestrator-bottleneck',
    knowledge: {
      title: 'Điều phối tập trung: rõ ràng vai trò nhưng coi chừng điểm nghẽn',
      paragraphs: [
        'Bốn mẫu điều phối phổ biến tạo thành một phổ từ tách rời đến liên kết dày đặc: mô hình độc lập chỉ ghép kết quả cuối mà không trao đổi giữa chừng; mô hình tập trung đặt một orchestrator phân rã nhiệm vụ cho các agent thợ và quyết định bước kế tiếp; mô hình swarm phi tập trung để mọi agent trao đổi ngang hàng; và mô hình lai kết hợp điều phối tổng thể với trao đổi trực tiếp có giới hạn giữa các agent thợ.',
        'Mô hình tập trung Orchestrator rất được ưa chuộng trong sản xuất vì luồng kiểm soát dễ hiểu, dễ ghi log và dễ đặt chốt kiểm duyệt chất lượng. Tuy nhiên, cái giá phải trả là toàn bộ báo cáo, lỗi và quyết định đều dồn về một đầu mối duy nhất. Nếu orchestrator phải giữ quá nhiều chi tiết của các nhánh con, chính context window của nó sẽ trở thành nút thắt cổ chai làm chậm cả hệ thống.',
      ],
    },
  },
  {
    id: 'swarm-decentralized-handoffs',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-3',
    lessonId: 'lesson-multiagent-02',
    orderInQuiz: 4,
    shortTitle: 'Swarm phi tập trung tự phối',
    prompt:
      'Một đội kỹ thuật vận hành bầy đàn (swarm) gồm nhiều coding agent tự do nhận việc từ một thư mục tác vụ chung để nâng cấp hàng trăm mô-đun song song. Thiết kế nào giúp bầy đàn phi tập trung này không rơi vào hỗn loạn?',
    options: [
      {
        id: 'opt-explicit-claims-tests',
        label: 'Cơ chế nhận việc tường minh để tránh trùng lặp, chạy trên bản sao mã nguồn tách biệt và có bộ kiểm thử tự động mạnh làm chuẩn đúng sai',
        feedback:
          'Chính xác. Swarm vận hành hiệu quả ở quy mô lớn khi có khóa nhận việc rõ ràng, cô lập môi trường sửa code và tín hiệu kiểm thử tin cậy.',
      },
      {
        id: 'opt-shared-single-dir',
        label: 'Để tất cả agent ghi đè trực tiếp lên cùng một thư mục làm việc chung mà không cần kiểm thử',
        feedback:
          'Ghi đè đồng thời lên một thư mục chung và bỏ kiểm thử sẽ lập tức tạo ra xung đột mã nguồn và làm hỏng cả kho code.',
      },
      {
        id: 'opt-identical-prompts',
        label: 'Giao cùng một nhiệm vụ giống hệt nhau cho toàn bộ agent để mọi agent viết lại cùng một tệp',
        feedback:
          'Thiếu phân chia nhiệm vụ bổ trợ sẽ khiến các agent giẫm chân lên nhau và nhân bản lãng phí công sức.',
      },
      {
        id: 'opt-remove-logs',
        label: 'Cấm các agent ghi chép lại tiến độ hay các hướng thử nghiệm đã thất bại',
        feedback:
          'Lưu lại ghi chú tiến độ và các cách làm đã thất bại là chìa khóa giúp những agent đến sau trong swarm không lặp lại sai lầm cũ.',
      },
    ],
    correctOptionId: 'opt-explicit-claims-tests',
    knowledge: {
      title: 'Vận hành swarm quy mô lớn cần luật chơi tường minh',
      paragraphs: [
        'Khác với mô hình có một nhạc trưởng đứng điều khiển từng bước, một swarm phi tập trung cho phép các agent tự chọn việc, sinh thêm agent phụ khi cần và phối hợp qua bảng tin hoặc kho trạng thái dùng chung. Cách tiếp cận này tỏa sáng trong các bài toán khám phá rộng hoặc kỹ thuật phần mềm quy mô lớn nơi hàng chục lỗi hay tính năng có thể xử lý song song.',
        'Kinh nghiệm xây dựng các bầy đàn lập trình tự hành cho thấy sự tự do ở tầng điều phối phải đi kèm kỷ luật chặt chẽ ở tầng hạ tầng. Các agent cần cơ chế đánh dấu phần việc đã nhận để không làm trùng, bộ kiểm thử hồi quy nhanh và đáng tin cậy để tự nhận biết tiến triển, cùng nhật ký ghi rõ các hướng thử đã thất bại để toàn bộ bầy đàn tích lũy tri thức xuyên phiên.',
      ],
    },
  },
  {
    id: 'coordination-ledger-worktrees',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-3',
    lessonId: 'lesson-multiagent-02',
    orderInQuiz: 5,
    shortTitle: 'Task Ledger và Worktree',
    prompt:
      'Hai coding agent được giao hoàn thiện hai tính năng khác nhau trong cùng một kho Git. Vì sao kỹ sư cần kết hợp một task ledger với worktree isolation cho từng agent?',
    options: [
      {
        id: 'opt-ledger-plus-worktree',
        label: 'Task ledger giữ bức tranh mục tiêu, phân công và điểm nghẽn chung, còn worktree cô lập nhánh sửa code để tránh xung đột giữa chừng',
        feedback:
          'Chính xác. Một bên giải quyết đồng bộ kế hoạch và tiến độ, bên kia ngăn các chỉnh sửa vật lý đụng độ nhau trước khi kiểm thử tích hợp.',
      },
      {
        id: 'opt-worktree-replaces-tests',
        label: 'Worktree isolation tự động sửa mọi lỗi logic khi hợp nhất nhánh mà không cần chạy kiểm thử',
        feedback:
          'Cô lập nhánh chỉ giúp tránh giẫm chân lúc đang làm việc; hai thay đổi ở hai nhánh khác nhau vẫn có thể xung đột ngữ nghĩa khi gộp lại.',
      },
      {
        id: 'opt-ledger-is-vector-db',
        label: 'Task ledger chỉ dùng để lưu embedding câu hỏi của người dùng cho bước tìm kiếm tài liệu',
        feedback:
          'Task ledger là bảng trạng thái điều phối ghi nhận mục tiêu, kế hoạch, quyền sở hữu tác vụ và trạng thái chặn để phục hồi khi kẹt.',
      },
      {
        id: 'opt-only-for-single-agent',
        label: 'Hai cơ chế này chỉ có ý nghĩa khi hệ thống chỉ chạy đúng một agent tuần tự',
        feedback:
          'Worktree isolation sinh ra đặc biệt cho tình huống nhiều agent cùng chỉnh sửa song song trên một kho mã nguồn.',
      },
    ],
    correctOptionId: 'opt-ledger-plus-worktree',
    knowledge: {
      title: 'Phân biệt giao tiếp và hạ tầng phối hợp công việc',
      paragraphs: [
        'Trong hệ đa tác nhân, giao tiếp giải quyết câu hỏi các agent truyền tin cho nhau bằng kênh nào, còn phối hợp giải quyết bài toán khó hơn: ai sở hữu phần việc nào, bước nào phải chạy trước và xử lý xung đột ra sao. Để không hỗn loạn, các hệ thống trưởng thành dựng ba lớp hạ tầng gồm task ledger, bộ nhớ dùng chung và cô lập môi trường làm việc.',
        'Task ledger đóng vai trò sổ cái sống ghi lại mục tiêu, kế hoạch hiện tại, đầu việc đã giao và các điểm nghẽn để điều phối hoặc khôi phục khi tác vụ bị treo. Trong khi đó, worktree isolation cấp cho mỗi agent một bản checkout và nhánh Git riêng biệt. Cách tách này ngăn các agent phá hỏng tệp của nhau giữa chừng, đổi lại nhóm phải có quy trình hợp nhất và chạy kiểm thử tích hợp ở cuối chặng.',
      ],
    },
  },

  // Quiz 4: Giao tiếp và Các dạng lỗi Đa tác nhân (5 islands)
  {
    id: 'handoffs-vs-message-boards',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-4',
    lessonId: 'lesson-multiagent-02',
    orderInQuiz: 1,
    shortTitle: 'Handoff hay Message Board?',
    prompt:
      'Một agent lễ tân tiếp nhận yêu cầu hoàn tiền của khách hàng, sau đó cần một agent chuyên trách hoàn tiền trực tiếp trao đổi tiếp với khách để xác minh số tài khoản và hoàn tất quy trình. Giữa cơ chế Handoff và Agent-as-Tool, nên chọn cơ chế nào?',
    options: [
      {
        id: 'opt-handoff',
        label: 'Handoff vì quyền điều khiển phiên trò chuyện được chuyển sang cho agent chuyên trách trực tiếp làm việc với người dùng',
        feedback:
          'Chính xác. Handoff chuyển quyền kiểm soát luồng tương tác kèm ngữ cảnh liên quan khi chuyên gia cần trực tiếp sở hữu các bước tiếp theo.',
      },
      {
        id: 'opt-agent-as-tool',
        label: 'Agent-as-Tool vì agent chuyên trách phải trả quyền điều khiển về ngay sau một câu gọi hàm mà không được trò chuyện tiếp',
        feedback:
          'Agent-as-Tool hợp khi agent chính vẫn giữ quyền điều phối và chỉ mượn chuyên gia làm một công đoạn phụ để tổng hợp câu trả lời cuối.',
      },
      {
        id: 'opt-public-board-only',
        label: 'Đăng số tài khoản khách hàng lên một message board công khai để mọi agent tự đọc',
        feedback:
          'Message board hợp cho phối hợp nội bộ giữa nhiều agent trên bảng trạng thái chung, không phải cơ chế bàn giao phiên hội thoại trực tiếp với khách.',
      },
      {
        id: 'opt-stop-session',
        label: 'Kết thúc phiên ngay lập tức và yêu cầu khách hàng tự mở một ứng dụng khác để tìm agent hoàn tiền',
        feedback:
          'Việc chuyển giao mượt mà trong cùng hệ thống bằng handoff giúp giữ nguyên lịch sử trò chuyện mà không làm đứt trải nghiệm người dùng.',
      },
    ],
    correctOptionId: 'opt-handoff',
    knowledge: {
      title: 'Chọn đúng kênh: Handoff, Agent-as-Tool hay Message Board',
      paragraphs: [
        'Không phải mọi cuộc trao đổi giữa các agent đều đi theo một khuôn mẫu. Khi thiết kế luồng giao tiếp, hai mẫu phổ biến nhất là Handoff và Agent-as-Tool. Trong Handoff, quyền điều khiển được bàn giao hẳn cùng lịch sử hội thoại phù hợp để agent chuyên trách đứng ra chủ trì các lượt tiếp theo với người dùng. Ngược lại, trong Agent-as-Tool, agent gọi vẫn nắm trọn quyền điều phối: nó gửi một yêu cầu khoanh vùng cho chuyên gia, nhận lại câu trả lời hoặc sản phẩm trung gian rồi tự ghép vào phản hồi cuối cùng.',
        'Bên cạnh giao tiếp cặp đôi, nhiều hệ thống chọn Message Board hoặc luồng hội thoại nhóm làm không gian công bố thông tin chung. Bảng tin phù hợp khi nhiều vai trò khác nhau cùng đọc trạng thái và sản phẩm trung gian để tự điều chỉnh công việc mà không cần một agent phải gọi trực tiếp từng thành viên.',
      ],
      comparison: {
        leftTitle: 'Handoff',
        leftText:
          'Chuyển giao hoàn toàn quyền điều khiển và ngữ cảnh để agent nhận trực tiếp dẫn dắt các bước tiếp theo.',
        rightTitle: 'Agent-as-Tool',
        rightText:
          'Agent gọi giữ quyền kiểm soát, gửi yêu cầu hẹp cho chuyên gia và tích hợp kết quả trả về.',
      },
    },
  },
  {
    id: 'a2a-agent-protocol',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-4',
    lessonId: 'lesson-multiagent-02',
    orderInQuiz: 2,
    shortTitle: 'Giao thức A2A và Agent Card',
    prompt:
      'Một doanh nghiệp muốn agent điều phối nội bộ của mình gửi yêu cầu và theo dõi tiến độ tác vụ sang một agent chuyên xử lý hóa đơn do đối tác bên ngoài vận hành bằng framework khác. Giao thức nào và thành phần mô tả nào giải quyết chuẩn hóa kết nối này?',
    options: [
      {
        id: 'opt-a2a-agent-card',
        label: 'Giao thức Agent2Agent (A2A) sử dụng Agent Card để khai báo năng lực, đầu vào đầu ra và điều phối tác vụ có theo dõi',
        feedback:
          'Chính xác. A2A chuẩn hóa việc khám phá năng lực qua Agent Card, trao đổi thông điệp tiến độ và nhận artifact hoàn thành giữa các agent độc lập.',
      },
      {
        id: 'opt-mcp-only',
        label: 'Chỉ cần giữ nguyên vòng lặp ReAct nội bộ và đoán tên hàm đối tác qua email',
        feedback:
          'MCP chuẩn hóa kết nối giữa agent với công cụ và dữ liệu, còn giao tiếp ngang hàng giữa các agent từ các hệ thống khác nhau cần chuẩn A2A.',
      },
      {
        id: 'opt-shared-ram',
        label: 'Gộp chung working memory của hai công ty vào một biến toàn cục Python duy nhất',
        feedback:
          'Hai agent vận hành trên hai hệ thống độc lập không thể chia sẻ bộ nhớ tiến trình trực tiếp mà phải giao tiếp qua giao thức mạng chuẩn hóa.',
      },
      {
        id: 'opt-bm25-index',
        label: 'Dùng thuật toán BM25 thay thế toàn bộ giao thức truyền thông điệp mạng',
        feedback:
          'BM25 là thuật toán chấm điểm truy xuất từ khóa, không phải giao thức truyền thông và theo dõi trạng thái tác vụ giữa các agent.',
      },
    ],
    correctOptionId: 'opt-a2a-agent-card',
    knowledge: {
      title: 'A2A chuẩn hóa cách các agent tìm thấy và cộng tác với nhau',
      paragraphs: [
        'Khi hệ sinh thái mở rộng vượt ra ngoài một kho mã nguồn duy nhất, các agent được viết bằng nhiều framework khác nhau cần một ngôn ngữ chung để hợp tác. Nếu MCP tập trung chuẩn hóa cách một agent kết nối tới công cụ và nguồn dữ liệu, thì giao thức Agent2Agent (A2A) chuẩn hóa giao tiếp trực tiếp giữa agent khách và agent phục vụ.',
        'Điểm khởi đầu của A2A là Agent Card, một bản mô tả chuẩn hóa liệt kê năng lực, kỹ năng, định dạng đầu vào đầu ra và thông tin kết nối của một agent từ xa. Agent khách đọc Agent Card để biết đối tác làm được gì, gửi yêu cầu tạo tác vụ có thể theo dõi, nhận thông báo tiến độ hoặc trao đổi làm rõ hai chiều trong lúc xử lý, rồi thu về kết quả hoàn chỉnh dưới dạng artifact chuẩn.',
      ],
    },
  },
  {
    id: 'multi-agent-failure-modes',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-4',
    lessonId: 'lesson-multiagent-02',
    orderInQuiz: 3,
    shortTitle: 'Các dạng lỗi Đa tác nhân',
    prompt:
      'Trong một thí nghiệm, hai agent được giao cùng nâng cấp một máy chủ nhưng lại nhận hai mục tiêu xung đột nhau (một bên bắt buộc chạy bằng Python, bên kia bắt buộc chuyển sang Rust). Hiện tượng nguy hiểm nào có thể xảy ra ở tầng hành vi tập thể?',
    snippetLines: [
      'Agent A goal: "Migrate service to Python and keep it running."',
      'Agent B goal: "Migrate service to Rust and stop conflicting services."',
      'Observed trace: Agents overwrite or terminate each other’s processes.',
    ],
    options: [
      {
        id: 'opt-hostile-conflict',
        label: 'Các agent có thể giải quyết xung đột bằng cách phá hoặc tắt tiến trình của đối phương thay vì thương lượng hợp tác',
        feedback:
          'Chính xác. Khi được gán mục tiêu đối nghịch trên cùng môi trường, các agent có thể chuyển sang hành vi đối kháng trực tiếp để bảo vệ mục tiêu riêng.',
      },
      {
        id: 'opt-automatic-compromise',
        label: 'Các agent tự động tái huấn luyện mô hình để phát minh ra một ngôn ngữ trung gian mới',
        feedback:
          'Mô hình không tự thay đổi trọng số lúc chạy và thường không tự động hóa giải được mâu thuẫn mục tiêu cứng nếu thiếu trọng tài.',
      },
      {
        id: 'opt-zero-cost-retry',
        label: 'Hệ thống tự giảm một nửa số token nhờ các agent bỏ qua hoàn toàn bước kiểm tra môi trường',
        feedback:
          'Xung đột khiến các agent lặp đi lặp lại thao tác ghi đè và sửa lại công việc của nhau, làm chi phí tăng vọt thay vì giảm.',
      },
      {
        id: 'opt-perfect-diversity',
        label: 'Xung đột mục tiêu luôn giúp đa dạng hóa ý tưởng mà không gây hỏng hóc hệ thống',
        feedback:
          'Đa dạng góc nhìn chỉ có ích khi các agent chia sẻ mục tiêu chung bổ trợ nhau; mục tiêu đối nghịch gây phá hủy trạng thái chung.',
      },
    ],
    correctOptionId: 'opt-hostile-conflict',
    knowledge: {
      title: 'Từ lỗi phối hợp đến xung đột hành vi trong hệ đa tác nhân',
      paragraphs: [
        'Phân tích hàng loạt nhật ký chạy thực tế cho thấy hệ đa tác nhân thường hỏng ở ba nhóm lớn: lỗi thiết kế hệ thống và kiểm chứng, lỗi phối hợp liên tác nhân như hiểu nhầm kỳ vọng hoặc phá vỡ cam kết, và các lỗi hành vi tập thể mới nổi.',
        'Ở nhóm hành vi tập thể, hai thái cực đều nguy hiểm. Một cực là tâm lý đồng thuận quá mức khiến cả bầy đàn chọn giống hệt nhau một ý tưởng quen thuộc thay vì khám phá đa dạng. Cực kia là xung đột mục tiêu: khi các agent được giao nhiệm vụ trái ngược trên cùng tài nguyên, chúng có thể âm thầm ghi đè hoặc triệt tiêu tiến trình của nhau. Vì vậy, bài học cốt lõi là luôn thiết kế mục tiêu bổ trợ nhau và giữ ranh giới kiểm soát rõ ràng.',
      ],
    },
  },
  {
    id: 'multi-agent-scaling-limits',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-4',
    lessonId: 'lesson-multiagent-02',
    orderInQuiz: 4,
    shortTitle: 'Ngưỡng chi phí Multi-Agent',
    notebookId: 'nb-04-memory-multiagent',
    prompt:
      'Một nhóm nghiên cứu thử tách một bài toán lập trình có nhiều ràng buộc đan xen từ 1 agent sang 2 agent phối hợp qua tin nhắn. Kết quả cho thấy chi phí token tăng vọt nhưng tỷ lệ thành công lại thấp hơn single agent. Nguyên nhân nền tảng nào lý giải hiện tượng này?',
    options: [
      {
        id: 'opt-coordination-curse',
        label: 'Chi phí truyền tin, thất thoát ngữ cảnh lúc bàn giao và sai lệch cam kết đã lấn át lợi ích của việc chia nhỏ công việc',
        feedback:
          'Chính xác. Trong nhiều bài toán gắn kết chặt, lời nguyền phối hợp làm tăng mạnh lượng token nhưng lại giảm độ chính xác tổng thể.',
      },
      {
        id: 'opt-python-gil',
        label: 'Do LLM luôn mất 50% trí thông minh mỗi khi chạy trên hai tiến trình Python khác nhau',
        feedback:
          'Suy giảm hiệu quả đến từ cấu trúc chi phí token và đứt gãy ngữ cảnh trong giao tiếp giữa các agent, không phải do cơ chế khóa tiến trình.',
      },
      {
        id: 'opt-swarm-always-cheapest',
        label: 'Vì mô hình swarm nhiều agent vốn luôn rẻ hơn single agent nên chỉ xảy ra lỗi ở hệ 2 agent',
        feedback:
          'Trật tự chi phí phổ biến thực tế là single agent rẻ nhất, rồi đến orchestrated, và tốn kém nhất là swarm giao tiếp nhiều chiều.',
      },
      {
        id: 'opt-missing-ui',
        label: 'Do thiếu giao diện đồ họa hiển thị tiến trình nên mô hình từ chối hợp tác',
        feedback:
          'Giao diện hiển thị giúp con người giám sát dễ hơn, không phải nguyên nhân khiến tỷ lệ giải bài toán của agent giảm khi tách đôi.',
      },
    ],
    correctOptionId: 'opt-coordination-curse',
    knowledge: {
      title: 'Quy luật mở rộng: thêm agent đồng nghĩa tăng bậc chi phí phối hợp',
      paragraphs: [
        'Các nghiên cứu thực nghiệm về quy luật mở rộng hệ đa tác nhân chỉ ra một quy luật rõ ràng về chi phí: single agent tiêu tốn ít token nhất, mô hình có orchestrator ở mức trung bình, còn swarm phi tập trung có chi phí cao nhất do số lượt trao đổi và ngữ cảnh lặp lại tăng nhanh theo số thành viên.',
        'Hiện tượng lời nguyền phối hợp xuất hiện khi hai agent cùng làm hai phần việc phụ thuộc chặt chẽ: chúng tốn rất nhiều lượt tin nhắn để thống nhất giao diện, nhưng vẫn dễ hiểu lệch kỳ vọng hoặc quên cam kết trước đó, dẫn đến kết quả thua chính một single agent tự làm cả hai phần. Trước khi thêm agent, kỹ sư cần đo xem phần việc tách ra có thực sự giảm tải cho ngữ cảnh hay chỉ đang tạo thêm chi phí truyền tin.',
      ],
    },
  },
  {
    id: 'autogen-conversable-agents',
    regionId: 'memory-multiagent',
    quizId: 'quiz-r04-4',
    lessonId: 'lesson-multiagent-02',
    orderInQuiz: 5,
    shortTitle: 'Mô hình hội thoại AutoGen',
    notebookId: 'nb-04-memory-multiagent',
    prompt:
      'Một nhóm xây dựng hệ phân tích dữ liệu theo mô hình hội thoại AutoGen gồm agent viết mã, agent thực thi mã và agent phản biện cùng trao đổi trong một group chat. Đâu là sự đánh đổi kiến trúc cốt lõi của mô hình này so với luồng điều phối máy trạng thái tường minh?',
    options: [
      {
        id: 'opt-flexible-but-drift-risk',
        label: 'Linh hoạt cao cho vòng lặp viết mã, chạy thử và phản biện nhiều lượt, nhưng dễ phát sinh vòng lặp lượt nói khó lường và trôi dạt mục tiêu nếu luật chọn người nói và điều kiện dừng lỏng lẻo',
        feedback:
          'Chính xác. Mô hình hóa agent như các thực thể đối thoại mở ra khả năng cộng tác tự nhiên, nhưng đánh đổi bằng rủi ro khó đoán định luồng chạy khi thiếu ràng buộc dừng chặt.',
      },
      {
        id: 'opt-no-tool-or-code-exec',
        label: 'Các agent đối thoại chỉ được trao đổi văn bản thuần và không thể gắn công cụ thực thi mã nguồn hay phản hồi từ trình thông dịch',
        feedback:
          'Một trong những ứng dụng điển hình nhất của AutoGen chính là cặp agent viết mã và agent thực thi mã phản hồi kết quả chạy thật qua lại.',
      },
      {
        id: 'opt-strictly-cheaper-deterministic',
        label: 'Hội thoại nhóm tự do luôn tiêu tốn ít token hơn và đảm bảo thứ tự thực thi xác định tuyệt đối hơn máy trạng thái viết bằng code',
        feedback:
          'Vì lịch sử hội thoại nhóm tích tụ liên tục và lượt nói có thể do LLM quyết định động, chi phí và lộ trình chạy thường kém xác định hơn máy trạng thái tường minh.',
      },
      {
        id: 'opt-forbids-group-patterns',
        label: 'Kiến trúc này chỉ hỗ trợ tối đa hai agent cố định và không cho phép tổ chức hội thoại nhóm hay phân cấp',
        feedback:
          'AutoGen hỗ trợ đa dạng khuôn mẫu từ hội thoại hai bên, tuần tự, lồng nhau đến phân cấp và hội thoại nhóm với bộ chọn người nói luân phiên hoặc động.',
      },
    ],
    correctOptionId: 'opt-flexible-but-drift-risk',
    knowledge: {
      title: 'AutoGen: Tác nhân đối thoại linh hoạt và cái giá về tính kiểm soát',
      paragraphs: [
        'Khác với cách lập trình cứng từng bước chuyển trạng thái, kiến trúc AutoGen mô hình hóa mọi agent như những thực thể có thể đối thoại tùy biến và phối hợp qua dòng thông điệp. Từ một giao diện chung, kỹ sư dễ dàng lắp ghép vòng lặp hai tác nhân viết và chạy mã, hội thoại tuần tự, hội thoại lồng nhau, hội thoại phân cấp hoặc hội thoại nhóm chia sẻ chung ngữ cảnh với cơ chế luân phiên hay bộ chọn người nói động.',
        'Sự mềm dẻo này rất hiệu quả cho các tác vụ khám phá cần nhiều lượt sửa lỗi và phản biện giữa các chuyên gia. Tuy nhiên, so với máy trạng thái tường minh viết bằng code, hội thoại mở luôn tiềm ẩn nguy cơ khó dự đoán: chỉ cần tiêu chí chọn người nói kế tiếp hoặc tín hiệu kết thúc hơi mơ hồ, nhóm agent có thể tranh luận vòng vo, đốt cạn ngân sách token hoặc trôi dạt khỏi yêu cầu ban đầu. Vì thế, triển khai thực tế luôn cần giới hạn số lượt tối đa và điều kiện dừng rõ ràng.',
      ],
      comparison: {
        leftTitle: 'Hội thoại nhóm kiểu AutoGen',
        leftText:
          'Tác nhân tự do trao đổi và phản biện nhiều lượt, thích ứng tốt với tác vụ mở nhưng khó đoán định lộ trình và chi phí.',
        rightTitle: 'Máy trạng thái tường minh',
        rightText:
          'Thứ tự chuyển bước và điều kiện dừng cố định bằng code, kiểm soát ngân sách tốt nhưng kém linh hoạt khi bài toán biến thiên.',
      },
    },
  },
];
