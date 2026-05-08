import matplotlib.pyplot as plt

notes = [10,12,12,13,14,15,15,15,18,19]
plt.figure(figsize=(6 , 3))
plt.title("Evaluation des notes")
plt.hist(notes)

plt.show()