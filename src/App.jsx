const featuredDishes = [
  {
    name: 'Bò nướng sốt tiêu xanh',
    description:
      'Thăn bò áp chảo vừa chín tới, ăn kèm khoai nghiền và sốt tiêu xanh đậm vị.',
    price: '329.000đ',
    tag: 'Best Seller',
    image:
      'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Mì hải sản sốt cay',
    description:
      'Mì tươi, tôm mực và sò điệp, nấu cùng sốt cay nhẹ theo phong cách Địa Trung Hải.',
    price: '289.000đ',
    tag: 'Mới',
    image:
      'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Salad cá hồi áp chảo',
    description:
      'Cá hồi mềm béo kết hợp rau hữu cơ, sốt chanh dây và hạt óc chó rang giòn.',
    price: '249.000đ',
    tag: 'Healthy',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Bánh mousse xoài dừa',
    description:
      'Lớp mousse mịn, vị ngọt thanh tự nhiên từ xoài chín và cốt dừa thơm dịu.',
    price: '139.000đ',
    tag: 'Tráng Miệng',
    image:
      'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=80',
  },
]

const highlights = [
  {
    title: 'Nguyên Liệu Tươi Mỗi Ngày',
    description: 'Hải sản và rau củ được nhập mới 2 lần/ngày từ nhà cung cấp đạt chuẩn.',
  },
  {
    title: 'Đầu Bếp Kinh Nghiệm 5 Sao',
    description: 'Đội ngũ bếp từng phục vụ tại khách sạn quốc tế, giữ trọn hương vị tinh tế.',
  },
  {
    title: 'Giao Nhanh Trong 30 Phút',
    description: 'Đóng gói giữ nhiệt chuyên dụng, đảm bảo món tới tay vẫn nóng và đẹp mắt.',
  },
]

const testimonials = [
  {
    name: 'Lan Anh',
    role: 'Food Blogger',
    content:
      'Món lên cực đẹp, vị đậm đà nhưng không ngấy. Mình đặc biệt mê bò sốt tiêu xanh ở đây.',
  },
  {
    name: 'Minh Quân',
    role: 'Khách hàng thân thiết',
    content:
      'Dùng bữa cùng đối tác rất ưng ý. Nhân viên tư vấn món chuẩn gu, không gian tinh tế.',
  },
  {
    name: 'Thảo Vy',
    role: 'Gia đình 4 người',
    content:
      'Đặt món giao tận nhà vẫn giữ được độ nóng và trình bày sạch sẽ như dùng tại nhà hàng.',
  },
]

function App() {
  return (
    <div className="relative isolate overflow-hidden font-body">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-14 top-20 h-64 w-64 animate-pulse-soft rounded-full bg-orange-200/65 blur-3xl" />
        <div className="absolute right-0 top-36 h-72 w-72 animate-float rounded-full bg-rose-200/60 blur-3xl" />
        <div className="absolute bottom-8 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-amber-100/80 blur-3xl" />
      </div>

      <header className="sticky top-0 z-40 border-b border-orange-100/80 bg-[#fff8ef]/85 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-xl text-white shadow-card">
              B
            </span>
            <div>
              <p className="font-display text-xl font-bold text-stone-900">Bếp Vị Việt</p>
              <p className="text-xs tracking-[0.18em] text-orange-700">FINE DINING DELI</p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-stone-700 md:flex">
            <a className="transition hover:text-orange-600" href="#menu">
              Thực Đơn
            </a>
            <a className="transition hover:text-orange-600" href="#danh-gia">
              Đánh Giá
            </a>
            <a className="rounded-full bg-stone-900 px-5 py-2 text-white transition hover:bg-orange-600" href="#dat-ban">
              Đặt Bàn
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-12 sm:px-8">
        <section className="grid gap-10 lg:grid-cols-[1.08fr_.92fr] lg:items-center">
          <div className="space-y-7 animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/90 px-4 py-2 text-sm font-semibold text-orange-700 shadow-card">
              Bộ sưu tập món ngon mới tháng này
            </span>
            <h1 className="font-display text-4xl font-extrabold leading-tight text-stone-900 sm:text-5xl lg:text-6xl">
              Thưởng Thức
              <span className="text-orange-600"> Món Ngon Nhà Hàng </span>
              Chuẩn Vị Tại Nhà
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              Chúng tôi kết hợp nguyên liệu cao cấp, kỹ thuật bếp hiện đại và cách trình bày tinh tế để
              mang đến trải nghiệm ẩm thực trọn vẹn cho mọi bữa ăn.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#menu"
                className="rounded-full bg-gradient-to-r from-orange-600 to-rose-600 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-card transition hover:scale-105"
              >
                Xem Thực Đơn
              </a>
              <a
                href="#dat-ban"
                className="rounded-full border border-orange-200 bg-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-stone-700 transition hover:border-orange-500 hover:text-orange-600"
              >
                Tư Vấn Đặt Tiệc
              </a>
            </div>
            <div className="grid max-w-xl grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl border border-orange-100 bg-white/95 px-3 py-4 shadow-card">
                <p className="font-display text-3xl font-bold text-stone-900">150+</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">Món Signature</p>
              </div>
              <div className="rounded-2xl border border-orange-100 bg-white/95 px-3 py-4 shadow-card">
                <p className="font-display text-3xl font-bold text-stone-900">4.9/5</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">Đánh Giá Thực Tế</p>
              </div>
              <div className="rounded-2xl border border-orange-100 bg-white/95 px-3 py-4 shadow-card">
                <p className="font-display text-3xl font-bold text-stone-900">30'</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">Giao Nhanh Nội Thành</p>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-up [animation-delay:140ms]">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-orange-300/40 via-amber-100/20 to-rose-300/30 blur-xl" />
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1400&q=80"
              alt="Món ăn nhà hàng được trình bày hiện đại"
              className="h-[470px] w-full rounded-[2.4rem] object-cover shadow-soft"
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-card backdrop-blur">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-rose-600">Chef Recommendation</p>
              <p className="mt-2 font-display text-2xl font-bold text-stone-900">Set Tối Cao Cấp 2 Người</p>
              <p className="mt-1 text-sm text-stone-600">4 món chính + 2 món phụ + 2 đồ uống thủ công</p>
              <p className="mt-2 text-lg font-extrabold text-orange-600">699.000đ</p>
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-4 sm:grid-cols-3">
          {highlights.map((item, index) => (
            <article
              key={item.title}
              className="animate-fade-up rounded-2xl border border-orange-100 bg-white/95 p-5 shadow-card"
              style={{ animationDelay: `${index * 130}ms` }}
            >
              <p className="font-display text-2xl font-bold text-stone-900">{item.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.description}</p>
            </article>
          ))}
        </section>

        <section id="menu" className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-600">Thực Đơn Nổi Bật</p>
              <h2 className="mt-2 font-display text-4xl font-bold text-stone-900 sm:text-5xl">Món Ngon Được Yêu Thích</h2>
            </div>
            <a
              href="#dat-ban"
              className="rounded-full border border-stone-900 px-5 py-2 text-sm font-bold uppercase tracking-wide text-stone-900 transition hover:border-orange-600 hover:text-orange-600"
            >
              Đặt Theo Set
            </a>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredDishes.map((dish, index) => (
              <article
                key={dish.name}
                className="group animate-fade-up overflow-hidden rounded-[1.6rem] border border-orange-100 bg-white shadow-card"
                style={{ animationDelay: `${index * 110}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    className="h-52 w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold uppercase tracking-wide text-orange-700">
                    {dish.tag}
                  </span>
                </div>
                <div className="space-y-3 p-5">
                  <h3 className="font-display text-2xl font-bold leading-tight text-stone-900">{dish.name}</h3>
                  <p className="text-sm leading-relaxed text-stone-600">{dish.description}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-extrabold text-rose-600">{dish.price}</p>
                    <button className="rounded-full bg-stone-900 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-orange-600">
                      Chọn Món
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-20 overflow-hidden rounded-[2.2rem] bg-gradient-to-r from-rose-600 via-orange-500 to-amber-500 px-6 py-10 text-white shadow-soft sm:px-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-orange-100">Ưu Đãi Trong Tuần</p>
              <h3 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
                Giảm 20% Cho Đơn Đầu Tiên Qua Website
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-orange-50/95 sm:text-base">
                Nhập mã <span className="font-bold text-white">BEPVIET20</span> khi đặt món để nhận ưu đãi.
                Áp dụng đến hết 11:59 PM ngày 31/03/2026.
              </p>
            </div>
            <a
              href="#dat-ban"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-rose-600 transition hover:scale-105"
            >
              Nhận Ưu Đãi Ngay
            </a>
          </div>
        </section>

        <section id="danh-gia" className="mt-20">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-600">Khách Hàng Nói Gì</p>
          <h2 className="mt-2 font-display text-4xl font-bold text-stone-900 sm:text-5xl">
            Phản Hồi Thực Tế Sau Khi Trải Nghiệm
          </h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <article
                key={item.name}
                className="animate-fade-up rounded-2xl border border-orange-100 bg-white/95 p-6 shadow-card"
                style={{ animationDelay: `${index * 130}ms` }}
              >
                <p className="text-sm leading-relaxed text-stone-700">"{item.content}"</p>
                <p className="mt-5 font-display text-2xl font-bold text-stone-900">{item.name}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-700">{item.role}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="dat-ban"
          className="mt-20 grid gap-8 rounded-[2rem] border border-orange-100 bg-white/95 p-6 shadow-soft sm:p-10 lg:grid-cols-[1fr_.95fr]"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-rose-600">Đặt Bàn Nhanh</p>
            <h2 className="mt-2 font-display text-4xl font-bold text-stone-900 sm:text-5xl">
              Tổ Chức Bữa Tối Ấn Tượng Cùng Chúng Tôi
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-stone-600 sm:text-base">
              Điền thông tin để đội ngũ tư vấn gọi lại trong vòng 10 phút, hỗ trợ set menu theo số lượng khách
              và ngân sách mong muốn.
            </p>
            <div className="mt-6 space-y-3 text-sm text-stone-700">
              <p>
                Hotline: <span className="font-bold text-stone-900">0909 888 999</span>
              </p>
              <p>
                Địa chỉ: <span className="font-bold text-stone-900">126 Trần Hưng Đạo, Quận 1, TP.HCM</span>
              </p>
              <p>
                Giờ mở cửa: <span className="font-bold text-stone-900">10:00 - 22:30 (Thứ 2 - Chủ Nhật)</span>
              </p>
            </div>
          </div>

          <form className="grid gap-3 rounded-2xl border border-orange-100 bg-orange-50/60 p-5 sm:p-6">
            <label className="text-sm font-semibold text-stone-700" htmlFor="name">
              Họ và tên
            </label>
            <input
              id="name"
              type="text"
              placeholder="Nhập họ tên của bạn"
              className="rounded-xl border border-orange-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-orange-500"
            />

            <label className="mt-2 text-sm font-semibold text-stone-700" htmlFor="phone">
              Số điện thoại
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="Ví dụ: 09xx xxx xxx"
              className="rounded-xl border border-orange-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-orange-500"
            />

            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <div className="grid gap-2">
                <label className="text-sm font-semibold text-stone-700" htmlFor="date">
                  Ngày giờ
                </label>
                <input
                  id="date"
                  type="datetime-local"
                  className="rounded-xl border border-orange-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-orange-500"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-semibold text-stone-700" htmlFor="guests">
                  Số khách
                </label>
                <input
                  id="guests"
                  type="number"
                  min="1"
                  placeholder="4"
                  className="rounded-xl border border-orange-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-orange-500"
                />
              </div>
            </div>

            <button
              type="button"
              className="mt-4 rounded-xl bg-gradient-to-r from-orange-600 to-rose-600 px-5 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
            >
              Gửi Yêu Cầu Đặt Bàn
            </button>
          </form>
        </section>
      </main>

      <footer className="border-t border-orange-100/80 bg-[#fff8ef]/80">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-stone-600 sm:flex-row sm:px-8">
          <p>© 2026 Bếp Vị Việt Restaurant. All rights reserved.</p>
          <p className="font-semibold text-orange-700">Hotline đặt món: 0909 888 999</p>
        </div>
      </footer>
    </div>
  )
}

export default App
