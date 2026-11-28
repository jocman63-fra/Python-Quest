import type { ReferenceSolution } from './reference-solutions.test-data'

export const mathReferenceSolutions: Record<string, ReferenceSolution> = {
  'math-numbers-order': { solution: 'resultat = 3 + 2 ** 3 * 2' },
  'math-numbers-parity': { solution: 'nombre = 24\npair = nombre % 2 == 0' },
  'math-numbers-divisors': {
    solution: 'n = 12\ndiviseurs = []\nfor candidat in range(1, n + 1):\n    if n % candidat == 0:\n        diviseurs.append(candidat)',
    variants: ['n = 12\ndiviseurs = [candidat for candidat in range(1, n + 1) if n % candidat == 0]'],
  },
  'math-numbers-debug-abs': { solution: 'variation = -8\nvaleur_absolue = abs(variation)\nassert valeur_absolue == 8' },
  'math-numbers-square-root': {
    solution: 'import math\ncarre = 144\nracine = math.sqrt(carre)\nprint(racine)',
    variants: ['import math\ncarre = 144\nracine = math.pow(carre, 0.5)\nprint(racine)'],
  },
  'math-numbers-prime': {
    solution: 'import math\ndef est_premier(n):\n    if n < 2:\n        return False\n    for diviseur in range(2, math.isqrt(n) + 1):\n        if n % diviseur == 0:\n            return False\n    return True',
    variants: ['import math\ndef est_premier(n):\n    return n >= 2 and all(n % d != 0 for d in range(2, math.isqrt(n) + 1))'],
  },
  'math-numbers-rounding-functions': {
    solution: 'import math\ninferieur = math.floor(3.7)\nsuperieur = math.ceil(3.2)\npi_arrondi = round(math.pi, 2)',
  },
  'math-numbers-boss': {
    solution: 'def partager(n, capacite):\n    return divmod(n, capacite)',
    variants: [
      'def partager(n, capacite):\n    return (n // capacite, n % capacite)',
      'def partager(n, capacite):\n    boites = n // capacite\n    reste = n - boites * capacite\n    return boites, reste',
    ],
  },
  'math-percentages-discount': {
    solution: 'import math\nprix = 80\ntaux = 15\nprix_final = prix * (1 - taux / 100)\nprint(prix_final)',
  },
  'math-percentages-coefficient': {
    solution: 'import math\ntaux = 20\ncoefficient = 1 + taux / 100',
    variants: ['import math\ntaux = 20\ncoefficient = (100 + taux) / 100'],
  },
  'math-percentages-successive': {
    solution: 'import math\nbudget = 100\nbudget_final = budget * (1 - 10 / 100) * (1 + 10 / 100)',
    variants: ['import math\nbudget = 100\nbudget_final = budget * 0.9 * 1.1'],
  },
  'math-percentages-debug-speed': {
    solution: 'import math\ndistance = 36\nduree = 3\nvitesse = distance / duree\nassert math.isclose(vitesse, 12, abs_tol=1e-9)',
  },
  'math-percentages-input': {
    solution: 'import math\ndistance = float(input())\nduree = float(input())\nvitesse = distance / duree\nprint(vitesse)',
  },
  'math-percentages-fstring': {
    solution: 'montant = 12.5\nmessage = f"Total : {montant} €"',
    variants: ['montant = 12.5\nmessage = "Total : " + str(montant) + " €"'],
  },
  'math-percentages-boss': {
    solution: 'import math\ndef evolution(montant, taux1, taux2):\n    return montant * (1 + taux1 / 100) * (1 + taux2 / 100)',
    variants: ['import math\ndef evolution(montant, taux1, taux2):\n    coefficient1 = 1 + taux1 / 100\n    coefficient2 = 1 + taux2 / 100\n    return montant * coefficient1 * coefficient2'],
  },
  'math-equations-candidate': { solution: 'x = 5\nest_solution = 3 * x + 5 == 20' },
  'math-equations-short': { solution: 'x = 4\nexpression = 2 * (x + 3)' },
  'math-equations-search': {
    solution: 'solutions = []\nfor x in range(-10, 11):\n    if 4 * x + 3 == 11:\n        solutions.append(x)',
    variants: ['solutions = [x for x in range(-10, 11) if 4 * x + 3 == 11]'],
  },
  'math-equations-debug-expression': {
    solution: 'x = 3\nresultat = 2 * x + 1\nassert resultat == 7',
  },
  'math-equations-solve': {
    solution: 'def resoudre(a, b):\n    if a == 0:\n        return None\n    return -b / a',
    variants: ['def resoudre(a, b):\n    return None if a == 0 else -b / a'],
  },
  'math-equations-identity': {
    solution: 'equivalent = True\nfor x in range(-3, 4):\n    if (x + 2) ** 2 != x ** 2 + 4 * x + 4:\n        equivalent = False',
    variants: ['equivalent = all((x + 2) ** 2 == x ** 2 + 4 * x + 4 for x in range(-3, 4))'],
  },
  'math-equations-factorisation': {
    solution: 'def difference_carres(x):\n    return x ** 2 - 9\n\nvalide = True\nfor x in range(-5, 6):\n    if difference_carres(x) != (x - 3) * (x + 3):\n        valide = False',
    variants: ['def difference_carres(x):\n    return (x - 3) * (x + 3)\nvalide = all(difference_carres(x) == x ** 2 - 9 for x in range(-5, 6))'],
  },
  'math-equations-boss': {
    solution: 'def solutions_entieres(a, b, c, borne):\n    solutions = []\n    for x in range(-borne, borne + 1):\n        if a * x + b == c:\n            solutions.append(x)\n    return solutions',
    variants: ['def solutions_entieres(a, b, c, borne):\n    return [x for x in range(-borne, borne + 1) if a * x + b == c]'],
  },
  'math-functions-affine': {
    solution: 'def f(x):\n    return 2 * x + 3',
    variants: ['def f(x):\n    image = 2 * x + 3\n    return image'],
  },
  'math-functions-table': {
    solution: 'images = []\nfor x in range(-5, 6):\n    images.append(2 * x + 3)',
    variants: ['images = [2 * x + 3 for x in range(-5, 6)]'],
  },
  'math-functions-debug-inverse': {
    solution: 'def inverse(x):\n    if x == 0:\n        return None\n    return 1 / x\nassert inverse(0) is None\nassert inverse(4) == 0.25',
  },
  'math-functions-sqrt-domain': {
    solution: 'import math\ndef racine(x):\n    if x < 0:\n        return None\n    return math.sqrt(x)',
    variants: ['import math\ndef racine(x):\n    return None if x < 0 else math.sqrt(x)'],
  },
  'math-functions-quadratic': {
    solution: 'abscisses = range(-5, 6)\nhauteurs = [-x ** 2 + 4 * x + 1 for x in abscisses]\nmaximum = max(hauteurs)\nposition_max = list(abscisses)[hauteurs.index(maximum)]',
    variants: ['abscisses = range(-5, 6)\nhauteurs = []\nfor x in abscisses:\n    hauteurs.append(-x ** 2 + 4 * x + 1)\nmaximum = max(hauteurs)\nposition_max = list(abscisses)[hauteurs.index(maximum)]'],
  },
  'math-functions-short': {
    solution: 'hauteurs = [2, 5, 3, 4]\nmaximum = max(hauteurs)',
    variants: ['hauteurs = [2, 5, 3, 4]\nmaximum = sorted(hauteurs)[-1]'],
  },
  'math-functions-boss': {
    solution: 'def moins_cher(a_fixe, a_unite, b_fixe, b_unite, x):\n    cout_a = a_fixe + a_unite * x\n    cout_b = b_fixe + b_unite * x\n    if cout_a < cout_b:\n        return "A"\n    if cout_b < cout_a:\n        return "B"\n    return "egal"',
    variants: ['def moins_cher(a_fixe, a_unite, b_fixe, b_unite, x):\n    cout_a, cout_b = a_fixe + a_unite * x, b_fixe + b_unite * x\n    return "A" if cout_a < cout_b else "B" if cout_b < cout_a else "egal"'],
  },
  'math-functions-lambda-bonus': {
    solution: 'double = lambda n: 2 * n',
    variants: ['double = lambda nombre: nombre + nombre'],
  },
  'math-geometry-midpoint': {
    solution: 'def milieu(A, B):\n    return ((A[0] + B[0]) / 2, (A[1] + B[1]) / 2)',
    variants: ['def milieu(A, B):\n    x = (A[0] + B[0]) / 2\n    y = (A[1] + B[1]) / 2\n    return x, y'],
  },
  'math-geometry-translation': {
    solution: 'point = (2, -1)\nvecteur = (3, 4)\nimage = (point[0] + vecteur[0], point[1] + vecteur[1])',
    variants: ['point = (2, -1)\nvecteur = (3, 4)\nx_image = point[0] + vecteur[0]\ny_image = point[1] + vecteur[1]\nimage = (x_image, y_image)'],
  },
  'math-geometry-distance': {
    solution: 'import math\ndef distance(A, B):\n    dx = B[0] - A[0]\n    dy = B[1] - A[1]\n    return math.sqrt(dx ** 2 + dy ** 2)',
    variants: ['import math\ndef distance(A, B):\n    return math.hypot(B[0] - A[0], B[1] - A[1])'],
  },
  'math-geometry-debug-alignment': {
    solution: 'A = (0, 0)\nB = (2, 2)\nC = (4, 4)\nalignes = (B[0] - A[0]) * (C[1] - A[1]) == (B[1] - A[1]) * (C[0] - A[0])\nassert alignes is True',
  },
  'math-geometry-parallel': {
    solution: 'def paralleles(a1, b1, a2, b2):\n    return a1 == a2',
    variants: ['def paralleles(a1, b1, a2, b2):\n    return (a1 - a2) == 0 and b1 != b2 or a1 == a2'],
  },
  'math-geometry-boss': {
    solution: 'def parallelogramme(A, B, C, D):\n    milieu_ac = ((A[0] + C[0]) / 2, (A[1] + C[1]) / 2)\n    milieu_bd = ((B[0] + D[0]) / 2, (B[1] + D[1]) / 2)\n    return milieu_ac == milieu_bd',
    variants: ['def parallelogramme(A, B, C, D):\n    return A[0] + C[0] == B[0] + D[0] and A[1] + C[1] == B[1] + D[1]'],
  },
  'math-statistics-mean': {
    solution: 'def moyenne(valeurs):\n    if not valeurs:\n        return None\n    return sum(valeurs) / len(valeurs)',
    variants: ['def moyenne(valeurs):\n    return None if len(valeurs) == 0 else sum(valeurs) / len(valeurs)'],
  },
  'math-statistics-frequency': {
    solution: 'succes = 12\nessais = 40\nfrequence = succes / essais',
    variants: ['succes = 12\nessais = 40\nfrequence = 0.01 * (100 * succes / essais)'],
  },
  'math-statistics-median': {
    solution: 'def mediane(valeurs):\n    if not valeurs:\n        return None\n    tries = sorted(valeurs)\n    milieu = len(tries) // 2\n    if len(tries) % 2 == 1:\n        return tries[milieu]\n    return (tries[milieu - 1] + tries[milieu]) / 2',
    variants: ['def mediane(valeurs):\n    t = sorted(valeurs)\n    n = len(t)\n    if n == 0:\n        return None\n    return t[n // 2] if n % 2 else (t[n // 2 - 1] + t[n // 2]) / 2'],
  },
  'math-statistics-debug-range': {
    solution: 'mesures = [1, 2, 3, 4]\ntotal = 0\nfor index in range(len(mesures)):\n    total += mesures[index]\nassert total == 10',
  },
  'math-statistics-quartiles': {
    solution: 'def quartiles(valeurs):\n    if not valeurs:\n        return None\n    tries = sorted(valeurs)\n    n = len(tries)\n    rang_q1 = (n + 3) // 4\n    rang_q3 = (3 * n + 3) // 4\n    return tries[rang_q1 - 1], tries[rang_q3 - 1]',
    variants: ['def quartiles(valeurs):\n    if len(valeurs) == 0:\n        return None\n    t = sorted(valeurs)\n    n = len(t)\n    return t[(n + 3) // 4 - 1], t[(3 * n + 3) // 4 - 1]'],
  },
  'math-statistics-weighted': {
    solution: 'valeurs = [12, 18]\neffectifs = [3, 2]\nmoyenne_ponderee = sum(valeur * effectif for valeur, effectif in zip(valeurs, effectifs)) / sum(effectifs)',
    variants: ['valeurs = [12, 18]\neffectifs = [3, 2]\ntotal_pondere = 0\nnombre_total = 0\nfor index in range(len(valeurs)):\n    total_pondere += valeurs[index] * effectifs[index]\n    nombre_total += effectifs[index]\nmoyenne_ponderee = total_pondere / nombre_total'],
  },
  'math-statistics-compare': {
    solution: 'serie_a = [4, 5, 6]\nserie_b = [2, 5, 8]\nmoyenne_a = sum(serie_a) / len(serie_a)\nmoyenne_b = sum(serie_b) / len(serie_b)\nmoyennes_egales = moyenne_a == moyenne_b\netendue_a = max(serie_a) - min(serie_a)\netendue_b = max(serie_b) - min(serie_b)\netendues_differentes = etendue_a != etendue_b',
    variants: ['serie_a = [4, 5, 6]\nserie_b = [2, 5, 8]\nmoyennes_egales = sum(serie_a) * len(serie_b) == sum(serie_b) * len(serie_a)\netendues_differentes = max(serie_a) - min(serie_a) != max(serie_b) - min(serie_b)'],
  },
  'math-statistics-boss': {
    solution: 'def bilan(donnees):\n    if not donnees:\n        return None\n    tries = sorted(donnees)\n    n = len(tries)\n    milieu = n // 2\n    if n % 2:\n        mediane = tries[milieu]\n    else:\n        mediane = (tries[milieu - 1] + tries[milieu]) / 2\n    return {"moyenne": sum(tries) / n, "mediane": mediane, "minimum": min(tries), "maximum": max(tries), "etendue": max(tries) - min(tries)}',
    variants: ['def bilan(donnees):\n    if len(donnees) == 0:\n        return None\n    n = len(donnees)\n    t = sorted(donnees)\n    m = t[n // 2] if n % 2 else (t[n // 2 - 1] + t[n // 2]) / 2\n    return dict(moyenne=sum(t) / n, mediane=m, minimum=min(t), maximum=max(t), etendue=max(t) - min(t))'],
  },
  'math-probability-frequency': {
    solution: 'def frequence(resultats, cible):\n    if not resultats:\n        return None\n    return resultats.count(cible) / len(resultats)',
    variants: ['def frequence(resultats, cible):\n    n = len(resultats)\n    if n == 0:\n        return None\n    return sum(1 for valeur in resultats if valeur == cible) / n'],
  },
  'math-probability-prediction': {
    solution: 'succes = 48\nessais = 100\nfrequence = succes / essais',
    variants: ['succes = 48\nessais = 100\nfrequence = 0.48'],
  },
  'math-probability-dice': {
    solution: 'import math\nfavorables = 0\nfor de1 in range(1, 7):\n    for de2 in range(1, 7):\n        if de1 + de2 == 7:\n            favorables += 1\nproba = favorables / 36',
    variants: ['import math\nissues = [(a, b) for a in range(1, 7) for b in range(1, 7)]\nproba = sum(1 for a, b in issues if a + b == 7) / len(issues)'],
  },
  'math-probability-debug-bound': {
    solution: 'import random\nrandom.seed(12)\nface = random.randint(1, 6)\nassert 1 <= face <= 6',
  },
  'math-probability-simulate': {
    solution: 'import random\nrandom.seed(17)\nlancers = [random.randint(0, 1) for _ in range(100)]\nfrequence_pile = sum(lancers) / len(lancers)',
    variants: ['import random\nrandom.seed(17)\nsucces = 0\nfor _ in range(100):\n    succes += random.choice([0, 1])\nfrequence_pile = succes / 100'],
  },
  'math-probability-boss': {
    solution: 'import random\ndef estimer_pile(nombre_essais, graine):\n    if nombre_essais <= 0:\n        return None\n    random.seed(graine)\n    succes = 0\n    for _ in range(nombre_essais):\n        succes += random.randint(0, 1)\n    return succes / nombre_essais',
    variants: ['import random\ndef estimer_pile(nombre_essais, graine):\n    if nombre_essais <= 0:\n        return None\n    random.seed(graine)\n    lancers = [random.choice((0, 1)) for _ in range(nombre_essais)]\n    return sum(lancers) / len(lancers)'],
  },
}
