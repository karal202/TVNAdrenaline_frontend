import { useState } from 'react';
import { authAPI } from '../utils/api';

export default function ForgotPasswordModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1); // 1: Email, 2: Verify OTP, 3: New Password
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [maskedEmail, setMaskedEmail] = useState('');

  if (!isOpen) return null;

  // Reset form khi đóng
  const handleClose = () => {
    setStep(1);
    setEmail('');
    setOtp('');
    setNewPassword('');
    setConfirmPassword('');
    setError('');
    setSuccess('');
    setMaskedEmail('');
    onClose();
  };

  // ==================== BƯỚC 1: GỬI OTP ====================
  const handleSendOTP = async () => {
    setError('');
    setSuccess('');

    if (!email) {
      return setError('Vui lòng nhập email');
    }

    if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
      return setError('Email không hợp lệ');
    }

    setLoading(true);
    try {
      const res = await authAPI.forgotPassword(email);
      setSuccess(res.data.message);
      setMaskedEmail(res.data.email || email);
      
      // Chuyển sang bước 2 sau 2 giây
      setTimeout(() => {
        setStep(2);
        setSuccess('');
      }, 2000);
    } catch (err) {
      setError(err.message || 'Gửi OTP thất bại');
    } finally {
      setLoading(false);
    }
  };

  // ==================== BƯỚC 2: XÁC THỰC OTP ====================
  const handleVerifyOTP = async () => {
    setError('');
    setSuccess('');

    if (!otp) {
      return setError('Vui lòng nhập mã OTP');
    }

    if (otp.length !== 6) {
      return setError('Mã OTP phải có 6 số');
    }

    setLoading(true);
    try {
      // Gọi API verify OTP
      const res = await authAPI.verifyOTP(email, otp);
      
      setSuccess('✅ Mã OTP hợp lệ! Vui lòng nhập mật khẩu mới.');
      
      // Chuyển sang bước 3 sau 1.5 giây
      setTimeout(() => {
        setStep(3);
        setSuccess('');
      }, 1500);
    } catch (err) {
      setError(err.message || 'Mã OTP không hợp lệ hoặc đã hết hạn');
    } finally {
      setLoading(false);
    }
  };

  // ==================== BƯỚC 3: ĐẶT MẬT KHẨU MỚI ====================
  const handleResetPassword = async () => {
    setError('');
    setSuccess('');

    if (!newPassword) {
      return setError('Vui lòng nhập mật khẩu mới');
    }

    if (newPassword.length < 6) {
      return setError('Mật khẩu phải có ít nhất 6 ký tự');
    }

    if (newPassword !== confirmPassword) {
      return setError('Mật khẩu xác nhận không khớp');
    }

    setLoading(true);
    try {
      const res = await authAPI.resetPassword(email, otp, newPassword);
      setSuccess(res.data.message);
      
      // Đóng modal và về trang đăng nhập sau 2 giây
      setTimeout(() => {
        handleClose();
      }, 2000);
    } catch (err) {
      setError(err.message || 'Đặt lại mật khẩu thất bại');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e, action) => {
    if (e.key === 'Enter' && !loading) action();
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
        <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-slideUp">
          
          {/* Header with Progress */}
          <div className="bg-blue-600 p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold">
                {step === 1 && '🔐 Quên mật khẩu?'}
                {step === 2 && '✉️ Xác thực OTP'}
                {step === 3 && '🔑 Mật khẩu mới'}
              </h3>
              <button
                onClick={handleClose}
                className="text-white/80 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Progress Bar */}
            <div className="flex gap-2">
              <div className={`flex-1 h-1.5 rounded-full transition-all ${step >= 1 ? 'bg-white' : 'bg-white/30'}`} />
              <div className={`flex-1 h-1.5 rounded-full transition-all ${step >= 2 ? 'bg-white' : 'bg-white/30'}`} />
              <div className={`flex-1 h-1.5 rounded-full transition-all ${step >= 3 ? 'bg-white' : 'bg-white/30'}`} />
            </div>

            <p className="mt-3 text-white/90 text-sm">
              {step === 1 && 'Nhập email để nhận mã xác thực'}
              {step === 2 && 'Kiểm tra email và nhập mã OTP'}
              {step === 3 && 'Tạo mật khẩu mới cho tài khoản'}
            </p>
          </div>

          {/* Body */}
          <div className="p-6 space-y-5">
            
            {/* Thông báo */}
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl flex items-start gap-3 animate-shake">
                <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span className="flex-1 text-sm">{error}</span>
              </div>
            )}

            {success && (
              <div className="p-4 bg-green-50 border border-green-200 text-green-700 rounded-2xl flex items-start gap-3">
                <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="flex-1 text-sm">{success}</span>
              </div>
            )}

            {/* ========== BƯỚC 1: NHẬP EMAIL ========== */}
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    📧 Email của bạn
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyPress={(e) => handleKeyPress(e, handleSendOTP)}
                    disabled={loading}
                    placeholder="example@email.com"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>

                <button
                  onClick={handleSendOTP}
                  disabled={loading}
                  className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 hover:shadow-lg transform hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Đang gửi...
                    </span>
                  ) : (
                    'Gửi mã OTP'
                  )}
                </button>
              </div>
            )}

            {/* ========== BƯỚC 2: XÁC THỰC OTP ========== */}
            {step === 2 && (
              <div className="space-y-4">
                
                {/* Thông báo email đã gửi */}
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl">
                  <p className="text-sm text-blue-700 text-center">
                    Mã OTP đã được gửi đến <strong>{maskedEmail}</strong>
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mã OTP (6 số)
                  </label>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                      setOtp(value);
                    }}
                    onKeyPress={(e) => handleKeyPress(e, handleVerifyOTP)}
                    disabled={loading}
                    placeholder="123456"
                    maxLength={6}
                    autoFocus
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-center text-2xl font-mono tracking-widest"
                  />
                  <p className="mt-2 text-xs text-gray-500 text-center">
                    Mã có hiệu lực trong 10 phút
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setStep(1);
                      setOtp('');
                      setError('');
                      setSuccess('');
                    }}
                    disabled={loading}
                    className="flex-1 py-3 bg-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-300 transition-all disabled:opacity-60"
                  >
                    ← Quay lại
                  </button>
                  <button
                    onClick={handleVerifyOTP}
                    disabled={loading || otp.length !== 6}
                    className="flex-1 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 hover:shadow-lg transform hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Đang xác thực...
                      </span>
                    ) : (
                      'Xác thực OTP'
                    )}
                  </button>
                </div>

                {/* Gửi lại OTP */}
                <div className="text-center">
                  <button
                    onClick={handleSendOTP}
                    disabled={loading}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium disabled:opacity-60"
                  >
                    Không nhận được mã? Gửi lại OTP
                  </button>
                </div>
              </div>
            )}

            {/* ========== BƯỚC 3: NHẬP MẬT KHẨU MỚI ========== */}
            {step === 3 && (
              <div className="space-y-4">
                
                {/* Success indicator */}
                <div className="p-3 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-green-800">OTP xác thực thành công!</p>
                    <p className="text-xs text-green-600">Bây giờ bạn có thể đặt mật khẩu mới</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    🔒 Mật khẩu mới
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    disabled={loading}
                    placeholder="Ít nhất 6 ký tự"
                    autoFocus
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    🔒 Xác nhận mật khẩu
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    onKeyPress={(e) => handleKeyPress(e, handleResetPassword)}
                    disabled={loading}
                    placeholder="Nhập lại mật khẩu mới"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>

                {/* Password strength indicator */}
                {newPassword && (
                  <div className="space-y-1">
                    <div className="flex gap-1">
                      <div className={`flex-1 h-1 rounded-full ${newPassword.length >= 6 ? 'bg-green-500' : 'bg-gray-300'}`} />
                      <div className={`flex-1 h-1 rounded-full ${newPassword.length >= 8 ? 'bg-green-500' : 'bg-gray-300'}`} />
                      <div className={`flex-1 h-1 rounded-full ${/[A-Z]/.test(newPassword) ? 'bg-green-500' : 'bg-gray-300'}`} />
                      <div className={`flex-1 h-1 rounded-full ${/[0-9]/.test(newPassword) ? 'bg-green-500' : 'bg-gray-300'}`} />
                    </div>
                    <p className="text-xs text-gray-500">
                      Độ mạnh: {
                        newPassword.length >= 8 && /[A-Z]/.test(newPassword) && /[0-9]/.test(newPassword) 
                          ? '🔐 Mạnh' 
                          : newPassword.length >= 6 
                            ? '⚠️ Trung bình' 
                            : '❌ Yếu'
                      }
                    </p>
                  </div>
                )}

                <button
                  onClick={handleResetPassword}
                  disabled={loading || !newPassword || !confirmPassword}
                  className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 hover:shadow-lg transform hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Đang xử lý...
                    </span>
                  ) : (
                    '✅ Đặt lại mật khẩu'
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              {step === 1 && '💡 Mã OTP sẽ được gửi đến email của bạn'}
              {step === 2 && '⏰ Mã OTP có hiệu lực trong 10 phút'}
              {step === 3 && '🔐 Mật khẩu nên có ít nhất 8 ký tự, bao gồm chữ hoa và số'}
            </p>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
      `}</style>
    </>
  );
}