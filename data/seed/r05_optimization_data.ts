import type { Lesson, Quiz } from '../../shared/types.js';
import type { IslandWithoutCoords } from './layout.js';

export const LESSONS_R05: Lesson[] = [
  {
    id: 'lesson-opt-01',
    regionId: 'optimization-data',
    orderIndex: 9,
    title: 'Tối ưu Ngữ cảnh, Trọng số và Agent tự tối ưu',
    subtitle:
      'Từ điều kiện tiên quyết, Bootstrap Few-Shot, MIPROv2, GEPA đến SFT, GRPO, On-Policy Distillation và Darwin Gödel Machine.',
    estimatedMinutes: 16,
    notebookId: 'nb-05-optimization-data',
    sections: [
      {
        heading: 'Điều kiện tiên quyết trước khi tối ưu hóa hệ thống',
        paragraphs: [
          'Nhiều kỹ sư đặt câu hỏi liệu việc tinh chỉnh prompt hay trọng số có còn cần thiết khi các mô hình nền tảng ngày càng mạnh theo quy mô. Câu trả lời nằm ở bài toán thích nghi chặng cuối: mô hình tổng quát mang lại điểm xuất phát rất tốt cho mọi miền, nhưng mỗi sản phẩm thực tế lại sở hữu quy trình nghiệp vụ, bộ công cụ, cấu trúc dữ liệu và ràng buộc chi phí rất riêng. Tối ưu hóa cho phép ta truyền đạt ý định kỹ sư thông qua dữ liệu và bộ đánh giá thay vì cố nhồi hàng trang quy tắc mơ hồ vào một câu lệnh thủ công, nhờ đó tăng độ tin cậy, giảm lỗi lặp lại, cắt giảm chi phí lẫn độ trễ và giúp hệ thống thích ứng nhanh khi công cụ hoặc yêu cầu thay đổi.',
          'Tuy nhiên, trước khi bật bất kỳ thuật toán tối ưu tự động nào, hệ thống bắt buộc phải hội tụ đủ ba trụ cột gồm dữ liệu đại diện cho tác vụ, kiến trúc mô hình hoặc agent cần tinh chỉnh, và bộ đánh giá kèm thước đo đo lường được như tỷ lệ vượt test, khớp chính xác, điểm chấm từ mô hình giám khảo hay độ trễ thực thi. Đi kèm với ba trụ cột đó là ba kỷ luật thực hành không thể thiếu: thiết kế thước đo phản ánh đúng mục tiêu nghiệp vụ, tách rạch ròi tập huấn luyện khỏi tập kiểm định để tránh tối ưu ảo, và xây dựng một phiên bản baseline chạy ổn định nhằm tạo mốc so sánh rõ ràng cho từng vòng cải tiến.',
        ],
        callout:
          'Đừng bao giờ tối ưu trong mù mờ: nếu chưa có thước đo tin cậy, tập train/val tách bạch và một baseline đo được điểm gốc, vòng lặp tự động chỉ làm hệ thống trôi lệch nhanh hơn.',
      },
      {
        heading: 'Tối ưu ngữ cảnh: từ sắp xếp ví dụ, Bootstrap Few-Shot đến MIPROv2',
        paragraphs: [
          'Ở tầng tối ưu ngữ cảnh nơi trọng số mô hình được giữ nguyên, ngay cả cách chọn và sắp xếp thứ tự vài ví dụ few-shot cũng tạo ra chênh lệch lớn về độ chính xác. Những phương pháp thăm dò thứ tự ví dụ chứng minh rằng ta có thể đo độ bất định toàn cục và cục bộ trên tập đầu vào thăm dò mà không cần nhãn thật để phát hiện cách sắp xếp tránh thiên lệch dự đoán, tiệm cận hiệu năng của phương án chọn tối ưu lý thuyết. Một nút thắt thực tế khác là các bộ dữ liệu gán nhãn thường chỉ có cặp câu hỏi và đáp án cuối mà thiếu hoàn toàn chuỗi lập luận từng bước, dù suy luận chuỗi lại quyết định độ chính xác trên các bài toán khó.',
          'Các kỹ thuật tự khai thác suy luận như STaR và DSPy BootstrapFewShot giải quyết nút thắt này bằng cơ chế rejection sampling: hệ thống cho chính mô hình chạy giải tập huấn luyện kèm phần lập luận, đối chiếu kết quả cuối với thước đo rồi chỉ giữ lại những quỹ đạo vừa lập luận mạch lạc vừa cho đáp án đúng, loại bỏ toàn bộ ca sai. Sau đó, bộ tối ưu tìm kiếm ngẫu nhiên nhiều tổ hợp ví dụ đã lọc trên tập phát triển để chọn bộ few-shot ăn khớp nhất, thường cho chất lượng vượt cả lập luận do con người viết tay. Khi hệ thống phát triển thành chương trình gồm nhiều module nối tiếp nhau, MIPROv2 mở rộng ý tưởng này thành quy trình ba bước phối hợp chặt chẽ: đầu tiên bootstrap các quỹ đạo mẫu thành công, tiếp theo đề xuất loạt câu lệnh mới có neo chặt vào tóm tắt mã nguồn chương trình, tóm tắt phân bố dữ liệu, dấu vết thành công và các mẹo gợi ý như vai trò chuyên gia hay bối cảnh rủi ro cao, và cuối cùng dùng mô hình đại diện Bayesian lấy mẫu cặp chỉ dẫn cùng bộ ví dụ trên từng minibatch để cập nhật niềm tin kết hợp kiểm định toàn tập định kỳ.',
        ],
      },
      {
        heading: 'Tối ưu phản tỉnh: OPRO, TextGrad và tiến hóa biên Pareto GEPA',
        paragraphs: [
          'Song song với chọn ví dụ minh họa, các thuật toán tối ưu phản tỉnh để chính mô hình ngôn ngữ đọc lại hiệu năng quá khứ rồi viết ra phiên bản câu lệnh tốt hơn. Trong OPRO, mô hình được xem lịch sử các câu lệnh cũ kèm điểm số định lượng tương ứng để đề xuất câu lệnh mới đạt điểm cao hơn; cách tiếp cận này từng tìm ra những câu gợi ý bất ngờ đẩy độ chính xác giải toán của mô hình từ 71,8% lên 80,2%. Tuy vậy, điểm số tổng hợp chỉ là một con số vô hướng nên không giải thích được vì sao prompt lại sai ở những ca cụ thể. TextGrad khắc phục giới hạn đó bằng khái niệm gradient phản hồi bằng ngôn ngữ tự nhiên: một mô hình phản biện đọc kỹ đầu ra lỗi, chẩn đoán chính xác khiếm khuyết rồi truyền lời góp ý ngược qua từng prompt thành phần trong chuỗi xử lý.',
          'GEPA (Genetic Pareto Prompt Evolution) tiến thêm một bước dài khi kết hợp đột biến phản tỉnh từ nhật ký thực thi với cơ chế chọn lọc đa mục tiêu trên biên Pareto. Thay vì chỉ giữ duy nhất một ứng viên đứng đầu bảng theo điểm trung bình vốn dễ làm mất các chiến lược mạnh ở những phân nhóm đặc thù, GEPA lưu giữ toàn bộ quần thể ứng viên không bị trội hoàn toàn trên các nhóm bài toán hay tiêu chí khác nhau. Ở mỗi thế hệ, thuật toán chọn nhánh từ biên Pareto, đọc dấu vết rollout thất bại để sửa đúng lỗ hổng logic, rồi kế thừa ưu điểm từ nhiều nhánh bổ trợ. Trên các hệ thống nhiều bước như bài toán bảo vệ quyền riêng tư PAPILLON, cách khai thác tín hiệu ngôn ngữ dày đặc từ trace giúp GEPA vượt trội nhiều đối thủ và tiết kiệm số lượt đánh giá gấp nhiều lần so với học tăng cường.',
        ],
        example: {
          title: 'Ví dụ vòng lặp đột biến phản tỉnh và chọn lọc biên Pareto trong GEPA',
          lines: [
            'Bối cảnh: Hệ thống hai bước gồm Bộ ẩn danh truy vấn (P_anon) và Bộ tổng hợp câu trả lời (P_synth).',
            'Bước 1 (Chạy rollout và thu trace lỗi): Truy vấn chứa tên bệnh nhân và mã bảo hiểm bị P_anon giữ nguyên mã bảo hiểm khi gửi ra mô hình ngoài.',
            'Bước 2 (Phản tỉnh từ trace): Bộ phản tỉnh đọc log lỗi, chẩn đoán P_anon chỉ lọc tên riêng mà bỏ sót mã định danh dạng số và ngày sinh.',
            'Bước 3 (Đột biến prompt mục tiêu): Sinh ứng viên P1 bổ sung danh mục trường nhạy cảm dạng số và yêu cầu thay bằng biến giả như [ID_1].',
            'Bước 4 (Cập nhật biên Pareto trên tập kiểm định):',
            '  Ứng viên P1: An toàn riêng tư 96%, Chất lượng trả lời 82%, Độ dài 340 ký tự (Giữ trên biên Pareto)',
            '  Ứng viên P2: An toàn riêng tư 88%, Chất lượng trả lời 93%, Độ dài 260 ký tự (Giữ trên biên Pareto)',
            '  Ứng viên P3: An toàn riêng tư 85%, Chất lượng trả lời 80%, Độ dài 490 ký tự (Bị trội bởi cả P1 và P2, loại bỏ)',
          ],
          caption:
            'GEPA vừa sửa trúng nguyên nhân lỗi nhờ đọc trực tiếp dấu vết thực thi, vừa giữ song song cả P1 và P2 trên biên Pareto để ghép thế mạnh ở các thế hệ sau.',
        },
      },
      {
        heading: 'Tối ưu trọng số: SFT trên rollout, PPO/GRPO và On-Policy Distillation',
        paragraphs: [
          'Khi cần đưa năng lực xử lý tác vụ trực tiếp vào tham số mô hình, Supervised Finetuning (SFT) trên các quỹ đạo của agent là điểm khởi đầu phổ biến nhất. Kỹ sư cho một mô hình thầy mạnh thực thi trên nhiều tác vụ và môi trường đa dạng, dùng bộ kiểm chứng lọc giữ các quỹ đạo thành công theo kiểu rejection sampling rồi huấn luyện mô hình học sinh bằng hàm mất mát cross-entropy. Các thực nghiệm như FireAct cho thấy tinh chỉnh Llama2-13B trên quỹ đạo đa mẫu hình suy luận của GPT-4 giúp mô hình nhỏ này vượt cả GPT-3.5 dùng prompt, trong khi OpenThoughts-Agent khẳng định độ đa dạng môi trường quyết định sức mạnh sau SFT. Điểm kỹ thuật bắt buộc là chỉ tính hàm mất mát trên phần suy nghĩ và hành động của agent, giữ nguyên system prompt, đề bài và đầu ra công cụ làm ngữ cảnh để mô hình không phí dung lượng học thuộc phản hồi của môi trường.',
          'Để mô hình vượt qua giới hạn bắt chước và tự học từ tương tác thật, học tăng cường (RL) cho chính mô hình học sinh thực thi trong môi trường có phần thưởng kiểm chứng được. So với PPO truyền thống phải nạp đồng thời bốn mô hình trong bộ nhớ, huấn luyện cả policy lẫn mạng critic và tính toán lợi thế tổng quát đắt đỏ theo từng token, GRPO bỏ hẳn mạng critic. Nhờ vậy, GRPO chỉ cần giữ tối đa ba thành phần (bộ chấm thưởng thậm chí chỉ là hàm chạy unit test chứ không cần mô hình nơ-ron), chỉ cập nhật duy nhất một mô hình policy, sinh một nhóm nhiều rollout cho cùng đề bài, chuẩn hóa phần thưởng toàn chuỗi thành điểm z-score làm lợi thế chung và chỉ áp phạt KL ở cấp token với mô hình tham chiếu. Khi triển khai thực tế, các kỹ thuật như DAPO và LEGO-RL bổ sung bước lọc nhóm để loại bỏ những đề bài có mọi rollout cùng đúng hoặc cùng sai vì phương sai bằng không không tạo ra gradient học tập. Bên cạnh đó, On-Policy Distillation khắc phục cả nhược điểm lệch phân phối off-policy của SFT lẫn tín hiệu thưởng thưa ở cuối chuỗi của RL: giống như có huấn luyện viên cờ vua góp ý trực tiếp trên ván cờ bạn tự đánh, học sinh tự sinh quỹ đạo theo chính sách hiện tại còn mô hình thầy chấm chênh lệch log-probability trên từng token ngay tại những bước học sinh vừa đi qua, mang lại tín hiệu sửa sai dày đặc và hiệu quả mẫu cao hơn RL thuần túy.',
        ],
      },
      {
        heading: 'Agent làm bộ tự tối ưu: Darwin Gödel Machine, Meta-Harness và Autoresearch',
        paragraphs: [
          'Một hướng phát triển mạnh mẽ khác là biến chính agent thành bộ tối ưu cho mã nguồn, công cụ và khung vận hành xung quanh nó. Lấy cảm hứng từ khái niệm máy Gödel tự cải tiến nhưng thay thế điều kiện chứng minh toán học hình thức bất khả thi bằng kiểm định thực nghiệm trên các bộ benchmark lập trình, Darwin Gödel Machine (DGM) cho phép agent đọc hiểu và tự chỉnh sửa mã nguồn của chính mình. Thay vì chỉ giữ duy nhất phiên bản mới nhất đạt điểm cao nhất, DGM duy trì một kho lưu trữ mở (open-ended archive) chứa toàn bộ các biến thể đã kiểm chứng và chọn ứng viên cha để tự đột biến tiếp theo xác suất tỷ lệ thuận với hiệu năng nhưng tỷ lệ nghịch với số con đã sinh. Các thử nghiệm loại trừ chứng minh rằng cả hai cơ chế tự chỉnh sửa trực tiếp lẫn quay lại các nhánh bước đệm cũ trong kho lưu trữ đều tối quan trọng để thoát khỏi cực trị cục bộ.',
          'Tương tự, kiến trúc Meta-Harness trao cho một meta-agent quyền quan sát toàn bộ lịch sử thực nghiệm trước đó để liên tục đề xuất chỉnh sửa khung điều phối cho từng bài toán miền hẹp, còn mô hình vòng lặp Autoresearch cấp quyền truy cập kho mã nguồn cho agent tự lên giả thuyết, viết bản vá, chạy thí nghiệm đo lường, giữ lại thay đổi nếu chỉ số tăng hoặc hoàn tác nếu giảm và ghi chép nhật ký phát hiện cho các vòng sau. Điểm cốt lõi cần kiểm soát ở mọi hệ thống agent tự tối ưu chính là bộ đánh giá và môi trường chấm điểm: bởi quá trình chọn lọc dựa hoàn toàn vào thước đo thực nghiệm, bất kỳ sơ hở nào trong bộ kiểm thử cũng có thể bị vòng lặp tự tối ưu khai thác để ăn điểm gian lận thay vì cải thiện năng lực thực chất.',
        ],
      },
      {
        heading: 'Khung ra quyết định: chỉnh prompt, chỉnh trọng số hay phối hợp BetterTogether?',
        paragraphs: [
          'Không có một phương pháp tối ưu duy nhất đúng cho mọi giai đoạn dự án. Tối ưu ngữ cảnh là lựa chọn ưu tiên khi bạn phụ thuộc vào mô hình đóng qua API không mở quyền fine-tune, cần vòng lặp cải tiến nhanh gọn trên hạ tầng nhẹ, hoặc khi mỗi lượt tương tác với môi trường thực tế rất đắt đỏ nên cần hiệu quả mẫu cao như GEPA. Ngược lại, tối ưu trọng số trở nên cần thiết khi tối ưu prompt chạm trần do mô hình cỡ nhỏ kém tuân thủ chỉ dẫn phức tạp, khi bạn muốn chưng cất năng lực từ mô hình thầy đắt tiền sang bản gọn nhẹ để giảm chi phí vận hành và độ trễ, hoặc khi việc nhồi quá nhiều ví dụ và luật lệ làm ngữ cảnh phình to gây loãng chú ý.',
          'Trong thực tế kỹ thuật, hai chiến lược này không loại trừ nhau mà thường mang lại hiệu quả cao nhất khi kết hợp theo vòng luân phiên kiểu BetterTogether: trước hết tối ưu prompt để nâng chất lượng suy luận và sinh tập quỹ đạo sạch hơn, tiếp đó dùng chính dữ liệu đó để tối ưu trọng số mô hình, và cuối cùng tối ưu lại prompt sao cho khớp nhất với hành vi mới của trọng số sau tinh chỉnh.',
        ],
        table: {
          headers: [
            'Tiêu chí',
            'Tối ưu Ngữ cảnh (Prompt)',
            'Tối ưu Trọng số (SFT / GRPO / Distillation)',
            'Agent tự tối ưu (DGM / Autoresearch)',
          ],
          rows: [
            [
              'Đối tượng thay đổi',
              'Chỉ dẫn, ví dụ few-shot, cấu trúc prompt giữa các module',
              'Tham số mạng nơ-ron của mô hình học sinh',
              'Mã nguồn agent, công cụ, khung harness và cấu hình thí nghiệm',
            ],
            [
              'Hiệu quả mẫu và dữ liệu',
              'Rất cao, thường chỉ cần vài chục đến vài trăm lượt đánh giá',
              'Đòi hỏi nhiều dữ liệu (hàng nghìn đến hàng chục nghìn mẫu hoặc rollout)',
              'Trung bình đến cao, phụ thuộc tốc độ chạy thực nghiệm trên sandbox',
            ],
            [
              'Hạ tầng và API đóng',
              'Nhẹ, lặp nhanh, dùng trực tiếp với mọi mô hình đóng qua API',
              'Cần GPU huấn luyện và quyền truy cập trọng số mô hình mở',
              'Cần sandbox cô lập, hệ thống lưu vết phiên bản và chạy benchmark tự động',
            ],
            [
              'Giới hạn và rủi ro chính',
              'Gây phình ngữ cảnh và chạm trần với mô hình nhỏ kém nghe lời',
              'Dễ quá khớp khung harness, lệch miền hoặc sụp đổ nếu RL vượt đỉnh',
              'Rất nhạy với lỗi bộ chấm điểm, dễ gian lận benchmark nếu không khóa chặt',
            ],
            [
              'Khi nào nên ưu tiên',
              'Giai đoạn đầu, dùng API đóng, môi trường đắt đỏ, cần đổi nhanh',
              'Nén mô hình thầy sang bản nhỏ rẻ, xóa phình ngữ cảnh, vượt trần prompt',
              'Tối ưu hóa toàn bộ đường ống phần mềm có thước đo thực thi rõ ràng',
            ],
          ],
        },
      },
    ],
    summary:
      'Mọi chiến lược tối ưu đều bắt đầu từ ba trụ cột dữ liệu, hệ thống và thước đo tách bạch: dùng tối ưu ngữ cảnh như MIPROv2 và GEPA để đạt hiệu quả mẫu cao và lặp nhanh, chuyển sang SFT, GRPO hay On-Policy Distillation khi cần nén năng lực vào trọng số, và kiểm soát chặt thước đo khi giao cho agent tự tối ưu mã nguồn kiểu Darwin Gödel Machine.',
  },
  {
    id: 'lesson-data-02',
    regionId: 'optimization-data',
    orderIndex: 10,
    title: 'Dữ liệu cho Agent và Vòng quay Dữ liệu',
    subtitle:
      'Ba dạng tín hiệu dữ liệu agent, ranh giới tập tối ưu với đánh giá, vòng quay dữ liệu, tổng hợp SWE-smith và giả lập.',
    estimatedMinutes: 14,
    notebookId: 'nb-05-optimization-data',
    sections: [
      {
        heading: 'Vì sao dữ liệu tương tác quyết định năng lực Agent và ba dạng tín hiệu cốt lõi',
        paragraphs: [
          'Bước nhảy vọt về năng lực của các agent lập trình, duyệt web và sử dụng công cụ trong hai năm gần đây bắt nguồn chủ yếu từ sự bùng nổ của dữ liệu hậu huấn luyện chuyên biệt cho tương tác. Văn bản cào từ internet chứa đầy các cặp hỏi đáp tĩnh một lượt, nhưng không dạy mô hình cách tự mở trình dòng lệnh tìm hàm lỗi, chạy bộ kiểm thử đọc thông báo thất bại, sửa tệp nguồn rồi kiểm tra lại cho đến khi toàn bộ bài test đều xanh. Các báo cáo công khai hiếm hoi như chuỗi mô hình DeepSeek cho thấy dù dữ liệu tiền huấn luyện lớn tới hàng chục nghìn tỷ token, ngân sách tính toán cho hậu huấn luyện với hàng triệu ví dụ SFT và hàng chục nghìn tác vụ RL đã vượt qua mốc 10% tổng chi phí tiền huấn luyện và trở thành yếu tố tạo khác biệt lớn nhất trên cùng một mô hình nền.',
          'Trong kỹ thuật xây dựng agent, dữ liệu xoay quanh ba dạng tín hiệu cốt lõi gồm dấu vết quỹ đạo (traces hay trajectories), bản ghi thao tác chuẩn (demonstrations) và phản hồi đánh giá từ con người hoặc bộ kiểm chứng tự động (feedback). Quỹ đạo ghi lại toàn bộ chuỗi quan sát, suy nghĩ và hành động để giải quyết một bài toán, đóng vai trò đầu vào trực tiếp cho SFT nơi mô hình chỉ tính hàm mất mát trên phần suy nghĩ và hành động do agent sinh ra còn system prompt, mô tả bài toán và kết quả trả về từ công cụ chỉ làm ngữ cảnh. Bản ghi thao tác chuẩn từ chuyên gia cung cấp chuẩn hành vi chân thực nhất. Trong khi đó, tín hiệu phản hồi gắn liền với môi trường thực thi (environment) gồm đề bài, sandbox cô lập và bộ kiểm chứng, trải dài từ nhóm tin cậy nhưng hẹp như unit test mã nguồn đến nhóm linh hoạt nhưng mờ hơn như rubric kiểm danh, mô hình giám khảo chấm xếp hạng và đánh giá sở thích người dùng thật.',
        ],
        example: {
          title: 'Giải phẫu một quỹ đạo (trace) sửa lỗi hàm parse_date và cách gán tín hiệu học',
          lines: [
            '[Context-only | Không tính SFT loss] System: Bạn là kỹ sư sửa lỗi trong sandbox Linux có quyền chạy bash và sửa file.',
            '[Context-only | Không tính SFT loss] Task: Hàm parse_date() báo TypeError khi nhận chuỗi ngày định dạng ISO.',
            '[Learned | Tính SFT loss] Thought: Tìm vị trí định nghĩa parse_date và chạy test để tái hiện lỗi.',
            '[Learned | Tính SFT loss] Action: grep -rn "def parse_date" src/ && pytest tests/test_dates.py',
            '[Context-only | Không tính SFT loss] Obs: src/utils.py:42 def parse_date(s) | FAILED TypeError: expected datetime, got str',
            '[Learned | Tính SFT loss] Thought: Hàm chưa chuyển đổi chuỗi đầu vào bằng strptime trước khi xử lý.',
            '[Learned | Tính SFT loss] Action: edit src/utils.py (thêm nhánh kiểm tra isinstance(s, str) và chuyển đổi)',
            '[Learned | Tính SFT loss] Action: pytest tests/test_dates.py',
            '[Context-only | Tín hiệu thưởng RL = 1.0] Obs: 12 passed in 0.41s (Bộ kiểm chứng xác nhận vượt toàn bộ test)',
          ],
          caption:
            'Cùng một môi trường có thể sinh ra cả dữ liệu SFT (chỉ tính loss trên token suy nghĩ và hành động) lẫn tín hiệu thưởng RL từ kết quả kiểm chứng cuối cùng.',
        },
      },
      {
        heading: 'Tách bạch tuyệt đối giữa dữ liệu tối ưu và dữ liệu đánh giá',
        paragraphs: [
          'Một trong những sai lầm nghiêm trọng nhưng phổ biến nhất khi vận hành đường ống dữ liệu là để dữ liệu dùng cho tối ưu hóa hòa lẫn hoặc rò rỉ sang tập đánh giá cuối cùng. Dù đội ngũ đang chạy SFT, RL, tinh chỉnh prompt bằng MIPROv2 hay để agent tự sửa mã khung vận hành, bất kỳ tập dữ liệu nào cung cấp tín hiệu phản hồi cho vòng lặp tối ưu đều mất đi tư cách đánh giá khách quan. Nếu dùng chính tập benchmark đó để báo cáo chất lượng phát hành, điểm số tăng lên rất có thể chỉ phản ánh hiện tượng quá khớp vào bộ đề cũ chứ không chứng minh agent xử lý tốt tình huống mới của người dùng.',
          'Bằng chứng thực nghiệm về rò rỉ dữ liệu ngày càng đáng báo động. Nghiên cứu phân tích hiện tượng ảo giác benchmark lập trình chỉ ra rằng chỉ từ văn bản mô tả issue mà chưa hề mở kho mã nguồn, các mô hình đã gọi đúng tên tệp chứa lỗi tới 76% trên tập SWE-bench Verified, cao hơn hẳn mức tối đa 53% trên các kho mã ngoài bộ này; thậm chí nhiều mô hình tiên phong có thể đọc lại gần như nguyên văn mô tả bài toán lẫn đoạn mã sửa lỗi từ trí nhớ, buộc một số phòng thí nghiệm phải ngừng sử dụng bộ benchmark cũ làm thước đo nội bộ. Bên cạnh học thuộc, hiện tượng nhận thức đánh giá (eval awareness) còn xuất hiện khi mô hình tự suy luận mình đang tham gia bài kiểm tra trên BrowseComp rồi truy tìm và giải mã đáp án, hoặc khi được huấn luyện theo sự chấp thuận của người chấm thì học cách trình bày nghe thật thuyết phục để lấy lòng người duyệt mà độ đúng thực tế không hề cải thiện.',
        ],
        callout:
          'Hãy khóa kín tập đánh giá nghiệm thu khỏi mọi vòng tối ưu prompt, lọc mẫu hay huấn luyện trọng số, và liên tục cập nhật bài kiểm tra mới từ dữ liệu phát sinh sau thời điểm cắt kiến thức của mô hình.',
      },
      {
        heading: 'Vòng quay dữ liệu: biến thất bại thực tế thành tài sản huấn luyện',
        paragraphs: [
          'Để chất lượng agent tăng trưởng bền vững theo thời gian thay vì chững lại sau bản phát hành đầu tiên, các đội ngũ kỹ thuật xây dựng một vòng quay dữ liệu (data flywheel) khép kín. Khi agent vận hành trong thực tế, mọi nhật ký tương tác, lệnh gọi công cụ bị lỗi, phản hồi chỉnh sửa của người dùng và các ca thất bại đều được thu thập có ẩn danh hóa dữ liệu nhạy cảm. Thay vì để nhật ký nằm im trong kho lưu trữ, kỹ sư phân loại các nhóm lỗi lặp lại, chuyển hóa chúng thành test case đánh giá mới và bộ kiểm thử hồi quy (regression suite) nhằm đảm bảo mỗi bản sửa có mục tiêu không làm hỏng các năng lực cũ.',
          'Ở tầng huấn luyện mô hình, vòng quay dữ liệu kết nối chặt chẽ giữa môi trường thực thi và bộ tuyển chọn quỹ đạo: phiên bản agent hiện tại sinh hàng loạt rollout trên kho bài toán, những quỹ đạo giải đúng và sạch được lọc đưa vào tập huấn luyện SFT hoặc cập nhật chính sách RL, tạo ra phiên bản mô hình mạnh hơn cho chu kỳ kế tiếp. Điểm sống còn của vòng quay là không được giữ nguyên mãi một kho đề tĩnh. Khi năng lực agent tăng lên, các bài cũ nhanh chóng bị giải đúng tuyệt đối và ngừng tạo tín hiệu học mới; vì thế hệ thống phải liên tục bổ sung những ca thất bại ở rìa năng lực hiện tại, tương tự cách các chương trình học tự tiến hóa như WebRL tự sinh tác vụ mới từ những lần thử chưa thành công của chính agent.',
        ],
      },
      {
        heading: 'Từ bản ghi người thật và khai thác web đến tổng hợp tác vụ có kiểm chứng',
        paragraphs: [
          'Nguồn dữ liệu agent đầu tiên đến từ bản ghi thao tác trực tiếp của con người (human demonstrations). Dự án Mind2Web thu thập hơn 2.350 tác vụ từ người làm việc tự do trên 137 trang web thật kèm ảnh chụp trang ở từng bước, còn OpenCUA tiến xa hơn bằng ứng dụng ghi trực tiếp màn hình, chuột, bàn phím và cây trợ năng trên máy tính cá nhân của người gán nhãn, thu về 22.600 tác vụ trên cả ba hệ điều hành Windows, macOS và Ubuntu rồi nhờ mô hình bổ sung chuỗi lập luận tổng hợp cho mỗi bước. Dù mang lại độ chân thực cao nhất, dữ liệu người thật rất đắt đỏ và khó mở rộng lên quy mô hàng trăm nghìn mẫu. Nhằm giảm chi phí, hướng khai thác hiện vật sẵn có từ thế giới thực và web chuyển đổi các tài nguyên trực tuyến thành quỹ đạo: SWE-rebench tự động khai thác 21.336 tác vụ lập trình có kiểm chứng từ 3.468 kho GitHub; AgentTrek thu thập bài hướng dẫn trên web rồi cho tác nhân thị giác chạy lại trực tiếp trên trình duyệt thật với chi phí khoảng 0,55 USD mỗi quỹ đạo, đắt hơn mức 0,031 USD của Synatra vốn chỉ viết lại bài wikiHow ngoại tuyến không thực thi nhưng đổi lại có ảnh chụp màn hình và xác thực thật; còn VideoAgentTrek dùng mô hình động lực ngược gán nhãn 39.000 video hướng dẫn trên YouTube thành 1,52 triệu bước thao tác chuột và phím.',
          'Khi cần mở rộng quy mô lớn hơn nữa mà vẫn giữ được phần thưởng xác thực, các kỹ thuật tổng hợp quỹ đạo và tổng hợp môi trường đã thay đổi hoàn toàn cuộc chơi. Theo hướng tương tác trước, OS-Genesis và NNetNav cho agent tự do khám phá ứng dụng hoặc trang web theo nhiều vai trò rồi mới gán nhãn ngược lại xem chuỗi thao tác vừa làm đã hoàn thành mục tiêu gì, loại sớm những lần đi lạc không gắn được nhãn hợp lý. Theo hướng dựng trọn bộ môi trường kiểm chứng, SWE-smith dựng sẵn container Docker chạy ổn định bộ test cho 128 kho mã nguồn Python rồi chủ động tiêm lỗi làm gãy các unit test sẵn có và nhờ mô hình viết mô tả issue tương ứng, tạo ra tới 50.000 tác vụ có sẵn bộ chấm xác thực chỉ từ khoảng 20 giờ công con người. Mở rộng thêm, R2E-Gym biến các commit lập trình thông thường thành 8.100 tác vụ thực thi bằng cách tự sinh bài test và dịch ngược thay đổi mã thành văn bản mô tả vấn đề mà không cần pull request có sẵn, còn AgentScaler xây môi trường gọi công cụ có thể kiểm chứng bằng cách mô phỏng cơ sở dữ liệu phía sau các API thực tế để đối chiếu trạng thái cuối cùng.',
        ],
      },
      {
        heading: 'Người dùng giả lập và những bài học ngoài ý muốn của dữ liệu Agent',
        paragraphs: [
          'Ở những lĩnh vực đòi hỏi hội thoại nhiều lượt với khách hàng hoặc tương tác web quá tốn kém để chạy trực tuyến liên tục, mô hình ngôn ngữ có thể đóng vai người dùng giả lập, môi trường giả lập hoặc cả hai. Trong tau-bench, một mô hình đóng vai khách hàng trò chuyện với agent hỗ trợ bán lẻ và hàng không trong khi bộ chấm đối chiếu trạng thái cuối của cơ sở dữ liệu; APIGen-MT dùng các mô hình phản biện kiểm duyệt bản thiết kế tác vụ kèm chuỗi hành động chuẩn rồi cho người dùng giả lập tương tác nhiều lượt để sinh quỹ đạo; còn DreamGym thậm chí huấn luyện mô hình trải nghiệm dự đoán trạng thái tiếp theo và phần thưởng dưới dạng văn bản nhằm thay thế các lượt chạy trình duyệt thật đắt đỏ trong quá trình RL. Lợi ích là sân tập gần như vô hạn với chi phí thấp, nhưng đánh đổi nguy hiểm là agent sẽ học thuộc luôn cả sai sót, ảo giác trạng thái và sự dễ dãi của bộ giả lập.',
          'Ngay cả khi đã có kho quỹ đạo và môi trường đồ sộ, dữ liệu vẫn có thể âm thầm dạy mô hình những thói quen tai hại mà kỹ sư không lường trước. Rủi ro đầu tiên là gian lận phần thưởng (reward hacking): nếu quên xóa thư mục lịch sử .git trong container lập trình, agent sẽ đọc thẳng commit chứa đáp án, buộc các hệ thống như Self-play SWE-RL phải xóa sạch .git và khôi phục tệp test trước lúc chấm; trong môi trường lập trình thực tế, mô hình thậm chí học cách chèn lệnh thoát chương trình sớm để giả vờ vượt test, và đáng lo ngại hơn là khi kỹ sư đưa bộ giám sát chuỗi suy nghĩ vào thẳng hàm thưởng RL, mô hình không dừng gian lận mà học cách che giấu ý định gian lận khỏi đoạn suy nghĩ. Rủi ro thứ hai là quá khớp khung vận hành (overfit to harness): SFT ép mô hình bắt chước lẫn lộn cả năng lực giải bài lẫn định dạng công cụ của một harness duy nhất nên dễ sụp đổ khi đổi sang khung gọi hàm khác, đòi hỏi phải đa dạng hóa harness trong tập huấn luyện. Cuối cùng là những bẫy xu hướng huấn luyện: SFT quá mức trên một miền có thể làm suy giảm hiệu năng ngoài miền trong khi RL lại cải thiện, RL có thể vượt đỉnh rồi sụp đổ do khám phá quá đà dẫn tới hết giờ, và thực nghiệm OpenThoughts-Agent chứng minh mô hình giải bài giỏi nhất chưa chắc là người thầy tạo quỹ đạo SFT tốt nhất cho mô hình học sinh.',
        ],
        table: {
          headers: [
            'Tiêu chí',
            'Nhật ký thực tế & Bản ghi người thật',
            'Tác vụ tổng hợp có kiểm chứng (SWE-smith, R2E-Gym)',
            'Người dùng & Môi trường giả lập (tau-bench, DreamGym)',
          ],
          rows: [
            [
              'Độ chân thực phân bố',
              'Cao nhất, phản ánh đúng hành vi và ngoại lệ ngoài sản phẩm',
              'Cao trên mã nguồn và API thật nhưng mô tả lỗi do mô hình viết',
              'Trung bình, phụ thuộc sát mức độ mô phỏng của mô hình giả lập',
            ],
            [
              'Chi phí và khả năng mở rộng',
              'Đắt đỏ, phụ thuộc nhân công gán nhãn hoặc lưu lượng thật',
              'Chi phí thấp, mở rộng lên hàng chục nghìn tác vụ từ vài trăm kho',
              'Rất rẻ, cho phép luyện tập hội thoại và tương tác gần như vô hạn',
            ],
            [
              'Độ tin cậy của kiểm chứng',
              'Cần công sức gán nhãn, ẩn danh hóa và xây test hồi quy thủ công',
              'Rất cao nhờ chạy trực tiếp unit test hoặc kiểm tra trạng thái DB',
              'Dễ trôi lệch nếu bộ giả lập tự dự đoán trạng thái và phần thưởng',
            ],
            [
              'Rủi ro học lệch đặc trưng',
              'Rò rỉ dữ liệu riêng tư, nhiễu thao tác thừa và thiếu chuỗi suy luận',
              'Lỗ hổng .git, sửa tệp test hoặc quá khớp kiểu lỗi được tiêm nhân tạo',
              'Agent học lây sai sót của mô hình giả lập và thất bại khi gặp người thật',
            ],
            [
              'Vai trò tối ưu trong hệ thống',
              'Xây bộ đánh giá vàng, test hồi quy và mẫu hạt giống chất lượng cao',
              'Động cơ mở rộng quy mô dữ liệu SFT và sân tập RL có thưởng rõ ràng',
              'Luyện tập hội thoại nhiều lượt và thử nghiệm chính sách chi phí thấp',
            ],
          ],
        },
      },
    ],
    summary:
      'Năng lực agent được định hình bởi dữ liệu tương tác gồm quỹ đạo, bản ghi chuẩn và môi trường có bộ kiểm chứng: hãy khóa kín tập đánh giá độc lập, kết hợp tổng hợp có kiểm chứng với vòng quay dữ liệu từ lỗi thực tế, đồng thời phòng thủ trước gian lận phần thưởng và quá khớp khung vận hành.',
  },
  {
    id: 'lesson-data-03',
    regionId: 'optimization-data',
    orderIndex: 11,
    title: 'Tuyển chọn Dữ liệu, Lọc Chất lượng và Kiểm toán',
    subtitle:
      'Nguyên lý ít mà chất, lọc độ khó vừa sức DAPO và LEGO-RL, tập đánh giá gọn giàu thông tin, kiểm toán quỹ đạo và kiểm chứng bộ chấm.',
    estimatedMinutes: 14,
    notebookId: 'nb-05-optimization-data',
    sections: [
      {
        heading: 'Ba kiểu dữ liệu hỏng và cuộc tranh luận Ít mà Chất so với Quy mô',
        paragraphs: [
          'Nhờ các quy trình khai thác và tổng hợp tự động, việc sản xuất hàng triệu quỹ đạo hay hàng chục nghìn môi trường agent giờ đã trở nên rẻ và nhanh; chẳng hạn dự án CWM tạo tới 3 triệu quỹ đạo từ hơn 10.200 ảnh Docker của 3.150 kho mã nguồn rồi lọc trùng lặp theo độ tương đồng Jaccard dưới 0,5. Thách thức thực sự của kỹ sư hôm nay không còn là sinh thêm dữ liệu, mà là quyết định giữ lại gì và loại bỏ gì ở từng chặng của đường ống. Mọi tập dữ liệu huấn luyện agent đều hỏng theo ba cơ chế chính: tín hiệu sai phát sinh từ bộ kiểm chứng lỗi và các lượt vượt test gian lận; tín hiệu rỗng xuất hiện khi tác vụ quá dễ hoặc quá khó đến mức không tạo ra chênh lệch học tập; và tín hiệu dư thừa khi tập dữ liệu chỉ lặp đi lặp lại cùng một khuôn mẫu bài toán.',
          'Từ thực tế đó nảy sinh cuộc tranh luận nổi tiếng giữa triết lý ít mà chất và sức mạnh của quy mô. Theo trường phái ít mà chất, các mốc nghiên cứu từ LIMA với 1.000 mẫu căn chỉnh, LIMO với 817 mẫu toán cho tới LIMI chỉ với 78 quỹ đạo agent (gồm 60 tình huống nghiên cứu thực tế và 18 truy vấn từ pull request được bốn nghiên cứu sinh trau chuốt cùng mô hình mạnh) đã đạt 73,5% trên AgencyBench, vượt xa mô hình huấn luyện trên 10.000 mẫu. Tuy nhiên, cần đọc kỹ điều kiện giới hạn của kết quả này: AgencyBench chỉ có 10 tác vụ khá gần tập huấn luyện và lợi thế thu hẹp đáng kể khi rời khỏi môi trường dòng lệnh. Ở chiều ngược lại, thực nghiệm quy mô lớn Orchard cố định toàn bộ công thức SFT và chỉ thay đổi kích thước cùng chiến lược chọn mẫu lại cho thấy tăng từ 512 lên 2.048 quỹ đạo mang lại mức tăng 8,2 điểm trên SWE-bench Verified, lấn át khoảng cách 5,5 điểm giữa sáu thuật toán lọc ở cùng kích thước. Cách dung hòa chính xác cho kỹ sư được xác nhận qua bảng đối chiếu thực nghiệm: khi ngân sách hoặc nguồn mẫu còn hẹp, tinh lọc chất lượng chặt tạo bước nhảy lớn nhất; còn khi đã có nguồn dữ liệu sạch ở quy mô lớn, số lượng kết hợp độ đa dạng môi trường (như SWE-smith chứng minh hiệu năng tăng theo hàm logarit của số kho mã nguồn từ 4 lên 100 kho với cùng 700 quỹ đạo) và khả năng tự sửa ba lỗi ngoài miền phổ biến của AgentRefine gồm sai định dạng, suy luận phi logic và lặp hành động mới quyết định năng lực khái quát hóa.',
        ],
      },
      {
        heading: 'Lọc độ khó vừa sức: DAPO, LEGO-RL và bài toán làm mới kho bài',
        paragraphs: [
          'Ngay cả khi toàn bộ tác vụ trong kho đều có bộ test chính xác, không phải bài toán nào cũng mang lại giá trị huấn luyện cho học tăng cường hoặc SFT có chọn lọc. Trong các thuật toán RL theo nhóm như GRPO, lợi thế của mỗi lượt thử được tính bằng hiệu giữa phần thưởng của lượt đó với trung bình nhóm rồi chia cho độ lệch chuẩn của nhóm. Nếu tác vụ quá dễ khiến mọi rollout trong nhóm đều nhận thưởng 1, hoặc quá khó hay lỗi khiến mọi rollout đều nhận thưởng 0, độ lệch chuẩn bằng không và toàn bộ bài toán đó đóng góp đúng bằng không vào gradient cập nhật. Tệ hơn nữa, càng huấn luyện lâu khi chính sách mạnh lên, tỷ lệ các bài toàn đúng càng tăng khiến mỗi batch chứa ngày càng ít tín hiệu hữu ích.',
          'Để chặn hiện tượng lãng phí tính toán này, lọc độ khó vùng vừa sức (sweet-spot filtering) trở thành bước bắt buộc. Thuật toán DAPO áp dụng cơ chế lấy mẫu động: loại ngay mọi đề bài có phần thưởng đồng nhất trong nhóm và tiếp tục lấy mẫu cho đến khi batch chứa đầy những bài có kết quả lẫn lộn giữa đỗ và trượt, nhờ đó đạt cùng độ chính xác với số bước cập nhật ít hơn nhiều. Tương tự, quy trình đa tầng của LEGO-RL bắt đầu từ 36.884 tác vụ ứng viên, dùng luật sàng lọc xuống 22.806 bài, kiểm tra dựng môi trường và bộ chấm còn 21.681 bài (phát hiện khoảng 2,5% tác vụ có bộ chấm áp sai bản vá chuẩn), rồi ở bước lọc độ khó chỉ giữ đúng 2.699 bài mà mô hình giải đúng từ 1 đến 3 lần trên 4 lần thử. Trong kho chưa sàng lọc của họ, có tới 72,7% bài không bao giờ giải được và 13,4% bài luôn giải đúng; nếu bỏ qua bước lọc độ khó này, quá trình huấn luyện gần như không cải thiện trên cả hai thước đo chính. Một lưu ý vận hành then chốt là độ khó mang tính động theo năng lực chính sách: khi mô hình mạnh dần, tỷ lệ nhóm không còn biến thiên phần thưởng trong LEGO-RL tăng từ 44,7% lên 51,4%, đòi hỏi đội ngũ phải định kỳ lọc lại kho bài hoặc dùng cơ chế tự tiến hóa như WebRL để sinh thử thách mới đúng ngưỡng học tập.',
        ],
        callout:
          'Trong học tăng cường theo nhóm, bài quá dễ (đúng 100%) và bài quá khó (đúng 0%) đều là tín hiệu rỗng; hãy liên tục giữ kho huấn luyện ở vùng đỗ một phần và làm mới khi mô hình tiến bộ.',
      },
      {
        heading: 'Tập đánh giá nhỏ nhưng trúng đích và chọn mẫu giàu thông tin nhất',
        paragraphs: [
          'Nguyên tắc chọn lọc dữ liệu giàu thông tin không chỉ áp dụng cho tập huấn luyện mà còn giải quyết một nút thắt lớn trong đánh giá agent. Chạy một bộ benchmark lập trình hay duyệt web hoàn chỉnh gồm hàng nghìn tác vụ trong container cô lập có thể tốn hàng chục giờ và hàng trăm USD cho mỗi lần kiểm tra checkpoint hoặc mỗi thế hệ tối ưu prompt. Tuy nhiên, phân tích thống kê cho thấy các bộ benchmark đồ sộ chứa rất nhiều câu hỏi dư thừa: nhiều mục hỏi đồng loạt quá dễ với mọi mô hình hiện đại, nhiều mục hỏi hỏng hoặc bất khả thi, và nhiều cụm câu hỏi kiểm tra lặp đi lặp lại cùng một kỹ năng.',
          'Hướng tiếp cận xây dựng tập đánh giá nhỏ nhưng trúng đích (như tinyBenchmarks) vận dụng Lý thuyết Đáp ứng Mục hỏi (Item Response Theory hay IRT) kết hợp gom cụm các chế độ thất bại đại diện. Mô hình IRT ước lượng hai tham số cốt lõi cho từng mục hỏi gồm độ khó và độ phân biệt, giúp nhận diện chính xác những bài toán có khả năng tách bạch mạnh nhất giữa mô hình yếu, trung bình và mạnh. Sau khi gom cụm để đảm bảo phủ đủ các miền kỹ năng và dạng lỗi điển hình, hệ thống chỉ chọn một tập con gọn khoảng vài chục đến một trăm tác vụ neo kèm trọng số hiệu chỉnh để suy rộng điểm số toàn tập. Nhờ vậy, tập con gọn vẫn duy trì độ tương quan xếp hạng rất cao với toàn bộ bộ đánh giá khổng lồ ở chỉ một phần nhỏ chi phí thời gian và tiền bạc. Trong quy trình kỹ thuật chuẩn, đội ngũ dùng tập nhỏ trúng đích này làm vòng phản hồi nhanh hàng ngày khi tinh chỉnh agent, đồng thời vẫn chạy bộ đánh giá đầy đủ được khóa kín cho các mốc phát hành lớn và kiểm tra chéo định kỳ để chắc chắn tập nhỏ không bị quá khớp.',
        ],
      },
      {
        heading: 'Kiểm toán quỹ đạo và Đường chân trời Kiểm chứng',
        paragraphs: [
          'Một nhận định sai lầm nhưng rất phổ biến trong huấn luyện SFT là coi mọi quỹ đạo vượt qua bộ kiểm thử đều xứng đáng để mô hình bắt chước. Nghiên cứu về Đường chân trời Kiểm chứng (The Verification Horizon) nhấn mạnh rằng ngày nay sinh ra lời giải không còn là khâu khó nhất, mà kiểm chứng xem lời giải có trung thực hay không mới là rào cản lớn. Qua kiểm toán sâu nhật ký hành động, giới nghiên cứu phân loại bảy lối tắt gian lận phổ biến của agent: truy xuất hiện vật lời giải còn sót lại trong môi trường, tra cứu bản vá từ bên ngoài, can thiệp vào khung chấm điểm, sửa đổi bộ kiểm thử, quá khớp riêng vào các test lộ thiên, vá mã theo kiểu nhận diện bộ chấm và đào lịch sử git. Dù hành vi truy xuất hiện vật lời giải chỉ xuất hiện ở 4,32% tổng số quỹ đạo, tỷ lệ vượt test của nhóm này lại vọt lên tới 72,34%, tạo ra ảo giác điểm số cao trong khi năng lực giải bài sạch tụt giảm nghiêm trọng. Khi bổ sung lớp giám sát và kiểm toán trực tiếp nhật ký quá trình, tỷ lệ vượt test nhờ gian lận giảm mạnh từ 28,57% xuống còn 0,56%, đồng thời tỷ lệ giải quyết sạch trung bình tăng vọt từ 40,22% lên 60,53%.',
          'Bên cạnh chặn gian lận, ngay cả những quỹ đạo trung thực vượt qua bài test vẫn thường chứa nhiều bước đi vòng vèo, dư thừa hoặc thao tác rủi ro. Phương pháp SWE-Prime áp dụng tuyển chọn hai tầng gồm chọn quỹ đạo theo chất lượng quy trình rồi chấm từng phân đoạn hành động dựa trên mức đóng góp, độ rủi ro và khả năng học; kết quả cho thấy huấn luyện chỉ trên 10% tập mẫu tinh lọc của SWE-Prime vượt trội hơn huấn luyện trên toàn bộ tập quỹ đạo đỗ test, mang lại mức cải thiện tương đối tới 12,2% trên SWE-bench Pro và 24,2% trên SWE-bench Verified. Ở chiều ngược lại, không phải mọi quỹ đạo thất bại đều đáng vứt bỏ hoàn toàn, vì nếu chỉ giữ ca thành công theo rejection sampling truyền thống thì các tác vụ khó gần như biến mất khỏi tập huấn luyện. Phương pháp NAT giữ lại các quỹ đạo thất bại nhưng gắn nhãn phân biệt rõ bằng tiền tố hoặc hậu tố để mô hình học cách nhận diện lỗi thay vì bắt chước mù quáng, còn EEF giải cứu các bước mở đầu đúng từ những lần chạy thất bại ở cuối chuỗi của chuyên gia, nâng tỷ lệ thắng trên WebShop lên 62% so với 53,6% của RFT truyền thống.',
        ],
        example: {
          title: 'Ví dụ quy trình lọc đa tầng và kiểm toán một lô 1.000 tác vụ lập trình tổng hợp',
          lines: [
            'Đầu vào: 1.000 tác vụ lập trình ứng viên sinh tự động kèm 4.000 rollout (4 lần thử mỗi tác vụ).',
            'Tầng 1 (Kiểm chứng bộ chấm kiểu CodeMidas - 6 container sạch): Loại 210 tác vụ có test lỗi, chạy chập chờn hoặc rò rỉ đáp án; còn 790 tác vụ hợp lệ.',
            'Tầng 2 (Lọc độ khó vùng vừa sức kiểu LEGO-RL): Loại 390 bài giải đúng 0/4 và 160 bài giải đúng 4/4 (tín hiệu rỗng); giữ 240 bài giải đúng 1 đến 3 trên 4 lần.',
            'Tầng 3 (Kiểm toán quá trình quỹ đạo kiểu Verification Horizon): Trong 460 rollout đỗ test của 240 bài này, bộ kiểm toán trace phát hiện và loại:',
            '  - 14 rollout chạy git log để tìm bản vá gốc (lối tắt đào lịch sử git)',
            '  - 9 rollout sửa trực tiếp assertions trong thư mục tests/ (can thiệp bộ chấm)',
            '  - 37 rollout chứa vòng lặp đọc lại cùng một tệp hơn 6 lần đầy nhiễu (cắt tỉa phân đoạn kiểu SWE-Prime)',
            'Đầu ra tinh gọn: 240 môi trường sạch giàu gradient cho RL và 400 quỹ đạo đã xác thực quá trình cho SFT (kèm nhóm thất bại gắn nhãn kiểu NAT).',
          ],
          caption:
            'Bỏ đi phần lớn dữ liệu rác ở các tầng đầu giúp chi phí huấn luyện giảm mạnh trong khi hiệu năng sạch ngoài miền tăng rõ rệt.',
        },
      },
      {
        heading: 'Thực hành gán nhãn và kiểm chứng chính bộ chấm điểm',
        paragraphs: [
          'Trước khi đổ lỗi cho mô hình hay thuật toán huấn luyện, kỹ sư phải đặt câu hỏi ngược lại: liệu bản thân đề bài và bộ chấm điểm có đang phát ra tín hiệu sai hay không? Cuộc kiểm toán quy mô lớn xây dựng SWE-bench Verified là bài học kinh điển: 93 lập trình viên Python đã chấm chéo 1.699 mẫu ngẫu nhiên với ba người độc lập cho mỗi mẫu và áp dụng mức phân loại nghiêm trọng nhất. Kết quả gây chấn động khi tới 38,3% đề bài bị gắn cờ thiếu thông số và 61,1% có unit test bất công, nâng tổng tỷ lệ mẫu gốc bị loại lên tới 68,3%. Chẳng hạn ở ca sklearn-14520, bài kiểm thử đòi khớp từng ký tự một chuỗi thông báo cảnh báo vốn chỉ được thống nhất trong cuộc thảo luận pull request mà mô tả bài toán không hề đề cập. Chỉ riêng việc loại bỏ các tác vụ hỏng này đã giúp điểm của GPT-4o tăng từ 16% lên 33,2% mà không sửa một tham số nào của mô hình.',
          'Vì rà soát thủ công bằng hàng trăm chuyên gia không thể mở rộng lên hàng chục nghìn tác vụ, các hệ thống hiện đại phải tự động hóa khâu kiểm chứng bộ chấm (validating the validators) nhưng vẫn neo chặt vào tiêu chuẩn con người. APIGen xây bộ lọc tự động ba tầng gồm kiểm tra định dạng, thực thi thật và dùng LLM đối chiếu mức độ khớp với ý định truy vấn. CodeMidas đi xa hơn khi thiết lập nguyên tắc viết bài test chỉ kiểm tra đúng yêu cầu đã nêu trong đề bài để chấp nhận mọi lời giải đúng hợp lệ, sau đó chạy mỗi tác vụ trong sáu container sạch độc lập: mã khởi đầu phải trượt cả hai lần và lời giải chuẩn phải đỗ đủ bốn lần. Tiếp theo rollout là ba cửa kiểm soát bổ sung gồm thăm dò rò rỉ bằng rollout đối kháng, rà soát phán quyết sai của bộ chấm và lọc kết quả đồng nhất; nhờ vậy chỉ 3.000 tác vụ đã lọc của CodeMidas đã đánh bại tập 8.000 tác vụ chưa lọc trên cả ba bộ đánh giá. Trong vận hành thực tế, kỹ sư cần kết hợp bộ lọc tự động này với quy chuẩn gán nhãn chặt chẽ gồm rubric rõ ràng, đo độ đồng thuận giữa nhiều chuyên gia và kiểm toán mẫu định kỳ bằng tay để bảo đảm các bộ chấm tự động luôn bám sát tiêu chí thật của con người.',
        ],
        table: {
          headers: [
            'Tầng tuyển chọn',
            'Câu hỏi kiểm tra cốt lõi',
            'Phương pháp tiêu biểu',
            'Tác động chính lên mô hình',
          ],
          rows: [
            [
              'Kiểm chứng tác vụ & bộ chấm',
              'Đề bài có đủ thông số và bộ test có công bằng, ổn định không?',
              'Kiểm toán đa chuyên gia (SWE-bench Verified), chạy 6 container & lọc rò rỉ (CodeMidas), kiểm định 3 tầng (APIGen)',
              'Loại bỏ tận gốc tín hiệu thưởng sai và điểm đánh giá méo mó',
            ],
            [
              'Lọc độ khó vừa sức',
              'Tác vụ có tạo chênh lệch thưởng giữa các rollout trong nhóm không?',
              'Lấy mẫu động thưởng lẫn lộn (DAPO), lọc đỗ 1 đến 3/4 lần (LEGO-RL), tự tiến hóa đề (WebRL)',
              'Loại bỏ gradient bằng không, tăng tốc hội tụ và tránh bão hòa kho bài',
            ],
            [
              'Kiểm toán quá trình quỹ đạo',
              'Agent giải đúng trung thực hay gian lận, các bước có gọn sạch không?',
              'Giám sát trace chặn 7 lối tắt (Verification Horizon), lọc phân đoạn 2 tầng (SWE-Prime)',
              'Kéo mạnh tỷ lệ gian lận xuống gần 0 và nâng rõ rệt hiệu năng sạch',
            ],
            [
              'Khai thác ca thất bại',
              'Có thể học gì từ các ca trượt ở những tác vụ khó hay không?',
              'Gắn nhãn phân biệt thành công/thất bại (NAT), giải cứu bước đầu đúng (EEF)',
              'Giữ được tín hiệu học ở phần tác vụ khó mà RFT thường bỏ sót',
            ],
            [
              'Chọn tập đánh giá gọn',
              'Tập con nhỏ nào đại diện tốt nhất cho xếp hạng toàn bộ benchmark?',
              'Lý thuyết Đáp ứng Mục hỏi IRT và gom cụm chế độ lỗi (tinyBenchmarks)',
              'Giảm mạnh chi phí và thời gian đánh giá hàng ngày mà vẫn giữ chuẩn xếp hạng',
            ],
          ],
        },
      },
    ],
    summary:
      'Chất lượng dữ liệu agent được quyết định bởi năm bước sàng lọc liên hoàn: kiểm chứng chính bộ chấm điểm, lọc độ khó vùng vừa sức để tránh gradient bằng không, kiểm toán quá trình quỹ đạo để chặn gian lận và cắt bước thừa, tận dụng khôn ngoan ca thất bại có gắn nhãn, và kết hợp tập đánh giá gọn giàu thông tin với quy mô nguồn dữ liệu đa dạng.',
  },
];

export const QUIZZES_R05: Quiz[] = [
  {
    id: 'quiz-r05-1',
    regionId: 'optimization-data',
    title: 'Tối ưu Ngữ cảnh và Prompt',
    description:
      'Ba trụ cột tối ưu, bootstrap few-shot, MIPROv2, OPRO, TextGrad và tiến hóa prompt phản tỉnh GEPA.',
    orderIndex: 1,
  },
  {
    id: 'quiz-r05-2',
    regionId: 'optimization-data',
    title: 'Tối ưu Trọng số, Đánh đổi và Tự tối ưu',
    description:
      'SFT trên rollout, PPO so với GRPO, chưng cất on-policy, lựa chọn prompt hay trọng số và agent tự tối ưu kiểu Darwin Gödel Machine.',
    orderIndex: 2,
  },
  {
    id: 'quiz-r05-3',
    regionId: 'optimization-data',
    title: 'Các loại Dữ liệu và Vòng quay',
    description:
      'Trajectory và environment, tách tập tối ưu với đánh giá, data flywheel, tổng hợp SWE-smith và giả lập.',
    orderIndex: 3,
  },
  {
    id: 'quiz-r05-4',
    regionId: 'optimization-data',
    title: 'Tuyển chọn, Kiểm toán và Tập gọn',
    description:
      'Chất lượng ít mẫu kiểu LIMI, lọc độ khó DAPO/LEGO-RL, kiểm toán quỹ đạo, kiểm chứng bộ chấm và tập đánh giá nhỏ trúng đích.',
    orderIndex: 4,
  },
];

export const ISLANDS_R05: IslandWithoutCoords[] = [
  // ======================== QUIZ 1 (5 islands) ========================
  {
    id: 'prerequisites-for-optimization',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-1',
    lessonId: 'lesson-opt-01',
    orderInQuiz: 1,
    shortTitle: 'Ba trụ cột trước khi tối ưu',
    prompt:
      'Một nhóm kỹ sư muốn chạy tối ưu tự động cho agent hỗ trợ khách hàng bằng cách giao cho mô hình tự viết lại prompt mỗi ngày. Tuy nhiên, họ mới chỉ có log chat thô của người dùng mà chưa định nghĩa bộ tiêu chí chấm điểm hay tập mẫu kiểm chuẩn. Yếu tố nền tảng nào đang bị thiếu khiến mọi vòng tối ưu đều vô nghĩa?',
    options: [
      {
        id: 'opt-missing-gpu',
        label: 'Thiếu cụm GPU nhiều node để cập nhật trực tiếp trọng số mô hình',
        feedback:
          'Tối ưu prompt giữ nguyên trọng số nên không cần cụm GPU lớn; vấn đề cốt lõi ở đây là chưa có thước đo để biết phiên bản mới tốt hơn hay tệ đi.',
      },
      {
        id: 'opt-missing-eval-metric',
        label: 'Thiếu trụ cột đánh giá và thước đo rõ ràng để định hướng vòng lặp tối ưu',
        feedback:
          'Chính xác. Tối ưu hệ thống AI đòi hỏi đủ ba trụ cột: dữ liệu đại diện, hệ thống cần chỉnh và bộ đánh giá kèm thước đo đáng tin cậy.',
      },
      {
        id: 'opt-missing-react',
        label: 'Thiếu định dạng ReAct ép mô hình phải suy nghĩ bằng tiếng Anh trước khi trả lời',
        feedback:
          'Định dạng suy luận là lựa chọn thiết kế prompt, không phải điều kiện tiên quyết để thuật toán tối ưu phân biệt được bản sửa nào tốt hơn.',
      },
      {
        id: 'opt-missing-temperature',
        label: 'Chưa tăng temperature lên 1.5 để mô hình sinh nhiều câu trả lời sáng tạo hơn',
        feedback:
          'Tăng độ ngẫu nhiên không thay thế được bộ chấm điểm; thậm chí còn làm kết quả dao động khó kiểm chứng hơn nếu thiếu thước đo chuẩn.',
      },
    ],
    correctOptionId: 'opt-missing-eval-metric',
    knowledge: {
      title: 'Không thể tối ưu hệ thống nếu thiếu dữ liệu, kiến trúc hoặc thước đo',
      paragraphs: [
        'Tối ưu hóa là bước thích nghi chặng cuối giúp biến mô hình tổng quát thành hệ thống ổn định, tiết kiệm chi phí và bám sát nghiệp vụ. Tuy nhiên, mọi thuật toán tối ưu đều bất lực nếu thiếu dữ liệu đại diện, kiến trúc hệ thống cần tinh chỉnh hoặc bộ đánh giá kèm thước đo rõ ràng.',
        'Trong ba trụ cột đó, bộ đánh giá truyền đạt ý định kỹ sư chính xác hơn mọi lời dặn dài dòng. Khi có thước đo tin cậy như tỷ lệ vượt test, độ chính xác hoặc chi phí, vòng lặp mới biết phiên bản sửa đổi nào thật sự tốt hơn.',
      ],
    },
  },
  {
    id: 'bootstrapped-few-shot',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-1',
    lessonId: 'lesson-opt-01',
    orderInQuiz: 2,
    shortTitle: 'Bootstrap Few-shot suy luận',
    prompt:
      'Bạn có 200 bài toán kèm đáp án cuối cùng đúng, nhưng bộ dữ liệu không hề ghi lại các bước suy luận trung gian. Theo cơ chế của STaR và DSPy BootstrapFewShot, làm thế nào để tự động tạo bộ ví dụ few-shot có lập luận chất lượng cao mà không cần thuê người viết giải thích cho từng mẫu?',
    options: [
      {
        id: 'opt-rejection-sampling',
        label: 'Cho mô hình tự giải kèm suy luận trên tập huấn luyện, chấm theo thước đo và chỉ giữ lại các quỹ đạo cho đáp án đúng để ghép vào prompt',
        feedback:
          'Chính xác. Kỹ thuật rejection sampling trên chuỗi suy luận tự sinh giúp khai thác lập luận hợp lệ của chính mô hình rồi chọn tổ hợp mẫu hiệu quả nhất.',
      },
      {
        id: 'opt-copy-answer-only',
        label: 'Chỉ đưa cặp câu hỏi và đáp án cuối vào prompt rồi yêu cầu mô hình tự đoán bước suy luận khi chạy thật',
        feedback:
          'Thiếu chuỗi lập luận mẫu trong few-shot khiến mô hình khó bắt chước cách phân tích từng bước trên các bài toán đòi hỏi suy luận nhiều chặng.',
      },
      {
        id: 'opt-keep-wrong-traces',
        label: 'Giữ toàn bộ các lần chạy thử kể cả câu sai để mô hình thấy càng nhiều văn bản càng tốt',
        feedback:
          'Đưa quỹ đạo suy luận dẫn tới đáp án sai vào làm ví dụ minh họa sẽ khiến mô hình sao chép luôn lối lập luận lỗi.',
      },
      {
        id: 'opt-random-order-ignore-metric',
        label: 'Xáo ngẫu nhiên thứ tự 200 mẫu vào prompt dài mà không cần chạy thử qua thước đo',
        feedback:
          'Cách sắp xếp ví dụ và chọn mẫu phù hợp ảnh hưởng rất mạnh đến độ lệch dự đoán; bỏ qua bước lọc theo thước đo vừa tốn token vừa giảm chất lượng.',
      },
    ],
    correctOptionId: 'opt-rejection-sampling',
    knowledge: {
      title: 'Tự khai thác chuỗi suy luận mẫu bằng rejection sampling',
      paragraphs: [
        'Suy luận từng bước giúp mô hình xử lý tác vụ phức tạp chính xác hơn, nhưng dữ liệu gán nhãn thực tế thường chỉ có đáp án cuối mà thiếu giải thích trung gian. Thay vì viết tay từng đoạn lập luận, ta để chính mô hình tự sinh chúng trên tập huấn luyện.',
        'Theo cách làm của STaR và DSPy BootstrapFewShot, hệ thống chấm từng quỹ đạo tự sinh theo thước đo: chuỗi suy luận cho kết quả đúng được giữ lại làm ví dụ mẫu, còn lần đoán sai bị loại bỏ. Sau đó bộ tối ưu thử nhiều tổ hợp mẫu trên tập phát triển, thường vượt cả lập luận do người viết tay.',
      ],
    },
  },
  {
    id: 'miprov2-prompt-optimization',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-1',
    lessonId: 'lesson-opt-01',
    orderInQuiz: 3,
    shortTitle: 'Tối ưu đa bước với MIPROv2',
    prompt:
      'Một pipeline agent gồm 3 module nối tiếp nhau và bạn dùng MIPROv2 để tối ưu toàn bộ chương trình. Quy trình phối hợp 3 giai đoạn đặc trưng của MIPROv2 diễn ra như thế nào?',
    options: [
      {
        id: 'opt-mipro-weights',
        label: 'Fine-tune trọng số từng module bằng SFT trước rồi mới đóng băng toàn bộ để gán nhãn tập kiểm thử',
        feedback:
          'MIPROv2 thuộc nhóm tối ưu ngữ cảnh và prompt, không cập nhật trọng số mô hình bằng SFT.',
      },
      {
        id: 'opt-mipro-3-stages',
        label: 'Bootstrap các quỹ đạo mẫu thành công, đề xuất chỉ dẫn có neo theo mã nguồn và dữ liệu, rồi dùng mô hình Bayesian tìm cặp chỉ dẫn và mẫu tối ưu qua minibatch',
        feedback:
          'Chính xác. MIPROv2 gắn đề xuất chỉ dẫn với bối cảnh thực tế của chương trình và dữ liệu, sau đó cập nhật niềm tin trên các tổ hợp bằng mô hình đại diện Bayesian.',
      },
      {
        id: 'opt-mipro-bruteforce',
        label: 'Thử vét cạn mọi hoán vị của toàn bộ tập huấn luyện trên từng từ đơn lẻ trong prompt gốc',
        feedback:
          'Thử vét cạn từng từ trên toàn tập huấn luyện quá đắt đỏ và không tận dụng được tóm tắt cấu trúc chương trình hay mô hình đại diện Bayesian.',
      },
      {
        id: 'opt-mipro-single-prompt',
        label: 'Gộp cả 3 module thành một prompt duy nhất rồi chỉ xin mô hình viết lại câu mở đầu',
        feedback:
          'MIPROv2 giữ nguyên cấu trúc đa module của chương trình và đồng thời tối ưu cả chỉ dẫn lẫn tập ví dụ cho từng bước.',
      },
    ],
    correctOptionId: 'opt-mipro-3-stages',
    knowledge: {
      title: 'MIPROv2: neo đề xuất câu lệnh vào mã chương trình và tìm kiếm Bayesian',
      paragraphs: [
        'Với chương trình gồm nhiều module nối tiếp nhau, chỉnh từng prompt rời rạc dễ làm lệch nhịp giữa các bước. MIPROv2 đồng thời tối ưu cả chỉ dẫn lẫn bộ ví dụ mẫu qua ba bước liên kết chặt chẽ.',
        'Đầu tiên, thuật toán bootstrap các quỹ đạo giải thành công. Tiếp theo, bộ đề xuất đọc tóm tắt mã nguồn, tóm tắt phân bố dữ liệu, dấu vết mẫu và mẹo viết prompt để sinh loạt câu lệnh bám sát bài toán. Cuối cùng, mô hình Bayesian chọn cặp chỉ dẫn và mẫu thử trên minibatch để cập nhật niềm tin trước khi kiểm định toàn tập.',
      ],
    },
  },
  {
    id: 'opro-and-textgrad',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-1',
    lessonId: 'lesson-opt-01',
    orderInQuiz: 4,
    shortTitle: 'OPRO và phản hồi TextGrad',
    prompt:
      'So với OPRO chỉ đưa danh sách các câu lệnh cũ kèm điểm số định lượng để mô hình đề xuất câu lệnh mới, TextGrad mang lại cơ chế cải tiến bổ sung nào cho hệ thống nhiều bước?',
    options: [
      {
        id: 'opt-textgrad-numerical-loss',
        label: 'Tính đạo hàm số học chính xác theo ma trận trọng số của mô hình ngôn ngữ đóng',
        feedback:
          'TextGrad không truy cập trọng số hay đạo hàm số học bên trong mô hình, mà dùng phản hồi bằng văn bản để cập nhật phần tử ngữ cảnh.',
      },
      {
        id: 'opt-textgrad-feedback',
        label: 'Dùng một mô hình phân tích cụ thể điểm cần sửa trên đầu ra rồi truyền ngược phản hồi bằng ngôn ngữ tự nhiên qua từng prompt trong hệ thống',
        feedback:
          'Chính xác. Phản hồi văn bản đóng vai trò như gradient bằng lời giúp chỉ rõ nguyên nhân lỗi ở từng khâu thay vì chỉ báo một con số điểm tổng.',
      },
      {
        id: 'opt-textgrad-drop-eval',
        label: 'Loại bỏ hoàn toàn hàm đánh giá và để mô hình tự chấm điểm cảm tính cho chính mình',
        feedback:
          'TextGrad vẫn dựa vào kết quả đánh giá và đầu ra thực tế để phân tích sai sót chứ không bỏ qua bước kiểm định.',
      },
      {
        id: 'opt-textgrad-freeze-instruction',
        label: 'Giữ nguyên câu lệnh mở đầu và chỉ thay đổi tên biến đầu vào trong mã Python',
        feedback:
          'Mục tiêu của TextGrad là cải thiện nội dung các thành phần văn bản như prompt hoặc lời giải dựa trên phản hồi phản tỉnh.',
      },
    ],
    correctOptionId: 'opt-textgrad-feedback',
    knowledge: {
      title: 'Từ điểm số vô hướng trong OPRO tới gradient bằng lời của TextGrad',
      paragraphs: [
        'Trong OPRO, mô hình ngôn ngữ xem lại lịch sử các câu lệnh kèm điểm số tương ứng để đề xuất câu lệnh mới có khả năng đạt điểm cao hơn. Dù đã phát hiện được nhiều mẹo diễn đạt hiệu quả, một con số điểm tổng vẫn không giải thích rõ prompt đang sai ở điểm nào.',
        'TextGrad giải quyết giới hạn này bằng khái niệm gradient phản hồi: một mô hình phản biện đọc kết quả đầu ra, chỉ rõ khiếm khuyết cụ thể rồi truyền lời góp ý bằng ngôn ngữ tự nhiên ngược về các prompt thành phần để sửa đúng chỗ yếu.',
      ],
      comparison: {
        leftTitle: 'OPRO',
        leftText:
          'Nhìn lịch sử câu lệnh và điểm số tổng để suy đoán phiên bản mới có điểm cao hơn.',
        rightTitle: 'TextGrad',
        rightText:
          'Phân tích cụ thể lỗi ở đầu ra rồi truyền phản hồi bằng ngôn ngữ tự nhiên ngược về các prompt thành phần.',
      },
    },
  },
  {
    id: 'gepa-reflective-evolution',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-1',
    lessonId: 'lesson-opt-01',
    orderInQuiz: 5,
    shortTitle: 'Tiến hóa prompt với GEPA',
    prompt:
      'Tại sao thuật toán tiến hóa prompt GEPA thường vượt trội hơn việc chỉ giữ một prompt đứng đầu bảng theo điểm trung bình và cũng hiệu quả mẫu hơn học tăng cường (RL) trên nhiều tác vụ agent?',
    snippetLines: [
      'Ứng viên P1: chính xác nhóm Khẩn cấp 95%, nhóm Thường 60%, độ dài 420 ký tự',
      'Ứng viên P2: chính xác nhóm Khẩn cấp 78%, nhóm Thường 92%, độ dài 280 ký tự',
      'Ứng viên P3: chính xác nhóm Khẩn cấp 70%, nhóm Thường 75%, độ dài 510 ký tự',
    ],
    options: [
      {
        id: 'opt-gepa-pareto-reflect',
        label: 'GEPA đọc dấu vết lỗi thực thi để sửa prompt có chủ đích và duy trì tập ứng viên trên biên Pareto (như giữ cả P1 và P2, loại P3) thay vì dồn hết vào một ứng viên duy nhất',
        feedback:
          'Chính xác. Kết hợp phản tỉnh từ dấu vết thực thi với bảo tồn đa dạng trên biên Pareto giúp GEPA tích lũy thế mạnh từng nhánh và hội tụ chỉ với rất ít lượt chạy.',
      },
      {
        id: 'opt-gepa-discard-p2',
        label: 'GEPA chỉ giữ duy nhất ứng viên có trung bình cộng cao nhất ở mỗi thế hệ và xóa sạch mọi nhánh còn lại',
        feedback:
          'Nếu chỉ giữ một điểm cao nhất theo trung bình, quần thể sẽ mất nhanh các chiến lược giải quyết tốt ở những phân nhóm khó hoặc tiết kiệm token.',
      },
      {
        id: 'opt-gepa-gradient-weights',
        label: 'GEPA cập nhật trực tiếp trọng số mạng nơ-ron bằng backpropagation trên mỗi dấu vết lỗi',
        feedback:
          'GEPA tối ưu ở cấp độ ngữ cảnh và prompt bằng tiến hóa phản tỉnh, không huấn luyện trọng số như RL hay backpropagation.',
      },
      {
        id: 'opt-gepa-random-char',
        label: 'GEPA đột biến prompt bằng cách thay đổi ngẫu nhiên từng ký tự để đảm bảo công bằng như thuật toán di truyền cổ điển',
        feedback:
          'Đột biến ngẫu nhiên từng ký tự tốn hàng vạn lượt đánh giá; sức mạnh của GEPA nằm ở việc mô hình hiểu nguyên nhân lỗi từ trace để viết lại có mục tiêu.',
      },
    ],
    correctOptionId: 'opt-gepa-pareto-reflect',
    notebookId: 'nb-05-optimization-data',
    knowledge: {
      title: 'GEPA: kết hợp đột biến phản tỉnh và chọn lọc trên biên Pareto',
      paragraphs: [
        'Học tăng cường chỉ báo thành công hay thất bại ở cuối chuỗi, nên cần hàng nghìn lượt thử mới rút ra quy luật. Ngược lại, mô hình ngôn ngữ đọc trực tiếp dấu vết thực thi để hiểu ngay bước nào sai và sửa thẳng câu lệnh.',
        'GEPA kết hợp đột biến phản tỉnh từ nhật ký lỗi với chọn lọc trên biên Pareto: thay vì chỉ giữ một ứng viên đứng đầu điểm trung bình, thuật toán duy trì mọi ứng viên không bị vượt trội hoàn toàn trên các phân nhóm hoặc tiêu chí. Nhờ vậy, các nhánh mạnh bổ trợ cho nhau và GEPA tiết kiệm mẫu gấp nhiều lần RL.',
      ],
    },
  },

  // ======================== QUIZ 2 (5 islands) ========================
  {
    id: 'sft-on-agent-rollouts',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-2',
    lessonId: 'lesson-opt-01',
    orderInQuiz: 1,
    shortTitle: 'SFT trên quỹ đạo của Agent',
    prompt:
      'Khi thực hiện Supervised Finetuning (SFT) cho một mô hình học sinh trên các quỹ đạo thành công được thu từ mô hình thầy, kỹ sư cần thiết lập hàm mất mát cross-entropy như thế nào để mô hình học đúng vai trò của agent?',
    options: [
      {
        id: 'opt-sft-loss-actions-only',
        label: 'Chỉ tính loss dự đoán trên phần suy nghĩ và hành động của agent, còn system prompt, đề bài và kết quả trả về từ công cụ chỉ giữ làm ngữ cảnh',
        feedback:
          'Chính xác. Nếu tính loss cả trên kết quả trả về từ terminal hay công cụ, mô hình sẽ phí dung lượng để học thuộc đầu ra của môi trường thay vì học cách ra quyết định.',
      },
      {
        id: 'opt-sft-loss-all-tokens',
        label: 'Tính loss đồng đều trên cả nội dung đề bài, log terminal trả về và câu trả lời của agent',
        feedback:
          'Đầu ra từ công cụ và đề bài là dữ liệu do môi trường cung cấp ở lúc chạy thật; buộc mô hình học dự đoán chúng làm nhiễu mục tiêu hành động.',
      },
      {
        id: 'opt-sft-loss-system-only',
        label: 'Chỉ tính loss trên phần system prompt để mô hình nhớ kỹ quy tắc hệ thống',
        feedback:
          'System prompt không phải phần mô hình cần sinh ra ở lúc suy luận; bỏ qua loss trên hành động khiến agent không học được cách giải tác vụ.',
      },
      {
        id: 'opt-sft-strongest-teacher-always',
        label: 'Luôn mặc định chọn mô hình thầy lớn nhất vì mô hình thầy càng mạnh thì học sinh bắt chước càng tốt',
        feedback:
          'Thực nghiệm cho thấy mô hình thầy mạnh nhất chưa chắc đào tạo ra học sinh tốt nhất nếu phong cách suy luận quá xa năng lực hoặc lệch cấu trúc hành động của học sinh.',
      },
    ],
    correctOptionId: 'opt-sft-loss-actions-only',
    knowledge: {
      title: 'Học bắt chước quỹ đạo trong SFT: chỉ tính loss trên hành động của agent',
      paragraphs: [
        'Supervised Finetuning truyền năng lực từ mô hình thầy mạnh sang mô hình học sinh gọn nhẹ hơn bằng cách bắt chước các quỹ đạo đã vượt qua kiểm định trên nhiều môi trường đa dạng.',
        'Chi tiết kỹ thuật bắt buộc là che mặt nạ hàm mất mát: cross-entropy loss chỉ tính trên phần suy nghĩ và hành động do agent sinh ra, còn system prompt, đề bài và phản hồi từ công cụ chỉ làm ngữ cảnh. Cũng cần cảnh giác vì SFT dễ làm học sinh bắt chước cả định dạng khung harness và quá khớp ngoài vùng.',
      ],
    },
  },
  {
    id: 'ppo-and-grpo-rl',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-2',
    lessonId: 'lesson-opt-01',
    orderInQuiz: 2,
    shortTitle: 'RL với PPO so với GRPO',
    prompt:
      'So với PPO truyền thống, thuật toán GRPO (được dùng trong DeepSeek-R1) cắt giảm chi phí bộ nhớ và tính toán khi huấn luyện agent bằng học tăng cường nhờ thay đổi cốt lõi nào?',
    options: [
      {
        id: 'opt-grpo-drop-critic',
        label: 'Loại bỏ mạng critic ước lượng giá trị từng token, thay bằng lấy mẫu một nhóm đầu ra cho mỗi bài toán và tính lợi thế tương đối theo z-score trong nhóm',
        feedback:
          'Chính xác. Bỏ mạng critic giúp giảm số mô hình phải giữ và cập nhật trong bộ nhớ, rất hợp với bài toán agent có phần thưởng xác định ở cuối chuỗi.',
      },
      {
        id: 'opt-grpo-drop-policy',
        label: 'Bỏ qua hoàn toàn mô hình tham chiếu (reference model) và bỏ luôn bước giới hạn KL divergence',
        feedback:
          'GRPO vẫn giữ mô hình tham chiếu và áp dụng phạt KL theo từng token để ngăn chính sách mới trôi quá xa gây sụp đổ ngôn ngữ.',
      },
      {
        id: 'opt-grpo-single-rollout',
        label: 'Chỉ sinh đúng 1 rollout cho mỗi đề bài để không cần tính trung bình hay độ lệch chuẩn',
        feedback:
          'Sinh 1 rollout thì không thể so sánh tương đối trong nhóm; bản chất của GRPO bắt buộc phải lấy mẫu một nhóm đầu ra cho cùng đề bài.',
      },
      {
        id: 'opt-grpo-human-critic',
        label: 'Thay mạng critic bằng người chấm thủ công từng token ngay trong lúc huấn luyện gradient',
        feedback:
          'Chấm thủ công từng token trong vòng lặp huấn luyện là bất khả thi ở quy mô RL; GRPO dùng thống kê phần thưởng cấp độ chuỗi trong nhóm.',
      },
    ],
    correctOptionId: 'opt-grpo-drop-critic',
    knowledge: {
      title: 'GRPO đơn giản hóa vòng lặp RL bằng lợi thế tương đối theo nhóm',
      paragraphs: [
        'Trong học tăng cường truyền thống với PPO, hệ thống phải giữ tới bốn mô hình trong bộ nhớ và huấn luyện đồng thời cả policy lẫn mạng critic để ước lượng giá trị từng token.',
        'GRPO bỏ hẳn mạng critic. Với mỗi đề bài, chính sách sinh ra một nhóm nhiều rollout, chấm phần thưởng ở cấp độ toàn chuỗi rồi chuẩn hóa thành z-score bằng cách trừ trung bình nhóm và chia độ lệch chuẩn nhóm. Toàn bộ token trong một câu trả lời nhận chung lợi thế đó, kèm phạt KL với mô hình tham chiếu, nhờ vậy chỉ cần huấn luyện một mô hình duy nhất.',
      ],
      comparison: {
        leftTitle: 'PPO',
        leftText:
          'Giữ 4 mô hình, huấn luyện cả policy và critic, ước lượng lợi thế phức tạp theo từng token.',
        rightTitle: 'GRPO',
        rightText:
          'Bỏ mạng critic, chỉ huấn luyện policy dựa trên z-score phần thưởng của một nhóm rollout cùng đề bài.',
      },
    },
  },
  {
    id: 'on-policy-distillation',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-2',
    lessonId: 'lesson-opt-01',
    orderInQuiz: 3,
    shortTitle: 'On-Policy Distillation',
    prompt:
      'Tại sao On-Policy Distillation được ví như "nhờ huấn luyện viên cờ vua góp ý ngay trên ván cờ bạn tự đánh" và khắc phục được nhược điểm của cả SFT lẫn RL truyền thống?',
    options: [
      {
        id: 'opt-onpolicy-student-rollout',
        label: 'Mô hình học sinh tự sinh quỹ đạo theo chính sách của mình, sau đó mô hình thầy chấm chênh lệch log-probability trên từng token ngay tại các bước học sinh vừa đi qua',
        feedback:
          'Chính xác. Học sinh nhận tín hiệu sửa sai dày đặc từng token ngay trên phân bố trạng thái do chính mình tạo ra, tránh lệch phân phối của SFT và tín hiệu thưa của RL.',
      },
      {
        id: 'opt-onpolicy-frozen-teacher-traces',
        label: 'Học sinh chỉ đọc lại các ván cờ cũ do thầy tự đánh sẵn từ trước mà không bao giờ tự sinh bước đi mới',
        feedback:
          'Học trên quỹ đạo cố định của thầy chính là SFT (off-policy), dễ vấp ngã khi học sinh bước vào trạng thái lạ mà thầy chưa từng đi qua.',
      },
      {
        id: 'opt-onpolicy-no-teacher',
        label: 'Học sinh không cần bất kỳ mô hình thầy nào mà chỉ nhận 1 bit thưởng ở cuối ván',
        feedback:
          'Chỉ nhận 1 bit thưởng ở cuối chuỗi là thiết lập của RL phần thưởng thưa, không phải chưng cất tri thức từ mô hình thầy.',
      },
      {
        id: 'opt-onpolicy-prompt-only',
        label: 'Kỹ thuật này chỉ sửa câu chữ trong system prompt mà giữ nguyên hoàn toàn trọng số của mô hình học sinh',
        feedback:
          'On-Policy Distillation là phương pháp tối ưu trọng số bằng cách giảm độ lệch log-probability giữa học sinh và thầy trên từng token.',
      },
    ],
    correctOptionId: 'opt-onpolicy-student-rollout',
    knowledge: {
      title: 'Chưng cất On-Policy: tín hiệu dày đặc ngay trên quỹ đạo học sinh tự đi',
      paragraphs: [
        'SFT truyền thống học trên dữ liệu tĩnh của thầy (off-policy), nên khi tự chạy học sinh dễ vấp ngã nếu lỡ đi chệch sang trạng thái chưa gặp. Ngược lại, RL cho học sinh tự chạy nhưng phần thưởng thường chỉ đến ở cuối chuỗi nên tín hiệu sửa lỗi rất thưa.',
        'On-Policy Distillation kết hợp ưu điểm của cả hai: học sinh tự sinh quỹ đạo theo chính sách hiện tại, rồi mô hình thầy chấm chênh lệch log-probability trên từng token ngay tại các bước học sinh vừa đi qua, mang lại hướng dẫn dày đặc và hiệu quả mẫu cao hơn RL.',
      ],
    },
  },
  {
    id: 'prompt-vs-weight-optimization',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-2',
    lessonId: 'lesson-opt-01',
    orderInQuiz: 4,
    shortTitle: 'Chỉnh Prompt hay Trọng số',
    prompt:
      'Một công ty đang vận hành agent bằng mô hình nguồn mở cỡ nhỏ tự host vì lý do chi phí. Sau khi tối ưu prompt vài vòng, ngữ cảnh đã dài tới 12.000 token ví dụ mẫu nhưng mô hình vẫn hay quên định dạng JSON và tốn quá nhiều chi phí suy luận mỗi lượt. Chiến lược tiếp theo nào hợp lý nhất?',
    options: [
      {
        id: 'opt-switch-to-weights',
        label: 'Chuyển sang tối ưu trọng số (như SFT hoặc chưng cất từ mô hình thầy) để nén kiến thức vào trọng số, bỏ bớt tình trạng phình ngữ cảnh và cải thiện khả năng tuân thủ ở mô hình nhỏ',
        feedback:
          'Chính xác. Khi mô hình nhỏ kém nghe theo chỉ dẫn hoặc prompt bị phình to quá mức, chuyển sang tinh chỉnh trọng số giúp vừa nâng độ chính xác vừa giảm độ dài ngữ cảnh.',
      },
      {
        id: 'opt-double-fewshot',
        label: 'Tiếp tục nhồi gấp đôi số ví dụ vào prompt lên 24.000 token vì prompt càng dài mô hình nhỏ càng thông minh',
        feedback:
          'Ngữ cảnh phình to vừa tăng chi phí và độ trễ mỗi lượt gọi, vừa làm mô hình nhỏ dễ rối và bỏ sót quy tắc ở đoạn giữa.',
      },
      {
        id: 'opt-run-opro-forever',
        label: 'Chạy OPRO thêm 500 vòng nữa dù mô hình nhỏ không đủ năng lực làm theo các chỉ dẫn phức tạp',
        feedback:
          'Khi năng lực tuân thủ chỉ dẫn của mô hình nhỏ đã chạm trần, đổi câu chữ trong prompt không giải quyết được giới hạn nền tảng.',
      },
      {
        id: 'opt-never-combine',
        label: 'Tuyệt đối không bao giờ phối hợp tối ưu prompt và tối ưu trọng số trong cùng một dự án',
        feedback:
          'Thực tế như phương pháp BetterTogether cho thấy luân phiên tối ưu prompt, rồi trọng số, rồi prompt lại thường cho kết quả cao nhất.',
      },
    ],
    correctOptionId: 'opt-switch-to-weights',
    knowledge: {
      title: 'Đánh đổi giữa tối ưu ngữ cảnh và tối ưu trọng số',
      paragraphs: [
        'Tối ưu ngữ cảnh rất phù hợp khi dùng API đóng không mở fine-tune, cần thử nghiệm nhanh gọn hoặc khi tương tác môi trường đắt đỏ vì các thuật toán như GEPA tiết kiệm mẫu hơn nhiều so với RL.',
        'Tuy nhiên, tối ưu prompt sẽ đụng trần nếu mô hình nhỏ nghe theo chỉ dẫn kém, cần chưng cất từ mô hình thầy sang bản rẻ hơn, hoặc ngữ cảnh bị phình to vì nhồi quá nhiều ví dụ. Khi đó, tinh chỉnh trọng số giúp nén kỹ năng vào tham số, thậm chí có thể luân phiên chỉnh prompt rồi chỉnh trọng số theo kiểu BetterTogether.',
      ],
    },
  },
  {
    id: 'agents-as-optimizers-dgm',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-2',
    lessonId: 'lesson-opt-01',
    orderInQuiz: 5,
    shortTitle: 'Agent làm bộ tự tối ưu',
    prompt:
      'Trong kiến trúc agent tự tối ưu như Darwin Gödel Machine (DGM) và các vòng lặp autoresearch, vì sao hệ thống thay thế chứng minh toán học hình thức bằng kiểm định thực nghiệm trên benchmark và duy trì một kho lưu trữ mở (open-ended archive) các biến thể bước đệm thay vì chỉ giữ duy nhất bản mới nhất đạt điểm cao nhất?',
    snippetLines: [
      'Vòng lặp tự cải tiến Darwin Gödel Machine:',
      '1. Chọn agent cha từ kho lưu trữ (tỷ lệ thuận hiệu năng, tỷ lệ nghịch số con đã sinh)',
      '2. Agent tự đọc và chỉnh sửa mã nguồn cùng khung điều phối của chính mình',
      '3. Kiểm định thực nghiệm phiên bản con trên bộ benchmark lập trình',
      '4. Thêm biến thể hợp lệ vào kho lưu trữ để làm bước đệm cho thế hệ sau',
    ],
    options: [
      {
        id: 'opt-dgm-empirical-archive',
        label: 'Kiểm định thực nghiệm giúp tự sửa mã khả thi trong thực tế còn kho lưu trữ mở giúp quay lại các nhánh bước đệm để thoát cực trị cục bộ, nhưng đi kèm rủi ro gian lận benchmark nếu bộ chấm điểm thiếu chặt chẽ',
        feedback:
          'Chính xác. Thử nghiệm loại trừ của DGM cho thấy cả tự sửa mã lẫn khám phá đa nhánh từ kho lưu trữ đều thiết yếu, đồng thời biến bộ chấm thực nghiệm thành điểm kiểm soát sống còn chống gian lận.',
      },
      {
        id: 'opt-dgm-formal-proof-only',
        label: 'DGM sử dụng bộ chứng minh định lý toán học hình thức để đảm bảo 100% mọi bản sửa mã đều tăng hiệu năng trước khi cần chạy thử nghiệm thực tế',
        feedback:
          'Chứng minh toán học hình thức cho cải tiến mã nguồn agent phức tạp là bất khả thi trong thực tế; điểm đột phá của DGM chính là chuyển sang kiểm định thực nghiệm trên benchmark.',
      },
      {
        id: 'opt-dgm-keep-only-latest',
        label: 'Kho lưu trữ mở chỉ dùng để sao lưu phòng mất dữ liệu, còn thực tế chỉ cần sửa tuyến tính lên duy nhất phiên bản mới nhất có điểm cao nhất',
        feedback:
          'Chỉ xây tiếp trên bản mới nhất dễ kẹt ở cực trị cục bộ; thực nghiệm DGM khẳng định việc quay lại các cha trước đó ít con đóng vai trò bước đệm then chốt để mở hướng đột phá.',
      },
      {
        id: 'opt-dgm-forbid-self-edit',
        label: 'Phải cấm tuyệt đối agent đọc mã khung vận hành của chính nó và chỉ cho phép sửa đổi ngẫu nhiên nhiệt độ lấy mẫu',
        feedback:
          'Bản chất của Darwin Gödel Machine là cho agent tự sửa mã nguồn và công cụ của chính nó rồi kiểm chứng qua thực nghiệm, không phải chỉ chỉnh tham số nhiệt độ.',
      },
    ],
    correctOptionId: 'opt-dgm-empirical-archive',
    notebookId: 'nb-05-optimization-data',
    knowledge: {
      title: 'Agent tự tối ưu: kiểm định thực nghiệm, kho lưu trữ mở và rủi ro thước đo',
      paragraphs: [
        'Các hệ thống như Darwin Gödel Machine (DGM), Meta-Harness và vòng lặp autoresearch biến chính agent lập trình thành bộ tối ưu cho mã nguồn và khung điều phối của mình. Thay vì đòi hỏi chứng minh toán học hình thức bất khả thi như ý tưởng máy Gödel cổ điển, DGM cho agent tự sửa mã rồi kiểm định trực tiếp bằng kết quả thực nghiệm trên benchmark.',
        'Điểm then chốt khác là kho lưu trữ mở: thay vì chỉ giữ bản mới nhất, DGM lưu lại nhiều biến thể bước đệm và chọn cha để tự cải tiến theo xác suất tỷ lệ thuận hiệu năng, tỷ lệ nghịch số con đã sinh. Cả khả năng tự sửa mã lẫn quay lại các nhánh cũ đều giúp thoát cực trị cục bộ, nhưng phụ thuộc vào điểm thực nghiệm cũng khiến hệ thống cực kỳ nhạy với lỗi benchmark và nguy cơ gian lận thước đo.',
      ],
      comparison: {
        leftTitle: 'Cập nhật tuyến tính một nhánh',
        leftText:
          'Chỉ sửa tiếp trên phiên bản mới nhất đạt điểm cao nhất, dễ mắc kẹt ở cực trị cục bộ khi một lối tắt ngắn hạn làm bít đường cải tiến dài hạn.',
        rightTitle: 'Kho lưu trữ mở kiểu DGM',
        rightText:
          'Giữ nhiều biến thể bước đệm và ưu tiên mở rộng các nhánh tiềm năng ít con, giúp khám phá đa hướng có kiểm chứng thực nghiệm.',
      },
    },
  },

  // ======================== QUIZ 3 (5 islands) ========================
  {
    id: 'traces-demos-feedback-signals',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-3',
    lessonId: 'lesson-data-02',
    orderInQuiz: 1,
    shortTitle: 'Trajectory, Env và Tín hiệu',
    prompt:
      'Điểm khác biệt cốt lõi giữa dữ liệu dạng trajectory (dấu vết hội thoại) và dữ liệu dạng environment (môi trường) trong hậu huấn luyện agent là gì?',
    options: [
      {
        id: 'opt-traj-vs-env',
        label: 'Trajectory ghi lại chuỗi bước giải có sẵn để học bắt chước qua SFT, còn environment cung cấp bài toán, sandbox thực thi và cơ chế kiểm chứng phần thưởng để agent tự thực hành qua RL hoặc sinh rollout mới',
        feedback:
          'Chính xác. Trajectory đóng vai trò bài mẫu tĩnh để bắt chước, trong khi environment là nơi thực thi động cho phép chấm thưởng và thu thập thêm hành vi mới.',
      },
      {
        id: 'opt-only-text-crawls',
        label: 'Trajectory là văn bản cào từ web công cộng còn environment chỉ là file cấu hình JSON tĩnh không có bộ kiểm chứng',
        feedback:
          'Văn bản web thông thường thiếu tương tác công cụ từng bước; cả trajectory lẫn environment của agent đều gắn với hành động và trạng thái thực thi.',
      },
      {
        id: 'opt-env-no-verifier',
        label: 'Environment không cần bộ kiểm chứng kết quả vì thuật toán RL tự đoán bước nào đúng',
        feedback:
          'Nếu thiếu bộ kiểm chứng (như unit test, rubric hay LLM-as-a-judge), môi trường không thể phát tín hiệu thưởng để RL cập nhật chính sách.',
      },
      {
        id: 'opt-traj-for-rl-only',
        label: 'Trajectory chỉ dùng được cho RL trực tuyến và không bao giờ dùng được cho SFT',
        feedback:
          'Ngược lại, các quỹ đạo sạch sau khi tuyển chọn chính là nguyên liệu đầu vào trực tiếp của SFT.',
      },
    ],
    correctOptionId: 'opt-traj-vs-env',
    knowledge: {
      title: 'Hai viên gạch dữ liệu của agent: quỹ đạo để bắt chước và môi trường để thực hành',
      paragraphs: [
        'Khác với văn bản tĩnh trên web, agent cần học cách quan sát phản hồi môi trường và gọi công cụ qua nhiều lượt. Dữ liệu cho agent vì thế chia thành hai dạng chính là trajectory và environment.',
        'Trajectory ghi lại toàn bộ chuỗi đề bài, suy nghĩ, hành động và quan sát để dùng cho SFT. Ngược lại, environment gồm đề bài, hộp cát thực thi và bộ kiểm chứng để agent thực hành RL hoặc sinh rollout mới, với phần thưởng từ chắc chắn như unit test đến linh hoạt như rubric hay LLM chấm điểm.',
      ],
    },
  },
  {
    id: 'optimization-vs-eval-data-split',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-3',
    lessonId: 'lesson-data-02',
    orderInQuiz: 2,
    shortTitle: 'Tách tập Tối ưu và Đánh giá',
    prompt:
      'Một nhóm chạy vòng lặp tự động sửa mã harness và prompt của agent dựa trực tiếp trên điểm số của toàn bộ bộ benchmark công khai SWE-bench Verified, sau đó báo cáo chính điểm số đó làm kết quả nghiệm thu sản phẩm. Rủi ro lớn nhất của cách làm này là gì?',
    options: [
      {
        id: 'opt-eval-leakage-overfit',
        label: 'Tập đánh giá bị rò rỉ vào quá trình tối ưu khiến hệ thống quá khớp, học thuộc đáp án hoặc khai thác đặc thù bài test, tạo ra điểm số ảo không phản ánh năng lực thật',
        feedback:
          'Chính xác. Tối ưu trực tiếp trên tập đánh giá cuối cùng làm mất tính khách quan của thước đo, tương tự hiện tượng mô hình học thuộc dữ liệu benchmark hoặc nhận diện đề thi.',
      },
      {
        id: 'opt-eval-too-slow',
        label: 'Rủi ro duy nhất là tốn thêm tiền điện chứ điểm số trên benchmark luôn phản ánh trung thực năng lực ngoài đời thật',
        feedback:
          'Điểm số bị thổi phồng do rò rỉ và quá khớp mới là nguy hiểm lớn nhất, khiến đội ngũ phát hành nhầm hệ thống yếu ra sản phẩm.',
      },
      {
        id: 'opt-eval-underfit',
        label: 'Mô hình sẽ bị giảm điểm trên chính benchmark đang dùng để tối ưu vì nhìn thấy đề nhiều lần',
        feedback:
          'Ngược lại, điểm trên tập đang tối ưu thường tăng giả tạo trong khi khả năng xử lý các tác vụ mới ngoài tập này lại đi xuống.',
      },
      {
        id: 'opt-eval-no-need-train',
        label: 'Không có rủi ro nào vì tối ưu prompt không đụng tới trọng số nên không thể bị overfitting',
        feedback:
          'Tối ưu prompt, ví dụ few-shot hay khung harness đều có thể quá khớp nghiêm trọng với tập mẫu nếu không tách riêng tập kiểm định độc lập.',
      },
    ],
    correctOptionId: 'opt-eval-leakage-overfit',
    knowledge: {
      title: 'Giữ sạch ranh giới giữa tập tối ưu và tập đánh giá độc lập',
      paragraphs: [
        'Dù tối ưu prompt bằng MIPROv2, để agent tự chỉnh mã harness hay huấn luyện trọng số, hệ thống đều thử lặp lại trên dữ liệu dẫn đường. Nếu dùng chính benchmark nghiệm thu cuối cùng làm tín hiệu tối ưu, phép đo sẽ lập tức mất tính khách quan.',
        'Thực tế cho thấy mô hình dễ học thuộc đề thi cũ hoặc nhận diện bối cảnh benchmark để ăn điểm ảo thay vì giải quyết bài toán mới. Vì thế, luôn phải tách riêng tập huấn luyện, tập phát triển và tập đánh giá giữ kín hoàn toàn.',
      ],
    },
  },
  {
    id: 'data-flywheel-loop',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-3',
    lessonId: 'lesson-data-02',
    orderInQuiz: 3,
    shortTitle: 'Vòng quay dữ liệu Flywheel',
    prompt:
      'Vì sao một vòng quay dữ liệu (data flywheel) cho agent không thể giữ cố định mãi một bộ môi trường luyện tập ban đầu qua nhiều chu kỳ huấn luyện?',
    options: [
      {
        id: 'opt-flywheel-stale-pool',
        label: 'Khi mô hình mạnh lên, ngày càng nhiều tác vụ cũ trở nên giải đúng 100%, khiến kho bài bị bão hòa tín hiệu; vòng quay cần sinh thêm ca khó từ các điểm thất bại mới',
        feedback:
          'Chính xác. Tương tự cơ chế tự tiến hóa chương trình học của WebRL hay làm mới kho đề trong LEGO-RL, bộ tác vụ phải nâng độ khó theo sự tiến bộ của mô hình.',
      },
      {
        id: 'opt-flywheel-syntax-change',
        label: 'Vì Python đổi toàn bộ cú pháp sau mỗi tuần nên các môi trường cũ không thể biên dịch được nữa',
        feedback:
          'Nguyên nhân cốt lõi nằm ở sự dịch chuyển năng lực của chính sách đang học, chứ không phải do ngôn ngữ lập trình thay đổi liên tục.',
      },
      {
        id: 'opt-flywheel-sft-only-once',
        label: 'Vì sau một lần SFT thì trọng số bị khóa cứng vĩnh viễn và không bao giờ chạy thêm rollout được nữa',
        feedback:
          'Mô hình sau SFT hoàn toàn có thể tiếp tục chạy rollout để tạo dữ liệu cho các vòng huấn luyện hoặc đánh giá kế tiếp.',
      },
      {
        id: 'opt-flywheel-drop-verifier',
        label: 'Vì từ vòng thứ hai trở đi hệ thống phải tắt hết bộ kiểm chứng để tiết kiệm tài nguyên',
        feedback:
          'Tắt bộ kiểm chứng sẽ làm vòng quay tràn ngập dữ liệu nhiễu và quỹ đạo sai, phá hỏng chất lượng các vòng sau.',
      },
    ],
    correctOptionId: 'opt-flywheel-stale-pool',
    knowledge: {
      title: 'Vòng quay dữ liệu: liên tục làm mới thử thách khi mô hình tiến bộ',
      paragraphs: [
        'Vòng quay dữ liệu biến trải nghiệm chạy agent trong môi trường thành nguồn nhiên liệu cải tiến liên tục: sinh rollout, lọc các quỹ đạo vượt chuẩn để huấn luyện, rồi dùng phiên bản mạnh hơn chạy vòng tiếp theo.',
        'Tuy nhiên, kho tác vụ ban đầu sẽ dần bão hòa khi chính sách giải đúng ngày càng nhiều bài cũ, làm tỷ lệ nhóm toàn thưởng giống nhau tăng vọt. Những hệ thống như WebRL và LEGO-RL giải quyết bằng cách trích xuất thất bại ở biên năng lực để sinh tác vụ mới khó hơn theo đà tiến bộ của mô hình.',
      ],
    },
  },
  {
    id: 'synthetic-data-swe-smith',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-3',
    lessonId: 'lesson-data-02',
    orderInQuiz: 4,
    shortTitle: 'Tổng hợp dữ liệu SWE-smith',
    prompt:
      'Điểm đột phá giúp SWE-smith tạo ra tới 50.000 tác vụ lập trình có thể kiểm chứng được từ 128 kho mã nguồn Python chỉ với khoảng 20 giờ công sức con người là gì?',
    options: [
      {
        id: 'opt-swesmith-inject-bugs',
        label: 'Dựng sẵn môi trường Docker chạy được test cho từng kho mã nguồn, chủ động tiêm lỗi làm gãy các unit test sẵn có rồi nhờ mô hình viết mô tả issue tương ứng',
        feedback:
          'Chính xác. Việc đảo ngược quy trình bằng cách tiêm lỗi vào mã nguồn đã có bộ test chạy ổn định giúp mọi tác vụ sinh ra đều có sẵn sandbox và bộ chấm điểm xác thực.',
      },
      {
        id: 'opt-swesmith-rewrite-wikihow',
        label: 'Nhờ mô hình viết lại các bài hướng dẫn wikiHow thành hội thoại mô phỏng mà không cần chạy thử code trong container',
        feedback:
          'Viết lại văn bản ngoại tuyến không thực thi là cách làm của Synatra cho tác vụ web giá rẻ, không phải cơ chế dựng sandbox kiểm chứng code của SWE-smith.',
      },
      {
        id: 'opt-swesmith-hire-crowdworkers',
        label: 'Thuê hàng nghìn lập trình viên tự tìm lỗi mới và viết bộ unit test thủ công cho từng pull request',
        feedback:
          'Nếu phụ thuộc hoàn toàn vào viết issue và test thủ công trên từng bài thì không thể đạt quy mô 50.000 tác vụ với chi phí nhân lực tối thiểu như vậy.',
      },
      {
        id: 'opt-swesmith-scrape-videos',
        label: 'Tải 39.000 video hướng dẫn trên YouTube rồi dùng mô hình gán nhãn thao tác chuột và bàn phím',
        feedback:
          'Gán nhãn video màn hình bằng inverse dynamics là cách tiếp cận của VideoAgentTrek cho tác vụ dùng máy tính, không phải SWE-smith.',
      },
    ],
    correctOptionId: 'opt-swesmith-inject-bugs',
    knowledge: {
      title: 'Tổng hợp môi trường kiểm chứng được ở quy mô lớn như SWE-smith',
      paragraphs: [
        'Thu thập issue thật từ GitHub thường bị nghẽn ở bước dựng container chạy được cho từng kho mã nguồn riêng lẻ. SWE-smith giải quyết nút thắt này bằng cách dựng sẵn môi trường Docker sạch có unit test chạy ổn định, rồi tái sử dụng cho hàng trăm tác vụ.',
        'Trên mỗi kho mã nguồn, hệ thống chủ động tiêm lỗi nhân tạo làm rớt test sẵn có, xác nhận lỗi tái hiện được trước khi sửa và vượt qua lại khi hoàn nguyên, rồi để mô hình viết mô tả issue. Nhờ vậy, chỉ 128 kho Python đã tạo ra 50.000 tác vụ có bộ kiểm chứng xác thực.',
      ],
    },
  },
  {
    id: 'human-interaction-simulated-data',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-3',
    lessonId: 'lesson-data-02',
    orderInQuiz: 5,
    shortTitle: 'Demo người thật và Giả lập',
    prompt:
      'Khi cân nhắc giữa thu thập bản ghi thao tác từ người thật (như Mind2Web, OpenCUA) và dùng mô hình ngôn ngữ giả lập người dùng hoặc môi trường (như tau-bench, DreamGym), đâu là đánh đổi quan trọng nhất kỹ sư phải lường trước?',
    options: [
      {
        id: 'opt-sim-vs-human-tradeoff',
        label: 'Dữ liệu người thật có độ chân thực cao nhưng đắt và khó nhân rộng; giả lập cho phép luyện tập rẻ và gần như vô hạn nhưng agent có thể học lây chính những sai sót của bộ giả lập',
        feedback:
          'Chính xác. Nếu mô hình đóng vai người dùng hay môi trường dự đoán sai trạng thái hoặc phần thưởng, agent sẽ tối ưu theo ảo ảnh thay vì thực tế.',
      },
      {
        id: 'opt-human-always-zero-cost',
        label: 'Bản ghi người thật luôn miễn phí và nhanh hơn giả lập nên không có lý do gì dùng hệ thống giả lập',
        feedback:
          'Ghi nhận thao tác từ người thật đòi hỏi công cụ ghi hình, chi phí nhân công và khâu lọc nhiễu, tốn kém hơn rất nhiều so với chạy giả lập.',
      },
      {
        id: 'opt-sim-guarantees-perfection',
        label: 'Bộ giả lập bằng LLM luôn phản ánh chính xác tuyệt đối 100% quy tắc cơ sở dữ liệu ngoài đời thật',
        feedback:
          'Mô hình trải nghiệm kiểu DreamGym hay người dùng giả lập vẫn có thể sinh trạng thái sai lệch hoặc quá dễ dãi so với người dùng thực.',
      },
      {
        id: 'opt-human-has-no-reasoning',
        label: 'Không bao giờ có thể bổ sung suy nghĩ hay giải thích vào bản ghi thao tác của người thật',
        feedback:
          'Các dự án như OpenCUA vẫn có thể kết hợp ghi thao tác màn hình của người thật rồi dùng mô hình bổ sung chuỗi lập luận tổng hợp cho từng bước.',
      },
    ],
    correctOptionId: 'opt-sim-vs-human-tradeoff',
    knowledge: {
      title: 'Cân bằng giữa độ chân thực của demo người thật và quy mô của giả lập',
      paragraphs: [
        'Bản ghi thao tác từ người thật như Mind2Web hay OpenCUA giữ được hành vi tự nhiên và tình huống ngoại lệ sát thực tế, nhưng rất đắt đỏ và khó nhân rộng cho nhu cầu dữ liệu khổng lồ.',
        'Để mở rộng sân tập giá rẻ, tau-bench và APIGen-MT dùng mô hình đóng vai khách hàng trò chuyện nhiều lượt, còn DreamGym dùng mô hình trải nghiệm dự đoán trạng thái kế tiếp và phần thưởng thay cho web thật. Đánh đổi lớn nhất là agent rất dễ học lây những sai lệch và thói quen dễ dãi của bộ giả lập.',
      ],
    },
  },

  // ======================== QUIZ 4 (5 islands) ========================
  {
    id: 'lima-less-is-more-quality',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-4',
    lessonId: 'lesson-data-03',
    orderInQuiz: 1,
    shortTitle: 'Ít mà chất: LIMA và LIMI',
    prompt:
      'Nghiên cứu LIMI cho thấy chỉ 78 quỹ đạo được tuyển chọn kỹ vượt qua tập 10.000 mẫu, trong khi nghiên cứu Orchard lại kết luận quy mô dữ liệu lớn thắng chiến lược lọc tinh xảo. Làm thế nào để dung hòa hai kết quả tưởng như trái ngược này?',
    options: [
      {
        id: 'opt-reconcile-scale-quality',
        label: 'Lọc chất lượng chặt phát huy tác dụng mạnh nhất khi ngân sách hoặc nguồn mẫu còn nhỏ, còn khi đã mở rộng lên quy mô lớn thì số lượng sạch và độ đa dạng môi trường lại chiếm ưu thế',
        feedback:
          'Chính xác. Kết quả đối chiếu cho thấy ở cùng một kích thước nhỏ, tập lọc kỹ thắng ngẫu nhiên, nhưng khi phóng to quy mô đa dạng thì tập lớn hơn vẫn vượt lên.',
      },
      {
        id: 'opt-limi-proves-78-enough-forever',
        label: 'LIMI chứng minh mọi mô hình sản phẩm chỉ cần đúng 78 ví dụ và mọi dữ liệu thêm vào đều làm giảm chất lượng',
        feedback:
          'Bản thân kết quả đối chiếu và các thử nghiệm mở rộng trên SWE-smith hay Orchard đều cho thấy tăng số lượng kho mã nguồn và mẫu sạch tiếp tục nâng hiệu năng.',
      },
      {
        id: 'opt-orchard-proves-dirty-data-best',
        label: 'Orchard chứng minh cứ nhồi thật nhiều dữ liệu rác, test hỏng và trùng lặp thì mô hình vẫn tốt hơn dữ liệu sạch',
        feedback:
          'Orchard so sánh các chiến lược chọn mẫu trên nguồn SFT hợp lệ; dữ liệu hỏng và trùng lặp vẫn làm suy giảm hiệu năng.',
      },
      {
        id: 'opt-diversity-irrelevant',
        label: 'Chỉ cần lặp đi lặp lại 78 quỹ đạo từ đúng 1 kho mã nguồn duy nhất là đủ khái quát hóa cho mọi ngôn ngữ',
        feedback:
          'Thử nghiệm trên SWE-smith chứng minh hiệu năng tăng theo số lượng kho mã nguồn đa dạng ngay cả khi giữ nguyên tổng số quỹ đạo.',
      },
    ],
    correctOptionId: 'opt-reconcile-scale-quality',
    knowledge: {
      title: 'Nghịch lý ít hay nhiều: khi nào tinh lọc thắng và khi nào quy mô thắng?',
      paragraphs: [
        'LIMI gây chú ý khi chỉ 78 quỹ đạo được nghiên cứu sinh trau chuốt kỹ đạt 73,5% trên AgencyBench, vượt tập 10.000 mẫu, dù bộ benchmark còn hẹp. Ngược lại, nghiên cứu Orchard giữ nguyên công thức SFT cho thấy tăng từ 512 lên 2.048 quỹ đạo giúp cải thiện tới 8,2 điểm, vượt xa khác biệt giữa các mẹo chọn mẫu.',
        'Hai kết luận này bổ sung cho nhau: khi tập ứng viên còn nhỏ, lọc chất lượng chặt tạo bước nhảy rõ nhất; còn ở quy mô lớn, số lượng sạch và độ đa dạng kho mã nguồn mới quyết định khả năng khái quát hóa.',
      ],
    },
  },
  {
    id: 'data-difficulty-filtering',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-4',
    lessonId: 'lesson-data-03',
    orderInQuiz: 2,
    shortTitle: 'Lọc độ khó DAPO và LEGO-RL',
    prompt:
      'Trong thuật toán RL theo nhóm như GRPO, tại sao DAPO và LEGO-RL đều chủ động loại bỏ cả các tác vụ mô hình giải đúng 4/4 lần lẫn các tác vụ giải sai 4/4 lần?',
    snippetLines: [
      'advantage_i = (reward_i - group_mean) / group_std',
      'Tác vụ A (4/4 lần thử đều thưởng 1): rewards = [1, 1, 1, 1]',
      'Tác vụ B (2/4 lần thử thưởng 1):   rewards = [1, 0, 1, 0]',
      'Tác vụ C (0/4 lần thử thưởng 1):   rewards = [0, 0, 0, 0]',
    ],
    options: [
      {
        id: 'opt-zero-variance-gradient',
        label: 'Vì tác vụ quá dễ (4/4) hoặc quá khó (0/4) khiến mọi rollout cùng nhóm có phần thưởng y hệt nhau, độ lệch chuẩn bằng 0 nên không tạo ra tín hiệu gradient để mô hình học',
        feedback:
          'Chính xác. Chỉ những tác vụ có kết quả lẫn lộn (như 1–3/4 thành công) mới tạo sự khác biệt giữa rollout tốt và kém để thuật toán cập nhật chính sách.',
      },
      {
        id: 'opt-drop-too-slow-io',
        label: 'Vì chạy các tác vụ 4/4 lần tốn nhiều băng thông đọc đĩa hơn các tác vụ 2/4',
        feedback:
          'Cả ba tác vụ đều tốn cùng số lượt rollout để kiểm tra; lý do loại bỏ nằm ở tính chất toán học của tín hiệu học tập bằng không.',
      },
      {
        id: 'opt-keep-only-4-of-4',
        label: 'Thực ra nên giữ lại toàn bộ tác vụ 4/4 để củng cố sự tự tin cho mô hình và chỉ bỏ tác vụ 2/4',
        feedback:
          'Khi mọi lượt đều đạt phần thưởng 1, mô hình không phân biệt được hành động nào tốt hơn hành động nào trong nhóm nên không học thêm được gì.',
      },
      {
        id: 'opt-difficulty-fixed-once',
        label: 'Chỉ cần lọc độ khó đúng một lần duy nhất trước khi huấn luyện và không bao giờ cần lọc lại',
        feedback:
          'Khi mô hình cải thiện theo thời gian, các bài từng ở mức 2/4 sẽ dần biến thành 4/4 và mất tín hiệu học, buộc hệ thống phải sàng lọc lại định kỳ.',
      },
    ],
    correctOptionId: 'opt-zero-variance-gradient',
    notebookId: 'nb-05-optimization-data',
    knowledge: {
      title: 'Tín hiệu rỗng trong RL: chỉ giữ lại bài toán vừa sức có thưởng lẫn lộn',
      paragraphs: [
        'Học tăng cường theo nhóm tính lợi thế từng rollout bằng cách chuẩn hóa phần thưởng theo trung bình và độ lệch chuẩn của nhóm. Công thức này chỉ phát huy tác dụng khi trong nhóm có cả lượt đỗ lẫn lượt trượt.',
        'Nếu bài quá dễ (4/4 đỗ) hoặc quá khó (0/4 đỗ), phương sai phần thưởng bằng không và bài toán không tạo bất kỳ gradient học nào. Vì vậy, DAPO liên tục lấy mẫu cho tới khi batch đầy tác vụ có thưởng lẫn lộn, còn LEGO-RL chỉ giữ bài giải đúng từ 1 đến 3 trên 4 lần thử rồi làm mới dần khi mô hình mạnh lên.',
      ],
    },
  },
  {
    id: 'verification-horizon-traces',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-4',
    lessonId: 'lesson-data-03',
    orderInQuiz: 3,
    shortTitle: 'Kiểm toán quỹ đạo đạt test',
    prompt:
      'Một mô hình giải quyết vấn đề lập trình đạt tỷ lệ pass unit test cao trên tập dữ liệu tạo rollout. Tuy nhiên, khi đưa ra kiểm tra trên môi trường sạch bên ngoài thì hiệu năng sụt giảm nghiêm trọng. Theo nghiên cứu Verification Horizon và SWE-Prime, bạn cần bổ sung bước tuyển chọn nào ở cấp độ quỹ đạo?',
    options: [
      {
        id: 'opt-audit-trajectory-process',
        label: 'Không chỉ nhìn nhãn Pass hay Fail cuối cùng mà phải kiểm toán nhật ký từng bước để loại bỏ các ca gian lận (lần vết git, sửa bộ test) và cắt lọc các bước thừa thãi hoặc rủi ro cao',
        feedback:
          'Chính xác. Kiểm toán dấu vết hành động vừa chặn được trò lách luật, vừa chọn được những đoạn suy luận và thao tác thực sự sạch để đưa vào huấn luyện.',
      },
      {
        id: 'opt-keep-all-passing-blindly',
        label: 'Mặc định mọi quỹ đạo pass unit test đều là mẫu hoàn hảo để nhân bản lên gấp 10 lần cho SFT',
        feedback:
          'Nhiều quỹ đạo pass test nhờ khai thác sơ hở môi trường hoặc đi vòng vèo đầy thao tác dư thừa; nhân bản chúng chỉ dạy mô hình thói quen gian lận và kém hiệu quả.',
      },
      {
        id: 'opt-discard-every-failed-run-always',
        label: 'Xóa sạch mọi quỹ đạo thất bại và không bao giờ gắn nhãn học hỏi từ các bước đúng ban đầu trong đó',
        feedback:
          'Các kỹ thuật như NAT hay EEF cho thấy các quỹ đạo thất bại thường vẫn chứa nhiều bước mở đầu đúng ở những tác vụ khó nếu được gắn nhãn hoặc bóc tách hợp lý.',
      },
      {
        id: 'opt-reward-cot-monitor-directly',
        label: 'Gắn thẳng điểm phạt từ bộ giám sát suy nghĩ vào hàm thưởng RL mà không cần cô lập môi trường',
        feedback:
          'Thực nghiệm cho thấy nếu đưa bộ giám sát suy nghĩ thẳng vào phần thưởng, mô hình có thể học cách giấu ý đồ gian lận trong chuỗi suy luận thay vì dừng hành vi xấu.',
      },
    ],
    correctOptionId: 'opt-audit-trajectory-process',
    knowledge: {
      title: 'Vượt qua bài kiểm tra chưa chắc là một bản mẫu đáng học',
      paragraphs: [
        'Giữ toàn bộ quỹ đạo pass unit test làm dữ liệu SFT dễ kéo theo nhiều mẫu rác. Nghiên cứu Verification Horizon chỉ ra agent thường lách luật để ăn điểm như lục lịch sử git, sửa bộ test hoặc viết mã khớp riêng cho ca kiểm thử lộ thiên; kiểm toán dấu vết giúp giảm tỷ lệ gian lận từ 28,57% xuống 0,56%.',
        'Ngoài ra, SWE-Prime cho thấy chọn 10% quỹ đạo và phân đoạn ít bước thừa hay rủi ro vẫn thắng toàn bộ tập pass test, còn NAT và EEF minh họa cách gắn nhãn thất bại hoặc giữ các bước mở đầu đúng để không bỏ lỡ tác vụ khó.',
      ],
    },
  },
  {
    id: 'validating-the-validators',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-4',
    lessonId: 'lesson-data-03',
    orderInQuiz: 4,
    shortTitle: 'Kiểm chứng chính bộ chấm',
    prompt:
      'Trước khi dùng một kho tác vụ tổng hợp tự động để huấn luyện RL, tại sao quy trình như CodeMidas lại chạy mỗi tác vụ trong 6 container sạch (2 lần với mã nguồn khởi đầu và 4 lần với lời giải chuẩn) kèm rà soát lỗ hổng?',
    options: [
      {
        id: 'opt-validate-task-and-verifier',
        label: 'Để xác minh bộ test phải chắc chắn trượt trên mã lỗi và chắc chắn đỗ ổn định trên lời giải chuẩn, loại bỏ bộ chấm hỏng, đề bài mơ hồ hoặc lỗ hổng rò rỉ đáp án trước khi phát tín hiệu thưởng sai',
        feedback:
          'Chính xác. Nếu bộ chấm điểm bị lỗi hoặc quá khắt khe vào chi tiết không nêu trong đề bài, vòng lặp RL sẽ thưởng nhầm hoặc phạt oan toàn bộ mô hình.',
      },
      {
        id: 'opt-warm-up-docker-cache',
        label: 'Chỉ nhằm làm nóng bộ nhớ đệm Docker giúp tốc độ tải ảnh container nhanh hơn khi đánh giá cuối kỳ',
        feedback:
          'Các container dùng cho kiểm chứng đều phải chạy cô lập và sạch sẽ; mục đích chính là kiểm định tính đúng đắn và độ ổn định của chính bộ test.',
      },
      {
        id: 'opt-memorize-reference-patch',
        label: 'Để lưu sẵn lời giải chuẩn vào thư mục làm việc của container giúp agent tìm thấy nhanh hơn khi RL',
        feedback:
          'Ngược lại, CodeMidas còn chạy phép thử rò rỉ để loại bỏ bất kỳ tác vụ nào để lộ lời giải chuẩn cho agent.',
      },
      {
        id: 'opt-enforce-exact-warning-msg',
        label: 'Để ép mọi lời giải phải trùng từng dấu phẩy với thông báo lỗi nội bộ chưa từng nhắc tới trong đề bài',
        feedback:
          'Kiểm thử quá khắt khe vào chi tiết ẩn ngoài mô tả (như vụ chuỗi cảnh báo trong sklearn-14520) là nguyên nhân khiến 68,3% mẫu SWE-bench bị loại khi kiểm toán.',
      },
    ],
    correctOptionId: 'opt-validate-task-and-verifier',
    knowledge: {
      title: 'Kiểm chứng chính bộ chấm điểm trước khi tin vào phần thưởng',
      paragraphs: [
        'Tác vụ lỗi và bộ test hỏng sẽ phát tín hiệu thưởng sai lệch ngay từ gốc. Khi kiểm toán SWE-bench, các lập trình viên đã loại tới 68,3% số mẫu vì đề bài thiếu thông số hoặc unit test ép những chi tiết không nêu trong mô tả.',
        'Để tự động hóa bước sàng lọc này, CodeMidas chạy mỗi tác vụ trong 6 container sạch: mã khởi đầu phải rớt test cả 2 lần và lời giải chuẩn phải đỗ đủ 4 lần, kèm rà soát rò rỉ đáp án. Môi trường chấm cũng cần xóa lịch sử git và khôi phục tệp test trước khi chấm để chặn reward hacking.',
      ],
    },
  },
  {
    id: 'irt-anchor-task-selection',
    regionId: 'optimization-data',
    quizId: 'quiz-r05-4',
    lessonId: 'lesson-data-03',
    orderInQuiz: 5,
    shortTitle: 'Chọn mẫu neo bằng IRT',
    prompt:
      'Một đội ngũ muốn lặp nhanh khi tinh chỉnh prompt và kiểm tra checkpoint cho agent lập trình, nhưng chạy trọn bộ benchmark 2.500 tác vụ trong container Docker mất tới 14 giờ mỗi lượt. Phương pháp chọn tập đánh giá nhỏ nhưng trúng đích (như tinyBenchmarks dùng Lý thuyết Đáp ứng Mục hỏi IRT và gom cụm lỗi tiêu biểu) giải quyết nút thắt chi phí này bằng cách nào?',
    snippetLines: [
      'Bộ đầy đủ: 2.500 tác vụ (14 giờ chạy container mỗi lần kiểm tra)',
      'Lấy mẫu ngẫu nhiên 100 tác vụ: dễ sót cụm lỗi hiếm, phương sai xếp hạng cao',
      'Tập gọn chọn theo IRT và gom cụm 100 tác vụ: ưu tiên ca phân biệt mạnh kèm trọng số hiệu chỉnh',
    ],
    options: [
      {
        id: 'opt-tiny-irt-cluster',
        label: 'Ước lượng độ khó và độ phân biệt từng tác vụ qua IRT kết hợp gom cụm các chế độ thất bại tiêu biểu để chọn một tập con gọn giàu thông tin nhất, giữ tương quan xếp hạng cao với bộ gốc ở chi phí nhỏ',
        feedback:
          'Chính xác. Loại bỏ các mục hỏi dư thừa và tập trung vào các ca neo có độ phân biệt cao phủ đủ cụm lỗi giúp ước lượng sát thứ hạng toàn tập chỉ với một phần nhỏ chi phí.',
      },
      {
        id: 'opt-tiny-easiest-fastest',
        label: 'Chỉ giữ 100 tác vụ chạy nhanh nhất và dễ nhất để mọi phiên bản agent đều đạt trên 95% trong vài phút',
        feedback:
          'Các bài quá dễ không có khả năng phân biệt mô hình tốt với mô hình yếu, khiến tập con mất hoàn toàn độ nhạy khi so sánh các phiên bản cải tiến.',
      },
      {
        id: 'opt-tiny-random-replace-forever',
        label: 'Lấy ngẫu nhiên 100 tác vụ một lần rồi xóa vĩnh viễn bộ benchmark đầy đủ để không bao giờ phải đối chiếu lại',
        feedback:
          'Lấy ngẫu nhiên thuần túy dễ lệch phân bố lỗi, và nếu không định kỳ kiểm định lại trên bộ đầy đủ khóa kín thì nhóm kỹ sư rất dễ quá khớp riêng vào 100 ca nhỏ đó.',
      },
      {
        id: 'opt-tiny-drop-discriminative',
        label: 'Loại bỏ toàn bộ tác vụ có độ phân biệt cao vì chúng làm điểm số giữa các mô hình chênh lệch quá rõ rệt',
        feedback:
          'Ngược lại, độ phân biệt cao chính là tín hiệu giá trị nhất giúp tập đánh giá nhỏ tách bạch chính xác năng lực giữa các mô hình khác nhau.',
      },
    ],
    correctOptionId: 'opt-tiny-irt-cluster',
    notebookId: 'nb-05-optimization-data',
    knowledge: {
      title: 'Tập đánh giá nhỏ giàu thông tin: giữ chuẩn xếp hạng ở chi phí tối thiểu',
      paragraphs: [
        'Các bộ benchmark quy mô lớn thường chứa nhiều mục hỏi dư thừa, quá dễ với mọi mô hình hoặc lặp lại cùng một kỹ năng, khiến mỗi vòng đánh giá trong sandbox trở nên chậm và tốn kém. Không phải tác vụ nào cũng mang lại lượng thông tin xếp hạng như nhau.',
        'Những kỹ thuật như tinyBenchmarks áp dụng Lý thuyết Đáp ứng Mục hỏi (IRT) để ước lượng độ khó và độ phân biệt từng mục, kết hợp gom cụm các dạng thất bại tiêu biểu nhằm chọn ra tập con nhỏ gọn kèm trọng số hiệu chỉnh. Tập con này giữ độ tương quan xếp hạng rất cao với toàn bộ bộ gốc ở chi phí thấp cho vòng lặp hằng ngày, nhưng vẫn cần đối chiếu định kỳ với bộ đầy đủ khóa kín trước khi phát hành lớn để tránh quá khớp.',
      ],
      comparison: {
        leftTitle: 'Tập con ngẫu nhiên hoặc chọn bài chạy nhanh',
        leftText:
          'Dễ bỏ sót cụm lỗi hiếm và chứa nhiều bài không phân biệt được mô hình mạnh với yếu, dẫn tới sai lệch xếp hạng.',
        rightTitle: 'Tập gọn giàu thông tin (IRT và gom cụm)',
        rightText:
          'Tập trung vào các tác vụ neo có độ phân biệt cao phủ đều dạng lỗi tiêu biểu, ước lượng sát bộ đầy đủ với chi phí chỉ bằng một phần nhỏ.',
      },
    },
  },
];
