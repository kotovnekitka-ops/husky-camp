// Данные следующего выезда. Неизвестные значения остаются null.
// Цены указываются числом в рублях на человека за весь выезд.
export const camp = {
  dates: null,
  location: null,
  prices: {
    double: null,
    triple: null,
  },
  bookingUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc9_qR2DEUg2_H0HktgW9nssd72jWROF0GJM8o30jPxhoYt_A/viewform?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAafTbWJL31co7viDkai-pzjpTCQvVXqM1qYQSueFGtCoDLgjvs10oHv4hwLgWg_aem_d2zG1zdRpptQ-84tqCaBKQ",
  newsUrl: "https://t.me/cfhusky",
};

// Пример программы. Замените данные после согласования с организатором.
export const dayPrograms = {
  "training": [
    [
      "07:30",
      "Утренняя зарядка",
      "Начинаем день с движения."
    ],
    [
      "09:30",
      "Кроссфит и техника",
      "Тренировочный блок с тренерами."
    ],
    [
      "13:00",
      "Обед и свободное время",
      "Время восстановиться и отдохнуть."
    ],
    [
      "17:00",
      "Атлетика или гимнастика",
      "Работа над движениями по программе дня."
    ],
    [
      "20:00",
      "Вечер вместе",
      "Общение и внетренировочные активности."
    ]
  ],
  "rest": [
    [
      "Утро",
      "Спокойное начало дня",
      "Без основного тренировочного блока."
    ],
    [
      "День",
      "Отдых на природе",
      "Один день отдыха в середине кэмпа."
    ],
    [
      "Вечер",
      "Свободное время",
      "Время для себя и общения с командой."
    ]
  ]
};
