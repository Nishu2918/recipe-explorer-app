import math
from typing import Any, Optional

def to_num_or_none(val: Any) -> Optional[float]:
    if val is None:
        return None
    if isinstance(val, (int, float)):
        if isinstance(val, float) and math.isnan(val):
            return None
        return float(val)
    s = str(val).strip()
    if s.lower() == "nan" or s == "" or s.lower() == "none":
        return None
    try:
        return float(s)
    except ValueError:
        return None

def to_int_or_none(val: Any) -> Optional[int]:
    n = to_num_or_none(val)
    return int(n) if n is not None else None

def extract_calories(nutrients: Any) -> Optional[int]:
    if not nutrients or not isinstance(nutrients, dict):
        return None
    raw = nutrients.get("calories") or nutrients.get("caloriesContent") or nutrients.get("calorieContent")
    if not raw:
        return None
    s = str(raw)
    digits = "".join(ch for ch in s if ch.isdigit())
    if digits == "":
        return None
    try:
        return int(digits)
    except ValueError:
        return None

def parse_comparator(expr: str):
    """Parses strings like '>=4.5', '<=30', '=400', '400' -> returns (op, value) where op in {'>=','<=','='}."""
    expr = (expr or '').strip()
    if not expr:
        return None, None
    for op in ('>=', '<=', '='):
        if expr.startswith(op):
            try:
                return op, float(expr[len(op):].strip())
            except ValueError:
                return None, None
    # default '=' if just a number
    try:
        return '=', float(expr)
    except ValueError:
        return None, None
