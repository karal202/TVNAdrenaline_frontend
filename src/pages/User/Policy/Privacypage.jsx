// src/pages/User/PrivacyPage.js - Chính sách bảo mật
import { Shield, Lock, Eye, Database, UserCheck } from 'lucide-react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero */}
      <div className="bg-blue-600 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Shield className="w-20 h-20 text-white mx-auto mb-6" />
          <h1 className="text-5xl font-bold text-white mb-4">
            Chính sách bảo mật
          </h1>
          <p className="text-xl text-blue-100">
            Cam kết bảo vệ thông tin cá nhân của bạn
          </p>
          <p className="text-sm text-blue-200 mt-4">
            Cập nhật lần cuối: 24/12/2024
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        
        {/* Introduction */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Giới thiệu</h2>
          <p className="text-gray-700 leading-relaxed">
            Chúng tôi cam kết bảo vệ quyền riêng tư và thông tin cá nhân của bạn. 
            Chính sách bảo mật này giải thích cách chúng tôi thu thập, sử dụng, lưu trữ 
            và bảo vệ thông tin của bạn khi sử dụng dịch vụ đặt lịch tiêm chủng.
          </p>
        </div>

        {/* Information Collection */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Database className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              1. Thông tin chúng tôi thu thập
            </h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">
                1.1. Thông tin cá nhân
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Họ và tên</li>
                <li>Email</li>
                <li>Số điện thoại</li>
                <li>Ngày sinh</li>
                <li>Giới tính</li>
                <li>Địa chỉ</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">
                1.2. Thông tin sức khỏe
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Lịch sử tiêm chủng</li>
                <li>Thông tin về người được tiêm (trẻ em, người thân)</li>
                <li>Tiền sử bệnh lý (nếu có)</li>
                <li>Phản ứng sau tiêm (nếu có)</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">
                1.3. Thông tin thanh toán
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Thông tin thẻ thanh toán (được mã hóa)</li>
                <li>Lịch sử giao dịch</li>
                <li>Hóa đơn</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">
                1.4. Thông tin kỹ thuật
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Địa chỉ IP</li>
                <li>Loại trình duyệt</li>
                <li>Thiết bị sử dụng</li>
                <li>Cookie và công nghệ tương tự</li>
              </ul>
            </div>
          </div>
        </div>

        {/* How We Use Information */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Eye className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              2. Cách chúng tôi sử dụng thông tin
            </h2>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1 text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">Cung cấp dịch vụ</p>
                <p className="text-gray-700 text-sm">
                  Xử lý đặt lịch, xác nhận lịch hẹn, gửi thông báo nhắc nhở
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1 text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">Thanh toán</p>
                <p className="text-gray-700 text-sm">
                  Xử lý giao dịch thanh toán an toàn, xuất hóa đơn
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1 text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">Cải thiện dịch vụ</p>
                <p className="text-gray-700 text-sm">
                  Phân tích dữ liệu để nâng cao chất lượng dịch vụ
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1 text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">Liên lạc</p>
                <p className="text-gray-700 text-sm">
                  Gửi thông tin cập nhật, khuyến mãi, chăm sóc khách hàng
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1 text-sm font-bold">
                5
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">Tuân thủ pháp luật</p>
                <p className="text-gray-700 text-sm">
                  Đáp ứng yêu cầu pháp lý và bảo vệ quyền lợi của chúng tôi
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Data Security */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Lock className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              3. Bảo mật thông tin
            </h2>
          </div>
          
          <p className="text-gray-700 leading-relaxed mb-4">
            Chúng tôi áp dụng các biện pháp bảo mật tiên tiến để bảo vệ thông tin của bạn:
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-xl">
              <h4 className="font-bold text-gray-900 mb-2">🔐 Mã hóa dữ liệu</h4>
              <p className="text-sm text-gray-700">
                Sử dụng SSL/TLS để mã hóa dữ liệu truyền tải
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-xl">
              <h4 className="font-bold text-gray-900 mb-2">🛡️ Tường lửa</h4>
              <p className="text-sm text-gray-700">
                Hệ thống tường lửa bảo vệ máy chủ và cơ sở dữ liệu
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-xl">
              <h4 className="font-bold text-gray-900 mb-2">👁️ Giám sát 24/7</h4>
              <p className="text-sm text-gray-700">
                Theo dõi và phát hiện các hoạt động bất thường
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-xl">
              <h4 className="font-bold text-gray-900 mb-2">🔑 Xác thực 2 lớp</h4>
              <p className="text-sm text-gray-700">
                Tùy chọn bảo mật nâng cao cho tài khoản
              </p>
            </div>
          </div>
        </div>

        {/* Data Sharing */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              4. Chia sẻ thông tin
            </h2>
          </div>
          
          <p className="text-gray-700 leading-relaxed mb-4">
            Chúng tôi chỉ chia sẻ thông tin của bạn trong các trường hợp sau:
          </p>

          <div className="space-y-3">
            <div className="p-4 border-l-4 border-blue-600 bg-blue-50">
              <p className="font-semibold text-gray-900 mb-1">Với trung tâm tiêm chủng</p>
              <p className="text-sm text-gray-700">
                Để xác nhận lịch hẹn và cung cấp dịch vụ tiêm chủng
              </p>
            </div>

            <div className="p-4 border-l-4 border-blue-600 bg-blue-50">
              <p className="font-semibold text-gray-900 mb-1">Với đối tác thanh toán</p>
              <p className="text-sm text-gray-700">
                Để xử lý giao dịch thanh toán (thông tin được mã hóa)
              </p>
            </div>

            <div className="p-4 border-l-4 border-blue-600 bg-blue-50">
              <p className="font-semibold text-gray-900 mb-1">Theo yêu cầu pháp luật</p>
              <p className="text-sm text-gray-700">
                Khi có yêu cầu từ cơ quan có thẩm quyền
              </p>
            </div>
          </div>

          <div className="mt-4 p-4 bg-red-50 border-2 border-red-200 rounded-xl">
            <p className="text-sm text-red-800">
              <strong>⚠️ Lưu ý:</strong> Chúng tôi KHÔNG bán hoặc cho thuê thông tin cá nhân của bạn cho bất kỳ bên thứ ba nào.
            </p>
          </div>
        </div>

        {/* Your Rights */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            5. Quyền của bạn
          </h2>
          
          <p className="text-gray-700 leading-relaxed mb-4">
            Bạn có các quyền sau đối với thông tin cá nhân của mình:
          </p>

          <div className="space-y-2">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <p className="text-gray-700"><strong>Quyền truy cập:</strong> Xem thông tin cá nhân đang được lưu trữ</p>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <p className="text-gray-700"><strong>Quyền chỉnh sửa:</strong> Cập nhật thông tin không chính xác</p>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <p className="text-gray-700"><strong>Quyền xóa:</strong> Yêu cầu xóa thông tin cá nhân</p>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <p className="text-gray-700"><strong>Quyền từ chối:</strong> Không đồng ý với việc xử lý dữ liệu</p>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <p className="text-gray-700"><strong>Quyền khiếu nại:</strong> Khiếu nại với cơ quan có thẩm quyền</p>
            </div>
          </div>
        </div>

        {/* Cookies */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            6. Cookie và công nghệ theo dõi
          </h2>
          
          <p className="text-gray-700 leading-relaxed mb-4">
            Chúng tôi sử dụng cookie và công nghệ tương tự để:
          </p>

          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>Ghi nhớ thông tin đăng nhập của bạn</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>Cải thiện trải nghiệm người dùng</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>Phân tích lưu lượng truy cập</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>Hiển thị nội dung phù hợp</span>
            </li>
          </ul>

          <p className="text-sm text-gray-600 mt-4">
            Bạn có thể quản lý cookie thông qua cài đặt trình duyệt của mình.
          </p>
        </div>

        {/* Policy Updates */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            7. Thay đổi chính sách
          </h2>
          
          <p className="text-gray-700 leading-relaxed">
            Chúng tôi có thể cập nhật chính sách bảo mật này theo thời gian. 
            Mọi thay đổi sẽ được thông báo trên trang web và có hiệu lực ngay khi đăng tải. 
            Chúng tôi khuyến khích bạn thường xuyên xem lại chính sách để cập nhật thông tin mới nhất.
          </p>
        </div>

        {/* Contact */}
        <div className="bg-blue-600 rounded-2xl shadow-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">
            Liên hệ với chúng tôi
          </h2>
          
          <p className="mb-4 text-blue-100">
            Nếu bạn có bất kỳ câu hỏi nào về chính sách bảo mật này hoặc muốn thực hiện quyền của mình, 
            vui lòng liên hệ:
          </p>

          <div className="space-y-2 text-blue-50">
            <p>📧 Email: privacy@tvnadrenaline.com</p>
            <p>📞 Hotline: 1900-xxxx</p>
            <p>📍 Địa chỉ: 123 Đường ABC, Quận XYZ, TP.HCM</p>
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
}