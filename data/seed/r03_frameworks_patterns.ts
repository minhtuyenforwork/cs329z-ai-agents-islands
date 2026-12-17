import type { Lesson, Quiz } from '../../shared/types.js';
import type { IslandWithoutCoords } from './layout.js';

export const LESSONS_R03: Lesson[] = [
  {
    id: 'lesson-frameworks-01',
    regionId: 'frameworks-patterns',
    orderIndex: 5,
    title: 'Ba trụ cột, Framework lập trình và Hạ tầng Điều phối Agent',
    subtitle:
      'Từ ba trụ cột kỹ nghệ hệ thống AI và lý do tự dựng vòng lặp gốc đến DSPy, LangGraph, các agent harness mã nguồn mở, thực thi bền bỉ với Temporal và hệ sinh thái tracing.',
    estimatedMinutes: 16,
    notebookId: 'nb-03-frameworks',
    sections: [
      {
        heading: 'Ba trụ cột kỹ nghệ hệ thống AI và phổ quyền tự chủ',
        paragraphs: [
          'Dựng một bản thử nghiệm agent chạy trơn tru trên vài ví dụ quen thuộc là việc khá nhanh, nhưng kỹ nghệ hóa một hệ thống AI đáng tin cậy trong sản phẩm lại đòi hỏi sự cân bằng chặt chẽ giữa ba trụ cột ngang hàng: Dữ liệu (Data), Hệ thống hoặc Mô hình (System/Model), và Đánh giá kèm Thước đo (Evaluation + Metric). Trụ cột Dữ liệu không chỉ là tập huấn luyện mà còn bao gồm các chuỗi rollout thực tế, mẫu minh họa chuẩn và phản hồi từ con người. Trụ cột Hệ thống trải từ bản thân mô hình ngôn ngữ nền tảng, các workflow phối hợp nhiều bước (compound AI system) cho đến một agent tự chủ có vòng lặp tương tác môi trường. Trụ cột Đánh giá chuyển hóa mục tiêu nghiệp vụ thành các chỉ số định lượng như tỷ lệ hoàn thành (pass rate), độ khớp chính xác (exact match), điểm từ bộ chấm LLM-as-a-Judge cùng chi phí token và độ trễ.',
          'Trên phổ quyền tự chủ (spectrum of control flow), kiến trúc AI dịch chuyển dần qua ba nấc rõ rệt: bắt đầu từ một mô hình đơn lẻ đóng vai trò thành phần nhỏ trong phần mềm lớn, lên đến workflow nơi mã nguồn quyết định toàn bộ logic rẽ nhánh và điều phối, và cuối cùng là agent nơi chính mô hình AI quyết định bước đi kế tiếp dựa trên quan sát thực tế. Kỹ nghệ hóa agent luôn là một chu trình khép kín gồm bốn nhịp lặp liên tục: Xây dựng, Vận hành thử, Đánh giá và Cải tiến. Nếu một đội ngũ chỉ liên tục chỉnh sửa system prompt hay nhồi thêm công cụ vào trụ cột Hệ thống mà thiếu tập kiểm thử đại diện và thước đo riêng cho miền bài toán của mình, mọi điều chỉnh đều là mò mẫm. Trừ khi bạn đang phát triển một coding agent tổng quát, việc chạy theo điểm số trên các bảng xếp hạng công cộng không thay thế được bộ đánh giá chuyên biệt phản ánh đúng dữ liệu, ca biên và kịch bản lỗi thực tế của sản phẩm.',
        ],
        callout:
          'Hãy bắt đầu từ nấc đơn giản nhất trên phổ tự chủ đáp ứng được bài toán; chỉ nâng cấp từ workflow lên agent và thêm độ phức tạp khi có bằng chứng rõ ràng từ bộ đánh giá miền riêng.',
      },
      {
        heading: 'Tại sao phải tự dựng vòng lặp gốc trước khi dùng Framework',
        paragraphs: [
          'Các framework điều phối agent đóng vai trò tương tự như PyTorch trong học sâu: thay vì viết tay từng phép đạo hàm lan truyền ngược, kỹ sư sử dụng lớp trừu tượng gọn gàng để tập trung vào kiến trúc tổng thể. Trong thế giới agent, framework đóng gói sẵn vòng lặp gọi công cụ, định dạng lịch sử hội thoại, quản lý trạng thái và bóc tách đầu ra có cấu trúc, giúp rút ngắn đáng kể thời gian từ ý tưởng đến nguyên mẫu chạy được.',
          'Tuy nhiên, mọi lớp trừu tượng đều có hai mặt. Khi lớp bọc bên ngoài quá dày, nó che khuất hoàn toàn những chi tiết vận hành quyết định thành bại ở tầng dưới: chuỗi prompt thực sự được gửi đi trông như thế nào, chuyện gì xảy ra khi mô hình sinh thiếu dấu ngoặc đóng trong JSON gọi hàm, bộ đếm token tính ra sao trước khi chạm ngưỡng cửa sổ ngữ cảnh, hay lỗi mạng đang bị nuốt âm thầm ở tầng nào. Ngoài ra, xây toàn bộ sản phẩm cốt lõi đè lên một thư viện bên ngoài còn kéo theo gánh nặng phụ thuộc, rủi ro thay đổi giao diện lập trình giữa các phiên bản và khó tùy biến sâu khi bài toán có yêu cầu đặc thù.',
          'Chính vì thế, kỹ sư AI cần tự tay cài đặt một agent harness tối giản từ đầu ít nhất một lần chỉ với một hàm gọi mô hình trả về văn bản thuần. Khi tự viết bộ phân tích cú pháp lệnh gọi công cụ, tự xử lý ngoại lệ trả ngược về cho mô hình sửa sai, tự áp trần số bước và cắt gọn ngữ cảnh, bạn sẽ nắm trọn cơ chế bên dưới mọi thư viện lớn. Từ nền tảng đó, việc đọc trace debug trên framework trở nên sắc bén hơn hẳn, và bạn biết chính xác khi nào nên dùng framework, khi nào một vòng lặp tự viết ngắn gọn lại sạch sẽ và dễ kiểm soát hơn.',
        ],
      },
      {
        heading: 'Lập trình khai báo với DSPy: Signature, Module và Optimizer',
        paragraphs: [
          'Một trong những nguồn gốc gây mong manh lớn nhất của phần mềm AI truyền thống là việc viết cứng các chuỗi prompt dài hàng trăm dòng xen lẫn định dạng JSON, ví dụ mẫu và quy tắc nghiệp vụ. Chỉ cần đổi sang phiên bản mô hình mới hoặc thêm một trường đầu ra, cả chuỗi prompt có thể gãy đồng loạt. DSPy giải quyết tận gốc vấn đề này bằng tư duy lập trình khai báo (declarative programming) chia hệ thống thành ba khối trừu tượng rành mạch.',
          'Khối thứ nhất là Signature, đóng vai trò hợp đồng dữ liệu định nghĩa chính xác phần "làm cái gì" (What): các trường đầu vào, kiểu dữ liệu đầu ra kỳ vọng và mô tả ngắn gọn mục tiêu nhiệm vụ, hoàn toàn tách rời khỏi câu chữ prompt cụ thể. Khối thứ hai là Module, quy định phần "làm như thế nào" (How) bằng cách kết hợp Signature với một chiến lược suy luận có cấu trúc. Thay vì tự viết mẫu suy luận từng bước hay tự quản lý vòng lặp gọi hàm, lập trình viên chỉ cần chọn các module sẵn có như dspy.Predict cho dự đoán trực tiếp, dspy.ChainOfThought để chèn bước lập luận trung gian, dspy.BestOfN để lấy mẫu nhiều lần chọn phương án tốt nhất, hoặc các module agent tích hợp như dspy.ReAct và dspy.RLM.',
          'Điểm tỏa sáng nhất của DSPy nằm ở khối thứ ba là Optimizer, nơi kết nối trực tiếp ba trụ cột Dữ liệu, Hệ thống và Đánh giá thành một quy trình tối ưu hóa có hệ thống. Khi được cung cấp một tập dữ liệu mẫu (Rollouts hoặc tập huấn luyện nhỏ) và một hàm chấm điểm Metric cụ thể, Optimizer tự động biên dịch chương trình: nó tìm kiếm câu chỉ dẫn tối ưu, chọn lọc các ví dụ minh họa hiệu quả nhất, hoặc thậm chí tinh chỉnh trọng số mô hình nhằm cực đại hóa thước đo đánh giá mà không làm thay đổi cấu trúc logic của mã nguồn.',
        ],
      },
      {
        heading: 'Điều phối đồ thị trạng thái với LangGraph và so sánh nền tảng',
        paragraphs: [
          'Nếu DSPy tập trung vào khai báo hợp đồng mô hình và tối ưu hóa tự động, thì LangGraph tiếp cận bài toán từ góc nhìn điều phối luồng điều khiển bằng đồ thị trạng thái có hướng (stateful graph). Tâm điểm của mọi đồ thị LangGraph là đối tượng State dùng chung, hoạt động như một bảng làm việc trung tâm lưu giữ danh sách tin nhắn, kết quả truy xuất, biến đếm số lượt thử hay cờ trạng thái xuyên suốt phiên chạy. Mọi đồ thị đều có hai mốc biên rõ ràng là nút Start và nút End.',
          'Các Node trong đồ thị là những hàm xử lý thuần túy hoặc lời gọi LLM nhận vào State hiện tại và trả về phần cập nhật cho State đó. Luồng di chuyển giữa các Node do Edge đảm nhiệm: cạnh thẳng nối các bước tuần tự cố định, còn Conditional Edge kiểm tra trạng thái vừa cập nhật để rẽ nhánh động. Chỉ với cấu trúc gọn nhẹ gồm hai nút LLM và Tools cùng một Conditional Edge kiểm tra xem phản hồi mới nhất có chứa lời gọi công cụ hay không, LangGraph đã biểu diễn tường minh toàn bộ vòng lặp agent, đồng thời cung cấp sẵn hàm tiện ích như create_agent cho các mẫu phổ biến.',
          'Một năng lực quan trọng khác của LangGraph trong sản phẩm thực tế là cơ chế Checkpointing: hệ thống tự động chụp lại bản lưu trạng thái State sau mỗi bước thực thi trên đồ thị. Nhờ checkpoint, ứng dụng có thể duy trì hội thoại nhiều phiên theo từng mã luồng, tạm dừng ngay trước một công cụ nhạy cảm để chờ con người phê duyệt (human-in-the-loop), hoặc tua ngược thời gian về một nút trước đó để kiểm tra lại nhánh suy luận khác. Bảng dưới đây đối chiếu bốn lựa chọn phổ biến từ vòng lặp thuần đến hạ tầng điều phối bền bỉ để kỹ sư chọn đúng công cụ theo độ phức tạp bài toán.',
        ],
        example: {
          title: 'Đối chiếu cách định nghĩa tác vụ giữa DSPy và LangGraph',
          lines: [
            '# 1) DSPy: tách hợp đồng (Signature) khỏi chiến lược suy luận (Module)',
            'class TriageTicket(dspy.Signature):',
            '    """Phân loại yêu cầu khách hàng và đề xuất hành động."""',
            '    ticket_text: str = dspy.InputField()',
            '    category: Literal["billing", "bug", "faq"] = dspy.OutputField()',
            '    summary: str = dspy.OutputField()',
            '',
            'triage = dspy.ChainOfThought(TriageTicket)  # Có thể biên dịch bằng Optimizer',
            '',
            '# 2) LangGraph: quản lý State chung và rẽ nhánh tường minh bằng Conditional Edge',
            'class AgentState(TypedDict):',
            '    messages: Annotated[list, add_messages]',
            '',
            'def route_after_llm(state: AgentState):',
            '    last_msg = state["messages"][-1]',
            '    return "tools" if last_msg.tool_calls else END',
            '',
            'graph.add_node("llm", call_model)',
            'graph.add_node("tools", execute_tools)',
            'graph.add_conditional_edges("llm", route_after_llm, {"tools": "tools", END: END})',
            'graph.add_edge("tools", "llm")',
          ],
          caption:
            'DSPy trừu tượng hóa sâu ở cấp hợp đồng I/O và tối ưu hóa theo metric, còn LangGraph minh bạch hóa luồng trạng thái và rẽ nhánh từng nút trên đồ thị.',
        },
        table: {
          headers: [
            'Lựa chọn',
            'Đơn vị trừu tượng',
            'Kiểm soát luồng chạy',
            'Trạng thái và phục hồi',
            'Phù hợp nhất khi',
          ],
          rows: [
            [
              'Raw Agent Loop',
              'Vòng while, danh sách tin nhắn, parser tự viết',
              'Toàn quyền kiểm soát từng dòng mã và prompt',
              'Tự cài đặt lưu log, giới hạn bước và retry',
              'Cần học bản chất, bài toán gọn, muốn tối ưu sát phần cứng và tránh phụ thuộc',
            ],
            [
              'DSPy',
              'Signature, Module, Optimizer',
              'Khai báo mô-đun kết hợp mã Python chuẩn',
              'Không chuyên quản lý tiến trình dài hạn; tập trung tối ưu prompt và trọng số',
              'Có tập dữ liệu cùng hàm đánh giá rõ ràng, muốn tối ưu chất lượng lặp lại được',
            ],
            [
              'LangGraph',
              'State dùng chung, Node, Edge, Conditional Edge',
              'Đồ thị có hướng hỗ trợ vòng lặp và rẽ nhánh rõ ràng',
              'Checkpointing lưu snapshot State theo từng bước, hỗ trợ chờ người duyệt',
              'Workflow pha trộn nhiều nhánh, đa tác nhân hoặc cần trạng thái trực quan',
            ],
            [
              'Temporal',
              'Workflow xác định, Activity dễ lỗi, Task Queue, Worker',
              'Điều phối phân tán bền bỉ tách biệt khỏi máy chủ đơn lẻ',
              'Event History và Replay tự động khôi phục đúng điểm dừng sau sập máy',
              'Agent chạy dài nhiều phút hoặc nhiều giờ, gọi API chập chờn cần độ tin cậy cao',
            ],
          ],
        },
      },
      {
        heading: 'Toàn cảnh Agent Harness mã nguồn mở và Harness Tax',
        paragraphs: [
          'Ở tầng ứng dụng hoàn chỉnh, một Agent Harness là toàn bộ bộ khung vận hành bao quanh mô hình ngôn ngữ, nơi hội tụ bốn nhóm quyết định thiết kế lớn: bộ công cụ cung cấp cho mô hình, kiến trúc bộ nhớ, cơ chế quản lý ngữ cảnh và môi trường thực thi. Không tồn tại một thiết kế harness duy nhất tối ưu cho mọi bài toán; mỗi kiến trúc phải cân bằng giữa tỷ lệ hoàn thành tác vụ, chi phí token, độ trễ phản hồi và mức độ kiểm soát của người dùng.',
          'Khảo sát các harness mã nguồn mở tiêu biểu cho thấy biên độ lựa chọn thiết kế rộng đến mức nào. Ở thái cực tối giản tuyệt đối, mini-SWE-agent chỉ dài khoảng một trăm dòng mã, không có bất kỳ công cụ sửa tệp chuyên biệt nào ngoài duy nhất bash, duy trì lịch sử hội thoại tuyến tính hoàn toàn (chỉ nối thêm từng bước vào mảng tin nhắn) và thực thi mỗi lệnh độc lập qua subprocess.run thay vì giữ phiên shell có trạng thái. Ngược lại, OpenHands đi theo hướng hạ tầng đầy đủ: lưu từng bước dưới dạng một tệp sự kiện JSON bất biến trên đĩa rồi dựng lại danh sách tin nhắn cho mô hình ở mỗi lượt, giữ một phiên terminal bền bỉ bằng tmux để trạng thái thư mục làm việc (cd), biến môi trường và môi trường ảo Python không bị mất giữa các lệnh, đồng thời tích hợp bộ phát hiện kẹt tự động ngắt phiên khi agent lặp y hệt cùng một hành động và kết quả bốn lần liên tiếp.',
          'Trong khi đó, Pi đại diện cho triết lý tối giản có chủ đích nhưng cực kỳ dễ mở rộng: chỉ cung cấp đúng bốn công cụ cốt lõi là read, write, edit và bash kèm system prompt dưới 1.000 token, không tích hợp chế độ lập kế hoạch hay công cụ gọi sub-agent, không có lớp hỏi quyền xác nhận mà chạy đúng quyền tiến trình khởi chạy, và lưu lịch sử dưới dạng cây thay vì danh sách phẳng để người dùng quay lui rẽ nhánh từ bất kỳ lượt cũ nào. Ở một phân khúc khác dành cho trợ lý cá nhân chủ động, OpenClaw vận hành như một tiến trình Gateway sống dài hạn quản lý mọi kênh trò chuyện, tự đánh thức mỗi 30 phút theo lịch heartbeat (trả về mã NO_REPLY nếu không có việc cần báo), nạp bản sắc và tri thức từ các tệp Markdown như AGENTS.md, SOUL.md, IDENTITY.md, USER.md cùng MEMORY.md, và chạy tác vụ nền lúc 3 giờ sáng mỗi đêm để chọn lọc ghi chú trong ngày đưa vào bộ nhớ dài hạn.',
          'Điểm mấu chốt rút ra từ các phép đo thực nghiệm trên cùng một mô hình nền tảng là hiện tượng Harness Tax: đặt cùng một mô hình mạnh nhất vào hai harness khác nhau có thể tạo ra chênh lệch điểm số thực tế hàng chục phần trăm. Chất lượng mô tả công cụ, cách định dạng thông báo lỗi, cách cắt gọn đầu ra terminal và kỷ luật quản lý ngữ cảnh tác động mạnh không kém bản thân mô hình lõi. Hướng nghiên cứu mới như Meta-Harness thậm chí xem chính mã nguồn và cấu hình của harness là đối tượng có thể tối ưu hóa có hệ thống giống như tối ưu prompt hay trọng số.',
        ],
        callout:
          'Trước khi kết luận mô hình nền tảng không đủ thông minh cho bài toán của bạn, hãy kiểm tra Harness Tax: rất nhiều lỗi thất bại đến từ vỏ bọc công cụ và ngữ cảnh chứ không phải từ trọng số mô hình.',
      },
      {
        heading: 'Thực thi bền bỉ với Temporal và hệ thống Quan sát Tracing',
        paragraphs: [
          'Khi thời gian hoàn thành nhiệm vụ của agent kéo dài từ vài giây lên hàng chục phút hoặc nhiều giờ, những bài học kinh điển của kỹ nghệ phần mềm phân tán trở nên sống còn. Một vòng lặp Python chạy thuần trong bộ nhớ RAM rất dễ mất trắng toàn bộ tiến độ khi worker bị khởi động lại, gặp lỗi hết hạn mức API, đứt kết nối mạng tạm thời hay máy chủ quá tải. Nền tảng thực thi bền bỉ (durable execution) như Temporal giải quyết bài toán này bằng cách tách rạch ròi hai khái niệm: Activity là những đơn vị tác vụ dễ lỗi như gọi LLM, truy vấn cơ sở dữ liệu hay gọi API ngoài; còn Workflow là phần mã điều phối mang tính xác định chịu trách nhiệm xâu chuỗi các Activity đó.',
          'Trong mô hình thực thi của Temporal, ứng dụng Client gửi yêu cầu lên Temporal Server. Máy chủ này quản lý kho Execution History và State Storage bền bỉ cùng các hàng đợi tác vụ tách biệt (Workflow Queue và Activity Queue) cho các tiến trình Workflow Worker và Activity Worker xử lý. Mỗi khi một Activity gặp lỗi mạng tạm thời, Temporal tự động thử lại theo chính sách cấu hình sẵn và điều phối bộ hẹn giờ ngay trên máy chủ. Quan trọng hơn, nếu worker chạy Workflow bị sập ở phút thứ hai mươi, một worker khác sẽ nhận lại tác vụ, đọc Execution History đã lưu để replay chính xác trạng thái bộ nhớ đến đúng bước trước khi gặp sự cố mà không chạy lặp các Activity đã hoàn tất trước đó.',
          'Song hành với độ bền bỉ ở tầng điều phối là khả năng quan sát (observability) thông qua các công cụ tracing như MLflow, LangSmith hay LangFuse. Hệ thống agent nhiều bước thường thất bại âm thầm: một lỗi truy xuất sai tài liệu ở bước hai vẫn có thể được mô hình viết thành câu trả lời cuối nghe rất trôi chảy ở bước sáu. Chỉ khi ghi lại trace đầy đủ từng lời gọi mô hình, tham số công cụ, kết quả thô, thay đổi trạng thái, lượng token tiêu thụ và ngoại lệ phát sinh, kỹ sư mới nhìn thấu nguyên nhân gốc rễ. Thực hành chuẩn mực là đặt chặt timeout, giới hạn số lần thử lại và ngân sách thực thi, đồng thời chuyển các lỗi có thể phục hồi ngược lại vào ngữ cảnh để agent tự điều chỉnh, kết hợp thói quen đọc trực tiếp các trace lỗi thay vì chỉ nhìn bảng điểm tổng hợp.',
        ],
      },
    ],
    summary:
      'Kỹ nghệ hóa agent đứng trên ba trụ cột Dữ liệu, Hệ thống và Đánh giá; hãy tự dựng vòng lặp gốc để nắm chắc cơ chế trước khi chọn DSPy hay LangGraph, chú trọng giảm Harness Tax, và luôn trang bị thực thi bền bỉ kiểu Temporal cùng hệ thống tracing chi tiết.',
  },
  {
    id: 'lesson-patterns-02',
    regionId: 'frameworks-patterns',
    orderIndex: 6,
    title: 'Mẫu thiết kế Workflow, Suy luận Hành động và Quản lý Ngữ cảnh',
    subtitle:
      'Năm mẫu workflow nền tảng, các kiến trúc ReAct, Reflexion, CodeAct, ReWOO, cơ chế bảo vệ vòng lặp, quản lý ngữ cảnh dài hạn và phân tích thực chiến Pi harness.',
    estimatedMinutes: 16,
    notebookId: 'nb-03-frameworks',
    sections: [
      {
        heading: 'Workflow hay Agent và 5 mẫu Workflow có thể ghép nối',
        paragraphs: [
          'Kỹ sư phần mềm Martin Fowler từng nhận xét rằng mọi mẫu thiết kế đều chỉ mới "chín một nửa" (half-baked): chúng cung cấp khung tư duy đã được kiểm chứng, nhưng bạn luôn phải hoàn thiện và tùy biến lại cho sát môi trường vận hành của mình. Trong thiết kế hệ thống AI, quyết định nền tảng đầu tiên là đặt quyền điều khiển luồng chạy ở đâu. Workflow trao quyền điều phối cho mã nguồn xác định với các nhánh rẽ và vòng lặp lập trình sẵn, nên dễ tái lập, dễ gỡ lỗi và đặc biệt phù hợp với tác vụ có cấu trúc ổn định như phân loại phiếu hỗ trợ, tra cứu chính sách rồi soạn thư phản hồi. Ngược lại, Agent trao quyền chọn bước đi tiếp theo cho LLM dựa trên quan sát mới từ công cụ, phù hợp với bài toán mở đòi hỏi khám phá như tự điều tra và xử lý sự cố kỹ thuật phức tạp. Trong thực tế, những hệ thống mạnh nhất thường kết hợp nhuần nhuyễn cả workflow lẫn agent.',
          'Phần lớn kiến trúc workflow trong sản phẩm đều được ghép nối từ năm mẫu thiết kế cốt lõi. Thứ nhất là Prompt Chaining: chia một bài toán lớn thành chuỗi các bước nhỏ nối tiếp nhau, cho phép chèn các cổng kiểm tra bằng mã nguồn ở giữa để xác thực định dạng hoặc đủ dữ liệu trước khi sang chặng kế tiếp, chấp nhận đánh đổi thêm độ trễ để lấy độ chính xác vượt trội. Thứ hai là Routing: dùng một bước phân loại đầu vào để điều hướng từng nhóm yêu cầu sang prompt chuyên biệt hoặc mô hình có kích thước phù hợp, vừa tránh nhiễu chéo giữa các bộ quy tắc vừa tiết kiệm chi phí bằng cách đẩy ca dễ sang mô hình nhỏ nhanh.',
          'Thứ ba là Parallelization: chạy đồng thời nhiều lời gọi LLM độc lập theo hai hình thái là Sectioning (tách các khía cạnh độc lập như vừa kiểm duyệt an toàn vừa sinh câu trả lời chính) và Voting (mở rộng tính toán lúc suy luận bằng cách chạy cùng đầu vào nhiều lần rồi tổng hợp biểu quyết để tăng độ tin cậy). Thứ tư là Orchestrator-Workers: khi không thể đoán trước số lượng hay bản chất các tác vụ con lúc viết code, một LLM điều phối sẽ phân rã bài toán động lúc chạy, giao việc cho các Worker LLM rồi tổng hợp kết quả. Thứ năm là Evaluator-Optimizer: tạo vòng lặp sinh và phản biện giữa hai vai trò, nhưng mẫu này chỉ thực sự hội tụ khi thỏa mãn đủ hai điều kiện cốt lõi là tiêu chí đánh giá đủ rõ để diễn đạt thành góp ý cụ thể và mô hình sinh có khả năng cải thiện thực chất khi nhận góp ý đó.',
          'Các hệ thống thực tế hiếm khi đứng đơn lẻ ở một mẫu mà ghép nhiều khối vào chung một đường ống. Chẳng hạn, hệ thống nghiên cứu tự động STORM kết hợp đồng thời Prompt Chaining để đi qua các giai đoạn lập dàn ý và viết bài, Parallelization cùng Orchestrator-Workers để sinh nhiều góc nhìn phỏng vấn chuyên gia và tìm kiếm thông tin song song, và vòng lặp tiệm cận Evaluator-Optimizer để tinh chỉnh chất lượng bản thảo. Hướng nghiên cứu như Archon còn đẩy tư duy lắp ghép này xa hơn bằng cách tìm kiếm tự động kiến trúc ghép nối các kỹ thuật lúc suy luận nhằm tối ưu hiệu năng cho từng tập bài toán.',
        ],
        table: {
          headers: [
            'Mẫu Workflow',
            'Cơ chế điều phối',
            'Đánh đổi chính',
            'Khi nên áp dụng',
            'Ví dụ thực tế',
          ],
          rows: [
            [
              'Prompt Chaining',
              'Chuỗi bước tuần tự có thể chèn cổng kiểm tra code giữa các chặng',
              'Tăng độ trễ tổng để đổi lấy độ chính xác và khả năng khoanh vùng lỗi',
              'Tác vụ phức tạp tách rõ được thành các công đoạn nối tiếp',
              'Trích xuất số liệu, kiểm tra đủ trường rồi mới soạn báo cáo và dịch',
            ],
            [
              'Routing',
              'Phân loại đầu vào rồi chuyển sang nhánh prompt hoặc mô hình riêng',
              'Phụ thuộc độ chính xác bộ phân loại ở cổng đầu vào',
              'Đầu vào gồm nhiều nhóm tách biệt về nghiệp vụ hoặc độ khó',
              'Hỏi đáp chính sách dùng mô hình nhỏ, lỗi kỹ thuật chuyển mô hình mạnh',
            ],
            [
              'Parallelization',
              'Chạy đồng thời nhiều nhánh độc lập (Sectioning hoặc Voting)',
              'Tăng thông lượng và chi phí tính toán song song nhưng giảm độ trễ nối tiếp',
              'Cần xử lý nhiều khía cạnh độc lập hoặc lấy đa số cho ca nhạy cảm',
              'Kiểm duyệt an toàn song song trả lời; chạy 5 lần chọn phương án đồng thuận',
            ],
            [
              'Orchestrator-Workers',
              'LLM điều phối tự chia việc động lúc chạy rồi tổng hợp từ các Worker',
              'Khó dự đoán chi phí và số lượt hơn Parallelization cố định',
              'Số lượng và phạm vi tác vụ con thay đổi linh hoạt theo từng yêu cầu',
              'Sửa lỗi lan trên nhiều tệp mã nguồn chưa biết trước danh sách tệp',
            ],
            [
              'Evaluator-Optimizer',
              'Vòng lặp một LLM sinh nháp và một LLM đánh giá góp ý chỉnh sửa',
              'Tốn thêm nhiều lượt gọi; vô ích nếu phản hồi mơ hồ hoặc không cải thiện được',
              'Có tiêu chí chấm rõ ràng và bản nháp cải thiện rõ rệt qua từng vòng sửa',
              'Dịch thuật văn phong khó, sinh mã kèm rà soát tiêu chuẩn chất lượng',
            ],
          ],
        },
      },
      {
        heading: 'Các mẫu Suy luận và Hành động: ReAct, Reflexion, CodeAct và ReWOO',
        paragraphs: [
          'Khi trao quyền điều khiển cho agent, thiết kế bộ công cụ mới chỉ là một nửa công việc; nửa còn lại nằm ở cách cấu trúc chuỗi suy luận và tương tác môi trường của mô hình. Mẫu kinh điển nhất là ReAct (Reason + Act): thay vì gọi công cụ câm lặng hoặc trả lời đoán mò trong một lượt, mô hình xen kẽ bước suy nghĩ bằng ngôn ngữ tự nhiên trước mỗi hành động, rồi tiếp nhận quan sát thật từ môi trường để cập nhật giả thuyết cho bước sau. Một chi tiết lịch sử đáng lưu ý là ở giai đoạn đầu, ReAct cần tinh chỉnh (fine-tuning) để đạt hiệu năng cao nhất; ngày nay, việc hậu huấn luyện (post-training) để mô hình tự nhiên xen kẽ suy luận trước khi gọi công cụ đã trở thành tiêu chuẩn chung của hầu hết các mô hình nền tảng.',
          'Mở rộng tư duy học từ sai lầm trong lúc chạy, Reflexion đề xuất cơ chế học tăng cường bằng ngôn ngữ (verbal reinforcement learning): sau khi một lần thử thất bại, mô hình chuyển hóa tín hiệu đánh giá thành đoạn tự phản tỉnh ngắn gọn lưu vào bộ nhớ ngữ cảnh cho lượt thử tiếp theo, cải thiện tỷ lệ đúng qua nhiều vòng mà không cần cập nhật trọng số. Tuy nhiên, thực nghiệm chỉ ra một cạm bẫy quan trọng của tự phản tỉnh: nếu chỉ yêu cầu một LLM tự chấm bài mình mà không có tín hiệu bên ngoài, hiệu năng thực tế thường sụt giảm vì mô hình dễ tự nghi ngờ và sửa đáp án đúng thành sai. Reflexion vượt qua giới hạn này nhờ neo phản tỉnh vào phản hồi khách quan từ môi trường ngoài như kết quả chạy bộ kiểm thử, còn kiến trúc CRITIC tiến thêm một bước khi trang bị trực tiếp công cụ bên ngoài cho chính bộ kiểm chứng (agentic verifier). Với các mô hình suy luận (reasoning models) hiện đại, năng lực tự kiểm tra và sửa hướng này phần lớn đã được nội tại hóa ngay trong chuỗi suy nghĩ nội bộ.',
          'Ở góc độ định dạng hành động, gọi từng hàm JSON rời rạc thường tỏ ra cồng kềnh với các tác vụ xử lý dữ liệu nhiều bước. CodeAct đề xuất lấy chính mã lập trình thực thi như Python làm ngôn ngữ hành động thống nhất. Thay vì gọi hàng chục lượt JSON lẻ tẻ để tra giá sản phẩm tại Mỹ, Nhật, Đức và Ấn Độ rồi tự quy đổi tỷ giá bằng chữ, agent chỉ cần viết một đoạn script Python chứa vòng lặp, biến tạm và phép so sánh để hoàn tất toàn bộ trong một lượt duy nhất với độ chính xác cao hơn và số vòng ít hơn hẳn, đổi lại hệ thống bắt buộc phải cô lập thực thi trong sandbox chặt chẽ.',
          'Cuối cùng, nhóm mẫu lập kế hoạch trước khi thực thi giải quyết nhược điểm tốn token lặp lại của vòng lặp ReAct tuần tự. ReWOO (Reasoning WithOut Observation) tách riêng ba vai trò: Planner lập sẵn toàn bộ chuỗi lệnh gọi công cụ kèm biến giữ chỗ mà không dừng chờ từng quan sát nhỏ, Worker chạy các công cụ để điền dữ liệu thật, và Solver tổng hợp đáp án cuối cùng với chi phí token thấp hơn đáng kể. LLMCompiler mở rộng ý tưởng đó thành bộ biên dịch đồ thị phụ thuộc cho phép thực thi song song các nhánh độc lập và lập lại kế hoạch động khi môi trường biến đổi; trong hệ thống hiện đại, tinh thần này thể hiện phổ biến nhất qua cơ chế gọi song song nhiều công cụ (parallel tool calls) kết hợp lập kế hoạch và điều phối sub-agent.',
        ],
        callout:
          'Đừng bao giờ tin vào tự phản tỉnh suông không có bằng chứng ngoài; mọi vòng lặp tự sửa lỗi đáng tin cậy đều cần tín hiệu xác thực từ trình biên dịch, unit test, công cụ tra cứu hoặc bộ kiểm chứng độc lập.',
      },
      {
        heading: 'Chốt chặn vòng lặp và phòng ngừa lỗi ở tầng Harness',
        paragraphs: [
          'Một trong những nguyên nhân lớn nhất tạo nên Harness Tax trong môi trường vận hành thật nằm ở những tình huống biên của vòng lặp thực thi. Sai lầm kinh điển nhất khi tự viết agent loop là quy ước ngây thơ rằng "bất kỳ phản hồi nào không chứa tool call đều là câu trả lời cuối cùng". Trên thực tế, ngay cả những mô hình mạnh vẫn thường xuyên sinh ra câu thông báo ý định kiểu "Tôi sẽ kiểm tra tệp cấu hình ngay bây giờ" nhưng lại quên xuất ra khối gọi công cụ hợp lệ. Nếu harness thoát vòng lặp ngay lúc đó, người dùng sẽ nhận lại một lời hứa bỏ lửng thay vì kết quả công việc.',
          'Ngược lại, nếu harness nhắc mô hình tiếp tục một cách vô điều kiện mà thiếu cơ chế hãm phanh, agent có thể rơi vào vòng lặp vô hạn đốt sạch hạn mức token khi gặp lỗi không thể tự gỡ. Thiết kế phòng thủ chặt chẽ đòi hỏi phối hợp nhiều lớp chốt chặn đồng thời: phân biệt câu trả lời hoàn tất với lời hứa thiếu hành động để gửi nhắc nhở có giới hạn, trang bị bộ phát hiện kẹt lặp (chẳng hạn dừng ngay khi cùng một hành động và kết quả lặp lại bốn lần liên tiếp như cách OpenHands làm), áp trần số bước tối đa, giới hạn ngân sách token và đặt timeout riêng cho từng lần gọi công cụ.',
          'Cách xử lý ngoại lệ cũng quyết định trực tiếp khả năng tự phục hồi của agent. Khi tham số JSON bị cắt ngang, tên công cụ không tồn tại hoặc lệnh shell trả về mã lỗi khác không, harness tuyệt đối không được sập tiến trình hay nuốt lỗi trả về chuỗi rỗng. Thay vào đó, hãy đóng gói thông báo lỗi gọn gàng, chỉ rõ nguyên nhân và gợi ý cú pháp hợp lệ rồi đưa ngược lại thành một quan sát trong ngữ cảnh để mô hình tự sửa sai ở lượt gọi kế tiếp.',
        ],
      },
      {
        heading: 'Kỹ nghệ Ngữ cảnh và 5 mẫu Quản lý Ngữ cảnh dài hạn',
        paragraphs: [
          'Cửa sổ ngữ cảnh lớn không miễn nhiễm với suy giảm chất lượng: hiện tượng "kim trong đống cỏ" (needle-in-a-haystack) và phình ngữ cảnh (context bloat) khiến mô hình mất tập trung khi lịch sử chứa đầy nhật ký thừa thãi. Toàn bộ kỹ nghệ quản lý ngữ cảnh (context engineering) xoay quanh hai nguyên tắc dẫn đường song song: Tập trung ngữ cảnh (chỉ đưa đúng thông tin phục vụ bước hiện tại, không nhồi toàn bộ quá khứ thô vào cửa sổ làm việc) và Bảo toàn tính liên tục (giữ nguyên mục tiêu gốc, các ràng buộc người dùng, tiến độ đã đạt được và đặc biệt là duy trì tiền tố ổn định để tái sử dụng KV Cache).',
          'Để hiện thực hóa hai nguyên tắc này trên những phiên làm việc kéo dài hàng chục bước, các harness hiện đại phối hợp năm mẫu quản lý ngữ cảnh hoàn toàn tương thích với nhau. Thứ nhất là Nhật ký sự kiện bất biến (Persistent Append-Only Event Log), nơi mọi sự kiện từ tin nhắn người dùng, lệnh gọi công cụ đến kết quả thô đều được ghi nối tiếp nguyên vẹn trên đĩa như nguồn chân lý duy nhất; trước mỗi lượt gọi LLM, hệ thống mới chiếu từ nhật ký này ra danh sách tin nhắn vừa vặn ngân sách, vừa bảo toàn dữ liệu cho kiểm toán và gắn hook giám sát ngoài, vừa tự do biến đổi khung nhìn gửi cho mô hình.',
          'Thứ hai là Cắt gọn đầu ra và Đẩy ra bộ nhớ ngoài (Terminal Output Truncation và Memory Offloading theo cảm hứng MemGPT): với những kết quả dòng lệnh dài hàng trăm nghìn ký tự, harness chỉ hiển thị phần đầu và phần cuối kèm số ký tự bị lược bỏ, đồng thời lưu toàn văn ra tệp tạm hoặc bộ nhớ ngoài cùng đường dẫn để agent chủ động đọc lại khi cần. Thứ ba là Che mờ quan sát cũ (Observation Masking): thay thế nội dung kết quả công cụ cồng kềnh từ các lượt quá khứ bằng một ghi chú giữ chỗ ngắn gọn hoàn toàn bằng mã nguồn xác định với chi phí LLM bằng không, giữ nguyên mạch suy luận và danh sách hành động. Kỹ thuật này đặc biệt hiệu quả với coding agent nơi đầu ra đọc tệp và chạy test chiếm phần lớn dung lượng ngữ cảnh.',
          'Thứ tư là Nén ngữ cảnh (Compaction): khi lịch sử vẫn tiệm cận ngưỡng ngân sách, một mô hình phụ hoặc tác vụ compaction mang tính agentic sẽ tóm tắt các cụm suy luận, hành động và quan sát cũ thành bản cô đọng, nhưng phải tuân thủ nghiêm ngặt quy tắc giữ nguyên system prompt, toàn bộ ràng buộc ban đầu của người dùng và các lượt trao đổi gần nhất cùng kết quả công cụ vừa chạy. Thứ năm là Cô lập ngữ cảnh kết hợp Tiết lộ dần (Context Isolation và Progressive Disclosure): giao những nhánh tra cứu ồn ào cho subagent chạy trong ngữ cảnh riêng chỉ trả về kết luận gọn sạch cho luồng chính, đồng thời không nhồi hết mọi tài liệu kỹ năng vào prompt khởi tạo mà chỉ nạp tệp hướng dẫn chi tiết (skill files) vào thời điểm tác vụ thực sự cần.',
        ],
        example: {
          title: 'Dấu vết xử lý ngữ cảnh phối hợp trong phiên sửa lỗi 18 bước',
          lines: [
            '# 1) Append-only Event Log lưu nguyên vẹn trên đĩa (không bao giờ xóa):',
            'ev_01: UserMsg("Sửa lỗi timeout ở payment.py; KHÔNG đổi chữ ký API công khai.")',
            'ev_02..ev_12: [read_file, grep, pytest] (tổng 68.000 token quan sát thô)',
            'ev_15: ToolResult("pytest -vv") trả về 420.000 ký tự stdout',
            '',
            '# 2) Chiếu sang khung nhìn LLM ở bước 18 với ngân sách 16.000 token:',
            '[System Prompt + 4 định nghĩa công cụ giữ cố định đầu chuỗi để giữ KV Cache]',
            '[Compaction tóm tắt ev_02..ev_08]: "Đã xác nhận lỗi nằm ở retry backoff; ràng buộc: giữ nguyên API công khai."',
            '[Observation Masking cho ev_09..ev_12]: giữ nguyên Thought + ToolCall, thay stdout cũ bằng "[đã ẩn 14.200 ký tự]"',
            '[Truncation + Offload cho ev_15]: giữ 80 dòng đầu + 80 dòng cuối + "Bản đầy đủ lưu tại /tmp/pytest_ev15.log"',
            '[ev_16..ev_17]: giữ nguyên văn hai lượt gần nhất để agent viết bản vá cuối cùng',
          ],
          caption:
            'Năm chiến lược không loại trừ nhau: event log bảo toàn chân lý gốc, cắt gọn chặn tràn tức thời, masking dọn rác với chi phí bằng không và compaction nén quá khứ mà không đánh mất ràng buộc.',
        },
      },
      {
        heading: 'Case Study thực chiến: Kiến trúc tối giản của Pi Harness',
        paragraphs: [
          'Để thấy rõ cách các mẫu thiết kế suy luận, công cụ và quản lý ngữ cảnh kết tinh thành một sản phẩm thực tế, hãy phân tích trường hợp Pi, một coding agent harness nổi tiếng với triết lý thiết kế cực đoan nhưng mạch lạc: "Pi là một agent harness tối giản; hãy tùy biến Pi cho phù hợp với quy trình của bạn thay vì ép quy trình theo công cụ". Thay vì nhồi nhét mọi tính năng thời thượng vào phần lõi, Pi giữ nhân hệ thống nhỏ gọn hết mức và khuyến khích cộng đồng xây dựng các tiện ích mở rộng (extensions) phía trên để bổ sung tính năng theo đúng nhu cầu riêng.',
          'Danh sách những gì Pi chủ đích lược bỏ phản ánh rất rõ lập trường kỹ thuật này: phần lõi của Pi không có sub-agent, không có cơ chế hỏi xác nhận quyền, không có chế độ lập kế hoạch (plan mode), không có danh sách việc cần làm nội bộ (agent to-do list) và không có tiến trình bash chạy nền. Về bộ công cụ, Pi chỉ bật mặc định đúng bốn công cụ là read, write, edit và bash, đi kèm một system prompt gọn nhẹ dưới 1.000 token. Lập luận phía sau cực kỳ thực dụng: hầu hết các công cụ lập trình chuyên biệt khác như tìm kiếm mã nguồn, kiểm tra git hay chạy bộ test thực chất đều là tập con của bash, nên giữ đúng bốn công cụ cốt lõi giúp triệt tiêu tình trạng phình ngữ cảnh do mô tả quá nhiều công cụ thừa.',
          'Về cơ chế suy luận và cấu trúc phiên làm việc, Pi vận hành theo vòng lặp kiểu ReAct kinh điển, trong đó mô hình suy luận trước khi phát sinh các lời gọi công cụ dạng JSON. Điểm sáng kiến trúc rất đáng chú ý của Pi là lịch sử hội thoại được tổ chức thành một cấu trúc cây (tree) chứ không phải danh sách tuyến tính một chiều: bất cứ lúc nào đi vào ngõ cụt, lập trình viên có thể quay lui về một nút tin nhắn trước đó và rẽ sang một nhánh trò chuyện mới mà vẫn giữ nguyên vẹn nhánh thử nghiệm cũ. Để giữ phiên làm việc dài luôn sắc bén, Pi kết hợp đúng ba cơ chế quản lý ngữ cảnh: chuyển đổi từ nhật ký sự kiện sang đầu vào cho LLM (Event Log to LLM Input Conversion), tiết lộ dần năng lực thông qua các tệp kỹ năng (Progressive Disclosure through Skill Files), và nén ngữ cảnh (Compaction) khi tiến gần giới hạn token.',
          'Tuy nhiên, sự tối giản tuyệt đối của Pi đi kèm một đánh đổi rõ rệt về an toàn thực thi mà kỹ sư bắt buộc phải nhận thức rõ. Pi chạy trực tiếp với toàn bộ quyền hệ điều hành của tiến trình đã khởi chạy nó và không có bất kỳ hộp thoại bật lên nào yêu cầu người dùng phê duyệt hành động; nói cách khác, Pi luôn vận hành ở chế độ tự động hoàn toàn không có lớp bảo vệ nội tại. Khi triển khai một harness tối giản như Pi trên dữ liệu hoặc kho mã nguồn không hoàn toàn đáng tin cậy, trách nhiệm cô lập an toàn phải được chuyển hẳn ra lớp ngoài như container, máy ảo hoặc tài khoản hệ điều hành bị giới hạn quyền chặt chẽ.',
        ],
        callout:
          'Bài học lớn nhất từ Pi là tối giản không có nghĩa là sơ sài: thu gọn lõi xuống bốn công cụ, lịch sử dạng cây và ba kỹ thuật quản lý ngữ cảnh giúp giảm mạnh Harness Tax, nhưng đòi hỏi kỷ luật cô lập môi trường thực thi ở tầng hệ điều hành.',
      },
    ],
    summary:
      'Hãy ưu tiên năm mẫu workflow cơ bản khi luồng chạy rõ ràng, kết hợp linh hoạt ReAct, Reflexion, CodeAct hay ReWOO khi cần tự chủ, bảo vệ vòng lặp bằng chốt chặn chặt chẽ, và phối hợp event log, cắt gọn, observation masking, compaction cùng triết lý tối giản kiểu Pi để giữ ngữ cảnh luôn sạch.',
  },
];

export const QUIZZES_R03: Quiz[] = [
  {
    id: 'quiz-r03-1',
    regionId: 'frameworks-patterns',
    title: 'Ba trụ cột và Framework',
    description:
      'Nắm vững ba trụ cột hệ thống AI, lý do tự dựng harness, DSPy, LangGraph, Temporal và tracing.',
    orderIndex: 1,
  },
  {
    id: 'quiz-r03-2',
    regionId: 'frameworks-patterns',
    title: '5 Mẫu Workflow nền tảng',
    description:
      'Chọn đúng mẫu Prompt Chaining, Routing, Parallelization, Orchestrator-Workers và Evaluator-Optimizer.',
    orderIndex: 2,
  },
  {
    id: 'quiz-r03-3',
    regionId: 'frameworks-patterns',
    title: 'Mẫu Suy luận và Hành động',
    description:
      'Phân biệt ReAct, Reflexion, CodeAct, ReWOO, xử lý câu trả lời thiếu tool call và tác động của harness.',
    orderIndex: 3,
  },
  {
    id: 'quiz-r03-4',
    regionId: 'frameworks-patterns',
    title: 'Quản lý Ngữ cảnh và Harness',
    description:
      'Vận hành event log bất biến, cắt gọn terminal, observation masking, compaction và cô lập ngữ cảnh.',
    orderIndex: 4,
  },
];

export const ISLANDS_R03: IslandWithoutCoords[] = [
  // =========================================================================
  // QUIZ 1: Ba trụ cột và Framework (6 islands)
  // =========================================================================
  {
    id: 'three-pillars-data-sys-eval',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-1',
    lessonId: 'lesson-frameworks-01',
    orderInQuiz: 1,
    shortTitle: 'Ba trụ cột hệ thống AI',
    prompt:
      'Một nhóm kỹ sư liên tục chỉnh sửa system prompt và bổ sung thêm năm công cụ mới cho agent chăm sóc khách hàng, nhưng vẫn giữ nguyên vài ví dụ thử tay rời rạc và không thu thập rollout lỗi thực tế. Theo khung kỹ nghệ hệ thống AI, nhóm này đang bỏ khuyết trụ cột nào?',
    options: [
      {
        id: 'opt-only-model-weights',
        label: 'Chỉ thiếu bước tự huấn luyện lại toàn bộ trọng số mô hình ngôn ngữ từ đầu',
        feedback:
          'Phần lớn hệ thống agent dùng mô hình nền tảng sẵn có chứ không tự huấn luyện lại từ đầu; vấn đề ở đây nằm ở thiếu quy trình đo lường và dữ liệu phản hồi.',
      },
      {
        id: 'opt-data-and-eval',
        label: 'Thiếu cả trụ cột dữ liệu và trụ cột đánh giá đo lường để kiểm chứng thay đổi hệ thống',
        feedback:
          'Chính xác. Kỹ nghệ hệ thống AI cần đủ ba trụ cột Data, System và Evaluation; thiếu dữ liệu đại diện và bộ chấm điểm thì mọi chỉnh sửa đều chỉ là phỏng đoán.',
      },
      {
        id: 'opt-more-frameworks',
        label: 'Thiếu việc chuyển sang một framework đa tác nhân phức tạp hơn',
        feedback:
          'Thay đổi framework chỉ tác động lên lớp hệ thống chứ không giải quyết khoảng trống về bộ dữ liệu kiểm thử và thước đo đánh giá.',
      },
      {
        id: 'opt-ui-dashboard',
        label: 'Chỉ thiếu giao diện trò chuyện nhiều màu sắc cho người dùng cuối',
        feedback:
          'Giao diện người dùng không giúp đội kỹ thuật định lượng xem prompt và công cụ mới có làm tăng độ chính xác hay chi phí hay không.',
      },
    ],
    correctOptionId: 'opt-data-and-eval',
    knowledge: {
      title: 'Kỹ nghệ hóa Agent đứng trên ba chân: Dữ liệu, Hệ thống và Đánh giá',
      paragraphs: [
        'Khác với viết một bản demo chạy đẹp trên vài câu hỏi mẫu, kỹ nghệ hóa hệ thống agent đòi hỏi cân bằng ba trụ cột ngang hàng: dữ liệu, hệ thống mô hình và đánh giá đo lường.',
        'Trụ cột hệ thống gồm mô hình nền tảng, workflow điều phối và lớp harness. Trụ cột dữ liệu chứa tập kiểm thử, chuỗi rollout thực tế và phản hồi người dùng. Trụ cột đánh giá định nghĩa các thước đo như tỷ lệ hoàn thành, độ chính xác, chi phí và độ trễ.',
        'Nếu chỉ sửa prompt hay thêm công cụ mà thiếu dữ liệu đại diện và thước đo khách quan, bạn không thể biết thay đổi mới đang sửa lỗi thật hay làm hỏng những trường hợp từng chạy đúng.',
      ],
    },
  },
  {
    id: 'build-from-scratch-first',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-1',
    lessonId: 'lesson-frameworks-01',
    orderInQuiz: 2,
    shortTitle: 'Tự dựng harness từ đầu',
    prompt:
      'Tại sao trước khi sử dụng các framework điều phối lớn trong sản phẩm, kỹ sư AI nên tự cài đặt một agent harness từ đầu chỉ với hàm gọi mô hình trả về chuỗi văn bản thuần?',
    options: [
      {
        id: 'opt-faster-inference',
        label: 'Vì tự viết bằng Python thuần sẽ làm phần cứng GPU tính toán token nhanh hơn gấp đôi',
        feedback:
          'Tốc độ sinh token phụ thuộc vào hạ tầng suy luận mô hình chứ không tăng lên chỉ vì bỏ qua thư viện điều phối.',
      },
      {
        id: 'opt-understand-mechanics',
        label: 'Để nắm rõ cơ chế lớp dưới như định dạng gọi công cụ, phân tích lỗi cắt ngang, vòng lặp và quản lý ngân sách ngữ cảnh',
        feedback:
          'Chính xác. Hiểu rõ cách mọi mảnh ghép vận hành bên dưới giúp bạn debug trace hiệu quả và biết framework thực sự đang làm gì thay mình.',
      },
      {
        id: 'opt-avoid-all-libraries',
        label: 'Vì mọi thư viện mã nguồn mở đều bị cấm hoàn toàn trong môi trường doanh nghiệp',
        feedback:
          'Các nhóm kỹ thuật vẫn dùng framework khi phù hợp, miễn là họ hiểu bản chất bên dưới để kiểm soát rủi ro và lỗi phát sinh.',
      },
      {
        id: 'opt-skip-evals',
        label: 'Để không cần phải viết bài kiểm thử cho hệ thống nữa',
        feedback:
          'Ngược lại, tự dựng harness đi liền với việc viết các bài kiểm thử xác định và kiểm thử thực tế cho từng thành phần như parser hay compaction.',
      },
    ],
    correctOptionId: 'opt-understand-mechanics',
    notebookId: 'nb-03-frameworks',
    knowledge: {
      title: 'Đừng để lớp trừu tượng che mờ cơ chế vận hành cốt lõi',
      paragraphs: [
        'Framework mang lại sự tiện lợi như dùng thư viện học sâu thay vì tự viết lan truyền ngược bằng tay. Tuy nhiên, khi agent gặp vòng lặp vô hạn, tràn ngữ cảnh hay lỗi phân tích cú pháp, lớp trừu tượng dày đặc dễ che khuất nguyên nhân gốc.',
        'Khi tự dựng harness từ giao diện tối giản chỉ nhận danh sách tin nhắn và trả về chuỗi văn bản, bạn trực tiếp giải quyết mọi bài toán thật: nhúng mô tả công cụ vào prompt, xử lý chuỗi gọi hàm bị cắt cụt, giới hạn số lượt và giữ ngân sách token.',
        'Trải nghiệm đó giúp bạn nhìn thấu bên dưới mọi framework, biết lúc nào nên dùng thư viện và lúc nào một vòng lặp gọn nhẹ tự viết lại an toàn và dễ bảo trì hơn.',
      ],
    },
  },
  {
    id: 'dspy-signatures-modules',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-1',
    lessonId: 'lesson-frameworks-01',
    orderInQuiz: 3,
    shortTitle: 'DSPy Signature và Module',
    prompt:
      'Quan sát đoạn mã minh họa phong cách DSPy dưới đây. Thành phần nào chịu trách nhiệm quy định hợp đồng đầu vào và đầu ra thay vì ép cứng một chuỗi prompt dài dòng?',
    snippetLines: [
      'class ClassifyTicket(dspy.Signature):',
      '    """Phân loại mức độ ưu tiên của yêu cầu hỗ trợ."""',
      '    email_text: str = dspy.InputField()',
      '    priority: Literal["urgent", "normal", "ignore"] = dspy.OutputField()',
      '',
      'classifier = dspy.ChainOfThought(ClassifyTicket)',
    ],
    options: [
      {
        id: 'opt-dspy-optimizer',
        label: 'dspy.Optimizer chịu trách nhiệm định nghĩa kiểu dữ liệu đầu vào đầu ra',
        feedback:
          'Optimizer dùng dữ liệu và thước đo để tự cải thiện prompt hoặc trọng số, không phải nơi khai báo hợp đồng trường dữ liệu.',
      },
      {
        id: 'opt-dspy-signature',
        label: 'dspy.Signature định nghĩa hợp đồng đầu vào và đầu ra, còn dspy.ChainOfThought là Module thực thi chiến lược suy luận',
        feedback:
          'Chính xác. DSPy tách bạch phần khai báo mục tiêu (Signature) khỏi cách thực thi (Module) và cơ chế tối ưu (Optimizer).',
      },
      {
        id: 'opt-dspy-worker',
        label: 'dspy.ChainOfThought là hàng đợi lưu lịch sử bền bỉ trên máy chủ',
        feedback:
          'ChainOfThought là một Module gắn bước suy luận từng chặng vào Signature, không phải cơ sở dữ liệu hay hàng đợi.',
      },
      {
        id: 'opt-dspy-edge',
        label: 'OutputField là cạnh điều kiện để nối hai nút trong đồ thị trạng thái',
        feedback:
          'Cạnh điều kiện trên đồ thị trạng thái là khái niệm của LangGraph, không phải vai trò của OutputField trong DSPy.',
      },
    ],
    correctOptionId: 'opt-dspy-signature',
    knowledge: {
      title: 'DSPy tách bạch cái cần làm, cách thực hiện và cách tối ưu',
      paragraphs: [
        'Thay vì coi prompt là một khối văn bản mong manh phải sửa thủ công từng chữ mỗi khi đổi mô hình, DSPy mô hình hóa lời gọi LLM như các khối chương trình có cấu trúc rõ ràng.',
        'Khối đầu tiên là Signature, nơi khai báo chặt chẽ tên, kiểu và ý nghĩa của các trường đầu vào và đầu ra cần mô hình đáp ứng. Khối thứ hai là Module như Predict, ChainOfThought, BestOfN hay ReAct, chịu trách nhiệm triển khai chiến lược suy luận để hoàn thành Signature đó.',
        'Nhờ sự tách bạch này, khối thứ ba là Optimizer có thể lấy tập dữ liệu mẫu và hàm chấm điểm để tự động tìm hướng dẫn hoặc ví dụ minh họa tối ưu cho toàn bộ chương trình mà không làm gãy cấu trúc logic.',
      ],
    },
  },
  {
    id: 'langgraph-state-edges',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-1',
    lessonId: 'lesson-frameworks-01',
    orderInQuiz: 4,
    shortTitle: 'LangGraph State và Edge',
    prompt:
      'Trong một đồ thị LangGraph mô phỏng vòng lặp agent, mô hình vừa sinh ra câu trả lời mới. Cơ chế nào quyết định bước tiếp theo sẽ đi tới nút thực thi công cụ hay đi tới nút kết thúc?',
    snippetLines: [
      'graph.add_node("llm", call_model)',
      'graph.add_node("tools", run_tools)',
      'graph.add_conditional_edges("llm", has_tool_calls, {True: "tools", False: END})',
      'graph.add_edge("tools", "llm")',
    ],
    options: [
      {
        id: 'opt-conditional-edge',
        label: 'Conditional edge kiểm tra trạng thái hiện tại để rẽ nhánh luồng điều khiển sang nút Tools hoặc End',
        feedback:
          'Chính xác. Trong LangGraph, các nút chỉ đọc và cập nhật State dùng chung, còn luồng chuyển tiếp phụ thuộc điều kiện nằm ở conditional edge.',
      },
      {
        id: 'opt-state-auto-route',
        label: 'Bản thân đối tượng State tự động biên dịch mã Python và gọi trực tiếp hàm run_tools',
        feedback:
          'State chỉ là không gian làm việc chia sẻ dữ liệu như danh sách tin nhắn hoặc cờ trạng thái, không tự thực thi logic điều phối.',
      },
      {
        id: 'opt-start-node',
        label: 'Nút Start lắng nghe liên tục để ngắt kết nối mạng ngay khi thấy tên công cụ',
        feedback:
          'Nút Start chỉ đánh dấu điểm khởi đầu của đồ thị chứ không chịu trách nhiệm rẽ nhánh giữa chừng.',
      },
      {
        id: 'opt-dspy-sig',
        label: 'Một Signature tự động loại bỏ nút Tools khỏi đồ thị nếu chạy quá ba lần',
        feedback:
          'Signature thuộc về DSPy, không phải thành phần định tuyến luồng chạy trong đồ thị LangGraph.',
      },
    ],
    correctOptionId: 'opt-conditional-edge',
    knowledge: {
      title: 'LangGraph điều phối bằng State dùng chung, Node và Edge',
      paragraphs: [
        'LangGraph biểu diễn một workflow hoặc agent dưới dạng đồ thị có hướng xoay quanh một State trung tâm. State giống như bảng làm việc chung chứa lịch sử tin nhắn, biến trung gian hoặc kết quả truy xuất xuyên suốt phiên chạy.',
        'Mỗi Node trong đồ thị là một hàm nhận vào State hiện tại, xử lý bằng code hoặc gọi LLM rồi trả về phần cập nhật cho State. Mọi đồ thị đều có điểm vào Start và điểm thoát End rõ ràng.',
        'Luồng di chuyển giữa các nút do Edge quy định. Với bài toán tuần tự ta dùng cạnh thẳng, còn khi cần agent lặp lại bước gọi công cụ cho đến khi xong việc thì dùng conditional edge để rẽ nhánh dựa trên State vừa cập nhật.',
      ],
    },
  },
  {
    id: 'temporal-durable-execution',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-1',
    lessonId: 'lesson-frameworks-01',
    orderInQuiz: 5,
    shortTitle: 'Thực thi bền bỉ Temporal',
    prompt:
      'Một agent nghiên cứu mất 25 phút để thu thập dữ liệu từ nhiều API bên ngoài. Ở phút thứ 20, worker chạy tiến trình bị khởi động lại do quá tải máy chủ. Vì sao kiến trúc Temporal giúp agent không phải làm lại từ phút đầu tiên hay gọi lặp các tác vụ đã hoàn tất?',
    options: [
      {
        id: 'opt-bigger-prompt',
        label: 'Vì Temporal tự động mở rộng context window của mô hình lên vài triệu token',
        feedback:
          'Temporal là nền tảng điều phối phân tán ở tầng hạ tầng phần mềm, không thay đổi kích thước context window của mô hình ngôn ngữ.',
      },
      {
        id: 'opt-replay-history',
        label: 'Vì máy chủ Temporal lưu lại lịch sử thực thi từng Activity và trạng thái Workflow để phục hồi đúng điểm đang chạy dở',
        feedback:
          'Chính xác. Cơ chế durable execution tách Workflow xác định khỏi các Activity dễ lỗi và dùng nhật ký lịch sử để replay an toàn sau sự cố.',
      },
      {
        id: 'opt-ignore-failures',
        label: 'Vì Temporal bỏ qua mọi ngoại lệ mạng và ép API bên ngoài luôn trả về mã thành công',
        feedback:
          'Temporal không thể ngăn API bên ngoài lỗi, mà xử lý bằng chính sách retry bền bỉ và lưu trạng thái của từng Activity.',
      },
      {
        id: 'opt-no-network',
        label: 'Vì Temporal đóng gói toàn bộ internet vào bộ nhớ RAM cục bộ của worker',
        feedback:
          'Worker vẫn gọi API qua mạng như bình thường thông qua các Activity và hàng đợi tác vụ.',
      },
    ],
    correctOptionId: 'opt-replay-history',
    knowledge: {
      title: 'Agent chạy dài hạn cần thực thi bền bỉ thay vì hy vọng không lỗi',
      paragraphs: [
        'Các tác vụ agent phức tạp thường chạy hàng chục phút và gọi liên tục dịch vụ mạng hay API mô hình vốn có thể gián đoạn. Nếu chỉ viết bằng vòng lặp Python thông thường trong bộ nhớ, một lần sập tiến trình sẽ xóa sạch tiến độ.',
        'Mô hình durable execution của Temporal tách công việc thành các Activity dễ lỗi có khả năng tự động thử lại, gắn kết bởi một Workflow mang tính điều phối xác định.',
        'Máy chủ lưu lại lịch sử kết quả từng Activity. Khi worker sập và khởi động lại, hệ thống replay đúng tới bước trước khi gặp sự cố mà không chạy lặp các bước đã hoàn tất.',
      ],
    },
  },
  {
    id: 'observability-and-tracing',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-1',
    lessonId: 'lesson-frameworks-01',
    orderInQuiz: 6,
    shortTitle: 'Quan sát và Tracing',
    prompt:
      'Một hệ thống agent trả lời sai câu hỏi tài chính của khách hàng. Khi xem lại câu trả lời cuối cùng, câu văn rất trôi chảy nhưng sai con số doanh thu. Thực hành kỹ nghệ nào giúp bạn nhanh chóng tìm ra lỗi xảy ra ở bước truy xuất, bước phân tích tham số hay bước tổng hợp?',
    options: [
      {
        id: 'opt-check-traces',
        label: 'Ghi và kiểm tra trace đầy đủ từng lời gọi mô hình, lời gọi công cụ, đầu vào đầu ra trung gian và độ trễ',
        feedback:
          'Chính xác. Tracing và observability ghi lại toàn bộ đường đi của yêu cầu qua từng bước, giúp khoanh vùng chính xác khâu phát sinh sai lệch.',
      },
      {
        id: 'opt-raise-temp-debug',
        label: 'Tăng nhiệt độ sinh văn bản rồi chạy lại một lần nữa để xem kết quả mới có đúng không',
        feedback:
          'Chạy lại ngẫu nhiên không cho biết bước trung gian nào đã đưa dữ liệu sai vào ngữ cảnh của agent.',
      },
      {
        id: 'opt-hide-errors',
        label: 'Bắt mọi ngoại lệ ở các công cụ và trả về chuỗi rỗng để câu trả lời cuối trông mượt mà hơn',
        feedback:
          'Nuốt lỗi âm thầm chỉ che giấu nguyên nhân gốc rễ và khiến mô hình dễ bịa số liệu lấp vào chỗ trống.',
      },
      {
        id: 'opt-only-final-accuracy',
        label: 'Chỉ lưu điểm phần trăm đúng sai chung cuộc mà không cần lưu nhật ký các bước giữa',
        feedback:
          'Điểm số tổng hợp giúp biết hệ thống yếu ở mức độ nào nhưng không đủ thông tin chẩn đoán để sửa lỗi cụ thể.',
      },
    ],
    correctOptionId: 'opt-check-traces',
    knowledge: {
      title: 'Đừng đoán lỗi từ câu trả lời cuối, hãy đọc trực tiếp Trace',
      paragraphs: [
        'Với hệ thống AI nhiều bước, một sai sót ở khâu truy xuất tài liệu hoặc tham số tool call vẫn có thể được mô hình diễn giải thành câu trả lời cuối nghe rất trôi chảy.',
        'Các công cụ quan sát như MLflow, LangSmith hay LangFuse ghi lại trace đầy đủ của mỗi lượt chạy: prompt thực tế đã gửi, kết quả thô của từng công cụ, thay đổi trạng thái, lượng token và lỗi phát sinh.',
        'Thói quen kiểm tra trực tiếp các trace thất bại giúp kỹ sư phân biệt nhanh lỗi do suy luận mô hình, lỗi do thiếu ngữ cảnh truy xuất hay lỗi do công cụ phản hồi thiếu rõ ràng.',
      ],
    },
  },

  // =========================================================================
  // QUIZ 2: 5 Mẫu Workflow nền tảng (5 islands)
  // =========================================================================
  {
    id: 'prompt-chaining-gates',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-2',
    lessonId: 'lesson-patterns-02',
    orderInQuiz: 1,
    shortTitle: 'Prompt Chaining có cổng',
    prompt:
      'Một quy trình tạo báo cáo kỹ thuật gồm ba công đoạn cố định: trích xuất bảng số liệu từ văn bản gốc, viết bản nháp tóm tắt và dịch bản nháp sang tiếng Việt, kèm hàm Python kiểm tra đủ số liệu giữa bước một và bước hai. Đây là mẫu thiết kế workflow nào?',
    options: [
      {
        id: 'opt-routing-pattern',
        label: 'Routing vì quy trình có sử dụng hai ngôn ngữ khác nhau',
        feedback:
          'Routing dùng một bộ phân loại để chọn một nhánh chuyên biệt cho mỗi đầu vào, không phải chuỗi các bước nối tiếp nhau trên cùng một tài liệu.',
      },
      {
        id: 'opt-chaining-pattern',
        label: 'Prompt Chaining với các bước tuần tự và cổng kiểm tra bằng code ở giữa',
        feedback:
          'Chính xác. Prompt Chaining phân rã tác vụ phức tạp thành chuỗi bước nhỏ nối tiếp, đánh đổi độ trễ để tăng độ chính xác và dễ kiểm soát.',
      },
      {
        id: 'opt-voting-pattern',
        label: 'Parallelization dạng Voting vì chạy qua ba lời gọi mô hình',
        feedback:
          'Voting chạy nhiều lần song song cho cùng một bài toán rồi chọn kết quả chung, còn ở đây đầu ra bước trước làm đầu vào bước sau.',
      },
      {
        id: 'opt-orchestrator-pattern',
        label: 'Orchestrator-Workers vì cần xử lý nhiều công đoạn khác nhau',
        feedback:
          'Orchestrator-Workers chỉ dùng khi số lượng và tính chất các tác vụ con phải tự sinh động theo từng đầu vào, không phải quy trình ba bước cố định.',
      },
    ],
    correctOptionId: 'opt-chaining-pattern',
    knowledge: {
      title: 'Prompt Chaining: chia nhỏ việc lớn thành chuỗi bước dễ kiểm soát',
      paragraphs: [
        'Khi nhồi quá nhiều yêu cầu trái ngược nhau như vừa trích xuất dữ liệu chính xác, vừa phân tích sâu, vừa định dạng ngôn ngữ vào một lời gọi LLM duy nhất, chất lượng từng phần thường suy giảm rõ rệt.',
        'Mẫu Prompt Chaining giải quyết vấn đề bằng cách tách bài toán thành một chuỗi các lời gọi nhỏ nối tiếp nhau, nơi kết quả đầu ra của bước trước trở thành đầu vào sạch cho bước sau. Giữa hai bước có thể đặt các cổng kiểm tra xác định bằng code để dừng sớm hoặc yêu cầu chạy lại nếu dữ liệu chưa đạt chuẩn.',
        'Sự đánh đổi của mẫu này là tăng tổng thời gian chờ vì các bước chạy tuần tự, nhưng bù lại đạt độ chính xác cao hơn nhiều và dễ khoanh vùng lỗi tại từng khâu.',
      ],
    },
  },
  {
    id: 'workflow-routing',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-2',
    lessonId: 'lesson-patterns-02',
    orderInQuiz: 2,
    shortTitle: 'Định tuyến Routing',
    prompt:
      'Một cổng hỗ trợ khách hàng tiếp nhận hai nhóm yêu cầu rất khác nhau: hỏi đáp chính sách hoàn tiền đơn giản và điều tra lỗi kỹ thuật phức tạp cần nhiều suy luận. Thiết kế nào áp dụng đúng mẫu Routing để vừa tăng độ chuyên sâu vừa tối ưu chi phí?',
    options: [
      {
        id: 'opt-single-heavy-prompt',
        label: 'Dồn toàn bộ hướng dẫn của cả hai nhóm vào một prompt khổng lồ và luôn dùng mô hình đắt nhất',
        feedback:
          'Làm vậy vừa tốn kém chi phí trên các câu hỏi đơn giản vừa dễ khiến mô hình bị nhiễu giữa các bộ quy tắc không liên quan.',
      },
      {
        id: 'opt-classify-and-route',
        label: 'Phân loại yêu cầu trước rồi chuyển câu hỏi chính sách sang mô hình nhỏ nhanh, còn ca kỹ thuật sang mô hình mạnh kèm prompt chuyên biệt',
        feedback:
          'Chính xác. Routing phân loại đầu vào để đưa tới đúng đường xử lý, giúp chuyên biệt hóa từng nhánh và tiết kiệm chi phí.',
      },
      {
        id: 'opt-random-branch',
        label: 'Chia ngẫu nhiên 50 phần trăm yêu cầu cho mô hình nhỏ và 50 phần trăm cho mô hình lớn',
        feedback:
          'Chia ngẫu nhiên làm câu hỏi khó có nguy cơ rơi vào mô hình yếu còn câu dễ lại tiêu tốn mô hình đắt tiền.',
      },
      {
        id: 'opt-evaluator-loop',
        label: 'Cho hai mô hình phê bình qua lại năm vòng cho mọi câu hỏi hoàn tiền',
        feedback:
          'Lặp nhiều vòng cho một câu hỏi tra cứu chính sách đơn giản gây lãng phí độ trễ và token không cần thiết.',
      },
    ],
    correctOptionId: 'opt-classify-and-route',
    knowledge: {
      title: 'Routing: phân luồng đúng việc cho đúng mô hình và prompt',
      paragraphs: [
        'Không phải mọi đầu vào đi qua hệ thống đều có độ khó hay cấu trúc giống nhau. Nếu ép một prompt duy nhất phục vụ cả yêu cầu tra cứu nhanh lẫn phân tích chuyên sâu, bạn sẽ phải thỏa hiệp chất lượng trên từng nhóm ca riêng biệt.',
        'Mẫu Routing đặt một bộ phân loại ở đầu đường ống để nhận diện loại yêu cầu, sau đó điều hướng từng loại sang luồng xử lý tách biệt với system prompt, bộ công cụ hoặc thậm chí kích thước mô hình khác nhau.',
        'Ngoài lợi ích giữ cho từng nhánh gọn sạch và chính xác, Routing còn là công cụ tối ưu chi phí hiệu quả khi chuyển các ca phổ thông sang mô hình nhẹ và chỉ dồn ngân sách cho các ca phức tạp.',
      ],
    },
  },
  {
    id: 'workflow-parallelization',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-2',
    lessonId: 'lesson-patterns-02',
    orderInQuiz: 3,
    shortTitle: 'Song song hóa tác vụ',
    prompt:
      'Để hệ thống hỏi đáp vừa phản hồi nhanh vừa an toàn, một nhóm cho chạy đồng thời hai nhánh trên cùng truy vấn người dùng: một nhánh kiểm tra xem câu hỏi có vi phạm chính sách bảo mật không và một nhánh tạo câu trả lời chính. Cách thiết kế này thuộc dạng nào của mẫu Parallelization?',
    options: [
      {
        id: 'opt-sectioning',
        label: 'Sectioning: tách các khía cạnh độc lập của cùng một yêu cầu để chạy song song đồng thời',
        feedback:
          'Chính xác. Sectioning cho phép mỗi lời gọi mô hình tập trung vào một nhiệm vụ riêng biệt như kiểm duyệt an toàn và sinh nội dung mà không phải cộng dồn độ trễ.',
      },
      {
        id: 'opt-voting',
        label: 'Voting: chạy lặp lại cùng một tác vụ y hệt nhiều lần để lấy đa số',
        feedback:
          'Voting chạy cùng một nhiệm vụ nhiều lần để tăng độ tin cậy của đáp án, còn ở đây hai nhánh làm hai nhiệm vụ khác nhau.',
      },
      {
        id: 'opt-chaining',
        label: 'Prompt Chaining: bắt buộc phải đợi kiểm duyệt xong mới bắt đầu tạo câu trả lời',
        feedback:
          'Nếu đợi xong mới chạy bước tiếp theo thì đó là thực thi tuần tự chứ không phải song song.',
      },
      {
        id: 'opt-reflexion',
        label: 'Reflexion: lưu bài học thất bại sau nhiều lượt thử qua bộ nhớ chữ',
        feedback:
          'Reflexion là mẫu agent học qua phản hồi nhiều lượt thử, không phải mẫu chạy song song hai nhánh độc lập.',
      },
    ],
    correctOptionId: 'opt-sectioning',
    knowledge: {
      title: 'Parallelization: tăng tốc bằng Sectioning hoặc tăng chắc chắn bằng Voting',
      paragraphs: [
        'Mẫu Parallelization khai thác việc nhiều lời gọi LLM độc lập có thể chạy đồng thời trên nhiều luồng rồi mới tổng hợp kết quả cuối bằng code. Mẫu này thường xuất hiện dưới hai hình thức chính.',
        'Hình thức thứ nhất là Sectioning, trong đó một bài toán được chia thành các khía cạnh không phụ thuộc lẫn nhau để mỗi lời gọi mô hình tập trung làm tốt một việc duy nhất, chẳng hạn tách kiểm duyệt an toàn khỏi nhánh trả lời chính.',
        'Hình thức thứ hai là Voting, trong đó cùng một đầu vào được gửi chạy song song nhiều lần với nhiều góc nhìn hoặc nhiều mẫu thử rồi dùng bộ tổng hợp bỏ phiếu nhằm giảm sai số ngẫu nhiên ở các bài toán đòi hỏi độ tin cậy cao.',
      ],
    },
  },
  {
    id: 'orchestrator-workers-pattern',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-2',
    lessonId: 'lesson-patterns-02',
    orderInQuiz: 4,
    shortTitle: 'Mẫu Orchestrator-Workers',
    prompt:
      'Khi nhận một yêu cầu sửa lỗi phần mềm có phạm vi thay đổi chưa biết trước trên nhiều tệp mã nguồn, tại sao mẫu Orchestrator-Workers phù hợp hơn mẫu Parallelization cố định?',
    options: [
      {
        id: 'opt-dynamic-subtasks',
        label: 'Vì Orchestrator có thể tự phân tích đầu vào lúc chạy để quyết định động số lượng và nội dung các tác vụ con cho từng Worker',
        feedback:
          'Chính xác. Điểm khác biệt cốt lõi của Orchestrator-Workers là danh sách tác vụ con được tạo động theo từng bài toán cụ thể thay vì viết cứng trước trong code.',
      },
      {
        id: 'opt-no-orchestrator-llm',
        label: 'Vì Orchestrator-Workers không cần bất kỳ lời gọi mô hình nào ở bước phân chia việc',
        feedback:
          'Trái lại, chính một mô hình đóng vai trò Orchestrator đứng ra phân tích yêu cầu và sinh danh sách công việc cho các Worker.',
      },
      {
        id: 'opt-zero-latency',
        label: 'Vì các Worker không cần trả kết quả về cho bất kỳ bước tổng hợp nào',
        feedback:
          'Sau khi các Worker hoàn thành phần việc riêng, Orchestrator vẫn cần tiếp nhận và tổng hợp thành kết quả thống nhất.',
      },
      {
        id: 'opt-only-one-file',
        label: 'Vì mẫu này ép mọi bài toán chỉ được chỉnh sửa tối đa một dòng mã duy nhất',
        feedback:
          'Orchestrator-Workers được thiết kế riêng cho các bài toán phức tạp trải rộng trên nhiều phần không biết trước quy mô.',
      },
    ],
    correctOptionId: 'opt-dynamic-subtasks',
    knowledge: {
      title: 'Orchestrator-Workers: chia việc động khi không đoán trước được quy mô',
      paragraphs: [
        'Mẫu Parallelization thông thường hoạt động hiệu quả khi lập trình viên biết rõ từ đầu cần chia bài toán thành những mảnh cố định nào. Tuy nhiên, với các tác vụ mở như chỉnh sửa nhiều tệp mã nguồn hoặc viết báo cáo nghiên cứu đa nguồn, số lượng và loại tác vụ con thay đổi hoàn toàn theo từng yêu cầu.',
        'Trong mẫu Orchestrator-Workers, một mô hình trung tâm phân tích bài toán đầu vào tại thời điểm chạy, tự lập danh sách các công việc con cần làm rồi giao từng phần cho các Worker LLM thực thi, sau đó tổng hợp lại thành đầu ra hoàn chỉnh.',
        'Cách tổ chức này mang lại sự linh hoạt gần với agent tự chủ nhưng vẫn giữ được cấu trúc điều phối rõ ràng từ cấp trên xuống cấp dưới.',
      ],
      comparison: {
        leftTitle: 'Parallelization cố định',
        leftText:
          'Các nhánh song song được lập trình viên định nghĩa cứng trước trong code; tối ưu cho tác vụ có cấu trúc lặp lại ổn định.',
        rightTitle: 'Orchestrator-Workers',
        rightText:
          'Mô hình điều phối tự quyết định số lượng và nội dung tác vụ con lúc chạy dựa trên độ phức tạp của từng đầu vào.',
      },
    },
  },
  {
    id: 'evaluator-optimizer-loop',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-2',
    lessonId: 'lesson-patterns-02',
    orderInQuiz: 5,
    shortTitle: 'Vòng Evaluator-Optimizer',
    prompt:
      'Mẫu Evaluator-Optimizer dùng một LLM tạo bản nháp và một LLM khác đánh giá để lặp lại quá trình chỉnh sửa. Hai điều kiện tiên quyết nào giúp vòng lặp này thực sự cải thiện chất lượng thay vì đốt token vô ích?',
    options: [
      {
        id: 'opt-clear-feedback-and-improve',
        label: 'Tiêu chí phản hồi phải rõ ràng để Evaluator nhận xét cụ thể được, và Generator có khả năng cải thiện thật dựa trên góp ý đó',
        feedback:
          'Chính xác. Nếu thiếu tiêu chí đánh giá rõ ràng hoặc mô hình sinh không biết cách sửa theo phản hồi thì vòng lặp sẽ không hội tụ.',
      },
      {
        id: 'opt-same-prompt-no-feedback',
        label: 'Evaluator chỉ cần trả về hai chữ "đạt" hoặc "trượt" mà không giải thích điểm sai',
        feedback:
          'Nhãn nhị phân không chỉ rõ chỗ cần sửa khiến mô hình sinh ở vòng sau chỉ thử lại mù quáng.',
      },
      {
        id: 'opt-infinite-loops',
        label: 'Không đặt giới hạn số vòng lặp tối đa để hai mô hình tự tranh luận đến khi hết tiền',
        feedback:
          'Mọi vòng lặp sinh sửa đều cần ngưỡng dừng tối đa về số vòng hoặc tiêu chuẩn đạt ngưỡng để kiểm soát chi phí.',
      },
      {
        id: 'opt-identical-output',
        label: 'Ép Generator bỏ qua mọi góp ý từ Evaluator để giữ nguyên văn bản gốc',
        feedback:
          'Nếu Generator không tiếp thu phản hồi thì bản nháp qua nhiều vòng vẫn dậm chân tại chỗ.',
      },
    ],
    correctOptionId: 'opt-clear-feedback-and-improve',
    knowledge: {
      title: 'Evaluator-Optimizer chỉ hiệu quả khi phản hồi đủ sắc nét và hành động được',
      paragraphs: [
        'Tương tự quá trình viết bài và biên tập, mẫu Evaluator-Optimizer tách biệt vai trò sáng tạo và vai trò phản biện thành một vòng lặp có kiểm soát. Mô hình Generator tạo ra câu trả lời hoặc đoạn mã, rồi mô hình Evaluator kiểm tra theo bộ tiêu chuẩn cụ thể để chỉ ra điểm thiếu sót.',
        'Mẫu thiết kế này chỉ phát huy giá trị khi thỏa mãn hai điều kiện. Thứ nhất, chất lượng đầu ra phải có tiêu chí rõ ràng đến mức LLM Evaluator viết được góp ý cụ thể thay vì nhận xét chung chung. Thứ hai, bản thân Generator phải cải thiện được kết quả khi nhận được phản hồi đó.',
        'Trong thực tế, các hệ thống phức hợp như hệ nghiên cứu tự động thường ghép cả Prompt Chaining, Parallelization và Evaluator-Optimizer vào chung một kiến trúc hoàn chỉnh.',
      ],
    },
  },

  // =========================================================================
  // QUIZ 3: Mẫu Suy luận và Hành động (6 islands)
  // =========================================================================
  {
    id: 'react-interleaved-loop',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-3',
    lessonId: 'lesson-patterns-02',
    orderInQuiz: 1,
    shortTitle: 'Vòng lặp ReAct xen kẽ',
    prompt:
      'Tại sao kiến trúc ReAct yêu cầu mô hình sinh ra bước suy luận xen kẽ trước khi gọi công cụ và đọc kết quả quan sát từ môi trường trước bước tiếp theo, thay vì trả lời ngay một lần hoặc chỉ gọi hàm câm lặng?',
    options: [
      {
        id: 'opt-reason-and-ground',
        label: 'Suy luận giúp lập kế hoạch và bám mục tiêu, còn quan sát xen kẽ giúp cập nhật sự thật từ môi trường để tránh ảo giác',
        feedback:
          'Chính xác. Kết hợp suy luận trước hành động và quan sát sau hành động giúp agent điều chỉnh hướng đi liên tục theo dữ liệu thực tế.',
      },
      {
        id: 'opt-hide-from-user',
        label: 'Để kéo dài độ dài câu trả lời nhằm tính nhiều tiền token hơn cho người dùng',
        feedback:
          'Mục đích của suy luận trước hành động là nâng cao tỷ lệ giải đúng các bài toán nhiều bước chứ không phải kéo dài văn bản vô ích.',
      },
      {
        id: 'opt-skip-tools',
        label: 'Vì khi có bước suy luận thì mô hình không bao giờ cần gọi bất kỳ công cụ bên ngoài nào nữa',
        feedback:
          'ReAct chính là sự kết hợp giữa Reasoning và Acting; suy luận giúp chọn công cụ đúng và diễn giải kết quả công cụ trả về.',
      },
      {
        id: 'opt-disable-memory',
        label: 'Để xóa sạch lịch sử trò chuyện sau mỗi lần gọi công cụ',
        feedback:
          'Mỗi kết quả quan sát đều được nối tiếp vào ngữ cảnh để mô hình tiếp tục suy luận ở bước kế tiếp.',
      },
    ],
    correctOptionId: 'opt-reason-and-ground',
    notebookId: 'nb-03-frameworks',
    knowledge: {
      title: 'ReAct: suy luận dẫn đường cho hành động và quan sát neo lại thực tế',
      paragraphs: [
        'Khi đối mặt với câu hỏi đòi hỏi tra cứu nhiều nguồn hoặc tính toán từng bước, việc ép mô hình ngôn ngữ trả lời thẳng trong một lượt rất dễ dẫn đến suy đoán sai hoặc bịa chi tiết trung gian.',
        'Mẫu ReAct khắc phục hạn chế này bằng cách xen kẽ ba nhịp liên hoàn: mô hình viết ra suy luận nội tại để phân tích tình huống hiện tại, phát sinh một hành động gọi công cụ cụ thể, rồi tạm dừng để hệ thống harness thực thi công cụ và đưa kết quả quan sát thật vào lại ngữ cảnh.',
        'Nhờ vòng lặp mở này, suy luận giúp hành động có mục tiêu rõ ràng, còn quan sát từ thế giới thực liên tục uốn nắn lại chuỗi suy luận trước khi mô hình chốt câu trả lời cuối cùng.',
      ],
    },
  },
  {
    id: 'reflexion-verbal-rl',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-3',
    lessonId: 'lesson-patterns-02',
    orderInQuiz: 2,
    shortTitle: 'Reflexion tự phản tỉnh',
    prompt:
      'Nghiên cứu về khả năng tự sửa lỗi cho thấy khi yêu cầu một LLM tự chấm bài của chính mình mà không có tín hiệu bên ngoài, hiệu năng thường giảm đi. Mẫu Reflexion và CRITIC giải quyết điểm yếu này bằng cách nào?',
    options: [
      {
        id: 'opt-external-feedback-memory',
        label: 'Dùng phản hồi xác thực từ môi trường hoặc công cụ kiểm tra bên ngoài rồi chuyển thành nhận xét bằng chữ lưu vào ngữ cảnh cho lần thử sau',
        feedback:
          'Chính xác. Chính tín hiệu từ môi trường ngoài như kết quả chạy test hoặc công cụ xác minh giúp phản tỉnh bằng ngôn ngữ đi đúng hướng.',
      },
      {
        id: 'opt-ask-twice',
        label: 'Chỉ cần hỏi lại mô hình câu "Bạn có chắc chắn không?" ba lần liên tiếp',
        feedback:
          'Ép mô hình tự nghi ngờ mà không cung cấp thêm bằng chứng bên ngoài dễ khiến nó dao động và đổi đáp án đúng thành sai.',
      },
      {
        id: 'opt-freeze-weights',
        label: 'Xóa bỏ toàn bộ thông báo lỗi biên dịch để mô hình tự đoán nguyên nhân',
        feedback:
          'Che giấu thông báo lỗi làm mất đi nguồn phản hồi khách quan quan trọng nhất cho bước tự phản tỉnh.',
      },
      {
        id: 'opt-random-seed',
        label: 'Thay đổi hạt giống ngẫu nhiên mà không lưu bất kỳ kinh nghiệm nào từ lượt thất bại trước',
        feedback:
          'Thực nghiệm cho thấy chính bản rút kinh nghiệm bằng chữ chứ không chỉ nhật ký thô hay thử lại ngẫu nhiên mới tạo ra bước nhảy về độ chính xác.',
      },
    ],
    correctOptionId: 'opt-external-feedback-memory',
    knowledge: {
      title: 'Tự phản tỉnh chỉ hiệu quả khi dựa trên phản hồi khách quan từ bên ngoài',
      paragraphs: [
        'Ý tưởng cốt lõi của Reflexion là xem phản hồi thất bại như một tín hiệu học bằng ngôn ngữ. Sau một lần thử chưa đạt, mô hình phân tích nguyên nhân sai và tóm tắt thành bài học ngắn gọn lưu vào ngữ cảnh cho lượt thử kế tiếp, cải thiện hành vi mà không cần cập nhật trọng số.',
        'Tuy nhiên, thực nghiệm chỉ ra rằng tự phản tỉnh suông trong đầu mô hình mà không có kiểm chứng thực tế thường phản tác dụng. Mô hình dễ tự thuyết phục mình sửa một câu đúng thành sai.',
        'Vì vậy, các thiết kế hiệu quả như Reflexion hay CRITIC luôn neo bước đánh giá vào môi trường bên ngoài như trình thông dịch code, bộ kiểm thử đơn vị hoặc công cụ tra cứu sự thật trước khi viết lời tự phê bình.',
      ],
    },
  },
  {
    id: 'codeact-executable-actions',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-3',
    lessonId: 'lesson-patterns-02',
    orderInQuiz: 3,
    shortTitle: 'Hành động bằng CodeAct',
    prompt:
      'Một agent phân tích dữ liệu cần lọc 200.000 dòng giao dịch, nhóm theo quốc gia rồi tính trung vị cho từng nhóm. So với gọi từng tool JSON rời rạc, tại sao mẫu CodeAct hoàn thành bài toán này ít lượt gọi mô hình hơn và chính xác hơn?',
    snippetLines: [
      '# Hành động dạng CodeAct trong 1 lượt:',
      'prices_by_country = defaultdict(list)',
      'for row in load_transactions("sales.jsonl"):',
      '    prices_by_country[row["country"]].append(row["price"])',
      'print({c: statistics.median(v) for c, v in prices_by_country.items()})',
    ],
    options: [
      {
        id: 'opt-code-control-flow',
        label: 'Vì mã lập trình cho phép viết vòng lặp, điều kiện, lưu biến trung gian và kết hợp nhiều phép xử lý ngay trong một lượt thực thi',
        feedback:
          'Chính xác. Dùng code làm định dạng hành động tận dụng trực tiếp sức mạnh cấu trúc dữ liệu và khả năng lập trình có sẵn của LLM.',
      },
      {
        id: 'opt-no-sandbox-needed',
        label: 'Vì mã Python do mô hình viết ra luôn an toàn tuyệt đối và không bao giờ cần sandbox',
        feedback:
          'Ngược lại, cho phép agent chạy code đòi hỏi lớp sandbox và kiểm soát quyền thực thi chặt chẽ hơn nhiều so với chỉ gọi hàm đọc cố định.',
      },
      {
        id: 'opt-zero-tokens-json',
        label: 'Vì JSON hoàn toàn không biểu diễn được bất kỳ tham số kiểu chuỗi hay số nào',
        feedback:
          'JSON biểu diễn tốt tham số đơn lẻ cho một công cụ, nhưng lại cồng kềnh khi phải truyền dữ liệu lớn qua lại qua nhiều vòng gọi tuần tự.',
      },
      {
        id: 'opt-codeact-no-observation',
        label: 'Vì CodeAct không cần chạy mã mà tự tưởng tượng ra kết quả tính trung vị',
        feedback:
          'CodeAct vẫn thực thi thật đoạn mã trong trình thông dịch Python rồi trả về kết quả stdout cho agent.',
      },
    ],
    correctOptionId: 'opt-code-control-flow',
    knowledge: {
      title: 'CodeAct: dùng mã thực thi làm ngôn ngữ hành động thống nhất',
      paragraphs: [
        'Khi hệ thống chỉ cung cấp các công cụ gọi bằng JSON rời rạc, mỗi vòng lặp thường chỉ thực hiện được một hành động đơn lẻ. Nếu cần lặp qua danh sách kết quả, lọc điều kiện rồi tính tổng hợp, mô hình phải gọi đi gọi lại nhiều lượt và gánh toàn bộ dữ liệu trung gian qua context window.',
        'CodeAct thay thế hoặc bổ sung cho lệnh gọi JSON bằng việc để agent viết trực tiếp mã Python thực thi trong môi trường sandbox. Nhờ có biến lưu trữ, vòng lặp, rẽ nhánh và các thư viện chuẩn mạnh mẽ, agent gộp được hàng loạt bước xử lý dữ liệu vào đúng một lượt.',
        'Thực nghiệm cho thấy dùng code làm hành động giúp tăng tỷ lệ thành công và giảm đáng kể số lượt trao đổi trên các tác vụ tổng hợp dữ liệu phức tạp.',
      ],
      comparison: {
        leftTitle: 'JSON Tool Call rời rạc',
        leftText:
          'Phù hợp cho từng thao tác đơn lẻ có lược đồ chặt chẽ, nhưng tốn nhiều lượt trao đổi khi cần lặp hay biến đổi dữ liệu lớn.',
        rightTitle: 'CodeAct',
        rightText:
          'Biểu diễn tự nhiên vòng lặp, biến trung gian và kết hợp nhiều hàm trong một lượt, nhưng đòi hỏi sandbox an toàn.',
      },
    },
  },
  {
    id: 'rewoo-decoupled-planning',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-3',
    lessonId: 'lesson-patterns-02',
    orderInQuiz: 4,
    shortTitle: 'Lập kế hoạch trước ReWOO',
    prompt:
      'Để giảm chi phí token do phải nhồi lại toàn bộ ngữ cảnh ở mỗi lượt ReAct khi thực hiện chuỗi tra cứu đã có cấu trúc rõ ràng, kiến trúc ReWOO tách quá trình giải quyết bài toán như thế nào?',
    options: [
      {
        id: 'opt-plan-then-execute',
        label: 'Lập toàn bộ kế hoạch gọi công cụ với biến giữ chỗ trước mà không chờ quan sát trung gian, rồi mới thực thi và tổng hợp kết quả cuối',
        feedback:
          'Chính xác. Tách bước lập kế hoạch khỏi bước chờ quan sát giúp biến quá trình gọi công cụ thành một luồng thực thi gọn nhẹ và ít tốn token hơn.',
      },
      {
        id: 'opt-never-call-tools',
        label: 'Bỏ hẳn bước gọi công cụ và chỉ dùng kiến thức ghi nhớ sẵn trong trọng số mô hình',
        feedback:
          'ReWOO vẫn gọi công cụ qua khối Worker để lấy dữ liệu thật, chỉ là không dừng gọi lại LLM Planner sau từng quan sát nhỏ.',
      },
      {
        id: 'opt-serial-only',
        label: 'Ép mọi nhánh tra cứu độc lập phải chờ nhau từng bước một và xóa hết kế hoạch ban đầu',
        feedback:
          'Các biến thể hiện đại như LLMCompiler còn đi xa hơn ReWOO bằng cách biên dịch kế hoạch thành đồ thị để thực thi song song các nhánh không phụ thuộc.',
      },
      {
        id: 'opt-user-executes',
        label: 'Bắt người dùng tự chạy bằng tay từng bước trong kế hoạch rồi gõ lại kết quả vào khung chat',
        feedback:
          'Hệ thống Worker tự động thực thi các lời gọi công cụ theo kế hoạch và điền giá trị vào biến giữ chỗ cho bước Solver.',
      },
    ],
    correctOptionId: 'opt-plan-then-execute',
    knowledge: {
      title: 'ReWOO và LLMCompiler: lập kế hoạch trước để tiết kiệm lượt gọi mô hình',
      paragraphs: [
        'Trong vòng lặp ReAct tuần tự, sau mỗi công cụ chạy xong, toàn bộ ngữ cảnh lại được gửi lại cho mô hình. Với bài toán có thể phác thảo trước chuỗi tra cứu, việc chờ từng quan sát nhỏ gây lãng phí token và độ trễ.',
        'ReWOO tách rời lập luận khỏi quan sát qua ba chặng: Planner lập toàn bộ kế hoạch kèm biến giữ chỗ, Worker thực thi các lời gọi công cụ, và Solver tổng hợp câu trả lời cuối.',
        'Hướng tiếp cận này phát triển thành LLMCompiler với khả năng chạy song song các nhánh độc lập và lập lại kế hoạch động khi môi trường thay đổi.',
      ],
      comparison: {
        leftTitle: 'ReAct tuần tự',
        leftText:
          'Quan sát từng bước rồi mới nghĩ bước tiếp theo; rất linh hoạt khi đường đi khó đoán trước nhưng tốn nhiều lượt gọi LLM.',
        rightTitle: 'ReWOO / Parallel Tool Calls',
        rightText:
          'Lập sẵn kế hoạch hoặc gọi song song nhiều công cụ một lượt; giảm mạnh độ trễ và lượng token lặp lại.',
      },
    },
  },
  {
    id: 'termination-guard-no-tool',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-3',
    lessonId: 'lesson-patterns-02',
    orderInQuiz: 5,
    shortTitle: 'Chốt chặn dừng không tool',
    prompt:
      'Quan sát đoạn log từ một vòng lặp agent dưới đây. Nếu vòng lặp coi mọi phản hồi không chứa tool call là câu trả lời cuối cùng và thoát ngay, điều gì sẽ xảy ra và harness nên xử lý thế nào?',
    snippetLines: [
      'User: "Tìm giúp tôi chính sách nghỉ phép mới nhất của công ty."',
      'Assistant: "Tôi sẽ tìm kiếm trong kho tài liệu nội bộ ngay bây giờ để kiểm tra cho bạn."',
      '[parsed.tool_call == None]',
    ],
    options: [
      {
        id: 'opt-accept-as-final',
        label: 'Phản hồi đó đã trả lời đầy đủ thắc mắc nên cứ thoát vòng lặp và hiển thị cho người dùng',
        feedback:
          'Mô hình chỉ mới thông báo ý định sẽ tìm kiếm chứ chưa hề thực hiện tra cứu hay đưa ra nội dung chính sách.',
      },
      {
        id: 'opt-detect-intent-or-guard',
        label: 'Vòng lặp sẽ kết thúc sớm khi chưa làm việc; harness cần nhận diện lời hứa chưa hành động để nhắc mô hình gọi công cụ hoặc trả lời thật, kèm giới hạn số bước',
        feedback:
          'Chính xác. Đây là tình huống kinh điển khi tự viết agent loop: cần phân biệt câu trả lời hoàn tất với câu thông báo ý định thiếu tool call, đồng thời luôn giữ chốt chặn ngân sách.',
      },
      {
        id: 'opt-crash-exception',
        label: 'Harness nên ném ngoại lệ sập chương trình ngay lập tức khi thấy không có tool call',
        feedback:
          'Vòng lặp agent phải bền bỉ và không bao giờ sập vì nội dung mô hình sinh ra; nó cần xử lý êm hoặc nhắc lại có giới hạn.',
      },
      {
        id: 'opt-run-random-tool',
        label: 'Harness tự chọn ngẫu nhiên một công cụ bất kỳ trong danh sách để chạy thay cho mô hình',
        feedback:
          'Tự ý gọi công cụ khi mô hình chưa yêu cầu và chưa có tham số hợp lệ sẽ tạo hành vi sai lệch và rủi ro an toàn.',
      },
    ],
    correctOptionId: 'opt-detect-intent-or-guard',
    notebookId: 'nb-03-frameworks',
    knowledge: {
      title: 'Phân biệt câu trả lời hoàn tất với lời hứa suông thiếu Tool Call',
      paragraphs: [
        'Khi chạy agent loop trên mô hình thực tế, tình huống rất hay gặp là mô hình viết câu thông báo kiểu "Để tôi kiểm tra lại tài liệu đó" nhưng quên không xuất ra cú pháp tool call kèm theo.',
        'Nếu harness coi mọi phản hồi không có tool call là đáp án cuối cùng, agent sẽ dừng non với một lời hứa chưa làm. Ngược lại, nếu nhắc lại vô điều kiện mà thiếu giới hạn, vòng lặp có thể kẹt mãi không dứt.',
        'Giải pháp chuẩn là kết hợp nhận diện phản hồi hứa suông để nhắc mô hình hành động, theo dõi tình trạng lặp giống hệt nhau nhiều lượt, và luôn áp trần số lượt gọi cùng ngân sách token.',
      ],
    },
  },
  {
    id: 'harness-tax-design-impact',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-3',
    lessonId: 'lesson-patterns-02',
    orderInQuiz: 6,
    shortTitle: 'Thuế thiết kế Harness Tax',
    prompt:
      'Hai hệ thống dùng cùng một phiên bản mô hình ngôn ngữ mạnh nhất hiện tại nhưng điểm số giải quyết tác vụ thực tế chênh nhau hơn 20 phần trăm. Hiện tượng "harness tax" này nhắc nhở điều gì cho người kỹ sư?',
    options: [
      {
        id: 'opt-harness-matters-greatly',
        label: 'Chất lượng bộ công cụ, mô tả tham số, cách báo lỗi, cơ chế quản lý ngữ cảnh và vòng lặp harness quyết định trực tiếp hiệu năng thực tế của cùng một mô hình',
        feedback:
          'Chính xác. Ngay cả cùng một mô hình lõi, các quyết định thiết kế trong harness như cách cắt đầu ra terminal hay thông báo lỗi chi tiết cũng tạo ra chênh lệch rất lớn.',
      },
      {
        id: 'opt-only-gpu-counts',
        label: 'Chỉ có số lượng thẻ đồ họa chạy mô hình mới ảnh hưởng đến tỷ lệ giải đúng bài toán',
        feedback:
          'Phần cứng quyết định tốc độ và khả năng phục vụ, không giải thích chênh lệch chất lượng giữa hai hệ thống chạy cùng một mô hình.',
      },
      {
        id: 'opt-add-fifty-tools',
        label: 'Càng nhồi thêm nhiều công cụ thừa vào prompt thì điểm số của agent càng cao',
        feedback:
          'Nhồi quá nhiều công cụ gây phình ngữ cảnh và làm mô hình dễ chọn nhầm; thiết kế tối giản như Pi hay chọn lọc kỹ công cụ thường hiệu quả hơn.',
      },
      {
        id: 'opt-ignore-error-format',
        label: 'Không cần trả thông báo lỗi tham số về cho mô hình vì mô hình không đọc được kết quả lỗi',
        feedback:
          'Đưa thông báo lỗi rõ ràng từ công cụ trở lại ngữ cảnh giúp mô hình tự sửa tham số ở lượt ngay sau đó.',
      },
    ],
    correctOptionId: 'opt-harness-matters-greatly',
    knowledge: {
      title: 'Harness Tax: cùng một mô hình nhưng thiết kế vỏ bọc quyết định thành bại',
      paragraphs: [
        'Nhiều người lầm tưởng hiệu năng của sản phẩm AI hoàn toàn do mô hình nền tảng quyết định. Thực tế đánh giá cho thấy cùng một mô hình lõi khi đặt trong các agent harness khác nhau lại cho tỷ lệ thành công và chi phí cách biệt rất xa.',
        'Khoảng chênh lệch đó gọi là harness tax, bắt nguồn từ những lựa chọn kỹ thuật tưởng nhỏ: mô tả công cụ có rõ cú pháp tránh lỗi không, thông báo sai tham số có hướng dẫn sửa không, và ngữ cảnh có bị rác làm loãng không.',
        'Chính vì thế, các harness tối giản như Pi hoặc thiết kế tinh chỉnh sát bài toán thường vượt trội những bộ khung đồ sộ nhưng thiếu chăm chút.',
      ],
    },
  },

  // =========================================================================
  // QUIZ 4: Quản lý Ngữ cảnh và Harness (5 islands)
  // =========================================================================
  {
    id: 'event-log-single-truth',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-4',
    lessonId: 'lesson-patterns-02',
    orderInQuiz: 1,
    shortTitle: 'Nhật ký sự kiện bất biến',
    prompt:
      'Tại sao các harness như OpenHands không sửa hay xóa trực tiếp trên danh sách tin nhắn thô mà lưu một append-only event log làm nguồn chân lý duy nhất, rồi dựng lại đầu vào cho LLM trước mỗi lần gọi?',
    snippetLines: [
      'event_log = [UserMsg(...), ToolCall(...), ToolResult(large_output), ...]',
      '# Không bao giờ xóa khỏi event_log',
      'llm_messages = project_context(event_log, token_budget=16000)',
    ],
    options: [
      {
        id: 'opt-separate-truth-and-view',
        label: 'Để bảo toàn lịch sử trung thực cho kiểm toán, debug và rẽ nhánh, đồng thời tự do cắt gọn hoặc nén góc nhìn gửi tới LLM ở từng bước',
        feedback:
          'Chính xác. Tách bạch kho lưu trữ bất biến khỏi khung nhìn ngữ cảnh gửi mô hình cho phép áp dụng nhiều chiến lược nén mà không mất dấu sự kiện gốc.',
      },
      {
        id: 'opt-double-token-cost',
        label: 'Để gửi toàn bộ event log phình to nguyên xi vào mọi lời gọi LLM nhằm kiểm tra giới hạn phần cứng',
        feedback:
          'Mục tiêu của hàm chiếu ngữ cảnh từ event log chính là chỉ chọn lọc và nén phần phù hợp với ngân sách token chứ không gửi nguyên xi mãi mãi.',
      },
      {
        id: 'opt-hide-from-observers',
        label: 'Để ngăn cản mọi hệ thống giám sát bên ngoài đọc được trạng thái hoạt động của agent',
        feedback:
          'Ngược lại, event log chuẩn hóa tạo điều kiện rất thuận lợi để gắn các hook giám sát và đánh giá từ bên ngoài.',
      },
      {
        id: 'opt-no-rebuild',
        label: 'Để mô hình không bao giờ nhận lại lịch sử các sự kiện vừa xảy ra trước đó',
        feedback:
          'Mỗi bước chạy vẫn dựng lại đủ chuỗi ngữ cảnh cần thiết từ event log để mô hình giữ được tính liên tục của nhiệm vụ.',
      },
    ],
    correctOptionId: 'opt-separate-truth-and-view',
    notebookId: 'nb-03-frameworks',
    knowledge: {
      title: 'Tách rời kho sự kiện bất biến khỏi khung nhìn ngữ cảnh của LLM',
      paragraphs: [
        'Nếu bạn lưu ngữ cảnh trong một mảng tin nhắn duy nhất rồi xóa bớt phần tử khi đầy bộ nhớ, toàn bộ dấu vết về những gì thực sự đã xảy ra sẽ biến mất vĩnh viễn.',
        'Kiến trúc append-only event log ghi nối tiếp bất biến mọi sự kiện như tin nhắn người dùng, lệnh gọi công cụ, kết quả và lỗi làm nguồn chân lý duy nhất. Trước mỗi lượt gọi mô hình, bộ chiếu ngữ cảnh dựng ra danh sách tin nhắn vừa vặn ngân sách.',
        'Sự tách bạch giữa lưu trữ và hiển thị giúp hệ thống giữ nguyên lịch sử cho kiểm toán, đồng thời thoải mái thử nghiệm các chiến lược che mờ hay nén ngữ cảnh.',
      ],
    },
  },
  {
    id: 'terminal-output-truncation',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-4',
    lessonId: 'lesson-patterns-02',
    orderInQuiz: 2,
    shortTitle: 'Cắt gọn đầu ra Terminal',
    prompt:
      'Một coding agent chạy lệnh liệt kê nhật ký hệ thống in ra 450.000 ký tự stdout, vượt quá toàn bộ ngân sách ngữ cảnh của phiên làm việc. Chính sách quan sát nào xử lý an toàn tình huống này mà vẫn giúp agent tra cứu chi tiết khi cần?',
    options: [
      {
        id: 'opt-pass-verbatim',
        label: 'Đẩy nguyên toàn bộ 450.000 ký tự vào tin nhắn kế tiếp để mô hình tự đọc hết một lần',
        feedback:
          'Làm vậy sẽ làm tràn ngay context budget ở bước tiếp theo và khiến lời gọi mô hình bị từ chối hoặc cắt cụt.',
      },
      {
        id: 'opt-truncate-and-offload',
        label: 'Cắt gọn giữ lại phần đầu và phần cuối kèm chỉ số độ dài bị lược bỏ, đồng thời lưu bản đầy đủ ra tệp và báo đường dẫn để agent tìm đọc thêm khi cần',
        feedback:
          'Chính xác. Kết hợp cắt gọn hiển thị và ghi toàn văn ra tệp giúp bảo vệ ngân sách token mà không làm mất vĩnh viễn thông tin ở đoạn giữa.',
      },
      {
        id: 'opt-drop-all-stdout',
        label: 'Xóa sạch toàn bộ stdout lẫn stderr và chỉ báo cho mô hình biết mã thoát bằng 0',
        feedback:
          'Ẩn hết nội dung đầu ra khiến agent bị mù hoàn toàn trước kết quả câu lệnh mình vừa chạy.',
      },
      {
        id: 'opt-kill-session',
        label: 'Đóng luôn phiên làm việc và báo thất bại ngay khi bất kỳ lệnh nào in quá 5.000 ký tự',
        feedback:
          'Nhiều lệnh hợp lệ trong thực tế như tìm kiếm tệp hoặc chạy test in ra rất nhiều dòng; agent cần chính sách thu gọn chứ không phải bị dừng đột ngột.',
      },
    ],
    correctOptionId: 'opt-truncate-and-offload',
    notebookId: 'nb-03-frameworks',
    knowledge: {
      title: 'Kiểm soát đầu ra Terminal trước khi nó nuốt trọn cửa sổ ngữ cảnh',
      paragraphs: [
        'Công cụ terminal giúp agent viết script xử lý dữ liệu linh hoạt, nhưng một câu lệnh in nhầm toàn bộ kho lưu trữ có thể xả ra hàng trăm nghìn ký tự trong một lượt và làm tràn ngay ngân sách token.',
        'Chính sách quan sát chuẩn sẽ giữ lại phần đầu và phần cuối kết quả nơi thông báo lỗi hay tổng kết thường nằm, kèm ghi chú rõ đã cắt bao nhiêu ký tự ở giữa.',
        'Để tránh mất vĩnh viễn thông tin ở đoạn giữa, nhiều harness ghi toàn văn ra tệp tạm rồi trả đường dẫn để agent chủ động tìm kiếm hoặc đọc từng đoạn khi cần.',
      ],
    },
  },
  {
    id: 'observation-masking',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-4',
    lessonId: 'lesson-patterns-02',
    orderInQuiz: 3,
    shortTitle: 'Che mờ quan sát cũ',
    prompt:
      'Trong một phiên sửa lỗi kéo dài 30 bước, các kết quả đọc tệp và chạy test ở 20 bước đầu chiếm tới 80 phần trăm tổng số token dù agent đã hiểu cấu trúc mã nguồn. Tại sao kỹ thuật Observation Masking thường được ưu tiên trước khi gọi LLM tóm tắt?',
    options: [
      {
        id: 'opt-zero-llm-cost',
        label: 'Vì Observation Masking thay thế các kết quả công cụ cũ bằng chuỗi giữ chỗ ngắn hoàn toàn bằng code xác định, tốn bằng không chi phí LLM phụ',
        feedback:
          'Chính xác. Che mờ quan sát cũ giúp giảm mạnh lượng token chỉ bằng thao tác chuỗi đơn giản, không tốn chi phí gọi mô hình tóm tắt và giữ nguyên mạch suy luận lẫn hành động.',
      },
      {
        id: 'opt-delete-user-prompt',
        label: 'Vì kỹ thuật này xóa toàn bộ yêu cầu gốc của người dùng để nhường chỗ cho log cũ',
        feedback:
          'Ngược lại, yêu cầu và ràng buộc của người dùng phải luôn được giữ lại, chỉ có nội dung quan sát công cụ ở các lượt quá cũ mới bị che bớt.',
      },
      {
        id: 'opt-mask-latest-tool',
        label: 'Vì nó ẩn luôn kết quả của công cụ vừa mới chạy ở ngay bước hiện tại',
        feedback:
          'Kết quả của công cụ vừa chạy phải xuất hiện nguyên vẹn ở lượt gọi mô hình ngay sau đó để agent đọc hiểu, chỉ che mờ các quan sát đã lùi sâu về quá khứ.',
      },
      {
        id: 'opt-retrain-model',
        label: 'Vì nó tự động nén trọng số mô hình nhỏ lại một nửa trên GPU',
        feedback:
          'Observation Masking thao tác trên chuỗi văn bản lịch sử trong ngữ cảnh, không liên quan đến nén trọng số mô hình.',
      },
    ],
    correctOptionId: 'opt-zero-llm-cost',
    knowledge: {
      title: 'Observation Masking: dọn rác ngữ cảnh với chi phí bằng không',
      paragraphs: [
        'Khi phân tích phân bố token trong các tác vụ lập trình hoặc tra cứu dài, phần lớn dung lượng ngữ cảnh không đến từ suy nghĩ của agent mà đến từ nội dung thô khổng lồ của các công cụ trả về nhiều bước trước.',
        'Observation Masking giải quyết tình trạng phình ngữ cảnh này bằng một mẹo rất thực dụng: giữ nguyên chuỗi suy luận và danh sách hành động để agent vẫn nhớ mình đã thử gì, nhưng thay nội dung quan sát của các lượt cũ bằng một thông báo ngắn gọn rằng đầu ra đã được ẩn bớt.',
        'So với việc gọi một mô hình khác tóm tắt toàn bộ lịch sử, phương pháp này nhanh tức thì, không tốn thêm chi phí gọi API phụ và không làm sai lệch chi tiết kỹ thuật do tóm tắt nhầm.',
      ],
      comparison: {
        leftTitle: 'Observation Masking',
        leftText:
          'Thay nội dung quan sát cũ bằng ghi chú ngắn bằng code xác định; chi phí LLM bằng không, giữ nguyên mạch hành động.',
        rightTitle: 'LLM Compaction',
        rightText:
          'Dùng mô hình phụ tóm tắt cả suy luận, hành động và quan sát cũ thành bản cô đọng; tốn thêm một lần gọi mô hình.',
      },
    },
  },
  {
    id: 'context-compaction',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-4',
    lessonId: 'lesson-patterns-02',
    orderInQuiz: 4,
    shortTitle: 'Nén ngữ cảnh Compaction',
    prompt:
      'Một agent trò chuyện qua nhiều yêu cầu nối tiếp sắp vượt ngưỡng context_budget. Khi thực hiện Context Compaction bằng mô hình phụ, nguyên tắc nào bắt buộc phải giữ vững để agent không đi lạc hướng sau khi nén?',
    options: [
      {
        id: 'opt-preserve-constraints-and-recent',
        label: 'Phải giữ nguyên được các ràng buộc và mục tiêu người dùng đã đặt ra từ đầu cùng các lượt trao đổi gần nhất và kết quả công cụ vừa chạy',
        feedback:
          'Chính xác. Nén ngữ cảnh nhằm giảm độ dài lịch sử cũ nhưng tuyệt đối không được làm mất yêu cầu cốt lõi của người dùng hay kết quả quan sát ngay trước mắt.',
      },
      {
        id: 'opt-summarize-system-prompt-away',
        label: 'Xóa bỏ luôn system prompt và toàn bộ định nghĩa công cụ để tiết kiệm tối đa token',
        feedback:
          'Mất system prompt và định nghĩa công cụ sẽ khiến agent quên vai trò và không còn biết cách gọi công cụ ở các bước sau.',
      },
      {
        id: 'opt-compact-before-reading',
        label: 'Tóm tắt ngay kết quả công cụ vừa nhận được trước khi cho mô hình chính nhìn thấy nó lần đầu',
        feedback:
          'Mô hình chính cần đọc nguyên văn kết quả công cụ ở lượt gọi ngay kế tiếp; việc nén chỉ áp dụng sau khi lượt đó đã trôi vào quá khứ.',
      },
      {
        id: 'opt-use-same-scripted-turn',
        label: 'Gửi bản tóm tắt chung vào danh sách câu trả lời mẫu làm hỏng mạch hội thoại chính',
        feedback:
          'Các công việc phụ trợ như tóm tắt ngữ cảnh nên tách qua cấu hình mô hình phụ riêng biệt để không làm nhiễu luồng chạy chính.',
      },
    ],
    correctOptionId: 'opt-preserve-constraints-and-recent',
    notebookId: 'nb-03-frameworks',
    knowledge: {
      title: 'Compaction: thu gọn quá khứ mà không đánh mất la bàn nhiệm vụ',
      paragraphs: [
        'Khi ngay cả việc cắt gọn hay che mờ quan sát cũ vẫn không đủ đưa lịch sử về dưới ngưỡng ngân sách token, harness cần kích hoạt Compaction: nhờ một mô hình ngôn ngữ phụ tóm tắt các chuỗi suy luận, hành động và kết quả cũ thành một bản tổng kết cô đọng.',
        'Thử thách lớn nhất của compaction là giữ tính liên tục. Nếu bản tóm tắt vô tình bỏ sót các ràng buộc người dùng đã nhấn mạnh từ tin nhắn đầu tiên như định dạng đầu ra hay quy tắc cấm thực hiện, agent ở các lượt sau sẽ phạm lỗi ngay lập tức.',
        'Do đó, chiến lược compaction chuẩn luôn neo chặt system prompt, bảo lưu mọi ràng buộc cốt lõi trong bản tóm tắt, và giữ nguyên vẹn các tin nhắn gần nhất cùng yêu cầu hiện tại của người dùng.',
      ],
    },
  },
  {
    id: 'context-isolation-subtasks',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-4',
    lessonId: 'lesson-patterns-02',
    orderInQuiz: 5,
    shortTitle: 'Cô lập ngữ cảnh Subagent',
    prompt:
      'Một agent chính cần tìm câu trả lời nằm sâu trong hàng chục tệp nhật ký lỗi rồi mới quay lại viết bản sửa lỗi tổng thể. Áp dụng mẫu Context Isolation kết hợp Progressive Disclosure mang lại lợi ích cốt lõi nào?',
    options: [
      {
        id: 'opt-clean-main-context',
        label: 'Nhiệm vụ tìm kiếm ồn ào chạy trong ngữ cảnh riêng của subagent rồi chỉ trả về kết luận gọn sạch, còn hướng dẫn kỹ năng chỉ nạp vào khi thực sự cần dùng',
        feedback:
          'Chính xác. Cô lập ngữ cảnh ngăn rác trung gian tràn vào cửa sổ chính, còn tiết lộ dần giúp tránh nhồi hàng loạt hướng dẫn ít dùng ngay từ đầu.',
      },
      {
        id: 'opt-share-all-raw-logs',
        label: 'Bắt buộc subagent sao chép toàn bộ 100 phần trăm log thô đã đọc vào ngữ cảnh của agent chính',
        feedback:
          'Sao chép toàn bộ log thô về agent chính sẽ xóa sạch toàn bộ lợi ích cô lập ngữ cảnh.',
      },
      {
        id: 'opt-preload-all-skills',
        label: 'Chèn toàn bộ hàng trăm trang tài liệu hướng dẫn của mọi kỹ năng vào system prompt ngay khi khởi động',
        feedback:
          'Nhồi hết mọi hướng dẫn ngay lúc đầu đi ngược lại tinh thần tiết lộ dần và gây loãng chú ý của mô hình.',
      },
      {
        id: 'opt-forbid-communication',
        label: 'Không cho phép subagent gửi lại bất kỳ câu trả lời tóm tắt nào cho agent chính',
        feedback:
          'Subagent phải bàn giao kết quả cuối cùng cô đọng thì agent chính mới có dữ kiện để tiếp tục giải quyết bài toán tổng thể.',
      },
    ],
    correctOptionId: 'opt-clean-main-context',
    knowledge: {
      title: 'Context Isolation và Progressive Disclosure: giữ cửa sổ chính luôn tinh gọn',
      paragraphs: [
        'Quản lý ngữ cảnh xoay quanh hai nguyên tắc: giữ sự tập trung cho việc trước mắt và bảo toàn mạch liên tục. Nếu agent chính tự lục lọi hàng chục tệp log, toàn bộ dấu vết tìm kiếm nhiễu sẽ bám lại cửa sổ chính.',
        'Context Isolation giao nhánh điều tra ồn ào đó cho một subagent chạy trong ngữ cảnh cô lập hoàn toàn, sau đó chỉ trả đúng kết luận gọn sạch về cho agent chính.',
        'Kết hợp với nguyên lý Progressive Disclosure, hệ thống chỉ đưa danh mục kỹ năng tóm tắt lúc đầu và nạp tài liệu hướng dẫn chi tiết khi tác vụ thực sự cần dùng tới.',
      ],
    },
  },
  {
    id: 'mini-swe-agent-minimalism',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-1',
    lessonId: 'lesson-frameworks-01',
    orderInQuiz: 7,
    shortTitle: 'Thiết kế tối giản mini-SWE',
    prompt:
      'Một coding harness khoảng 100 dòng theo kiến trúc mini-SWE-agent chỉ cấp duy nhất công cụ bash, lưu lịch sử tuyến tính nối tiếp và chạy từng lệnh độc lập qua subprocess.run mà vẫn đạt điểm số lập trình rất cạnh tranh. Phân tích nào nêu đúng cả lợi thế cốt lõi lẫn giới hạn thực tế của thiết kế tối giản này?',
    snippetLines: [
      '# Kiến trúc tối giản kiểu mini-SWE-agent:',
      'while step < max_steps:',
      '    reply = llm(messages)',
      '    out = subprocess.run(extract_bash(reply), shell=True, capture_output=True)',
      '    messages.append({"role": "user", "content": out.stdout + out.stderr})',
    ],
    options: [
      {
        id: 'opt-minimal-wins-and-limits',
        label: 'Loại bỏ nhiễu mô tả công cụ thừa và khai thác trực tiếp sự thành thạo bash của LLM, nhưng mất trạng thái shell giữa các lệnh và khó kiểm soát ngữ cảnh khi phiên chạy quá dài',
        feedback:
          'Chính xác. Tối giản giúp giảm Harness Tax do công cụ rườm rà và rất dễ gỡ lỗi, nhưng subprocess.run độc lập không giữ thư mục cd hay biến môi trường và lịch sử tuyến tính dễ phình to ở tác vụ dài.',
      },
      {
        id: 'opt-bash-keeps-tmux-state',
        label: 'Vì gọi subprocess.run độc lập ở mỗi bước sẽ tự động lưu giữ mãi thư mục cd, biến môi trường và môi trường ảo Python giữa các lượt chạy',
        feedback:
          'Ngược lại, subprocess.run tạo tiến trình con mới hoàn toàn cho mỗi lệnh nên không giữ trạng thái shell; muốn giữ phiên bền bỉ cần cơ chế như tmux trong OpenHands.',
      },
      {
        id: 'opt-need-thirty-edit-tools',
        label: 'Thiết kế này chứng minh mọi coding agent đều bắt buộc phải viết tối thiểu ba mươi công cụ chỉnh sửa tệp tùy chỉnh mới giải được lỗi phần mềm',
        feedback:
          'Điểm ấn tượng của mini-SWE-agent chính là không dùng bất kỳ công cụ chỉnh sửa tệp chuyên biệt nào ngoài bash mà vẫn đạt hiệu năng mạnh mẽ.',
      },
      {
        id: 'opt-linear-never-overflows',
        label: 'Lịch sử tuyến tính nối tiếp vô hạn đảm bảo không bao giờ chạm ngưỡng context window dù agent chạy hàng trăm bước liên tiếp',
        feedback:
          'Chỉ nối thêm mọi đầu ra vào mảng tin nhắn mà không có cắt gọn hay nén ngữ cảnh sẽ sớm gây phình ngữ cảnh hoặc tràn cửa sổ ở các tác vụ dài hạn.',
      },
    ],
    correctOptionId: 'opt-minimal-wins-and-limits',
    notebookId: 'nb-03-frameworks',
    knowledge: {
      title: 'mini-SWE-agent: sức mạnh và ranh giới của harness tối giản cực đoan',
      paragraphs: [
        'mini-SWE-agent cho thấy một bộ khung chỉ khoảng một trăm dòng mã với duy nhất công cụ bash, lịch sử tin nhắn tuyến tính thuần túy và thực thi độc lập qua subprocess.run vẫn có thể đạt kết quả rất cao trên các bài toán kỹ thuật phần mềm thực tế.',
        'Sức mạnh của lối thiết kế này đến từ việc triệt tiêu hoàn toàn độ phình mô tả công cụ: các mô hình ngôn ngữ hiện đại vốn đã rất thành thạo hệ sinh thái dòng lệnh Unix nên không cần hàng chục hàm đọc sửa tệp phức tạp dễ gây sai cú pháp tham số, đồng thời mã nguồn ngắn gọn giúp kỹ sư chẩn đoán lỗi cực nhanh.',
        'Tuy nhiên, sự tối giản này cũng có giới hạn rõ rệt. Vì mỗi lệnh chạy trong một tiến trình subprocess.run tách biệt, trạng thái như thư mục làm việc hiện tại, biến môi trường hay virtualenv không được giữ sang bước sau; và lịch sử tuyến tính không có cơ chế che mờ hay nén sẽ nhanh chóng phình to ở những nhiệm vụ kéo dài.',
      ],
      comparison: {
        leftTitle: 'mini-SWE-agent tối giản',
        leftText:
          'Duy nhất bash qua subprocess.run độc lập, lịch sử tuyến tính khoảng 100 dòng; ít nhiễu công cụ, dễ bảo trì nhưng không giữ trạng thái shell.',
        rightTitle: 'OpenHands đầy đủ trạng thái',
        rightText:
          'Giữ phiên terminal bền bỉ bằng tmux, lưu nhật ký sự kiện JSON bất biến và có bộ phát hiện kẹt lặp sau 4 lượt giống nhau.',
      },
    },
  },
  {
    id: 'pi-harness-case-study',
    regionId: 'frameworks-patterns',
    quizId: 'quiz-r03-4',
    lessonId: 'lesson-patterns-02',
    orderInQuiz: 6,
    shortTitle: 'Case study Pi harness',
    prompt:
      'Trong phân tích kiến trúc thực chiến của Pi harness, tổ hợp quyết định thiết kế nào mô tả chính xác triết lý lõi, cách quản lý ngữ cảnh và đánh đổi an toàn của hệ thống này?',
    snippetLines: [
      'tools_default   = ["read", "write", "edit", "bash"]  # system prompt < 1000 tokens',
      'omitted_in_core = ["sub-agents", "plan_mode", "permission_checks", "todo_list"]',
      'session_history = "tree"  # có thể quay lui và rẽ nhánh từ nút cũ',
      'context_stack   = ["event_log_to_llm", "skill_files", "compaction"]',
    ],
    options: [
      {
        id: 'opt-pi-exact-architecture',
        label: 'Chỉ bật 4 công cụ lõi kèm system prompt dưới 1.000 token, dùng vòng lặp ReAct trên lịch sử dạng cây, quản lý ngữ cảnh bằng event log, skill files và compaction, và chạy nguyên quyền tiến trình không có popup bảo vệ',
        feedback:
          'Chính xác. Pi giữ nhân tối giản để cộng đồng mở rộng theo quy trình riêng, giảm tối đa phình công cụ và chuyển trách nhiệm cô lập an toàn sang môi trường chạy bên ngoài.',
      },
      {
        id: 'opt-pi-heavy-builtin-suite',
        label: 'Tích hợp sẵn trong lõi chế độ lập kế hoạch, hàng loạt sub-agent, danh sách to-do nội bộ và hộp thoại hỏi quyền chi tiết trước từng câu lệnh',
        feedback:
          'Trái ngược hoàn toàn với thiết kế của Pi: đây chính là những tính năng mà Pi chủ đích lược bỏ khỏi lõi để giữ sự tối giản và giao cho tiện ích mở rộng.',
      },
      {
        id: 'opt-pi-linear-no-compaction',
        label: 'Lưu lịch sử bắt buộc dạng danh sách phẳng không thể rẽ nhánh và cấm hoàn toàn việc nén ngữ cảnh hay nạp kỹ năng theo nhu cầu',
        feedback:
          'Pi tổ chức phiên làm việc thành cấu trúc cây cho phép quay lui rẽ nhánh, đồng thời kết hợp event log, progressive disclosure qua skill files và compaction.',
      },
      {
        id: 'opt-pi-auto-sandbox-popups',
        label: 'Chặn toàn bộ công cụ bash mặc định và chỉ cho phép đọc tệp qua một lớp kiểm duyệt quyền nội tại nhiều bước',
        feedback:
          'Pi bật sẵn bash cùng read, write, edit ngay từ mặc định và không có bất kỳ hệ thống hỏi quyền hay lớp bảo vệ nội tại nào.',
      },
    ],
    correctOptionId: 'opt-pi-exact-architecture',
    notebookId: 'nb-03-frameworks',
    knowledge: {
      title: 'Case study Pi: nhân tối giản, lịch sử dạng cây và trách nhiệm an toàn ở lớp ngoài',
      paragraphs: [
        'Pi được xây dựng theo triết lý nhất quán: giữ phần lõi tối giản nhất có thể để người dùng tùy biến qua tiện ích mở rộng thay vì bị trói vào một quy trình cứng nhắc. Vì vậy, Pi chủ đích lược bỏ sub-agent, chế độ lập kế hoạch, danh sách việc cần làm, bash chạy nền và hộp thoại hỏi quyền ra khỏi lõi.',
        'Mặc định Pi chỉ kích hoạt bốn công cụ là read, write, edit và bash với system prompt dưới 1.000 token vì hầu hết thao tác phát triển phần mềm khác đều thực hiện được qua bash. Agent vận hành theo vòng lặp ReAct gọi công cụ JSON trên một lịch sử dạng cây cho phép quay lui rẽ nhánh, kết hợp ba trụ cột quản lý ngữ cảnh gồm chuyển đổi từ event log, tiết lộ dần qua tệp kỹ năng (skill files) và compaction.',
        'Đánh đổi rõ rệt nhất là về bảo mật: Pi thừa hưởng nguyên vẹn quyền của tiến trình khởi chạy mà không có cơ chế xác nhận hay rào chắn nội tại, nên luôn cần đặt trong môi trường cô lập phù hợp khi thao tác trên mã nguồn nhạy cảm.',
      ],
      comparison: {
        leftTitle: 'Lõi tối giản của Pi',
        leftText:
          '4 công cụ (read, write, edit, bash), prompt dưới 1.000 token, lịch sử dạng cây, quản lý ngữ cảnh bằng event log, skill files và compaction.',
        rightTitle: 'Mở rộng và đánh đổi an toàn',
        rightText:
          'Không có sub-agent, plan mode hay popup xin quyền trong lõi; tính năng nâng cao đi qua extension và an toàn thực thi dựa vào sandbox ngoài.',
      },
    },
  },
];
