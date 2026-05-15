import numpy as np 
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

df = pd.read_csv('homeprices.csv')
model = LinearRegression()
model.fit(df[["Area"]], df["Price"])
price = model.predict( np.array([[5000]]))
print(model.coef_ , model.intercept_)
plt.figure(figsize=(8,6))
plt.title("Regression")
plt.xlabel("area")
plt.ylabel("price")
plt.scatter(df["Area"], df["Price"] , color="red", marker="+")
plt.show() 
