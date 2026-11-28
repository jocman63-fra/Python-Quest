# Feedback guide

Feedback identifies the next useful check without printing a solution.

| Signal | Teaching response |
| --- | --- |
| `NameError` | Explain spelling, case sensitivity, and defining a name before using it. |
| `SyntaxError` | Ask the learner to inspect punctuation, quotes, parentheses, comparisons, and block colons. |
| `IndentationError` | Explain that Python uses indentation to delimit a block. |
| `TypeError` involving text and numbers | Explain `str()` / `int()` and the difference between text and numeric values. |
| Validator mismatch | Confirm that code ran; direct attention to the requested result, without exposing hidden tests. |
| Boss retry | Use the attempt count to progress from light feedback to a course reminder and optional targeted training. |

Student stdout and stderr are captured from the submitted program. Validator execution uses a separate output sink, so checker messages cannot appear in the terminal. Python exceptions are reduced to a readable exception name and message; a mismatch is represented as “À vérifier”, not as a Python runtime error.
