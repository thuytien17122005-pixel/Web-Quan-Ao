import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-outline-variant/50 pb-6 group cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
      <div className="flex justify-between items-center">
        <h4 className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors">{question}</h4>
        <span className="material-symbols-outlined text-on-surface-variant faq-icon transition-transform duration-300">
          {isOpen ? 'remove' : 'add'}
        </span>
      </div>
      <p className={`faq-content mt-4 font-body-sm text-body-sm text-on-surface-variant ${isOpen ? 'block' : 'hidden'}`}>
        {answer}
      </p>
    </div>
  );
}

function Services() {
  return (
    <div className="flex flex-col w-full pt-20 min-h-screen">
      {/* Header Section */}
      <section className="relative w-full overflow-hidden bg-surface-container-low pt-16 pb-24 md:pt-24 md:pb-32 px-margin-mobile md:px-margin-desktop">
        <div className="absolute inset-0 z-0">
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary-fixed/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary-fixed/30 rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-container-max mx-auto flex flex-col items-center text-center">
          <span className="font-label-caps text-label-caps text-primary uppercase tracking-widest mb-4">Hỗ trợ & CSKH</span>
          <h1 className="font-display-lg text-display-lg text-on-surface mb-6 max-w-2xl">Dịch vụ khách hàng</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
            Chào mừng bạn đến với trung tâm hỗ trợ OLV. Chúng tôi luôn sẵn sàng lắng nghe và giải đáp mọi thắc mắc để mang đến trải nghiệm mua sắm hoàn hảo nhất.
          </p>
        </div>
      </section>

      {/* Support Categories Bento Grid */}
      <section className="relative w-full -mt-12 z-20 px-margin-mobile md:px-margin-desktop mb-section-gap">
        <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {/* Shipping Policy */}
          <Link className="group flex flex-col bg-surface p-8 shadow-sm hover:shadow-md transition-shadow duration-300" to="/pages/chinh-sach-dat-va-giao-hang">
            <div className="w-12 h-12 bg-secondary-container flex items-center justify-center rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-on-secondary-container text-2xl">local_shipping</span>
            </div>
            <h3 className="font-title-md text-title-md text-on-surface mb-2">Chính sách vận chuyển</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
              Miễn phí vận chuyển cho mọi đơn hàng. Theo dõi tiến trình giao hàng của bạn.
            </p>
            <div className="mt-4 flex items-center text-primary font-label-caps text-label-caps uppercase group-hover:text-signature-red transition-colors">
              <span>Tìm hiểu thêm</span>
              <span className="material-symbols-outlined text-[16px] ml-1">arrow_forward</span>
            </div>
          </Link>

          {/* Return Policy */}
          <Link className="group flex flex-col bg-surface p-8 shadow-sm hover:shadow-md transition-shadow duration-300" to="/pages/chinh-sach-doi-tra">
            <div className="w-12 h-12 bg-secondary-container flex items-center justify-center rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-on-secondary-container text-2xl">keyboard_return</span>
            </div>
            <h3 className="font-title-md text-title-md text-on-surface mb-2">Chính sách đổi trả</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
              Hỗ trợ đổi/trả trong vòng 15 ngày. Quy trình nhanh chóng và tiện lợi.
            </p>
            <div className="mt-4 flex items-center text-primary font-label-caps text-label-caps uppercase group-hover:text-signature-red transition-colors">
              <span>Tìm hiểu thêm</span>
              <span className="material-symbols-outlined text-[16px] ml-1">arrow_forward</span>
            </div>
          </Link>

          {/* Membership Benefits */}
          <Link className="group flex flex-col bg-surface p-8 shadow-sm hover:shadow-md transition-shadow duration-300" to="/pages/chinh-sach-thanh-vien">
            <div className="w-12 h-12 bg-secondary-container flex items-center justify-center rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-on-secondary-container text-2xl">loyalty</span>
            </div>
            <h3 className="font-title-md text-title-md text-on-surface mb-2">Quyền lợi thành viên</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
              Tích điểm 5% cho mọi đơn hàng. Đổi điểm lấy ưu đãi độc quyền.
            </p>
            <div className="mt-4 flex items-center text-primary font-label-caps text-label-caps uppercase group-hover:text-signature-red transition-colors">
              <span>Tìm hiểu thêm</span>
              <span className="material-symbols-outlined text-[16px] ml-1">arrow_forward</span>
            </div>
          </Link>

          {/* Size Adjustment */}
          <Link className="group flex flex-col bg-surface p-8 shadow-sm hover:shadow-md transition-shadow duration-300" to="/pages/chinh-sach-chinh-sua-so-do-san-pham">
            <div className="w-12 h-12 bg-secondary-container flex items-center justify-center rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-on-secondary-container text-2xl">straighten</span>
            </div>
            <h3 className="font-title-md text-title-md text-on-surface mb-2">Chỉnh sửa số đo</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
              Dịch vụ tinh chỉnh số đo để trang phục vừa vặn hoàn hảo với bạn.
            </p>
            <div className="mt-4 flex items-center text-primary font-label-caps text-label-caps uppercase group-hover:text-signature-red transition-colors">
              <span>Tìm hiểu thêm</span>
              <span className="material-symbols-outlined text-[16px] ml-1">arrow_forward</span>
            </div>
          </Link>
        </div>
      </section>

      {/* FAQ Preview & Visual Section */}
      <section className="w-full px-margin-mobile md:px-margin-desktop mb-section-gap">
        <div className="max-w-container-max mx-auto flex flex-col lg:flex-row gap-16">
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-8">Các câu hỏi thường gặp</h2>
            <div className="flex flex-col gap-6">
              <FaqItem 
                question="Làm thế nào để theo dõi đơn hàng?" 
                answer="Sau khi đặt hàng thành công, bạn sẽ nhận được email xác nhận kèm mã vận đơn. Bạn có thể sử dụng mã này để tra cứu trạng thái giao hàng trên trang web của đối tác vận chuyển."
              />
              <FaqItem 
                question="Thời gian hoàn tiền mất bao lâu?" 
                answer="Thời gian hoàn tiền phụ thuộc vào phương thức thanh toán ban đầu, thường mất từ 5-10 ngày làm việc sau khi yêu cầu trả hàng được phê duyệt."
              />
              <FaqItem 
                question="Làm sao để tích điểm OLV Points?" 
                answer="Chỉ cần đăng ký tài khoản thành viên, bạn sẽ được tích lũy 5% giá trị đơn hàng mỗi khi mua sắm. Điểm này có thể đổi thành mã giảm giá cho lần mua tiếp theo."
              />
            </div>
            <Link className="inline-flex items-center mt-8 text-primary font-label-caps text-label-caps uppercase hover:text-signature-red transition-colors w-fit" to="/pages/lien-he">
              <span className="border-b border-current pb-1">Xem tất cả FAQ</span>
            </Link>
          </div>
          <div className="w-full lg:w-1/2 relative h-[500px]">
            <div className="absolute inset-0 bg-surface-variant p-4">
              <img className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700" data-alt="A serene, minimalist setting showing a modern woman in elegant casual OLV clothing, softly lit by natural window light, looking thoughtfully at a tablet, conveying a sense of calm and attentive customer service." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmajEQIdKUxMECCLSikLs5PUWb3KfH5jtkDUH66NmBAXZhY4zYG5PYQo9KPPkSmnzLBjEH-tXQH0e7aAQ4T4kAquSEBOjAuI4RhLg8_by-bIVU8KBGFXOlRHqBIvzO6rEy0b1vue1Kc8IqV90jex-XO-xt4WqmFVnpj1yjjSRvAkVj5EhB3C5Vlnxpxe_Zp66JhOs74ReBPaJcMm_7a40BPPlg6__dtIeY4MlTMfiHopW1nc1M7CcaqQ" alt="Customer Service"/>
            </div>
            <div className="absolute -bottom-8 -left-8 bg-surface p-6 shadow-xl w-64 hidden md:block">
              <div className="font-title-md text-title-md text-on-surface mb-2">Hỗ trợ 24/7</div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Đội ngũ CSKH luôn sẵn sàng giải đáp thắc mắc của bạn.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Locations Split Section */}
      <section className="w-full bg-primary text-on-primary">
        <div className="flex flex-col lg:flex-row w-full">
          {/* Contact Info */}
          <div className="w-full lg:w-1/2 py-24 px-margin-mobile md:px-margin-desktop flex flex-col justify-center bg-primary">
            <div className="max-w-md mx-auto lg:mx-0 lg:ml-auto w-full">
              <span className="font-label-caps text-label-caps text-primary-fixed-dim uppercase tracking-widest mb-4 block">Liên hệ trực tiếp</span>
              <h2 className="font-headline-lg text-headline-lg mb-12">Chúng tôi có thể giúp gì cho bạn?</h2>
              <div className="flex flex-col gap-8">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary-fixed-dim text-2xl mt-1">call</span>
                  <div>
                    <h4 className="font-title-md text-title-md mb-1">Hotline</h4>
                    <p className="font-body-sm text-body-sm text-on-primary/80">094 727 5687</p>
                    <p className="font-body-sm text-body-sm text-on-primary/60 mt-1">Từ 8:00 - 21:00 hàng ngày</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary-fixed-dim text-2xl mt-1">mail</span>
                  <div>
                    <h4 className="font-title-md text-title-md mb-1">Email</h4>
                    <p className="font-body-sm text-body-sm text-on-primary/80">support@olv.vn</p>
                    <p className="font-body-sm text-body-sm text-on-primary/60 mt-1">Phản hồi trong vòng 24h</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary-fixed-dim text-2xl mt-1">location_on</span>
                  <div>
                    <h4 className="font-title-md text-title-md mb-1">Trụ sở chính</h4>
                    <p className="font-body-sm text-body-sm text-on-primary/80">127 - 129 Nguyễn Trãi, P.Phạm Ngũ Lão, Q.1, HCM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Store Location Map */}
          <div className="w-full lg:w-1/2 min-h-[500px] bg-surface-container">
            <div className="w-full h-full bg-cover bg-center" data-location="127 Nguyen Trai, Pham Ngu Lao, District 1, Ho Chi Minh City" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBWiRqVnwAujN3lwqABSZOnKaPCaCUGnYWkoFI68fQOSclmH5pFMi69s252L4W1ZftDDloApRzJaF-OVkmvSug41MR1aGsRgadVFuX_J6-HvUsn1QO-h3HxdjuBdmG8Ki5A5MjSYy3p95f4rGA5ZY-1NlI2768Rl_lU3t5tW5YAabQ7AKz0XWx7LIqIILEA99gpD-nhyJ5tO5Nk74bjjGakmKVKX1ah9XQQ7k3NW0w54JI6oWxfEjtvaA')"}}></div>
          </div>
        </div>
      </section>

      {/* Find a Store Banner */}
      <section className="w-full py-16 px-margin-mobile md:px-margin-desktop bg-secondary-fixed/50 flex flex-col items-center text-center">
        <h3 className="font-title-md text-title-md text-on-surface mb-4">Hệ thống cửa hàng OLV</h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant max-w-lg mb-8">Trải nghiệm không gian mua sắm sang trọng tại 15 cửa hàng trên toàn quốc.</p>
        <Link className="inline-flex items-center justify-center px-8 py-4 bg-taupe-mute text-white font-label-caps text-label-caps uppercase hover:bg-signature-red transition-colors duration-300" to="/pages/our-stores">
          Tìm cửa hàng gần bạn
        </Link>
      </section>
    </div>
  );
}

export default Services;
