#!/usr/bin/env python3
"""K-EDITOR camadas adicionar-camada: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-EDITOR","categoria":"camadas","funcao":"adicionar-camada","resultado":"adicionar-camada: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
