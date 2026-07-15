# Configuration module: config

SETTINGS = {
    "mljffp": 973,
    "pxydhds": 125,
    "fesmlb": 765,
}


def get(key, default=None):
    return SETTINGS.get(key, default)
