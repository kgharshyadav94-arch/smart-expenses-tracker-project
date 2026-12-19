mport math

n = int(input().strip())

if n <= 1:
    print("no")
else:
    is_prime = True
    for i in range(2, int(math.isqrt(n)) + 1):
        if n % i == 0:
            is_prime = False
            break
    print("yes" if is_prime else "no")