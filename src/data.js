export const PRODUCTS = [
  { 
    id: "poster-pamyati", 
    category: "Постеры",
    title: "Постер «Память»", 
    description: "Печатное издание о семейной истории.", 
    fullDescription: "Этот формат идеально подходит для сохранения истории вашей семьи. Мы соберем воедино архивные фотографии, трогательные моменты и воспоминания старших поколений. Доступен в А4 и А3.", 
    price: 1199, 
    formats: ["А4", "А3"], 
    deadline: "3-5 дней", 
    image: "/images/gazeta-pamyat.png" 
  },
  { 
    id: "poster-yubiley", 
    category: "Постеры",
    title: "Постер «Юбилейный»", 
    description: "Специальный выпуск ко дню рождения.", 
    fullDescription: "Поздравления от близких, архивные снимки и тёплые слова — всё это в одном праздничном выпуске. Доступен в А4 и А3.", 
    price: 1199, 
    formats: ["А4", "А3"], 
    deadline: "5-7 дней", 
    image: "/images/gazeta-yubiley.png" 
  },
  { 
    id: "gazeta-prazdnik", 
    category: "Газеты",
    title: "Газета «Праздник»", 
    description: "Корпоративная или семейная газета. Формат А3.", 
    fullDescription: "Идеально для корпоративов, свадеб или крупных семейных торжеств. Мы соберем поздравления гостей и красиво оформим их в виде стильной газеты. Доступен только формат А3.", 
    price: 1199, 
    formats: ["А3"], 
    deadline: "3-4 дня", 
    image: "/images/gazeta-prazdnik.png" 
  },
  { 
    id: "poster-deti", 
    category: "Постеры",
    title: "Постер «Детство»", 
    description: "Издание о детях и для детей.", 
    fullDescription: "Забавные цитаты, рисунки, первые достижения и милые воспоминания. Доступен в А4 и А3.", 
    price: 1199, 
    formats: ["А4", "А3"], 
    deadline: "2-3 дня", 
    image: "/images/poster-deti.png" 
  }
];

export const formatPrice = (n) => new Intl.NumberFormat("ru-RU").format(n) + " ₽";