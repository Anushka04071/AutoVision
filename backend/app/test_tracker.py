from app.utils.tracker import track_objects

fake_detection = [
    ([100, 100, 200, 200], 0.9, "car")
]

result = track_objects(fake_detection)

print(result)