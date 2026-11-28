import type { Activity, CodeActivity, DebugActivity } from './content/worlds'
import type { RunState } from './engine/types'

export function getCodeFeedback(activity: CodeActivity | DebugActivity, error: string | undefined, code: string, state?: RunState): string {
  if (activity.type === 'code' && activity.level === 'boss') {
    return 'Tentative non validée. PIX attend un résultat cohérent avec la mission. Ton code est conservé.'
  }
  if (activity.id === 'pix-hello') {
    if (error?.includes("name 'Print'")) {
      return 'Python distingue les majuscules et les minuscules : la fonction s’écrit print en minuscules. Vérifie aussi les guillemets, les parenthèses et l’orthographe exacte du message.'
    }
    if (state === 'needs-review' && !error) {
      return 'Ton programme s’exécute, mais le résultat ne correspond pas encore à la mission. Compare l’objectif avec ce que ton code affiche ou calcule.'
    }
    return 'Vérifie les parenthèses de print(), les guillemets autour du texte et son orthographe exacte. Change un seul détail à la fois.'
  }
  if (error?.includes('IndentationError')) {
    return 'Python attend un bloc indenté. Décale les instructions du bloc de quatre espaces et garde la même indentation partout.'
  }
  if (error?.includes('SyntaxError') && /\b(if|elif|else|for|while|def)\b/.test(code) && !/:\s*(#.*)?(\r?\n|$)/.test(code)) {
    return 'Une instruction de bloc Python se termine par deux-points (:). Ajoute-le à la ligne if, for, while ou def, puis indente le bloc.'
  }
  if (error?.includes('SyntaxError') && /\b(if|elif)\b[^:\r\n]*\b\w+\s*=\s*[^=]/.test(code)) {
    return 'Dans une condition, = affecte une valeur. Pour comparer deux valeurs, utilise ==.'
  }
  if (error?.includes('SyntaxError')) {
    return 'Python n’arrive pas à lire cette ligne. Vérifie les parenthèses et les guillemets qui doivent être ouverts puis refermés.'
  }
  if (error?.includes('NameError')) {
    const name = error.match(/name '([^']+)' is not defined/)?.[1]
    if (name && /^print$/i.test(name) && name !== 'print') {
      return 'Python distingue les majuscules et les minuscules : print s’écrit en minuscules.'
    }
    return `Python ne trouve pas${name ? ` « ${name} »` : ' ce nom'}. Vérifie son orthographe et assure-toi de l’avoir défini avant de l’utiliser.`
  }
  if (error?.includes('TypeError') && /str|int|concatenate/i.test(error)) {
    return 'Le texte et le nombre sont des types différents. Convertis le nombre avec str(), ou insère-le dans une f-string.'
  }
  if (error?.includes('AssertionError')) {
    return 'Le programme s’exécute, mais le résultat ne correspond pas encore à l’objectif. Compare les valeurs, l’ordre et les noms demandés.'
  }
  if (error?.startsWith('La sortie doit contenir')) {
    return 'Le code s’exécute, mais le message attendu n’apparaît pas encore. Vérifie le texte affiché et les caractères comme les espaces et la ponctuation.'
  }
  return 'Le programme n’a pas encore produit le résultat attendu. Relis l’objectif, puis vérifie les noms et les valeurs utilisés. Ton code est conservé.'
}

export function getActivityFeedback(activity: Activity, error: string | undefined, code: string, state?: RunState): string {
  if (activity.type === 'quiz') return activity.explanation
  return getCodeFeedback(activity, error, code, state)
}

