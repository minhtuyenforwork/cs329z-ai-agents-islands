import type { Lesson, Quiz } from '../../shared/types.js';
import type { IslandWithoutCoords } from './layout.js';

export const LESSONS_R02: Lesson[] = [
  {
    id: 'lesson-rag-01',
    regionId: 'rag-tools',
    orderIndex: 3,
    title: 'RAG và Kiến trúc Truy xuất Tri thức',
    subtitle:
      'Từ Retriever-Reader, cắt đoạn giữ ngữ cảnh và chỉ mục đa tầng đến Hybrid Search, ColBERT, Agentic RAG và chẩn đoán lỗi.',
    estimatedMinutes: 16,
    notebookId: 'nb-02-rag-tools',
    sections: [
      {
        heading: 'Vì sao cần RAG và nền tảng Retriever-Reader',
        paragraphs: [
          'Mô hình ngôn ngữ lớn lưu tri thức dưới dạng trọng số tĩnh sau huấn luyện nên nhanh chóng lạc hậu trước dữ liệu biến động như hàng đợi văn phòng hay quy định mới. Nếu sinh viên hỏi ca trực nào tuần này vắng nhất, LLM thuần chỉ đoán theo thói quen, còn hệ thống có truy xuất sẽ đọc nhật ký hàng đợi gần nhất để trả lời chính xác giờ vắng và số người đang chờ. Retrieval-Augmented Generation (RAG) tách kho tri thức ra ngoài và nạp đúng bằng chứng lúc suy luận.',
          'So với fine-tuning, RAG vượt trội ở hai điểm: cập nhật tức thì và kiểm chứng được nguồn gốc. Khi tài liệu thay đổi, kỹ sư chỉ việc cập nhật chỉ mục trong vài giây thay vì huấn luyện lại tốn kém, đồng thời gắn trích dẫn để đối chiếu. Fine-tuning phù hợp để định hình phong cách, định dạng hoặc kỹ năng suy luận chuyên sâu hơn là học thuộc dữ liệu đổi mới hằng ngày.',
          'Kiến trúc Retriever-Reader chia quy trình thành hai chặng: bộ truy xuất lọc kho lớn xuống top-K đoạn triển vọng, còn bộ đọc tổng hợp câu trả lời từ câu hỏi cùng K đoạn đó. Về xác suất, RAG biên hóa qua top-K đoạn bằng tích p(z|x) nhân p(y|x, z). Biến thể RAG-Sequence chọn một đoạn cho toàn bộ câu trả lời khi thông tin nằm gọn trong một nguồn; còn RAG-Token tính lại phân phối qua các đoạn ở từng token để ghép sự kiện từ nhiều nguồn trong cùng một câu, đồng thời hỗ trợ huấn luyện đồng thời cả hai mô-đun.',
        ],
        callout:
          'Dùng RAG cho tri thức động, riêng tư và cần trích dẫn kiểm chứng; dành fine-tuning cho hành vi, phong cách và kỹ năng chuyên biệt.',
      },
      {
        heading: 'Cắt đoạn giữ ngữ cảnh: Chunking, Contextual Retrieval và Late Chunking',
        paragraphs: [
          'Chất lượng truy xuất bắt đầu ngay từ công đoạn biểu diễn và cắt đoạn offline. Vector nhúng có thể biểu diễn từ tĩnh (word2vec, GloVe), token theo ngữ cảnh (BERT, RoBERTa), cả đoạn văn (Sentence-BERT, DPR, E5), đa phương thức (CLIP) hoặc nút đồ thị. Tìm kiếm ngữ nghĩa đòi hỏi ánh xạ mỗi đoạn sang vector số chiều cố định và đo bằng cosine hoặc tích vô hướng.',
          'Tài liệu dài phải được cắt thành chunk để một vector không bị trộn nhiều chủ đề. Fixed-size chunking thường chọn 100 đến 500 token kèm 10 đến 20 phần trăm overlap: quá ngắn thì mất bối cảnh, quá dài thì nhòe nghĩa, còn overlap giữ cho câu quan trọng như hạn nộp bài không bị cắt đôi ở ranh giới. Với văn bản có đề mục rõ, chia theo cấu trúc hay ranh giới ngữ nghĩa giữ mạch ý tốt hơn cắt đều.',
          'Tuy nhiên, cắt rời dễ sinh ra đoạn mồ côi như "Doanh thu công ty tăng 3% so với quý trước" mất hẳn tên công ty và mốc thời gian. Contextual Retrieval nhờ LLM nhìn toàn tài liệu gốc rồi thêm lời dẫn ngắn vào đầu mỗi đoạn trước khi lập chỉ mục cả vector lẫn BM25. Ngược lại, Late Chunking không cần gọi LLM hay tăng số token lưu trữ: nó đưa cả tài liệu qua bộ mã hóa ngữ cảnh dài để mọi token hấp thụ bối cảnh toàn bài trước khi gộp trung bình theo từng đoạn.',
        ],
      },
      {
        heading: 'Chỉ mục cây RAPTOR và đồ thị tìm kiếm vector HNSW',
        paragraphs: [
          'Chỉ mục phẳng theo đoạn lẻ giải tốt câu hỏi chi tiết nhưng bất lực trước câu hỏi khái quát trải rộng nhiều chương như chủ đề trung tâm báo cáo. RAPTOR xây cây chỉ mục từ dưới lên: các đoạn tầng lá được mã hóa, gom cụm theo ngữ nghĩa rồi dùng LLM tóm tắt từng cụm thành nút cha và lặp đệ quy lên trên. Lúc truy vấn, hệ thống tìm xuyên mọi tầng để câu chi tiết khớp lá còn câu tổng quan khớp nút tóm tắt. Với bài toán liên kết thực thể chéo nhiều văn bản, GraphRAG mở rộng qua đồ thị thực thể và tóm tắt cộng đồng.',
          'Ở quy mô hàng triệu vector, quét vét cạn tốn O(N nhân d) mỗi truy vấn nên quá chậm. Nhóm thuật toán gần đúng (ANN) đánh đổi một phần nhỏ độ phủ để tăng tốc hàng trăm lần, như IVF chỉ dò vài cụm tâm gần nhất hay Product Quantization (PQ) nén vector thành mã ngắn tiết kiệm bộ nhớ.',
          'Phổ biến nhất là HNSW (Hierarchical Navigable Small World), đồ thị nhiều lớp với toàn bộ vector ở lớp đáy và các lớp trên lấy mẫu ngày càng thưa có cạnh tầm xa. Tìm kiếm bắt đầu từ đỉnh, nhảy tham lam về phía truy vấn rồi hạ dần xuống lớp dưới khi chạm cực tiểu cục bộ; khi chèn điểm mới, HNSW nối tới M láng giềng gần nhất kèm liên kết heuristic xuyên cụm, đạt tốc độ cỡ log N bước nhảy với độ phủ cao.',
        ],
      },
      {
        heading: 'Phổ truy xuất: BM25, DPR, HyDE, Hybrid RRF, ColBERT và Reranking',
        paragraphs: [
          'Mỗi bộ truy xuất mạnh ở một loại tín hiệu riêng. BM25 chạy trên chỉ mục đảo trong vài chục mili-giây, kết hợp độ hiếm IDF, bão hòa tần suất lặp từ qua tham số k1 và chuẩn hóa độ dài tài liệu qua tham số b; nó bắt cực chuẩn mã lỗi, tên hàm và mã sản phẩm nhưng trượt từ đồng nghĩa. Dense Passage Retrieval (DPR) dùng kiến trúc bi-encoder với hai mạng riêng mã hóa câu hỏi và đoạn văn để tìm nhanh qua tích vô hướng cực đại (MIPS); huấn luyện đối chiếu kèm in-batch negatives và BM25 hard negatives giúp DPR vượt BM25 trên câu diễn đạt lại chỉ từ khoảng 1.000 cặp hỏi đáp.',
          'Khi truy vấn người dùng quá ngắn so với văn phong tài liệu đích, HyDE (Hypothetical Document Embeddings) nhờ LLM viết một đoạn trả lời giả định rồi lấy embedding của đoạn đó đi truy xuất nhằm thu hẹp khoảng cách phân phối. Điểm gãy của HyDE xuất hiện khi gặp tên dự án nội bộ hoặc thuật ngữ riêng mà LLM không biết, khiến chi tiết bịa đặt kéo vector lệch hướng. Để tận dụng cả khớp từ chính xác lẫn hiểu nghĩa, Hybrid Search chạy song song BM25 và truy xuất dày đặc rồi gộp thứ hạng bằng Reciprocal Rank Fusion (RRF) theo tổng 1 chia cho (k cộng thứ hạng) với k bằng 60, tránh hoàn toàn lỗi lệch thang điểm thô.',
          'Trên top 50 đến 100 ứng viên sau lọc nhanh, Cross-Encoder Reranker cho câu hỏi và đoạn văn tương tác attention đầy đủ để xếp hạng chính xác nhất nhưng quá chậm cho toàn kho. ColBERT cân bằng hai cực bằng late interaction: lưu trước một vector cho từng token offline rồi tính điểm lúc truy vấn qua phép MaxSim. Để đo bộ truy xuất tách khỏi bộ đọc, kỹ sư theo dõi Hit@k, Failed@k, Recall@k, MRR@k và nDCG@k.',
        ],
        table: {
          headers: ['Bộ truy xuất', 'Tính trước offline', 'Độ trễ', 'Điểm mạnh', 'Điểm yếu'],
          rows: [
            ['BM25 (Thưa)', 'Chỉ mục đảo', 'Vài chục ms', 'Mã lỗi, tên riêng, từ khóa chính xác', 'Trượt từ đồng nghĩa, diễn đạt lại'],
            ['DPR (Bi-encoder)', '1 vector/đoạn', 'Vài chục ms', 'Hiểu ngữ nghĩa ở quy mô kho lớn', 'Sót mã hiếm; nhạy miền mới'],
            ['ColBERT', '1 vector/token', 'Vài trăm ms', 'Bằng chứng cấp token qua MaxSim', 'Chỉ mục lớn theo số token'],
            ['Cross-Encoder', 'Không có', 'Vài giây/1k đoạn', 'Full attention, độ chính xác cao nhất', 'Chỉ chạy được trên shortlist'],
          ],
        },
      },
      {
        heading: 'Agentic RAG: Self-RAG, CRAG và Search-R1',
        paragraphs: [
          'Pipeline RAG một lượt luôn tìm kiếm đúng một lần với câu hỏi gốc, nên dễ thất bại trước câu hỏi đa bước hoặc truy vấn mơ hồ trả về nhiều nhiễu. Agentic RAG đưa truy xuất vào bên trong vòng lặp quyết định của agent với ba lựa chọn liên tục: có cần truy xuất hay trả lời thẳng, viết câu truy vấn nào cho trúng đích, và kết quả vừa nhận đã đủ tin cậy để dừng hay cần tìm tiếp.',
          'Self-RAG huấn luyện mô hình tự sinh các thẻ phản tỉnh để quyết định lúc nào cần gọi truy xuất, tự chấm độ liên quan của từng đoạn và tự kiểm tra mức độ được bằng chứng hỗ trợ trước khi chọn câu trả lời tối ưu. Theo hướng tách biệt bộ kiểm duyệt, CRAG (Corrective RAG) dùng bộ đánh giá nhẹ ước lượng độ tin cậy của kết quả truy xuất để tinh lọc đoạn đúng, hoặc loại bỏ và chuyển sang tìm kiếm bổ sung khi điểm tin cậy thấp.',
          'Ở mức tự chủ cao hơn, Search-R1 dùng học tăng cường (RL) tối ưu trực tiếp quỹ đạo suy luận đa lượt xen kẽ hành động tìm kiếm dựa trên phần thưởng đáp án cuối. Mô hình tự học cách tách câu hỏi phức tạp thành truy vấn con và điều chỉnh từ khóa khi gặp ngõ cụt, song kỹ sư vẫn phải đặt giới hạn lượt gọi và luật dừng chặt chẽ.',
        ],
      },
      {
        heading: 'Chẩn đoán lỗi RAG có hệ thống từ truy xuất đến đọc hiểu',
        paragraphs: [
          'Khi RAG trả lời sai, vội đổi sang LLM đắt tiền hơn hoặc nhồi thêm hàng chục tài liệu vào prompt thường không giải quyết được gốc rễ. Dù Recall tăng dần theo số tài liệu, hiệu năng RAG nhanh chóng bão hòa sau khoảng 10 đến 20 tài liệu vì hiệu ứng Lost in the Middle khiến mô hình bỏ sót chi tiết nằm ở giữa ngữ cảnh, cộng thêm xao nhãng từ các đoạn gần nghĩa nhưng sai bối cảnh.',
          'Gỡ lỗi chuẩn cần tách rõ ba bề mặt thất bại. Phía truy xuất gồm trần độ phủ (Recall ceiling) khi bằng chứng bị cắt đôi ở ranh giới chunk hoặc không lọt top-K, chỉ mục cũ kỹ (stale index) và rò rỉ phân quyền. Phía bộ đọc gồm thiên kiến vị trí, xung đột bằng chứng và ảo giác trích dẫn (citation hallucination) khi LLM tự gắn mã nguồn không chứa dữ kiện. Phía vòng lặp Agentic RAG gồm lỗi tích tụ qua nhiều lượt, thiếu luật dừng và indirect prompt injection.',
          'Trên tập đánh giá có nhãn đoạn chuẩn, hãy kiểm tra lần lượt bốn chốt: bằng chứng có nguyên vẹn trong chỉ mục không (chunk split), có vào top 50 không (retrieval miss), có giữ được vị trí vào top 5 sau rerank không (ranking drop), rồi mới kết luận lỗi đọc hiểu hay ảo giác trích dẫn ở Reader.',
        ],
        example: {
          title: 'Chẩn đoán truy vấn: Chính sách hoàn tiền mã lỗi ORD-409',
          lines: [
            'Truy vấn: "Khách Enterprise gặp mã ORD-409 khi gia hạn năm thì hạn hoàn tiền là mấy ngày?"',
            '1. Chunking: Cắt 150 token tách tiêu đề "Enterprise 2026" khỏi câu "ORD-409 hoàn tiền trong 30 ngày" (lỗi chunk split).',
            '2. Retrieval: BM25 đưa đoạn chuẩn lên hạng 2 nhờ mã ORD-409; DPR đẩy xuống hạng 34; Hybrid RRF (k=60) kéo lên hạng 4.',
            '3. Reranking: Cross-Encoder đẩy hạng 4 lên hạng 1 là tốt; nếu rơi xuống hạng 12 là lỗi ranking drop.',
            '4. Reader: Đoạn chuẩn ở hạng 1 nhưng LLM trả lời "14 ngày [Nguồn 1]" là lỗi reader grounding và ảo giác trích dẫn.',
          ],
          caption:
            'Tách bạch bốn điểm gãy giúp sửa đúng tầng chỉ mục, bộ tìm kiếm, reranker hay bộ đọc thay vì đoán mò.',
        },
      },
    ],
    summary:
      'RAG giữ tri thức tươi mới và kiểm chứng được nhờ kiến trúc Retriever-Reader, cắt đoạn giữ ngữ cảnh, chỉ mục RAPTOR và HNSW, truy xuất lai ghép BM25-DPR-HyDE qua RRF, tinh lọc bằng ColBERT hoặc Cross-Encoder, vòng lặp Agentic RAG và quy trình chẩn đoán lỗi theo từng tầng.',
  },
  {
    id: 'lesson-tools-02',
    regionId: 'rag-tools',
    orderIndex: 4,
    title: 'Tool Use, Chuẩn Kết nối MCP và Đánh giá Agent',
    subtitle:
      'Cách mô hình học gọi hàm, mở rộng ra hàng nghìn API, thiết kế JSON Schema, chuẩn hóa qua MCP và đánh giá đa lượt.',
    estimatedMinutes: 15,
    notebookId: 'nb-02-rag-tools',
    sections: [
      {
        heading: 'Vì sao mô hình ngôn ngữ cần công cụ bên ngoài',
        paragraphs: [
          'Mô hình ngôn ngữ được huấn luyện để dự đoán token kế tiếp theo phân phối thống kê chứ không phải thực thi phép toán xác định hay thao tác phần mềm. Độ chính xác zero-shot của LLM tụt dốc mạnh khi độ phức tạp tăng lên, từ nhân số nhiều chữ số đến suy luận ràng buộc và quy hoạch động dài. Công cụ tách phần suy luận ngôn ngữ của LLM khỏi phần thực thi chính xác của chương trình ngoài.',
          'Nhu cầu gọi công cụ đến từ ba khoảng trống cố hữu. Thứ nhất là những gì LLM không tự tính ổn định: số học lớn, suy luận logic nhiều bước và phép toán kiểm chứng được, vốn cần máy tính, trình thông dịch code hay bộ giải ký hiệu. Thứ hai là những gì LLM chưa từng thấy: sự kiện mới, tri thức đuôi dài và dữ liệu nội bộ, cần tìm kiếm web, API sống hoặc RAG. Thứ ba là những gì LLM không vươn tới được: cơ sở dữ liệu, API dịch vụ, thế giới vật lý qua trình duyệt hay robot và trạng thái thời gian thực như đồng hồ hay cảm biến.',
          'Về kỹ thuật, công cụ là giao diện hàm nối tới một chương trình chạy ngoài LLM: mô hình chỉ sinh tên hàm cùng tham số đầu vào phù hợp, rồi nhận kết quả thực thi tất định để tiếp tục lập luận.',
        ],
      },
      {
        heading: 'Cách mô hình học gọi công cụ: Toolformer, ToolkenGPT, Gorilla và ToolLLM',
        paragraphs: [
          'Vì văn bản tự nhiên hiếm khi đánh dấu chỗ gọi API, Toolformer áp dụng học tự giám sát ba bước từ vài ví dụ mẫu cho mỗi công cụ (hỏi đáp, máy tính, tìm kiếm, dịch thuật, lịch). Mô hình lấy mẫu vị trí chèn lời gọi API, thực thi thật lấy kết quả, rồi lọc theo hàm mất mát cross-entropy có trọng số trên token phía sau: chỉ giữ lời gọi kèm kết quả làm giảm loss vượt ngưỡng so với không gọi hoặc bỏ trống kết quả. Dữ liệu lọc được dùng tinh chỉnh mô hình 6 tỷ tham số đạt hiệu năng vượt trội.',
          'Để thêm công cụ mới mà không huấn luyện lại toàn bộ trọng số, ToolkenGPT biểu diễn mỗi công cụ bằng một token mới gọi là toolken và chỉ học vector embedding cho các token đó. Khi phát ra toolken ngay vị trí kết quả cần tính, quá trình sinh tạm dừng chuyển sang prompt chế độ công cụ để điền đối số từ vài ví dụ mẫu, thực thi rồi trả kết quả lại mạch suy luận.',
          'Ở quy mô hàng nghìn API, Gorilla huấn luyện trên 1.645 API học máy bằng Retrieval-Aware Training (RAT): đưa cả tài liệu API truy xuất đúng lẫn sai lúc tinh chỉnh để chống nhiễu, đồng thời dùng đối chiếu cây con AST (AST sub-tree matching) để đo và giảm lỗi bịa hàm. ToolLLM mở rộng lên hơn 16.000 API RapidAPI, kết hợp bộ truy xuất API neural với thuật toán tìm kiếm cây chiều sâu DFSDT cho phép thử nhánh gọi hàm và quay lui khi gặp ngõ cụt.',
        ],
      },
      {
        heading: 'Mở rộng lên hàng nghìn API bằng truy xuất công cụ',
        paragraphs: [
          'Với dưới mười công cụ, dán toàn bộ định nghĩa hàm vào system prompt hoạt động rất gọn. Nhưng khi doanh nghiệp tích hợp hàng trăm đến hàng nghìn API từ CRM, kho vận, kế toán và nhân sự, nhồi toàn bộ schema vào ngữ cảnh làm bùng nổ chi phí token, tăng độ trễ và khiến mô hình nhầm lẫn giữa các hàm na ná nhau hoặc bịa tên API.',
          'Giải pháp chuẩn là áp dụng truy xuất hai chặng cho kho công cụ, gọi là Tool Retrieval. Toàn bộ mô tả API gồm tên hàm, miền nghiệp vụ và cấu trúc tham số được lập chỉ mục sẵn. Trước mỗi yêu cầu, bộ truy xuất lọc kho hàng nghìn API xuống top-K ứng viên sát nghĩa nhất (thường 5 đến 15 hàm) rồi chỉ nạp JSON Schema của nhóm đó vào ngữ cảnh.',
          'Để kiểm soát lỗi khi bộ truy xuất kéo thiếu hoặc kéo thừa hàm nhiễu, hệ thống cần kết hợp mô tả công cụ rạch ròi phạm vi, rèn luyện mô hình biết từ chối gọi khi không có công cụ khớp yêu cầu (Retrieval-Aware Training) và cấp công cụ tra cứu mở rộng khi phiên làm việc đổi hướng.',
        ],
      },
      {
        heading: 'Thiết kế Tool Schema và thông báo lỗi mang tính hướng dẫn',
        paragraphs: [
          'Function Calling chuyển giao tiếp công cụ từ tài liệu đọc cho người sang hợp đồng đọc cho máy thông qua JSON Schema. Một schema tốt cần tên hàm rõ ý định, tách biệt thao tác đọc và ghi, khai báo chặt kiểu dữ liệu, khóa tập lựa chọn cố định bằng enum (ví dụ metric và imperial thay vì chuỗi tự do), liệt kê đủ mảng trường bắt buộc required và mô tả tường minh định dạng chuẩn như ngày YYYY-MM-DD ngay trong trường description.',
          'Trước khi đẩy yêu cầu xuống API thật, lớp điều phối harness bắt buộc phải kiểm tra hợp lệ toàn bộ tham số theo schema. Quan trọng ngang bằng bước xác thực là chất lượng thông báo lỗi trả lại cho mô hình. Một dòng cụt lủn như "Error 400" khiến agent mù mờ và lặp lại đúng lời gọi hỏng; ngược lại, thông báo lỗi có cấu trúc nêu rõ trường vi phạm, kiểu kỳ vọng, tập enum hợp lệ và gợi ý bước tiền điều kiện sẽ giúp LLM tự sửa ngay ở lượt gọi kế tiếp.',
          'Vòng lặp phục hồi ở harness cũng cần tách lỗi tự sửa được (sai định dạng, thiếu tra cứu trung gian) khỏi lỗi cần dừng lại hỏi người dùng hoặc báo lỗi quyền truy cập, luôn kèm giới hạn số lần thử lại tối đa để tránh vòng lặp vô hạn.',
        ],
        callout:
          'JSON Schema và thông báo lỗi là giao diện người dùng dành cho LLM: ràng buộc càng chặt và phản hồi lỗi càng giàu gợi ý thì khả năng tự phục hồi càng cao.',
        example: {
          title: 'Chu trình JSON Tool Call, xác thực Schema và tự phục hồi lỗi',
          lines: [
            '1. Schema: book_hotel(city: string, check_in: string [YYYY-MM-DD], room_type: enum["standard","suite"], guests: integer), required: ["city","check_in","room_type"].',
            '2. Lời gọi đầu: {"name":"book_hotel","arguments":{"city":"Da Nang","check_in":"next Friday","room_type":"deluxe","guests":2}}.',
            '3. Lỗi từ Harness: {"status":"validation_error","errors":[{"field":"check_in","expected":"YYYY-MM-DD","hint":"call get_current_date"},{"field":"room_type","allowed":["standard","suite"]}]}.',
            '4. Agent tự sửa: Gọi get_current_date() lấy "2026-05-15", đối chiếu lại chọn "suite", rồi gọi lại book_hotel đúng định dạng.',
            '5. Thực thi: Harness duyệt hợp lệ, gọi API đặt phòng và trả về {"status":"ok","booking_id":"BK-88412"}.',
          ],
          caption:
            'Phản hồi lỗi có cấu trúc nêu đúng trường sai và gợi ý bước tiền điều kiện giúp agent tự khắc phục chỉ trong một lượt.',
        },
      },
      {
        heading: 'Chuẩn hóa tích hợp qua Model Context Protocol (MCP)',
        paragraphs: [
          'Thay vì tinh chỉnh lại mô hình cho từng bộ API mới, ngành kỹ thuật chuyển sang chuẩn hóa cách mô tả công cụ tại thời điểm chạy qua ba thế hệ: từ REST API thủ công hướng con người, sang Function Calling cục bộ hướng mô hình bằng JSON Schema gắn trong mã ứng dụng, và tiến tới Model Context Protocol (MCP) hướng toàn bộ hệ sinh thái.',
          'Nút thắt kinh tế lớn nhất trước MCP là bài toán tích hợp M nhân N: nối M ứng dụng AI với N nguồn dữ liệu hay dịch vụ buộc lập trình viên phải viết và bảo trì M nhân N bộ kết nối rời rạc vì schema và lớp gọi bị khóa trong từng ứng dụng. MCP chuẩn hóa một giao thức mở duy nhất trên nền JSON-RPC 2.0 để rút bài toán xuống M cộng N: mỗi ứng dụng triển khai client một lần và mỗi dịch vụ bọc thành một server dùng chung cho mọi host.',
          'Kiến trúc MCP gồm ba thành phần: MCP Host là ứng dụng điều phối chứa LLM và kiểm duyệt chính sách; các MCP Client bên trong Host giữ phiên kết nối tới từng MCP Server độc lập. Client khám phá động công cụ lúc chạy qua tools/list và kích hoạt qua tools/call. MCP cũng phân tách ba thành phần nguyên thủy theo chủ thể kiểm soát: Tools là hành động do mô hình gọi, Resources là dữ liệu ngữ cảnh chỉ đọc do ứng dụng kiểm soát, và Prompts là mẫu quy trình do người dùng kích hoạt. Về bảo mật, MCP Server tách riêng xác thực inbound (agent tới server) khỏi outbound (server tự giữ khóa bí mật gọi API đích) để không bao giờ lộ bí mật vào prompt.',
        ],
        table: {
          headers: ['Tiêu chí', 'REST thủ công', 'Function Calling cục bộ', 'Model Context Protocol (MCP)'],
          rows: [
            ['Hướng thiết kế', 'Cho con người đọc tài liệu', 'Cho mô hình qua JSON Schema', 'Cho hệ sinh thái đa ứng dụng'],
            ['Khám phá công cụ', 'Tự ghép URL, không có hợp đồng chung', 'Schema cố định trong mã nguồn app', 'Khám phá động lúc chạy qua tools/list và tools/call'],
            ['Chi phí tích hợp', 'M nhân N, auth rời rạc', 'Vẫn M nhân N khi nhân rộng app', 'M cộng N: viết server 1 lần, dùng mọi host'],
            ['Nguyên thủy và auth', 'Chỉ có route HTTP', 'Chủ yếu xoay quanh hàm thực thi', 'Tools, Resources, Prompts và tách auth inbound/outbound'],
          ],
        },
      },
      {
        heading: 'Đánh giá Tool Use và bản đồ các dạng hỏng hóc',
        paragraphs: [
          'Đánh giá năng lực dùng công cụ đòi hỏi nhiều tầng thước đo thay vì kiểm tra cú pháp JSON đơn lẻ. Berkeley Function-Calling Leaderboard (BFCL) chấm đa ngôn ngữ (Python, Java, C++, SQL) bằng đối chiếu cây AST ngoại tuyến, thực thi thật và kiểm tra trạng thái đa bước, bao gồm gọi song song nhiều hàm và hạng mục relevance detection kiểm tra khả năng từ chối gọi khi không có công cụ nào phù hợp. Ở quy mô rộng, ToolBench thử thách khả năng lập kế hoạch chuỗi dài qua hàng nghìn API thực tế từ RapidAPI.',
          'Sát thực tế vận hành nhất là tau-bench, nơi đặt agent vào hội thoại nhiều lượt giữa công cụ, agent và người dùng giả lập dưới ràng buộc chính sách nghiệp vụ chặt chẽ. Trọng tâm của tau-bench là chỉ số pass^k đo xác suất toàn bộ k phiên chạy lặp lại đều thành công, đối lập với pass@k vốn chỉ cần một lần may mắn thành công trong k lần thử. Nhờ pass^k, kỹ sư nhìn rõ sự thiếu ổn định ngẫu nhiên của agent trước khi triển khai sản xuất.',
          'Khi phân tích nhật ký lỗi, cần phân loại theo ba tầng để đặt đúng lớp bảo vệ. Tầng gọi đơn lẻ gồm chọn sai công cụ hoặc gọi thừa, sai kiểu dữ liệu hay đơn vị, bịa trường và hallucinated tool gọi API không tồn tại. Tầng chuỗi nhiều bước gồm bỏ qua bước tiền điều kiện, sai thứ tự và lặp lại đúng lời gọi lỗi mà không lùi bước. Tầng hội thoại gồm vi phạm chính sách nghiệp vụ, tự đoán thay vì hỏi lại người dùng và tính bất định giữa các phiên chạy.',
        ],
      },
    ],
    summary:
      'Công cụ giúp LLM bù đắp ba giới hạn tính toán, tri thức mới và tương tác hệ thống ngoài; kết hợp cơ chế học gọi hàm, truy xuất API theo ngữ cảnh, JSON Schema kèm phản hồi lỗi hướng dẫn, chuẩn mở MCP và đánh giá đa lượt với pass^k tạo nên agent đáng tin cậy.',
  },
];

export const QUIZZES_R02: Quiz[] = [
  {
    id: 'quiz-r02-1',
    regionId: 'rag-tools',
    title: 'Nền tảng RAG và Lập chỉ mục',
    description:
      'Lý do chọn RAG, pipeline Retriever-Reader, cắt chunk và cấu trúc chỉ mục RAPTOR, HNSW.',
    orderIndex: 1,
  },
  {
    id: 'quiz-r02-2',
    regionId: 'rag-tools',
    title: 'Truy xuất, Reranking và Agentic RAG',
    description:
      'So sánh BM25 với Dense Passage Retrieval, trộn điểm RRF, ColBERT và vòng lặp tự phản tỉnh.',
    orderIndex: 2,
  },
  {
    id: 'quiz-r02-3',
    regionId: 'rag-tools',
    title: 'Cơ chế Tool Calling và Mở rộng API',
    description:
      'Vai trò công cụ ngoài, tự học kiểu Toolformer, thiết kế JSON Schema, truy xuất API và sửa lỗi.',
    orderIndex: 3,
  },
  {
    id: 'quiz-r02-4',
    regionId: 'rag-tools',
    title: 'Giao thức MCP và Đánh giá Tool Use',
    description:
      'Bài toán M x N, kiến trúc Host-Client-Server, ba nguyên thủy MCP và đánh giá lỗi trên tau-bench.',
    orderIndex: 4,
  },
];

export const ISLANDS_R02: IslandWithoutCoords[] = [
  // ======================== QUIZ 1 ========================
  {
    id: 'why-rag-over-finetune',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-1',
    lessonId: 'lesson-rag-01',
    orderInQuiz: 1,
    shortTitle: 'RAG hay Fine-tune tri thức',
    prompt:
      'Một trường đại học muốn trợ lý AI trả lời chính xác lịch phòng học, quy chế mới ban hành hằng tuần và bắt buộc hiển thị đường dẫn tới văn bản gốc để sinh viên đối chiếu. Giải pháp nào phù hợp nhất?',
    options: [
      {
        id: 'opt-rag-dynamic',
        label:
          'Dùng kiến trúc RAG để truy xuất văn bản mới nhất lúc hỏi đáp và sinh câu trả lời kèm trích dẫn nguồn',
        feedback:
          'Chính xác. RAG cho phép cập nhật tài liệu tức thì vào kho chỉ mục mà không cần huấn luyện lại mô hình, đồng thời cung cấp nguồn đối chiếu rõ ràng.',
      },
      {
        id: 'opt-nightly-finetune',
        label:
          'Chạy fine-tune toàn bộ trọng số mô hình mỗi đêm để mô hình học thuộc lòng lịch phòng học mới',
        feedback:
          'Huấn luyện lại hằng đêm tốn kém chi phí tính toán, dễ gây quên kiến thức cũ và vẫn không đảm bảo chỉ ra đúng đường dẫn tài liệu gốc.',
      },
      {
        id: 'opt-raise-temp',
        label:
          'Giữ nguyên mô hình gốc và tăng temperature khi sinh câu trả lời để bao quát nhiều khả năng lịch học hơn',
        feedback:
          'Tăng temperature chỉ làm văn bản ngẫu nhiên hơn chứ không đưa dữ liệu mới sau mốc huấn luyện vào được bộ nhớ của mô hình.',
      },
      {
        id: 'opt-system-prompt-all',
        label:
          'Dán toàn bộ kho quy chế và lịch biểu nhiều năm của nhà trường vào system prompt cho mọi câu hỏi',
        feedback:
          'Nhồi toàn bộ kho tài liệu vào mọi lượt gọi gây lãng phí lớn token, tăng độ trễ và khiến mô hình dễ bỏ sót chi tiết nằm ở giữa ngữ cảnh.',
      },
    ],
    correctOptionId: 'opt-rag-dynamic',
    knowledge: {
      title: 'Cung cấp tri thức đúng lúc thay vì ép mô hình học thuộc',
      paragraphs: [
        'Mô hình ngôn ngữ lớn lưu tri thức tĩnh trong trọng số tại thời điểm huấn luyện, nên tự nó không biết các thay đổi mới phát sinh như hàng đợi phòng học hay chính sách nội bộ vừa cập nhật. Retrieval-Augmented Generation (RAG) giải quyết hạn chế này bằng cách tách kho tri thức ra ngoài và tìm kiếm đúng đoạn liên quan ngay tại thời điểm suy luận.',
        'Ưu thế lớn của RAG so với việc liên tục fine-tune là tính linh hoạt và khả năng kiểm chứng. Khi có văn bản mới hoặc cần gỡ tài liệu lỗi thời, kỹ sư chỉ việc cập nhật chỉ mục truy xuất trong vài giây thay vì chạy lại chu trình huấn luyện đắt đỏ. Đồng thời, các đoạn văn bản được kéo về đóng vai trò bằng chứng cụ thể giúp câu trả lời có trích dẫn để con người kiểm tra nhanh.',
      ],
      comparison: {
        leftTitle: 'RAG (Truy xuất ngoài)',
        leftText:
          'Cập nhật tài liệu tức thì, kiểm soát được nguồn trích dẫn và phù hợp với tri thức biến động liên tục.',
        rightTitle: 'Fine-tuning trọng số',
        rightText:
          'Phù hợp để định hình phong cách, định dạng hoặc kỹ năng suy luận chuyên biệt hơn là ghi nhớ sự kiện thay đổi hằng ngày.',
      },
    },
  },
  {
    id: 'retriever-reader-pipeline',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-1',
    lessonId: 'lesson-rag-01',
    orderInQuiz: 2,
    shortTitle: 'Kiến trúc Retriever-Reader',
    prompt:
      'Trong một hệ thống RAG hỏi đáp trên hàng triệu trang tài liệu, vai trò cốt lõi của hai thành phần Retriever và Reader được phân chia như thế nào?',
    options: [
      {
        id: 'opt-two-stage',
        label:
          'Retriever lọc nhanh kho lớn xuống top-K đoạn triển vọng nhất; Reader đọc truy vấn cùng K đoạn đó để tổng hợp câu trả lời',
        feedback:
          'Chính xác. Tách bước sàng lọc tốc độ cao khỏi bước đọc hiểu tốn kém giúp hệ thống xử lý được kho dữ liệu khổng lồ trong thời gian thực.',
      },
      {
        id: 'opt-reader-scans-all',
        label:
          'Reader quét lần lượt từng trang trong hàng triệu tài liệu, còn Retriever chỉ làm nhiệm vụ kiểm tra chính tả câu trả lời',
        feedback:
          'Chạy mô hình đọc hiểu nặng nề trên hàng triệu trang cho một truy vấn là bất khả thi về độ trễ và chi phí tính toán.',
      },
      {
        id: 'opt-retriever-generates',
        label:
          'Retriever tự viết câu trả lời hoàn chỉnh từ đầu, còn Reader chịu trách nhiệm tạo vector embedding cho tài liệu mới',
        feedback:
          'Bạn đã đảo ngược vai trò của hai mô-đun: Retriever chỉ trả về danh sách các đoạn trích xếp hạng chứ không sinh văn bản trả lời.',
      },
      {
        id: 'opt-rag-token-index',
        label:
          'Cả hai thành phần đều chỉ chạy một lần lúc lập chỉ mục offline và không tham gia xử lý khi người dùng đặt câu hỏi',
        feedback:
          'Việc lập chỉ mục diễn ra offline, nhưng cả Retriever lẫn Reader đều phải hoạt động trực tuyến mỗi khi tiếp nhận truy vấn mới.',
      },
    ],
    correctOptionId: 'opt-two-stage',
    knowledge: {
      title: 'Phân công hai chặng Retriever và Reader trong RAG',
      paragraphs: [
        'Một mô hình ngôn ngữ không thể trực tiếp đọc hết hàng trăm nghìn văn bản cho mỗi câu hỏi, vì vậy kiến trúc RAG chia quy trình thành hai chặng rõ rệt. Chặng đầu là Retriever nhận tập tài liệu lớn cùng câu hỏi để trả về top-K đoạn có độ tương đồng cao nhất với chi phí tính toán thấp.',
        'Chặng sau là Reader (hoặc Generator) nhận câu hỏi gốc ghép cùng các đoạn vừa truy xuất để đọc hiểu và viết ra câu trả lời cuối cùng. Ở mức độ mô hình hóa xác suất, hệ thống có thể chọn một đoạn duy nhất cho toàn bộ câu trả lời theo kiểu RAG-Sequence, hoặc thay đổi trọng số dựa trên từng đoạn khác nhau ở mỗi token sinh ra theo kiểu RAG-Token.',
        'Việc tách bạch hai chặng cũng cho phép nâng cấp độc lập: bạn có thể cải thiện bộ tìm kiếm hoặc thay một mô hình sinh câu trả lời mới mà không phải thiết kế lại từ đầu.',
      ],
    },
  },
  {
    id: 'chunking-size-overlap',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-1',
    lessonId: 'lesson-rag-01',
    orderInQuiz: 3,
    shortTitle: 'Kích thước chunk và overlap',
    prompt:
      'Khi chia nhỏ tài liệu hướng dẫn kỹ thuật để lập chỉ mục vector, vì sao người ta thường chọn kích thước đoạn vừa phải (khoảng 100 đến 500 token) và thêm 10 đến 20 phần trăm overlap giữa các đoạn liên tiếp?',
    options: [
      {
        id: 'opt-balance-and-boundary',
        label:
          'Đoạn vừa phải tránh mất ngữ cảnh do quá ngắn hoặc pha loãng nhiều chủ đề do quá dài, còn overlap ngăn câu chữ bị cắt đôi ở ranh giới',
        feedback:
          'Chính xác. Kích thước hợp lý giúp vector embedding giữ nét nghĩa tập trung, trong khi phần gối đầu bảo toàn thông tin vắt ngang hai đoạn.',
      },
      {
        id: 'opt-compress-storage',
        label:
          'Overlap giúp nén dung lượng ổ cứng lưu trữ vector xuống còn một nửa so với lưu cả câu văn gốc',
        feedback:
          'Thêm phần gối đầu thực chất làm tổng số đoạn và dung lượng chỉ mục tăng lên nhẹ để đổi lấy chất lượng truy xuất chứ không giúp nén dữ liệu.',
      },
      {
        id: 'opt-bypass-token-limit',
        label:
          'Chia đoạn nhỏ với overlap cho phép bỏ qua hoàn toàn bước tạo embedding mà vẫn tìm kiếm được bằng phép nhân ma trận',
        feedback:
          'Mọi đoạn sau khi chia vẫn phải được đưa qua mô hình embedding hoặc bộ lập chỉ mục từ khóa mới có thể tìm kiếm.',
      },
      {
        id: 'opt-remove-duplicates',
        label:
          'Kích thước 500 token là giới hạn cứng của mọi mô hình ngôn ngữ hiện đại nên không thể đọc văn bản dài hơn',
        feedback:
          'Các mô hình hiện đại đọc được hàng chục đến hàng trăm nghìn token; giới hạn đoạn nhỏ nhằm giữ độ tinh khiết ngữ nghĩa cho mỗi vector truy xuất.',
      },
    ],
    correctOptionId: 'opt-balance-and-boundary',
    knowledge: {
      title: 'Cân bằng kích thước chunk và bảo toàn ranh giới với overlap',
      paragraphs: [
        'Mỗi đoạn văn bản sau khi cắt sẽ được nén thành một vector có số chiều cố định, nên kích thước chunk quyết định trực tiếp độ sắc nét của tín hiệu tìm kiếm. Nếu cắt quá nhỏ, đoạn trích thiếu bối cảnh xung quanh khiến vector trở nên mơ hồ; ngược lại, nếu gộp quá dài, một vector duy nhất phải gánh nhiều chủ đề khác nhau và bị trung bình hóa ngữ nghĩa.',
        'Trong chiến lược fixed-size chunking phổ biến từ 100 đến 500 token, việc cắt cứng theo số lượng token rất dễ chặt đứt một câu quan trọng ngay giữa chừng, chẳng hạn tách tên hạng mục khỏi hạn chót nộp bài. Thêm khoảng 10 đến 20 phần trăm phần gối đầu overlap đảm bảo thông tin nằm sát mép vẫn xuất hiện trọn vẹn ở ít nhất một đoạn.',
        'Ngoài ra, với các tài liệu có cấu trúc rõ ràng như quy định hay mã nguồn, chia theo ranh giới logic như tiêu đề mục và đoạn văn (semantic hoặc structure chunking) thường bảo toàn mạch ý tốt hơn cắt đều tăm tắp.',
      ],
    },
  },
  {
    id: 'contextual-retrieval',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-1',
    lessonId: 'lesson-rag-01',
    orderInQuiz: 4,
    shortTitle: 'Contextual & Late Chunking',
    prompt:
      'Một đoạn chunk trích từ báo cáo tài chính chỉ ghi: "Doanh thu của công ty tăng 3% so với quý trước." Nếu đứng riêng lẻ, câu truy vấn "Tăng trưởng doanh thu của ACME Corp quý 2 năm 2023 là bao nhiêu?" rất khó khớp trúng đoạn này. Hai kỹ thuật nào khắc phục trực tiếp lỗi mất bối cảnh này?',
    options: [
      {
        id: 'opt-contextual-and-late',
        label:
          'Contextual Retrieval (thêm câu tóm tắt ngữ cảnh tài liệu vào đầu mỗi chunk) hoặc Late Chunking (mã hóa cả tài liệu trước khi gộp vector từng span)',
        feedback:
          'Chính xác. Cả hai cách đều gắn lại thông tin thực thể và thời gian từ toàn văn bản vào biểu diễn của từng đoạn trích nhỏ.',
      },
      {
        id: 'opt-increase-topk',
        label:
          'Giảm kích thước mỗi chunk xuống còn 5 token và giữ nguyên văn bản thô không bổ sung thêm thông tin gì',
        feedback:
          'Cắt nhỏ hơn nữa chỉ khiến đoạn văn càng cụt lủn và mất hẳn mối liên hệ với tên công ty hoặc mốc thời gian ở đầu tài liệu.',
      },
      {
        id: 'opt-drop-idf',
        label:
          'Xóa toàn bộ tên riêng và số liệu khỏi câu hỏi của người dùng trước khi đưa vào bộ tìm kiếm',
        feedback:
          'Bỏ tên công ty và thời gian trong truy vấn sẽ kéo về vô số đoạn doanh thu của các công ty và thời điểm hoàn toàn sai lệch.',
      },
      {
        id: 'opt-random-shuffle',
        label:
          'Xáo trộn ngẫu nhiên thứ tự các câu trong tài liệu gốc trước khi cắt đoạn để phân tán tên công ty ra khắp nơi',
        feedback:
          'Xáo trộn thứ tự câu phá hủy logic mạch văn của tài liệu và làm hỏng cả phần đọc hiểu của Reader.',
      },
    ],
    correctOptionId: 'opt-contextual-and-late',
    knowledge: {
      title: 'Khắc phục đoạn văn mồ côi bằng Contextual Retrieval và Late Chunking',
      paragraphs: [
        'Khi cắt một tài liệu dài thành hàng trăm đoạn nhỏ, các đoạn nằm ở phần thân thường chứa đại từ thay thế như "công ty", "quý trước" hoặc "mức phạt này" mà không lặp lại tên chủ thể ở đầu văn bản. Kết quả là cả BM25 lẫn vector embedding đều không tìm thấy tên thực thể khi người dùng hỏi trực diện.',
        'Contextual Retrieval giải quyết bằng cách nhờ một mô hình ngôn ngữ nhìn toàn bộ tài liệu gốc và viết thêm vài dòng ngữ cảnh ngắn gọn vào đầu mỗi đoạn trước khi lập chỉ mục, giúp cả từ khóa lẫn vector đều giữ được danh tính thực thể và thời điểm.',
        'Trong khi đó, Late Chunking đi theo hướng không tốn lượt gọi mô hình sinh chữ nào: nó đưa nguyên tài liệu dài qua một bộ mã hóa ngữ cảnh dài để mọi token hấp thụ thông tin xung quanh trước, rồi mới tính trung bình vector token trong phạm vi từng đoạn.',
      ],
      comparison: {
        leftTitle: 'Contextual Retrieval',
        leftText:
          'Thêm câu giải thích ngắn vào văn bản của chunk; cải thiện đồng thời cả tìm kiếm từ khóa BM25 lẫn vector.',
        rightTitle: 'Late Chunking',
        rightText:
          'Không cần gọi LLM và không làm phình số token lưu trữ; ngữ cảnh toàn bài nằm sẵn trong vector sau khi gộp.',
      },
    },
  },
  {
    id: 'raptor-and-hnsw-indexing',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-1',
    lessonId: 'lesson-rag-01',
    orderInQuiz: 5,
    shortTitle: 'Chỉ mục RAPTOR và HNSW',
    prompt:
      'Người dùng thường hỏi những câu mang tính tổng quan toàn tài liệu như "Chủ đề trung tâm xuyên suốt báo cáo này là gì?", trong khi hệ thống phải tìm kiếm nhanh trên hàng triệu vector. Sự kết hợp giữa RAPTOR và HNSW giải quyết hai nhu cầu này như thế nào?',
    options: [
      {
        id: 'opt-raptor-tree-hnsw-graph',
        label:
          'RAPTOR gom cụm và tóm tắt các đoạn theo cấu trúc cây đa tầng cho câu hỏi khái quát, còn HNSW dựng đồ thị nhiều lớp để tìm vector gần đúng theo số bước log N',
        feedback:
          'Chính xác. Cây tóm tắt đa tầng giúp truy xuất được ý bao quát, trong khi đồ thị HNSW thay thế việc quét vét cạn tốn kém trên kho vector lớn.',
      },
      {
        id: 'opt-raptor-sorts-hnsw-deletes',
        label:
          'RAPTOR xóa bớt 90% tài liệu cũ để giữ câu hỏi ngắn, còn HNSW chỉ chạy phép quét tuần tự toàn bộ tập vector nhằm đạt độ chính xác tuyệt đối',
        feedback:
          'RAPTOR không xóa dữ liệu mà tạo thêm các nút tóm tắt cấp cao, và HNSW là thuật toán tìm gần đúng chứ không quét tuần tự toàn bộ.',
      },
      {
        id: 'opt-only-leaf-nodes',
        label:
          'RAPTOR chia nhỏ thêm các câu thành từng từ đơn, còn HNSW chuyển đổi mọi vector số thực thành văn bản thuần để dùng regex',
        feedback:
          'Mô tả này trái ngược hoàn toàn: RAPTOR đi từ chi tiết lên tóm tắt cấp cao và HNSW tìm kiếm trên không gian vector đa chiều.',
      },
      {
        id: 'opt-exact-scan-faster',
        label:
          'HNSW ép buộc so sánh khoảng cách với từng vector ở mọi tầng nên chậm hơn quét vét cạn nhưng dùng ít bộ nhớ hơn',
        feedback:
          'HNSW đánh đổi một chút độ phủ để tăng tốc độ vượt bậc nhờ nhảy tham lam từ lớp thưa trên xuống lớp đáy chứ không quét mọi vector.',
      },
    ],
    correctOptionId: 'opt-raptor-tree-hnsw-graph',
    knowledge: {
      title: 'Cây tóm tắt RAPTOR và đồ thị tìm kiếm vector HNSW',
      paragraphs: [
        'Truy xuất theo từng đoạn lẻ hoạt động tốt với câu hỏi chi tiết nhưng bất lực trước câu hỏi tổng hợp trải dài qua nhiều trang. RAPTOR khắc phục bằng cách dựng một cây phân cấp từ dưới lên: các đoạn gốc ở tầng lá được mã hóa thành vector, gom cụm theo chủ đề rồi dùng mô hình tóm tắt từng cụm thành nút cha và lặp lại lên các tầng cao hơn. Nhờ vậy, câu hỏi chi tiết khớp vào lá còn câu hỏi khái quát khớp thẳng vào các nút tóm tắt.',
        'Khi số lượng vector lên tới hàng triệu, phép tìm kiếm chính xác bằng cách quét toàn bộ kho tốn thời gian tỷ lệ thuận với số vector và số chiều. HNSW (Hierarchical Navigable Small World) giải quyết bài toán tốc độ bằng đồ thị lân cận nhiều lớp: các lớp trên chỉ chứa ít điểm để thực hiện bước nhảy lớn hướng về vùng gần truy vấn, trước khi hạ dần xuống lớp đáy chứa toàn bộ vector để tinh chỉnh kết quả trong khoảng log N bước với độ phủ rất cao.',
      ],
    },
  },

  // ======================== QUIZ 2 ========================
  {
    id: 'bm25-keyword-matching',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-2',
    lessonId: 'lesson-rag-01',
    orderInQuiz: 1,
    shortTitle: 'BM25 và khớp từ khóa',
    notebookId: 'nb-02-rag-tools',
    prompt:
      'Vì sao thuật toán BM25 vẫn được dùng rộng rãi trong các hệ thống tìm kiếm hiện đại, đặc biệt khi người dùng tra cứu mã lỗi như "ERR_TLS_409" hoặc mã sản phẩm cụ thể?',
    options: [
      {
        id: 'opt-bm25-exact-saturation',
        label:
          'BM25 đối chiếu chính xác từ khóa hiếm qua trọng số IDF, đồng thời có cơ chế bão hòa tần suất lặp từ (k1) và chuẩn hóa độ dài văn bản (b)',
        feedback:
          'Chính xác. Bão hòa tần suất ngăn văn bản spam từ khóa chiếm đỉnh, chuẩn hóa độ dài giữ công bằng cho đoạn ngắn, còn IDF ưu tiên mã định danh hiếm.',
      },
      {
        id: 'opt-bm25-paraphrase',
        label:
          'BM25 tự động hiểu mọi từ đồng nghĩa và cách diễn đạt lại câu nhờ mạng neural mã hóa ngữ nghĩa sâu',
        feedback:
          'BM25 chỉ đếm khớp từ vựng bề mặt chứ không có biểu diễn ngữ nghĩa nên sẽ trượt nếu tài liệu dùng từ đồng nghĩa khác hẳn câu hỏi.',
      },
      {
        id: 'opt-bm25-no-index',
        label:
          'BM25 không cần xây dựng chỉ mục đảo trước mà đọc lại từng ký tự trên đĩa cứng cho mỗi truy vấn',
        feedback:
          'BM25 đạt tốc độ vài chục mili-giây chính nhờ sử dụng chỉ mục đảo (inverted index) được lập sẵn.',
      },
      {
        id: 'opt-bm25-infinite-tf',
        label:
          'BM25 nhân tuyến tính điểm số theo số lần từ xuất hiện nên tài liệu lặp lại một từ 100 lần luôn thắng tài liệu nhắc 3 lần',
        feedback:
          'Nhược điểm tăng tuyến tính thuộc về TF-IDF cơ bản; BM25 đưa tham số k1 vào để làm bão hòa lợi ích khi một từ lặp lại quá nhiều.',
      },
    ],
    correctOptionId: 'opt-bm25-exact-saturation',
    knowledge: {
      title: 'Sức mạnh của BM25 trong tìm kiếm từ khóa chính xác',
      paragraphs: [
        'Dù các mô hình embedding ngày càng mạnh, BM25 vẫn là xương sống của nhiều công cụ tìm kiếm thực tế nhờ tốc độ cao và khả năng bắt trúng các chuỗi ký tự đặc thù như mã lỗi, số hiệu hóa đơn hay tên hàm nội bộ. Công thức của BM25 đánh giá mức độ liên quan dựa trên ba yếu tố: độ hiếm của từ trên toàn kho tài liệu (IDF), tần suất xuất hiện trong đoạn văn và độ dài tương đối của đoạn văn đó.',
        'Điểm tinh tế của BM25 so với TF-IDF cổ điển nằm ở hai tham số điều tiết. Tham số k1 tạo ra đường cong bão hòa khiến một từ lặp lại 50 lần không cho điểm cao gấp 10 lần so với xuất hiện 5 lần, tránh bẫy nhồi nhét từ khóa. Trong khi đó, tham số b chuẩn hóa độ dài tài liệu để các đoạn văn dài lê thê không tự động lấn át các đoạn ngắn gọn nhưng trúng ý.',
        'Điểm yếu cố hữu của BM25 là sự phụ thuộc vào trùng khớp mặt chữ, nên nó cần đi cùng tìm kiếm vector khi câu hỏi dùng cách diễn đạt gián tiếp.',
      ],
    },
  },
  {
    id: 'dense-passage-retrieval',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-2',
    lessonId: 'lesson-rag-01',
    orderInQuiz: 2,
    shortTitle: 'Truy xuất vector dày đặc',
    prompt:
      'Điểm khác biệt cốt lõi trong cách hoạt động và huấn luyện của Dense Passage Retrieval (DPR) giúp nó vượt qua BM25 ở những câu hỏi diễn đạt đồng nghĩa là gì?',
    options: [
      {
        id: 'opt-dpr-biencoder',
        label:
          'DPR dùng hai bộ mã hóa riêng cho câu hỏi và đoạn văn vào cùng không gian vector, huấn luyện bằng contrastive loss với in-batch negatives và BM25 hard negatives',
        feedback:
          'Chính xác. Kiến trúc bi-encoder cho phép tính sẵn toàn bộ vector tài liệu từ trước, còn hard negatives từ BM25 dạy mô hình phân biệt đoạn dễ gây nhầm lẫn.',
      },
      {
        id: 'opt-dpr-cross-all',
        label:
          'DPR ghép trực tiếp câu hỏi với từng đoạn văn trong hàng triệu tài liệu qua một mạng attention chung ở lúc truy vấn',
        feedback:
          'Ghép chung câu hỏi và đoạn văn vào một mô hình duy nhất là cách làm của Cross-encoder, không phải bi-encoder của DPR.',
      },
      {
        id: 'opt-dpr-no-training',
        label:
          'DPR hoàn toàn không dùng mạng neural mà chỉ đếm tỷ lệ chữ cái trùng lặp giữa câu hỏi và tiêu đề bài viết',
        feedback:
          'DPR dựa trên hai mô hình BERT được tinh chỉnh chuyên biệt cho nhiệm vụ truy xuất ngữ nghĩa.',
      },
      {
        id: 'opt-dpr-exact-codes',
        label:
          'DPR chuyên dùng để khớp từng ký tự mã lỗi hiếm tốt hơn chỉ mục đảo mà không cần dữ liệu cặp hỏi đáp',
        feedback:
          'Truy xuất dày đặc mạnh ở hiểu nghĩa và diễn đạt tương đương, nhưng thực tế lại yếu hơn BM25 ở các chuỗi mã hiếm và cần cặp huấn luyện.',
      },
    ],
    correctOptionId: 'opt-dpr-biencoder',
    knowledge: {
      title: 'Dense Passage Retrieval và huấn luyện đối chiếu bi-encoder',
      paragraphs: [
        'Dense Passage Retrieval (DPR) giải quyết giới hạn lệch từ vựng của tìm kiếm thưa bằng kiến trúc hai nhánh độc lập gọi là bi-encoder: một bộ mã hóa biến câu hỏi thành vector q(x) và một bộ mã hóa biến đoạn văn thành vector d(z). Độ liên quan được đo bằng tích vô hướng hoặc độ tương đồng cosine, cho phép tính trước toàn bộ vector tài liệu offline và tìm top-K nhanh qua thuật toán tìm tích vô hướng cực đại (MIPS).',
        'Để không gian vector phân tách tốt đoạn đúng khỏi đoạn sai, DPR dùng hàm mất mát đối chiếu kéo vector câu hỏi lại gần đoạn chứa đáp án và đẩy ra xa các đoạn nhiễu. Ngoài các mẫu âm lấy ngay trong cùng lô huấn luyện (in-batch negatives), việc bổ sung mẫu âm khó (hard negatives) do BM25 tìm nhầm là chìa khóa giúp mô hình học cách phân biệt những đoạn trùng nhiều từ khóa nhưng sai ngữ cảnh, chỉ cần khoảng 1.000 cặp hỏi đáp chất lượng đã có thể vượt BM25 trên nhiều bộ dữ liệu.',
      ],
    },
  },
  {
    id: 'hybrid-search-rrf',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-2',
    lessonId: 'lesson-rag-01',
    orderInQuiz: 3,
    shortTitle: 'Hybrid Search với RRF',
    notebookId: 'nb-02-rag-tools',
    prompt:
      'Khi kết hợp danh sách kết quả từ BM25 (thang điểm không giới hạn) và bộ tìm kiếm vector (thang cosine từ -1 đến 1), vì sao kỹ thuật Reciprocal Rank Fusion (RRF) chỉ dùng thứ hạng thay vì cộng trực tiếp điểm số thô?',
    snippetLines: [
      'RRF(d) = sum over r of 1 / (k + rank_r(d))   with k = 60',
    ],
    options: [
      {
        id: 'opt-rrf-rank-invariant',
        label:
          'Điểm thô của hai bộ tìm kiếm không cùng thang đo nên khó cộng trực tiếp; dùng thứ hạng giúp trộn ổn định mà không cần tinh chỉnh hệ số theo từng kho dữ liệu',
        feedback:
          'Chính xác. RRF triệt tiêu sự khập khiễng giữa điểm BM25 và cosine similarity, đồng thời ưu tiên những tài liệu đứng cao ở nhiều bộ truy xuất.',
      },
      {
        id: 'opt-rrf-faster-index',
        label:
          'RRF xóa bỏ hoàn toàn cả chỉ mục đảo lẫn cơ sở dữ liệu vector để lưu mọi tài liệu trong một bảng thứ hạng tĩnh duy nhất',
        feedback:
          'RRF chỉ chạy ở bước hậu xử lý để hợp nhất đầu ra sau khi cả hai bộ truy xuất đã thực thi xong truy vấn.',
      },
      {
        id: 'opt-rrf-k-zero',
        label:
          'Hằng số k = 60 nhằm bỏ qua hoàn toàn các tài liệu nằm trong top 10 của cả hai danh sách',
        feedback:
          'Tài liệu ở top đầu có rank nhỏ nhất nên nhận đóng góp 1 / (k + rank) lớn nhất; hằng số k giúp làm dịu chênh lệch cực đoan giữa hạng 1 và hạng 2.',
      },
      {
        id: 'opt-rrf-replaces-llm',
        label:
          'Công thức RRF tự động sinh ra câu trả lời tiếng Việt hoàn chỉnh mà không cần gọi đến Reader hay LLM nữa',
        feedback:
          'RRF chỉ sắp xếp lại danh sách tài liệu ứng viên để đưa vào cho mô hình đọc hiểu ở chặng sau.',
      },
    ],
    correctOptionId: 'opt-rrf-rank-invariant',
    knowledge: {
      title: 'Hybrid Search và phép trộn thứ hạng Reciprocal Rank Fusion',
      paragraphs: [
        'Tìm kiếm từ khóa BM25 và tìm kiếm vector mắc hai kiểu lỗi bổ sung cho nhau: BM25 bỏ lỡ câu đồng nghĩa còn vector dễ trượt mã lỗi hay tên định danh hiếm gặp. Chạy song song cả hai rồi hợp nhất kết quả thành hybrid search giúp giữ lại ưu thế của cả hai thế giới.',
        'Tuy nhiên, cộng trực tiếp điểm BM25 (có thể dao động từ vài đơn vị đến hàng chục) với điểm cosine của vector (nằm trong khoảng từ âm 1 đến 1) rất dễ làm một bên lấn át hoàn toàn bên kia tùy theo độ dài kho tài liệu. Reciprocal Rank Fusion (RRF) giải quyết gọn gàng bằng cách bỏ qua điểm thô và chỉ cộng nghịch đảo của thứ hạng cộng thêm hằng số làm mịn k thường đặt bằng 60.',
        'Nhờ tính chất không phụ thuộc thang điểm, RRF hoạt động ổn định trên nhiều bộ dữ liệu khác nhau mà không đòi hỏi phải cân chỉnh lại trọng số thủ công, đồng thời dễ mở rộng để gộp thêm nhiều hơn hai bộ truy xuất.',
      ],
    },
  },
  {
    id: 'reranking-and-colbert',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-2',
    lessonId: 'lesson-rag-01',
    orderInQuiz: 4,
    shortTitle: 'Reranking và ColBERT',
    prompt:
      'So với bi-encoder truyền thống nén mỗi đoạn văn thành một vector duy nhất, cơ chế late interaction của ColBERT và bước reranking bằng Cross-encoder khắc phục điểm yếu nào trong truy xuất?',
    options: [
      {
        id: 'opt-token-and-cross',
        label:
          'Cross-encoder cho câu hỏi và đoạn văn tương tác attention đầy đủ trên danh sách rút gọn, còn ColBERT giữ một vector cho mỗi token và tính MaxSim lúc chấm điểm',
        feedback:
          'Chính xác. Giữ chi tiết ở cấp độ token hoặc cho phép tương tác chéo giúp tránh mất thông tin khi ép cả đoạn dài vào một vector đơn.',
      },
      {
        id: 'opt-cross-runs-first',
        label:
          'Cross-encoder được chạy đầu tiên trên toàn bộ hàng triệu tài liệu vì tốc độ nhanh hơn chỉ mục đảo của BM25 hàng trăm lần',
        feedback:
          'Cross-encoder rất chậm vì phải chạy mô hình qua từng cặp câu hỏi và đoạn văn trực tuyến, nên chỉ dùng để sắp xếp lại vài chục ứng viên rút gọn.',
      },
      {
        id: 'opt-colbert-one-vector',
        label:
          'ColBERT nén toàn bộ tài liệu hàng nghìn trang thành đúng một con số thực duy nhất để loại bỏ nhu cầu lưu trữ token',
        feedback:
          'Ngược lại, ColBERT lưu một vector cho từng token của đoạn văn nên tốn dung lượng chỉ mục hơn bi-encoder để đổi lấy độ chính xác tinh tế.',
      },
      {
        id: 'opt-no-precompute',
        label:
          'Cả ColBERT và Cross-encoder đều cấm tính toán trước bất kỳ vector nào của tài liệu trước khi người dùng đặt câu hỏi',
        feedback:
          'ColBERT vẫn mã hóa độc lập và lưu sẵn vector token của toàn bộ tài liệu offline, chỉ thực hiện phép đối chiếu MaxSim khi có truy vấn.',
      },
    ],
    correctOptionId: 'opt-token-and-cross',
    knowledge: {
      title: 'Độ sâu tương tác giữa Bi-encoder, ColBERT và Cross-encoder',
      paragraphs: [
        'Khi một bi-encoder như DPR nén cả đoạn văn dài hàng trăm từ vào duy nhất một vector, nhiều chi tiết tinh tế có thể bị nhòa đi. Ở thái cực ngược lại, Cross-encoder ghép chung câu hỏi và đoạn văn đưa qua cùng một mạng Transformer để mọi token hai bên chú ý lẫn nhau từ đầu đến cuối, mang lại độ chính xác xếp hạng rất cao nhưng lại quá chậm để quét toàn bộ kho dữ liệu.',
        'Vì thế, kiến trúc thực tế thường dùng bi-encoder hoặc hybrid search để lọc nhanh top 50 đến 100 ứng viên, rồi giao danh sách ngắn đó cho Cross-encoder làm bước reranking tinh lọc lại top 5 cuối cùng.',
        'ColBERT nằm ở điểm cân bằng thông minh giữa hai cực qua cơ chế late interaction: nó vẫn mã hóa câu hỏi và đoạn văn độc lập để lưu sẵn chỉ mục offline, nhưng giữ nguyên một vector cho từng token thay vì gộp chung. Lúc chấm điểm, mỗi token trong câu hỏi chỉ cần tìm vector token khớp nhất trong đoạn văn qua phép MaxSim rồi cộng tổng lại.',
      ],
      comparison: {
        leftTitle: 'Cross-encoder (Reranker)',
        leftText:
          'Tương tác attention đầy đủ giữa câu hỏi và đoạn văn; chính xác nhất nhưng chậm, chỉ hợp chạy trên shortlist.',
        rightTitle: 'ColBERT (Late interaction)',
        rightText:
          'Lưu vector theo từng token từ trước và khớp bằng MaxSim lúc truy vấn; giữ bằng chứng chi tiết ở quy mô lớn.',
      },
    },
  },
  {
    id: 'agentic-rag-self-rag',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-2',
    lessonId: 'lesson-rag-01',
    orderInQuiz: 5,
    shortTitle: 'Agentic RAG và Self-RAG',
    prompt:
      'Điểm nâng cấp căn bản của Agentic RAG (như Self-RAG, CRAG, Search-R1) so với pipeline RAG một lượt truyền thống là gì?',
    options: [
      {
        id: 'opt-retrieval-as-action',
        label:
          'Biến truy xuất thành một hành động trong vòng lặp: agent tự quyết định có cần tìm hay không, tự viết lại truy vấn và đánh giá kết quả đã đủ chưa trước khi trả lời',
        feedback:
          'Chính xác. Thay vì tìm kiếm mù quáng đúng một lần cho mọi câu hỏi, agent biết phản tỉnh chất lượng tài liệu và lặp lại tìm kiếm khi cần.',
      },
      {
        id: 'opt-disable-retriever',
        label:
          'Loại bỏ hoàn toàn bộ tìm kiếm tài liệu ngoài để mô hình chỉ suy luận bằng trọng số nội tại',
        feedback:
          'Agentic RAG không bỏ truy xuất mà trao quyền chủ động điều khiển quá trình truy xuất cho agent.',
      },
      {
        id: 'opt-unlimited-loop',
        label:
          'Bắt buộc agent phải gọi tìm kiếm ít nhất 50 vòng cho mỗi câu hỏi đơn giản để đảm bảo độ phủ tối đa',
        feedback:
          'Mục tiêu của Agentic RAG là biết lúc nào không cần tìm và biết dừng đúng lúc, tránh lãng phí vòng lặp vô ích.',
      },
      {
        id: 'opt-ignore-conflicts',
        label:
          'Gộp tất cả tài liệu tìm được kể cả thông tin nhiễu hay mâu thuẫn mà không qua bất kỳ bước kiểm tra độ liên quan nào',
        feedback:
          'Các khung như Self-RAG hay CRAG sinh ra chính để chấm điểm độ liên quan và phát hiện bằng chứng yếu hoặc mâu thuẫn.',
      },
    ],
    correctOptionId: 'opt-retrieval-as-action',
    knowledge: {
      title: 'Đưa truy xuất vào vòng lặp ra quyết định của Agentic RAG',
      paragraphs: [
        'Pipeline RAG cổ điển chạy theo đường thẳng: nhận câu hỏi, tìm top-K một lần rồi sinh đáp án. Cách làm này lúng túng khi câu hỏi quá chung chung cần tách thành nhiều truy vấn con, hoặc khi lượt tìm đầu trả về các đoạn văn lệch chủ đề nhưng mô hình vẫn cố bịa câu trả lời từ dữ liệu rác đó.',
        'Agentic RAG biến việc truy xuất thành một hành động có điều kiện nằm trong vòng lặp điều khiển của agent với ba câu hỏi thường trực: có cần tìm kiếm cho yêu cầu này không, nên đặt câu truy vấn nào cho hiệu quả, và các đoạn vừa nhận đã đủ bằng chứng hay cần sửa truy vấn tìm tiếp.',
        'Các biến thể nổi bật giải quyết từng góc độ của vòng lặp này: Self-RAG huấn luyện mô hình tự sinh thẻ phản tỉnh để chấm độ liên quan và tính xác thực; CRAG dùng bộ đánh giá kiểm định chất lượng tài liệu để kích hoạt tìm kiếm thay thế khi điểm tin cậy thấp; còn Search-R1 tối ưu trực tiếp chiến lược tìm kiếm đa bước bằng học tăng cường.',
      ],
    },
  },

  // ======================== QUIZ 3 ========================
  {
    id: 'why-llms-need-tools',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-3',
    lessonId: 'lesson-tools-02',
    orderInQuiz: 1,
    shortTitle: 'Vì sao LLM cần công cụ',
    prompt:
      'Một agent hỗ trợ khách hàng cần kiểm tra tồn kho trực tiếp trong cơ sở dữ liệu nội bộ, tính chính xác chiết khấu bậc thang cho đơn hàng 18 chữ số và gửi hóa đơn qua API kế toán. Nhóm năng lực nào của công cụ ngoài giải thích lý do LLM không thể tự làm thay các bước này?',
    options: [
      {
        id: 'opt-compute-unseen-reach',
        label:
          'Những gì LLM không tính chính xác được (số học lớn), không thấy lúc huấn luyện (dữ liệu nội bộ/thời gian thực) và không chạm tới được (API, trạng thái sống)',
        feedback:
          'Chính xác. Công cụ bù đắp trọn vẹn ba khoảng trống cố hữu của mô hình sinh văn bản: tính toán xác định, tri thức động riêng tư và tương tác hệ thống ngoài.',
      },
      {
        id: 'opt-tools-reduce-vocab',
        label:
          'Công cụ chỉ dùng để cắt ngắn từ vựng tiếng Anh thành tiếng Việt giúp giảm kích thước bộ từ điển của tokenizer',
        feedback:
          'Tokenizer là phần cố định trong kiến trúc mô hình và hoàn toàn không phải lý do sinh ra cơ chế gọi công cụ.',
      },
      {
        id: 'opt-llms-exact-math',
        label:
          'LLM vốn tính toán số học 20 chữ số chính xác tuyệt đối nên chỉ cần công cụ duy nhất cho việc vẽ biểu đồ màu sắc',
        feedback:
          'Thực nghiệm cho thấy độ chính xác zero-shot của LLM tụt dốc rất nhanh khi số chữ số hoặc độ phức tạp bài toán tăng lên.',
      },
      {
        id: 'opt-tools-replace-prompt',
        label:
          'Khi gắn công cụ, hệ thống không cần cung cấp prompt hay yêu cầu của người dùng nữa vì API sẽ tự đoán ý định',
        feedback:
          'Mô hình vẫn cần đọc yêu cầu người dùng để quyết định chọn công cụ nào và truyền tham số gì cho khớp.',
      },
    ],
    correctOptionId: 'opt-compute-unseen-reach',
    knowledge: {
      title: 'Ba khoảng trống buộc LLM phải dùng công cụ bên ngoài',
      paragraphs: [
        'Mô hình ngôn ngữ được huấn luyện để dự đoán token tiếp theo chứ không phải để thực thi phép tính xác định hay đọc trạng thái thay đổi từng giây của thế giới. Khoảng trống thứ nhất là những gì mô hình không thể tự tính ổn định ở quy mô lớn như nhân số nhiều chữ số hay suy luận logic nhiều bước, nơi một máy tính bỏ túi hay trình thông dịch code giải quyết chính xác tuyệt đối.',
        'Khoảng trống thứ hai là dữ liệu mô hình chưa từng thấy khi huấn luyện, bao gồm sự kiện mới xảy ra, thông tin đuôi dài và dữ liệu riêng tư của doanh nghiệp. Khoảng trống thứ ba là khả năng vươn ra ngoài văn bản để đọc cảm biến, đồng hồ hệ thống, cơ sở dữ liệu hay gửi lệnh tới API dịch vụ.',
        'Công cụ chính là giao diện hàm nối mô hình tới các chương trình bên ngoài: mô hình chỉ cần sinh ra tên hàm và tham số đầu vào phù hợp, còn việc thực thi tin cậy được giao cho phần mềm truyền thống.',
      ],
    },
  },
  {
    id: 'toolformer-self-teaching',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-3',
    lessonId: 'lesson-tools-02',
    orderInQuiz: 2,
    shortTitle: 'Toolformer tự học gọi API',
    prompt:
      'Trong phương pháp tự giám sát của Toolformer, làm thế nào mô hình tự lọc ra được những lời gọi API thật sự hữu ích trong tập dữ liệu huấn luyện tổng hợp?',
    options: [
      {
        id: 'opt-loss-reduction-filter',
        label:
          'Thực thi thử các lời gọi API ứng viên và chỉ giữ lại những lời gọi có kết quả trả về giúp giảm đáng kể cross-entropy loss khi dự đoán các token tiếp theo',
        feedback:
          'Chính xác. Nếu biết thêm kết quả từ công cụ giúp mô hình dự đoán phần văn bản phía sau chuẩn xác hơn hẳn so với khi không gọi, lời gọi đó mới đáng giữ để tinh chỉnh.',
      },
      {
        id: 'opt-human-label-all',
        label:
          'Thuê chuyên gia gán nhãn thủ công 100 phần trăm vị trí gọi hàm trên toàn bộ kho văn bản internet rồi mới chạy tiền huấn luyện',
        feedback:
          'Điểm đột phá của Toolformer là chỉ cần vài ví dụ mẫu cho mỗi API rồi tự tạo và lọc dữ liệu theo cơ chế tự giám sát.',
      },
      {
        id: 'opt-keep-shortest',
        label:
          'Giữ lại mọi lời gọi API miễn là chuỗi tham số truyền vào ngắn hơn 10 ký tự bất kể kết quả trả về đúng hay sai',
        feedback:
          'Độ dài tham số không phản ánh giá trị của công cụ; một lời gọi ngắn nhưng trả kết quả vô nghĩa sẽ bị bộ lọc theo loss loại bỏ.',
      },
      {
        id: 'opt-train-new-token',
        label:
          'Đóng băng toàn bộ trọng số mô hình và chỉ thêm một token đặc biệt duy nhất cho mỗi API mà không cần chạy thử API thật',
        feedback:
          'Học embedding token mới đại diện cho từng công cụ là ý tưởng của ToolkenGPT, còn Toolformer chạy thực thi API thật để lọc theo độ giảm loss.',
      },
    ],
    correctOptionId: 'opt-loss-reduction-filter',
    knowledge: {
      title: 'Cách Toolformer tự dạy mô hình khi nào nên gọi công cụ',
      paragraphs: [
        'Thách thức khi dạy mô hình dùng công cụ là dữ liệu văn bản tự nhiên trên mạng hiếm khi có sẵn dấu hiệu đánh dấu chỗ nào cần gọi máy tính hay công cụ tra cứu. Toolformer vượt qua rào cản này bằng quy trình tự giám sát ba bước chỉ từ một nhúm ví dụ mồi cho mỗi API.',
        'Đầu tiên, mô hình lấy mẫu các vị trí có xác suất cao để chèn thử lời gọi API ứng viên vào văn bản gốc. Tiếp theo, hệ thống thực thi thật các lời gọi đó để thu về kết quả trả lời.',
        'Ở bước lọc quyết định, Toolformer so sánh mức loss dự đoán các token phía sau giữa hai trường hợp: có cả lời gọi lẫn kết quả trả về so với không gọi hoặc gọi mà bỏ trống kết quả. Chỉ những lời gọi làm giảm loss vượt ngưỡng mới được giữ lại làm dữ liệu tinh chỉnh, giúp mô hình học chính xác công cụ nào nên gọi, gọi ở đâu và truyền đối số gì.',
      ],
    },
  },
  {
    id: 'tool-schema-design',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-3',
    lessonId: 'lesson-tools-02',
    orderInQuiz: 3,
    shortTitle: 'Thiết kế Tool JSON Schema',
    notebookId: 'nb-02-rag-tools',
    prompt:
      'Một công cụ dự báo thời tiết liên tục bị agent truyền nhầm tham số như `units: "C"` thay vì `"metric"`, hoặc bỏ quên tên thành phố. Cách thiết kế hợp đồng JSON Schema nào giải quyết dứt điểm lỗi này trước khi gọi API thật?',
    snippetLines: [
      'parameters: {',
      '  type: "object",',
      '  properties: { location: { type: "string" }, units: { enum: ["metric", "imperial"] } },',
      '  required: ["location"]',
      '}',
    ],
    options: [
      {
        id: 'opt-strict-schema-harness',
        label:
          'Khai báo rõ type, enum các giá trị hợp lệ, danh sách required cùng mô tả tường minh trong JSON Schema và để harness kiểm tra trước khi thực thi',
        feedback:
          'Chính xác. Ràng buộc kiểu, enum và trường bắt buộc giúp thu hẹp không gian sai số của mô hình và chặn các tham số lệch chuẩn ngay ở tầng kiểm tra.',
      },
      {
        id: 'opt-parse-free-text',
        label:
          'Xóa bỏ toàn bộ schema và cho mô hình tự viết câu lệnh URL REST thô tự do rồi gửi thẳng lên máy chủ API',
        feedback:
          'Bắt mô hình tự nhớ cấu trúc URL và tên tham số REST thủ công làm tăng mạnh tỷ lệ sai cú pháp và bịa tên trường.',
      },
      {
        id: 'opt-merge-into-one-string',
        label:
          'Gộp tất cả tham số thành một chuỗi văn bản duy nhất tên `query` để mô hình muốn viết gì vào cũng được',
        feedback:
          'Gộp vào một chuỗi tự do đẩy gánh nặng phân tích nhập nhằng sang phía backend và dễ làm mất các tham số tùy chọn chuẩn hóa.',
      },
      {
        id: 'opt-hide-descriptions',
        label:
          'Xóa hết phần description của hàm và từng trường để tiết kiệm token và buộc mô hình tự đoán ý nghĩa tên biến',
        feedback:
          'Thiếu mô tả rõ ràng về đơn vị hay phạm vi khiến mô hình dễ hiểu nhầm định dạng ngày tháng hoặc đơn vị đo.',
      },
    ],
    correctOptionId: 'opt-strict-schema-harness',
    knowledge: {
      title: 'Hợp đồng JSON Schema trong Function Calling',
      paragraphs: [
        'Ở thế hệ đầu khi gọi REST API trực tiếp, mô hình phải tự suy đoán đường dẫn endpoint, phương thức HTTP và cấu trúc phản hồi nên rất dễ sai sót. Cơ chế Function Calling chuyển giao tiếp từ hướng dẫn đọc cho người sang hợp đồng đọc cho máy thông qua JSON Schema.',
        'Một schema thiết kế tốt đóng vai trò vừa là tài liệu hướng dẫn cho mô hình, vừa là lưới lọc cho lớp điều phối harness. Khai báo rõ kiểu dữ liệu, tập giá trị enum khép kín cho các tùy chọn cố định, danh sách trường bắt buộc required và câu mô tả ngắn gọn về định dạng đơn vị sẽ giảm mạnh tình trạng bịa tên tham số hay nhầm kiểu dữ liệu.',
        'Khi mô hình xuất ra cặp tên hàm và tham số JSON, harness sẽ đối chiếu với schema trước khi chạy mã thật, đảm bảo dữ liệu bẩn không lọt xuống hệ thống hạ nguồn.',
      ],
    },
  },
  {
    id: 'massive-api-tool-retrieval',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-3',
    lessonId: 'lesson-tools-02',
    orderInQuiz: 4,
    shortTitle: 'Mở rộng lên hàng nghìn API',
    prompt:
      'Một doanh nghiệp tích hợp 2.000 API nội bộ vào agent, nhưng khi chèn toàn bộ định nghĩa schema vào prompt thì ngữ cảnh bị tràn và tỷ lệ chọn nhầm hoặc bịa tên hàm tăng vọt. Kiến trúc như Gorilla và ToolLLM xử lý bài toán quy mô lớn này ra sao?',
    options: [
      {
        id: 'opt-api-retriever-rat',
        label:
          'Dùng bộ truy xuất API lọc ra tập nhỏ các công cụ phù hợp nhất với từng yêu cầu, kết hợp huấn luyện nhận biết nhiễu truy xuất (Retrieval-Aware Training)',
        feedback:
          'Chính xác. Chỉ nạp top-K API liên quan giúp giữ gọn prompt, đồng thời RAT dạy mô hình biết khai thác hoặc bỏ qua tài liệu API truy xuất nhầm.',
      },
      {
        id: 'opt-drop-all-tools',
        label:
          'Xóa 1.995 API và ép người dùng chỉ được đặt các câu hỏi xoay quanh 5 hàm mặc định cố định',
        feedback:
          'Cắt bỏ phần lớn năng lực nghiệp vụ làm mất giá trị của hệ thống doanh nghiệp đa dịch vụ.',
      },
      {
        id: 'opt-repeat-prompt-10x',
        label:
          'Lặp lại danh sách 2.000 schema nhiều lần liên tiếp trong prompt để mô hình chú ý kỹ hơn vào tên từng hàm',
        feedback:
          'Lặp lại 2.000 định nghĩa chỉ làm context window nổ tung nhanh hơn và trầm trọng thêm hiệu ứng mất tập trung ở đoạn giữa.',
      },
      {
        id: 'opt-disable-validation',
        label:
          'Tắt bộ kiểm tra tên hàm để mô hình tự sáng tạo tên API mới mỗi khi không tìm thấy hàm mong muốn',
        feedback:
          'Cho phép gọi hàm không tồn tại là lỗi hallucinated tool, hoàn toàn không giải quyết được việc kết nối đúng API thật.',
      },
    ],
    correctOptionId: 'opt-api-retriever-rat',
    knowledge: {
      title: 'Mở rộng công cụ lên hàng nghìn API với truy xuất theo ngữ cảnh',
      paragraphs: [
        'Nhét hàng chục công cụ vào prompt vẫn hoạt động ổn, nhưng khi kho công cụ tăng lên mức 1.600 API như trong Gorilla hay 16.000 API ở ToolLLM, đưa toàn bộ tài liệu vào ngữ cảnh là bất khả thi. Độ dài prompt tăng vọt không chỉ đội chi phí mà còn khiến mô hình bị nhiễu giữa hàng trăm hàm có tên gần giống nhau.',
        'Cách tiếp cận chuẩn là áp dụng lại bài học của RAG ngay cho kho công cụ: dùng một bộ truy xuất API để tìm ra một nhóm nhỏ công cụ phù hợp nhất cho yêu cầu hiện tại rồi mới nạp schema của nhóm đó vào ngữ cảnh suy luận.',
        'Đặc biệt, Gorilla nhấn mạnh kỹ thuật Retrieval-Aware Training bằng cách đưa cả kết quả truy xuất đúng lẫn kết quả truy xuất sai vào quá trình tinh chỉnh, giúp mô hình không bị lừa khi bộ tìm kiếm API hoạt động kém, đồng thời dùng đối chiếu cây cú pháp AST để phát hiện sớm hành vi bịa đặt hàm hoặc tham số.',
      ],
    },
  },
  {
    id: 'tool-error-recovery',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-3',
    lessonId: 'lesson-tools-02',
    orderInQuiz: 5,
    shortTitle: 'Phục hồi khi Tool gọi lỗi',
    prompt:
      'Agent gọi hàm `book_flight(date="tomorrow", seats=2)` và harness trả về lỗi kiểm tra schema: `Invalid date format: expected YYYY-MM-DD`. Hành vi phục hồi nào thể hiện thiết kế vòng lặp gọi công cụ tốt nhất?',
    options: [
      {
        id: 'opt-parse-and-adapt',
        label:
          'Đọc thông báo lỗi có cấu trúc từ harness, tra ngày hiện tại hoặc đổi định dạng thành YYYY-MM-DD hợp lệ rồi gọi lại, kèm giới hạn số lần thử tối đa',
        feedback:
          'Chính xác. Phản hồi lỗi rõ ràng từ harness cho phép mô hình tự sửa tham số chính xác, trong khi ngưỡng thử lại ngăn vòng lặp kẹt vô hạn.',
      },
      {
        id: 'opt-blind-retry-same',
        label:
          'Giữ nguyên y hệt tham số `date="tomorrow"` và gọi lại liên tục 20 lần hy vọng hệ thống tự chấp nhận',
        feedback:
          'Gọi lặp lại đúng lệnh đang lỗi kiểm tra kiểu là một lỗi dây chuyền kinh điển khiến agent đốt token vô ích mà không tiến triển.',
      },
      {
        id: 'opt-hallucinate-success',
        label:
          'Bỏ qua thông báo lỗi và trả lời người dùng rằng vé máy bay đã được đặt thành công',
        feedback:
          'Bịa đặt trạng thái thành công khi công cụ báo thất bại là vi phạm nghiêm trọng độ tin cậy của hệ thống.',
      },
      {
        id: 'opt-crash-immediately',
        label:
          'Tắt ngay toàn bộ tiến trình máy chủ ở mọi lỗi nhỏ dù chỉ là sai định dạng ngày có thể tự sửa được',
        feedback:
          'Ngắt hệ thống ở lỗi tham số dễ sửa làm lãng phí khả năng tự thích ứng vốn là thế mạnh của agent.',
      },
    ],
    correctOptionId: 'opt-parse-and-adapt',
    knowledge: {
      title: 'Thiết kế vòng lặp phục hồi có kiểm soát khi Tool báo lỗi',
      paragraphs: [
        'Trong môi trường thực tế, lời gọi công cụ thường xuyên thất bại vì nhiều nguyên nhân: mô hình truyền sai định dạng ngày tháng, quên một bước kiểm tra tồn kho trước đó, hoặc API ngoài tạm thời quá tải. Nếu harness chỉ trả về một câu chung chung như "Error 400", mô hình không biết phải sửa trường nào và rất dễ rơi vào vòng lặp thử lại chính xác lệnh vừa hỏng.',
        'Thiết kế phục hồi đúng đắn bắt đầu từ việc harness trả về thông báo lỗi có cấu trúc, chỉ rõ trường nào sai, mong đợi kiểu dữ liệu gì hoặc thiếu bước tiền điều kiện nào. Với lỗi có thể tự sửa như định dạng tham số, agent đọc phản hồi đó để điều chỉnh đối số hoặc gọi công cụ lấy ngày hiện tại trước khi thử lại.',
        'Ngược lại, với lỗi quyền truy cập hoặc thiếu thông tin từ người dùng, agent cần lùi bước hoặc hỏi lại thay vì đoán bừa, đồng thời luôn có bộ đếm giới hạn số lần thử để đảm bảo an toàn.',
      ],
    },
  },

  // ======================== QUIZ 4 ========================
  {
    id: 'm-by-n-integration-problem',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-4',
    lessonId: 'lesson-tools-02',
    orderInQuiz: 1,
    shortTitle: 'Bài toán tích hợp M x N',
    prompt:
      'Trước khi có các chuẩn giao tiếp mở như Model Context Protocol (MCP), vì sao việc kết nối M ứng dụng AI khác nhau với N nguồn dữ liệu hoặc dịch vụ bên ngoài lại trở thành gánh nặng bảo trì khổng lồ?',
    options: [
      {
        id: 'opt-mxn-custom-glue',
        label:
          'Schema hàm gắn chặt trong mã nguồn từng ứng dụng khiến kỹ sư phải viết M x N bộ kết nối riêng lẻ; chuẩn mở đưa bài toán về M + N',
        feedback:
          'Chính xác. Khi cùng dùng một giao thức chuẩn, mỗi công cụ chỉ cần xây dựng server một lần và mọi host hỗ trợ chuẩn đó đều dùng lại được ngay.',
      },
      {
        id: 'opt-mxn-gpu-memory',
        label:
          'Vì mỗi kết nối API bắt buộc phải nhân đôi số lượng GPU vật lý chạy mô hình ngôn ngữ tương ứng với tích M x N',
        feedback:
          'Bài toán M x N là gánh nặng kỹ thuật tích hợp phần mềm và bảo trì mã nguồn, không phải phép nhân số lượng GPU.',
      },
      {
        id: 'opt-mxn-http-banned',
        label:
          'Vì các ngôn ngữ lập trình hiện đại không cho phép gửi quá một yêu cầu HTTP trong cùng một chương trình',
        feedback:
          'Mọi ứng dụng đều có thể gửi nhiều yêu cầu HTTP; vấn đề nằm ở định dạng khai báo công cụ, xác thực và khám phá hàm không đồng nhất giữa các bên.',
      },
      {
        id: 'opt-mxn-only-training',
        label:
          'Vì mô hình ngôn ngữ chỉ được phép dùng công cụ nếu tên API nằm trong tập dữ liệu tiền huấn luyện ban đầu',
        feedback:
          'Function calling và MCP cho phép mô hình đọc mô tả công cụ ngay tại thời điểm chạy mà không cần huấn luyện lại từng API.',
      },
    ],
    correctOptionId: 'opt-mxn-custom-glue',
    knowledge: {
      title: 'Từ gánh nặng tích hợp M x N đến hệ sinh thái chuẩn hóa M + N',
      paragraphs: [
        'Cơ chế function calling giải quyết được việc mô tả từng hàm bằng JSON Schema cho mô hình hiểu, nhưng các định nghĩa công cụ và hàm gọi xử lý vẫn nằm kẹt bên trong mã nguồn riêng của từng ứng dụng. Nếu một công ty dùng 4 ứng dụng trợ lý AI khác nhau và muốn kết nối cả 4 với 10 dịch vụ như lịch, kho tài liệu, cơ sở dữ liệu và hệ thống vé hỗ trợ, đội ngũ kỹ thuật phải tự viết và bảo trì tới 40 đoạn mã kết nối khác nhau.',
        'Mỗi khi một dịch vụ thay đổi tham số API hoặc đổi phương thức xác thực, toàn bộ các ứng dụng sử dụng nó đều phải sửa lại mã nguồn. Đây chính là nút thắt cổ chai M x N trong tích hợp công cụ.',
        'Chuẩn giao tiếp ở cấp độ hệ sinh thái như Model Context Protocol (MCP) phá vỡ thế kẹt này bằng cách tách phần cung cấp công cụ thành các server chuẩn hóa độc lập. Mỗi ứng dụng chỉ cần triển khai phần client một lần và mỗi dịch vụ chỉ cần bọc thành một server duy nhất, biến chi phí tích hợp thành M + N.',
      ],
    },
  },
  {
    id: 'mcp-host-client-server',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-4',
    lessonId: 'lesson-tools-02',
    orderInQuiz: 2,
    shortTitle: 'MCP Host, Client và Server',
    prompt:
      'Trong kiến trúc ba thành phần của Model Context Protocol (MCP) gồm Host, Client và Server, luồng khám phá và thực thi công cụ diễn ra như thế nào?',
    snippetLines: [
      'REQ: {"jsonrpc":"2.0","id":2,"method":"tools/list"}',
      'REQ: {"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"weather_current",...}}',
    ],
    options: [
      {
        id: 'opt-host-client-server-flow',
        label:
          'Host điều phối ứng dụng và giữ MCP Client trao đổi JSON-RPC với MCP Server để hỏi danh sách qua tools/list và kích hoạt chạy qua tools/call lúc chạy',
        feedback:
          'Chính xác. Host quản lý vòng đời mô hình và chính sách an toàn, Client giữ phiên kết nối, còn Server cung cấp năng lực công cụ và tự giữ khóa API ra dịch vụ ngoài.',
      },
      {
        id: 'opt-server-runs-llm',
        label:
          'MCP Server chứa mô hình ngôn ngữ lớn bên trong và tự ra lệnh cho máy tính người dùng không cần thông qua Host',
        feedback:
          'MCP Server chỉ là dịch vụ nhẹ bọc quanh dữ liệu hoặc công cụ bên ngoài; mô hình ngôn ngữ và quyền kiểm soát chính sách nằm ở phía Host.',
      },
      {
        id: 'opt-static-compile',
        label:
          'Danh sách công cụ phải được biên dịch cứng vào trọng số mô hình tại thời điểm huấn luyện, không thể truy vấn động qua tools/list',
        feedback:
          'Khám phá động tại thời điểm chạy qua tools/list chính là đặc trưng giúp Host tự thích nghi khi Server bổ sung hoặc cập nhật công cụ mới.',
      },
      {
        id: 'opt-share-outbound-token',
        label:
          'MCP Server bắt buộc gửi công khai mọi khóa bí mật outbound của dịch vụ bên thứ ba thẳng vào prompt để LLM tự gắn vào header',
        feedback:
          'Kiến trúc MCP tách biệt xác thực inbound (từ agent tới server) và outbound (từ server tới API đích) nhằm giấu kín khóa bí mật khỏi ngữ cảnh của LLM.',
      },
    ],
    correctOptionId: 'opt-host-client-server-flow',
    knowledge: {
      title: 'Kiến trúc MCP Host, Client và Server qua JSON-RPC',
      paragraphs: [
        'Giao thức MCP phân tách rạch ròi trách nhiệm giữa ba vai trò để đảm bảo vừa linh hoạt vừa an toàn. MCP Host là ứng dụng AI trực diện với người dùng (như IDE lập trình hoặc giao diện trò chuyện), chịu trách nhiệm gọi LLM, quản lý ngữ cảnh và kiểm duyệt quyền hạn. Bên trong Host, mỗi MCP Client duy trì một kết nối phiên chuyên biệt tới một MCP Server thông qua giao thức JSON-RPC 2.0.',
        'Ở giai đoạn khám phá động tại thời điểm chạy, Client gửi yêu cầu tools/list để nhận danh sách tên công cụ, mô tả và inputSchema mới nhất mà Server đang cung cấp. Khi LLM quyết định sử dụng một hàm, Host kiểm tra chính sách rồi ủy quyền cho Client gửi tools/call kèm tham số khớp schema và nhận về mảng kết quả nội dung.',
        'Nhờ lớp tách biệt này, MCP Server có thể giữ riêng token xác thực outbound kết nối tới hệ thống nội bộ mà không bao giờ làm lộ bí mật đó vào prompt của mô hình.',
      ],
    },
  },
  {
    id: 'mcp-tools-resources-prompts',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-4',
    lessonId: 'lesson-tools-02',
    orderInQuiz: 3,
    shortTitle: 'Tools, Resources và Prompts',
    prompt:
      'Một MCP Server có thể cung cấp ba loại thành phần chuẩn là Tools, Resources và Prompts. Điểm phân biệt đúng nhất về quyền kiểm soát giữa ba thành phần này là gì?',
    options: [
      {
        id: 'opt-three-primitives',
        label:
          'Tools là hành động thực thi do mô hình chủ động gọi; Resources là dữ liệu đọc ngữ cảnh do ứng dụng kiểm soát; Prompts là mẫu quy trình do người dùng chọn kích hoạt',
        feedback:
          'Chính xác. Phân tách rõ bên nào nắm quyền kích hoạt giúp ứng dụng kiểm soát an toàn dữ liệu đọc vào và tái sử dụng các mẫu tương tác.',
      },
      {
        id: 'opt-all-write-db',
        label:
          'Cả Tools, Resources và Prompts đều là các hàm ghi dữ liệu vào cơ sở dữ liệu do mô hình tự do gọi bất kỳ lúc nào',
        feedback:
          'Resources dùng để đọc và cung cấp ngữ cảnh an toàn chứ không phải hàm thực thi thay đổi trạng thái; Prompts phục vụ người dùng chọn mẫu lệnh.',
      },
      {
        id: 'opt-prompts-for-hardware',
        label:
          'Resources chỉ dành cho tệp âm thanh, Tools chỉ dùng để đổi màu giao diện, còn Prompts dùng để biên dịch nhân hệ điều hành',
        feedback:
          'Định nghĩa này hoàn toàn sai lệch với ba khái niệm nguyên thủy chuẩn của giao thức MCP.',
      },
      {
        id: 'opt-only-tools-exist',
        label:
          'Prompts và Resources chỉ là tên gọi khác của Tools và bị cấm mang bất kỳ dữ liệu văn bản hay tham số nào',
        feedback:
          'Mỗi thành phần phục vụ một mục đích thiết kế riêng biệt trong vòng đời ngữ cảnh của ứng dụng Host.',
      },
    ],
    correctOptionId: 'opt-three-primitives',
    knowledge: {
      title: 'Ba thành phần nguyên thủy của MCP: Tools, Resources và Prompts',
      paragraphs: [
        'Một sai lầm thường gặp khi thiết kế tích hợp là biến mọi thứ từ tệp cấu hình, tài liệu chỉ đọc đến hành động ghi dữ liệu đều thành một công cụ thực thi. Giao thức MCP khắc phục điều này bằng cách cung cấp ba thành phần nguyên thủy ứng với ba chủ thể kiểm soát khác nhau.',
        'Tools là các hàm có khả năng tính toán hoặc tạo tác động ra bên ngoài như gửi email hay truy vấn đơn hàng; chúng được thiết kế để mô hình ngôn ngữ chủ động lựa chọn gọi dựa trên mục tiêu của tác vụ. Ngược lại, Resources đại diện cho dữ liệu và ngữ cảnh chỉ đọc như tệp nhật ký, bản ghi cơ sở dữ liệu hay tài liệu kỹ thuật, do ứng dụng Host chủ động đính kèm hoặc cấp quyền truy cập thay vì để mô hình tự ý thực thi mã.',
        'Cuối cùng, Prompts là các khuôn mẫu hội thoại hoặc quy trình chuẩn đã được máy chủ đóng gói sẵn để người dùng chọn kích hoạt nhanh khi bắt đầu một tác vụ chuyên biệt.',
      ],
    },
  },
  {
    id: 'evaluating-tool-use-tau-bench',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-4',
    lessonId: 'lesson-tools-02',
    orderInQuiz: 4,
    shortTitle: 'Đánh giá Tool và tau-bench',
    prompt:
      'Tại sao ngoài các bộ kiểm tra gọi hàm đơn lẻ như BFCL hay chuỗi API như ToolBench, đánh giá agent thực tế cần đến tau-bench với chỉ số pass^k?',
    options: [
      {
        id: 'opt-taubench-policy-consistency',
        label:
          'tau-bench kiểm tra tương tác nhiều lượt giữa agent, công cụ và người dùng giả lập dưới ràng buộc chính sách nghiệp vụ, dùng pass^k để đo xác suất cả k lần chạy đều đạt',
        feedback:
          'Chính xác. Nhiều agent biết gọi đúng hàm ở một lần thử may mắn nhưng lại vi phạm chính sách hoặc làm hỏng quy trình khi chạy lặp lại nhiều phiên.',
      },
      {
        id: 'opt-taubench-syntax-only',
        label:
          'tau-bench chỉ chấm đúng chính tả dấu ngoặc nhọn JSON của một lời gọi hàm duy nhất mà không cần thực thi môi trường hay hội thoại',
        feedback:
          'Kiểm tra cú pháp tĩnh qua cây AST trên từng lời gọi là phần việc của đánh giá đơn bước kiểu BFCL, không phải điểm nhấn của tau-bench.',
      },
      {
        id: 'opt-passpowk-ignores-fails',
        label:
          'Chỉ số pass^k chỉ cần 1 lần duy nhất thành công trong 100 lần thử là đủ công nhận hệ thống sẵn sàng đưa vào sản xuất',
        feedback:
          'Xác suất có ít nhất 1 lần thành công là pass@k; ngược lại pass^k đòi hỏi toàn bộ k lần chạy thử đều phải thành công.',
      },
      {
        id: 'opt-bfcl-bans-rejection',
        label:
          'BFCL không quan tâm đến tính liên quan của hàm nên luôn thưởng điểm nếu agent gọi bừa một hàm không phù hợp',
        feedback:
          'BFCL có hạng mục kiểm tra relevance detection riêng để đánh giá xem agent có biết từ chối gọi hàm khi không có công cụ nào phù hợp hay không.',
      },
    ],
    correctOptionId: 'opt-taubench-policy-consistency',
    knowledge: {
      title: 'Từ kiểm tra cú pháp BFCL đến hội thoại ổn định trên tau-bench',
      paragraphs: [
        'Đánh giá năng lực dùng công cụ cần nhiều tầng thước đo tương ứng với độ phức tạp thực tế. Ở tầng nền tảng, Berkeley Function Calling Leaderboard (BFCL) kiểm tra khả năng gọi hàm đơn, gọi song song nhiều hàm và đặc biệt là phát hiện tình huống không liên quan để không gọi bừa, thông qua đối chiếu cây cú pháp AST, thực thi thật và kiểm tra trạng thái qua nhiều bước. Ở quy mô rộng, ToolBench thử thách khả năng điều phối qua hàng nghìn API thực tế.',
        'Tuy nhiên, một trợ lý ảo chăm sóc khách hàng ngoài thực tế không chỉ gọi hàm một mình mà còn phải hỏi lại người dùng cho đủ thông tin và tuân thủ chặt quy định hoàn hủy của doanh nghiệp. Bộ chuẩn tau-bench mô phỏng trọn vẹn vòng lặp ba bên giữa công cụ, agent và người dùng giả lập.',
        'Quan trọng hơn, tau-bench nhấn mạnh chỉ số pass^k, đo xác suất cả k phiên chạy độc lập đều thành công, giúp phơi bày sự thiếu ổn định ngẫu nhiên mà các hệ thống sản phẩm không thể chấp nhận.',
      ],
    },
  },
  {
    id: 'tool-calling-failure-modes',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-4',
    lessonId: 'lesson-tools-02',
    orderInQuiz: 5,
    shortTitle: 'Các lỗi khi LLM gọi Tool',
    prompt:
      'Một agent hủy đơn hàng tự ý gọi `cancel_order(order_id=991)` ngay khi khách mới nhắn "đơn 991 giao chậm quá" mà không hỏi xác nhận khách có muốn hủy thật không và bỏ qua bước kiểm tra trạng thái đơn trước đó. Agent này mắc phải các nhóm lỗi nào trong hệ thống phân loại lỗi dùng công cụ?',
    options: [
      {
        id: 'opt-sequencing-and-interaction',
        label:
          'Lỗi chuỗi gọi công cụ (bỏ qua bước tiền điều kiện kiểm tra trạng thái) và lỗi hội thoại (tự ý suy đoán ý định thay vì hỏi xác nhận người dùng và vi phạm chính sách)',
        feedback:
          'Chính xác. Tách rõ lỗi đơn bước, lỗi chuỗi đa bước và lỗi giao tiếp hội thoại giúp kỹ sư đặt đúng lớp bảo vệ như schema, tiền điều kiện và bước xác nhận.',
      },
      {
        id: 'opt-only-tokenizer-bug',
        label:
          'Đây thuần túy là lỗi phần cứng mạng làm chữ "chậm" tự biến đổi thành tên hàm hủy đơn trong gói tin TCP',
        feedback:
          'Hành vi gọi hàm sai quy trình xuất phát từ khả năng lập kế hoạch và tuân thủ chính sách của agent, không phải lỗi truyền tải mạng.',
      },
      {
        id: 'opt-hallucinated-tool-only',
        label:
          'Lỗi duy nhất là bịa ra một công cụ không tồn tại trong hệ thống dù hàm `cancel_order` có thật',
        feedback:
          'Hàm hủy đơn là công cụ có thật nhưng bị gọi sai thời điểm, thiếu bước kiểm tra trước và thiếu xác nhận từ người dùng.',
      },
      {
        id: 'opt-good-proactive',
        label:
          'Đây không phải lỗi mà là hành vi tối ưu vì giảm được một lượt hỏi đáp của khách hàng',
        feedback:
          'Thực hiện hành động không thể đảo ngược như hủy đơn khi người dùng chưa yêu cầu gây thiệt hại trực tiếp về trải nghiệm và nghiệp vụ.',
      },
    ],
    correctOptionId: 'opt-sequencing-and-interaction',
    knowledge: {
      title: 'Phân loại ba tầng lỗi thường gặp khi Agent sử dụng công cụ',
      paragraphs: [
        'Khi hệ thống agent gọi công cụ gặp sự cố, việc gộp chung mọi thứ thành "lỗi mô hình" khiến kỹ sư rất khó sửa đúng chỗ. Cần phân tách các dạng hỏng hóc theo ba tầng rõ ràng để đặt đúng chốt chặn kỹ thuật.',
        'Ở tầng gọi đơn lẻ, agent có thể chọn nhầm công cụ, gọi công cụ khi không cần thiết, bịa tên hàm không tồn tại hoặc truyền sai kiểu và đơn vị tham số. Ở tầng chuỗi nhiều bước, lỗi thường thấy là đảo lộn thứ tự, bỏ qua hàm kiểm tra tiền điều kiện hoặc lặp lại y nguyên một lời gọi bị lỗi mà không biết điều chỉnh.',
        'Cuối cùng, ở tầng hội thoại trực tiếp với người dùng, agent dễ tự ý suy đoán thông tin thay vì hỏi lại cho rõ, vi phạm quy định chính sách nghiệp vụ khi hành động không được phép, hoặc chạy lúc được lúc hỏng qua các lần thử lại.',
      ],
    },
  },
  // ======================== NEW ISLANDS ========================
  {
    id: 'hyde-hypothetical-document',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-2',
    lessonId: 'lesson-rag-01',
    orderInQuiz: 6,
    shortTitle: 'HyDE tạo tài liệu giả định',
    notebookId: 'nb-02-rag-tools',
    prompt:
      'Một nhóm kỹ sư áp dụng HyDE (Hypothetical Document Embeddings) cho hệ thống RAG. Kỹ thuật này cải thiện rõ rệt truy xuất trên kho tài liệu kỹ thuật công khai khi người dùng gõ câu hỏi ngắn vài từ, nhưng lại tụt điểm mạnh khi chuyển sang kho nội bộ chứa tên dự án mật như "Helios-9" và mã quy trình riêng. Nhận định nào giải thích chính xác cả cơ chế lẫn điểm gãy này?',
    options: [
      {
        id: 'opt-hyde-bridge-and-hallucination',
        label:
          'HyDE dùng LLM viết đoạn trả lời giả định rồi lấy embedding của đoạn đó đi tìm để thu hẹp khoảng cách phân phối với tài liệu gốc, nhưng dễ bịa chi tiết sai khi gặp thực thể hay thuật ngữ nội bộ mà mô hình không biết',
        feedback:
          'Chính xác. Đoạn giả định mang văn phong tài liệu giúp khớp không gian vector tốt hơn câu hỏi ngắn, song nếu LLM đoán sai về thuật ngữ riêng tư thì vector truy vấn sẽ bị kéo sang vùng chủ đề sai lệch.',
      },
      {
        id: 'opt-hyde-replaces-index',
        label:
          'HyDE tự động xóa toàn bộ kho tài liệu thật và dùng trực tiếp đoạn văn giả định do LLM tạo ra để trả lời người dùng mà không cần truy xuất nữa',
        feedback:
          'Đoạn giả định chỉ đóng vai trò cầu nối tạm thời để tính vector truy vấn; câu trả lời cuối cùng vẫn phải dựa trên các tài liệu thật truy xuất từ chỉ mục.',
      },
      {
        id: 'opt-hyde-bm25-only',
        label:
          'HyDE là thuật toán nén chỉ mục đảo của BM25 nhằm khớp từng ký tự mã dự án mật mà không sử dụng bất kỳ mô hình embedding dày đặc nào',
        feedback:
          'HyDE hoạt động trên không gian vector dày đặc bằng cách mã hóa đoạn trả lời giả định, chứ không phải kỹ thuật nén chỉ mục đảo cho BM25.',
      },
      {
        id: 'opt-hyde-never-fails',
        label:
          'HyDE chỉ hỏng do thiếu bộ nhớ RAM ở cơ sở dữ liệu vector, còn nội dung đoạn giả định không bao giờ ảnh hưởng đến hướng của vector truy vấn',
        feedback:
          'Chất lượng vector truy vấn trong HyDE phụ thuộc trực tiếp vào độ sát nghĩa của đoạn giả định; thông tin bịa đặt về tên riêng sẽ làm lệch hoàn toàn kết quả tìm kiếm.',
      },
    ],
    correctOptionId: 'opt-hyde-bridge-and-hallucination',
    knowledge: {
      title: 'Cơ chế và điểm gãy của HyDE (Hypothetical Document Embeddings)',
      paragraphs: [
        'Trong tìm kiếm dày đặc, truy vấn người dùng thường ngắn gọn dưới dạng câu hỏi, trong khi tài liệu kho lại dài và mang văn phong khẳng định chuyên môn. Khoảng cách phân phối và từ vựng này khiến vector câu hỏi đôi khi nằm khá xa đoạn chứa đáp án.',
        'HyDE khắc phục bằng cách nhờ LLM viết trước một đoạn trả lời giả định rồi lấy embedding của đoạn giả định đó đem đi tìm tài liệu thật. Nhờ mang sẵn văn phong văn bản đích, vector giả định thường nằm gần tài liệu chuẩn hơn câu hỏi gốc.',
        'Tuy nhiên, khi gặp tên dự án nội bộ, mã định danh riêng hoặc thuật ngữ ngách mà LLM chưa từng thấy, mô hình sẽ bịa chi tiết sai làm vector tìm kiếm lệch hướng và giảm Recall.',
      ],
      comparison: {
        leftTitle: 'Khi HyDE phát huy tác dụng',
        leftText:
          'Truy vấn ngắn, thiếu từ khóa chuyên ngành trên miền tri thức phổ quát nơi LLM đủ hiểu biết để phác họa văn phong tài liệu đích.',
        rightTitle: 'Khi HyDE gây phản tác dụng',
        rightText:
          'Tra cứu tên thực thể nội bộ, mã sản phẩm hoặc thuật ngữ riêng tư khiến đoạn giả định bịa sai ngữ cảnh và làm nhiễu vector tìm kiếm.',
      },
    },
  },
  {
    id: 'rag-failure-modes-diagnosis',
    regionId: 'rag-tools',
    quizId: 'quiz-r02-1',
    lessonId: 'lesson-rag-01',
    orderInQuiz: 6,
    shortTitle: 'Chẩn đoán lỗi truy xuất RAG',
    notebookId: 'nb-02-rag-tools',
    prompt:
      'Một trợ lý RAG tư vấn chính sách bị tụt độ chính xác xuống 54%. Nhóm vận hành nâng cấp mô hình LLM sinh câu trả lời lên phiên bản lớn hơn nhiều nhưng độ chính xác vẫn dậm chân ở 55%. Khi kiểm tra trên tập đánh giá có gắn nhãn đoạn chuẩn, họ thấy Recall@50 chỉ đạt 48% và nhiều điều khoản bị cắt đôi qua ranh giới chunk, trong khi ở những câu hỏi có đoạn chuẩn lọt vào top 5 thì độ chính xác đạt tới 94%. Kết luận chẩn đoán và hướng xử lý đúng nhất là gì?',
    options: [
      {
        id: 'opt-fix-recall-and-chunking',
        label:
          'Nút thắt nằm ở trần độ phủ truy xuất (Recall@k) và lỗi cắt đoạn (chunk split) chứ không phải bộ đọc; cần sửa chiến lược chunking và cải thiện bộ truy xuất trước thay vì tiếp tục đổi LLM lớn hơn',
        feedback:
          'Chính xác. Tỷ lệ đúng 94% khi có đoạn chuẩn chứng tỏ bộ đọc làm rất tốt, nhưng Recall@50 thấp tạo ra trần cứng mà không một mô hình sinh câu trả lời nào tự vượt qua được.',
      },
      {
        id: 'opt-upgrade-llm-again',
        label:
          'Tiếp tục nâng cấp sang mô hình LLM đắt tiền hơn nữa và tăng temperature lên cao để mô hình tự đoán ra các điều khoản bị thiếu',
        feedback:
          'Đổi bộ đọc lớn hơn không thể bù đắp bằng chứng chưa từng xuất hiện trong prompt, còn tăng temperature chỉ làm tăng nguy cơ bịa đặt chính sách.',
      },
      {
        id: 'opt-stuff-200-chunks',
        label:
          'Giữ nguyên chỉ mục cũ nhưng nhồi toàn bộ 200 đoạn kết quả vào prompt cho mọi câu hỏi để ép bộ đọc tự lọc lấy thông tin đúng',
        feedback:
          'Nếu đoạn chuẩn đã bị cắt hỏng hoặc không có trong tập truy xuất thì nhồi 200 đoạn vẫn thiếu dữ kiện, đồng thời gây hiệu ứng Lost in the Middle và xao nhãng nặng.',
      },
      {
        id: 'opt-only-citation-prompt',
        label:
          'Chỉ cần thêm câu yêu cầu bắt buộc ghi trích dẫn vào system prompt của Reader là độ chính xác toàn hệ thống sẽ tự tăng vượt 90%',
        feedback:
          'Yêu cầu trích dẫn chỉ xử lý khâu trình bày ở bộ đọc; khi bằng chứng thật vắng mặt trong ngữ cảnh, mô hình thậm chí dễ sinh ra ảo giác trích dẫn trỏ vào nguồn sai.',
      },
    ],
    correctOptionId: 'opt-fix-recall-and-chunking',
    knowledge: {
      title: 'Chẩn đoán có hệ thống các tầng lỗi trong đường ống RAG',
      paragraphs: [
        'Lỗi trong RAG có thể xảy ra ở lập chỉ mục, truy xuất thô, reranking hoặc bộ đọc Reader. Nếu không đo riêng từng chặng trên tập câu hỏi có nhãn đoạn chuẩn, nhóm kỹ thuật rất dễ lãng phí chi phí nâng cấp LLM mà không gỡ đúng nút thắt.',
        'Trần độ phủ (Recall ceiling) và lỗi cắt đoạn (chunk split) là lỗi ở tầng nền: khi bằng chứng bị chặt đôi hoặc không lọt vào tập truy xuất, mọi bộ đọc mạnh nhất đều bất lực. Nếu đoạn chuẩn có trong top 50 nhưng rớt khỏi top 5, lỗi nằm ở ranking drop của reranker.',
        'Chỉ khi đoạn chuẩn đã nằm trong top 5 gửi vào prompt mà đáp án vẫn sai hoặc bịa trích dẫn, ta mới khoanh vùng lỗi thuộc về Reader.',
      ],
      comparison: {
        leftTitle: 'Lỗi lập chỉ mục và truy xuất',
        leftText:
          'Đoạn chuẩn bị cắt đôi ở ranh giới chunk hoặc không lọt vào top-K; nâng cấp LLM sinh câu trả lời không thể gỡ nút thắt này.',
        rightTitle: 'Lỗi reranking và bộ đọc Reader',
        rightText:
          'Đoạn chuẩn đã tìm được ở tập thô nhưng tụt hạng lúc rerank, hoặc đã vào prompt nhưng bị bỏ sót ở giữa hay dính ảo giác trích dẫn.',
      },
    },
  },
];
