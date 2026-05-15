import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn import metrics

dataset = pd.read_csv("50_Startups.csv")
X = dataset.iloc[: , :-1]
y = dataset.iloc[: , -1].values
ct = ColumnTransformer(transformers=[("encoder" , OneHotEncoder() , [3])] , remainder="passthrough")
X = np.array(ct.fit_transform(X))
X_train , X_test , y_train , y_test = train_test_split(X , y , test_size=0.2)

model = LinearRegression()
model.fit(X_train , y_train)
y_pred = model.predict(X_test)

df = pd.DataFrame({
    "Real value": y_test,
    "Predict value": y_pred
})

error_value = metrics.mean_squared_error(y_test , y_pred)
print(np.sqrt(error_value))