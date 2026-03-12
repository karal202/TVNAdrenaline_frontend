// src/pages/User/FAQPage.js - Trang câu hỏi thường gặp
import { useState } from 'react';
import { ChevronDown, ChevronUp, Search, HelpCircle } from 'lucide-react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';

const faqs = [
  {
    category: 'Đặt lịch tiêm',
    questions: [
      {
        q: 'Làm thế nào để đặt lịch tiêm chủng?',
        a: 'Bạn có thể đặt lịch tiêm chủng bằng cách: 1) Đăng nhập vào tài khoản, 2) Chọn "Đặt lịch tiêm", 3) Chọn trung tâm, vắc-xin, ngày giờ phù hợp, 4) Xác nhận và thanh toán. Sau khi thanh toán thành công, bạn sẽ nhận được mã QR để check-in tại trung tâm.'
      },
      {
        q: 'Tôi có thể đặt lịch cho nhiều người cùng lúc không?',
        a: 'Hiện tại, mỗi lần đặt lịch bạn chỉ có thể đặt cho một người. Nếu cần đặt cho nhiều người, vui lòng thực hiện từng lần đặt riêng biệt.'
      },
      {
        q: 'Tôi có thể hủy hoặc thay đổi lịch đã đặt không?',
        a: 'Có, bạn có thể hủy lịch hẹn trước thời gian tiêm ít nhất 24 giờ. Vào mục "Lịch tiêm của tôi", chọn lịch hẹn cần hủy và nhấn "Hủy lịch". Lưu ý: Phí đã thanh toán sẽ được hoàn lại theo chính sách của trung tâm.'
      },
      {
        q: 'Khi nào tôi cần đặt lịch trước?',
        a: 'Để đảm bảo có chỗ, chúng tôi khuyến nghị đặt lịch trước ít nhất 3-7 ngày. Trong mùa cao điểm, bạn nên đặt trước 2 tuần.'
      }
    ]
  },
  {
    category: 'Thanh toán',
    questions: [
      {
        q: 'Các hình thức thanh toán nào được chấp nhận?',
        a: 'Chúng tôi chấp nhận thanh toán qua: Thẻ ATM/Visa/Mastercard, Ví điện tử (MoMo, ZaloPay, VNPay), Chuyển khoản ngân hàng. Tất cả giao dịch đều được bảo mật an toàn.'
      },
      {
        q: 'Khi nào tôi phải thanh toán?',
        a: 'Thanh toán được thực hiện ngay sau khi bạn xác nhận đặt lịch. Lịch hẹn chỉ được giữ chỗ sau khi thanh toán thành công.'
      },
      {
        q: 'Tôi có được hoàn tiền nếu hủy lịch không?',
        a: 'Nếu hủy lịch trước 24 giờ so với thời gian hẹn, bạn sẽ được hoàn 100% số tiền. Hủy trong vòng 24 giờ sẽ bị trừ phí 30%. Không hoàn tiền nếu không đến mà không báo trước.'
      }
    ]
  },
  {
    category: 'Vắc-xin',
    questions: [
      {
        q: 'Làm sao để biết vắc-xin nào phù hợp với con tôi?',
        a: 'Tại trang "Vắc-xin", bạn có thể tìm hiểu thông tin chi tiết về từng loại vắc-xin, độ tuổi khuyến nghị, và lịch tiêm. Hoặc tham khảo ý kiến bác sĩ tại trung tâm trước khi tiêm.'
      },
      {
        q: 'Vắc-xin có an toàn không?',
        a: 'Tất cả vắc-xin tại các trung tâm đối tác đều được Bộ Y tế cấp phép, có nguồn gốc xuất xứ rõ ràng, được bảo quản đúng quy cách và kiểm định chất lượng nghiêm ngặt.'
      },
      {
        q: 'Có bắt buộc phải tiêm đầy đủ các mũi không?',
        a: 'Một số vắc-xin cần tiêm nhiều mũi để đạt hiệu quả tối ưu. Hệ thống sẽ tự động nhắc lịch tiêm mũi tiếp theo. Tuy nhiên, bạn có quyền quyết định tiêm hay không.'
      }
    ]
  },
  {
    category: 'Tài khoản',
    questions: [
      {
        q: 'Làm thế nào để đăng ký tài khoản?',
        a: 'Nhấn vào "Đăng ký" ở góc trên bên phải, điền đầy đủ thông tin (email, mật khẩu, họ tên, số điện thoại), xác nhận email và hoàn tất đăng ký.'
      },
      {
        q: 'Tôi quên mật khẩu, phải làm sao?',
        a: 'Tại trang đăng nhập, chọn "Quên mật khẩu", nhập email đã đăng ký. Bạn sẽ nhận được link đặt lại mật khẩu qua email.'
      },
      {
        q: 'Tôi có thể thay đổi thông tin cá nhân không?',
        a: 'Có, vào mục "Tài khoản" > "Thông tin cá nhân", bạn có thể chỉnh sửa họ tên, số điện thoại. Email không thể thay đổi sau khi đăng ký.'
      }
    ]
  },
  {
    category: 'Check-in & QR Code',
    questions: [
      {
        q: 'Mã QR là gì và dùng để làm gì?',
        a: 'Sau khi đặt lịch và thanh toán thành công, bạn sẽ nhận được mã QR. Khi đến trung tâm, xuất trình mã này để check-in nhanh chóng mà không cần điền giấy tờ.'
      },
      {
        q: 'Tôi mất mã QR thì phải làm sao?',
        a: 'Vào mục "Lịch tiêm của tôi", chọn lịch hẹn tương ứng và chọn "Xem QR" để hiển thị lại mã. Bạn có thể tải về hoặc chụp màn hình để lưu trữ.'
      },
      {
        q: 'Tôi cần đến trước giờ hẹn bao lâu?',
        a: 'Nên đến trước 15-20 phút để hoàn tất thủ tục check-in, khám sàng lọc trước khi tiêm.'
      }
    ]
  }
];

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openQuestions, setOpenQuestions] = useState([]);

  const toggleQuestion = (categoryIndex, questionIndex) => {
    const key = `${categoryIndex}-${questionIndex}`;
    if (openQuestions.includes(key)) {
      setOpenQuestions(openQuestions.filter(k => k !== key));
    } else {
      setOpenQuestions([...openQuestions, key]);
    }
  };

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      faq =>
        faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.a.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero */}
      <div className="bg-blue-600 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <HelpCircle className="w-20 h-20 text-white mx-auto mb-6" />
          <h1 className="text-5xl font-bold text-white mb-4">
            Câu hỏi thường gặp
          </h1>
          <p className="text-xl text-blue-100">
            Tìm câu trả lời cho các thắc mắc của bạn
          </p>

          {/* Search */}
          <div className="mt-8 max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm câu hỏi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-4 py-4 rounded-2xl text-lg outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Không tìm thấy câu hỏi nào phù hợp với "{searchQuery}"
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredFaqs.map((category, catIndex) => (
              <div key={catIndex}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {category.category}
                </h2>
                <div className="space-y-3">
                  {category.questions.map((faq, qIndex) => {
                    const key = `${catIndex}-${qIndex}`;
                    const isOpen = openQuestions.includes(key);

                    return (
                      <div
                        key={qIndex}
                        className="bg-white rounded-2xl shadow-md overflow-hidden"
                      >
                        <button
                          onClick={() => toggleQuestion(catIndex, qIndex)}
                          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition"
                        >
                          <span className="font-semibold text-gray-900 pr-4">
                            {faq.q}
                          </span>
                          {isOpen ? (
                            <ChevronUp className="w-5 h-5 text-blue-600 flex-shrink-0" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-4 text-gray-600 leading-relaxed">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Contact CTA */}
        <div className="mt-12 p-8 bg-blue-50 rounded-2xl border-2 border-blue-200 text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Không tìm thấy câu trả lời?
          </h3>
          <p className="text-gray-600 mb-4">
            Liên hệ với chúng tôi để được hỗ trợ trực tiếp
          </p>
          <a
            href="/contact"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition font-semibold"
          >
            Liên hệ hỗ trợ
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
}