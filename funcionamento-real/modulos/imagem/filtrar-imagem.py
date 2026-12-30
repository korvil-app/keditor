#!/usr/bin/env python3
"""K-EDITOR imagem filtrar-imagem: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-EDITOR","categoria":"imagem","funcao":"filtrar-imagem","resultado":"filtrar-imagem: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
