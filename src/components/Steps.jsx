const STEPS = [
  {
    title: "Выбираете издание",
    text: "Находите подходящий формат газеты в нашем каталоге и оформляете заказ.",
  },
  {
    title: "Оплачиваете",
    text: "Безопасная оплата банковской картой или через СБП.",
  },
  {
    title: "Заполняете анкету",
    text: "Сразу после оплаты вы получаете ссылку на форму. Присылаете фото, тексты и пожелания.",
  },
  {
    title: "Мы верстаем",
    text: "Наши дизайнеры собирают ваш номер в красивый печатный макет (от 3 до 10 дней).",
  },
  {
    title: "Получаете PDF",
    text: "Готовый файл приходит на вашу почту. Вы можете распечатать его в любой типографии.",
  },
];

export default function Steps() {
  return (
    <section id="steps" className="section bg-canvas">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-center mb-12 font-serif font-bold text-brand">
          Как всё происходит
        </h2>
        
        <div className="space-y-6">
          {STEPS.map((step, index) => (
            <div key={index} className="card flex gap-6 items-start hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 rounded-full bg-brand text-white flex items-center justify-center font-bold text-xl shrink-0">
                {index + 1}
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-brand">{step.title}</h3>
                <p className="text-text-muted leading-relaxed">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}