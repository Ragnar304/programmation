import pandas as pd

df = pd.DataFrame({
    "Produit":["PC", "Souris" , "Clavier"],
    "Prix": [300,50,100],
    "Quantité":[2,5,3]
})
df["Total"] = df["Prix"] * df["Quantité"]
