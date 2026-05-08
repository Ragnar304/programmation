import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "Nom": ["Alice", "Bob", "Clara", "David", "Emma", "Frank"],
    "Math": [15, 10, 18, 12, 16, 9],
    "Python": [14, 13, 19, 11, 17, 10],
    "SQL": [13, 12, 18, 10, 16, 8]
})

meanMath = df["Math"].mean()
meanPython = df["Python"].mean()
meanSQL = df["SQL"].mean()

majorPython = df.loc[df["Python"].idxmax() , "Nom"]
print("La meilleure note en Python est {0} = {1}".format(majorPython , df["Python"].max()))

df["Moyenne"] = (df["Math"] + df["Python"] + df["SQL"]) / 3

print(df[df["Moyenne"] > 14])
print(df[df["Math"] < 10])
print(df[df["SQL"] >= 15])

print(df.sort_values("Moyenne" , ascending=False))
print(df.sort_values("SQL")) 
mentions = []
mention = ""
for x in df["Moyenne"]:
    if x >= 16:
        mention = "Excellent" 
    elif x >= 14:
        mention = "Très Bien"
    elif x >= 12:
        mention = "Bien"
    else:
        mention = "Passable"
    mentions.append(mention)
df["Mention"] = mentions
indices = df["Moyenne"].idxmax()
print(df.loc[indices])
print("Moyenne generale de la classe: {}".format(df["Moyenne"].mean())) 
admis = df[df["Moyenne"]>=10]["Nom"].size
print("Nombre d'etudiants admis est : {}".format(admis))
plt.figure(figsize=(10 , 8))
plt.title("Moyennes des etudiants")
plt.bar(df["Nom"] , df["Moyenne"])
plt.show()
plt.figure(figsize=(10 , 8))
plt.title("Courbe des notes des Python")
plt.plot(df["Nom"] , df["Python"] , marker="o" , color="red")
plt.grid(True)
plt.show()
plt.figure(figsize=(10 , 8))
plt.title("Distributions des Moyennes")
plt.hist(df["Moyenne"])
plt.show()