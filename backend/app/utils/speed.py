import time

previous_positions = {}
previous_times = {}

PIXELS_PER_METER = 25


def calculate_speed(track_id, bbox):

    x1, y1, x2, y2 = bbox

    center_x = (x1 + x2) / 2

    current_time = time.time()

    if track_id not in previous_positions:

        previous_positions[track_id] = center_x
        previous_times[track_id] = current_time

        return 0

    old_x = previous_positions[track_id]
    old_time = previous_times[track_id]

    distance_pixels = abs(center_x - old_x)

    previous_positions[track_id] = center_x
    previous_times[track_id] = current_time

    seconds = current_time - old_time

    if seconds == 0:
        return 0

    meters = distance_pixels / PIXELS_PER_METER

    speed_ms = meters / seconds

    speed_kmh = speed_ms * 3.6

    return round(speed_kmh, 2)