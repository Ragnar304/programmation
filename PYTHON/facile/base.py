lists = [1, 2, 2, 3, 1]
newlists = []

for x in lists:
    newlists = []
for x in lists:
        if x not in newlists:
            newlists.append(x)

print(newlists)

