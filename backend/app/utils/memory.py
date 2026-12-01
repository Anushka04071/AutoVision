import time

last_saved = {}

def can_save(track_id):

    now = time.time()

    if track_id not in last_saved:
        last_saved[track_id] = now
        return True

    if now - last_saved[track_id] > 2:
        last_saved[track_id] = now
        return True

    return False