import numpy as np

A = np.random.randint( 1 , 10 , size=(3,3))
B = np.random.randint( 1 , 20 , size=(3,3))

produitMatriciel = A.dot(B)
print(produitMatriciel.T) 
print(np.linalg.inv(produitMatriciel))
print(np.linalg.det(produitMatriciel))
#Franchement je ne comprend pas ce que le sujet me dit, Pouvez vous faire cette exercice pour moi (EXERCICE 15)