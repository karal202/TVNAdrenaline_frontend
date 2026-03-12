// src/pages/User/TermsPage.js - Điều khoản sử dụng
import { FileText, CheckCircle } from 'lucide-react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero */}
      <div className="bg-blue-600 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FileText className="w-20 h-20 text-white mx-auto mb-6" />
          <h1 className="text-5xl font-bold text-white mb-4">
            Điều khoản sử dụng
          </h1>
          <p className="text-xl text-blue-100">
            Cập nhật lần cuối: 24/12/2024
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 prose prose-lg max-w-none">
          
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Chấp nhận điều khoản</h2>
            <p className="text-gray-700 leading-relaxed">
              Bằng việc truy cập và sử dụng dịch vụ đặt lịch tiêm chủng của chúng tôi, bạn đồng ý tuân thủ 
              và bị ràng buộc bởi các điều khoản và điều kiện sau đây. Nếu bạn không đồng ý với bất kỳ 
              phần nào của các điều khoản này, vui lòng không sử dụng dịch vụ của chúng tôi.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Tài khoản người dùng</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700">
                  Bạn phải cung cấp thông tin chính xác, đầy đủ và cập nhật khi đăng ký tài khoản.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700">
                  Bạn có trách nhiệm bảo mật thông tin tài khoản và mật khẩu của mình.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700">
                  Bạn phải thông báo ngay cho chúng tôi nếu phát hiện bất kỳ việc sử dụng trái phép nào.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700">
                  Mỗi người chỉ được tạo một tài khoản. Việc tạo nhiều tài khoản có thể dẫn đến việc khóa tài khoản.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Đặt lịch và thanh toán</h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              <strong>3.1. Đặt lịch:</strong> Bạn có thể đặt lịch tiêm chủng thông qua nền tảng của chúng tôi. 
              Lịch hẹn chỉ được xác nhận sau khi thanh toán thành công.
            </p>
            <p className="text-gray-700 leading-relaxed mb-3">
              <strong>3.2. Thanh toán:</strong> Mọi khoản thanh toán phải được thực hiện đầy đủ và đúng hạn. 
              Chúng tôi chấp nhận các hình thức thanh toán qua cổng thanh toán an toàn.
            </p>
            <p className="text-gray-700 leading-relaxed mb-3">
              <strong>3.3. Hủy lịch:</strong> Bạn có thể hủy lịch hẹn trước thời gian tiêm ít nhất 24 giờ. 
              Phí hoàn trả sẽ được áp dụng theo chính sách hoàn tiền của chúng tôi.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Chính sách hoàn tiền</h2>
            <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
              <ul className="space-y-2 text-gray-700">
                <li>• <strong>Hủy trước 24 giờ:</strong> Hoàn 100% phí dịch vụ</li>
                <li>• <strong>Hủy trong vòng 24 giờ:</strong> Hoàn 70% phí dịch vụ</li>
                <li>• <strong>Không đến mà không báo:</strong> Không hoàn tiền</li>
                <li>• Thời gian hoàn tiền: 5-7 ngày làm việc</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Quyền và trách nhiệm</h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              <strong>5.1. Quyền của người dùng:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
              <li>Được cung cấp thông tin đầy đủ, chính xác về dịch vụ</li>
              <li>Được bảo mật thông tin cá nhân theo chính sách bảo mật</li>
              <li>Được hỗ trợ kỹ thuật và giải đáp thắc mắc</li>
              <li>Được quyền khiếu nại nếu dịch vụ không đạt yêu cầu</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-3">
              <strong>5.2. Trách nhiệm của người dùng:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>Cung cấp thông tin chính xác khi đăng ký và đặt lịch</li>
              <li>Tuân thủ quy định về thời gian và địa điểm tiêm chủng</li>
              <li>Thanh toán đầy đủ và đúng hạn</li>
              <li>Không sử dụng dịch vụ cho mục đích bất hợp pháp</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Sở hữu trí tuệ</h2>
            <p className="text-gray-700 leading-relaxed">
              Tất cả nội dung, thiết kế, logo, nhãn hiệu, và các tài sản trí tuệ khác trên nền tảng 
              của chúng tôi đều thuộc quyền sở hữu của chúng tôi hoặc các bên cấp phép. 
              Bạn không được sao chép, phân phối, hoặc sử dụng cho mục đích thương mại mà không có 
              sự cho phép bằng văn bản.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Giới hạn trách nhiệm</h2>
            <p className="text-gray-700 leading-relaxed">
              Chúng tôi cung cấp nền tảng kết nối giữa người dùng và các trung tâm tiêm chủng. 
              Chúng tôi không chịu trách nhiệm về chất lượng dịch vụ y tế, tác dụng phụ của vắc-xin, 
              hoặc bất kỳ vấn đề sức khỏe nào phát sinh từ quá trình tiêm chủng. 
              Mọi vấn đề y tế vui lòng liên hệ trực tiếp với trung tâm tiêm chủng.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Thay đổi điều khoản</h2>
            <p className="text-gray-700 leading-relaxed">
              Chúng tôi có quyền thay đổi, cập nhật các điều khoản này bất cứ lúc nào. 
              Các thay đổi sẽ có hiệu lực ngay khi được đăng tải trên trang web. 
              Việc bạn tiếp tục sử dụng dịch vụ sau khi có thay đổi đồng nghĩa với việc 
              bạn chấp nhận các điều khoản mới.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Liên hệ</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Nếu bạn có bất kỳ câu hỏi nào về các điều khoản này, vui lòng liên hệ với chúng tôi qua:
            </p>
            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-gray-700 mb-2">📧 Email: support@tvnadrenaline.com</p>
              <p className="text-gray-700 mb-2">📞 Hotline: 1900-xxxx</p>
              <p className="text-gray-700">📍 Địa chỉ: 123 Đường ABC, Quận XYZ, TP.HCM</p>
            </div>
          </section>

        </div>
      </div>

      <Footer />
    </div>
  );
}