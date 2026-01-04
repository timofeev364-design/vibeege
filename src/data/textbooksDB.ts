export type TextbookType = 'pdf' | 'video' | 'article'
export type TextbookLevel = 'newbie' | 'mid' | 'pro'

export type TextbookItem = {
    id: string
    title: string
    description: string
    level: TextbookLevel
    type: TextbookType
    url: string
    tags: string[]
}

export const textbooksDB: TextbookItem[] = [
    {
        id: 'tb1',
        title: "Основы тригонометрии за 30 минут",
        description: "Быстрый старт для тех, кто забыл, что такое синус и косинус. Идеально для начала.",
        level: 'newbie',
        type: 'video',
        url: '#',
        tags: ['тригонометрия', 'основы']
    },
    {
        id: 'tb2',
        title: "Шпаргалка: Все формулы площадей",
        description: "Компактный PDF со всеми формулами площадей фигур, встречающихся в ЕГЭ.",
        level: 'newbie',
        type: 'pdf',
        url: '#',
        tags: ['планиметрия', 'геометрия', 'шпаргалка']
    },
    {
        id: 'tb3',
        title: "Метод рационализации неравенств",
        description: "Подробный разбор метода рационализации для №14 (бывш. №15).",
        level: 'mid',
        type: 'article',
        url: '#',
        tags: ['алгебра', 'неравенства', '№14']
    },
    {
        id: 'tb4',
        title: "Параметры с нуля: Графический метод",
        description: "Как решать задачи с параметром (№17) используя графики.",
        level: 'mid',
        type: 'video',
        url: '#',
        tags: ['параметр', '№17', 'графики']
    },
    {
        id: 'tb5',
        title: "Стереометрия: Метод координат",
        description: "Элегантное решение задач №13 через векторы и координаты.",
        level: 'pro',
        type: 'pdf',
        url: '#',
        tags: ['стереометрия', 'векторы', '№13']
    },
    {
        id: 'tb6',
        title: "Теория чисел: Делимость и остатки",
        description: "Глубокое погружение в задачу №18. Основные теоремы и приемы.",
        level: 'pro',
        type: 'article',
        url: '#',
        tags: ['теория чисел', '№18']
    },
    {
        id: 'tb7',
        title: "Экономические задачи: Аннуитетные платежи",
        description: "Разбор схемы аннуитетных платежей для задачи №15.",
        level: 'mid',
        type: 'video',
        url: '#',
        tags: ['экономика', '№15']
    },
    {
        id: 'tb8',
        title: "Все о логарифмах",
        description: "Свойства логарифмов, ограничения ОДЗ и методы решения уравнений.",
        level: 'newbie',
        type: 'article',
        url: '#',
        tags: ['алгебра', 'логарифмы']
    },
    {
        id: 'tb9',
        title: "Геометрия: Окружность и треугольник",
        description: "Свойста вписанных и описанных окружностей. То, что часто забывают.",
        level: 'mid',
        type: 'pdf',
        url: '#',
        tags: ['геометрия', 'планиметрия']
    },
    {
        id: 'tb10',
        title: "Лайфхаки для первой части",
        description: "Как решать первую часть за 15 минут без ошибок.",
        level: 'newbie',
        type: 'video',
        url: '#',
        tags: ['лайфхаки', 'тест']
    },
    {
        id: 'tb11',
        title: "Производная: Сложные случаи",
        description: "Разбор сложных задач на производную и первообразную.",
        level: 'pro',
        type: 'article',
        url: '#',
        tags: ['анализ', 'производная']
    },
    {
        id: 'tb12',
        title: "Теория вероятностей: Бернулли",
        description: "Схема Бернулли и как её применять в задаче №5.",
        level: 'mid',
        type: 'pdf',
        url: '#',
        tags: ['вероятность']
    }
]
