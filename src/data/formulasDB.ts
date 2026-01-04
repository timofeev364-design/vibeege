export type FormulaItem = {
    latex: string
    note?: string
    tags?: string[]
}

export type FormulaTopic = {
    title: string
    items: FormulaItem[]
}

export const formulasDB: Record<string, FormulaTopic> = {
    "1": {
        title: "Планиметрия: Треугольники и четырехугольники",
        items: [
            { latex: "S = \\frac{1}{2}ah", note: "Площадь треугольника через основание и высоту" },
            { latex: "S = \\sqrt{p(p-a)(p-b)(p-c)}", note: "Формула Герона" },
            { latex: "c^2 = a^2 + b^2", note: "Теорема Пифагора" },
            { latex: "S = ab \\sin \\alpha", note: "Площадь параллелограмма" }
        ]
    },
    "2": {
        title: "Векторы",
        items: [
            { latex: "\\vec{a} \\cdot \\vec{b} = |\\vec{a}| |\\vec{b}| \\cos \\alpha", note: "Скалярное произведение" },
            { latex: "|\\vec{a}| = \\sqrt{x^2 + y^2}", note: "Длина вектора" }
        ]
    },
    "3": {
        title: "Стереометрия: Объемы и площади",
        items: [
            { latex: "V = S_{ocH} h", note: "Объем призмы/цилиндра" },
            { latex: "V = \\frac{1}{3} S_{ocH} h", note: "Объем пирамиды/конуса" },
            { latex: "S = 4\\pi R^2", note: "Площадь сферы" },
            { latex: "V = \\frac{4}{3}\\pi R^3", note: "Объем шара" }
        ]
    },
    "4": {
        title: "Вероятность (простая)",
        items: [
            { latex: "P(A) = \\frac{m}{n}", note: "Классическое определение вероятности" }
        ]
    },
    "5": {
        title: "Вероятность (сложная)",
        items: [
            { latex: "P(A+B) = P(A) + P(B) - P(AB)", note: "Сумма вероятностей" },
            { latex: "P(AB) = P(A) \\cdot P(B)", note: "Произведение независимых событий" }
        ]
    },
    "6": {
        title: "Уравнения",
        items: [
            { latex: "ax^2 + bx + c = 0", note: "Квадратное уравнение" },
            { latex: "x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}", note: "Корни квадратного уравнения" },
            { latex: "\\log_a b = c \\iff a^c = b", note: "Определение логарифма" }
        ]
    },
    "7": {
        title: "Вычисления и преобразования",
        items: [
            { latex: "\\sin^2 \\alpha + \\cos^2 \\alpha = 1", note: "Основное тригонометрическое тождество" },
            { latex: "a^{\\frac{m}{n}} = \\sqrt[n]{a^m}", note: "Степень с рациональным показателем" }
        ]
    },
    "8": {
        title: "Производная (график)",
        items: [
            { latex: "f'(x_0) = \\tan \\alpha = k", note: "Геометрический смысл производной" },
            { latex: "f'(x) > 0 \\implies f(x) \\nearrow", note: "Возрастание функции" }
        ]
    },
    "9": {
        title: "Текстовые задачи",
        items: [
            { latex: "S = vt", note: "Путь, скорость, время" },
            { latex: "A = pt", note: "Работа, производительность, время" }
        ]
    },
    "10": {
        title: "Графики функций",
        items: [
            { latex: "y = kx + b", note: "Линейная функция" },
            { latex: "y = ax^2 + bx + c", note: "Парабола" },
            { latex: "y = \\frac{k}{x}", note: "Гипербола" }
        ]
    },
    "11": {
        title: "Производная (вычисления)",
        items: [
            { latex: "(x^n)' = nx^{n-1}", note: "Производная степнной функции" },
            { latex: "(\\sin x)' = \\cos x", note: "Производная синуса" },
            { latex: "(uv)' = u'v + uv'", note: "Производная произведения" }
        ]
    },
    "12": {
        title: "Формулы для №12 (Исследование функции)",
        items: [
            { latex: "y_{min/max} \\text{ at } y'=0", note: "Точки экстремума" }
        ]
    }
}
