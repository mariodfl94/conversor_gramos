numero = input("Introduce numero de gramos : ")
elegir= input("Elige la opciòn de conversion (kg = 1, hg = 2, dag = 3, dg = 4, cg = 5, mg = 6): ")

if elegir == "1":
    resultado = float(numero) / 1000
    print(f"{numero} gramos son {resultado} kilogramos.")
elif elegir == "2":
    resultado = float(numero) / 100
    print(f"{numero} gramos son {resultado} hectogramos.")
elif elegir == "3":
    resultado = float(numero) / 10
    print(f"{numero} gramos son {resultado} decagramos.")
elif elegir == "4":
    resultado = float(numero) * 10
    print(f"{numero} gramos son {resultado} decigramos.")
elif elegir == "5":
    resultado = float(numero) * 100
    print(f"{numero} gramos son {resultado} centigramos.")
elif elegir == "6":
    resultado = float(numero) * 1000
    print(f"{numero} gramos son {resultado} miligramos.")
else:
    print("Opción no válida. Por favor, elige un número entre 1 y 6.")