import type { NotebookMeta } from '../../shared/types.js';

export const SEED_NOTEBOOKS: NotebookMeta[] = [
  {
    id: 'nb-01-foundations',
    regionId: 'foundations',
    title: 'Giải mã Token, Workflow vs. Agent và Structured Output',
    summary:
      'Thử nghiệm temperature và top-p trên hàm softmax, đối chiếu workflow tuyến tính với bộ định tuyến agent, và viết vòng lặp kiểm tra JSON schema.',
    filename: '01_foundations_and_context.ipynb',
    orderIndex: 1,
  },
  {
    id: 'nb-02-rag-tools',
    regionId: 'rag-tools',
    title: 'Xây BM25 từ đầu, Hybrid Search RRF và Tool Registry',
    summary:
      'Tự cài đặt bộ truy xuất BM25, kết hợp điểm từ khóa và ngữ nghĩa bằng Reciprocal Rank Fusion, và kiểm tra hợp lệ tham số khi gọi công cụ.',
    filename: '02_bm25_rag_and_tools.ipynb',
    orderIndex: 2,
  },
  {
    id: 'nb-03-frameworks',
    regionId: 'frameworks-patterns',
    title: 'Tự dựng Agent Harness, Vòng lặp ReAct và Compaction',
    summary:
      'Viết một harness tối giản bằng Python thuần gồm bộ phân tích lời gọi hàm, chốt chặn vòng lặp vô hạn, cắt gọn đầu ra terminal và nén ngữ cảnh.',
    filename: '03_harness_and_frameworks.ipynb',
    orderIndex: 3,
  },
  {
    id: 'nb-04-memory-multiagent',
    regionId: 'memory-multiagent',
    title: 'Bộ nhớ phân tầng kiểu MemGPT và Chi phí Đa tác nhân',
    summary:
      'Xây dựng kho nhớ hai tầng (ngữ cảnh làm việc và lưu trữ dài hạn có cập nhật mâu thuẫn) cùng mô phỏng chi phí token giữa một agent và nhiều agent.',
    filename: '04_memory_and_multiagent.ipynb',
    orderIndex: 4,
  },
  {
    id: 'nb-05-optimization-data',
    regionId: 'optimization-data',
    title: 'Tiến hóa Prompt phản tỉnh kiểu GEPA và Lọc Dữ liệu',
    summary:
      'Mô phỏng vòng lặp sửa prompt dựa trên phân tích lỗi cụ thể thay vì chỉ nhìn điểm số, kết hợp lọc bỏ mẫu dữ liệu quá dễ hoặc hỏng.',
    filename: '05_optimization_and_data.ipynb',
    orderIndex: 5,
  },
  {
    id: 'nb-evals-pass-k',
    regionId: 'evals-benchmarks',
    title: 'Mô phỏng pass@k, pass^k và Thiên kiến LLM-as-a-Judge',
    summary:
      'Mô phỏng Monte Carlo phân biệt năng lực tối đa với độ ổn định lặp lại của agent, kèm ví dụ minh họa thiên kiến vị trí khi chấm theo cặp.',
    filename: '06_evals_pass_k_demo.ipynb',
    orderIndex: 6,
  },
  {
    id: 'nb-07-safety-frontier',
    regionId: 'safety-frontier',
    title: 'Phòng thủ Indirect Prompt Injection bằng Sandbox và Quyền hạn',
    summary:
      'Tái hiện tình huống dữ liệu ngoài cướp quyền điều khiển agent và xây lớp bảo vệ xác định bằng sandbox đường dẫn cùng cổng xác nhận hành động.',
    filename: '07_safety_and_coding_agents.ipynb',
    orderIndex: 7,
  },
];
