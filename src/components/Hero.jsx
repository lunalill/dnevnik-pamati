export default function Hero() {
  return (
    <section className="relative bg-brand-bg overflow-hidden py-20 md:py-28">
      {/* Декоративные элементы */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-brand/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <p className="font-hand text-2xl text-accent mb-2">Печатные истории на заказ</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-brand leading-tight">
            Ваша история <br /> на страницах газеты
          </h1>
          <p className="text-lg text-text-muted mb-8 leading-relaxed">
            Выберите издание, пришлите фотографии и текст. Мы сверстаем красивую газету или постер и вышлем готовый PDF прямо на вашу почту.
          </p>
          <div className="flex gap-4 flex-wrap">
            <a href="#shop" className="btn-primary py-4 px-8 text-lg shadow-lg shadow-brand/20">Выбрать издание</a>
            <a href="#steps" className="btn-secondary py-4 px-8 text-lg bg-white">Как это работает</a>
          </div>
        </div>
        
        <div className="relative flex justify-center">
          <div className="absolute inset-0 bg-white/50 rounded-panel transform translate-x-4 translate-y-4 max-w-md mx-auto"></div>
          <img
            src="/images/gazeta-pamyat.png" 
            alt="Семейная история"
            className="relative w-full max-w-md h-auto object-cover rounded-panel shadow-2xl border-4 border-white"
          />
        </div>
      </div>
    </section>
  );
}