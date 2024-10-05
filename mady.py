'''
1. Scrivi un programma che chieda due numeri all'utente tramite la funzione input e mostri il più grande tra i due utilizzando la funzione print.
Per quanto Python disponga di una funzione max(), siete invitati ad utilizzare le istruzioni istruzioni if, elif ed else per la scrittura dell'algoritmo.


class Esercitazione:
    def __init__(self) -> None:
        pass

    def confronta_numeri(self, n1, n2):
        if n1 > n2:
            return n1
        elif n2 > n1:
            return n2
        else:
            return f"{n1} e {n2} sono uguali"

if __name__ == "__main__":
    # Creazione di un'istanza della classe Esercitazione
    obj = Esercitazione()

    n1 = float(input("Inserisci il primo numero: "))
    n2 = float(input("Inserisci il secondo numero: "))
    res = obj.confronta_numeri(n1, n2)

    print(f"Il numero più grande è: {res}")
'''








'''
2.Scrivi un programma che chieda tre numeri a, b, c all'utente e mostri il più grande tra loro.

class Es2:
    def __init__(self) -> None:
        pass

    def num(self, n1, n2, n3):
        if n1 > n2 and n1 > n3:
            return n1
        elif n2 > n1 and n2 > n3:
            return n2
        elif n3 > n1 and n3 > n2:
            return n3
        else:
            if n1 == n2 and n2 == n3:
                return f"N1 , n2 , n3 che vale {n1}"
            elif n1 == n2:
                return f"N1 , n2  che vale {n1}"
            elif n2 == n3:
                return f"N2 , n3  che vale {n2}"
            elif n1 == n3:
                return f"N1 , n3 che vale {n1}"

if __name__ == "__main__":
    obj = Es2()

    n1 = int(input("Inserisci il primo numero: "))
    n2 = int(input("Inserisci il secondo numero: "))
    n3 = int(input("Inserisci il terzo numero: "))
    
    res = obj.num(n1, n2, n3)
    
    print(f"Il numero più grande è {res}")

'''







'''
3.Scrivi un programma che chieda all'utente una lista di numeri e fornisca in output il maggiore tra tutti.

class Es3:
    def __init__(self) -> None:
        pass

    def trova_massimo(self, lst):
        if not lst:
            return "La lista è vuota"
        
        massimo = lst[0]
        
        for numero in lst:
            if numero > massimo:
                massimo = numero
                
        return massimo

if __name__ == "__main__":
    obj = Es3()

    input_user = input("Inserisci una lista di numeri separati da virgola: ")
    lista_numeri = [int(n) for n in input_user.split(',')]

    massimo = obj.trova_massimo(lista_numeri)

    print(f"Il massimo è: {massimo}")

'''







'''
4.Scrivi un programma che chieda all'utente una stringa composta da un solo carattere e dica se si tratta di una vocale oppure no.

class Es4:
    def __init__(self) -> None:
        pass

    def vocale_o_consonante(self, character):
        if character.lower() in ['a', 'e', 'i', 'o', 'u']:
            return "Vocale"
        else:
            return "Consonante"
        
    
    def chiedi_carattere(self):
        var = input("Inserisci un carattere: ")
        if len(var) == 1 and var.isalpha():
            res = self.vocale_o_consonante(var)
            print(f"Il carattere '{var}' è una {res}.")
        else:
            print("Non sono accettati numeri , spazi vuoti o caratteri speciali, riprova!")
            self.chiedi_carattere()  # Chiamata ricorsiva

if __name__ == "__main__":
    obj = Es4()
    obj.chiedi_carattere()
'''







'''
5.Scrivi un semplice programma che, data una lista di numeri, sommi tra loro tutti gli elementi.
Suggerimento: anche se esiste la funzione sum() per risolvere l'esercizio potresti usare il ciclo for.

import array as arr

class Es5:
    def __init__(self) -> None:
        pass

    def somma(self,lst):
        sum = 0
        #for ele in lst:
            #sum += ele
        for i in range(len(lst)):
            sum +=lst[i]
        return sum

if __name__ == "__main__":
    obj = Es5()
    lst = arr.array('i',[1,2,3,4,5,6,7,8,9,10])
    #lst = [1,2,3,4,5,6,7,8,9,10]
    res = obj.somma(lst)
    print(f"La somma degli elementi dell'array è = {res}") 
    res2 = type(lst)
    print(f"Il tipo della collezione è = {res2}") 
'''






'''
6.Scrivi un programma "moltiplicatore" che, data una lista di numeri, moltiplichi tra loro tutti gli elementi.

def montiplicare(lst):
    molt = 1
    for elem in lst:
        molt *= elem
    return molt
  
if __name__ == "__main__":
    lst = [1,2,3,4,5,6,7,8,9,10]
    res = montiplicare(lst)
    print(f"La moltiplicazione degli elementi della lista è = {res}") 

'''









'''
7.Scrivi un programma che a partire da un elemento e una lista di elementi dica in output se l'elemento passato sia presente o meno nella lista.
Qualora l'elemento sia presente nella lista, il programma dovrà comunicarci l'indice dell'elemento tramite il metodo index.

def trova(elem_input, lst):
    indici = [i for i, x in enumerate(lst) if x == elem_input]
    return indici

def ricorsione():
    lst = [1, 2, 2, 4, 5, 6, 7, 8, 9, 10]

    elem_input = input("Inserisci un numero:")

    if elem_input.isnumeric():
        indici = trova(int(elem_input), lst)
        if indici:
            print(f"L'elemento è presente agli indici {indici}")
        else:
            print("L'elemento non è presente nella lista")
    else:
        print("Inserisci un numero valido.")
        ricorsione()

if __name__ == "__main__":
    ricorsione()

'''

'''
8.Scrivi una semplice funzione che, data una lista di numeri, fornisca in output un istogramma basato su questi numeri, usando asterischi per disegnarlo.
Data ad esempio la lista [3, 7, 9, 5], la funzione dovrà produrre questa sequenza:
***
*******
*********
*****

def istogramma():
    lst = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    
    for ele in lst:
        res = print(f"*"*ele)
    return res

if __name__ == "__main__":
    istogramma()   
  
'''







'''
9.Scrivi una funzione che restituisca la lunghezza di una stringa o lista passata come parametro.
In sostanza, seppur presente, provate a scrivere la nostra versione della funzione len!

def size1():
    countStr = 0
    countLst = 0
    str = "Ciao mondo"
    lst = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]


    for _ in str:
        countStr +=1

    for _ in lst:
        countLst +=1

    res = print(f"Method size1(): la lunghezza della stringa è = {countStr} La lunghezza della lista è = {countLst}")
    return res

def size():

    str = "Ciao mondo"
    sizeStr = len(str)

    lst = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    sizeLst = len(lst)

    res = print(f"Method size(): la lunghezza della stringa è = {sizeStr} La lunghezza della lista è = {sizeLst}")

    return res

if __name__ == "__main__":
    size()
    size1()
'''







'''
10.Scrivi una funzione che data in ingresso una lista A contenente n parole, 
restituisca in output una lista B di interi che rappresentano la lunghezza delle parole contenute in A.
Questo esercizio può essere risolto anche usando una list comprehension.

def lunghezze_parole(lista_parole):
    lunghezze = [len(parola) for parola in lista_parole]
    return lunghezze

if __name__ == "__main__":
    lista_input = input("Inserisci una lista di parole separate da spazi: ").split()
    risultato = lunghezze_parole(lista_input)
    print(f"Lista di lunghezze: {risultato}")
'''
