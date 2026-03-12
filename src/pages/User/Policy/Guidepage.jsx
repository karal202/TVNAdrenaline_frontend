// src/pages/User/Policy/GuidePage.js - Hướng dẫn sử dụng
import { BookOpen, User, Calendar, CreditCard, QrCode, Bell, CheckCircle } from 'lucide-react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';

const guides = [
  {
    icon: User,
    title: 'Đăng ký tài khoản',
    steps: [
      'Nhấn nút "Đăng ký" ở góc trên bên phải',
      'Điền đầy đủ thông tin: Email, Mật khẩu, Họ tên, Số điện thoại',
      'Xác nhận email qua link được gửi đến hộp thư',
      'Đăng nhập và bắt đầu sử dụng'
    ]
  },
  {
    icon: Calendar,
    title: 'Đặt lịch tiêm chủng',
    steps: [
      'Đăng nhập vào tài khoản của bạn',
      'Chọn "Đặt lịch tiêm" từ menu',
      'Chọn trung tâm tiêm chủng gần bạn',
      'Chọn loại vắc-xin cần tiêm',
      'Chọn ngày và giờ phù hợp',
      'Nhập thông tin người tiêm (tên, ngày sinh, giới tính)',
      'Xác nhận và chuyển sang bước thanh toán'
    ]
  },
  {
    icon: CreditCard,
    title: 'Thanh toán',
    steps: [
      'Chọn phương thức thanh toán: Thẻ ATM, Ví điện tử, hoặc Chuyển khoản',
      'Điền thông tin thanh toán',
      'Xác nhận và hoàn tất thanh toán',
      'Nhận xác nhận qua email và SMS'
    ]
  },
  {
    icon: QrCode,
    title: 'Sử dụng mã QR Check-in',
    steps: [
      'Sau khi đặt lịch thành công, vào "Lịch tiêm của tôi"',
      'Chọn lịch hẹn và nhấn "Xem QR"',
      'Tải xuống hoặc chụp màn hình mã QR',
      'Khi đến trung tâm, xuất trình mã QR để check-in nhanh',
      'Nhân viên sẽ quét mã và xác nhận thông tin'
    ]
  },
  {
    icon: Bell,
    title: 'Nhận thông báo',
    steps: [
      'Vào "Cài đặt" > "Thông báo"',
      'Bật các loại thông báo bạn muốn nhận',
      'Hệ thống sẽ nhắc bạn trước giờ tiêm 1 ngày và 2 giờ',
      'Nhận thông báo về lịch tiêm mũi tiếp theo (nếu có)'
    ]
  },
  {
    icon: CheckCircle,
    title: 'Sau khi tiêm',
    steps: [
      'Theo dõi phản ứng sau tiêm trong 24-48 giờ',
      'Xem lịch sử tiêm chủng tại "Lịch tiêm của tôi"',
      'Nhận nhắc lịch tiêm mũi tiếp theo (nếu cần)',
      'Đánh giá dịch vụ để giúp chúng tôi cải thiện'
    ]
  }
];

export default function GuidePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero */}
      <div className="bg-blue-600 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <BookOpen className="w-20 h-20 text-white mx-auto mb-6" />
          <h1 className="text-5xl font-bold text-white mb-4">
            Hướng dẫn sử dụng
          </h1>
          <p className="text-xl text-blue-100">
            Hướng dẫn chi tiết từng bước để sử dụng dịch vụ
          </p>
        </div>
      </div>

      {/* Guide Content */}
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid gap-8">
          {guides.map((guide, index) => {
            const Icon = guide.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <div className="bg-blue-50 px-6 py-4 flex items-center gap-4 border-b-2 border-blue-200">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-blue-600">
                      Bước {index + 1}
                    </span>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {guide.title}
                    </h2>
                  </div>
                </div>
                <div className="p-6">
                  <ol className="space-y-3">
                    {guide.steps.map((step, stepIndex) => (
                      <li key={stepIndex} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                          {stepIndex + 1}
                        </span>
                        <span className="text-gray-700 leading-relaxed pt-1">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            );
          })}
        </div>

        {/* Video Tutorial Section */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Video hướng dẫn
          </h2>
          <div className="aspect-video bg-gray-200 rounded-xl flex items-center justify-center">
            <p className="text-gray-500">Video hướng dẫn sẽ được cập nhật sớm</p>
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-8 p-8 bg-blue-50 rounded-2xl border-2 border-blue-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            💡 Mẹo hữu ích
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>Đặt lịch trước ít nhất 3-7 ngày để đảm bảo có chỗ</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>Lưu mã QR vào điện thoại để dễ dàng check-in</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>Đến trước 15-20 phút để hoàn tất thủ tục</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>Bật thông báo để không bỏ lỡ lịch hẹn</span>
            </li>
          </ul>
        </div>

        {/* Contact CTA */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">
            Cần hỗ trợ thêm?
          </p>
          <a
            href="/contact"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition font-semibold"
          >
            Liên hệ chúng tôi
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
}