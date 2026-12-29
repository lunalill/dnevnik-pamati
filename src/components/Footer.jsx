import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-brand text-white mt-12">
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        
        {/* Колонка 1: Логотип и описание */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white p-1.5 rounded-full flex items-center justify-center">
              <img src="/images/logo.png" alt="Логотип" className="h-8 w-8 object-contain" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-white">Подарок со смыслом</h3>
          </div>
          <p className="text-brand-bg text-sm opacity-90 mb-4">
            Печатные издания на заказ. Сохраняем ваши истории на страницах газет и постеров.
          </p>
          <p className="text-xs text-brand-bg opacity-70">
            ООО «Дневник памяти»<br />
            ОГРН 1267700415509<br />
            ИНН 7751406053<br />
            Адрес: 108814, г. Москва, ул. Бачуринская, д. 22 к. 1 кв. 4
          </p>
        </div>

        {/* Колонка 2: Контакты */}
        <div>
          <h4 className="font-semibold mb-3 text-white">Контакты</h4>
          <p className="text-sm opacity-90 mb-1">+7 916 261-58-51</p>
          <p className="text-sm opacity-90 mb-1">7099223@bk.ru</p>
          <p className="text-sm opacity-90">Telegram: @dnevnikpamati888</p>
        </div>

        {/* Колонка 3: Документы и информация */}
        <div>
          <h4 className="font-semibold mb-3 text-white">Информация</h4>
          <p className="text-sm opacity-90 mb-3">
            Доставка готового PDF — на почту.
          </p>
          
          <div className="flex flex-col gap-2 text-sm">
            <Link to="/privacy" className="underline hover:opacity-80 transition-opacity">
              Политика обработки персональных данных
            </Link>
            
            {/* Если добавите другие документы как страницы, раскомментируйте и поправьте пути: */}
            {/* <Link to="/terms" className="underline hover:opacity-80 transition-opacity">Условия использования</Link> */}
            {/* <Link to="/agreement" className="underline hover:opacity-80 transition-opacity">Пользовательское соглашение</Link> */}
            {/* <Link to="/consent" className="underline hover:opacity-80 transition-opacity">Согласие на обработку ПД</Link> */}
          </div>

          <p className="text-xs opacity-50 mt-6">© 2026. Все права защищены.</p>
        </div>

      </div>
    </footer>
  );
}