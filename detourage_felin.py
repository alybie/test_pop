
from rembg import remove, new_session
from PIL import Image
import os

session = new_session("u2net")

creatures = ["robot", "dragon", "fantome"]

for nom in creatures:
    source = f"src/assets/originaux/{nom}.png"
    destination = f"src/assets/detourage_test/{nom}_rembg.png"

    print(f"Détourage de {nom}...")

    with Image.open(source) as image:
        result = remove(image, session=session)
        result.save(destination)

    print(f"Terminé : {destination}")

print("Les trois créatures ont été détourées.")
