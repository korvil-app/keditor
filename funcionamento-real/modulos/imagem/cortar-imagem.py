#!/usr/bin/env python3
"""K-EDITOR imagem cortar-imagem: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-EDITOR","categoria":"imagem","funcao":"cortar-imagem","resultado":"cortar-imagem: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
