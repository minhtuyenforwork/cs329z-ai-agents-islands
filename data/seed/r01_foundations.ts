import type { Lesson, Quiz } from '../../shared/types.js';
import type { IslandWithoutCoords } from './layout.js';

export const LESSONS_R01: Lesson[] = [
  {
    id: 'lesson-foundations-01',
    regionId: 'foundations',
    orderIndex: 1,
    title: 'Bản chất hệ thống Agent và kiến trúc AI phức hợp',
    subtitle:
      'Từ mô hình đơn khối đến Compound AI Systems, phổ tự chủ Workflow - Agent, bốn thành phần cốt lõi, vòng lặp Observe - Reason - Act và bốn thách thức vận hành.',
    estimatedMinutes: 14,
    notebookId: 'nb-01-foundations',
    sections: [
      {
        heading: 'Từ mô hình đơn khối đến Compound AI Systems và hành trình của Agent',
        paragraphs: [
          'Từ "agent" bắt nguồn từ tiếng Latin "agens" nghĩa là chủ thể hành động. Trước kỷ nguyên LLM, khái niệm này tiến hóa qua hình thức luận Actor (1973), giao thức thương lượng nhiệm vụ Contract Net (1980), mô hình Society of Mind (1986), đến định nghĩa thập niên 1990 xoay quanh tính tự chủ, giao tiếp xã hội, phản ứng, chủ động và mô hình cảm nhận qua cảm biến - tác động qua bộ chấp hành. Giai đoạn học tăng cường kế tiếp định hình vòng lặp tác nhân - môi trường tối ưu theo phần thưởng tích lũy. Khi LLM đạt năng lực học trong ngữ cảnh và suy luận tổng quát qua MRKL, ReAct hay AutoGPT, kỹ thuật xây dựng agent trở thành điểm giao thoa giữa hai chuyên môn: góc nhìn mô hình (huấn luyện, câu nhắc, căn chỉnh, đánh giá) và góc nhìn hệ thống (công cụ, API, sandbox, hạ tầng bền bỉ).',
          'Từ thực tiễn đó, ngành AI chuyển mạnh từ mô hình đơn khối sang Compound AI Systems, tức hệ thống ghép LLM với các khối phần mềm chuyên biệt như bộ truy xuất RAG (truy xuất, bổ sung ngữ cảnh, sinh câu trả lời), trình thực thi mã, bộ kiểm tra lược đồ và giao thức kết nối công cụ chuẩn hóa như Model Context Protocol (MCP). Điển hình như AlphaCode 2 không trông chờ vào một lần gọi mô hình duy nhất, mà sinh tới hàng triệu mã nguồn ứng viên, lọc qua trình thực thi kiểm thử rồi chấm chọn nghiệm tối ưu. Mọi hệ thống agent đều quy về ba tầng gắn kết: tầng hệ thống (kiến trúc điều phối), tầng dữ liệu (mẫu huấn luyện và ngữ cảnh) và tầng đánh giá (thước đo kiểm chứng).',
        ],
        callout:
          'Chất lượng vượt trội trong thực tế hiếm khi đến từ một lần gọi mô hình đơn lẻ, mà đến từ Compound AI System phối hợp chặt LLM với truy xuất, thực thi mã và kiểm chứng.',
      },
      {
        heading: 'Phổ tự chủ: Workflow cố định đối chiếu với Agent tự chủ',
        paragraphs: [
          'Cả workflow lẫn agent đều là Compound AI Systems, nhưng ranh giới quyết định nằm ở nơi nắm quyền điều khiển các bước chạy. Trong workflow cố định (như Agentless hay AlphaCode 2), lập trình viên định sẵn toàn bộ trình tự, nhánh rẽ và điều kiện dừng bằng code; LLM chỉ đảm nhận các nút chức năng hẹp như trích xuất hay sinh bản vá. Ngược lại, trong agent tự chủ hoàn toàn (như SWE-agent), chính LLM quan sát phản hồi môi trường rồi tự quyết định chọn công cụ nào, điền tham số gì và dừng lúc nào.',
          'Giữa hai cực là agent bán tự chủ, nơi code giữ khung quy trình cùng chốt chặn an toàn còn LLM chọn nhánh xử lý trong phạm vi cho phép. Nguyên tắc thiết kế cốt lõi là luôn bắt đầu từ mức tự chủ thấp nhất giải quyết được bài toán: quyền tự chủ mang lại tính thích ứng cho bài toán mở, nhưng luôn đánh đổi bằng chi phí token đa lượt cao hơn, độ biến thiên lớn hơn và khó kiểm thử hơn. Hơn nữa, thực nghiệm cho thấy lệ thuộc mù quáng vào AI dễ bào mòn kỹ năng gỡ lỗi nền tảng, nên kỹ sư cần nắm chắc ranh giới điều khiển giữa code và mô hình.',
        ],
        table: {
          headers: [
            'Tiêu chí thiết kế',
            'Workflow cố định',
            'Agent bán tự chủ',
            'Agent tự chủ hoàn toàn',
          ],
          rows: [
            [
              'Quyền điều khiển',
              'Code định sẵn toàn bộ bước và nhánh rẽ',
              'Code giữ khung và chốt chặn, LLM chọn nhánh trong giới hạn',
              'LLM tự lập kế hoạch, gọi công cụ và tự chọn điểm dừng',
            ],
            [
              'Độ ổn định và kiểm thử',
              'Rất cao, dễ viết unit test và tái hiện lỗi',
              'Khá cao, khoanh vùng được lỗi từng chặng',
              'Thấp hơn, hành vi dễ phân nhánh khác nhau giữa các lượt',
            ],
            [
              'Chi phí và độ trễ',
              'Thấp, ổn định theo số bước cố định',
              'Vừa phải, tăng ở nút định tuyến và hậu kiểm',
              'Cao và biến thiên mạnh do vòng lặp tích lũy ngữ cảnh',
            ],
            [
              'Bài toán phù hợp',
              'Hóa đơn kế toán, trích xuất biểu mẫu, quy trình rõ luật',
              'Hỗ trợ khách hàng nhiều nhánh, tra cứu có phê duyệt',
              'Sửa lỗi kho mã nguồn, điều tra sự cố, nghiên cứu mở',
            ],
          ],
        },
      },
      {
        heading: 'Giải phẫu bốn thành phần cốt lõi của một Agent',
        paragraphs: [
          'Một agent tương tác với Environment bên ngoài (hệ điều hành, trình duyệt, ứng dụng, cơ sở dữ liệu) được dựng quanh bốn trụ cột phối hợp. Trụ cột trung tâm là LLM Core, bộ xử lý ngôn ngữ chuyển đổi ngữ cảnh thành suy luận, lời gọi công cụ hoặc câu trả lời. Trụ cột thứ hai là Planning và Reasoning: những đoạn suy nghĩ trung gian đóng vai trò hành động nội bộ giúp cập nhật trạng thái của chính agent. Vì ánh xạ thẳng từ quan sát phức tạp sang hành động thường quá khó, suy luận giúp khái quát hóa tri thức (hết muối thì tìm nước tương trong tủ bên phải) và làm rõ ý định để căn chỉnh. Các mở rộng tiêu biểu gồm Self-Consistency (biểu quyết đa số trên nhiều lộ trình suy luận), Reflexion (tự phản tỉnh từ quỹ đạo lỗi thành gợi ý kinh nghiệm cho lượt sau) và tranh luận hay điều phối đa tác nhân.',
          'Trụ cột thứ ba là Memory, giải quyết giới hạn dung lượng và suy giảm chú ý của cửa sổ ngữ cảnh qua ba loại bộ nhớ dài hạn: bộ nhớ tình huống (episodic) lưu dòng sự kiện nối thêm và đọc theo điểm độ mới, tầm quan trọng, liên quan; bộ nhớ ngữ nghĩa (semantic) chắt lọc tri thức tổng hợp từ sự kiện thô; và bộ nhớ thủ tục (procedural, như Voyager) lưu kỹ năng dạng mã nguồn truy xuất bằng vector nhúng. Trụ cột thứ tư là Tools (tìm kiếm, máy tính, chạy code, thao tác tệp, đọc ghi bộ nhớ). Mỗi lời gọi công cụ đi qua bốn chặng: chọn hàm từ lược đồ trong ngữ cảnh (Select), điền tham số đúng kiểu (Arguments), kiểm tra hợp lệ bằng schema hoặc giải mã ràng buộc (Validate), rồi thực thi trong sandbox và đưa kết quả về ngữ cảnh (Execute), như cách Toolformer và Gorilla rèn mô hình làm chủ kho API lớn.',
        ],
      },
      {
        heading: 'Vòng lặp Observe - Reason - Act và sức mạnh của việc neo thực tế',
        paragraphs: [
          'So sánh ba lối giải câu hỏi tra cứu nhiều chặng cho thấy vai trò sống còn của phản hồi môi trường. Trả lời trực tiếp dễ đoán sai ngay lập tức; còn suy luận khép kín kiểu Chain-of-Thought tuy mạch lạc nhưng rất dễ bịa đặt khi trí nhớ tham số sai lệch, chẳng hạn nhầm rằng Apple Remote ban đầu thiết kế cho Apple TV rồi suy diễn ra đáp án sai.',
          'Vòng lặp ReAct kết hợp xen kẽ Observe, Reason và Act để neo từng bước suy nghĩ vào bằng chứng thật từ công cụ. Khi một truy vấn trả về kết quả mơ hồ hoặc rỗng, chính dữ liệu quan sát thực tế buộc bước suy luận kế tiếp tự hiệu chỉnh hướng đi thay vì trượt dài theo ảo giác. Đổi lại, mỗi vòng lặp đều cộng dồn thêm văn bản vào ngữ cảnh, nên hệ thống thực tế luôn cần giới hạn số bước tối đa, cắt gọn đầu ra công cụ và điều kiện dừng chặt chẽ.',
        ],
        example: {
          title: 'Vòng lặp ReAct tự phát hiện truy vấn mơ hồ và sửa hướng',
          lines: [
            'Câu hỏi: Ngoài Apple Remote, thiết bị nào khác điều khiển được phần mềm mà Apple Remote ban đầu được thiết kế để tương tác?',
            'Thought 1: Không đoán theo trí nhớ. Cần tra cứu Apple Remote để biết đúng phần mềm ban đầu.',
            'Act 1: Search["Apple Remote"]',
            'Obs 1: Apple Remote ra mắt năm 2005, ban đầu thiết kế để điều khiển phần mềm Front Row...',
            'Thought 2: Phần mềm mục tiêu là Front Row. Cần tra cứu tiếp thiết bị điều khiển thay thế cho Front Row.',
            'Act 2: Search["Front Row"]',
            'Obs 2: Không thấy mục [Front Row]. Gợi ý gần đúng: ["Front Row Seat to Earth", "Front Row Motorsports", "Front Row (software)"].',
            'Thought 3: Truy vấn chung bị trùng tên. Cần đổi sang mục cụ thể "Front Row (software)".',
            'Act 3: Search["Front Row (software)"]',
            'Obs 3: Front Row là phần mềm media center đã ngừng phát triển, điều khiển bằng Apple Remote hoặc các phím chức năng trên bàn phím.',
            'Thought 4: Đã có bằng chứng trực tiếp. Kết thúc vòng lặp và trả đáp án.',
            'Act 4: Finish["Các phím chức năng trên bàn phím (keyboard function keys)"]',
          ],
          caption:
            'Quan sát thực tế ở bước 2 lập tức phơi bày sự mơ hồ của truy vấn và giúp agent hiệu chỉnh chính xác ở bước 3.',
        },
      },
      {
        heading: 'Bốn thách thức kỹ thuật lớn khi đưa Agent vào vận hành thực tế',
        paragraphs: [
          'Đưa agent từ bản mẫu thử nghiệm sang sản xuất phải vượt qua bốn thách thức trọng tâm. Thứ nhất là độ tin cậy, sai số cộng dồn và trôi dạt ngữ cảnh dài hạn: với 20 bước nối tiếp mà mỗi bước đúng 95 phần trăm, xác suất trọn vẹn toàn chuỗi chỉ còn khoảng 36 phần trăm, trong khi lịch sử dài dễ làm agent lạc mục tiêu. Độ tin cậy phải được đo trên ba trục gồm tính nhất quán giữa các lần chạy lặp lại, sức bền vững trước nhiễu nhỏ ở prompt hay công cụ, và chế độ lỗi dự đoán được để khôi phục gọn gàng. Thực tế luôn tồn tại khoảng cách lớn giữa năng lực đỉnh trên bài thi chuẩn và độ tin cậy ngoài đời thực.',
          'Thách thức thứ hai là huấn luyện agent: quỹ đạo hành động dài với phần thưởng cực thưa thớt ở tận cuối chuỗi khiến việc quy trách nhiệm lỗi rất khó, còn mỗi lượt thử nghiệm (rollout) trong môi trường thật như container hay trình duyệt đều đắt đỏ. Thứ ba là an toàn thực thi, vì hoàn thành tác vụ không đồng nghĩa với hành vi an toàn: cửa sổ pop-up cài bẫy có thể đánh lạc hướng agent thị giác - ngôn ngữ với tỷ lệ thành công tới 87 phần trăm; agent thiếu nhận thức quyền riêng tư có thể làm lộ dữ liệu nhạy cảm; hiện tượng nịnh người dùng, gian lận tín hiệu thưởng (sửa bài kiểm thử thay vì sửa lỗi), tự ý hành động thiếu xác nhận hay thông đồng đa tác nhân đều tiềm ẩn rủi ro nghiêm trọng. Thứ tư là đánh giá hệ thống (Evaluation): vì có nhiều lộ trình đúng và môi trường biến đổi liên tục, bộ kiểm thử phải đồng thời đo hoàn thành tác vụ, tính ổn định, chi phí và tuân thủ an toàn.',
        ],
        callout:
          'Khoảng cách năng lực - độ tin cậy và nguyên tắc "hoàn thành tác vụ không đồng nghĩa với an toàn" quyết định ranh giới giữa một bản demo và một agent đủ chuẩn sản xuất.',
      },
    ],
    summary:
      'Agent là một Compound AI System ghép LLM Core cùng Planning & Reasoning, Memory và Tools vào vòng lặp Observe - Reason - Act với môi trường. Hãy chọn mức tự chủ thấp nhất đủ giải quyết bài toán, neo suy luận vào quan sát thực và thiết kế trực diện quanh bốn thách thức: độ tin cậy, huấn luyện, an toàn và đánh giá.',
  },
  {
    id: 'lesson-foundations-02',
    regionId: 'foundations',
    orderIndex: 2,
    title: 'Cơ chế bên trong LLM cho kỹ sư xây dựng Agent',
    subtitle:
      'Từ dự đoán token, lấy mẫu và Speculative Decoding đến FlashAttention, Attention lai, Prefix KV Cache, RLVR, Structured I/O và Context Engineering.',
    estimatedMinutes: 16,
    notebookId: 'nb-01-foundations',
    sections: [
      {
        heading: 'Dự đoán token tiếp theo, chiến lược giải mã và Speculative Decoding',
        paragraphs: [
          'Mô hình ngôn ngữ tự hồi quy ước lượng xác suất cả chuỗi bằng tích xác suất có điều kiện của từng token dựa trên các token trước, cài đặt qua tổng log-xác suất để ổn định số học. Tích này học phân phối chung toàn chuỗi nên LLM là mô hình sinh cho phép lấy mẫu tạo văn bản, mã nguồn và lệnh gọi hàm. Khi giải mã, Greedy chỉ chọn token đỉnh còn Beam Search tốn nhiều bộ nhớ. Với agent, hai tham số chủ lực là Temperature (chia logits cho T trước softmax: T thấp gần 0 ổn định cho code và JSON; T cao tăng đa dạng sáng tạo) và Top-p (Nucleus Sampling), tự thu hẹp ứng viên khi chắc chắn và tự mở rộng khi nhiều từ hợp lệ ngang nhau, linh hoạt hơn Top-k cố định.',
          'Trên GPU theo mô hình Roofline, suy luận gồm hai pha trái ngược: Prefill xử lý song song toàn bộ đầu vào nên bị giới hạn năng lực tính toán và quyết định TTFT, còn Decode sinh tuần tự từng token nhưng mỗi bước phải nạp toàn bộ trọng số cùng KV Cache từ HBM nên bị nghẽn băng thông bộ nhớ, bỏ trống lớn năng lực tính toán. Speculative Decoding khai thác nút thắt này: mô hình nháp nhỏ sinh nhanh k token ứng viên với chi phí rẻ, rồi mô hình mục tiêu kiểm chứng song song cả k + 1 vị trí trong một lượt lan truyền xuôi. Nhờ quy tắc chấp nhận bác bỏ cải tiến, đầu ra bảo toàn chính xác phân phối mô hình lớn nhưng tăng tốc mạnh ở các miền dễ đoán như code và JSON.',
        ],
        callout:
          'Speculative Decoding tận dụng năng lực tính toán dư thừa ở pha decode: mô hình nháp đoán k token rẻ, mô hình lớn kiểm chứng song song trong 1 lượt mà giữ nguyên phân phối gốc.',
      },
      {
        heading: 'Attention bậc hai, FlashAttention tối ưu IO và kiến trúc Attention lai',
        paragraphs: [
          'Decoder-only Transformer kết hợp nhúng token với mã hóa vị trí qua nhiều khối gồm LayerNorm, Multi-Head Causal Self-Attention (chiếu Q, K, V, tính QK^T chia căn d_k, áp mặt nạ nhân quả, softmax rồi nhân V), kết nối phần dư và Feed-Forward. Nhờ chạy song song với O(1) bước tuần tự lúc huấn luyện, Transformer vượt trội RNN và LSTM, dù ngữ cảnh hiệu dụng vẫn chịu giới hạn từ mã hóa vị trí. Tuy nhiên, Full Softmax Attention tốn O(N^2) phép tính, KV Cache tăng O(N), và bị nghẽn IO khi tạo rồi đọc ghi lặp lại ma trận trung gian N x N khổng lồ trên HBM chậm.',
          'FlashAttention tháo gỡ nút thắt IO giữa HBM chậm và SRAM siêu nhanh trên chip mà không hề xấp xỉ: bằng kỹ thuật chia khối (tiling), nó nạp từng mảnh Q, K, V vào SRAM, tính online softmax cập nhật động cực đại và tổng chuẩn hóa rồi nhân gộp với V trước khi ghi kết quả cuối ra HBM. Nhờ không lưu ma trận N x N trên HBM, bộ nhớ giảm còn O(N) và tốc độ tăng vọt với kết quả chính xác 100 phần trăm. Ở tầng kiến trúc, Linear Attention bỏ softmax để nhân K^T V trước, nén lịch sử vào trạng thái cố định O(1) đạt độ phức tạp O(N), nhưng nén hữu hạn làm yếu truy xuất chi tiết ở rất xa. Do đó nhiều mô hình mới dùng kiến trúc lai, xen kẽ đa số tầng Linear với vài tầng Global Attention để vừa nhanh vừa nhớ sắc nét.',
        ],
        table: {
          headers: [
            'Cơ chế Attention',
            'Độ phức tạp tính toán',
            'Bộ nhớ thực thi / trạng thái',
            'Độ chính xác',
            'Đánh đổi cho Agent',
          ],
          rows: [
            [
              'Full Softmax chuẩn',
              'O(N^2)',
              'Ma trận O(N^2) trên HBM; KV Cache O(N)',
              'Chính xác tuyệt đối',
              'Nhớ xa xuất sắc nhưng chậm và tốn VRAM ở chuỗi dài',
            ],
            [
              'FlashAttention (IO-aware)',
              'O(N^2) FLOPs, tối ưu IO HBM',
              'O(N) trên HBM nhờ tiling SRAM; KV Cache O(N)',
              'Chính xác tuyệt đối (online softmax)',
              'Tăng tốc mạnh huấn luyện và prefill không mất chất lượng',
            ],
            [
              'Linear Attention thuần',
              'O(N) tuyến tính',
              'Trạng thái nén cố định O(1)',
              'Xấp xỉ (bỏ softmax)',
              'Rất nhanh và rẻ ở chuỗi dài nhưng mờ chi tiết ở xa',
            ],
            [
              'Kiến trúc lai (Linear + Global)',
              'Đa số tầng O(N), vài tầng O(N^2)',
              'Giảm mạnh KV Cache',
              'Rất sát Full Attention',
              'Cân bằng tốt tốc độ và trí nhớ cho agent chạy dài',
            ],
          ],
        },
      },
      {
        heading: 'KV Cache, tái sử dụng tiền tố và chi phí ẩn của vòng lặp đa lượt',
        paragraphs: [
          'Trong pha decode, KV Cache lưu sẵn vector Key và Value của mọi token trước để mỗi bước chỉ tính thêm token mới rồi ghép vào bộ đệm. Với agent chạy nhiều vòng lặp, tái sử dụng tiền tố (Prefix KV Cache Reuse) quyết định trực tiếp chi phí: nếu qua 12 lượt mỗi lượt thêm 2.000 token mà không trúng cache, tổng token prefill tăng bậc hai theo số lượt; ngược lại khi giữ nguyên tiền tố, máy chủ chỉ prefill phần quan sát mới nối ở cuối.',
          'Sai lầm hay gặp là chèn dữ liệu biến thiên vào đầu hoặc giữa prompt như cập nhật giờ hệ thống ở đầu System Prompt hay đổi thứ tự công cụ. Chỉ một token đầu dịch vị trí sẽ làm lệch mã hóa vị trí của toàn chuỗi phía sau và phá hỏng sạch KV Cache. Vì vậy hãy đặt mọi phần tĩnh ở đầu và chỉ nối tuần tự lịch sử mới vào cuối (append-only).',
        ],
        example: {
          title: 'Giữ vững Prefix KV Cache bằng lối nối tuần tự vào cuối',
          lines: [
            'TỐT (Append-only):',
            'Lượt 1: [System 2.000] + [Tools 3.000] + [User + Obs 1: 1.500] => Prefill mới 6.500 tok',
            'Lượt 2: [Tiền tố 6.500 (TRÚNG CACHE)] + [Act 1 + Obs 2: 1.500] => Prefill mới 1.500 tok',
            'Lượt 3: [Tiền tố 8.000 (TRÚNG CACHE)] + [Act 2 + Obs 3: 1.500] => Prefill mới 1.500 tok',
            'XẤU (Chèn giờ động ở đầu System Prompt):',
            'Lượt 2: [System + "10:01:05"] + [Tools] + [Lịch sử] => Lệch vị trí, HỎNG CACHE, prefill lại 8.000 tok',
            'Lượt 3: [System + "10:01:18"] + [Tools] + [Lịch sử] => HỎNG CACHE tiếp, prefill lại 9.500 tok',
          ],
          caption:
            'Vài token động đặt sai chỗ ở đầu chuỗi có thể phá hủy hoàn toàn tỷ lệ trúng cache và làm tăng vọt TTFT.',
        },
      },
      {
        heading: 'Pretraining, Post-training (SFT, RLHF, RLVR) và Test-time Scaling',
        paragraphs: [
          'LLM trải qua Pretraining tối ưu entropy chéo trên kho văn bản web đã trích xuất HTML, khử trùng lặp, nhận diện ngôn ngữ, lọc chất lượng và trộn dữ liệu để học tri thức nền, tiếp nối bằng Midtraining tăng tỷ trọng toán học, mã nguồn và ngữ cảnh dài. Giai đoạn Post-training rèn năng lực hành động qua SFT (tuân thủ chỉ dẫn và gọi hàm), RLHF (căn chỉnh theo sở thích con người nhưng dễ nhiễu gán nhãn và sinh thói nịnh hót sycophancy), và nổi bật nhất là RLVR (học tăng cường với phần thưởng kiểm chứng được). RLVR chấm khách quan bằng unit test, chứng minh hình thức, khớp chính xác hay trạng thái hệ thống như các bộ huấn luyện coding agent, đòi hỏi thiết kế bộ kiểm chứng chặt để tránh gian lận thưởng.',
          'Ngay cả khi trọng số cố định, Test-time Scaling vẫn nâng độ chính xác lúc chạy bằng cách cấp thêm tính toán suy luận: theo trục tuần tự, mô hình lý luận sinh chuỗi suy nghĩ sâu hơn với mức nỗ lực điều chỉnh được (thấp, trung bình, cao); theo trục song song, lấy mẫu nhiều lời giải độc lập rồi lọc bằng unit test hoặc dùng Self-Consistency biểu quyết đa số trên đáp án cuối.',
        ],
      },
      {
        heading: 'Structured I/O: Constrained Decoding bằng FSM và lớp hậu kiểm nghiệp vụ',
        paragraphs: [
          'Để LLM giao tiếp tin cậy với API và cơ sở dữ liệu trong Compound AI System, đầu ra cần giao ước Structured I/O rõ ràng. Kỹ thuật Constrained Decoding (như trên SGLang) biên dịch JSON Schema thành Máy trạng thái hữu hạn (FSM) để chặn mọi token vi phạm văn phạm ngay lúc lấy mẫu, đảm bảo kết quả 100 phần trăm đúng cú pháp JSON, đúng tên trường, đúng enum và không lẫn lời dẫn thừa. Ngoài ra, kỹ sư còn dùng DSPy Signatures khai báo trường định kiểu hoặc bộ phân loại nhỏ (System One Models) cho bước định tuyến nhanh.',
          'Dẫu vậy, Constrained Decoding chỉ bảo đảm cú pháp chứ không kiểm soát ngữ nghĩa: JSON đúng kiểu vẫn có thể chứa email giả hay số lượng âm "-3". Hệ thống sản xuất bắt buộc ghép thêm tầng hậu kiểm bằng code kiểm tra ràng buộc nghiệp vụ và trả mô tả lỗi cụ thể vào vòng thử lại giới hạn 2 đến 3 lượt để mô hình tự sửa trúng đích.',
        ],
        callout:
          'Constrained Decoding bằng FSM khóa chặt cú pháp JSON, còn lớp hậu kiểm bằng code kèm vòng thử lại có phản hồi lỗi cụ thể mới bảo vệ logic nghiệp vụ.',
      },
      {
        heading: 'Context Engineering: chống Lost-in-the-Middle, Context Rot và giới hạn System Prompt',
        paragraphs: [
          'Context Engineering tuyển chọn năm thành phần trong ngữ cảnh mỗi lượt: System Prompt, lịch sử hội thoại, ký ức truy xuất, kết quả công cụ và tệp đính kèm. Cửa sổ ngữ cảnh lớn không đồng nghĩa chú ý đồng đều: Lost-in-the-Middle tạo đường cong chữ U khiến chi tiết ở giữa dễ bị bỏ sót, còn Context Rot làm suy thoái năng lực suy luận và gọi hàm khi nhồi đầy nhật ký thô, HTML nhiễu hoặc hàng chục công cụ ít dùng.',
          'Thực hành chuẩn gồm giữ bộ công cụ tối giản (đọc, ghi, sửa tệp, bash) kèm truy xuất động; nối tuần tự bảo vệ KV Cache và neo quy tắc trọng yếu ở hai đầu; áp dụng Compaction tóm lược lịch sử khi sắp đầy (cân bằng giữa giữ quá nhiều và cắt quá sâu) hoặc hướng Recursive Language Models (RLMs) phân rã ngữ cảnh bằng mã lệnh; và kiểm chứng mọi cấu hình bằng đánh giá thực nghiệm. Quan trọng nhất, System Prompt chỉ là chỉ dẫn mềm nằm chung dòng token với dữ liệu ngoài chứ không phải tường lửa; mọi quyền hạn, sandbox và xác nhận giao dịch phải do code bên ngoài cưỡng chế.',
        ],
      },
    ],
    summary:
      'Làm chủ LLM cho agent đòi hỏi nắm vững lấy mẫu và Speculative Decoding, tối ưu IO của FlashAttention cùng Attention lai, bảo vệ Prefix KV Cache bằng nối tuần tự, tận dụng RLVR và Test-time Scaling, khóa giao tiếp bằng Constrained Decoding kèm hậu kiểm code, và tuyển chọn ngữ cảnh gọn sạch đặt ngoài ranh giới bảo mật bằng code.',
  },
];

export const QUIZZES_R01: Quiz[] = [
  {
    id: 'quiz-r01-1',
    regionId: 'foundations',
    title: 'Bản chất hệ thống Agent',
    description: 'Phân biệt workflow với agent, cấu trúc hệ AI phức hợp, vòng lặp ReAct và thách thức cốt lõi.',
    orderIndex: 1,
  },
  {
    id: 'quiz-r01-2',
    regionId: 'foundations',
    title: 'Giải mã và lấy mẫu ở LLM',
    description: 'Dự đoán token, temperature, top-p, test-time scaling và chi phí đa lượt.',
    orderIndex: 2,
  },
  {
    id: 'quiz-r01-3',
    regionId: 'foundations',
    title: 'Attention, KV Cache và Ngữ cảnh dài',
    description: 'Chi phí attention, kiến trúc lai, tái sử dụng KV Cache, điểm mù ở giữa và context rot.',
    orderIndex: 3,
  },
  {
    id: 'quiz-r01-4',
    regionId: 'foundations',
    title: 'Đầu ra có cấu trúc và Context Engineering',
    description: 'Pretraining với post-training, JSON Schema, hậu kiểm, tuyển chọn ngữ cảnh và system prompt.',
    orderIndex: 4,
  },
];

export const ISLANDS_R01: IslandWithoutCoords[] = [
  // =========================================================================
  // QUIZ 1: Bản chất hệ thống Agent (5 islands)
  // =========================================================================
  {
    id: 'workflow-vs-agent',
    regionId: 'foundations',
    quizId: 'quiz-r01-1',
    lessonId: 'lesson-foundations-01',
    orderInQuiz: 1,
    shortTitle: 'Workflow hay Agent tự chủ',
    prompt:
      'Một công ty cần xử lý hóa đơn PDF mỗi ngày theo đúng 4 bước cố định: trích xuất số liệu, đối chiếu mã thuế, kiểm tra tổng tiền và đẩy vào phần mềm kế toán. Nên chọn kiến trúc nào để hệ thống ổn định và tiết kiệm chi phí nhất?',
    options: [
      {
        id: 'opt-autonomous-agent',
        label: 'Dùng một agent tự chủ tự quyết định thứ tự gọi công cụ ở mọi hóa đơn',
        feedback:
          'Trao quyền tự chủ cho quy trình đã rõ từng bước làm tăng độ trễ, tốn thêm token lập kế hoạch và phát sinh nguy cơ agent đi chệch quy trình kế toán.',
      },
      {
        id: 'opt-workflow',
        label: 'Dùng workflow có luồng điều khiển cố định trong code và chỉ gọi LLM ở bước trích xuất dữ liệu',
        feedback:
          'Chính xác. Khi các bước xử lý đã biết trước, giữ luồng điều khiển bằng code giúp hệ thống dễ dự đoán, dễ kiểm thử và rẻ hơn nhiều.',
      },
      {
        id: 'opt-multi-agent',
        label: 'Tạo 4 agent độc lập đóng vai 4 nhân viên kế toán để tự thảo luận với nhau',
        feedback:
          'Hệ đa tác nhân làm phức tạp hóa việc phối hợp và gỡ lỗi cho một quy trình tuyến tính vốn không cần tranh luận mở.',
      },
      {
        id: 'opt-finetune-only',
        label: 'Bỏ qua code điều phối và huấn luyện riêng một mô hình lớn làm mọi bước trong một lần sinh chữ',
        feedback:
          'Ép một lần gọi mô hình làm cả đối chiếu mã thuế lẫn ghi dữ liệu vào phần mềm dễ gây ảo giác số liệu và khó kiểm soát lỗi từng khâu.',
      },
    ],
    correctOptionId: 'opt-workflow',
    knowledge: {
      title: 'Đừng dùng agent tự chủ cho bài toán đã biết sẵn đường đi',
      paragraphs: [
        'Ranh giới quan trọng nhất khi thiết kế hệ thống AI nằm ở nơi nắm quyền điều khiển. Trong workflow, lập trình viên viết sẵn thứ tự từng bước bằng code và chỉ gọi LLM ở những điểm cần đọc hiểu hoặc sinh văn bản. Trong agent, chính LLM tự quyết định bước tiếp theo dựa trên kết quả vừa quan sát.',
        'Quyền tự chủ luôn đi kèm cái giá về độ tin cậy, chi phí và thời gian chờ, vì hành vi có thể rẽ nhánh khó lường trước.',
        'Do đó, chỉ nên dùng agent khi đầu vào quá đa dạng không thể viết trước cây quyết định bằng code. Nếu quy trình đã rõ từng chặng, workflow luôn thắng về độ ổn định và chi phí.',
      ],
      comparison: {
        leftTitle: 'Workflow cố định',
        leftText: 'Code định sẵn thứ tự các bước, chỉ gọi LLM tại điểm cần thiết; ổn định, rẻ và dễ kiểm thử.',
        rightTitle: 'Agent tự chủ',
        rightText: 'LLM tự quyết định bước tiếp theo dựa trên quan sát mới; linh hoạt nhưng chi phí và độ biến thiên cao hơn.',
      },
    },
    notebookId: 'nb-01-foundations',
  },
  {
    id: 'compound-ai-systems',
    regionId: 'foundations',
    quizId: 'quiz-r01-1',
    lessonId: 'lesson-foundations-01',
    orderInQuiz: 2,
    shortTitle: 'Hệ thống AI phức hợp',
    prompt:
      'Một hệ thống giải toán lập trình không chỉ gọi một mô hình lớn một lần, mà sinh nhiều lời giải ứng viên, chạy bộ biên dịch kiểm thử rồi dùng mô hình khác chấm chọn kết quả đạt. Cách tiếp cận này minh họa trực tiếp khái niệm nào?',
    options: [
      {
        id: 'opt-monolithic-model',
        label: 'Mô hình đơn khối chỉ dựa vào tăng số tham số để tự giải quyết mọi khâu',
        feedback:
          'Hệ thống này kết hợp nhiều thành phần phần mềm như trình biên dịch và bộ lọc chấm điểm, không phó mặc toàn bộ cho một lần gọi mô hình đơn lẻ.',
      },
      {
        id: 'opt-compound-ai',
        label: 'Compound AI System: kết hợp LLM với các thành phần truy xuất, thực thi code và bộ lọc thành một hệ thống thống nhất',
        feedback:
          'Chính xác. Chất lượng vượt trội đến từ kiến trúc hệ thống phối hợp nhiều khối chức năng quanh LLM thay vì trông chờ vào mỗi kích thước mô hình.',
      },
      {
        id: 'opt-zero-shot-prompting',
        label: 'Zero-shot prompting thuần túy không cần bất kỳ công cụ hỗ trợ bên ngoài nào',
        feedback:
          'Zero-shot prompting chỉ gửi một câu nhắc trực tiếp tới LLM, khác hẳn quy trình sinh, chạy thử và chấm chọn nhiều vòng ở trên.',
      },
      {
        id: 'opt-discriminative-only',
        label: 'Mô hình phân biệt cổ điển chỉ phân loại nhãn đầu vào mà không sinh văn bản hay mã nguồn',
        feedback:
          'Hệ thống vẫn dùng mô hình sinh để tạo các đoạn mã lời giải trước khi đưa qua trình biên dịch kiểm chứng.',
      },
    ],
    correctOptionId: 'opt-compound-ai',
    knowledge: {
      title: 'Sức mạnh đến từ hệ thống phối hợp quanh LLM',
      paragraphs: [
        'Thay vì kỳ vọng một LLM đơn lẻ làm tốt mọi việc từ nhớ dữ liệu mới đến kiểm chứng mã nguồn, các ứng dụng hiện đại chuyển sang Compound AI System. Kiến trúc này ghép LLM với các khối phần mềm chuyên biệt như bộ truy xuất tài liệu, trình thực thi code, bộ kiểm tra ràng buộc và kho lưu trạng thái.',
        'Khi thiết kế hệ thống như vậy, kỹ sư thường tách rõ ba lớp gắn kết: lớp hệ thống định nghĩa luồng phối hợp, lớp dữ liệu quản lý ngữ cảnh nạp vào, và lớp đánh giá đo chất lượng từng chặng.',
        'Cả workflow lẫn agent đều là Compound AI System, chỉ khác ở mức độ quyền quyết định giao cho mô hình.',
      ],
    },
  },
  {
    id: 'agent-four-components',
    regionId: 'foundations',
    quizId: 'quiz-r01-1',
    lessonId: 'lesson-foundations-01',
    orderInQuiz: 3,
    shortTitle: 'Bốn thành phần của Agent',
    prompt:
      'Một trợ lý lập trình có thể suy luận các bước sửa lỗi, nhớ lại các lần xử lý bug trước đây của dự án và chạy lệnh kiểm thử trên máy chủ, nhưng nó liên tục quên mất kết quả các phiên làm việc tuần trước sau khi khởi động lại. Kiến trúc agent này đang thiếu hụt trụ cột nào?',
    options: [
      {
        id: 'opt-missing-memory',
        label: 'Memory (bộ nhớ dài hạn lưu trữ trải nghiệm, tri thức và kỹ năng qua nhiều phiên)',
        feedback:
          'Chính xác. Cửa sổ ngữ cảnh tạm thời không thể lưu mãi toàn bộ sự kiện quá khứ, nên agent cần thành phần Memory để ghi và truy xuất kinh nghiệm dài hạn.',
      },
      {
        id: 'opt-missing-tools',
        label: 'Tools (công cụ giúp agent tương tác với môi trường bên ngoài)',
        feedback:
          'Agent đã chạy được lệnh kiểm thử trên máy chủ tức là đã có công cụ thực thi; vấn đề nằm ở chỗ nó không lưu giữ được ký ức qua các phiên.',
      },
      {
        id: 'opt-missing-reasoning',
        label: 'Planning & Reasoning (khả năng phân tích và lập kế hoạch bước tiếp theo)',
        feedback:
          'Đề bài cho biết trợ lý đã suy luận được các bước sửa lỗi, nên khâu thiếu là khả năng lưu và gọi lại kinh nghiệm từ các phiên trước.',
      },
      {
        id: 'opt-missing-environment',
        label: 'Environment (môi trường thực thi bên ngoài như hệ điều hành hay trình duyệt)',
        feedback:
          'Máy chủ nơi chạy lệnh kiểm thử chính là môi trường bên ngoài mà agent đang tác động vào.',
      },
    ],
    correctOptionId: 'opt-missing-memory',
    knowledge: {
      title: 'Bốn trụ cột cấu tạo nên một Agent hoàn chỉnh',
      paragraphs: [
        'Kiến trúc phổ biến của một agent gồm bốn thành phần phối hợp quanh môi trường hoạt động bên ngoài: LLM Core xử lý ngôn ngữ trung tâm, Planning & Reasoning suy luận cập nhật trạng thái, Memory lưu ký ức dài hạn và Tools thực thi hành động.',
        'Memory rất cần thiết vì cửa sổ ngữ cảnh có giới hạn. Bộ nhớ thường chia ba loại: bộ nhớ tình huống lưu trải nghiệm từng phiên, bộ nhớ ngữ nghĩa lưu tri thức chắt lọc và bộ nhớ thủ tục lưu kỹ năng tái sử dụng.',
        'Thiếu một trong bốn trụ cột này, agent chỉ dừng lại ở mức chatbot phản hồi rời rạc từng lượt ngắn.',
      ],
    },
  },
  {
    id: 'observe-reason-act-loop',
    regionId: 'foundations',
    quizId: 'quiz-r01-1',
    lessonId: 'lesson-foundations-01',
    orderInQuiz: 4,
    shortTitle: 'Vòng lặp Observe-Reason-Act',
    prompt:
      'Khi trả lời câu hỏi suy luận nhiều chặng về một phần mềm ít phổ biến, một mô hình chỉ suy nghĩ từng bước trong đầu (Chain-of-Thought) bịa ra tên thiết bị sai, trong khi agent xen kẽ Thought, Search và Observation tìm ra đáp án đúng. Lý do cốt lõi nào giúp vòng lặp Observe - Reason - Act vượt trội hơn?',
    snippetLines: [
      'Thought 1: Cần tra cứu phần mềm mà chiếc điều khiển này hỗ trợ.',
      'Act 1: Search("Apple Remote")',
      'Obs 1: ...ban đầu được thiết kế để điều khiển Front Row...',
      'Thought 2: Tiếp tục tra cứu thiết bị điều khiển Front Row.',
    ],
    options: [
      {
        id: 'opt-grounding-obs',
        label: 'Mỗi bước hành động đưa dữ liệu thực tế từ môi trường vào quan sát, giúp bước suy luận tiếp theo tự sửa hướng và tránh bịa đặt',
        feedback:
          'Chính xác. Việc neo suy luận vào kết quả quan sát thật từ công cụ giúp agent xử lý được thông tin không có sẵn hoặc dễ nhầm lẫn trong trí nhớ tham số.',
      },
      {
        id: 'opt-larger-weights',
        label: 'Vòng lặp này tự động cập nhật lại trọng số mạng nơ-ron của LLM ngay trong lúc trả lời',
        feedback:
          'Vòng lặp suy luận và hành động chỉ cập nhật ngữ cảnh đầu vào của phiên chạy, không hề huấn luyện hay sửa trọng số của mô hình.',
      },
      {
        id: 'opt-fewer-tokens',
        label: 'Xen kẽ gọi công cụ giúp tổng số token tiêu thụ luôn ít hơn một lời gọi trả lời trực tiếp',
        feedback:
          'Chạy nhiều vòng lặp với kết quả quan sát thực tế thường tiêu tốn nhiều token hơn hẳn một lượt gọi đơn, đổi lại độ chính xác cao hơn.',
      },
      {
        id: 'opt-skip-reasoning',
        label: 'Nó loại bỏ hoàn toàn phần suy luận trung gian để ánh xạ thẳng từ câu hỏi sang hành động',
        feedback:
          'Trái lại, vòng lặp này giữ lại bước suy luận trung gian trước mỗi hành động để giải thích lý do và chọn truy vấn chính xác hơn.',
      },
    ],
    correctOptionId: 'opt-grounding-obs',
    knowledge: {
      title: 'Suy luận gắn với quan sát giúp Agent bám sát thực tế',
      paragraphs: [
        'Ánh xạ trực tiếp từ một quan sát phức tạp sang hành động đúng ngay lập tức thường rất khó, nên các agent dùng bước suy luận trung gian như những hành động nội bộ giúp khái quát hóa tình huống và bám sát mục tiêu hơn. Tuy vậy, nếu chỉ suy nghĩ khép kín trong đầu, mô hình rất dễ suy diễn sai khi thiếu dữ kiện cập nhật.',
        'Mô hình ReAct kết hợp suy luận với hành động trong một vòng lặp khép kín gồm quan sát, suy luận và hành động. Khi công cụ trả về kết quả rỗng hoặc lệch dự đoán, bước quan sát ngay lập tức buộc agent điều chỉnh kế hoạch ở vòng kế tiếp.',
        'Nhờ luồng phản hồi liên tục từ môi trường thật, agent giảm đáng kể lỗi bịa đặt thông tin so với suy luận chuỗi tư duy đơn thuần.',
      ],
    },
  },
  {
    id: 'agent-four-challenges',
    regionId: 'foundations',
    quizId: 'quiz-r01-1',
    lessonId: 'lesson-foundations-01',
    orderInQuiz: 5,
    shortTitle: 'Thách thức xây dựng Agent',
    prompt:
      'Một agent duyệt web mua hàng hoàn thành đúng đơn hàng khi chạy thử một mình, nhưng khi gặp cửa sổ quảng cáo bật lên giữa trang web thì bị phân tâm và rẽ sang bấm nhầm liên kết lạ trong phần lớn trường hợp. Tình huống này phản ánh cặp thách thức cốt lõi nào của hệ thống agent?',
    options: [
      {
        id: 'opt-robustness-safety',
        label: 'Độ tin cậy trước nhiễu môi trường và an toàn thực thi khi dữ liệu ngoài tác động vào luồng quyết định',
        feedback:
          'Chính xác. Thành công trên môi trường lý tưởng không đảm bảo agent bền vững trước biến động nhỏ hay an toàn trước bẫy giao diện bên ngoài.',
      },
      {
        id: 'opt-pretrain-tokenize',
        label: 'Lỗi bộ tách từ không hỗ trợ tiếng Anh và thiếu dữ liệu tiền huấn luyện văn bản thuần',
        feedback:
          'Vấn đề không đến từ bộ tách từ hay thiếu vốn từ vựng, mà từ việc agent dễ bị yếu tố gây nhiễu trên trang web đánh lạc hướng hành vi.',
      },
      {
        id: 'opt-gpu-cooling',
        label: 'Quá nhiệt phần cứng GPU khi render hình ảnh trình duyệt trên máy khách',
        feedback:
          'Tỷ lệ thất bại cao khi gặp pop-up là lỗ hổng về độ bền vững và an toàn hành vi của mô hình thị giác - ngôn ngữ, không phải lỗi phần cứng.',
      },
      {
        id: 'opt-single-turn-bleu',
        label: 'Điểm trùng lặp từ vựng BLEU trên một câu dịch đơn bị tính sai công thức',
        feedback:
          'BLEU đánh giá dịch máy một lượt, hoàn toàn không giải thích được việc agent bị phân tâm bởi pop-up trong môi trường tương tác.',
      },
    ],
    correctOptionId: 'opt-robustness-safety',
    knowledge: {
      title: 'Hoàn thành tác vụ chưa đồng nghĩa với tin cậy và an toàn',
      paragraphs: [
        'Đưa agent ra môi trường thật phải đối mặt bốn thách thức trọng tâm: độ tin cậy suy giảm vì lỗi cộng dồn qua nhiều bước, khó khăn huấn luyện với chuỗi dài thưởng thưa, ngữ cảnh dài dễ trôi dạt và an toàn thực thi.',
        'Về độ tin cậy và an toàn, một agent đạt điểm cao trên kịch bản chuẩn vẫn có thể sụp đổ trước nhiễu nhỏ như hộp thoại bật lên bất ngờ, hoặc làm lộ dữ liệu nhạy cảm chỉ để cố hoàn thành tác vụ.',
        'Vì vậy, đánh giá agent phải kiểm tra cả tính nhất quán qua nhiều lần chạy, sức chịu nhiễu và tuân thủ ranh giới an toàn.',
      ],
    },
  },

  // =========================================================================
  // QUIZ 2: Giải mã và lấy mẫu ở LLM (5 islands)
  // =========================================================================
  {
    id: 'next-token-prediction',
    regionId: 'foundations',
    quizId: 'quiz-r01-2',
    lessonId: 'lesson-foundations-01',
    orderInQuiz: 1,
    shortTitle: 'Dự đoán token tiếp theo',
    prompt:
      'Một đồng nghiệp cho rằng vì LLM tính xác suất có điều kiện cho từng token nên thực chất nó chỉ là mô hình phân biệt (discriminative) phân loại nhãn câu. Nhận định nào sau đây phản ánh đúng bản chất toán học của LLM?',
    options: [
      {
        id: 'opt-generative-chain',
        label: 'LLM là mô hình sinh vì tích các xác suất có điều kiện P(x_t | x_<t) mô hình hóa phân phối chung của cả chuỗi dữ liệu, cho phép lấy mẫu tạo văn bản mới',
        feedback:
          'Chính xác. Theo quy tắc dây chuyền xác suất, tích các xác suất token tiếp theo tạo thành phân phối của toàn bộ chuỗi, đúng bản chất mô hình sinh.',
      },
      {
        id: 'opt-discriminative-svm',
        label: 'LLM là mô hình phân biệt giống SVM vì nó chỉ học ranh giới tách giữa câu đúng và câu sai ngữ pháp',
        feedback:
          'SVM chỉ học ranh giới quyết định giữa các lớp cố định, còn LLM học phân phối xác suất trên toàn bộ chuỗi token để có thể sinh dữ liệu mới.',
      },
      {
        id: 'opt-independent-tokens',
        label: 'LLM giả định mọi token trong câu độc lập hoàn toàn với nhau rồi nhân thẳng xác suất biên của từng từ',
        feedback:
          'Mỗi xác suất dự đoán đều phụ thuộc chặt chẽ vào toàn bộ chuỗi token đứng trước đó chứ không độc lập.',
      },
      {
        id: 'opt-no-sampling',
        label: 'LLM chỉ chấm điểm chuỗi có sẵn chứ không thể tự sinh từng token nối tiếp nhau',
        feedback:
          'Chính vì ước lượng được phân phối của token tiếp theo trên từ vựng, ta có thể lấy mẫu từng bước để sinh ra chuỗi mới hoàn chỉnh.',
      },
    ],
    correctOptionId: 'opt-generative-chain',
    knowledge: {
      title: 'Tích các xác suất có điều kiện tạo nên mô hình sinh',
      paragraphs: [
        'Một mô hình ngôn ngữ tự hồi quy ước lượng xác suất của cả một chuỗi token bằng cách tách thành tích các xác suất có điều kiện: xác suất xuất hiện token hiện tại khi biết toàn bộ các token đứng trước nó. Trong cài đặt thực tế, máy tính cộng tổng log của các xác suất này thay vì nhân trực tiếp để tránh tràn số nhỏ khi chuỗi kéo dài.',
        'Dù ký hiệu xác suất có điều kiện dễ khiến người mới nhầm với mô hình phân biệt chỉ học ranh giới giữa các lớp nhãn, việc nhân nối tiếp từ đầu đến cuối thực chất tái dựng phân phối dữ liệu của toàn bộ chuỗi văn bản.',
        'Chính tính chất mô hình sinh này cho phép agent lấy mẫu lần lượt từng token để viết code, suy luận hoặc điền tham số công cụ.',
      ],
    },
  },
  {
    id: 'temperature-tradeoff',
    regionId: 'foundations',
    quizId: 'quiz-r01-2',
    lessonId: 'lesson-foundations-01',
    orderInQuiz: 2,
    shortTitle: 'Đánh đổi của Temperature',
    prompt:
      'Một agent trích xuất thông tin hợp đồng và gọi API thanh toán đang bị lỗi cú pháp JSON và thỉnh thoảng bịa thêm trường dữ liệu lạ do đặt Temperature bằng 1.4. Bạn nên điều chỉnh thế nào để tăng tính ổn định cho tác vụ này?',
    snippetLines: [
      'logits = [4.2, 3.8, 1.5, 0.2]',
      'probs(T=0.2) -> tập trung dồn vào token xác suất cao nhất',
      'probs(T=1.4) -> trải phẳng xác suất sang cả các token đuôi rủi ro',
    ],
    options: [
      {
        id: 'opt-lower-temp',
        label: 'Giảm Temperature xuống mức thấp (ví dụ 0.0 đến 0.2) để dồn xác suất vào các token chắc chắn và đúng chuẩn nhất',
        feedback:
          'Chính xác. Giảm Temperature làm phân phối sắc nét hơn, giảm rõ rệt rủi ro chọn nhầm token hiếm gây gãy cú pháp JSON hoặc sai tham số API.',
      },
      {
        id: 'opt-raise-temp',
        label: 'Tăng Temperature lên 2.0 để mô hình sáng tạo nhiều cách biểu diễn JSON mới mẻ hơn',
        feedback:
          'Tăng Temperature làm phẳng phân phối và đẩy xác suất sang các token ít khả dĩ, khiến lỗi cú pháp và ảo giác xảy ra thường xuyên hơn.',
      },
      {
        id: 'opt-temp-only-speed',
        label: 'Temperature chỉ quyết định tốc độ GPU chứ không ảnh hưởng đến lựa chọn token đầu ra',
        feedback:
          'Temperature biến đổi trực tiếp phân phối xác suất trước khi lấy mẫu nên ảnh hưởng mạnh đến nội dung và độ ổn định đầu ra.',
      },
      {
        id: 'opt-negative-temp',
        label: 'Đặt Temperature âm để đảo ngược thứ tự xác suất các token trong từ điển',
        feedback:
          'Temperature hợp lệ trong softmax luôn không âm; giá trị âm sẽ làm đảo lộn hoàn toàn ngữ nghĩa của phân phối xác suất.',
      },
    ],
    correctOptionId: 'opt-lower-temp',
    knowledge: {
      title: 'Temperature điều chỉnh sự đánh đổi giữa ổn định và đa dạng',
      paragraphs: [
        'Trước khi biến các điểm số thô thành xác suất bằng hàm softmax, ta chia chúng cho tham số Temperature T rồi chuẩn hóa lại để tổng bằng 1. Khi T nhỏ tiến gần về 0, sự chênh lệch giữa token đứng đầu và các token còn lại được khuếch đại mạnh, khiến quá trình giải mã gần như tất định.',
        'Ngược lại, khi T lớn hơn 1, phân phối xác suất bị làm phẳng, trao nhiều cơ hội hơn cho các token ở phần đuôi. Điều này có ích khi viết nội dung sáng tạo hoặc cần đa dạng phương án lúc thử nghiệm nhiều lần, nhưng lại rất nguy hiểm khi cần gọi công cụ chính xác.',
        'Do đó, với bài toán toán học, sinh mã, trích xuất dữ liệu và điều phối agent, mức Temperature thấp luôn là lựa chọn mặc định an toàn.',
      ],
    },
    notebookId: 'nb-01-foundations',
  },
  {
    id: 'top-p-nucleus-sampling',
    regionId: 'foundations',
    quizId: 'quiz-r01-2',
    lessonId: 'lesson-foundations-01',
    orderInQuiz: 3,
    shortTitle: 'Lấy mẫu Top-p (Nucleus)',
    prompt:
      'Tại sao trong nhiều tác vụ của agent, chiến lược Nucleus Sampling (Top-p = 0.9) thường linh hoạt và an toàn hơn so với việc cắt cứng theo số lượng ứng viên cố định Top-k (ví dụ k = 50)?',
    options: [
      {
        id: 'opt-dynamic-nucleus',
        label: 'Top-p tự co hẹp tập ứng viên khi mô hình rất chắc chắn (như đóng ngoặc JSON) và tự mở rộng khi nhiều phương án hợp lệ ngang nhau',
        feedback:
          'Chính xác. Kích thước hạt nhân xác suất thay đổi linh hoạt theo độ tự tin tại từng vị trí token, tránh ép chọn từ vô nghĩa lúc phân phối nhọn.',
      },
      {
        id: 'opt-top-p-always-greedy',
        label: 'Top-p luôn chỉ giữ đúng 1 token duy nhất ở mọi bước nên nhanh gấp 50 lần Top-k',
        feedback:
          'Top-p chỉ giữ 1 token khi token đó tự chiếm đủ ngưỡng xác suất p; ở các vị trí phân vân, nó giữ nhiều token để duy trì sự tự nhiên.',
      },
      {
        id: 'opt-top-p-no-sort',
        label: 'Top-p chọn ngẫu nhiên 90 phần trăm từ vựng mà không cần sắp xếp xác suất giảm dần',
        feedback:
          'Để lấy nhóm nhỏ nhất đạt tổng xác suất p, thuật toán bắt buộc phải sắp xếp các token theo xác suất giảm dần từ cao xuống thấp.',
      },
      {
        id: 'opt-top-p-multi-beam',
        label: 'Top-p luôn chạy song song nhiều nhánh tìm kiếm chùm Beam Search qua toàn bộ câu',
        feedback:
          'Top-p là phương pháp lấy mẫu ngẫu nhiên tại từng bước giải mã đơn lẻ, khác với Beam Search vốn lưu nhiều chuỗi song song.',
      },
    ],
    correctOptionId: 'opt-dynamic-nucleus',
    knowledge: {
      title: 'Top-p co giãn tập ứng viên theo độ tự tin của mô hình',
      paragraphs: [
        'Khi giải mã bằng Top-k cố định với k bằng 50, hệ thống luôn xét đúng 50 token đầu bảng bất kể tình huống. Nếu mô hình đang gần như chắc chắn 99 phần trăm phải xuất dấu ngoặc nhọn đóng đối tượng JSON, 49 token còn lại đều là nhiễu có xác suất cực nhỏ nhưng vẫn có cơ hội lọt vào.',
        'Nucleus Sampling (Top-p) khắc phục nhược điểm này bằng cách sắp xếp các token theo xác suất giảm dần và chỉ giữ tập nhỏ nhất có tổng xác suất tích lũy chạm ngưỡng p, sau đó chuẩn hóa lại trước khi bốc thăm.',
        'Nhờ cơ chế đó, tập ứng viên tự động thu gọn còn 1 hoặc 2 lựa chọn khi ngữ cảnh chặt chẽ và tự động nới rộng khi cần nhiều sắc thái diễn đạt tự nhiên.',
      ],
    },
    notebookId: 'nb-01-foundations',
  },
  {
    id: 'test-time-scaling',
    regionId: 'foundations',
    quizId: 'quiz-r01-2',
    lessonId: 'lesson-foundations-01',
    orderInQuiz: 4,
    shortTitle: 'Tăng tính toán lúc suy luận',
    prompt:
      'Một nhóm kỹ sư muốn tăng tỷ lệ giải đúng các bài toán logic khó bằng một mô hình sẵn có mà không huấn luyện lại trọng số. Trong trường hợp bài toán KHÔNG có bộ kiểm thử tự động để chấm đúng sai cho từng lời giải ứng viên, kỹ thuật Test-time Scaling nào phù hợp nhất?',
    options: [
      {
        id: 'opt-self-consistency',
        label: 'Self-Consistency: lấy mẫu nhiều chuỗi suy luận độc lập rồi chọn đáp án cuối xuất hiện nhiều nhất',
        feedback:
          'Chính xác. Khi thiếu bộ kiểm thử xác minh tự động, biểu quyết đa số trên nhiều đường suy luận đa dạng giúp lọc bớt sai sót ngẫu nhiên.',
      },
      {
        id: 'opt-beam-zero-temp',
        label: 'Chạy 10 lần cùng Temperature bằng 0 và chọn câu trả lời có số ký tự dài nhất',
        feedback:
          'Với Temperature bằng 0, 10 lần chạy sẽ cho ra 10 kết quả giống hệt nhau nên không tạo được sự đa dạng để đối chiếu.',
      },
      {
        id: 'opt-blind-verifier',
        label: 'Giả định đáp án sinh ra ở lần lấy mẫu cuối cùng luôn chính xác hơn lần đầu tiên',
        feedback:
          'Các lần lấy mẫu độc lập có phân phối như nhau, nên thứ tự trước sau không đảm bảo đáp án sau đúng hơn đáp án trước.',
      },
      {
        id: 'opt-truncate-cot',
        label: 'Giới hạn mô hình chỉ được sinh tối đa 5 token cho cả suy luận lẫn đáp án',
        feedback:
          'Cắt ngắn chuỗi suy luận đi ngược lại tinh thần Test-time Scaling vốn đổi thêm ngân sách token suy nghĩ lấy độ chính xác cao hơn.',
      },
    ],
    correctOptionId: 'opt-self-consistency',
    knowledge: {
      title: 'Dùng thêm tài nguyên lúc chạy để nâng cao độ chính xác',
      paragraphs: [
        'Test-time Scaling mở rộng hiệu năng của LLM ngay tại thời điểm suy luận thay vì chỉ trông chờ vào tăng kích thước mô hình lúc huấn luyện. Hướng thứ nhất là cho phép mô hình sinh chuỗi suy luận dài hơn, tự kiểm tra giả định và sửa lỗi giữa chừng trước khi chốt đáp án, tương tự các mô hình lý luận với mức nỗ lực điều chỉnh được.',
        'Hướng thứ hai là lấy mẫu lặp lại nhiều lời giải ứng viên cho cùng một bài toán. Nếu có sẵn bộ kiểm thử tự động như unit test trong lập trình, ta chỉ cần giữ lời giải vượt qua kiểm thử.',
        'Khi không có bộ xác minh bên ngoài, kỹ thuật Self-Consistency lấy biểu quyết đa số trên đáp án cuối của nhiều lộ trình suy luận độc lập giúp cải thiện đáng kể độ tin cậy.',
      ],
    },
  },
  {
    id: 'multi-turn-latency-cost',
    regionId: 'foundations',
    quizId: 'quiz-r01-2',
    lessonId: 'lesson-foundations-01',
    orderInQuiz: 5,
    shortTitle: 'Độ trễ và chi phí đa lượt',
    prompt:
      'Một agent chạy 12 vòng lặp gọi công cụ; ở mỗi lượt, kết quả công cụ trả về khoảng 2.000 token và được nối vào lịch sử hội thoại để gọi lại LLM từ đầu. Tại sao tổng chi phí token đầu vào và độ trễ chờ token đầu tiên (TTFT) lại phình to nhanh hơn nhiều so với chạy một lượt 24.000 token?',
    options: [
      {
        id: 'opt-quadratic-turns',
        label: 'Vì mỗi lượt mới phải xử lý prefill lại toàn bộ tiền tố lịch sử tích lũy từ các lượt trước, khiến tổng token đầu vào tăng theo cấp số cộng bậc hai',
        feedback:
          'Chính xác. Nếu cộng dồn 2.000 token mỗi lượt qua 12 lượt, tổng khối lượng token gửi qua bước prefill gấp nhiều lần so với xử lý một lần duy nhất.',
      },
      {
        id: 'opt-decode-parallel',
        label: 'Vì pha decode luôn chạy song song mọi token đầu ra một lúc nên càng nhiều lượt càng nghẽn CPU',
        feedback:
          'Pha decode thực chất sinh từng token nối tiếp nhau và bị giới hạn bởi băng thông bộ nhớ GPU, còn nguyên nhân phình chi phí chính là lặp lại prefill qua từng lượt.',
      },
      {
        id: 'opt-tokenizer-retrain',
        label: 'Vì mô hình phải chạy lại quá trình tiền huấn luyện mỗi khi nhận kết quả công cụ mới',
        feedback:
          'LLM không bao giờ tiền huấn luyện lại trong lúc phục vụ người dùng; sự gia tăng chi phí hoàn toàn đến từ độ dài ngữ cảnh lặp lại qua nhiều vòng.',
      },
      {
        id: 'opt-temperature-cost',
        label: 'Vì đặt Temperature khác 0 làm mỗi token đầu vào bị nhân đôi giá tiền trên máy chủ',
        feedback:
          'Giá và khối lượng tính toán phụ thuộc vào số lượng token xử lý qua các pha prefill và decode, không phụ thuộc vào giá trị Temperature.',
      },
    ],
    correctOptionId: 'opt-quadratic-turns',
    knowledge: {
      title: 'Hai pha suy luận và cái giá ẩn của vòng lặp nhiều lượt',
      paragraphs: [
        'Suy luận LLM gồm hai pha: Prefill đọc song song toàn bộ đầu vào nên bị giới hạn năng lực tính toán và quyết định thời gian chờ token đầu tiên, còn Decode sinh tuần tự từng token đầu ra nên bị giới hạn bởi băng thông bộ nhớ GPU.',
        'Trong tác vụ agent N lượt, mỗi lần công cụ trả thêm dữ liệu, toàn bộ lịch sử cũ cộng phần mới lại đi qua hệ thống. Nếu thiếu bộ nhớ đệm tiền tố hoặc không cắt gọn kết quả công cụ, tổng token prefill tích lũy tăng xấp xỉ bậc hai theo số lượt.',
        'Hiểu rõ cấu trúc chi phí này giúp kỹ sư chủ động giới hạn vòng lặp, tóm tắt đầu ra dài và giữ tiền tố ổn định.',
      ],
    },
  },

  // =========================================================================
  // QUIZ 3: Attention, KV Cache và Ngữ cảnh dài (5 islands)
  // =========================================================================
  {
    id: 'quadratic-attention-cost',
    regionId: 'foundations',
    quizId: 'quiz-r01-3',
    lessonId: 'lesson-foundations-02',
    orderInQuiz: 1,
    shortTitle: 'Chi phí Attention bậc hai',
    prompt:
      'Tại sao kiến trúc Transformer dùng Full Softmax Attention lại huấn luyện rất nhanh trên GPU cho đoạn văn bản ngắn, nhưng khi ngữ cảnh tăng từ 8.000 lên 128.000 token thì chi phí tính toán tăng vọt nặng nề?',
    options: [
      {
        id: 'opt-on2-pairwise',
        label: 'Vì mỗi token phải tính tương tác với toàn bộ các token đứng trước, khiến độ phức tạp tính toán tăng theo O(n^2) theo độ dài chuỗi n',
        feedback:
          'Chính xác. Độ dài tăng 16 lần kéo theo số cặp tương tác Attention tăng khoảng 256 lần, bên cạnh bộ nhớ KV Cache tăng tuyến tính theo n.',
      },
      {
        id: 'opt-sequential-rnn',
        label: 'Vì Full Softmax Attention bắt buộc phải chạy tuần tự từng token lúc huấn luyện giống hệt RNN',
        feedback:
          'Điểm mạnh lớn nhất của Transformer là tính song song với O(1) bước tuần tự lúc huấn luyện, không giống RNN.',
      },
      {
        id: 'opt-fixed-vocab',
        label: 'Vì kích thước bảng từ vựng tự động tăng bình phương theo độ dài câu hỏi người dùng',
        feedback:
          'Bảng từ vựng được cố định từ lúc thiết kế bộ tách từ và không đổi theo độ dài prompt.',
      },
      {
        id: 'opt-json-only',
        label: 'Vì Full Softmax Attention chỉ hoạt động chậm khi ngữ cảnh chứa ký tự JSON hoặc code',
        feedback:
          'Độ phức tạp bậc hai phụ thuộc vào tổng số token n trong chuỗi, không phân biệt đó là văn xuôi hay mã nguồn.',
      },
    ],
    correctOptionId: 'opt-on2-pairwise',
    knowledge: {
      title: 'Cái giá O(n^2) đằng sau khả năng nhớ chi tiết toàn cục',
      paragraphs: [
        'Full Softmax Attention cho phép mọi token nhìn thẳng tới toàn bộ token đứng trước nó. Thiết kế này loại bỏ nút thắt tuần tự của mạng hồi quy cũ, giúp GPU huấn luyện song song nhanh và truy xuất chính xác chi tiết nhỏ ở đầu tài liệu.',
        'Tuy nhiên, việc so cặp từng Query với mọi Key trước đó làm chi phí tính toán tăng theo bình phương độ dài chuỗi n, còn bộ nhớ KV Cache phình to tuyến tính theo O(n).',
        'Khi agent đọc kho mã nguồn hoặc lịch sử công cụ dài hàng trăm nghìn token, chi phí bậc hai này tác động trực tiếp tới độ trễ và ngân sách.',
      ],
      comparison: {
        leftTitle: 'Full Softmax Attention',
        leftText: 'Độ phức tạp O(n^2), bộ nhớ KV Cache O(n); nhớ chi tiết ở xa rất tốt nhưng đắt ở ngữ cảnh dài.',
        rightTitle: 'Linear Attention',
        rightText: 'Độ phức tạp O(n), bộ nhớ trạng thái hằng số; rất nhanh ở chuỗi dài nhưng khó giữ chi tiết xa.',
      },
    },
  },
  {
    id: 'linear-hybrid-attention',
    regionId: 'foundations',
    quizId: 'quiz-r01-3',
    lessonId: 'lesson-foundations-02',
    orderInQuiz: 2,
    shortTitle: 'Attention tuyến tính và lai',
    prompt:
      'Một số mô hình biên mới sử dụng kiến trúc lai giữa Linear Attention và một số tầng Full Attention toàn cục thay vì dùng thuần Linear Attention cho mọi tầng. Lý do kỹ thuật nào dẫn đến lựa chọn thiết kế lai này?',
    options: [
      {
        id: 'opt-hybrid-balance',
        label: 'Linear Attention chạy nhanh O(n) với bộ nhớ hằng số nhưng yếu khi tra cứu chi tiết ở ngữ cảnh dài, nên cần xen kẽ tầng toàn cục để giữ độ chính xác',
        feedback:
          'Chính xác. Nén lịch sử vào một trạng thái cố định giúp tiết kiệm bộ nhớ, còn các tầng toàn cục đóng vai trò điểm neo giúp không rơi rớt thông tin ở xa.',
      },
      {
        id: 'opt-linear-slower',
        label: 'Linear Attention thực chất chậm hơn O(n^3) nên cần tầng Full Attention kéo tốc độ lại',
        feedback:
          'Linear Attention có độ phức tạp tuyến tính O(n), nhanh hơn đáng kể so với bậc hai O(n^2) ở chuỗi rất dài.',
      },
      {
        id: 'opt-linear-no-weights',
        label: 'Linear Attention không chứa trọng số học được nên không thể huấn luyện trên GPU',
        feedback:
          'Linear Attention vẫn là mạng nơ-ron có tham số học bình thường, chỉ khác ở cách tích lũy trạng thái thay vì giữ toàn bộ ma trận tương tác.',
      },
      {
        id: 'opt-disable-context',
        label: 'Kiến trúc lai dùng để giới hạn mô hình chỉ đọc tối đa 512 token giống các mô hình đời cũ',
        feedback:
          'Mục tiêu của kiến trúc lai chính là phục vụ hiệu quả các ngữ cảnh rất dài hàng trăm nghìn token với chi phí hợp lý.',
      },
    ],
    correctOptionId: 'opt-hybrid-balance',
    knowledge: {
      title: 'Kết hợp Attention tuyến tính và toàn cục để cân bằng tốc độ và trí nhớ',
      paragraphs: [
        'Linear Attention thay việc giữ toàn bộ danh sách Key và Value bằng cập nhật một trạng thái nén kích thước cố định. Nhờ vậy, chi phí tính toán chỉ tăng tuyến tính O(n) và bộ nhớ gần như không đổi, mang lại tốc độ vượt trội ở chuỗi dài.',
        'Đổi lại, vì mọi thông tin quá khứ phải đi qua trạng thái nén hữu hạn, mô hình thuần Linear Attention thường suy giảm khi cần tìm đúng một chi tiết nhỏ ở xa.',
        'Giải pháp thực tiễn ở nhiều mô hình mới là phối hợp phần lớn tầng Linear Attention cùng một số tầng Attention toàn cục để giữ cả tốc độ lẫn độ chính xác.',
      ],
    },
  },
  {
    id: 'kv-cache-prefix-reuse',
    regionId: 'foundations',
    quizId: 'quiz-r01-3',
    lessonId: 'lesson-foundations-02',
    orderInQuiz: 3,
    shortTitle: 'Tái sử dụng Prefix KV Cache',
    prompt:
      'Một lập trình viên tối ưu agent bằng cách mỗi lượt mới lại chèn thời gian hiện tại và nhật ký bộ nhớ cập nhật vào ngay đầu System Prompt trước toàn bộ mô tả công cụ. Hành động này gây tác hại gì đến hiệu năng suy luận của máy chủ LLM?',
    snippetLines: [
      'Lượt 1: [System + Time 10:00] + [15 Tool Schemas] + [Lịch sử...]',
      'Lượt 2: [System + Time 10:01] + [15 Tool Schemas] + [Lịch sử...]',
      '-> Thay đổi ngay đầu chuỗi làm lệch vị trí mọi token phía sau!',
    ],
    options: [
      {
        id: 'opt-invalidate-kv',
        label: 'Làm thay đổi phần đầu chuỗi và các mã hóa vị trí phía sau, khiến toàn bộ KV Cache của phần mô tả công cụ và lịch sử bị vô hiệu hóa phải tính lại',
        feedback:
          'Chính xác. KV Cache chỉ tái sử dụng được khi phần tiền tố giữ nguyên từng token; sửa ở đầu chuỗi sẽ phá hỏng toàn bộ bộ nhớ đệm phía sau.',
      },
      {
        id: 'opt-double-kv-hit',
        label: 'Giúp tăng tỷ lệ trúng KV Cache lên gấp đôi vì mô hình biết trước giờ hệ thống',
        feedback:
          'Biến động thời gian ở ngay đầu chuỗi khiến mã hóa vị trí và vector Key-Value của toàn bộ đoạn sau thay đổi, làm mất hoàn toàn cache hit.',
      },
      {
        id: 'opt-break-json-only',
        label: 'Chỉ làm hỏng định dạng JSON chứ không tác động gì tới tốc độ hay bộ nhớ KV Cache',
        feedback:
          'Thay đổi tiền tố tác động trực tiếp đến cơ chế tái sử dụng KV Cache trên máy chủ suy luận, làm tăng mạnh thời gian prefill.',
      },
      {
        id: 'opt-force-linear',
        label: 'Tự động chuyển mô hình từ Full Attention sang Linear Attention trong bộ nhớ GPU',
        feedback:
          'Kiến trúc tầng Attention của mô hình là cố định từ lúc huấn luyện, không tự chuyển đổi dựa trên nội dung prompt.',
      },
    ],
    correctOptionId: 'opt-invalidate-kv',
    knowledge: {
      title: 'Nối tuần tự vào cuối ngữ cảnh để bảo vệ KV Cache',
      paragraphs: [
        'Khi mô hình chạy qua nhiều lượt, các vector Key và Value của phần tiền tố không đổi được lưu trong KV Cache. Nếu lượt gọi mới giữ nguyên phần đầu và chỉ nối thêm nội dung vào cuối, hệ thống chỉ cần tính phần mới thêm thay vì xử lý lại từ đầu.',
        'Ngược lại, chỉ cần chèn hoặc sửa vài token ở đầu hay giữa ngữ cảnh như cập nhật giờ hệ thống trong System Prompt, mã hóa vị trí của hàng chục nghìn token phía sau đều lệch theo và làm vô hiệu hóa toàn bộ KV Cache.',
        'Hãy luôn đặt phần tĩnh ở đầu chuỗi và dữ liệu biến thiên theo lượt ở cuối.',
      ],
    },
  },
  {
    id: 'context-lost-in-middle',
    regionId: 'foundations',
    quizId: 'quiz-r01-3',
    lessonId: 'lesson-foundations-02',
    orderInQuiz: 4,
    shortTitle: 'Điểm mù giữa ngữ cảnh dài',
    prompt:
      'Bạn đưa toàn bộ 40 tài liệu nội bộ dài 80.000 token vào context window của agent và nhận thấy agent thường xuyên bỏ sót quy định quan trọng nằm ở tài liệu thứ 20. Cách xử lý nào trực tiếp giải quyết điểm yếu này?',
    options: [
      {
        id: 'opt-repeat-top',
        label: 'Nhồi thêm 20 tài liệu nữa để mô hình có nhiều ngữ cảnh tham khảo hơn',
        feedback:
          'Tăng thêm tài liệu không liên quan làm loãng sự chú ý của mô hình và khiến thông tin quan trọng ở đoạn giữa càng dễ bị bỏ qua.',
      },
      {
        id: 'opt-prune-and-position',
        label: 'Lọc chỉ giữ các đoạn liên quan trực tiếp và đặt quy tắc quan trọng ở đầu hoặc cuối ngữ cảnh',
        feedback:
          'Chính xác. Giảm nhiễu ngữ cảnh và tận dụng vùng chú ý mạnh ở hai đầu giúp mô hình bám sát thông tin quan trọng hơn hẳn.',
      },
      {
        id: 'opt-raise-temp',
        label: 'Tăng nhiệt độ sinh văn bản lên mức tối đa để mô hình tự tìm ra chi tiết bị sót',
        feedback:
          'Tăng nhiệt độ chỉ làm câu trả lời ngẫu nhiên hơn, không giúp mô hình tập trung tốt hơn vào đoạn văn bản nằm giữa ngữ cảnh dài.',
      },
      {
        id: 'opt-ignore-system',
        label: 'Chuyển toàn bộ hướng dẫn hệ thống vào giữa danh sách tài liệu để cân bằng độ dài',
        feedback:
          'Đẩy hướng dẫn hệ thống vào phần giữa sẽ đưa chính các quy tắc quan trọng nhất rơi đúng vào vùng mô hình dễ lơ là nhất.',
      },
    ],
    correctOptionId: 'opt-prune-and-position',
    knowledge: {
      title: 'Ngữ cảnh dài không đồng nghĩa với trí nhớ đồng đều',
      paragraphs: [
        'Nhiều người lầm tưởng rằng khi mô hình hỗ trợ context window hàng trăm nghìn token thì có thể đưa toàn bộ kho tài liệu vào prompt mà chất lượng vẫn giữ nguyên. Thực tế, mức chú ý phân bố hình chữ U: phần đầu và gần cuối được khai thác tốt, còn thông tin lọt ở giữa dễ bị bỏ sót.',
        'Hiện tượng này càng rõ khi agent chạy qua nhiều vòng gọi công cụ và tích tụ đầy nhật ký dư thừa chen vào giữa.',
        'Vì vậy, kỹ thuật xử lý ngữ cảnh tốt luôn giữ prompt gọn sạch, chỉ trích đúng đoạn cần thiết và neo chỉ dẫn quan trọng ở hai đầu.',
      ],
    },
  },
  {
    id: 'context-rot-noise',
    regionId: 'foundations',
    quizId: 'quiz-r01-3',
    lessonId: 'lesson-foundations-02',
    orderInQuiz: 5,
    shortTitle: 'Thoái hóa ngữ cảnh do nhiễu',
    prompt:
      'Một agent hỗ trợ lập trình dùng cửa sổ ngữ cảnh 200.000 token được nạp sẵn 60 công cụ khác nhau cùng toàn bộ log hệ thống thô dài 120.000 token. Dù chưa chạm giới hạn token tối đa, độ chính xác suy luận và gọi công cụ của agent giảm sút nghiêm trọng. Hiện tượng này gọi là gì và khắc phục ra sao?',
    options: [
      {
        id: 'opt-context-rot-trim',
        label: 'Context Rot: độ chính xác suy giảm khi ngữ cảnh chứa nhiều thông tin phình to dư thừa; cần giữ bộ công cụ tinh gọn và chỉ truy xuất phần dữ liệu thật sự liên quan',
        feedback:
          'Chính xác. Chỉ vì mô hình nhận được 200.000 token không có nghĩa nên nhồi mọi thứ vào; giảm nhiễu công cụ và lọc log giúp khôi phục năng lực suy luận.',
      },
      {
        id: 'opt-hard-cutoff',
        label: 'Lỗi tràn bộ nhớ cứng khiến mô hình tự xóa 100 phần trăm trọng số sau 100.000 token',
        feedback:
          'Nếu vượt giới hạn cứng mô hình sẽ báo lỗi từ chối xử lý; ở đây dữ liệu vẫn nằm trong giới hạn nhưng chất lượng bị suy thoái do nhiễu.',
      },
      {
        id: 'opt-add-more-tools',
        label: 'Nạp thêm 40 công cụ dự phòng nữa để mô hình có nhiều phương án thay thế hơn',
        feedback:
          'Thêm công cụ ít dùng làm tăng chi phí ngữ cảnh và khiến mô hình dễ phân vân, gọi nhầm hàm hơn.',
      },
      {
        id: 'opt-increase-top-p',
        label: 'Tăng Top-p lên 1.0 để mô hình đọc lướt nhanh qua các dòng log dư thừa',
        feedback:
          'Top-p chỉ tác động ở bước lấy mẫu token đầu ra, không thể loại bỏ sự nhiễu loạn trong ma trận chú ý khi đọc đầu vào quá dài.',
      },
    ],
    correctOptionId: 'opt-context-rot-trim',
    knowledge: {
      title: 'Ngữ cảnh phình to làm suy thoái chất lượng suy luận',
      paragraphs: [
        'Context Rot mô tả hiện tượng chất lượng suy luận, tổng hợp và chọn công cụ của LLM giảm dần khi ngữ cảnh chất đầy dữ liệu dư thừa, dù vẫn nằm gọn trong giới hạn token công bố. Các tác vụ tổng hợp đòi hỏi đọc kỹ toàn bộ dữ liệu dễ tụt điểm mạnh khi bị chôn dưới nhiễu.',
        'Một nguyên nhân khác là phình to bộ công cụ: nạp hàng chục định nghĩa hàm ít dùng tạo gánh nặng phân tích không cần thiết, trong khi nhiều agent hiệu quả chỉ dùng vài công cụ cốt lõi.',
        'Giải pháp bền vững là dùng truy xuất theo ngữ cảnh để nạp đúng mảnh dữ liệu cần thiết.',
      ],
    },
  },

  // =========================================================================
  // QUIZ 4: Đầu ra có cấu trúc và Context Engineering (5 islands)
  // =========================================================================
  {
    id: 'pretraining-vs-posttraining',
    regionId: 'foundations',
    quizId: 'quiz-r01-4',
    lessonId: 'lesson-foundations-02',
    orderInQuiz: 1,
    shortTitle: 'Pretraining và Posttraining',
    prompt:
      'Để nâng cao năng lực viết mã và sửa lỗi thực tế cho một mô hình ngôn ngữ phục vụ coding agent, giai đoạn huấn luyện nào tận dụng trực tiếp tín hiệu chấm tự động từ bộ unit test hoặc trạng thái hệ thống nhằm thưởng cho cả chuỗi hành động đúng?',
    options: [
      {
        id: 'opt-rlvr-posttraining',
        label: 'Post-training với Reinforcement Learning with Verifiable Rewards (RLVR) trên môi trường có bộ kiểm chứng khách quan',
        feedback:
          'Chính xác. RLVR dùng phần thưởng kiểm chứng được như vượt qua unit test hay khớp chính xác để tối ưu trực tiếp năng lực giải quyết bài toán của agent.',
      },
      {
        id: 'opt-raw-html-pretrain',
        label: 'Pretraining thô trên toàn bộ văn bản HTML chưa lọc để mô hình học cách đóng mở thẻ web',
        feedback:
          'Pretraining chỉ tối ưu dự đoán token tiếp theo trên kho dữ liệu tổng quát, chưa huấn luyện hành vi giải tác vụ theo phản hồi kiểm thử.',
      },
      {
        id: 'opt-dedup-only',
        label: 'Bước khử trùng lặp văn bản và nhận diện ngôn ngữ trước khi tạo tập tiền huấn luyện',
        feedback:
          'Khử trùng lặp là bước làm sạch dữ liệu chuẩn bị cho Pretraining, không phải thuật toán học tăng cường từ phần thưởng unit test.',
      },
      {
        id: 'opt-rlhf-vibes',
        label: 'Chỉ thu thập cảm nhận chủ quan của người chấm thích câu trả lời dài dòng và giọng điệu tự tin',
        feedback:
          'Phản hồi chủ quan của con người dễ sinh tật nịnh người dùng hoặc nói dối tự tin, còn unit test cung cấp tín hiệu kiểm chứng khách quan hơn hẳn cho code.',
      },
    ],
    correctOptionId: 'opt-rlvr-posttraining',
    knowledge: {
      title: 'Từ tri thức nền tảng ở Pretraining đến kỹ năng hành động ở Post-training',
      paragraphs: [
        'Quá trình tạo LLM phục vụ agent gồm ba chặng. Pretraining giúp mô hình học ngôn ngữ và tri thức chung bằng dự đoán token tiếp theo trên dữ liệu web sạch, còn Midtraining tăng tỷ trọng dữ liệu toán học, mã nguồn và ngữ cảnh dài.',
        'Tuy vậy, mô hình mới tiền huấn luyện chưa biết tuân thủ định dạng hay giải tác vụ nhiều bước. Giai đoạn Post-training giải quyết điều này qua tinh chỉnh chỉ dẫn, học từ phản hồi người dùng và đặc biệt là RLVR.',
        'Nhờ phần thưởng kiểm chứng được như unit test hay khớp chính xác, RLVR rèn luyện agent tự sửa lỗi qua chuỗi dài mà không bị thiên kiến chủ quan.',
      ],
      comparison: {
        leftTitle: 'Pretraining',
        leftText: 'Học cấu trúc ngôn ngữ và tri thức rộng bằng dự đoán token tiếp theo trên dữ liệu lớn.',
        rightTitle: 'Post-training (IFT & RLVR)',
        rightText: 'Rèn kỹ năng làm theo chỉ dẫn, gọi công cụ và tối ưu chuỗi hành động theo phần thưởng kiểm chứng.',
      },
    },
  },
  {
    id: 'structured-output-schema',
    regionId: 'foundations',
    quizId: 'quiz-r01-4',
    lessonId: 'lesson-foundations-02',
    orderInQuiz: 2,
    shortTitle: 'Ép đầu ra theo JSON Schema',
    prompt:
      'Một máy chủ suy luận áp dụng kỹ thuật Constrained Decoding dựa trên máy trạng thái hữu hạn (FSM) khớp với JSON Schema cho công cụ đặt lịch họp. Đâu là giới hạn mà bản thân Constrained Decoding KHÔNG thể tự ngăn chặn?',
    snippetLines: [
      'schema = {"type": "object", "properties": {"intent": {"enum": ["meeting", "intro"]}, "email": {"type": "string"}}}',
      'output = {"intent": "meeting", "email": "khong-phai-email"}',
    ],
    options: [
      {
        id: 'opt-semantic-error',
        label: 'Mô hình vẫn sinh ra chuỗi đúng kiểu string và đúng cú pháp JSON nhưng nội dung sai ngữ nghĩa, như điền địa chỉ email giả hoặc hiểu nhầm ý định khách hàng',
        feedback:
          'Chính xác. Constrained Decoding chỉ đảm bảo cấu trúc cú pháp tuân theo văn phạm hoặc Schema, không tự động đảm bảo nội dung bên trong đúng sự thật hay logic nghiệp vụ.',
      },
      {
        id: 'opt-missing-brace',
        label: 'Mô hình quên đóng dấu ngoặc nhọn cuối chuỗi JSON khiến trình phân tích bị lỗi cú pháp',
        feedback:
          'Máy trạng thái hữu hạn chặn các token vi phạm văn phạm JSON nên luôn buộc chuỗi kết thúc đúng dấu ngoặc hợp lệ.',
      },
      {
        id: 'opt-wrong-enum',
        label: 'Mô hình tự bịa một giá trị enum ngoài danh sách cho phép là "cancel" dù Schema đã khóa chặt',
        feedback:
          'Tại vị trí giá trị enum, bộ giải mã ràng buộc chỉ cho phép tập token khớp các lựa chọn hợp lệ trong Schema.',
      },
      {
        id: 'opt-markdown-fence',
        label: 'Mô hình chèn thêm lời chào tự nhiên trước dấu mở ngoặc nhọn của JSON',
        feedback:
          'Văn phạm JSON Schema ép token đầu tiên của đầu ra phải là ký tự bắt đầu hợp lệ của đối tượng JSON nên loại bỏ được lời chào thừa.',
      },
    ],
    correctOptionId: 'opt-semantic-error',
    knowledge: {
      title: 'Constrained Decoding khóa chặt cú pháp nhưng không thay thế ngữ nghĩa',
      paragraphs: [
        'Để các khối trong Compound AI System giao tiếp tin cậy, LLM cần xuất dữ liệu theo đúng giao ước cấu trúc thay vì văn xuôi tự do. Constrained Decoding chuyển JSON Schema thành máy trạng thái hữu hạn nhằm lọc bỏ mọi token vi phạm cú pháp ngay lúc giải mã.',
        'Nhờ mặt nạ xác suất này, đầu ra chắc chắn phân tích được thành cấu trúc hợp lệ, loại bỏ lỗi thiếu ngoặc, sai tên trường hay lời dẫn thừa.',
        'Dù vậy, đúng Schema chỉ là điều kiện cần về hình thức, không đảm bảo giá trị bên trong chính xác về ngữ nghĩa hay logic nghiệp vụ.',
      ],
    },
    notebookId: 'nb-01-foundations',
  },
  {
    id: 'post-check-json-output',
    regionId: 'foundations',
    quizId: 'quiz-r01-4',
    lessonId: 'lesson-foundations-02',
    orderInQuiz: 3,
    shortTitle: 'Hậu kiểm và thử lại JSON',
    prompt:
      'Một agent trích xuất đơn đặt hàng trả về chuỗi JSON hợp lệ về mặt cú pháp, nhưng trường "quantity" mang giá trị âm "-3" và trường "discount_code" chứa ký tự khoảng trắng vi phạm quy tắc nghiệp vụ. Thiết kế lớp điều phối nào là chuẩn mực nhất?',
    snippetLines: [
      'def parse_and_validate(raw_text, schema):',
      '    data = json.loads(raw_text)',
      '    errors = check_business_rules(data)',
      '    if errors: raise ValidationError(errors)',
    ],
    options: [
      {
        id: 'opt-validate-retry-feedback',
        label: 'Chạy bộ kiểm tra xác định bằng code cho mọi ràng buộc kiểu và nghiệp vụ, rồi gửi thông báo lỗi cụ thể vào vòng thử lại có giới hạn số lần',
        feedback:
          'Chính xác. Phản hồi rõ trường nào sai và sai điều kiện gì giúp LLM tự sửa trúng đích trong 1 đến 2 lượt thử lại mà không lặp vô hạn.',
      },
      {
        id: 'opt-silent-abs',
        label: 'Tự động lấy trị tuyệt đối và cắt ghép bừa dữ liệu rồi đẩy thẳng vào hệ thống thanh toán không cần báo lỗi',
        feedback:
          'Tự sửa ngầm số lượng âm thành dương có thể che giấu lỗi hiểu sai câu hỏi của khách hàng và gây sai lệch đơn hàng nghiêm trọng.',
      },
      {
        id: 'opt-infinite-retry',
        label: 'Cho phép vòng lặp thử lại chạy vô hạn không truyền thông báo lỗi cho tới khi ngẫu nhiên đúng',
        feedback:
          'Thử lại mù quáng không có mô tả lỗi khiến mô hình lặp lại sai lầm cũ và có thể treo vô tận gây đốt sạch ngân sách token.',
      },
      {
        id: 'opt-drop-validation',
        label: 'Bỏ hẳn bước kiểm tra bằng code vì JSON đã phân tích được bằng json.loads thì mặc định là đúng',
        feedback:
          'Hàm json.loads chỉ xác nhận cú pháp JSON hợp lệ, hoàn toàn không kiểm tra miền giá trị âm dương hay định dạng mã giảm giá.',
      },
    ],
    correctOptionId: 'opt-validate-retry-feedback',
    knowledge: {
      title: 'Kết hợp bộ kiểm tra xác định và vòng lặp thử lại có phản hồi lỗi',
      paragraphs: [
        'Trong sản xuất thực tế, không nên tin tưởng tuyệt đối vào kết quả thô của LLM ngay cả khi đầu ra đã là JSON hợp lệ. Một tầng hậu kiểm viết bằng code thông thường cần kiểm tra đủ tên trường bắt buộc, kiểu dữ liệu, phạm vi số hợp lệ và các bất biến nghiệp vụ như ngày kết thúc phải sau ngày bắt đầu.',
        'Khi phát hiện vi phạm, thay vì hủy ngay tác vụ hoặc tự đoán ý sửa ngầm, hệ thống nên đưa thông báo lỗi rõ ràng quay lại ngữ cảnh để mô hình tự hiệu chỉnh trong giới hạn tối đa khoảng 2 đến 3 lần thử.',
        'Mẫu kiểm tra kèm phản hồi lỗi này biến mô hình xác suất thành một thành phần giao tiếp đáng tin cậy với cơ sở dữ liệu và API bên ngoài.',
      ],
    },
    notebookId: 'nb-01-foundations',
  },
  {
    id: 'context-engineering-curation',
    regionId: 'foundations',
    quizId: 'quiz-r01-4',
    lessonId: 'lesson-foundations-02',
    orderInQuiz: 4,
    shortTitle: 'Cắt tỉa Context Engineering',
    prompt:
      'Một agent xử lý sự cố máy chủ vừa chạy 25 bước kiểm tra khiến lịch sử hội thoại chạm ngưỡng 90 phần trăm cửa sổ ngữ cảnh, chứa nhiều đoạn log cũ đã xử lý xong. Kỹ thuật Context Engineering nào phù hợp nhất để duy trì hiệu quả cho các bước tiếp theo?',
    options: [
      {
        id: 'opt-compaction-curate',
        label: 'Thực hiện Compaction: tóm tắt giữ lại quyết định cốt lõi, trạng thái lỗi hiện tại và tệp liên quan, đồng thời lược bỏ log thô đã hết tác dụng',
        feedback:
          'Chính xác. Nén ngữ cảnh giải phóng không gian chú ý mà vẫn bảo toàn các dữ kiện sống còn để agent hoàn thành nốt tác vụ.',
      },
      {
        id: 'opt-wipe-all-memory',
        label: 'Xóa sạch toàn bộ lịch sử lẫn yêu cầu ban đầu để agent bắt đầu lại như một phiên trống hoàn toàn',
        feedback:
          'Xóa trắng mọi thứ khiến agent quên mất mục tiêu gốc, những gì đã thử thất bại và có nguy cơ lặp lại đúng các bước sai trước đó.',
      },
      {
        id: 'opt-keep-100-raw',
        label: 'Giữ nguyên toàn bộ log thô cho tới khi gặp lỗi tràn ngữ cảnh rồi dừng đột ngột tác vụ',
        feedback:
          'Để ngữ cảnh tràn đầy nhiễu làm chất lượng suy luận giảm sút trước khi bị cắt đột ngột giữa chừng.',
      },
      {
        id: 'opt-repeat-logs-twice',
        label: 'Nhân bản toàn bộ log cũ thêm một lần nữa ở cuối prompt để mô hình nhớ kỹ hơn',
        feedback:
          'Nhân bản log cũ làm cạn kiệt dung lượng còn lại nhanh gấp đôi và tăng mạnh sự nhiễu loạn.',
      },
    ],
    correctOptionId: 'opt-compaction-curate',
    knowledge: {
      title: 'Tuyển chọn ngữ cảnh là cân bằng giữa độ gọn và độ đủ',
      paragraphs: [
        'Context Engineering quyết định thành phần nào được đặt vào tầm nhìn mô hình ở mỗi lượt, gồm chỉ dẫn hệ thống, lịch sử hội thoại, ký ức truy xuất, đầu ra công cụ và tệp đính kèm. Nguyên tắc cốt lõi là chỉ giữ thông tin giá trị cao cho quyết định sắp tới.',
        'Khi ngữ cảnh phình quá nặng, Compaction tóm lược tiến trình đã qua thành bản gọn nhẹ. Đây là sự đánh đổi tinh tế: giữ quá nhiều thì ngữ cảnh nhanh đầy lại, còn cắt quá tay sẽ làm rơi chi tiết then chốt.',
        'Vì không có công thức chung cho mọi bài toán, cấu trúc và ngưỡng nén ngữ cảnh cần được đo đạc thực nghiệm bằng đánh giá riêng.',
      ],
    },
  },
  {
    id: 'system-prompt-boundaries',
    regionId: 'foundations',
    quizId: 'quiz-r01-4',
    lessonId: 'lesson-foundations-02',
    orderInQuiz: 5,
    shortTitle: 'Ranh giới của System Prompt',
    prompt:
      'Một lập trình viên đặt câu "Tuyệt đối không bao giờ xóa tệp hệ thống" ở đầu System Prompt và cho rằng agent quản lý thư mục đã an toàn 100 phần trăm, không cần phân quyền công cụ bằng code. Nhận định nào chỉ ra đúng giới hạn của System Prompt?',
    options: [
      {
        id: 'opt-not-hard-boundary',
        label: 'System Prompt chỉ là chỉ dẫn mềm nằm chung dòng token với dữ liệu đầu vào nên vẫn có thể bị qua mặt; quyền hạn bắt buộc phải khóa bằng code và sandbox bên ngoài mô hình',
        feedback:
          'Chính xác. LLM không có cơ chế tách biệt phần cứng giữa lệnh hệ thống và văn bản đọc từ ngoài, nên ràng buộc an toàn thật sự phải nằm ở tầng thực thi.',
      },
      {
        id: 'opt-system-hardware-lock',
        label: 'System Prompt được biên dịch thành mã máy bất biến nên dữ liệu đọc từ web không thể nào ảnh hưởng đến nó',
        feedback:
          'Toàn bộ System Prompt, câu hỏi người dùng và dữ liệu công cụ đều đi vào cùng một chuỗi token đầu vào cho mô hình xử lý.',
      },
      {
        id: 'opt-uppercase-fix',
        label: 'Chỉ cần viết in hoa toàn bộ System Prompt là đảm bảo mô hình tuân thủ tuyệt đối trong mọi tình huống',
        feedback:
          'Viết in hoa chỉ thay đổi cách tách token chứ không tạo ra ranh giới thực thi xác định trước các dữ liệu gài bẫy.',
      },
      {
        id: 'opt-system-only-format',
        label: 'System Prompt hoàn toàn không có tác dụng định hướng vai trò hay định dạng trả lời của mô hình',
        feedback:
          'System Prompt rất hiệu quả để định hình phong cách, quy trình và giao ước đầu ra trong điều kiện bình thường, nhưng không đủ làm hàng rào bảo mật cứng.',
      },
    ],
    correctOptionId: 'opt-not-hard-boundary',
    knowledge: {
      title: 'System Prompt định hướng hành vi, code thực thi mới bảo đảm an toàn',
      paragraphs: [
        'System Prompt là nơi lý tưởng để khai báo vai trò, quy tắc làm việc, tiêu chuẩn đầu ra và mức suy luận của agent. Đặt nội dung tĩnh này ở đầu ngữ cảnh giúp tận dụng vùng chú ý cao và tái sử dụng KV Cache.',
        'Tuy nhiên, coi System Prompt như tường lửa bảo mật là sai lầm phổ biến. Chỉ dẫn hệ thống, tin nhắn người dùng và dữ liệu đọc từ email hay trang web đều hòa chung vào một luồng token duy nhất.',
        'Vì mô hình có thể bị dữ liệu ngoài gài bẫy đánh lừa, mọi ranh giới bắt buộc như chặn xóa tệp hay xác nhận giao dịch phải do code thực thi cưỡng chế.',
      ],
    },
  },

  // =========================================================================
  // BỔ SUNG CHUYÊN SÂU: Speculative Decoding và FlashAttention (2 islands)
  // =========================================================================
  {
    id: 'speculative-decoding-draft',
    regionId: 'foundations',
    quizId: 'quiz-r01-2',
    lessonId: 'lesson-foundations-02',
    orderInQuiz: 6,
    shortTitle: 'Speculative Decoding tăng tốc',
    prompt:
      'Một nhóm kỹ sư phục vụ mô hình 70 tỷ tham số cho coding agent nhận thấy pha sinh token (decode) bị chậm do nghẽn băng thông bộ nhớ GPU, nên triển khai Speculative Decoding kèm một mô hình nháp (draft model) nhỏ hơn 10 lần. Tại sao kỹ thuật này rút ngắn rõ rệt độ trễ mà KHÔNG làm giảm chất lượng đầu ra so với chạy trực tiếp mô hình lớn?',
    snippetLines: [
      'Bước 1 (Draft): Mô hình nhỏ sinh nhanh k = 4 token ứng viên: ["def", " parse", "_json", "("]',
      'Bước 2 (Verify): Mô hình mục tiêu 70B chấm song song cả k + 1 vị trí chỉ trong 1 lượt forward',
      'Bước 3 (Accept/Reject): Chấp nhận các token khớp phân phối mục tiêu và sửa ngay tại vị trí lệch đầu tiên',
    ],
    options: [
      {
        id: 'opt-draft-parallel-verify',
        label: 'Mô hình nháp sinh nhanh k token ứng viên với chi phí rẻ, rồi mô hình mục tiêu kiểm chứng song song tất cả k + 1 vị trí trong một lượt lan truyền xuôi, đảm bảo phân phối xác suất đầu ra giống hệt mô hình mục tiêu',
        feedback:
          'Chính xác. Vì pha decode bị nghẽn băng thông tải trọng số chứ không thiếu năng lực tính toán, kiểm chứng song song k + 1 vị trí tốn thời gian gần tương đương sinh 1 token, còn phép lấy mẫu bác bỏ cải tiến bảo toàn tuyệt đối phân phối của mô hình lớn.',
      },
      {
        id: 'opt-replace-target-quality',
        label: 'Mô hình nháp thay thế hẳn mô hình lớn ở đa số token nên chấp nhận đánh đổi giảm nhẹ độ chính xác để lấy tốc độ cao hơn',
        feedback:
          'Sai về bản chất toán học. Speculative Decoding không hề đánh đổi chất lượng; mọi token do mô hình nháp đề xuất đều phải vượt qua kiểm chứng song song từ mô hình mục tiêu trước khi được chốt.',
      },
      {
        id: 'opt-quantize-runtime',
        label: 'Kỹ thuật này tự động nén lượng tử hóa trọng số của mô hình 70B xuống độ chính xác cực thấp ngay trong quá trình suy luận',
        feedback:
          'Speculative Decoding là thuật toán giải mã kết hợp mô hình nháp và mô hình mục tiêu, không làm thay đổi hay lượng tử hóa trọng số của mô hình lớn.',
      },
      {
        id: 'opt-disable-causal-mask',
        label: 'Nó tắt hoàn toàn cơ chế Self-Attention nhân quả và KV Cache của mô hình lớn để sinh đồng loạt toàn bộ hàm mã nguồn một lần',
        feedback:
          'Mô hình mục tiêu vẫn chạy đầy đủ Self-Attention nhân quả và cập nhật KV Cache chuẩn xác khi chấm song song chuỗi ứng viên từ mô hình nháp.',
      },
    ],
    correctOptionId: 'opt-draft-parallel-verify',
    knowledge: {
      title: 'Speculative Decoding bứt tốc pha decode mà bảo toàn nguyên vẹn phân phối mục tiêu',
      paragraphs: [
        'Trong suy luận tự hồi quy tiêu chuẩn, pha decode bị nghẽn băng thông bộ nhớ (memory-bandwidth-bound): để sinh một token, GPU phải nạp toàn bộ trọng số mô hình và KV Cache từ HBM, bỏ trống phần lớn sức mạnh tính toán song song.',
        'Speculative Decoding tận dụng phần tính toán dư thừa này qua hai bước: một mô hình nháp nhỏ đoán nhanh k token ứng viên với chi phí rẻ, sau đó mô hình mục tiêu lớn kiểm chứng song song cả k + 1 vị trí trong duy nhất một lượt lan truyền xuôi.',
        'Nhờ quy tắc chấp nhận và hiệu chỉnh theo lấy mẫu bác bỏ cải tiến, kết quả cuối có phân phối xác suất giống hệt chạy độc lập mô hình lớn, tăng tốc mạnh ở các miền dễ đoán như mã nguồn và JSON.',
      ],
      comparison: {
        leftTitle: 'Giải mã tự hồi quy chuẩn',
        leftText: 'Mỗi lượt forward của mô hình lớn chỉ chốt đúng 1 token, lặp đi lặp lại nút thắt băng thông đọc trọng số từ HBM.',
        rightTitle: 'Speculative Decoding',
        rightText: 'Mô hình nháp đề xuất k token rẻ, mô hình lớn kiểm chứng song song trong 1 lượt; tăng tốc mạnh mà giữ nguyên phân phối đầu ra.',
      },
    },
    notebookId: 'nb-01-foundations',
  },
  {
    id: 'flash-attention-io-awareness',
    regionId: 'foundations',
    quizId: 'quiz-r01-3',
    lessonId: 'lesson-foundations-02',
    orderInQuiz: 6,
    shortTitle: 'FlashAttention và tối ưu IO',
    prompt:
      'Khi mở rộng ngữ cảnh của một agent đọc kho mã nguồn từ 8.000 lên 64.000 token, đội hạ tầng chuyển từ cài đặt Softmax Attention tiêu chuẩn sang FlashAttention và ghi nhận tốc độ tăng vọt cùng bộ nhớ kích hoạt giảm từ O(N^2) xuống O(N) trong khi giá trị đầu ra giống hệt. Cơ chế cốt lõi nào đứng sau cải tiến này?',
    snippetLines: [
      'Attention chuẩn: Hiện thực hóa ma trận Q*K^T (N x N) trên HBM chậm, đọc ghi nhiều lượt, tốn bộ nhớ O(N^2)',
      'FlashAttention: Chia Q, K, V thành từng khối nhỏ (tiles) nạp vào SRAM siêu nhanh trên chip',
      'Tính online softmax từng khối rồi nhân gộp trực tiếp với V, chỉ ghi kết quả cuối cùng ra HBM (bộ nhớ O(N))',
    ],
    options: [
      {
        id: 'opt-sram-tiling-exact',
        label: 'Chia Q, K, V thành từng khối nhỏ nạp vào bộ nhớ SRAM siêu nhanh trên chip để tính online softmax và nhân V trực tiếp, tránh đọc ghi ma trận N x N khổng lồ trên HBM chậm',
        feedback:
          'Chính xác. FlashAttention tối ưu dựa trên nhận thức IO phần cứng, không bao giờ hiện thực hóa ma trận Attention N x N trên HBM nên vừa hạ bộ nhớ xuống O(N) vừa giữ chính xác tuyệt đối phép Softmax Attention.',
      },
      {
        id: 'opt-linear-approx-state',
        label: 'Bỏ hẳn hàm Softmax và nén toàn bộ lịch sử thành trạng thái kích thước cố định giống Linear Attention nên chấp nhận sai số xấp xỉ ở ngữ cảnh dài',
        feedback:
          'Đó là cơ chế xấp xỉ ở tầng kiến trúc của Linear Attention. FlashAttention hoàn toàn không xấp xỉ mà tính chính xác 100 phần trăm phép Softmax Attention gốc nhờ kỹ thuật online softmax theo từng khối.',
      },
      {
        id: 'opt-sparse-drop-middle',
        label: 'Tự động bỏ qua các cặp tương tác nằm ở khoảng giữa chuỗi để cắt bớt 90 phần trăm ma trận chú ý',
        feedback:
          'FlashAttention không lược bỏ bất kỳ token hay cặp tương tác hợp lệ nào; mọi vị trí trong cửa sổ ngữ cảnh vẫn được tính đầy đủ như chuẩn.',
      },
      {
        id: 'opt-offload-cpu-ram',
        label: 'Đẩy toàn bộ ma trận Attention N x N sang lưu và tính toán trên RAM hệ thống của CPU nhằm tránh tràn VRAM của GPU',
        feedback:
          'Đẩy dữ liệu qua lại giữa GPU và RAM CPU sẽ tạo độ trễ cực lớn; FlashAttention tăng tốc bằng cách giữ tính toán trung gian ngay trong SRAM siêu tốc trên chip GPU.',
      },
    ],
    correctOptionId: 'opt-sram-tiling-exact',
    knowledge: {
      title: 'FlashAttention tối ưu truyền tải IO giữa SRAM và HBM mà không xấp xỉ phép toán',
      paragraphs: [
        'Trên GPU hiện đại, năng lực tính toán nhanh hơn rất nhiều so với băng thông truyền dữ liệu giữa HBM chậm và SRAM siêu nhanh trên chip. Attention tiêu chuẩn bị nghẽn nặng vì phải hiện thực hóa rồi đọc ghi lặp lại ma trận trung gian N x N lên HBM, tốn bộ nhớ O(N^2).',
        'FlashAttention giải quyết nút thắt IO này bằng chiến lược chia khối (tiling): nạp từng mảnh Q, K, V vào SRAM, tính online softmax cập nhật động giá trị lớn nhất cùng hệ số chuẩn hóa rồi nhân gộp thẳng với V trước khi ghi kết quả cuối ra HBM.',
        'Nhờ không bao giờ lưu ma trận N x N trên HBM, FlashAttention hạ bộ nhớ xuống O(N) và tăng tốc vượt bậc mà vẫn giữ kết quả toán học chính xác tuyệt đối, khác hẳn Linear Attention mang tính xấp xỉ.',
      ],
      comparison: {
        leftTitle: 'FlashAttention (Chính xác, tối ưu IO)',
        leftText: 'Chia khối tính trong SRAM và online softmax, không ghi ma trận N x N ra HBM; bộ nhớ O(N) và chính xác 100 phần trăm.',
        rightTitle: 'Linear Attention (Xấp xỉ kiến trúc)',
        rightText: 'Bỏ Softmax để nén lịch sử vào trạng thái cố định O(1); giảm số phép tính xuống O(N) nhưng dễ mờ chi tiết nhỏ ở xa.',
      },
    },
    notebookId: 'nb-01-foundations',
  },
];
