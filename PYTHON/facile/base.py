def stats(x , y=None):
  moyenne_x = sum(x) / len(x)
  variance_x = sum((i - moyenne_x)**2 for i in x) / len(x)
  if y != None:
    moyenne_y = sum(y) / len(y)
    j = 0
    somme = 0
    while(j < len(x)):
      somme += ((x[j] - moyenne_x) * (y[j] - moyenne_y))
      j += 1
    cov_x_y = somme / len(x)
    return {
        "Moyenne_x: {}".format(moyenne_x),
        "Moyenne_y: {}".format(moyenne_y),
        "Variance : {}".format(variance_x),
        "Covariance : {}".format(cov_x_y),
        "Pente de regression: {}".format(cov_x_y / variance_x)
    }
  else:
    return {
      "Moyenne: {}".format(moyenne_x),
      "Variance : {} ".format(variance_x)
    }
  
x = [2, 4, 6, 8]
y = [1, 3, 5, 7]
print(stats(x , y))
    
    