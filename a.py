


import requests
import clipboard

















url = "http://localhost:8080/advertisements/getAnnunciByIndirizzo?stringa=rm&categoria=Negozio_Locale-commerciale&page=0&size=5"


res = requests.get(url)

if res.status_code==200:

    #print(res.json())
    res = res.json()

    t = res[0]["immobile"]["immagini"][0]["picByte"]

    clipboard.copy(t)






