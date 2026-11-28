import { mathCourseSheets } from './math-course-sheets'
import { pythonCourseSheets } from './python-course-sheets'

export interface CourseCheck {
  question: string
  choices: string[]
  answer: number
  explanation: string
}

export interface CourseSheet {
  id: string
  worldId: string
  skill: string
  title: string
  purpose: string
  concept: string
  syntax: string
  exampleCode: string
  explanation: string
  commonMistake: string
  takeaway: string
  check: CourseCheck
  estimatedMinutes: number
}

export interface CoursePage {
  id: string
  worldId: string
  title: string
  subtitle: string
  goal: string
  concept: string
  syntax: string
  exampleCode: string
  explanation: string
  commonMistake: string
  takeaway: string
  check: CourseCheck
}

export const coursePages: CoursePage[] = [
  {
    id: 'course-pix-awakening',
    worldId: 'pix-awakening',
    title: 'Remettre PIX en route',
    subtitle: 'Afficher · nommer · calculer',
    goal: 'Apprendre à donner une instruction, mémoriser une information et manipuler du texte ou des nombres.',
    concept: 'Python exécute les instructions dans l’ordre. Une variable associe un nom à une valeur.',
    syntax: 'print(valeur)\nenergie = 12\nmessage = "Signal"',
    exampleCode: 'nom = "Mina"\nprint("Bienvenue, " + nom)',
    explanation: 'Les guillemets délimitent le texte. Le signe = affecte une valeur à un nom; print() affiche le résultat.',
    commonMistake: 'Écrire Print avec une majuscule, oublier les guillemets ou confondre = avec une comparaison.',
    takeaway: 'Teste une instruction à la fois et vérifie exactement ce qui s’affiche.',
    check: { question: 'Quel appel affiche le texte Salut ?', choices: ['print("Salut")', 'Print("Salut")', 'print Salut'], answer: 0, explanation: 'print s’écrit en minuscules et reçoit son argument entre parenthèses.' },
  },
  {
    id: 'course-security-gate',
    worldId: 'security-gate',
    title: 'Comprendre les conditions',
    subtitle: 'if · elif · else · comparaisons',
    goal: 'Choisir une action selon un test vrai ou faux.',
    concept: 'Une condition est une expression booléenne. Python exécute le premier bloc dont le test est vrai.',
    syntax: 'if condition:\n    instruction\nelif autre_condition:\n    instruction\nelse:\n    instruction',
    exampleCode: 'temperature = 18\nif temperature < 10:\n    print("froid")\nelse:\n    print("doux")',
    explanation: 'Les deux-points ouvrent un bloc et l’indentation indique quelles instructions lui appartiennent.',
    commonMistake: 'Utiliser = au lieu de == pour comparer, ou oublier les deux-points et l’indentation.',
    takeaway: 'Évalue d’abord le test, puis suis une seule branche.',
    check: { question: 'Quel opérateur teste l’égalité ?', choices: ['=', '==', '=>'], answer: 1, explanation: '= affecte une valeur; == compare deux valeurs.' },
  },
  {
    id: 'course-time-loop',
    worldId: 'time-loop',
    title: 'Répéter sans se perdre',
    subtitle: 'for · range · while',
    goal: 'Choisir une boucle connue à l’avance ou une répétition liée à une condition.',
    concept: 'for parcourt une séquence; while recommence tant que son test reste vrai.',
    syntax: 'for index in range(3):\n    instruction\nwhile condition:\n    instruction',
    exampleCode: 'for etape in range(1, 4):\n    print("point", etape)',
    explanation: 'range(1, 4) produit 1, 2 et 3. Dans une boucle while, fais évoluer la condition pour arrêter la répétition.',
    commonMistake: 'Oublier que la borne finale de range() est exclue ou créer une boucle while infinie.',
    takeaway: 'Vérifie le nombre de tours et la condition d’arrêt avant d’exécuter.',
    check: { question: 'Combien de valeurs donne range(2, 5) ?', choices: ['2', '3', '5'], answer: 1, explanation: 'Les valeurs sont 2, 3 et 4 : la borne 5 est exclue.' },
  },
  {
    id: 'course-pix-workshop',
    worldId: 'pix-workshop',
    title: 'Fabriquer des fonctions',
    subtitle: 'def · paramètres · return',
    goal: 'Regrouper un calcul réutilisable dans une fonction.',
    concept: 'Une fonction reçoit éventuellement des paramètres et renvoie un résultat avec return.',
    syntax: 'def convertir(valeur):\n    resultat = valeur * 2\n    return resultat',
    exampleCode: 'def aire_rectangle(longueur, largeur):\n    return longueur * largeur\nprint(aire_rectangle(4, 3))',
    explanation: 'Le corps est indenté. return transmet une valeur à l’appelant; print() ne fait qu’afficher.',
    commonMistake: 'Oublier l’indentation, confondre return et print, ou ne pas utiliser un paramètre.',
    takeaway: 'Teste la fonction avec plusieurs entrées, y compris une valeur limite.',
    check: { question: 'Que fait return dans une fonction ?', choices: ['Affiche toujours le résultat', 'Renvoie une valeur à l’appelant', 'Répète la fonction'], answer: 1, explanation: 'La valeur renvoyée peut être enregistrée, comparée ou réutilisée.' },
  },
  {
    id: 'course-space-cargo',
    worldId: 'space-cargo',
    title: 'Organiser les collections',
    subtitle: 'listes · dictionnaires · parcours',
    goal: 'Stocker plusieurs valeurs et choisir une structure qui correspond aux données.',
    concept: 'Une liste est ordonnée et modifiable; un dictionnaire associe des clés à des valeurs.',
    syntax: 'couleurs = ["bleu", "or"]\ncouleurs.append("vert")\nobjet = {"nom": "carte", "poids": 2}',
    exampleCode: 'outils = ["boussole", "lampe"]\noutils.append("corde")\nprint(len(outils))',
    explanation: 'Les indices de liste commencent à zéro. Une clé de dictionnaire permet de retrouver une valeur par son nom.',
    commonMistake: 'Lire un index qui n’existe pas ou confondre les crochets d’une liste et les clés d’un dictionnaire.',
    takeaway: 'Choisis liste pour un ordre, dictionnaire pour des champs nommés.',
    check: { question: 'Quel index désigne le premier élément d’une liste ?', choices: ['0', '1', '-1'], answer: 0, explanation: 'L’indexation Python commence à zéro.' },
  },
  {
    id: 'course-mars-mission',
    worldId: 'mars-mission',
    title: 'Assembler les outils de PIX',
    subtitle: 'Intégrer · tester · expliquer',
    goal: 'Combiner variables, conditions, boucles, fonctions et collections dans un programme lisible.',
    concept: 'Un problème complexe devient plus simple quand on sépare les données, le calcul et la décision.',
    syntax: 'def analyser(valeurs):\n    total = sum(valeurs)\n    return total',
    exampleCode: 'mesures = [12, 15, 13]\nmoyenne = sum(mesures) / len(mesures)\nprint(round(moyenne, 1))',
    explanation: 'Écris une partie à la fois, puis teste avec plusieurs cas. Une solution peut être correcte sans ressembler à un exemple.',
    commonMistake: 'Écrire tout le programme d’un coup sans vérifier les valeurs intermédiaires.',
    takeaway: 'Construis, exécute, observe et ajuste : les essais font partie de la méthode.',
    check: { question: 'Quelle démarche aide le plus à trouver un défaut ?', choices: ['Tester plusieurs cas simples', 'Copier tout le code sans le lire', 'Supprimer les tests'], answer: 0, explanation: 'Des tests ciblés rendent l’origine d’un problème plus facile à repérer.' },
  },
  {
    id: 'course-math-numbers',
    worldId: 'math-numbers',
    title: 'Calculer avec des nombres',
    subtitle: 'opérateurs · reste · précision',
    goal: 'Traduire un calcul en expressions Python et contrôler son résultat.',
    concept: 'Python suit les priorités opératoires; // donne le quotient entier et % le reste.',
    syntax: 'quotient = 17 // 5\nreste = 17 % 5\npuissance = 2 ** 3',
    exampleCode: 'distance = 28\npaquets = distance // 6\nprint(paquets, distance % 6)',
    explanation: 'Les puissances sont évaluées avant les multiplications et divisions, puis les additions. Utilise math.isclose pour comparer certains décimaux.',
    commonMistake: 'Confondre / et // ou supposer qu’un calcul décimal est toujours représenté exactement.',
    takeaway: 'Écris le calcul par étapes et vérifie unités et ordre de grandeur.',
    check: { question: 'Que vaut 17 % 5 ?', choices: ['3', '2', '0'], answer: 1, explanation: 'Trois groupes de cinq font 15; il reste 2.' },
  },
  {
    id: 'course-math-percentages',
    worldId: 'math-percentages',
    title: 'Modéliser une évolution',
    subtitle: 'pourcentages · entrées · affichage',
    goal: 'Transformer une situation en calculs réutilisables et interpréter le résultat.',
    concept: 'Une hausse de t % multiplie par 1 + t/100; une baisse multiplie par 1 - t/100.',
    syntax: 'coefficient = 1 + taux / 100\nnouveau = valeur * coefficient',
    exampleCode: 'prix = 40\nhausse = 5\nprint(prix * (1 + hausse / 100))',
    explanation: 'Une variation se calcule sur la valeur courante. Deux variations successives s’appliquent l’une après l’autre.',
    commonMistake: 'Additionner directement deux taux successifs au lieu de multiplier les coefficients.',
    takeaway: 'Identifie la valeur initiale, le taux et le sens de variation.',
    check: { question: 'Le coefficient correspondant à une hausse de 8 % est…', choices: ['0.08', '1.08', '8.8'], answer: 1, explanation: 'Une hausse conserve 100 % de la valeur et ajoute 8 %.' },
  },
  {
    id: 'course-math-equations',
    worldId: 'math-equations',
    title: 'Tester une équation',
    subtitle: 'substitution · égalité · recherche',
    goal: 'Remplacer une inconnue par une valeur puis chercher les solutions de façon organisée.',
    concept: 'En Python, == teste une égalité; une boucle peut parcourir des candidats.',
    syntax: 'est_solution = 3 * x + 2 == 14\nfor x in range(-5, 6):\n    ...',
    exampleCode: 'solutions = []\nfor n in range(-4, 5):\n    if n * n == 9:\n        solutions.append(n)\nprint(solutions)',
    explanation: 'Une recherche par essais est utile sur un intervalle fini; vérifie ensuite chaque valeur trouvée dans l’expression initiale.',
    commonMistake: 'Employer = dans une comparaison ou oublier la borne finale de range().',
    takeaway: 'Teste l’égalité avec == et vérifie chaque solution.',
    check: { question: 'Quel opérateur vérifie si x vaut 4 ?', choices: ['x = 4', 'x == 4', 'x := 4'], answer: 1, explanation: '== compare les deux côtés sans modifier x.' },
  },
  {
    id: 'course-math-functions',
    worldId: 'math-functions',
    title: 'Étudier une fonction',
    subtitle: 'images · antécédents · programme',
    goal: 'Calculer des images, comparer des valeurs et représenter une règle par une fonction Python.',
    concept: 'Une fonction associe une sortie à une entrée; une liste de valeurs permet d’étudier plusieurs cas.',
    syntax: 'def f(x):\n    return 2 * x + 1',
    exampleCode: 'def cout(distance):\n    return 3 * distance + 2\nprint(cout(5))',
    explanation: 'Une image se calcule en remplaçant l’entrée. Pour chercher un antécédent, teste ou résous l’équation correspondante.',
    commonMistake: 'Afficher au lieu de renvoyer la valeur ou confondre l’image avec l’antécédent.',
    takeaway: 'Vérifie une règle sur plusieurs entrées connues.',
    check: { question: 'Dans f(x) = 2x + 1, que vaut f(3) ?', choices: ['6', '7', '4'], answer: 1, explanation: 'Remplace x par 3 : 2 × 3 + 1 = 7.' },
  },
  {
    id: 'course-math-geometry',
    worldId: 'math-geometry',
    title: 'Calculer dans le plan',
    subtitle: 'coordonnées · distance · alignement',
    goal: 'Utiliser les coordonnées pour calculer des milieux, distances et propriétés géométriques.',
    concept: 'Une coordonnée est une paire de nombres; la distance utilise les écarts horizontaux et verticaux.',
    syntax: 'milieu_x = (x1 + x2) / 2\ndistance = ((x2-x1)**2 + (y2-y1)**2) ** 0.5',
    exampleCode: 'point_a = (1, 2)\npoint_b = (4, 6)\nprint(point_b[0] - point_a[0])',
    explanation: 'Les indices d’un tuple permettent de lire x puis y. La racine carrée peut s’écrire avec math.sqrt().',
    commonMistake: 'Inverser x et y ou oublier de mettre les écarts au carré avant la somme.',
    takeaway: 'Écris séparément les coordonnées et chaque étape du calcul.',
    check: { question: 'Quelle coordonnée lit point[1] dans (3, 8) ?', choices: ['3', '8', '1'], answer: 1, explanation: 'Le premier élément est à l’index 0, le second à l’index 1.' },
  },
  {
    id: 'course-math-statistics',
    worldId: 'math-statistics',
    title: 'Résumer des données',
    subtitle: 'moyenne · médiane · étendue',
    goal: 'Choisir un indicateur adapté et vérifier ce qu’il dit d’une série.',
    concept: 'La moyenne utilise toutes les valeurs; la médiane partage une série ordonnée en deux groupes.',
    syntax: 'moyenne = sum(valeurs) / len(valeurs)\netendue = max(valeurs) - min(valeurs)',
    exampleCode: 'temps = [8, 9, 10, 13]\nprint(sum(temps) / len(temps))',
    explanation: 'Trie les données pour chercher une médiane. Une série vide doit être traitée avant d’appeler min(), max() ou len() dans une division.',
    commonMistake: 'Confondre médiane et moyenne ou oublier le cas d’une liste vide.',
    takeaway: 'Regarde la série et son contexte avant de choisir un indicateur.',
    check: { question: 'Quelle instruction additionne les valeurs de notes ?', choices: ['sum(notes)', 'len(notes)', 'max(notes)'], answer: 0, explanation: 'sum() additionne les éléments d’une collection numérique.' },
  },
  {
    id: 'course-math-probability',
    worldId: 'math-probability',
    title: 'Explorer le hasard',
    subtitle: 'fréquences · simulations · estimation',
    goal: 'Simuler une expérience, calculer une fréquence et interpréter une estimation.',
    concept: 'Une fréquence observée est le nombre de succès divisé par le nombre d’essais.',
    syntax: 'frequence = succes / essais\nimport random\nresultat = random.randint(1, 6)',
    exampleCode: 'lancers = [1, 4, 2, 4, 6]\nfrequence = lancers.count(4) / len(lancers)\nprint(frequence)',
    explanation: 'Une graine rend une simulation reproductible. Une fréquence simulée est une estimation, pas une certitude.',
    commonMistake: 'Oublier que randint inclut ses deux bornes ou diviser par zéro quand il n’y a aucun essai.',
    takeaway: 'Vérifie le nombre d’essais, les bornes et le sens de la fréquence.',
    check: { question: '12 succès sur 20 essais donnent une fréquence de…', choices: ['0.6', '6', '0.12'], answer: 0, explanation: 'La fréquence vaut 12 / 20 = 0,6.' },
  },
]

export interface SkillLesson extends Omit<CoursePage, 'worldId' | 'subtitle'> {
  skill: string
  worldId: string
  subtitle: string
}

export const skillLessons: SkillLesson[] = [
  { ...coursePages[0], id: 'python-foundations', skill: 'python-foundations' },
  { ...coursePages[1], id: 'python-conditions', skill: 'python-conditions' },
  { ...coursePages[2], id: 'python-loops', skill: 'python-loops' },
  { ...coursePages[3], id: 'python-functions', skill: 'python-functions' },
  { ...coursePages[4], id: 'python-collections', skill: 'python-collections' },
  { ...coursePages[5], id: 'python-integration', skill: 'python-integration' },
  { ...coursePages[6], id: 'math-numbers-skill', skill: 'math-numbers' },
  { ...coursePages[7], id: 'math-percentages-skill', skill: 'math-percentages' },
  { ...coursePages[8], id: 'math-equations-skill', skill: 'math-equations' },
  { ...coursePages[9], id: 'math-functions-skill', skill: 'math-functions' },
  { ...coursePages[10], id: 'math-geometry-skill', skill: 'math-geometry' },
  { ...coursePages[11], id: 'math-statistics-skill', skill: 'math-statistics' },
  { ...coursePages[12], id: 'math-probability-skill', skill: 'math-probability' },
]

export const allCoursePages: CoursePage[] = [...coursePages, ...skillLessons]
export const courseSheets: CourseSheet[] = [...pythonCourseSheets, ...mathCourseSheets]
export const allCourseIds = [...allCoursePages.map((page) => page.id), ...courseSheets.map((sheet) => sheet.id)]
export const courseOutlines: Record<string, string[]> = {
  'pix-awakening': ['Afficher du texte', 'Créer des variables', 'Manipuler des nombres', 'Faire des calculs simples'],
  'security-gate': ['Comparer des valeurs', 'Construire des conditions', 'Combiner des tests', 'Lire les blocs indentés'],
  'time-loop': ['Répéter des instructions', 'Parcourir des séquences', 'Gérer un compteur', 'Arrêter une boucle'],
  'pix-workshop': ['Créer une fonction', 'Transmettre des arguments', 'Renvoyer un résultat', 'Tester plusieurs cas'],
  'space-cargo': ['Créer une liste', 'Accéder aux éléments', 'Parcourir une collection', 'Choisir une structure adaptée'],
  'mars-mission': ['Décomposer une mission', 'Réutiliser variables et fonctions', 'Tester étape par étape', 'Lire les erreurs'],
  'math-numbers': ['Calculer avec les opérateurs', 'Lire quotient et reste', 'Étudier multiples et parité', 'Contrôler un ordre de grandeur'],
  'math-percentages': ['Interpréter un taux', 'Calculer une évolution', 'Enchaîner des variations', 'Modéliser une vitesse'],
  'math-equations': ['Comprendre une égalité', 'Tester une valeur', 'Vérifier une solution', 'Explorer un intervalle'],
  'math-functions': ['Calculer une image', 'Chercher un antécédent', 'Étudier une fonction affine', 'Programmer une règle'],
  'math-geometry': ['Lire des coordonnées', 'Calculer un milieu et une distance', 'Étudier une pente', 'Comparer des vecteurs'],
  'math-statistics': ['Décrire un effectif', 'Calculer une fréquence', 'Comparer moyenne et médiane', 'Lire étendue et quartiles'],
  'math-probability': ['Décrire une expérience', 'Calculer une probabilité', 'Estimer une fréquence', 'Simuler des essais'],
}

export function courseForWorld(worldId: string): CoursePage | undefined {
  return coursePages.find((course) => course.worldId === worldId)
}

export function courseSheetsForWorld(worldId: string): CourseSheet[] {
  return courseSheets.filter((sheet) => sheet.worldId === worldId)
}

export function courseSheetForId(id: string): CourseSheet | undefined {
  return courseSheets.find((sheet) => sheet.id === id)
}

export function courseSheetForLegacyId(id: string): CourseSheet | undefined {
  const legacyPage = allCoursePages.find((page) => page.id === id)
  if (!legacyPage) return undefined
  const legacySkill = 'skill' in legacyPage && typeof legacyPage.skill === 'string' ? legacyPage.skill : undefined
  return (legacySkill ? courseForSkill(legacySkill) : undefined) ?? courseSheetsForWorld(legacyPage.worldId)[0]
}

export function courseForSkill(skill: string): CourseSheet | undefined {
  return courseSheets.find((sheet) => sheet.skill === skill)
}

export function courseSkillForWorld(worldId: string): SkillLesson | undefined {
  return skillLessons.find((lesson) => lesson.worldId === worldId)
}
