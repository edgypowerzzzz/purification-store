// Резервное хранилище на случай, если браузер не разрешает использовать localStorage.
const memoryStorage = new Map();
const storage =
{
  getItem(key)
  {
    try
    {
      return window.localStorage.getItem(key);
    }
    catch
    {
      return memoryStorage.has(key) ? memoryStorage.get(key) : null;
    }
  }
  ,
  setItem(key, value)
  {
    try
    {
      window.localStorage.setItem(key, value);
    }
    catch
    {
      memoryStorage.set(key, String(value));
    }
  }
  ,
  removeItem(key)
  {
    try
    {
      window.localStorage.removeItem(key);
    }
    catch
    {
      memoryStorage.delete(key);
    }
  }
}
;
const products=[
{
  "id":1,
  "name":"Очищающий гель Effaclar для жирной кожи",
  "brand":"La Roche-Posay",
  "category":"Очищение",
  "price":1790,
  "size":"200 мл",
  "tag":"ХИТ",
  "img":"https://beautymania.by/img/products/la-roche-posay-ochishchayushchij-gel-effaclar-dlya-zhirnoj-kozhi.webp",
  "desc":"Мягкий ежедневный гель для очищения жирной кожи. Помогает удалить загрязнения и излишки себума, не перегружая уход.",
  "skin":"Жирная и комбинированная",
  "use":"Вспеньте небольшое количество с водой, мягко помассируйте лицо и смойте.",
  "source":"https://beautymania.by/product/la-roche-posay-ochishchayushchij-gel-effaclar-dlya-zhirnoj-kozhi/"
}
,
{
  "id":2,
  "name":"Очищающий пенящийся гель для нормальной и жирной кожи",
  "brand":"CeraVe",
  "category":"Очищение",
  "price":1690,
  "size":"236 мл",
  "tag":"БЕСТСЕЛЛЕР",
  "img":"https://beautymania.by/img/products/cerave-ochishchayushchij-penyashchijsya-gel-dlya-normalnoj-i-zhirnoj-kozhi.webp",
  "desc":"Пенящийся гель для ежедневного очищения кожи. Подходит для нормальной и жирной кожи, помогает удалить загрязнения и сохранить комфорт.",
  "skin":"Нормальная и жирная",
  "use":"Нанесите на влажную кожу, вспеньте лёгкими движениями и тщательно смойте.",
  "source":"https://beautymania.by/product/cerave-ochishchayushchij-penyashchijsya-gel-dlya-normalnoj-i-zhirnoj-kozhi/"
}
,
{
  "id":3,
  "name":"Мицеллярная вода Sensibio H2O",
  "brand":"Bioderma",
  "category":"Очищение",
  "price":1490,
  "size":"250 мл",
  "tag":"ХИТ",
  "img":"https://beautymania.by/img/products/bioderma-micellyarnaya-voda-sensibio-h2o.webp",
  "desc":"Мицеллярная вода для мягкого снятия макияжа и очищения чувствительной кожи без интенсивного трения.",
  "skin":"Чувствительная",
  "use":"Смочите ватный диск и бережно очистите лицо, глаза и губы.",
  "source":"https://beautymania.by/product/bioderma-micellyarnaya-voda-sensibio-h2o/"
}
,
{
  "id":4,
  "name":"Гель-сыворотка Minéral 89",
  "brand":"Vichy",
  "category":"Сыворотки",
  "price":3290,
  "size":"50 мл",
  "tag":"УВЛАЖНЕНИЕ",
  "img":"https://beautymania.by/img/products/vichy-gel-syvorotka-mineral-89.webp",
  "desc":"Лёгкая гель-сыворотка для ежедневного увлажняющего ухода. Быстро распределяется и подходит для многослойной рутины.",
  "skin":"Все типы кожи",
  "use":"Нанесите несколько капель на очищенную кожу перед кремом.",
  "source":"https://beautymania.by/product/vichy-gel-syvorotka-mineral-89/"
}
,
{
  "id":5,
  "name":"Увлажняющий крем для сухой и очень сухой кожи",
  "brand":"CeraVe",
  "category":"Увлажнение",
  "price":2190,
  "size":"340 г",
  "tag":"БАЗОВЫЙ УХОД",
  "img":"https://beautymania.by/img/products/cerave-uvlazhnyayushchij-krem-dlya-suhoj-i-ochen-suhoj-kozhi.webp",
  "desc":"Плотный увлажняющий крем для ухода за сухой и очень сухой кожей лица и тела. Подходит для ежедневного использования.",
  "skin":"Сухая и очень сухая",
  "use":"Наносите на лицо и тело по мере необходимости.",
  "source":"https://beautymania.by/product/cerave-uvlazhnyayushchij-krem-dlya-suhoj-i-ochen-suhoj-kozhi/"
}
,
{
  "id":6,
  "name":"Крем-гель Effaclar Duo+M",
  "brand":"La Roche-Posay",
  "category":"Увлажнение",
  "price":2490,
  "size":"40 мл",
  "tag":"ПРОБЛЕМНАЯ КОЖА",
  "img":"https://beautymania.by/img/products/la-roche-posay-krem-gel-effaclar-duo-m.webp",
  "desc":"Корректирующий крем-гель из гаммы Effaclar для ежедневного ухода за кожей, склонной к несовершенствам.",
  "skin":"Жирная и склонная к несовершенствам",
  "use":"Наносите на очищенную кожу лица, избегая области вокруг глаз.",
  "source":"https://beautymania.by/product/la-roche-posay-krem-gel-effaclar-duo-m/"
}
,
{
  "id":7,
  "name":"Восстанавливающий бальзам Cicaplast B5+",
  "brand":"La Roche-Posay",
  "category":"Увлажнение",
  "price":1690,
  "size":"40 мл",
  "tag":"ВОССТАНОВЛЕНИЕ",
  "img":"https://beautymania.by/img/products/la-roche-posay-vosstanavlivayushchij-balzam-cicaplast-b5.webp",
  "desc":"Многофункциональный бальзам для ухода за сухими и чувствительными участками кожи. Подходит для лица и тела.",
  "skin":"Сухая и чувствительная",
  "use":"Наносите на чистую сухую кожу по мере необходимости.",
  "source":"https://beautymania.by/product/la-roche-posay-vosstanavlivayushchij-balzam-cicaplast-b5/"
}
,
{
  "id":8,
  "name":"Солнцезащитный флюид Anthelios UVMune 400 SPF 50+",
  "brand":"La Roche-Posay",
  "category":"Защита SPF",
  "price":2990,
  "size":"50 мл",
  "tag":"SPF 50+",
  "img":"https://beautymania.by/img/products/la-roche-posay-solncezashchitnyj-flyuid-anthelios-uvmune-400-spf-50.webp",
  "desc":"Флюид с очень высокой степенью защиты от UVA- и UVB-излучения для ежедневного применения.",
  "skin":"Все типы кожи",
  "use":"Перед выходом на солнце равномерно нанесите достаточное количество. Регулярно обновляйте защиту.",
  "source":"https://beautymania.by/product/la-roche-posay-solncezashchitnyj-flyuid-anthelios-uvmune-400-spf-50/"
}
,
{
  "id":9,
  "name":"Липидовосполняющий бальзам Lipikar AP+M",
  "brand":"La Roche-Posay",
  "category":"Уход для тела",
  "price":3290,
  "size":"400 мл",
  "tag":"ДЛЯ ТЕЛА",
  "img":"https://beautymania.by/img/products/la-roche-posay-lipidovospolnyayushchij-balzam-lipikar-ap-m.webp",
  "desc":"Бальзам для ухода за сухой и склонной к дискомфорту кожей тела. Подходит для регулярного применения.",
  "skin":"Сухая и очень сухая",
  "use":"Распределите по чистой коже тела мягкими движениями.",
  "source":"https://beautymania.by/product/la-roche-posay-lipidovospolnyayushchij-balzam-lipikar-ap-m/"
}
,
{
  "id":10,
  "name":"Увлажняющий очищающий крем-гель для нормальной и сухой кожи",
  "brand":"CeraVe",
  "category":"Очищение",
  "price":1690,
  "size":"236 мл",
  "tag":"МЯГКОЕ ОЧИЩЕНИЕ",
  "img":"https://beautymania.by/img/products/cerave-uvlazhnyayushchij-ochishchayushchij-krem-gel-dlya-normalnoj-i-suhoj-kozhi.webp",
  "desc":"Крем-гель для бережного очищения нормальной и сухой кожи лица и тела.",
  "skin":"Нормальная и сухая",
  "use":"Нанесите на влажную кожу, мягко помассируйте и смойте водой.",
  "source":"https://beautymania.by/product/cerave-uvlazhnyayushchij-ochishchayushchij-krem-gel-dlya-normalnoj-i-suhoj-kozhi/"
}
,
{
  "id":11,
  "name":"Гель для умывания Normaderm Phytosolution",
  "brand":"Vichy",
  "category":"Очищение",
  "price":1890,
  "size":"200 мл",
  "tag":"ДЛЯ ЖИРНОЙ КОЖИ",
  "img":"https://beautymania.by/img/products/vichy-gel-dlya-umyvaniya-normaderm-phytosolution.webp",
  "desc":"Очищающий гель для ухода за жирной кожей, склонной к несовершенствам.",
  "skin":"Жирная и проблемная",
  "use":"Используйте утром и вечером на влажной коже, затем тщательно смойте.",
  "source":"https://beautymania.by/product/vichy-gel-dlya-umyvaniya-normaderm-phytosolution/"
}
,
{
  "id":12,
  "name":"Термальная вода Avène",
  "brand":"Avène",
  "category":"Термальная вода",
  "price":990,
  "size":"150 мл",
  "tag":"УСПОКАИВАЮЩИЙ УХОД",
  "img":"https://beautymania.by/img/products/avene-termalnaya-voda-avene.webp",
  "desc":"Термальная вода для освежения и успокаивающего ухода за кожей в течение дня.",
  "skin":"Чувствительная",
  "use":"Распылите на лицо с расстояния около 20 см, через минуту промокните остатки.",
  "source":"https://beautymania.by/product/avene-termalnaya-voda-avene/"
}
,
{
  "id":13,
  "name":"Термальная вода Eau Thermale",
  "brand":"Uriage",
  "category":"Термальная вода",
  "price":890,
  "size":"150 мл",
  "tag":"ЕЖЕДНЕВНЫЙ УХОД",
  "img":"https://beautymania.by/img/products/uriage-termalnaya-voda-eau-thermale.webp",
  "desc":"Термальная вода для освежения и дополнительного ухода за кожей лица и тела.",
  "skin":"Все типы кожи",
  "use":"Распылите на лицо или тело, дайте средству немного впитаться.",
  "source":"https://beautymania.by/product/uriage-termalnaya-voda-eau-thermale/"
}
,
{
  "id":14,
  "name":"Сыворотка Hyalu B5",
  "brand":"La Roche-Posay",
  "category":"Сыворотки",
  "price":3690,
  "size":"30 мл",
  "tag":"УВЛАЖНЕНИЕ",
  "img":"https://beautymania.by/img/products/la-roche-posay-syvorotka-hyalu-b5.webp",
  "desc":"Увлажняющая сыворотка для ежедневного ухода. Используется после очищения и перед нанесением крема.",
  "skin":"Все типы кожи",
  "use":"Нанесите несколько капель на очищенную кожу перед кремом.",
  "source":"https://beautymania.by/product/la-roche-posay-syvorotka-hyalu-b5/"
}
,
{
  "id":15,
  "name":"Восстанавливающий крем Cicalfate+",
  "brand":"Avène",
  "category":"Увлажнение",
  "price":1790,
  "size":"40 мл",
  "tag":"БЕРЕЖНЫЙ УХОД",
  "img":"https://beautymania.by/img/products/avene-vosstanavlivayushchij-krem-cicalfate.webp",
  "desc":"Восстанавливающий крем для ухода за чувствительными и ослабленными участками кожи.",
  "skin":"Чувствительная и раздражённая",
  "use":"Наносите на нужные участки чистой сухой кожи согласно инструкции производителя.",
  "source":"https://beautymania.by/product/avene-vosstanavlivayushchij-krem-cicalfate/"
}
,
{
  "id":16,
  "name":"Крем Liftactiv Collagen Specialist",
  "brand":"Vichy",
  "category":"Увлажнение",
  "price":4290,
  "size":"50 мл",
  "tag":"АНТИВОЗРАСТНОЙ УХОД",
  "img":"https://beautymania.by/img/products/vichy-krem-liftactiv-collagen-specialist.webp",
  "desc":"Крем для ежедневного ухода за кожей с признаками возрастных изменений.",
  "skin":"Зрелая кожа",
  "use":"Наносите утром или вечером на очищенную кожу лица и шеи.",
  "source":"https://beautymania.by/product/vichy-krem-liftactiv-collagen-specialist/"
}
,
{
  "id":17,
  "name":"Дневной крем Hyaluron-Filler SPF 15 для сухой кожи",
  "brand":"Eucerin",
  "category":"Увлажнение",
  "price":3990,
  "size":"50 мл",
  "tag":"ДНЕВНОЙ УХОД",
  "img":"https://beautymania.by/img/products/eucerin-dnevnoj-krem-hyaluron-filler-spf-15-dlya-suhoj-kozhi.webp",
  "desc":"Дневной крем для ухода за сухой кожей с SPF 15.",
  "skin":"Сухая кожа",
  "use":"Наносите утром на очищенную кожу лица, избегая области вокруг глаз.",
  "source":"https://beautymania.by/product/eucerin-dnevnoj-krem-hyaluron-filler-spf-15-dlya-suhoj-kozhi/"
}
,
{
  "id":18,
  "name":"Сыворотка для кожи вокруг глаз Hyalu B5 Eye",
  "brand":"La Roche-Posay",
  "category":"Уход для глаз",
  "price":3290,
  "size":"15 мл",
  "tag":"УХОД ДЛЯ ГЛАЗ",
  "img":"https://beautymania.by/img/products/la-roche-posay-syvorotka-dlya-kozhi-vokrug-glaz-hyalu-b5-eye.webp",
  "desc":"Сыворотка для деликатного ухода за кожей вокруг глаз.",
  "skin":"Все типы кожи",
  "use":"Наносите небольшое количество средства на область вокруг глаз, не допуская попадания в глаза.",
  "source":"https://beautymania.by/product/la-roche-posay-syvorotka-dlya-kozhi-vokrug-glaz-hyalu-b5-eye/"
}
,
{
  "id":19,
  "name":"Минеральная маска с глиной для очищения пор",
  "brand":"Vichy",
  "category":"Увлажнение",
  "price":2190,
  "size":"75 мл",
  "tag":"ГЛУБОКОЕ ОЧИЩЕНИЕ",
  "img":"https://beautymania.by/img/products/vichy-mineralnaya-maska-s-glinoj-dlya-ochishcheniya-por.webp",
  "desc":"Маска с глиной для дополнительного ухода за кожей и очищения пор.",
  "skin":"Комбинированная и жирная",
  "use":"Нанесите на чистую кожу согласно инструкции на упаковке, избегая области глаз.",
  "source":"https://beautymania.by/product/vichy-mineralnaya-maska-s-glinoj-dlya-ochishcheniya-por/"
}
,
{
  "id":20,
  "name":"Солнцезащитный крем Photoderm SPF 50+",
  "brand":"Bioderma",
  "category":"Защита SPF",
  "price":1990,
  "size":"40 мл",
  "tag":"SPF 50+",
  "img":"https://beautymania.by/img/products/bioderma-solncezashchitnyj-krem-photoderm-spf-50.webp",
  "desc":"Солнцезащитный крем с высокой степенью защиты для ежедневного ухода.",
  "skin":"Все типы кожи",
  "use":"Нанесите равномерно перед выходом на солнце и обновляйте в течение дня.",
  "source":"https://beautymania.by/product/bioderma-solncezashchitnyj-krem-photoderm-spf-50/"
}
,
{
  "id":21,
  "name":"Солнцезащитный флюид Capital Soleil UV-Age Daily SPF 50+",
  "brand":"Vichy",
  "category":"Защита SPF",
  "price":2790,
  "size":"40 мл",
  "tag":"ЕЖЕДНЕВНЫЙ SPF",
  "img":"https://beautymania.by/img/products/vichy-solncezashchitnyj-flyuid-capital-soleil-uv-age-daily-spf-50.webp",
  "desc":"Лёгкий солнцезащитный флюид для ежедневного применения.",
  "skin":"Все типы кожи",
  "use":"Встряхните флакон и нанесите равномерно перед пребыванием на солнце.",
  "source":"https://beautymania.by/product/vichy-solncezashchitnyj-flyuid-capital-soleil-uv-age-daily-spf-50/"
}
,
{
  "id":22,
  "name":"Увлажняющий лосьон для сухой и очень сухой кожи",
  "brand":"CeraVe",
  "category":"Уход для тела",
  "price":1890,
  "size":"236 мл",
  "tag":"УВЛАЖНЕНИЕ ТЕЛА",
  "img":"https://beautymania.by/img/products/cerave-uvlazhnyayushchij-loson-dlya-suhoj-i-ochen-suhoj-kozhi.webp",
  "desc":"Лосьон для ежедневного ухода за сухой кожей тела.",
  "skin":"Сухая и очень сухая",
  "use":"Наносите на кожу тела по мере необходимости.",
  "source":"https://beautymania.by/product/cerave-uvlazhnyayushchij-loson-dlya-suhoj-i-ochen-suhoj-kozhi/"
}
,
{
  "id":23,
  "name":"Крем для тела Atoderm",
  "brand":"Bioderma",
  "category":"Уход для тела",
  "price":2190,
  "size":"500 мл",
  "tag":"ДЛЯ СУХОЙ КОЖИ",
  "img":"https://beautymania.by/img/products/bioderma-krem-dlya-tela-atoderm.webp",
  "desc":"Питательный крем для ежедневного ухода за сухой и чувствительной кожей тела.",
  "skin":"Сухая и чувствительная",
  "use":"Распределите по чистой коже тела мягкими массажными движениями.",
  "source":"https://beautymania.by/product/bioderma-krem-dlya-tela-atoderm/"
}
,
{
  "id":24,
  "name":"Успокаивающий тоник Toleriane",
  "brand":"La Roche-Posay",
  "category":"Очищение",
  "price":1990,
  "size":"200 мл",
  "tag":"ЧУВСТВИТЕЛЬНАЯ КОЖА",
  "img":"https://www.laroche-posay.ru/media/catalog/product/cache/f6afb9b841bd1095cb160e619a7c31fd/3/3/3337872410321_1200_1200_1.png",
  "desc":"Тоник для деликатного ухода за чувствительной кожей. Завершает этап очищения.",
  "skin":"Чувствительная",
  "use":"Нанесите на ватный диск или ладони и распределите по чистой коже.",
  "source":"https://www.laroche-posay.ru/toleriane-lotion"
}
,
{
  "id":25,
  "name":"Мицеллярная очищающая пенка Toleriane",
  "brand":"La Roche-Posay",
  "category":"Очищение",
  "price":2190,
  "size":"150 мл",
  "tag":"МЯГКОЕ ОЧИЩЕНИЕ",
  "img":"https://www.laroche-posay.ru/media/catalog/product/cache/f6afb9b841bd1095cb160e619a7c31fd/3/3/3337872413148_1200_1200_1.png",
  "desc":"Мицеллярная пенка для очищения чувствительной кожи лица.",
  "skin":"Чувствительная",
  "use":"Нанесите на влажную кожу, мягко распределите и смойте водой.",
  "source":"https://www.laroche-posay.ru/toleriane-mousse"
}
,
{
  "id":26,
  "name":"Мицеллярная вода Toleriane",
  "brand":"La Roche-Posay",
  "category":"Очищение",
  "price":1790,
  "size":"200 мл",
  "tag":"ДЕМАКИЯЖ",
  "img":"https://www.laroche-posay.ru/media/catalog/product/cache/f6afb9b841bd1095cb160e619a7c31fd/t/o/toleriane__1.png",
  "desc":"Мицеллярная вода для очищения чувствительной кожи лица и области вокруг глаз.",
  "skin":"Чувствительная",
  "use":"Смочите ватный диск и аккуратно очистите кожу лица и области вокруг глаз.",
  "source":"https://www.laroche-posay.ru/toleriane-micellar-water-sensitive-skin"
}
,
{
  "id":27,
  "name":"Гель-пилинг Mela B3",
  "brand":"La Roche-Posay",
  "category":"Очищение",
  "price":2690,
  "size":"200 мл",
  "tag":"РОВНЫЙ ТОН",
  "img":"https://www.laroche-posay.ru/media/catalog/product/cache/f6afb9b841bd1095cb160e619a7c31fd/3/3/3337875934633_1200x1200_1_8_.png",
  "desc":"Очищающий гель-пилинг из гаммы Mela B3 для ухода за кожей с неровным тоном.",
  "skin":"Все типы кожи",
  "use":"Используйте согласно инструкции производителя, избегая области вокруг глаз.",
  "source":"https://www.laroche-posay.ru/mela-b3-peeling-gel"
}
,
{
  "id":28,
  "name":"Концентрат Hyalu B5 Booster 5X",
  "brand":"La Roche-Posay",
  "category":"Сыворотки",
  "price":3290,
  "size":"15 мл",
  "tag":"КОНЦЕНТРАТ",
  "img":"https://www.laroche-posay.ru/media/catalog/product/cache/f6afb9b841bd1095cb160e619a7c31fd/3/3/3337875890113_1200_1200_1_2_.png",
  "desc":"Концентрированное средство из гаммы Hyalu B5 для дополнительного ухода за кожей.",
  "skin":"Все типы кожи",
  "use":"Наносите на чистую кожу согласно инструкции производителя.",
  "source":"https://www.laroche-posay.ru/hyalu-b5-booster"
}
,
{
  "id":29,
  "name":"Крем-уход Mela B3 SPF 30",
  "brand":"La Roche-Posay",
  "category":"Защита SPF",
  "price":2990,
  "size":"40 мл",
  "tag":"SPF 30",
  "img":"https://www.laroche-posay.ru/media/catalog/product/cache/f6afb9b841bd1095cb160e619a7c31fd/3/3/3337875876940_1200_1200_1_4_.png",
  "desc":"Дневной крем-уход с SPF 30 из гаммы Mela B3.",
  "skin":"Все типы кожи",
  "use":"Наносите утром на кожу лица равномерным слоем.",
  "source":"https://www.laroche-posay.ru/mela-b3-spf30"
}
,
{
  "id":30,
  "name":"Мицеллярный гель Rosaliac",
  "brand":"La Roche-Posay",
  "category":"Очищение",
  "price":2090,
  "size":"195 мл",
  "tag":"ДЛЯ ЧУВСТВИТЕЛЬНОЙ КОЖИ",
  "img":"https://www.laroche-posay.ru/media/catalog/product/cache/f6afb9b841bd1095cb160e619a7c31fd/3/3/3337872420269_1200x1200_1.png",
  "desc":"Мицеллярный гель для мягкого очищения кожи, склонной к покраснениям.",
  "skin":"Чувствительная и склонная к покраснениям",
  "use":"Нанесите на влажную кожу, мягко помассируйте и смойте.",
  "source":"https://www.laroche-posay.ru/rosaliac-gel"
}
];
const money=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
const getCart=()=>JSON.parse(storage.getItem('dermaeCart')||'[]');
const saveCart=c=>
{
  storage.setItem('dermaeCart',JSON.stringify(c));
  updateCartCount()
}
;
function updateCartCount()
{
  const count=getCart().reduce((s,x)=>s+x.qty,0);
  document.querySelectorAll('.cart-count').forEach(e=>e.textContent=count)
}
function addToCart(id)
{
  const c=getCart(),
  item=c.find(x=>x.id===id);
  if(item)item.qty++;
  else c.push(
  {
    id,qty:1
  }
  );
  saveCart(c);
  const b=document.querySelector(`[data-add="${id}"]`);
  if(b)
  {
    const old=b.textContent;
    b.textContent='✓';
    setTimeout(()=>b.textContent=old,900)
  }
}
function card(p)
{
  return `<article class="product-card" data-product-id="${p.id}"><a class="product-image" href="product.html?id=${p.id}" aria-label="Открыть товар: ${p.name}"><img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85'"><span class="product-tag">${p.tag}</span></a><p class="product-meta">${p.brand} · ${p.category.toUpperCase()}</p><h3 class="product-name"><a href="product.html?id=${p.id}">${p.name}</a></h3><div class="product-bottom"><span class="product-price">${money(p.price)}</span><span class="product-size">${p.size}</span></div><a class="product-view-link" href="product.html?id=${p.id}">Подробнее о товаре <span aria-hidden="true">↗</span></a><button class="quick-add" data-add="${p.id}" aria-label="Добавить ${p.name} в корзину">+</button></article>`
}
document.addEventListener('click',e=>
{
  const b=e.target.closest('[data-add]');if(b)addToCart(Number(b.dataset.add));const menu=e.target.closest('.menu-toggle');if(menu)document.querySelector('.mainnav')?.classList.toggle('open')
}
);
// Настраиваем поиск, фильтры и сортировку товаров.
function initCatalog()
{
  const root=document.getElementById('catalog-products');
  if(!root)return;
  const search=document.getElementById('catalog-search');
  const sort=document.getElementById('sort-products');
  const brand=document.getElementById('brand-filter');
  const count=document.getElementById('result-count');
  const empty=document.getElementById('empty-state');
  if(!search||!sort||!count)
  {
    console.error('Не найдены элементы управления каталогом.');
    return;
  }
  const params=new URLSearchParams(location.search);
  const requested=params.get('category');
  if(requested)
  {
    const option=[...document.querySelectorAll('input[name="category"]')].find(x=>x.value===requested);
    if(option)option.checked=true;
  }
  const normalize=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('ru').trim();
  const plural=n=>n===1?'товар':n>=2&&n<=4?'товара':'товаров';
  function render()
  {
    const selectedCategory=document.querySelector('input[name="category"]:checked')?.value||'Все';
    const selectedBrand=brand?.value||'Все';
    const query=normalize(search.value);
    let list=products.filter(p=>
    {
      const categoryMatch=selectedCategory==='Все'||p.category===selectedCategory; const brandMatch=selectedBrand==='Все'||p.brand===selectedBrand; const haystack=normalize([p.name,enText[p.name],p.brand,p.category,enText[p.category],p.tag,p.desc,p.skin,p.size].filter(Boolean).join(' ')); return categoryMatch&&brandMatch&&(!query||haystack.includes(query));
    }
    );
    if(sort.value==='cheap')list.sort((a,b)=>a.price-b.price);
    else if(sort.value==='expensive')list.sort((a,b)=>b.price-a.price);
    else list.sort((a,b)=>a.id-b.id);
    root.innerHTML=list.map(card).join('');
    count.textContent=`${list.length} ${plural(list.length)}`;
    if(empty)empty.hidden=list.length!==0;
    root.setAttribute('aria-label',`Найдено товаров: ${list.length}`);
    if(typeof translatePage==='function')translatePage(currentLang());
  }
  document.querySelectorAll('input[name="category"]').forEach(x=>x.addEventListener('change',render));
  search.addEventListener('input',render);
  sort.addEventListener('change',render);
  if(brand)brand.addEventListener('change',render);
  render();
}
// Показываем подробную информацию о выбранном товаре.
function initProduct()
{
  const root=document.getElementById('product-detail');
  if(!root)return;
  const id=Number(new URLSearchParams(location.search).get('id'))||1;
  const p=products.find(x=>x.id===id)||products[0];
  document.title=p.name+' — PURIFICATION';
  root.innerHTML=`<div class="product-detail"><div class="detail-image"><img src="${p.img}" alt="${p.name}" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85'"></div><div class="detail-info"><p class="eyebrow">${p.brand} / ${p.category.toUpperCase()}</p><h1>${p.name}</h1><span class="detail-size">${p.size} · ${p.tag}</span><p class="detail-desc">${p.desc}</p><div class="detail-price">${money(p.price)}</div><div class="detail-actions"><button class="button button-dark" data-add="${p.id}">Добавить в корзину ↗</button></div><div class="detail-specs"><div><span>Тип кожи</span><b>${p.skin}</b></div><div><span>Способ применения</span><b>${p.use}</b></div><div><span>Категория</span><b>${p.category}</b></div></div><p class="product-source">Информация о товаре сверена с каталогом продавца или бренда. <a href="${p.source}" target="_blank" rel="noopener">Открыть источник ↗</a></p></div></div><div class="section-heading"><h2>Вам также <em>понравится</em></h2><a class="text-link" href="catalog.html">В каталог ↗</a></div><div class="product-grid">${products.filter(x=>x.id!==p.id).slice(0,4).map(card).join('')}</div>`;
  if(typeof translatePage==='function')translatePage(currentLang())
}
// Отображаем корзину и рассчитываем общую стоимость товаров.
function renderCart()
{
  const root=document.getElementById('cart-content');
  if(!root)return;
  const cart=getCart();
  if(!cart.length)
  {
    root.innerHTML=`<div class="empty-cart" style="grid-column:1/-1"><h2>В корзине пока пусто</h2><p class="muted">Самое время найти что-то приятное для своей кожи.</p><a class="button button-dark" href="catalog.html">Перейти в каталог ↗</a></div>`;
    if(typeof translatePage==='function')translatePage(currentLang());
    return
  }
  const total=cart.reduce((s,x)=>s+(products.find(p=>p.id===x.id)?.price||0)*x.qty,0);
  const user=getCurrentUser();
  root.innerHTML=`<div class="cart-list">${cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<article class="cart-item"><img src="${p.img}" alt="${p.name}" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85'"><div><h3><a href="product.html?id=${p.id}">$
  {
    p.name
  }
  </a></h3><p>$
  {
    p.size
  }
  · $
  {
    p.brand
  }
  </p><strong>$
  {
    money(p.price)
  }
  </strong></div><div class="quantity"><button data-qty="${p.id}" data-delta="-1" aria-label="Уменьшить количество">−</button><span>$
  {
    x.qty
  }
  </span><button data-qty="${p.id}" data-delta="1" aria-label="Увеличить количество">+</button></div><button class="remove-item" data-remove="${p.id}" aria-label="Удалить товар">×</button></article>`}).join('')}</div><aside class="cart-summary"><h3>Ваш заказ</h3><div class="summary-line"><span>Товары (${cart.reduce((s,x)=>s+x.qty,0)})</span><b>${money(total)}</b></div><div class="summary-line"><span>Доставка</span><b>${total>=3500?'Бесплатно':'от 300 ₽'}</b></div><div class="summary-line summary-total"><b>Итого</b><b>${money(total+(total>=3500?0:300))}</b></div>${user?`<button class="button button-dark full-button" id="checkout">Оформить заказ ↗</button><p class="checkout-user">Заказ оформляется от имени: <b>$
  {
    user.name||user.nickname
  }
  </b></p>`:`<a class="button button-dark full-button" href="login.html?next=cart">Войти для оформления заказа ↗</a><p class="checkout-user">Оформить заказ могут только авторизованные пользователи. Нет аккаунта? <a href="register.html">Зарегистрируйтесь</a>.</p>`}</aside>`;
  const checkout=document.getElementById('checkout');
  if(checkout)checkout.addEventListener('click',()=>
  {
    const u=getCurrentUser();if(!u)
    {
      location.href='login.html?next=cart';return
    }
    const orders=JSON.parse(storage.getItem('dermaeOrders')||'[]');orders.push(
    {
      date:new Date().toLocaleString('ru-RU'),items:cart,total:total+(total>=3500?0:300)
    }
    );storage.setItem('dermaeOrders',JSON.stringify(orders));alert('Спасибо! Заказ добавлен в историю покупок.');storage.removeItem('dermaeCart');updateCartCount();renderCart()
  }
  );
  if(typeof translatePage==='function')translatePage(currentLang())
}
document.addEventListener('click',e=>
{
  const q=e.target.closest('[data-qty]');if(q)
  {
    const c=getCart(),id=Number(q.dataset.qty),item=c.find(x=>x.id===id);item.qty+=Number(q.dataset.delta);saveCart(c.filter(x=>x.qty>0));renderCart()
  }
  const r=e.target.closest('[data-remove]');if(r)
  {
    saveCart(getCart().filter(x=>x.id!==Number(r.dataset.remove)));renderCart()
  }
}
);
function getCurrentUser()
{
  try
  {
    return JSON.parse(storage.getItem('dermaeUser')||'null')
  }
  catch
  {
    return null
  }
}
function setCurrentUser(user)
{
  storage.setItem('dermaeUser',JSON.stringify(user));
  updateHeaderAccount()
}
function updateHeaderAccount()
{
  const a=document.querySelector('.header .login-link');
  if(!a)return;
  const user=getCurrentUser();
  if(user)
  {
    a.href='account.html';
    a.classList.add('is-authenticated');
    a.textContent=user.nickname||user.name||'Кабинет';
    a.setAttribute('aria-label','Личный кабинет: '+(user.name||user.nickname||''));
    a.title=user.name||user.nickname||'Личный кабинет'
  }
  else
  {
    a.href='login.html';
    a.classList.remove('is-authenticated');
    a.textContent='Вход';
    a.setAttribute('aria-label','Вход в личный кабинет');
    a.title='Вход в личный кабинет'
  }
}
// Обрабатываем форму входа пользователя.
function initLogin()
{
  const form=document.getElementById('login-form');
  if(!form)return;
  form.addEventListener('submit',e=>
  {
    e.preventDefault();const email=form.elements.email.value.trim().toLowerCase(),password=form.elements.password.value;const users=JSON.parse(storage.getItem('dermaeUsers')||'[]');const user=users.find(u=>u.email.toLowerCase()===email&&u.password===password);const msg=document.getElementById('auth-message');if(!user)
    {
      msg.textContent='Не удалось войти. Проверьте e-mail и пароль или создайте аккаунт.';msg.hidden=false;if(typeof translatePage==='function')translatePage(currentLang());return
    }
    const session=
    {
      name:user.name,nickname:user.nickname,email:user.email
    }
    ;setCurrentUser(session);msg.textContent='Вы вошли. Перенаправляем в личный кабинет…';msg.hidden=false;if(typeof translatePage==='function')translatePage(currentLang());const next=new URLSearchParams(location.search).get('next');setTimeout(()=>location.href=next==='cart'?'cart.html':'account.html',350)
  }
  )
}
// Обрабатываем регистрацию нового пользователя.
function initRegister()
{
  const form=document.getElementById('register-form');
  if(!form)return;
  form.addEventListener('submit',e=>
  {
    e.preventDefault();const name=form.elements.name.value.trim(),nickname=form.elements.nickname.value.trim(),email=form.elements.email.value.trim().toLowerCase(),password=form.elements.password.value;const users=JSON.parse(storage.getItem('dermaeUsers')||'[]');const msg=document.getElementById('auth-message');if(users.some(u=>u.email.toLowerCase()===email))
    {
      msg.textContent='Пользователь с таким e-mail уже зарегистрирован. Перейдите на страницу входа.';msg.hidden=false;if(typeof translatePage==='function')translatePage(currentLang());return
    }
    const user=
    {
      name,nickname,email,password
    }
    ;users.push(user);storage.setItem('dermaeUsers',JSON.stringify(users));setCurrentUser(
    {
      name,nickname,email
    }
    );msg.textContent='Регистрация завершена. Добро пожаловать!';msg.hidden=false;if(typeof translatePage==='function')translatePage(currentLang());setTimeout(()=>location.href='account.html',500)
  }
  )
}
function initAccount()
{
  const root=document.getElementById('account-profile');
  if(!root)return;
  const user=getCurrentUser();
  if(!user)
  {
    root.innerHTML=`<section class="account-guest"><div class="profile-illustration guest-illustration"><span>DE</span></div><div><p class="eyebrow">ЛИЧНОЕ ПРОСТРАНСТВО</p><h2>Войдите в свой аккаунт</h2><p>Чтобы просматривать профиль, сохранять данные и оформлять заказы, войдите или создайте аккаунт.</p><div class="account-cta"><a class="button button-dark" href="login.html">Войти ↗</a><a class="button button-outline" href="register.html">Создать аккаунт</a></div></div></section>`;
    if(typeof translatePage==='function')translatePage(currentLang());
    return
  }
  const orders=JSON.parse(storage.getItem('dermaeOrders')||'[]');
  root.innerHTML=`<section class="profile-card"><div class="profile-top"><div class="profile-illustration"><span>${(user.nickname||user.name||'D').trim().slice(0,2).toUpperCase()}</span></div><div><p class="eyebrow">ВАШ ПРОФИЛЬ</p><h2>${user.name||user.nickname}</h2><p class="profile-nick">${user.nickname?'@'+user.nickname:user.email}</p><p class="profile-email">${user.email}</p></div></div><div class="profile-actions"><button class="button button-outline" id="logout">Выйти из аккаунта</button><a class="button button-dark" href="catalog.html">Продолжить покупки ↗</a></div></section><section class="profile-orders"><div class="section-heading"><div><p class="eyebrow">ИСТОРИЯ ПОКУПОК</p><h2>Мои <em>заказы</em></h2></div></div>${orders.length?orders.map((o,i)=>`<article class="order-row"><div><b>Заказ №$
  {
    i+1
  }
  </b><p>$
  {
    o.date
  }
  </p></div><strong>$
  {
    money(o.total)
  }
  </strong></article>`).join(''):'<p class="muted">Пока заказов нет. Ваши оформленные заказы появятся здесь.</p>'}</section>`;
  document.getElementById('logout').addEventListener('click',()=>
  {
    storage.removeItem('dermaeUser');updateHeaderAccount();location.href='login.html'
  }
  );
  if(typeof translatePage==='function')translatePage(currentLang())
}
function initFeedback()
{
  const form=document.getElementById('feedback-form');
  if(!form)return;
  const zone=document.getElementById('drop-zone'),
  file=document.getElementById('feedback-file'),
  label=document.getElementById('file-name');
  zone.addEventListener('click',()=>file.click());
  zone.addEventListener('keydown',e=>
  {
    if(e.key==='Enter'||e.key===' ')
    {
      e.preventDefault();file.click()
    }
  }
  );
  file.addEventListener('change',()=>label.textContent=file.files[0]?.name||'');
  ['dragenter',
  'dragover'].forEach(ev=>zone.addEventListener(ev,e=>
  {
    e.preventDefault();zone.classList.add('dragging')
  }
  ));
  ['dragleave',
  'drop'].forEach(ev=>zone.addEventListener(ev,e=>
  {
    e.preventDefault();zone.classList.remove('dragging')
  }
  ));
  zone.addEventListener('drop',e=>
  {
    const f=e.dataTransfer.files[0];if(f&&f.type.startsWith('image/'))
    {
      file.files=e.dataTransfer.files;label.textContent=f.name
    }
  }
  );
  form.addEventListener('submit',e=>
  {
    e.preventDefault();form.hidden=true;document.getElementById('feedback-success').hidden=false
  }
  )
}
document.querySelectorAll('form.newsletter-form').forEach(f=>f.addEventListener('submit',e=>
{
  e.preventDefault();alert(f.dataset.message);f.reset()
}
));
document.querySelectorAll('input,textarea').forEach(el=>
{
  el.addEventListener('focus',()=>el.classList.add('is-focused'));el.addEventListener('blur',()=>el.classList.remove('is-focused'))
}
);
/* PURIFICATION bilingual interface: Russian is the default, English can be selected at any time. */
const enText=
{
  'Бесплатная доставка от 3 500 ₽':'Free delivery on orders over 3,500 ₽',
  'Подбор ухода с заботой о вашей коже':'Thoughtful skincare selection',
  'аптечная косметика':'dermocosmetics',
  'Главная':'Home',
  'Каталог':'Shop',
  'О бренде':'Our story',
  'Контакты':'Contact',
  'Корзина':'Cart',
  'Личный кабинет':'My account',
  'Наверх ↑':'Back to top',
  'Бережный уход начинается':'Thoughtful skincare starts',
  'с правильного выбора.':'with the right choice.',
  'МАГАЗИН':'SHOP',
  'ИНФОРМАЦИЯ':'INFORMATION',
  'НА СВЯЗИ':'GET IN TOUCH',
  '© 2026 PURIFICATION. Все права защищены.':'© 2026 PURIFICATION. All rights reserved.',
  'Бережный уход начинается':'Thoughtful skincare starts',
  'Карточка товара — PURIFICATION':'Product — PURIFICATION',
  'О бренде — PURIFICATION':'Our story — PURIFICATION',
  'Контакты — PURIFICATION':'Contact — PURIFICATION',
  'Каталог — PURIFICATION':'Shop — PURIFICATION',
  'Личный кабинет — PURIFICATION':'My account — PURIFICATION',
  'Корзина — PURIFICATION':'Cart — PURIFICATION',
  'НАУЧНЫЙ ПОДХОД · БЕРЕЖНЫЙ УХОД':'SCIENCE-LED · GENTLE CARE',
  'Кожа любит':'Your skin loves',
  'заботу.':'being cared for.',
  'Аптечная косметика, которая помогает коже чувствовать себя комфортно. Подбирайте уход осознанно — каждый день.':'Dermocosmetics designed to keep your skin comfortable. Choose your skincare mindfully, every day.',
  'Перейти в каталог':'Explore the shop',
  'Только проверенные бренды и понятные составы':'Carefully selected brands and clear ingredients',
  'РИТУАЛ КАЖДЫЙ ДЕНЬ':'YOUR EVERYDAY RITUAL',
  'Меньше лишнего.':'Less, but better.',
  'Больше заботы.':'More thoughtful care.',
  'Оригинальная продукция':'Authentic products',
  'Уход по потребностям кожи':'Skincare for your needs',
  'Доставка по всей России':'Delivery across Russia',
  'Забота на каждом этапе':'Care at every step',
  'ВАШ УХОД НАЧИНАЕТСЯ ЗДЕСЬ':'YOUR SKINCARE STARTS HERE',
  'Найдите своё':'Find your',
  'средство':'essentials',
  'Весь каталог ↗':'View all products ↗',
  'Чистая основа':'A fresh start',
  'Гели, пенки и мицеллярная вода ↗':'Cleansers, foams and micellar water ↗',
  'Баланс влаги':'Moisture balance',
  'Кремы и сыворотки ↗':'Creams and serums ↗',
  'Каждый день':'Every day',
  'Солнцезащитный уход ↗':'Daily sun protection ↗',
  'ВЫБОР РЕДАКЦИИ':'EDITOR’S PICKS',
  'Любимые':'Our favourite',
  'средства':'products',
  'Смотреть все ↗':'See all ↗',
  'Уход — это не':'Skincare is not',
  'сложность. Это':'complicated. It is a',
  'ритуал.':'ritual.',
  'Мы верим в простые и последовательные решения. Очищение, увлажнение и защита — три шага, с которых начинается комфорт кожи.':'We believe in simple, consistent routines. Cleansing, hydration and protection are the three steps to comfortable skin.',
  'Узнать о нас ↗':'Discover our story ↗',
  'ПИСЬМА С ЗАБОТОЙ':'NOTES WITH CARE',
  'Немного полезного':'A little something',
  'для вашей кожи.':'for your skin.',
  'Ваш e-mail':'Your email',
  'Нажимая кнопку, вы соглашаетесь на обработку персональных данных.':'By subscribing, you agree to the processing of your personal data.',
  'ПОДБЕРИТЕ СВОЙ РИТУАЛ':'FIND YOUR ROUTINE',
  'Продуманный уход для разных потребностей кожи.':'Thoughtful skincare for different skin needs.',
  'ПОИСК ПО КАТАЛОГУ':'SEARCH THE SHOP',
  'КАТЕГОРИИ':'CATEGORIES',
  'БРЕНД':'BRAND',
  'Все бренды':'All brands',
  'Подробнее о товаре':'View product',
  'Все средства':'All products',
  'Очищение':'Cleansing',
  'Увлажнение':'Hydration',
  'Сыворотки':'Serums',
  'Защита SPF':'Sun protection',
  'Уход для тела':'Body care',
  'СОРТИРОВКА':'SORT BY',
  'Сначала популярные':'Featured first',
  'Сначала дешевле':'Price: low to high',
  'Сначала дороже':'Price: high to low',
  'Выберите категорию или воспользуйтесь поиском, чтобы найти подходящий продукт.':'Choose a category or use search to find the right product.',
  'Товары':'Products',
  'Цены указаны в рублях':'Prices are shown in Russian rubles',
  'По вашему запросу ничего не найдено. Попробуйте изменить поиск.':'No products found. Try changing your search.',
  'ВАШ ВЫБОР':'YOUR SELECTION',
  'покупок':'',
  'ВАШЕ ПРОСТРАНСТВО':'YOUR SPACE',
  'Личный':'My',
  'кабинет':'account',
  'Сохраняйте данные и следите за своими заказами.':'Save your details and keep track of your orders.',
  'Войти':'Sign in',
  'Создать аккаунт':'Create account',
  'Электронная почта':'Email address',
  'Пароль':'Password',
  'Войти в кабинет ↗':'Sign in ↗',
  'Данные профиля сохраняются в этом браузере.':'Profile details are saved in this browser.',
  'Ваше имя':'Your name',
  'Создать аккаунт ↗':'Create account ↗',
  'Добро пожаловать,':'Welcome,',
  '! Ваш аккаунт создан. Ваш e-mail:':'! Your account has been created. Your email:',
  'Здравствуйте,':'Hello,',
  '! Вы вошли в личный кабинет.':'! You are signed in to your account.',
  'Чтобы войти, сначала создайте аккаунт.':'Create an account before signing in.',
  'С возвращением,':'Welcome back,',
  'Ваш e-mail:':'Your email:',
  'Выйти':'Sign out',
  'НАША ФИЛОСОФИЯ':'OUR PHILOSOPHY',
  'Красота в':'Beauty through',
  'осознанной заботе.':'mindful care.',
  'PURIFICATION — пространство аптечной косметики, где в центре внимания не тренды, а комфорт и потребности кожи.':'PURIFICATION is a dermocosmetics space where skin comfort and needs matter more than trends.',
  'Осознанный выбор':'A thoughtful selection',
  'Собираем ассортимент так, чтобы было проще ориентироваться в ежедневном уходе.':'We curate our range to make everyday skincare easier to navigate.',
  'Понятный уход':'Skincare made clear',
  'Помогаем разобраться в назначении средств и подобрать комфортную рутину.':'We help you understand each product and build a comfortable routine.',
  'Внимание к деталям':'Attention to detail',
  'Ценим бережный подход, ясную информацию и удобный сервис.':'We value gentle care, clear information and convenient service.',
  '«Хороший уход — это не десять баночек. Это то, что подходит именно вам».':'“Good skincare is not ten jars. It is what works for you.”',
  'КОМАНДА PURIFICATION':'THE PURIFICATION TEAM',
  'НАЧНИТЕ С ПРОСТОГО':'START WITH THE ESSENTIALS',
  'Ваш ежедневный':'Your daily',
  'ритуал':'ritual',
  'Выбрать уход ↗':'Find your skincare ↗',
  'МЫ РЯДОМ':'HERE FOR YOU',
  'Давайте':'Let’s',
  'общаться.':'talk.',
  'ПОЧТА':'EMAIL',
  'РЕЖИМ РАБОТЫ':'OPENING HOURS',
  'Ежедневно':'Daily',
  'ОБРАТНАЯ СВЯЗЬ':'FEEDBACK',
  'Есть вопрос':'Have a',
  'или':'question',
  'замечание?':'or a suggestion?',
  'Напишите нам — будем рады обратной связи.':'Send us a message — we would love to hear from you.',
  'Имя':'Name',
  'Сообщение':'Message',
  'Перетащите файл сюда':'Drop a file here',
  'или нажмите, чтобы выбрать изображение (необязательно)':'or click to choose an image (optional)',
  'Отправить сообщение ↗':'Send message ↗',
  'Спасибо! Ваше сообщение подготовлено. Мы ценим вашу обратную связь.':'Thank you! Your message has been received. We appreciate your feedback.',
  'В корзине пока пусто':'Your cart is empty',
  'Самое время найти что-то приятное для своей кожи.':'Time to find something lovely for your skin.',
  'Перейти в каталог ↗':'Continue shopping ↗',
  'Ваш заказ':'Your order',
  'Доставка':'Delivery',
  'Бесплатно':'Free',
  'Итого':'Total',
  'Оформить заказ ↗':'Place order ↗',
  'Стоимость доставки рассчитывается автоматически.':'Delivery is calculated automatically.',
  'Спасибо! Заказ добавлен в историю покупок.':'Thank you! Your order has been added to your order history.',
  'Добавить в корзину ↗':'Add to cart ↗',
  'Добавить Увлажняющий крем Ceramide в корзину':'Add Ceramide Moisturising Cream to cart',
  'Добавить Мягкая пенка для умывания в корзину':'Add Gentle Cleansing Foam to cart',
  'Добавить Сыворотка с ниацинамидом в корзину':'Add Niacinamide Serum to cart',
  'Добавить Солнцезащитный флюид SPF 50+ в корзину':'Add SPF 50+ Sun Fluid to cart',
  'Добавить Восстанавливающий бальзам в корзину':'Add Restorative Balm to cart',
  'Добавить Мицеллярная вода в корзину':'Add Micellar Water to cart',
  'Добавить Крем-гель Aqua Comfort в корзину':'Add Aqua Comfort Cream Gel to cart',
  'Добавить Ночной концентрат в корзину':'Add Night Concentrate to cart',
  'Открыть меню':'Open menu',
  'Личный кабинет':'My account',
  'Уменьшить количество':'Decrease quantity',
  'Увеличить количество':'Increase quantity',
  'Удалить товар':'Remove item',
  'Ваше имя':'Your name',
  'name@example.com':'name@example.com',
  'Расскажите, чем можем помочь':'Tell us how we can help',
  'Ваш e-mail':'Your email',
  'Поиск по товарам':'Search products',
  'Поиск':'Search',
  'Например, крем или SPF':'For example, cream or SPF',
  'Сортировка товаров':'Sort products',
  'Не менее 6 символов':'At least 6 characters',
  'Как к вам обращаться':'What should we call you?',
  'Главное меню':'Main menu',
  'Подписаться':'Subscribe',
  'Личный кабинет':'My account',
  'Тип кожи':'Skin type',
  'Способ применения':'How to use',
  'Категория':'Category',
  'Вам также':'You may also',
  'понравится':'like',
  'В каталог ↗':'Back to shop ↗',
  'товар':'product',
  'товара':'products',
  'товаров':'products',
  'УВЛАЖНЕНИЕ':'HYDRATION',
  'ОЧИЩЕНИЕ':'CLEANSING',
  'СЫВОРОТКИ':'SERUMS',
  'ЗАЩИТА SPF':'SUN PROTECTION',
  'УХОД ДЛЯ ТЕЛА':'BODY CARE',
  'БЕСТСЕЛЛЕР':'BESTSELLER',
  'НА КАЖДЫЙ ДЕНЬ':'EVERYDAY ESSENTIAL',
  'ВЫБОР РЕДАКЦИИ':'EDITOR’S PICK',
  'БЕРЕЖНЫЙ УХОД':'GENTLE CARE',
  'МЯГКОЕ ОЧИЩЕНИЕ':'GENTLE CLEANSING',
  'ЛЁГКАЯ ТЕКСТУРА':'LIGHTWEIGHT',
  'НОВИНКА':'NEW ARRIVAL',
  'Увлажняющий крем Ceramide':'Ceramide Moisturising Cream',
  'Мягкая пенка для умывания':'Gentle Cleansing Foam',
  'Сыворотка с ниацинамидом':'Niacinamide Serum',
  'Солнцезащитный флюид SPF 50+':'SPF 50+ Sun Fluid',
  'Восстанавливающий бальзам':'Restorative Balm',
  'Мицеллярная вода':'Micellar Water',
  'Крем-гель Aqua Comfort':'Aqua Comfort Cream Gel',
  'Ночной концентрат':'Night Concentrate',
  'Сухая и нормальная':'Dry and normal',
  'Все типы кожи':'All skin types',
  'Комбинированная и жирная':'Combination and oily',
  'Сухая и чувствительная':'Dry and sensitive',
  'Нормальная и комбинированная':'Normal and combination',
  'Наносить на чистую кожу утром и вечером.':'Apply to clean skin morning and evening.',
  'Вспенить небольшое количество средства с водой, мягко помассировать лицо и смыть.':'Lather a small amount with water, gently massage onto the face and rinse.',
  'Наносить несколько капель на сухую кожу после очищения.':'Apply a few drops to dry skin after cleansing.',
  'Наносить достаточное количество перед выходом на солнце, обновлять в течение дня.':'Apply generously before sun exposure and reapply throughout the day.',
  'Распределить по чистой коже тела массажными движениями.':'Massage into clean body skin.',
  'Нанести на ватный диск и бережно очистить кожу.':'Apply to a cotton pad and gently cleanse the skin.',
  'Наносить утром и/или вечером на лицо и шею.':'Apply to the face and neck morning and/or evening.',
  'Использовать вечером после очищения, затем нанести крем.':'Use in the evening after cleansing, then apply moisturiser.',
  'Комфортный крем с церамидами для поддержания защитного барьера кожи. Помогает уменьшить ощущение сухости и сохранить мягкость.':'A comforting ceramide cream that supports the skin barrier, helps reduce dryness and keeps skin soft.',
  'Нежная пенка для ежедневного очищения. Удаляет загрязнения, не оставляя ощущения стянутости.':'A gentle daily cleansing foam that removes impurities without leaving skin feeling tight.',
  'Лёгкая сыворотка для ухода за кожей с неровным тоном и заметными порами. Комфортная текстура быстро распределяется.':'A lightweight serum for uneven skin tone and visible pores. Its comfortable texture spreads easily.',
  'Лёгкий солнцезащитный флюид для ежедневного использования. Завершает утренний уход и помогает защитить кожу от UV-излучения.':'A lightweight daily sun fluid. The final step in your morning routine, helping protect skin from UV rays.',
  'Питательный бальзам для сухих участков кожи. Подходит для регулярного ухода и помогает вернуть ощущение мягкости.':'A nourishing balm for dry areas. Suitable for regular use and helps restore a soft feel.',
  'Средство для деликатного удаления макияжа и повседневных загрязнений. Не требует интенсивного трения.':'A gentle way to remove makeup and everyday impurities without harsh rubbing.',
  'Лёгкий крем-гель для ежедневного увлажнения. Быстро впитывается и подходит в качестве основы под макияж.':'A lightweight daily moisturising gel-cream. Absorbs quickly and works well under makeup.',
  'Концентрированное средство для вечернего ухода. Дополняет базовую рутину и помогает поддерживать ухоженный вид кожи.':'A concentrated evening treatment that complements your routine and helps keep skin looking cared for.',
  'Тоник успокаивающий с пантенолом':'Soothing Panthenol Toner',
  'Крем для области вокруг глаз':'Eye Cream',
  'Пилинг-сыворотка с AHA':'AHA Peeling Serum',
  'Питательный крем для рук':'Nourishing Hand Cream',
  'Гель для душа мягкий':'Gentle Shower Gel',
  'Солнцезащитный крем для лица SPF 30':'SPF 30 Face Sunscreen',
  'Маска увлажняющая ночная':'Overnight Hydrating Mask',
  'УСПОКАИВАЮЩИЙ УХОД':'SOOTHING CARE',
  'ДЕЛИКАТНЫЙ УХОД':'DELICATE CARE',
  'ОБНОВЛЕНИЕ КОЖИ':'SKIN RENEWAL',
  'МЯГКОСТЬ КАЖДЫЙ ДЕНЬ':'EVERYDAY SOFTNESS',
  'ДЕЛИКАТНОЕ ОЧИЩЕНИЕ':'GENTLE CLEANSING',
  'ГОРОДСКАЯ ЗАЩИТА':'DAILY PROTECTION',
  'НОЧНОЙ УХОД':'OVERNIGHT CARE',
  'Чувствительная и нормальная':'Sensitive and normal',
  'Нанести на ватный диск или ладони и распределить по чистой коже.':'Apply to a cotton pad or palms and smooth over clean skin.',
  'Небольшое количество средства аккуратно распределить по орбитальной косточке.':'Gently apply a small amount around the orbital bone.',
  'Использовать вечером согласно инструкции производителя; днём применять SPF.':'Use in the evening as directed by the manufacturer; wear SPF during the day.',
  'Наносить на чистую кожу рук по мере необходимости.':'Apply to clean hands as needed.',
  'Нанести на влажную кожу, вспенить и тщательно смыть водой.':'Apply to wet skin, lather and rinse thoroughly.',
  'Наносить равномерно перед выходом на улицу, обновлять в течение дня.':'Apply evenly before going outdoors and reapply during the day.',
  'Нанести тонким слоем вечером в качестве завершающего этапа ухода.':'Apply a thin layer in the evening as the final step of your skincare routine.',
  'Лёгкий тоник завершает этап очищения, освежает кожу и помогает поддерживать ощущение комфорта.':'A lightweight toner completes cleansing, refreshes the skin and helps maintain comfort.',
  'Нежный крем для ежедневного ухода за тонкой кожей вокруг глаз. Лёгкая текстура комфортно распределяется.':'A gentle daily cream for the delicate eye area. Its lightweight texture spreads comfortably.',
  'Сыворотка с кислотами для ухода за тусклой кожей и неровной текстурой. Перед применением ознакомьтесь с рекомендациями производителя.':'An acid serum for dull skin and uneven texture. Read the manufacturer’s directions before use.',
  'Крем для ежедневного ухода за кожей рук. Помогает смягчить сухие участки и поддерживает комфорт.':'A daily hand cream that helps soften dry areas and maintain comfort.',
  'Мягкий гель для ежедневного очищения кожи тела. Легко смывается и подходит для регулярного применения.':'A gentle daily body wash that rinses easily and is suitable for regular use.',
  'Солнцезащитный крем для ежедневного ухода. Подходит для завершающего этапа утренней рутины.':'A daily sunscreen suitable as the final step in your morning routine.',
  'Ночная маска для дополнительного увлажняющего ухода. Помогает утром сохранить ощущение мягкости и комфорта.':'An overnight mask for extra hydration that helps skin feel soft and comfortable in the morning.',
  "Очищающий гель Effaclar для жирной кожи":"Effaclar Purifying Gel for Oily Skin",
  "Очищающий пенящийся гель для нормальной и жирной кожи":"Foaming Cleanser for Normal to Oily Skin",
  "Мицеллярная вода Sensibio H2O":"Sensibio H2O Micellar Water",
  "Гель-сыворотка Minéral 89":"Minéral 89 Hyaluronic Acid Serum",
  "Увлажняющий крем для сухой и очень сухой кожи":"Moisturising Cream for Dry to Very Dry Skin",
  "Крем-гель Effaclar Duo+M":"Effaclar Duo+M Corrective Gel-Cream",
  "Восстанавливающий бальзам Cicaplast B5+":"Cicaplast B5+ Repairing Balm",
  "Солнцезащитный флюид Anthelios UVMune 400 SPF 50+":"Anthelios UVMune 400 SPF 50+ Fluid",
  "Липидовосполняющий бальзам Lipikar AP+M":"Lipikar AP+M Triple-Repair Balm",
  "Увлажняющий очищающий крем-гель для нормальной и сухой кожи":"Hydrating Cleanser for Normal to Dry Skin",
  "Гель для умывания Normaderm Phytosolution":"Normaderm Phytosolution Purifying Gel",
  "Термальная вода Avène":"Avène Thermal Spring Water",
  "Термальная вода Eau Thermale":"Uriage Eau Thermale Water",
  "Сыворотка Hyalu B5":"Hyalu B5 Serum",
  "Восстанавливающий крем Cicalfate+":"Cicalfate+ Restorative Protective Cream",
  "Крем Liftactiv Collagen Specialist":"Liftactiv Collagen Specialist Cream",
  "Дневной крем Hyaluron-Filler SPF 15 для сухой кожи":"Hyaluron-Filler Day Cream SPF 15 for Dry Skin",
  "Сыворотка для кожи вокруг глаз Hyalu B5 Eye":"Hyalu B5 Eye Serum",
  "Минеральная маска с глиной для очищения пор":"Mineral Clay Pore-Cleansing Mask",
  "Солнцезащитный крем Photoderm SPF 50+":"Photoderm SPF 50+ Sunscreen",
  "Солнцезащитный флюид Capital Soleil UV-Age Daily SPF 50+":"Capital Soleil UV-Age Daily SPF 50+ Fluid",
  "Увлажняющий лосьон для сухой и очень сухой кожи":"Moisturising Lotion for Dry to Very Dry Skin",
  "Крем для тела Atoderm":"Atoderm Body Cream",
  "Успокаивающий тоник Toleriane":"Toleriane Soothing Toner",
  "Мицеллярная очищающая пенка Toleriane":"Toleriane Micellar Cleansing Foam",
  "Мицеллярная вода Toleriane":"Toleriane Micellar Water",
  "Гель-пилинг Mela B3":"Mela B3 Micro-Peeling Gel",
  "Концентрат Hyalu B5 Booster 5X":"Hyalu B5 Booster 5X Concentrate",
  "Крем-уход Mela B3 SPF 30":"Mela B3 SPF 30 Cream",
  "Мицеллярный гель Rosaliac":"Rosaliac Micellar Gel",
  "Очищение":"Cleansing",
  "Увлажнение":"Moisturising",
  "Сыворотки":"Serums",
  "Защита SPF":"Sun protection",
  "Уход для тела":"Body care",
  "Уход для глаз":"Eye care",
  "Термальная вода":"Thermal water",
  "ВХОД В АККАУНТ":"SIGN IN",
  "РЕГИСТРАЦИЯ":"CREATE ACCOUNT",
  "Фамилия и имя":"Full name",
  "Имя и фамилия":"Full name",
  "Никнейм":"Username",
  "Электронная почта":"Email address",
  "Пароль":"Password",
  "Войти в аккаунт":"Sign in",
  "Создать аккаунт":"Create account",
  "Нет аккаунта?":"Don’t have an account?",
  "Зарегистрироваться":"Create an account",
  "Уже есть аккаунт?":"Already have an account?",
  "Войти":"Sign in",
  "Мои заказы":"My orders",
  "Мой профиль":"My profile",
  "Оформить заказ могут только авторизованные пользователи.":"Only signed-in users can place an order.",
  "Зарегистрируйтесь":"Create an account",
  "Оформить заказ":"Place order",
  "История покупок":"Order history",
  "Войти в свой аккаунт":"Sign in to your account",
  "Чтобы просматривать профиль, сохранять данные и оформлять заказы, войдите или создайте аккаунт.":"Sign in or create an account to view your profile, save details and place orders.",
  "Пока заказов нет. Ваши оформленные заказы появятся здесь.":"No orders yet. Your placed orders will appear here.",
  "Выйти из аккаунта":"Sign out",
  "Ваш профиль":"Your profile",
  "Заказ оформляется от имени:":"Order placed by:",
  "Информация о товаре сверена с каталогом продавца или бренда.":"Product information was checked against the retailer or brand catalogue.",
  "Открыть источник ↗":"View source ↗",
  "Цены указаны в рублях":"Prices shown in RUB",
  "Не удалось войти. Проверьте e-mail и пароль или создайте аккаунт.":"Could not sign in. Check your email and password or create an account.",
  "Пользователь с таким e-mail уже зарегистрирован. Перейдите на страницу входа.":"An account with this email already exists. Please sign in.",
  "Регистрация завершена. Добро пожаловать!":"Registration complete. Welcome!",
  "Вы вошли. Перенаправляем в личный кабинет…":"You are signed in. Redirecting to your account…",
}
;
function currentLang()
{
  return storage.getItem('dermaeLang')||'ru'
}
function translateValue(value,lang)
{
  if(lang!=='en')return value;
  if(enText[value]!==undefined)return enText[value];
  let result=value;
  for(const [ru,en] of Object.entries(enText))
  {
    if(ru.length>3&&result.includes(ru))result=result.split(ru).join(en)
  }
  result=result.replace(/(\d+)\sмл/g,'$1 ml').replace(/^(\d+)\sтовар(?:а|ов)?$/,'$1 products').replace(/(\d+)\sтовар(?:а|ов)?/g,'$1 products');
  return result
}
// Меняем текст страницы в зависимости от выбранного языка.
function translatePage(lang)
{
  document.documentElement.lang=lang;
  document.querySelectorAll('title').forEach(el=>
  {
    if(!el.dataset.ruText)el.dataset.ruText=el.textContent;el.textContent=translateValue(el.dataset.ruText,lang)
  }
  );
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  let node;
  while(node=walker.nextNode())
  {
    if(node.parentElement?.id==='language-toggle')continue;
    if(!node._dermaeRu)node._dermaeRu=node.nodeValue;
    const original=node._dermaeRu;
    const translated=translateValue(original,lang);
    if(node.nodeValue!==translated)node.nodeValue=translated
  }
  document.querySelectorAll('input,textarea,button,a,img,[aria-label],[title]').forEach(el=>
  {
    ['placeholder','aria-label','title','alt'].forEach(attr=>
    {
      if(el.hasAttribute(attr))
      {
        const key='original'+attr.replace(/-([a-z])/g,(_,letter)=>letter.toUpperCase());if(!el.dataset[key])el.dataset[key]=el.getAttribute(attr);el.setAttribute(attr,translateValue(el.dataset[key],lang))
      }
    }
    )
  }
  );
  const toggle=document.getElementById('language-toggle');
  if(toggle)
  {
    toggle.innerHTML=lang==='ru'?'<span class="lang-active">RU</span><span class="lang-divider">/</span><span>EN</span>':'<span>RU</span><span class="lang-divider">/</span><span class="lang-active">EN</span>';
    toggle.setAttribute('aria-label',lang==='ru'?'Текущий язык: русский. Нажмите, чтобы переключить на английский':'Current language: English. Click to switch to Russian');
    toggle.title=lang==='ru'?'Текущий язык: Русский':'Current language: English'
  }
}
function setupLanguage()
{
  const header=document.querySelector('.header');
  if(!header)return;
  const actions=header.querySelector('.head-actions');
  if(actions&&!document.getElementById('language-toggle'))
  {
    const btn=document.createElement('button');
    btn.id='language-toggle';
    btn.className='language-toggle';
    btn.type='button';
    btn.innerHTML='<span class="lang-active">RU</span><span class="lang-divider">/</span><span>EN</span>';
    btn.setAttribute('aria-label','Текущий язык: русский. Нажмите, чтобы переключить на английский');
    btn.addEventListener('click',()=>
    {
      const next=currentLang()==='ru'?'en':'ru';storage.setItem('dermaeLang',next);translatePage(next)
    }
    );
    actions.insertBefore(btn,actions.querySelector('.menu-toggle'))
  }
  translatePage(currentLang());
}
updateCartCount();
updateHeaderAccount();
setupLanguage();
const featured=document.getElementById('featured-products');
if(featured)
{
  featured.innerHTML=products.slice(0,4).map(card).join('');
  if(typeof translatePage==='function')translatePage(currentLang())
}
initCatalog();
initProduct();
renderCart();
initAccount();
initLogin();
initRegister();
initFeedback();
