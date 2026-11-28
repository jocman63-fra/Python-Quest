export interface ReferenceSolution {
  solution: string
  variants?: string[]
}

export const referenceSolutions: Record<string, ReferenceSolution> = {
  'pix-hello': { solution: 'print("Bonjour PIX")', variants: ["print('Bonjour PIX')"] },
  'pix-status': { solution: 'pix_etat = "actif"\nprint(pix_etat)' },
  'pix-label': {
    solution: 'prefixe = "Salut"\nnom = "PIX"\nmessage = prefixe + " " + nom\nprint(message)',
    variants: ['prefixe = "Salut"\nnom = "PIX"\nmessage = f"{prefixe} {nom}"\nprint(message)'],
  },
  'pix-debug-case': { solution: 'print("PIX prêt")' },
  'pix-battery': {
    solution: 'niveau_initial = 65\nrecharge = 35\nniveau_final = niveau_initial + recharge\nprint(niveau_final)',
    variants: ['niveau_initial = 65\nrecharge = 35\nniveau_final = sum([niveau_initial, recharge])\nprint(niveau_final)'],
  },
  'pix-console': { solution: 'alerte = "PIX est en ligne !"\nprint(alerte)' },
  'pix-boss': {
    solution: 'charge = 70 + 30\netat = "prêt"\nniveau_final = charge\nprint("PIX prêt au départ")',
    variants: [
      'niveau_final = 100\netat = "prêt"\nprint("PIX prêt au départ")',
      'recharge = 40\nniveau_initial = 60\nniveau_final = niveau_initial + recharge\netat = "prêt"\nprint("PIX prêt au départ")',
    ],
  },
  'gate-if': { solution: 'badge_valide = True\nif badge_valide:\n    print("SAS OUVERT")' },
  'gate-single': {
    solution: 'badge_valide = False\nif badge_valide:\n    print("SAS OUVERT")\nelse:\n    print("Vérifie ton badge")',
    variants: ['badge_valide = False\nif not badge_valide:\n    print("Vérifie ton badge")\nelse:\n    print("SAS OUVERT")'],
  },
  'gate-else': { solution: 'badge_valide = False\nif badge_valide:\n    print("SAS OUVERT")\nelse:\n    print("ACCÈS REFUSÉ")' },
  'gate-elif': {
    solution: 'voyant = "orange"\nif voyant == "vert":\n    decision = "ouvrir"\nelif voyant == "orange":\n    decision = "patienter"\nelse:\n    decision = "arrêter"',
    variants: ['voyant = "orange"\nif voyant != "vert":\n    decision = "patienter"\nelse:\n    decision = "ouvrir"'],
  },
  'gate-debug-colon': { solution: 'code_valide = True\nif code_valide:\n    print("AUTORISÉ")' },
  'gate-combined': {
    solution: 'badge_valide = True\nenergie_ok = True\nif badge_valide and energie_ok:\n    print("GO")',
    variants: ['badge_valide = True\nenergie_ok = True\nif energie_ok and badge_valide:\n    print("GO")'],
  },
  'gate-boss': {
    solution: 'badge = True\nenergie = 80\nniveau = 2\nif badge and energie >= 50 and niveau >= 2:\n    decision = "ok"\n    print("SORTIE AUTORISÉE")\nelif badge:\n    decision = "attendre"\nelse:\n    decision = "refus"',
    variants: ['badge = True\nenergie = 80\nniveau = 2\nif not badge:\n    decision = "refus"\nelif energie < 50 or niveau < 2:\n    decision = "attendre"\nelse:\n    decision = "ok"\n    print("SORTIE AUTORISÉE")'],
  },
  'loop-for': { solution: 'for tour in range(3):\n    print("bip")' },
  'loop-counter': {
    solution: 'secondes = []\nfor numero in range(1, 5):\n    secondes.append(numero)',
    variants: ['secondes = list(range(1, 5))'],
  },
  'loop-total': {
    solution: 'durees = [2, 3, 5]\ntotal = 0\nfor duree in durees:\n    total += duree',
    variants: ['durees = [2, 3, 5]\ntotal = sum(durees)'],
  },
  'loop-debug': {
    solution: 'compte = 3\nwhile compte > 0:\n    print(compte)\n    compte -= 1\nprint("départ")',
  },
  'loop-while': {
    solution: 'cycle = 0\nwhile cycle < 3:\n    cycle += 1',
    variants: ['cycle = 0\nwhile cycle != 3:\n    cycle += 1'],
  },
  'loop-navigation': {
    solution: 'route = []\nfor coordonnee in range(0, 8, 2):\n    route.append(coordonnee)',
    variants: ['route = [numero * 2 for numero in range(4)]'],
  },
  'loop-boss': {
    solution: 'def compter(durees):\n    total = 0\n    for duree in durees:\n        total += duree\n    return total',
    variants: [
      'def compter(durees):\n    return sum(durees)',
      'def compter(durees):\n    total = 0\n    index = 0\n    while index < len(durees):\n        total += durees[index]\n        index += 1\n    return total',
    ],
  },
  'function-define': {
    solution: 'def double(n):\n    return n * 2',
    variants: ['def double(n):\n    resultat = n + n\n    return resultat'],
  },
  'function-greet': {
    solution: 'def saluer(nom):\n    return "Salut " + nom',
    variants: ['def saluer(nom):\n    return f"Salut {nom}"'],
  },
  'function-temperature': {
    solution: 'def celsius_vers_kelvin(c):\n    return c + 273',
    variants: ['def celsius_vers_kelvin(c):\n    kelvin = 273 + c\n    return kelvin'],
  },
  'function-debug-indent': { solution: 'def cube(n):\n    return n * n * n' },
  'function-max': {
    solution: 'def meilleure(a, b):\n    if a > b:\n        return a\n    return b',
    variants: ['def meilleure(a, b):\n    return max(a, b)'],
  },
  'function-message': {
    solution: 'def message_etat(nom):\n    return "Module : " + nom',
    variants: ['def message_etat(nom):\n    return f"Module : {nom}"'],
  },
  'function-boss': {
    solution: 'def diagnostic(energie):\n    if energie < 20:\n        return "recharge"\n    return "prêt"',
    variants: [
      'def diagnostic(energie):\n    return "recharge" if energie < 20 else "prêt"',
      'def diagnostic(energie):\n    if energie >= 20:\n        return "prêt"\n    else:\n        return "recharge"',
    ],
  },
  'cargo-list': { solution: 'equipement = ["carte", "eau", "radio"]', variants: ['equipement = list(("carte", "eau", "radio"))'] },
  'cargo-append': { solution: 'equipement = ["carte", "eau"]\nequipement.append("batterie")' },
  'cargo-dictionary': {
    solution: 'batterie = {"nom": "batterie", "quantite": 4}',
    variants: ['batterie = dict(nom="batterie", quantite=4)'],
  },
  'cargo-debug-index': { solution: 'reserve = ["oxygene", "eau"]\npremier = reserve[0]' },
  'cargo-count': { solution: 'reserves = ["eau", "oxygene", "nourriture", "outils"]\nnombre_objets = len(reserves)' },
  'cargo-manifest': {
    solution: 'manifeste = ["PIX", "oxygene", "carte"]',
    variants: ['manifeste = list(("PIX", "oxygene", "carte"))'],
  },
  'cargo-boss': {
    solution: 'def bilan(stock):\n    total = 0\n    for quantite in stock:\n        total += quantite\n    return total',
    variants: [
      'def bilan(stock):\n    return sum(stock)',
      'def bilan(stock):\n    total = 0\n    index = 0\n    while index < len(stock):\n        total += stock[index]\n        index += 1\n    return total',
    ],
  },
  'mars-status': {
    solution: 'message = "Cap sur Mars"\nprint(message)',
    variants: ['message = "Cap sur " + "Mars"\nprint(message)', 'message = f"Cap sur {\'Mars\'}"\nprint(message)'],
  },
  'mars-checklist': {
    solution: 'etapes = []\nfor etape in range(1, 4):\n    etapes.append(etape)',
    variants: ['etapes = list(range(1, 4))'],
  },
  'mars-function': {
    solution: 'def distance_totale(etapes):\n    total = 0\n    for distance in etapes:\n        total += distance\n    return total',
    variants: ['def distance_totale(etapes):\n    return sum(etapes)'],
  },
  'mars-debug-types': {
    solution: 'jour = 4\nmessage = "Jour " + str(jour)\nprint(message)',
    variants: ['jour = 4\nmessage = f"Jour {jour}"\nprint(message)'],
  },
  'mars-launch': {
    solution: 'energie = 90\nautorisation = energie >= 70',
    variants: ['energie = 90\nif energie >= 70:\n    autorisation = True\nelse:\n    autorisation = False'],
  },
  'mars-crew': {
    solution: 'def compter_equipage(noms):\n    return len(noms)',
    variants: ['def compter_equipage(noms):\n    nombre = 0\n    for nom in noms:\n        nombre += 1\n    return nombre'],
  },
  'mars-boss': {
    solution: 'def atterrissage(etapes, energie):\n    etapes_ok = True\n    for etape in etapes:\n        if etape <= 0:\n            etapes_ok = False\n    if etapes_ok and energie >= 50:\n        return "ok"\n    return "attente"',
    variants: [
      'def atterrissage(etapes, energie):\n    if all(etape > 0 for etape in etapes) and energie >= 50:\n        return "ok"\n    return "attente"',
      'def atterrissage(etapes, energie):\n    for etape in etapes:\n        if etape <= 0:\n            return "attente"\n    if energie < 50:\n        return "attente"\n    return "ok"',
    ],
  },
}
