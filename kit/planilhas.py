# Gera ../planilhas.js (prévia, fórmulas e arquivo saem da mesma fonte). Uso: python3 planilhas.py <pasta-temporária>
# Precisa de openpyxl e do LibreOffice (soffice), que calcula o resultado de cada fórmula.
import sys,os,json,subprocess,datetime as D
from openpyxl import Workbook,load_workbook
tmp=sys.argv[1]; os.makedirs(tmp,exist_ok=True)
d=lambda s:D.date(*map(int,s.split("-")))
# célula: valor simples ou "=FÓRMULA" (nomes em inglês). fmt por coluna: m moeda, d data, p porcentagem, i inteiro, n número
def L(titulo,nota,cab,lin,fmt,larg,alerta=None,lista=None,ent=None,cel=None):
    return dict(titulo=titulo,nota=nota,cab=cab,lin=lin,fmt=fmt,larg=larg,alerta=alerta,lista=lista,ent=ent or [],cel=cel or {})
W={}
# as somas vão até a linha 1000, para as linhas novas entrarem na conta
# em toda aba: linha 1 = título, linha 2 = nota, linha 3 = cabeçalho, dados a partir da linha 4
# ---------------------------------------------------------------- fluxo de caixa
lan=[("2027-01-05","Saída","Aluguel","Aluguel do galpão",4500),("2027-01-06","Entrada","Vendas","Mercado Aurora",14200),("2027-01-07","Saída","Fornecedores","QuimiLar",9800),
("2027-01-12","Saída","Frete","Transportadora",2900),("2027-01-13","Entrada","Vendas","Rede Bom Preço",16800),("2027-01-15","Saída","Fornecedores","Embala Já",6300),
("2027-01-18","Saída","Contas","Energia e internet",1350),("2027-01-20","Entrada","Vendas","Padaria Sol",5400),("2027-01-20","Saída","Impostos","Guias do mês",7600),
("2027-01-27","Entrada","Vendas","Hotel Mirante",9700),("2027-01-29","Saída","Folha","Salários",19800),
("2027-02-03","Entrada","Vendas","Mercado Aurora",15100),("2027-02-04","Saída","Fornecedores","QuimiLar",10400),("2027-02-05","Saída","Aluguel","Aluguel do galpão",4500),
("2027-02-09","Saída","Frete","Transportadora",3100),("2027-02-10","Entrada","Vendas","Rede Bom Preço",17200),
("2027-02-17","Entrada","Vendas","Padaria Sol",5900),("2027-02-18","Saída","Contas","Energia e internet",1350),("2027-02-19","Saída","Impostos","Guias do mês",7900),
("2027-02-24","Entrada","Vendas","Hotel Mirante",12400),("2027-02-26","Saída","Folha","Salários",19800)]
F=1000; X="'Lançamentos'!"
fl=[]
for i in range(8):
    r=4+i
    fl.append([i+1,"='Parâmetros'!$B$6" if i==0 else f"=B{r-1}+7",f"=B{r}+6",f'=SUMIFS({X}$E$4:$E${F},{X}$B$4:$B${F},"Entrada",{X}$F$4:$F${F},A{r})',f'=SUMIFS({X}$E$4:$E${F},{X}$B$4:$B${F},"Saída",{X}$F$4:$F${F},A{r})',f"=D{r}-E{r}","='Parâmetros'!$B$4+F4" if i==0 else f"=G{r-1}+F{r}",f"=IF(G{r}<'Parâmetros'!$B$5,\"Abaixo do mínimo\",\"OK\")"])
ext=[("2027-01-05","ALUGUEL GALPAO",-4500,-4500),("2027-01-06","PIX MERCADO AURORA",14200,14200),("2027-01-07","QUIMILAR",-9800,-8900),("2027-01-08","TARIFA PACOTE",-89.9,0),("2027-01-12","FRETE",-2900,-2900),("2027-01-13","PIX REDE BOM PRECO",16800,16800),("2027-01-15","EMBALA JA",-6300,-6300),("2027-01-15","EMBALA JA",-6300,0)]
W["fluxo-de-caixa"]=[
("Parâmetros",L("Fluxo de caixa: parâmetros","Troque os valores em amarelo. O resto da planilha se ajusta.",["Item","Valor"],[["Saldo inicial",18500],["Caixa mínimo",10000],["Primeira segunda-feira",d("2027-01-04")]],["","m"],[30,18],ent=[1],cel={"B6":"d"})),
("Lançamentos",L("Lançamentos previstos","Uma linha por entrada ou saída. A semana é calculada pela data.",["Data","Tipo","Categoria","Descrição","Valor","Semana"],[[d(a),b,c,e,v,f"=INT((A{4+i}-'Parâmetros'!$B$6)/7)+1"] for i,(a,b,c,e,v) in enumerate(lan)],["d","","","","m","i"],[13,11,16,24,15,10],lista={1:["Entrada","Saída"]},ent=[0,1,2,3,4])),
("Fluxo",L("Saldo por semana","Olhe a coluna Situação primeiro. Ela avisa quando o saldo fica abaixo do mínimo.",["Semana","Início","Fim","Entradas","Saídas","Resultado","Saldo final","Situação"],fl,["i","d","d","m","m","m","m",""],[10,13,13,15,15,15,15,19],alerta=[7,"OK"])),
("Categorias",L("Para onde vai o dinheiro","Total de cada categoria nas oito semanas.",["Categoria","Total","Parte das saídas"],[[c,f'=SUMIFS({X}$E$4:$E${F},{X}$C$4:$C${F},A{4+i},{X}$B$4:$B${F},"Saída")',f'=B{4+i}/SUMIFS({X}$E$4:$E${F},{X}$B$4:$B${F},"Saída")'] for i,c in enumerate(["Folha","Fornecedores","Impostos","Aluguel","Frete","Contas"])],["","m","p"],[20,16,18])),
("Conciliação",L("Extrato e controle, lado a lado","Cole o extrato, ponha o valor do seu controle ao lado e filtre o que não bate.",["Data","Descrição no extrato","Extrato","Controle","Diferença","Situação"],[[d(a),b,c,e,f"=C{4+i}-D{4+i}",f'=IF(ABS(E{4+i})<0.01,"OK","Conferir")'] for i,(a,b,c,e) in enumerate(ext)],["d","","m","m","m",""],[13,26,15,15,15,14],alerta=[5,"OK"],ent=[0,1,2,3])),
]
# ---------------------------------------------------------------- faturamento
fat=[(1038,"Loja Canto Limpo","2026-10-20",1850,0),(1041,"Mercado Aurora","2026-11-10",3200,0),(1044,"Hotel Mirante","2026-12-05",4600,2600),(1047,"Padaria Sol","2026-12-20",1270,1270),(1049,"Rede Bom Preço","2026-12-23",7400,0),(1052,"Mercado Aurora","2027-01-10",5100,0),(1055,"Hotel Mirante","2027-01-15",9700,9700),(1058,"Padaria Sol","2027-01-22",2350,0),(1060,"Rede Bom Preço","2027-02-05",16800,0),(1061,"Loja Canto Limpo","2027-02-12",2180,0),(1063,"Mercado Aurora","2027-02-19",15100,0)]
G=1000; Y="Faturas!"; H="'Parâmetros'!$B$4"
ff=[]
for i,(n,c,v,val,rec) in enumerate(fat):
    r=4+i; ve=d(v)
    ff.append([n,c,f"=D{r}-30",ve,val,rec,f"=E{r}-F{r}",f"=IF(AND(G{r}>0.009,D{r}<{H}),{H}-D{r},0)",f'=IF(G{r}<=0.009,"Recebida",IF(H{r}=0,"A vencer",IF(H{r}<=30,"1 a 30 dias",IF(H{r}<=60,"31 a 60 dias",IF(H{r}<=90,"61 a 90 dias","Mais de 90 dias")))))'])
fx=["A vencer","1 a 30 dias","31 a 60 dias","61 a 90 dias","Mais de 90 dias"]
cli=["Mercado Aurora","Rede Bom Preço","Hotel Mirante","Loja Canto Limpo","Padaria Sol"]
ped=[("P-301","Mercado Aurora",5100,1052,5100),("P-302","Padaria Sol",2350,1058,2350),("P-303","Rede Bom Preço",16800,1060,16800),("P-304","Hotel Mirante",3900,None,None),("P-305","Loja Canto Limpo",2810,1061,2180),("P-306","Mercado Aurora",15100,1063,15100),("P-307","Rede Bom Preço",4250,None,None),("P-308","Padaria Sol",1270,1047,1270)]
W["controle-de-faturamento"]=[
("Parâmetros",L("Faturamento: parâmetros","A data está fixa para o exemplo. No uso real, troque por =HOJE().",["Item","Valor"],[["Data de referência",d("2027-01-29")]],["","d"],[30,18],ent=[1])),
("Faturas",L("Faturas emitidas","Uma linha por nota. Preencha o valor recebido, mesmo que seja só uma parte.",["Nota","Cliente","Emissão","Vencimento","Valor","Recebido","Em aberto","Dias de atraso","Faixa"],ff,["i","","d","d","m","m","m","i",""],[9,21,13,13,15,15,15,15,17],ent=[0,1,3,4,5])),
("Por atraso",L("Quanto está atrasado, e há quanto tempo","É por aqui que a cobrança começa: valor alto e atraso recente têm mais chance de voltar.",["Faixa","Em aberto","Parte do total"],[[a,f"=SUMIFS({Y}$G$4:$G${G},{Y}$I$4:$I${G},A{4+i})",f"=B{4+i}/SUM($B$4:$B$8)"] for i,a in enumerate(fx)]+[["Total","=SUM(B4:B8)","=SUM(C4:C8)"]],["","m","p"],[20,16,16])),
("Por cliente",L("Situação de cada cliente","O maior atraso ajuda a escolher o tom da mensagem.",["Cliente","Em aberto","Vencido","Maior atraso (dias)"],[[c,f"=SUMIFS({Y}$G$4:$G${G},{Y}$B$4:$B${G},A{4+i})",f'=SUMIFS({Y}$G$4:$G${G},{Y}$B$4:$B${G},A{4+i},{Y}$H$4:$H${G},">0")',f"=SUMPRODUCT(MAX(({Y}$B$4:$B${G}=A{4+i})*{Y}$H$4:$H${G}))"] for i,c in enumerate(cli)],["","m","m","i"],[21,16,16,20])),
("Pedidos e notas",L("Tudo que saiu foi cobrado?","Compare cada pedido entregue com a nota emitida.",["Pedido","Cliente","Valor entregue","Nota","Valor da nota","Diferença","Situação"],[[a,b,c,n,v,f"=C{4+i}-E{4+i}",f'=IF(D{4+i}="","Entregue sem nota",IF(ABS(F{4+i})>0.009,"Valor diferente","OK"))'] for i,(a,b,c,n,v) in enumerate(ped)]+[["Total","","=SUM(C4:C11)","","=SUM(E4:E11)","=SUM(F4:F11)",""]],["","","m","i","m","m",""],[10,21,16,9,16,15,20],alerta=[6,"OK"],ent=[0,1,2,3,4])),
]
# ---------------------------------------------------------------- estoque
it=[("DET-5L","Detergente 5 L",18.5,240,12,10,40),("AGU-1L","Água sanitária 1 L",3.2,600,35,7,70),("SAB-1K","Sabão em pó 1 kg",9.8,180,9,12,30),("ESP-4","Esponja, pacote com 4",4.1,380,14,15,40),("LUV-M","Luva M, par",5.6,150,4,20,20),("PAP-8","Papel-toalha, fardo com 8",22,90,6,5,10)]
mov=[("2027-01-05","Saída","DET-5L",60,"P-288"),("2027-01-06","Saída","AGU-1L",210,"P-289"),("2027-01-07","Entrada","PAP-8",40,"NF 7702"),("2027-01-08","Saída","ESP-4",70,"P-291"),("2027-01-11","Saída","DET-5L",55,"P-293"),("2027-01-12","Saída","SAB-1K",48,"P-294"),("2027-01-13","Entrada","AGU-1L",200,"NF 7718"),("2027-01-14","Saída","AGU-1L",240,"P-296"),("2027-01-15","Saída","LUV-M",22,"P-297"),("2027-01-18","Saída","PAP-8",75,"P-299"),("2027-01-19","Entrada","DET-5L",60,"NF 7731"),("2027-01-20","Saída","DET-5L",50,"P-301"),("2027-01-21","Saída","ESP-4",45,"P-303"),("2027-01-22","Saída","SAB-1K",20,"P-305")]
M=1000; Z="Movimentos!"
ii=[]
for i,(c,n,cu,s,co,pr,se) in enumerate(it):
    r=4+i; so=lambda t:f'SUMIFS({Z}$D$4:$D${M},{Z}$C$4:$C${M},A{r},{Z}$B$4:$B${M},"{t}")'
    ii.append([c,n,cu,s,co,pr,se,f"=E{r}*F{r}+G{r}",f"=D{r}+{so('Entrada')}-{so('Saída')}",f"=I{r}/E{r}",f'=IF(I{r}<=H{r},"Comprar agora","OK")',f"=IF(I{r}<=H{r},E{r}*'Parâmetros'!$B$4+G{r}-I{r},0)",f"=I{r}*C{r}"])
abc=["DET-5L","PAP-8","AGU-1L","SAB-1K","ESP-4","LUV-M"]
ab=[[c,f"=INDEX(Itens!$B$4:$B$9,MATCH(A{4+i},Itens!$A$4:$A$9,0))",f"=INDEX(Itens!$E$4:$E$9,MATCH(A{4+i},Itens!$A$4:$A$9,0))*'Parâmetros'!$B$5*INDEX(Itens!$C$4:$C$9,MATCH(A{4+i},Itens!$A$4:$A$9,0))",f"=C{4+i}/SUM($C$4:$C$9)",f"=SUM($D$4:D{4+i})",f'=IF(E{4+i}<=0.8,"A",IF(E{4+i}<=0.95,"B","C"))'] for i,c in enumerate(abc)]
cont=[("DET-5L",135),("AGU-1L",338),("SAB-1K",96),("ESP-4",256),("LUV-M",218),("PAP-8",55)]
W["controle-de-estoque"]=[
("Parâmetros",L("Estoque: parâmetros","Troque os valores em amarelo.",["Item","Valor"],[["Dias de venda para comprar",30],["Dias de venda no ano",300],["Diferença aceita na contagem",0.05]],["","i"],[32,14],ent=[1],cel={"B6":"p"})),
("Itens",L("Itens e ponto de pedido","Ponto de pedido = consumo por dia × prazo de entrega + estoque de segurança.",["Código","Item","Custo médio","Saldo inicial","Consumo por dia","Prazo (dias)","Segurança","Ponto de pedido","Saldo hoje","Cobertura (dias)","Situação","Comprar","Valor em estoque"],ii,["","","m","i","i","i","i","i","i","n","","i","m"],[10,27,13,13,13,12,11,13,12,13,16,11,16],alerta=[10,"OK"],ent=[0,1,2,3,4,5,6])),
("Movimentos",L("Entradas e saídas","Uma linha por movimento, sempre com o documento. Ajuste de contagem também entra aqui, com o motivo.",["Data","Tipo","Código","Quantidade","Documento"],[[d(a),b,c,q,o] for a,b,c,q,o in mov],["d","","","i",""],[13,11,12,13,15],lista={1:["Entrada","Saída"]},ent=[0,1,2,3,4])),
("Curva ABC",L("Poucos itens levam quase todo o dinheiro","Ordene pelo valor, do maior para o menor. Até 80% acumulado é A; até 95%, B; o resto, C.",["Código","Item","Valor vendido no ano, a custo","Parte","Acumulado","Classe"],ab,["","","m","p","p",""],[10,27,22,11,13,10])),
("Contagem",L("Contagem física","Conte sem olhar o saldo. Diferença grande pede nova contagem antes de qualquer ajuste.",["Código","Saldo no sistema","Contado","Diferença","Diferença %","Valor da diferença","Situação"],[[c,f"=INDEX(Itens!$I$4:$I$9,MATCH(A{4+i},Itens!$A$4:$A$9,0))",q,f"=C{4+i}-B{4+i}",f"=D{4+i}/B{4+i}",f"=D{4+i}*INDEX(Itens!$C$4:$C$9,MATCH(A{4+i},Itens!$A$4:$A$9,0))",f"=IF(ABS(E{4+i})>'Parâmetros'!$B$6,\"Recontar\",\"OK\")"] for i,(c,q) in enumerate(cont)],["","i","i","i","p","m",""],[10,17,12,12,13,18,13],alerta=[6,"OK"],ent=[0,2])),
]
# ---------------------------------------------------------------- projeto de IA
op=[("Digitar pedidos que chegam por e-mail","120 por semana, digitados por duas pessoas",5,4,2),("Conferir pedidos e notas","Conferência só no fim do mês",5,3,3),("Resumir reuniões","Decisões se perdem",3,5,1),("Responder dúvidas frequentes","Mesmas dez perguntas",4,3,3),("Relatório mensal da diretoria","Um dia inteiro de copiar e colar",3,4,2),("Decidir limite de crédito","Critério na cabeça de uma pessoa",4,2,5)]
ri=[("Dado pessoal enviado sem necessidade",3,4,"Remover nome e documento antes; regra na política","Encarregado de dados"),("Erro de leitura vira pedido errado",3,4,"Conferência humana antes de gravar","Dona do processo"),("Equipe usa conta pessoal",4,3,"Contas da empresa e treinamento","TI"),("Só uma pessoa sabe manter",3,3,"Dois responsáveis e passo a passo escrito","Dona do processo"),("Fornecedor muda preço ou recurso",2,2,"Revisão a cada três meses","Patrocinadora")]
pl=[("1 e 2","Medir como é hoje","Tempo e erros de 100 pedidos","Dona do processo"),("3","Regras e acessos","Política assinada e contas criadas","TI"),("4","Treino com tarefa real","Cinco pessoas treinadas","Usuária-chave"),("5 a 8","Piloto com conferência","Planilha de medição preenchida toda sexta","Equipe do piloto"),("9","Decisão","Seguir, ajustar ou parar, com números","Patrocinadora"),("10 a 12","Ampliar","Skill compartilhada e segunda equipe","Dona do processo"),("13","Revisão","O que parou de ser usado e por quê","Patrocinadora")]
W["projeto-de-ia"]=[
("Oportunidades",L("Por onde começar","Notas de 1 a 5. Risco 5 é o mais alto. Nota = impacto × 2 + facilidade − risco.",["Processo","Como é hoje","Impacto","Facilidade","Risco","Nota","Ordem"],[[a,b,x,y,z,f"=C{4+i}*2+D{4+i}-E{4+i}",f"=RANK(F{4+i},$F$4:$F$9)"] for i,(a,b,x,y,z) in enumerate(op)],["","","i","i","i","i","i"],[38,40,11,12,9,9,10],ent=[0,1,2,3,4])),
("Retorno",L("O piloto se paga?","Valores ilustrativos. Troque os amarelos pelos seus.",["Item","Valor"],[["Tarefas por semana",120],["Minutos por tarefa, hoje",6],["Minutos por tarefa, com o Claude e a conferência",2],["Parte da equipe que usa de verdade",0.8],["Custo de uma hora de trabalho",35],["Licenças",5],["Custo mensal por licença",140],["Treinamento, uma vez",2000],["Horas liberadas por mês","=B4*(B5-B6)/60*4.33*B7"],["Valor das horas","=B12*B8"],["Custo mensal","=B9*B10"],["Resultado por mês","=B13-B14"],["Meses para pagar o treinamento",'=IF(B15>0,B11/B15,"Não se paga")']],["","n"],[48,16],ent=[1],cel={"B4":"i","B5":"i","B6":"i","B7":"p","B8":"m","B9":"i","B10":"m","B11":"m","B13":"m","B14":"m","B15":"m"})),
("Antes e depois",L("Medição do piloto","Sem a coluna Antes, ninguém consegue provar nada depois.",["Medida","Antes","Depois","Variação"],[["Minutos por pedido",6,2,"=C4/B4-1"],["Pedidos com erro, em cada 100",5,2,"=C5/B5-1"],["Horas entre o e-mail e o pedido gravado",9,3,"=C6/B6-1"],["Nota da equipe, de 0 a 10",5,8,"=C7/B7-1"]],["","n","n","p"],[42,12,12,12],ent=[0,1,2])),
("Riscos",L("Riscos e respostas","Probabilidade e impacto de 1 a 5. Nota de 12 para cima precisa de resposta antes do piloto.",["Risco","Probabilidade","Impacto","Nota","Nível","Resposta","Dono"],[[a,p,m_,f"=B{4+i}*C{4+i}",f'=IF(D{4+i}>=12,"Alto",IF(D{4+i}>=6,"Médio","Baixo"))',re,do] for i,(a,p,m_,re,do) in enumerate(ri)],["","i","i","i","","",""],[38,14,11,9,10,46,20],ent=[0,1,2,5,6])),
("90 dias",L("Plano de 90 dias","Cada etapa termina com algo que dá para mostrar.",["Semana","Etapa","Entrega","Quem responde"],[list(x) for x in pl],["","","",""],[11,28,42,20],ent=[0,1,2,3])),
]
# ---------------------------------------------------------------- treino do Excel (aula office-excel): os erros são de propósito, não corrija
desp=[("Aluguel",3200,3200,3200,3200,3200,3200),("Energia",1480,1390,1520,1410,1365,1310),("Água",210,198,225,240,215,205),("Internet",320,320,320,320,320,320),
("Limpeza",1150,1150,1150,1150,1150,1150),("Café e copa",410,385,440,402,"418",395),("Correio",96,104,88,1040,92,110),("Papelaria",275,310,290,265,330,280),("Manutenção",600,0,750,380,0,420),("Seguro",265,265,265,265,265,265)]
tl=[]
for i,x in enumerate(desp):
    r=4+i; f=f"=SUM(B{r}:G{r})"
    if x[0]=="Limpeza": f=f"=SUM(B{r}:E{r})"      # erro 1: para em abril
    if x[0]=="Energia": f=8745                      # erro 2: total digitado
    tl.append([*x,f])                               # erro 3: 418 gravado como texto; erro 4: 1040 no lugar de 104
tl.append(["Total"]+[f"=SUM({c}4:{c}{12 if c=='D' else 13})" for c in "BCDEFGH"])  # erro 5: março sem a última linha
mes=["Janeiro","Fevereiro","Março","Abril","Maio","Junho"]
certo=[[(104 if (x[0]=="Correio" and j==4) else int(x[j])) for x in desp] for j in range(1,7)]
W["treino-excel"]=[
("Despesas",L("Treino: despesas do escritório, de janeiro a junho","Há cinco erros de propósito nesta aba. Ache antes de abrir o gabarito.",["Despesa",*mes,"Total"],tl,["","m","m","m","m","m","m","m"],[16,13,13,13,13,13,13,14],ent=[1,2,3,4,5,6])),
("Banco",L("O que saiu do banco","Diferença zero quer dizer que o mês bate. As outras dizem em que mês procurar.",["Mês","Saiu do banco","Total da planilha","Diferença","Situação"],[[mes[j],sum(certo[j]),f"='Despesas'!{'BCDEFG'[j]}14",f"=C{4+j}-B{4+j}",f'=IF(ABS(D{4+j})<0.01,"OK","Conferir")'] for j in range(6)],["","m","m","m",""],[14,16,18,14,14],alerta=[4,"OK"],ent=[1])),
("Gabarito",L("Os cinco erros","Só abra depois de tentar.",["Célula","O que está errado","Mostra","O certo","Como achar"],[
["H8","A soma da limpeza para em abril",4600,6900,"Compare a fórmula com a da linha de cima"],
["H5","O total da energia foi digitado por cima da fórmula",8745,8475,"Procure número onde as vizinhas têm fórmula"],
["F9","O valor de maio está gravado como texto e fica fora da soma",0,418,"A diferença de maio é exatamente esse valor"],
["E10","Um zero a mais no correio de abril",1040,104,"Procure o mês que foge do padrão e confira a nota"],
["D14","A soma de março não pega a última linha, o seguro",7983,8248,"A diferença de março é o valor do seguro"]],["","","m","m",""],[10,44,13,13,46])),
]
# ---------------------------------------------------------------- controle administrativo
HJ="'Parâmetros'!$B$4"; JN="'Parâmetros'!$B$5"
ct=[("Imobiliária Sol Nascente","Aluguel do galpão",4500,"2027-06-30",90,"Paulo"),("Rede Clara","Internet e telefone",890,"2027-02-01",30,"Renata"),("Limpa Bem","Limpeza do galpão",2380,"2027-03-01",45,"Renata"),("Seguradora Farol","Seguro do galpão",265,"2027-02-27",30,"Paulo"),
("Copa & Cia","Café e água",410,"2027-09-10",30,"Renata"),("Frota Leve","Aluguel de uma van",3100,"2027-04-05",60,"Paulo"),("Sistema Nota Certa","Emissão de notas",349,"2027-11-30",30,"Financeiro"),("Vigia 24h","Alarme e câmeras",620,"2026-12-20",30,"Paulo")]
li=[("Alvará de funcionamento","Prefeitura","2027-03-31",60,"Paulo"),("Licença dos bombeiros","Corpo de Bombeiros","2027-01-29",60,"Paulo"),("Licença sanitária","Vigilância sanitária","2027-08-15",90,"Renata"),("Certificado digital da empresa","Autoridade certificadora","2027-02-10",30,"Financeiro"),("Certidão negativa federal","Receita Federal","2027-05-18",15,"Financeiro"),("Recarga dos extintores","Empresa credenciada","2027-01-10",20,"Renata")]
co=[("Valor por mês",2380,2150,2490),("Produtos por mês",0,380,0),("Taxa de início",0,300,0),("Meses de contrato",12,12,12)]
ta=[("Terceira cotação da copa","Renata","2027-01-08","Não"),("Fechar o restaurante para 25 pessoas","Paulo","2026-12-30","Sim"),("Consertar a porta do galpão","",None,"Não"),("Enviar documentos ao contador","Renata","2026-12-28","Não"),("Renovar a licença dos bombeiros","Paulo","2027-01-15","Não")]
W["controle-administrativo"]=[
("Parâmetros",L("Controle administrativo: parâmetros","A data está fixa para o exemplo. No uso real, troque por =HOJE().",["Item","Valor"],[["Data de referência",d("2027-01-04")],["Dias para começar a preparar",45]],["","d"],[32,16],ent=[1],cel={"B5":"i"})),
("Contratos",L("Contratos: quando avisar","A data que importa é a data-limite para avisar, e não o vencimento.",["Fornecedor","Objeto","Valor por mês","Vencimento","Dias de aviso","Data-limite","Dias que faltam","Situação","Responsável"],[[a,b,c,d(v),n,f"=D{4+i}-E{4+i}",f"=F{4+i}-{HJ}",f'=IF(D{4+i}<{HJ},"Vencido",IF(G{4+i}<=0,"Avisar agora",IF(G{4+i}<={JN},"Preparar","Em dia")))',q] for i,(a,b,c,v,n,q) in enumerate(ct)],["","","m","d","i","d","i","",""],[26,22,14,13,10,13,11,15,14],alerta=[7,"Em dia"],ent=[0,1,2,3,4,8])),
("Licenças",L("Alvarás, licenças e certidões","Os prazos são do exemplo. Confirme os seus com cada órgão e com o contador.",["Documento","Quem emite","Vence em","Dias para renovar","Começar em","Situação","Responsável"],[[a,b,d(v),n,f"=C{4+i}-D{4+i}",f'=IF(C{4+i}<{HJ},"Vencido",IF(E{4+i}<={HJ},"Começar agora",IF(E{4+i}-{HJ}<={JN},"Preparar","Em dia")))',q] for i,(a,b,v,n,q) in enumerate(li)],["","","d","i","d","",""],[32,26,13,12,13,16,14],alerta=[5,"Em dia"],ent=[0,1,2,3,6])),
("Cotações",L("Três propostas na mesma régua","Compare o custo total do período, e não o preço da capa.",["Item","Limpa Bem","Brilho Total","Casa Clara"],[*[list(x) for x in co],["Custo total",*[f"=({c}4+{c}5)*{c}7+{c}6" for c in "BCD"]],["Diferença para a menor",*[f"={c}8-MIN($B$8:$D$8)" for c in "BCD"]]],["","m","m","m"],[26,16,16,16],ent=[1,2,3],cel={"B7":"i","C7":"i","D7":"i"})),
("Tarefas",L("Pendências das reuniões","Sem dono ou sem prazo, a tarefa não anda. A situação mostra as duas coisas.",["O quê","Quem","Até quando","Feito?","Situação"],[[a,q,d(v) if v else None,f,f'=IF(D{4+i}="Sim","OK",IF(OR(B{4+i}="",C{4+i}=""),"Falta dono ou prazo",IF(C{4+i}<{HJ},"Atrasada","No prazo")))'] for i,(a,q,v,f) in enumerate(ta)],["","","d","",""],[40,14,14,10,22],lista={3:["Sim","Não"]},ent=[0,1,2,3])),
]
# ---------------------------------------------------------------- orçamento da família (Família Moreira, a mesma do aplicativo)
CB="'Combinados'!"; CT="Contas!"; GT="Gastos!"; HO="'Combinados'!$B$4"
cf=[("Aluguel","Conta da casa",5,1450,"2027-01-05"),("Empréstimo do banco","Dívida",7,374.03,"2027-01-07"),("Transporte da escola","Conta da casa",8,260,"2027-01-08"),("Internet","Conta da casa",10,99.9,"2027-01-10"),("Carnê da máquina de lavar","Dívida",12,149,"2027-01-12"),("Água","Conta da casa",15,94.1,"2027-01-15"),("Cartão atrasado","Dívida",18,460,None),("Luz","Conta da casa",20,182.4,"2027-01-20"),("Celular","Conta da casa",25,79.8,None)]
gf=[("2027-01-02","Compras do mês","Mercado",412.3,"Débito","Ana"),("2027-01-03","Pizzaria","Comer fora",96,"Pix","Davi"),("2027-01-04","Posto","Transporte",150,"Débito","Davi"),("2027-01-06","Farmácia","Saúde",120,"Cartão","Ana"),("2027-01-07","Padaria","Comer fora",47.9,"Dinheiro","Ana"),("2027-01-08","Feira e açougue","Mercado",186.45,"Pix","Davi"),("2027-01-09","Restaurante","Comer fora",138.1,"Cartão","Ana"),("2027-01-10","Cinema","Lazer",120,"Cartão","Davi"),
("2027-01-11","Ração","Bichos",90,"Pix","Ana"),("2027-01-12","Recarga do bilhete","Transporte",120,"Pix","Ana"),("2027-01-13","Salão","Roupas e cuidados",80,"Pix","Ana"),("2027-01-14","Mercado","Mercado",298.75,"Débito","Davi"),("2027-01-15","Presente de aniversário","Presentes",40,"Pix","Ana"),("2027-01-16","Lanchonete","Comer fora",128,"Cartão","Davi"),("2027-01-18","Posto","Transporte",120,"Débito","Davi"),("2027-01-20","Mercado","Mercado",162.5,"Débito","Ana")]
en=[("Mercado",1100),("Comer fora",350),("Transporte",450),("Saúde",180),("Lazer",200),("Bichos",120),("Roupas e cuidados",150),("Presentes",0),("Outros",0)]
W["orcamento-da-familia"]=[
("Combinados",L("Orçamento da família: o que combinamos","Troque os valores em amarelo. A data está fixa para o exemplo. No uso real, troque por =HOJE().",["Item","Valor"],[["Hoje",d("2027-01-22")],["Salário da Ana",4200],["Salário do Davi",2350],["Outra entrada do mês",0],["Separar para guardar",200],["Separar para adiantar dívida",150]],["","m"],[32,18],ent=[1],cel={"B4":"d"})),
("Contas",L("Contas com data","Uma linha por conta. Pagou? Escreva a data. A coluna Situação avisa o que vence em 7 dias.",["Conta","Tipo","Dia","Valor","Paga em","Vence em","Situação"],[[a,t,n,v,d(q) if q else None,f"=DATE(YEAR({HO}),MONTH({HO}),MIN(C{4+i},DAY(EOMONTH({HO},0))))",f'=IF(E{4+i}<>"","Paga",IF(F{4+i}<{HO},"Atrasada",IF(F{4+i}-{HO}<=7,"Vence em 7 dias","No prazo")))'] for i,(a,t,n,v,q) in enumerate(cf)],["","","i","m","d","d",""],[28,16,8,14,13,13,17],alerta=[6,"Paga"],lista={1:["Conta da casa","Dívida"]},ent=[0,1,2,3,4])),
("Gastos",L("Gastos do dia a dia","Uma linha por gasto, no dia da compra. Fatura do cartão não entra aqui: ela é a soma destas linhas.",["Data","Onde","Envelope","Valor","Como pagou","Quem"],[[d(a),b,c,v,p,q] for a,b,c,v,p,q in gf],["d","","","m","",""],[13,26,20,14,14,12],lista={2:[e[0] for e in en],4:["Débito","Pix","Cartão","Dinheiro"]},ent=[0,1,2,3,4,5])),
("Envelopes",L("Quanto cabe em cada envelope","Só o limite é digitado. O resto sai da aba Gastos.",["Envelope","Limite do mês","Já saiu","Ainda cabe","Usado","Situação"],[[a,v,f"=SUMIFS({GT}$D$4:$D$1000,{GT}$C$4:$C$1000,A{4+i})",f"=B{4+i}-C{4+i}",f"=IF(B{4+i}=0,0,C{4+i}/B{4+i})",f'=IF(C{4+i}>B{4+i},IF(B{4+i}=0,"Sem limite","Passou do limite"),IF(E{4+i}>=0.85,"Perto do limite","OK"))'] for i,(a,v) in enumerate(en)],["","m","m","m","p",""],[22,16,14,14,10,18],alerta=[5,"OK"],ent=[1])),
("Resumo",L("O mês em dez linhas","A última linha é a que vai para a porta da geladeira.",["Item","Valor"],[["Entra no mês",f"=SUM({CB}B5:B7)"],["Contas da casa",f'=SUMIFS({CT}$D$4:$D$200,{CT}$B$4:$B$200,"Conta da casa")'],["Parcelas das dívidas",f'=SUMIFS({CT}$D$4:$D$200,{CT}$B$4:$B$200,"Dívida")'],["Separado para guardar e para adiantar dívida",f"={CB}B8+{CB}B9"],["Para viver no mês","=B4-B5-B6-B7"],["Já saiu em gastos",f"=SUM({GT}$D$4:$D$1000)"],["Ainda cabe","=B8-B9"],["Dias até o fim do mês, contando hoje",f"=DAY(EOMONTH({HO},0))-DAY({HO})+1"],["Dá para gastar por dia","=IF(B10>0,ROUND(B10/B11,2),0)"]],["","m"],[46,18],cel={"B11":"i"})),
]
# ---------------------------------------------------------------- plano das dívidas: a mesma conta de orcamento/contas.js, mês a mês, com arredondamento em centavos
DV="'Dívidas'!"; PM="'Parâmetros'!"; FI="Fila!"; CA="'Cálculo'!"; MM="'Mês a mês'!"; NM=60; UL=3+NM
dvs=[("Cartão atrasado",2850,.115,460,1),("Empréstimo do banco",6200,.032,374.03,2),("Carnê da máquina de lavar",894,0,149,3),(None,None,None,None,4)]
def pos(c,r): return f"INDEX({DV}${c}$4:${c}$7,MATCH(A{r},{DV}$E$4:$E$7,0))"
fila=[[k+1,f'=IFERROR(IF({pos("A",4+k)}="","(livre)",{pos("A",4+k)}),"(livre)")',f"=IFERROR(N({pos('B',4+k)}),0)",f"=IFERROR(N({pos('C',4+k)}),0)",f"=IFERROR(N({pos('D',4+k)}),0)",f'=IF(C{4+k}=0,"-",IF(COUNTIF({MM}{"BCDE"[k]}$4:{"BCDE"[k]}${UL},">0")>={NM},"Mais de {NM}",COUNTIF({MM}{"BCDE"[k]}$4:{"BCDE"[k]}${UL},">0")+1))'] for k in range(4)]
calc=[];mes=[]
for t in range(NM):
    r=4+t; ant=lambda c,k:f"{FI}$C${4+k}" if t==0 else f"{MM}{c}{r-1}"
    dk=[f"=ROUND({ant('BCDE'[k],k)}*(1+{FI}$D${4+k}),2)" for k in range(4)]
    rk=[f"=MAX(0,ROUND({'BCDE'[k]}{r}-{FI}$E${4+k},2))" for k in range(4)]
    so=f"=ROUND({PM}$B$4+SUM({FI}$E$4:$E$7)-SUM(B{r}:E{r})+SUM(F{r}:I{r}),2)"
    sp=[f"=MAX(0,ROUND({(f'{FI}$C${4+k}' if t==0 else f'{c}{r-1}')}*(1+{FI}$D${4+k})-{FI}$E${4+k},2))" for k,c in enumerate("KLMN")]
    jp="=ROUND("+"+".join(f"ROUND({(f'{FI}$C${4+k}' if t==0 else f'{c}{r-1}')}*{FI}$D${4+k},2)" for k,c in enumerate("KLMN"))+",2)"
    q1=f"INDEX({DV}$B$4:$B$7,{PM}$B$7)"; q2=f"INDEX({DV}$C$4:$C$7,{PM}$B$7)"; q3=f"INDEX({DV}$D$4:$D$7,{PM}$B$7)"
    h1=f"=MAX(0,ROUND({q1 if t==0 else f'P{r-1}'}*(1+{q2})-{q3},2))"
    h2=f"=MAX(0,ROUND({q1 if t==0 else f'Q{r-1}'}*(1+Proposta!$C$6)-{q3},2))"
    calc.append([t+1,*dk,*rk,so,*sp,jp,h1,h2])
    S=f"{CA}J{r}"; F_=[f"{CA}{c}{r}" for c in "FGHI"]
    mes.append([t+1,*[f"=MAX(0,ROUND({F_[k]}-"+(S if k==0 else f"MAX(0,{S}-{'-'.join(F_[:k])})")+",2))" for k in range(4)],f"=ROUND(SUM({CA}B{r}:E{r})-"+(f"SUM({FI}$C$4:$C$7)" if t==0 else f"SUM(B{r-1}:E{r-1})")+",2)",f"=ROUND(SUM({CA}B{r}:E{r})-SUM(B{r}:E{r}),2)",f"=SUM(B{r}:E{r})"])
soz=lambda c,ini,j:f"=ROUND(ROUND({ini}*(1+{j}),2)+SUMPRODUCT(ROUND({CA}{c}4:{c}{UL-1}*(1+{j}),2))-SUM({CA}{c}4:{c}{UL}),2)"
W["dividas-da-familia"]=[
("Parâmetros",L("Plano das dívidas: parâmetros","A sobra é o que vocês separam por mês além das parcelas. As três últimas linhas são da proposta do banco.",["Item","Valor"],[["Sobra por mês para adiantar",150],["Proposta: valor da parcela",239],["Proposta: número de parcelas",24],["Proposta: linha da dívida que ela troca (1 a 4)",1]],["","m"],[46,16],ent=[1],cel={"B6":"i","B7":"i"})),
("Dívidas",L("Todas na mesa","Preencha as colunas em amarelo. No lugar na fila, 1 recebe a sobra primeiro. Não repita números.",["Dívida","Saldo hoje","Juro ao mês","Parcela","Lugar na fila","Juro do 1º mês","Situação","Pelo maior juro","Pela menor dívida"],[[*x,f"=ROUND(B{4+i}*C{4+i},2)",f'=IF(N(B{4+i})=0,"-",IF(F{4+i}>=D{4+i},"Cresce: negocie já","Diminui"))',f'=IF(N(B{4+i})=0,"-",SUMPRODUCT(--($C$4:$C$7>C{4+i}))+COUNTIF($C$4:C{4+i},C{4+i}))',f'=IF(N(B{4+i})=0,"-",SUMPRODUCT(($B$4:$B$7>0)*($B$4:$B$7<B{4+i}))+COUNTIF($B$4:B{4+i},B{4+i}))'] for i,x in enumerate(dvs)],["","m","p","m","i","m","","i","i"],[30,15,13,14,14,16,19,16,18],alerta=[6,"Diminui"],ent=[0,1,2,3,4])),
("Fila",L("A fila, e quando cada uma acaba","Mude o lugar na fila na aba Dívidas e veja o mês mudar aqui.",["Lugar","Dívida","Saldo hoje","Juro ao mês","Parcela","Acaba no mês"],fila,["i","","m","p","m","i"],[9,30,15,13,14,16])),
("Resumo",L("O que a fila economiza","Compara a sua fila com pagar só as parcelas e gastar a folga.",["Item","Valor"],[["Soma das dívidas hoje",f"=SUM({DV}B4:B7)"],["Sai por mês, com a sobra",f"=SUM({DV}D4:D7)+{PM}B4"],["Com a fila: tudo pago em quantos meses",f'=IF(COUNTIF({MM}H4:H{UL},">0")>={NM},"Mais de {NM}",COUNTIF({MM}H4:H{UL},">0")+1)'],["Com a fila: juros no total",f"=SUM({MM}F4:F{UL})"],["Só as parcelas: tudo pago em quantos meses",f'=IF(SUMPRODUCT(--({CA}K{UL}:N{UL}>0))>0,"Mais de {NM}",SUMPRODUCT(--({CA}K4:K{UL}+{CA}L4:L{UL}+{CA}M4:M{UL}+{CA}N4:N{UL}>0))+1)'],["Só as parcelas: juros no total",f"=SUM({CA}O4:O{UL})"],["Economia em juros","=B9-B7"]],["","m"],[46,18],cel={"B6":"i","B8":"i"})),
("Proposta",L("A proposta do banco vale a pena?","Olhe primeiro o total pago. A última coluna usa o juro da proposta com a parcela que vocês já pagam.",["Item","Hoje","Proposta como veio","Juro da proposta, parcela de hoje"],[["Saldo",f"={'INDEX('+DV+'$B$4:$B$7,'+PM+'$B$7)'}","=B4","=B4"],["Parcela",f"={'INDEX('+DV+'$D$4:$D$7,'+PM+'$B$7)'}",f"={PM}B5","=B5"],["Juro ao mês",f"={'INDEX('+DV+'$C$4:$C$7,'+PM+'$B$7)'}",f"=ROUND(RATE({PM}B6,-{PM}B5,B4),4)","=C6"],["Meses até acabar",f'=COUNTIF({CA}P4:P{UL},">0")+1',f"={PM}B6",f'=COUNTIF({CA}Q4:Q{UL},">0")+1'],["Total pago",soz("P","B4","B6"),"=C5*C7",soz("Q","B4","C6")],["Diferença para hoje","=B8-$B$8","=C8-$B$8","=D8-$B$8"],["Alívio por mês","=$B$5-B5","=$B$5-C5","=$B$5-D5"]],["","m","m","m"],[24,16,22,34],cel={"B6":"p","C6":"p","D6":"p","B7":"i","C7":"i","D7":"i"})),
("Mês a mês",L("Quanto falta em cada mês","As colunas seguem a ordem da aba Fila. O saldo já é o do fim do mês, depois do juro e do pagamento.",["Mês","1ª da fila","2ª da fila","3ª da fila","4ª da fila","Juros do mês","Pago no mês","Falta no total"],mes,["i","m","m","m","m","m","m","m"],[8,15,15,15,15,15,15,16])),
("Cálculo",L("Contas de apoio","Não precisa mexer aqui. É daqui que saem as outras abas.",["Mês","1ª com juro","2ª com juro","3ª com juro","4ª com juro","1ª após a parcela","2ª após a parcela","3ª após a parcela","4ª após a parcela","Sobra do mês","1ª só com a parcela","2ª só com a parcela","3ª só com a parcela","4ª só com a parcela","Juros só com as parcelas","Trocada: hoje","Trocada: juro novo"],calc,["i"]+["m"]*16,[8]+[17]*16)),
]
# ---------------------------------------------------------------- diário de execução do assistente
dia5=[("2027-01-11",8,4,4,0,0,"Não","Tudo certo"),("2027-01-12",9,4,3,0,0,"Não","O pagamento do P-284 entrou às 8h20, depois da leitura"),("2027-01-13",9,2,2,1,0,"Não","P-289 estava sem data, e ele não avisou"),("2027-01-14",10,3,3,0,1,"Não","Regra nova: pedido sem data vai para “Não sei”"),("2027-01-15",10,2,2,0,0,"Não","Tudo certo")]
K=1000; Q="'Diário'!"; As="'Assistente'!"
W["diario-de-execucao"]=[
("Assistente",L("Diário de execução: o assistente","Preencha os campos em amarelo. O teto depende do estrago possível, e não do histórico.",["Item","Valor"],[["Nome","Vigia de pedidos"],["Quem confere","Renata"],["Degrau de hoje","Avisar"],["Teto da tarefa","Preparar"],["Dias sem erro para subir",10]],["",""],[30,26],ent=[1],cel={"B8":"i"})),
("Diário",L("Uma linha por dia","Ele leu e não achou nada? Escreva a linha assim mesmo. Linha nova: copie a de cima para levar as fórmulas.",["Data","Leu","Apontou","Certos","Esquecidos","Não sei","Erro grave","O que aconteceu","Alarme falso","Dia","Dias bons seguidos"],[[d(a),l,p,c,e,n,g,o,f"=C{4+i}-D{4+i}",f'=IF(OR(C{4+i}>B{4+i},D{4+i}>C{4+i}),"Rever a linha",IF(G{4+i}="Sim","Erro grave",IF(I{4+i}+E{4+i}=0,"Bom","Com erro")))',(f'=IF(J{4+i}="Bom",1,0)' if i==0 else f'=IF(J{4+i}="Bom",K{3+i}+1,0)')] for i,(a,l,p,c,e,n,g,o) in enumerate(dia5)],["d","i","i","i","i","i","","","i","","i"],[13,9,11,10,13,10,13,52,14,14,20],alerta=[9,"Bom"],lista={6:["Não","Sim"]},ent=[0,1,2,3,4,5,6,7])),
("Resumo",L("Os dois números que decidem","O segundo número é o que ninguém vê: os casos que passaram em silêncio.",["Pergunta","Resposta"],[["Quantos itens ele leu",f"=SUM({Q}B4:B{K})"],["Quantos avisos ele deu",f"=SUM({Q}C4:C{K})"],["Avisos certos",f"=SUM({Q}D4:D{K})"],["Alarmes falsos","=B5-B6"],["Casos que ele não viu",f"=SUM({Q}E4:E{K})"],["Dos avisos, quantos estavam certos",'=IF(B5=0,"Sem aviso",B6/B5)'],["Dos casos de verdade, quantos ele achou",'=IF(B6+B8=0,"Sem caso",B6/(B6+B8))'],["Dias bons seguidos",f'=IF(COUNT({Q}A4:A{K})=0,0,INDEX({Q}K4:K{K},COUNT({Q}A4:A{K})))'],["Decisão",f'=IF(COUNT({Q}A4:A{K})=0,"Comece o diário",IF(INDEX({Q}G4:G{K},COUNT({Q}A4:A{K}))="Sim","Pause, desça um degrau e recomece a contagem",IF(B11>={As}B8,IF({As}B6={As}B7,"Já está no teto","Pode subir um degrau"),"Continue em "&LOWER({As}B6)&": faltam "&({As}B8-B11)&" dias bons")))']],["",""],[44,46],cel={"B4":"i","B5":"i","B6":"i","B7":"i","B8":"i","B9":"p","B10":"p","B11":"i"})),
]
# ---------------------------------------------------------------- entregas e fretes: os números da aula de logística
enL=[("P-309","Mercado Aurora","Capital","2027-02-15","2027-02-16","Rota Certa",4200,126,"Sim","Sim"),("P-310","Padaria Sol","Metropolitana","2027-02-15","2027-02-17","Rota Certa",1900,95,"Sim","Sim"),("P-311","Rede Bom Preço","Interior","2027-02-15","2027-02-23","Rota Certa",12600,504,"Sim","Sim"),("P-312","Hotel Mirante","Interior","2027-02-16","2027-02-22","Expresso Jatobá",5400,270,"Sim","Sim"),("P-313","Loja Canto Limpo","Capital","2027-02-16","2027-02-17","Rota Certa",2300,92,"Não","Sim"),("P-314","Mercado Aurora","Capital","2027-02-17","2027-02-18","Rota Certa",6800,204,"Sim","Sim"),("P-315","Rede Bom Preço","Interior","2027-02-17","2027-02-23","Expresso Jatobá",9500,475,"Sim","Sim"),("P-316","Padaria Sol","Metropolitana","2027-02-18","2027-02-24","Rota Certa",1600,80,"Sim","Sim"),("P-317","Hotel Mirante","Interior","2027-02-18","2027-02-24","Expresso Jatobá",4100,205,"Sim","Sim"),("P-318","Loja Canto Limpo","Capital","2027-02-22","2027-02-23","Rota Certa",2700,108,"Sim","Sim"),("P-319","Rede Bom Preço","Interior","2027-02-19",None,"Rota Certa",7300,292,None,None),("P-320","Mercado Aurora","Metropolitana","2027-02-24",None,"Rota Certa",5600,168,None,None)]
ntL={"P-319":"2027-02-23","P-320":"2027-02-25"}; T_=1000; Pq="'Parâmetros'!"; Eg="Entregas!"; Fe=f"{Pq}$B$8:$B$20"
def liL(i,x):
    r=4+i; p,c,g,s,e,t,v,f,co,cp=x
    return [p,c,g,d(s),f'=IF(OR(C{r}="",D{r}=""),"",IFERROR(WORKDAY(D{r},INDEX({Pq}$B$5:$B$7,MATCH(C{r},{Pq}$A$5:$A$7,0)),{Fe}),""))',(d(e) if e else None),t,v,f,f'=IF(F{r}="","Em aberto",IF(F{r}<=E{r},"Sim","Não"))',co,cp,d(ntL.get(p,e)),f'=IF(OR(E{r}="",G{r}=""),"Não sei",IF(F{r}<>"",IF(K{r}="Não","Entregue com falta",IF(L{r}<>"Sim","Sem comprovante","Sem pendência")),IF(E{r}<{Pq}$B$4,"Atrasada",IF(E{r}<=WORKDAY({Pq}$B$4,1,{Fe}),"Em risco",IF(NETWORKDAYS(M{r},{Pq}$B$4,{Fe})>2,"Parada","Sem pendência")))))']
siL=[("Entregue com falta","Ocorrência e aviso ao cliente"),("Sem comprovante","Pedido do comprovante"),("Atrasada","Cobrança à transportadora e aviso ao cliente"),("Em risco","Pergunta à transportadora"),("Parada","Pergunta à transportadora"),("Sem pendência","Nada: só entra na conta"),("Não sei","Completar a linha: falta a data ou a transportadora")]
W["entregas-e-fretes"]=[
("Parâmetros",L("Entregas e fretes: parâmetros","A data está fixa para o exemplo. No uso real, troque por =HOJE(). Feriados: escreva as datas a partir da linha 8.",["Item","Valor"],[["Data de referência",d("2027-02-26")],["Capital",1],["Metropolitana",2],["Interior",4],["Feriado",d("2027-03-26")]],["",""],[30,18],ent=[1],cel={"B4":"d","B5":"i","B6":"i","B7":"i","B8":"d"})),
("Entregas",L("Uma linha por entrega","A data prometida e a situação são calculadas. Linha nova: copie a de cima para levar as fórmulas.",["Pedido","Cliente","Região","Saída","Prometida","Entregue","Transportadora","Valor","Frete","No prazo","Completa","Comprovante","Última notícia","Situação"],[liL(i,x) for i,x in enumerate(enL)],["","","","d","d","d","","m","m","","","","d",""],[10,20,16,12,13,12,19,14,12,12,11,14,15,20],alerta=[13,"Sem pendência"],lista={2:["Capital","Metropolitana","Interior"],10:["Sim","Não"],11:["Sim","Não"]},ent=[0,1,2,3,5,6,7,8,10,11,12])),
("Indicadores",L("Cinco indicadores, e nenhum a mais","As porcentagens usam só o que já foi entregue. O que está em aberto fica fora.",["Indicador","Resultado"],[["Entregues",f"=COUNT({Eg}F4:F{T_})"],["No prazo",f'=IF(B4=0,"Sem entrega",COUNTIF({Eg}J4:J{T_},"Sim")/B4)'],["Completa",f'=IF(B4=0,"Sem entrega",SUMPRODUCT(({Eg}F4:F{T_}<>"")*({Eg}K4:K{T_}="Sim"))/B4)'],["No prazo e completa",f'=IF(B4=0,"Sem entrega",SUMPRODUCT(({Eg}J4:J{T_}="Sim")*({Eg}K4:K{T_}="Sim"))/B4)'],["Frete sobre a venda",f"=IF(SUM({Eg}H4:H{T_})=0,0,SUM({Eg}I4:I{T_})/SUM({Eg}H4:H{T_}))"],["Atrasadas hoje",f'=COUNTIF({Eg}N4:N{T_},"Atrasada")'],["Em risco hoje",f'=COUNTIF({Eg}N4:N{T_},"Em risco")']],["",""],[34,18],cel={"B4":"i","B5":"p","B6":"p","B7":"p","B8":"p","B9":"i","B10":"i"})),
("Avisos",L("O que cada situação pede","Vale a primeira que combinar. Aviso ao cliente só sai depois da aprovação de uma pessoa.",["Situação","Quantas hoje","O que preparar"],[[a,f"=COUNTIF({Eg}N4:N{T_},A{4+i})",b] for i,(a,b) in enumerate(siL)],["","i",""],[24,16,52])),
("Transportadoras",L("Quem cumpre o combinado","Poucas entregas enganam: olhe também a quantidade.",["Transportadora","Entregues","No prazo","Parte no prazo","Frete médio"],[[n,f'=SUMPRODUCT(({Eg}G4:G{T_}=A{4+i})*({Eg}F4:F{T_}<>""))',f'=SUMPRODUCT(({Eg}G4:G{T_}=A{4+i})*({Eg}J4:J{T_}="Sim"))',f'=IF(B{4+i}=0,"Sem entrega",C{4+i}/B{4+i})',f'=IFERROR(SUMIFS({Eg}I4:I{T_},{Eg}G4:G{T_},A{4+i})/COUNTIF({Eg}G4:G{T_},A{4+i}),0)'] for i,n in enumerate(["Rota Certa","Expresso Jatobá"])],["","i","i","p","m"],[24,14,14,16,16])),
("Cotação",L("Compare pelo total do mês","Troque os valores em amarelo. O atraso custa a reentrega, o desconto e o tempo da equipe.",["Proposta","Entregas","Preço por entrega","Atraso","Custo de um atraso","Frete do mês","Custo dos atrasos","Total"],[[n,40,p,a,400,f"=B{4+i}*C{4+i}",f"=B{4+i}*D{4+i}*E{4+i}",f"=F{4+i}+G{4+i}"] for i,(n,p,a) in enumerate([("Rota Certa",320,.2),("Expresso Jatobá",370,.05)])]+[["Empate, por atraso",None,None,None,'=IF(D4=D5,"Não há",(C5-C4)/(D4-D5))',None,None,None]],["","i","m","p","m","m","m","m"],[24,12,18,12,20,16,18,16],ent=[1,2,3])),
]
# ---------------------------------------------------------------- calendário de publicações: LinkedIn e Instagram
cpL=[("2027-02-02","LinkedIn","Aprendi","A pergunta feita tarde demais","Atrasos caíram 64%","Publicada",1900,38,0,"Começo com cena funcionou"),("2027-02-04","LinkedIn","Como faço","O quadro de entregas em três colunas","Rotina da equipe","Publicada",2400,24,0,"Gente pediu o modelo"),("2027-02-09","LinkedIn","Bastidor","O teste que falhou: avisos demais","Diário do Vigia","Publicada",800,32,0,"Menos alcance, mais conversa"),("2027-02-11","LinkedIn","Opinião","Prazo combinado vale mais que prazo curto","Experiência própria","Aprovada",None,None,None,""),("2027-02-16","Instagram","Vender","Fornada de sexta: reserve","Ficha da marca","Publicada",900,12,18,"Convite claro vendeu mais"),("2027-02-17","Instagram","Ensinar","Como guardar o pão","Ficha da marca","Publicada",1200,21,4,"Muita gente guardou"),("2027-02-23","Instagram","Aproximar","O forno às 5h","Cena real","Rascunho",None,None,None,""),("2027-02-25","LinkedIn","Aprendi","","","Ideia",None,None,None,"")]
Pu="'Publicações'!"
W["calendario-de-publicacoes"]=[
("Publicações",L("Calendário de publicações","Uma linha por publicação. Só passa para “Aprovada” depois da sua leitura.",["Data","Rede","Tipo","Tema","Fato que sustenta","Etapa","Alcance","Comentários","Vendas ou contatos","O que aprendi","Taxa de conversa","Falta algo?"],[[d(x[0]),*x[1:],f'=IF(N(G{4+i})=0,"Sem dado",N(H{4+i})/G{4+i})',f'=IF(D{4+i}="","Falta o tema",IF(E{4+i}="","Falta o fato",IF(AND(F{4+i}="Publicada",G{4+i}=""),"Falta o resultado","OK")))'] for i,x in enumerate(cpL)],["d","","","","","","i","i","i","","p",""],[13,12,13,40,24,13,11,14,20,32,17,20],alerta=[11,"OK"],lista={1:["LinkedIn","Instagram"],2:["Aprendi","Como faço","Bastidor","Opinião","Vender","Ensinar","Aproximar"],5:["Ideia","Rascunho","Revisada","Aprovada","Publicada"]},ent=[0,1,2,3,4,5,6,7,8,9])),
("Resumo",L("O que repetir","Poucas publicações enganam. Espere pelo menos quatro de cada rede antes de concluir.",["Rede","Publicadas","Alcance somado","Comentários","Taxa de conversa","Vendas ou contatos"],[[n,f'=COUNTIFS({Pu}B4:B203,A{4+i},{Pu}F4:F203,"Publicada")',f"=SUMIFS({Pu}G4:G203,{Pu}B4:B203,A{4+i})",f"=SUMIFS({Pu}H4:H203,{Pu}B4:B203,A{4+i})",f'=IF(C{4+i}=0,"Sem dado",D{4+i}/C{4+i})',f"=SUMIFS({Pu}I4:I203,{Pu}B4:B203,A{4+i})"] for i,n in enumerate(["LinkedIn","Instagram"])],["","i","i","i","p","i"],[16,14,18,16,18,22])),
]
# ---------------------------------------------------------------- MiniERP (Confeitaria Três Colheres, de Joana e Otávio, a mesma das aulas de minierp.js)
# Cada fato é escrito uma vez: em Produtos, Movimentos ou Contas. O resto calcula. Mudou um número? Rode node minierp.teste.js
PR=[("Bolo de pote",4.1,9,15,40),("Brigadeiro",.85,2.5,50,200),("Torta, fatia",5.6,12,8,24),("Bolo inteiro",38,85,1,6),("Suco",2.3,6,12,30)]
VE=[(0,"Bolo de pote",4,"Dinheiro"),(0,"Bolo de pote",4,"Pix"),(0,"Brigadeiro",18,"Dinheiro"),(0,"Brigadeiro",12,"Pix"),(0,"Torta, fatia",3,"Pix"),(0,"Suco",4,"Pix"),(1,"Bolo de pote",4,"Dinheiro"),(1,"Brigadeiro",9,"Cartão"),(1,"Brigadeiro",9,"Pix"),(1,"Torta, fatia",6,"Pix"),(1,"Suco",2,"Pix"),
(2,"Bolo de pote",4,"Dinheiro"),(2,"Brigadeiro",22,"Cartão"),(2,"Brigadeiro",20,"Cartão"),(2,"Torta, fatia",3,"Dinheiro"),(2,"Bolo inteiro",1,"Pix"),(2,"Suco",3,"Dinheiro"),(2,"Suco",7,"Pix"),(3,"Bolo de pote",3,"Cartão"),(3,"Brigadeiro",13,"Dinheiro"),(3,"Brigadeiro",9,"Pix"),(3,"Torta, fatia",5,"Dinheiro"),(3,"Suco",5,"Pix"),(3,"Suco",3,"Pix"),
(4,"Bolo de pote",4,"Cartão"),(4,"Bolo de pote",6,"Pix"),(4,"Brigadeiro",22,"Cartão"),(4,"Brigadeiro",20,"Pix"),(4,"Torta, fatia",5,"Pix"),(4,"Bolo inteiro",2,"Pix"),(4,"Suco",5,"Cartão"),(4,"Suco",5,"Cartão"),(5,"Bolo de pote",7,"Cartão"),(5,"Bolo de pote",7,"Pix"),(5,"Brigadeiro",30,"Cartão"),(5,"Brigadeiro",42,"Pix"),(5,"Torta, fatia",5,"Pix"),(5,"Bolo inteiro",3,"Cartão"),(5,"Suco",1,"Pix")]
FZ=[(2,"Bolo inteiro",2),(2,"Suco",12),(3,"Bolo de pote",20),(4,"Brigadeiro",60),(4,"Torta, fatia",8)]
sg=d("2027-01-18"); dia=lambda n:sg+D.timedelta(days=n); preco={a:c for a,b,c,_,_ in PR}
mv=sorted([(n,1,"Venda",p,q,q*preco[p],f,None) for n,p,q,f in VE]+[(n,0,"Produção",p,q,None,None,None) for n,p,q in FZ]+[(5,2,"Perda","Brigadeiro",4,None,None,"Contagem de sábado: amassaram na caixa")],key=lambda x:(x[0],x[1]))
Mv="Movimentos!"; Pd="Produtos!"; Pn="Painel!"; N=1000
def ms(col,*c):  # soma da coluna de Movimentos, com as condições pedidas
    return f"SUMIFS({Mv}${col}$4:${col}${N},"+",".join(f"{Mv}${k}$4:${k}${N},{v}" for k,v in c)+")"
semana=[("A",f'">="&{Pn}$B$4'),("A",f'"<="&{Pn}$B$4+6')]; antes=[("A",f'"<"&{Pn}$B$4')]
conf=lambda r:(f'=IF(COUNTIF({Pd}$A$4:$A${N},C{r})=0,"Produto não cadastrado",IF(A{r}>{Pn}$B$4+6,"Data depois da semana",IF(N(D{r})=0,"Falta a quantidade",IF(AND(B{r}="Venda",F{r}=""),"Falta a forma",IF(AND(F{r}="Fiado",G{r}=""),"Falta o nome",IF(AND(OR(B{r}="Perda",B{r}="Ajuste",D{r}<0),G{r}=""),"Falta o motivo",'
  f'IF(B{r}<>"Venda","OK",IF(ABS(E{r}/D{r}/INDEX({Pd}$C$4:$C${N},MATCH(C{r},{Pd}$A$4:$A${N},0))-1)>0.3,"Confira o valor","OK"))))))))')
et=[]
for i in range(len(PR)):
    r=4+i; q=lambda t,w:ms("D",("C",f"$A{r}"),("B",f'"{t}"'),*w)
    et.append([f"={Pd}A{r}",f"={Pd}E{r}+{q('Produção',antes)}+{q('Compra',antes)}+{q('Ajuste',antes)}-{q('Venda',antes)}-{q('Perda',antes)}",f"={q('Produção',semana)}+{q('Compra',semana)}",f"={q('Venda',semana)}",f"={q('Ajuste',semana)}-{q('Perda',semana)}",f"=B{r}+C{r}-D{r}+E{r}",f"={Pd}D{r}",f'=IF(F{r}<=G{r},"Repor","OK")',f"=F{r}*{Pd}B{r}"])
cx=[]
for i,n in enumerate(["Segunda","Terça","Quarta","Quinta","Sexta","Sábado","Domingo"]):
    r=4+i; h=[("A",f"$B{r}")]; ct=lambda t:f'SUMIFS(Contas!$D$4:$D${N},Contas!$B$4:$B${N},"{t}",Contas!$E$4:$E${N},$B{r})'; v=lambda f,w=h:ms("E",("B",'"Venda"'),("F",f'"{f}"'),*w)
    cx.append([n,f"={Pn}$B$4+{i}",f"={ms('E',('B','\"Venda\"'),*h)}",f"={v('Pix')}+{v('Dinheiro')}",f"={v('Cartão',[('A',f'$B{r}-{Pn}$B$8')])}*(1-{Pn}$B$6)",f"={ct('A receber')}+{ct('Aporte')}",f"={ct('Despesa')}+{ct('Retirada')}",f"={ct('Compra')}",f"=D{r}+E{r}+F{r}-G{r}-H{r}",(f"={Pn}$B$5+I4" if i==0 else f"=J{r-1}+I{r}")])
cs=lambda t,k,*x:f'SUMIFS(Contas!$D$4:$D${N},Contas!$B$4:$B${N},"{t}",Contas!${k}$4:${k}${N},">="&$B$4,Contas!${k}$4:${k}${N},"<="&$B$4+6)'
vd=lambda f=None,k="E":ms(k,("B",'"Venda"'),*([("F",f'"{f}"')] if f else []),*semana).replace(Pn,"")
sm=lambda t:ms("H",("B",f'"{t}"'),*semana).replace(Pn,"")
W["minierp-planilha"]=[
("Painel",L("MiniERP: a semana em uma tela","Troque só o que está em amarelo. O resto calcula sozinho, a partir de Produtos, Movimentos e Contas.",["Item","Valor","O que quer dizer"],[
["Semana que começa em",sg,"Sempre uma segunda-feira"],["Dinheiro no início da semana",800,"Gaveta e conta da loja"],["Taxa do cartão",.035,"A que está no seu contrato"],["Margem que eu quero",.5,"A parte do preço que fica com a loja"],["Dias para o cartão cair",30,"Pergunte para a maquininha"],
["Vendas da semana",f"={vd()}","Tudo que saiu, pago ou não"],["Custo do que foi vendido",f"={vd(None,'H')}","Ingredientes do que saiu"],["Taxa do cartão, em reais",f"=ROUND({vd('Cartão')}*$B$6,2)","O preço de vender no cartão"],["Despesas da semana",f"={cs('Despesa','A')}","Contas que vencem na semana"],["Perdas, pelo custo",f"={sm('Perda')}","O que estragou ou sumiu"],["Resultado: o lucro",f"=B9-B10-B11-B12-B13","O filme da semana"],
["Pix e dinheiro",f"={vd('Pix')}+{vd('Dinheiro')}","Entrou no dia"],["Cartão que caiu","=SUM(Caixa!E4:E10)","Vendas antigas que chegaram"],["Contas recebidas",f"={cs('A receber','E')}+{cs('Aporte','E')}","Fiado, encomenda e dinheiro que a sociedade pôs"],["Despesas pagas",f"={cs('Despesa','E')}","O que saiu de verdade"],["Compras pagas",f"={cs('Compra','E')}","Ingredientes e mercadoria"],["Retiradas",f"={cs('Retirada','E')}","O que a sociedade tirou para si"],["Ficou no caixa","=B15+B16+B17-B18-B19-B20","A foto da semana"],
["Cartão para chegar",f"={vd('Cartão')}-B11","Explica a diferença entre lucro e caixa"],["Produtos para repor",'=COUNTIF(Estoque!H4:H1000,"Repor")',"Veja quais, em Estoque"],["Linhas para conferir",f'=COUNTA({Mv}I4:I{N})-COUNTIF({Mv}I4:I{N},"OK")',"Zero é o que você quer ver"]],["","m",""],[30,18,40],ent=[1],cel={"B4":"d","B6":"p","B7":"p","B8":"i","B23":"i","B24":"i"})),
("Produtos",L("Produtos: o preço mora aqui","Um produto por linha. O preço mínimo já conta a taxa e a margem do Painel.",["Produto","Custo","Preço","Mínimo","Havia no início","Preço mínimo","Sobra por venda","Situação"],[[a,b,c,m,h,f"=B{4+i}/(1-{Pn}$B$6-{Pn}$B$7)",f"=C{4+i}-B{4+i}",f'=IF(C{4+i}<ROUND(F{4+i},2),"Rever","Passa")'] for i,(a,b,c,m,h) in enumerate(PR)],["","m","m","i","i","m","m",""],[18,12,12,10,15,14,16,12],alerta=[7,"Passa"],ent=[0,1,2,3,4])),
("Movimentos",L("Movimentos: o que aconteceu","Uma linha por fato. Errou? Não apague: escreva o movimento contrário, com sinal de menos e o motivo. Linha nova: copie a de cima para levar as fórmulas.",["Data","Tipo","Produto","Quantidade","Valor","Forma","Nome ou motivo","Custo","Conferência"],[[dia(n),t,p,q,v,f,g,f"=IFERROR(D{4+i}*INDEX({Pd}$B$4:$B${N},MATCH(C{4+i},{Pd}$A$4:$A${N},0)),0)",conf(4+i)] for i,(n,_,t,p,q,v,f,g) in enumerate(mv)],["d","","","i","m","","","m",""],[13,12,17,12,12,12,36,12,24],alerta=[8,"OK"],lista={1:["Venda","Produção","Compra","Perda","Ajuste"],5:["Pix","Dinheiro","Cartão","Fiado"]},ent=[0,1,2,3,4,5,6])),
("Contas",L("Contas: o que sai, o que entra e quando","Despesa e compra saem. A receber entra, e fiado também mora aqui. Retirada é o dinheiro que a sociedade tira para si; aporte, o que ela põe. Pagou ou recebeu? Escreva o dia.",["Vencimento","Tipo","Descrição","Valor","Pago em","Situação"],[[d(a),t,c,v,(d(p) if p else None),f'=IF(E{4+i}<>"","Paga",IF(A{4+i}<={Pn}$B$4+6,"Vence nesta semana","A vencer"))'] for i,(a,t,c,v,p) in enumerate([("2027-01-19","Despesa","Gás",95,"2027-01-19"),("2027-01-19","Compra","Ingredientes de terça",103.6,"2027-01-19"),("2027-01-20","Despesa","Embalagens",66,"2027-01-20"),("2027-01-21","Despesa","Energia",84.5,"2027-01-21"),("2027-01-21","Compra","Ingredientes de quinta",177.8,"2027-01-21"),("2027-01-22","Despesa","Aluguel, parte da semana",280,"2027-01-22"),("2027-01-23","Despesa","Ajuda de sábado",120,"2027-01-23"),("2027-01-27","Compra","Farinha e chocolate",312,None),("2027-01-30","A receber","Encomenda da festa da Lúcia",150,None)])],["d","","","m","d",""],[13,12,30,13,13,20],alerta=[5,"Paga"],lista={1:["Despesa","Compra","A receber","Retirada","Aporte"]},ent=[0,1,2,3,4])),
("Estoque",L("Estoque: ninguém digita aqui","Havia, mais o que foi feito, menos o que saiu. Produto novo: copie a última linha para baixo.",["Produto","Havia","Fez","Vendeu","Perda e ajuste","Ficou","Mínimo","Situação","Dinheiro parado"],et,["","i","i","i","i","i","i","","m"],[18,10,10,10,15,10,10,12,16],alerta=[7,"OK"])),
("Caixa",L("Caixa: o dinheiro, dia a dia","Compare as duas primeiras colunas de dinheiro: vender e receber são dias diferentes.",["Dia","Data","Vendas do dia","Recebido na hora","Cartão que caiu","Contas recebidas","Despesas e retiradas","Compras pagas","Ficou no dia","Saldo"],cx,["","d","m","m","m","m","m","m","m","m"],[12,13,14,17,16,17,14,14,14,14])),
]

# ================================================================ grava, calcula, confere e exporta
FMT={"m":'"R$" #,##0.00',"d":"dd/mm/yyyy","p":"0.0%","i":"#,##0","n":"#,##0.0"}
out={}
for nome,abas in W.items():
    wb=Workbook(); wb.remove(wb.active)
    for n,a in abas:
        ws=wb.create_sheet(n); ws["A1"]=a["titulo"]; ws["A2"]=a["nota"]
        for j,c in enumerate(a["cab"]): ws.cell(3,j+1,c)
        for i,l in enumerate(a["lin"]):
            for j,v in enumerate(l):
                if v is not None and v!="": ws.cell(4+i,j+1,v)
    p=f"{tmp}/{nome}.xlsx"; wb.save(p)
    subprocess.run(["soffice","--headless","--convert-to","xlsx:Calc MS Excel 2007 XML","--outdir",tmp+"/calc",p],check=True,capture_output=True)
    v=load_workbook(f"{tmp}/calc/{nome}.xlsx",data_only=True)
    r=[]
    for n,a in abas:
        ws=v[n]; ln=[]
        for i,l in enumerate(a["lin"]):
            o=[]
            for j,c in enumerate(l):
                ref=ws.cell(4+i,j+1); x=ref.value; fm=a["cel"].get(ref.coordinate,a["fmt"][j])
                if isinstance(c,str) and c.startswith("="):
                    if x is None or (isinstance(x,str) and x.startswith("#")): raise SystemExit(f"ERRO {nome} {n} {ref.coordinate} {c} -> {x}")
                    if isinstance(x,(D.datetime,D.date)): x=x.strftime("%Y-%m-%d")
                    elif isinstance(x,float): x=round(x,10)
                    if fm=="d" and isinstance(x,(int,float)): x=(D.date(1899,12,30)+D.timedelta(days=int(x))).isoformat()
                    o.append({"f":c[1:],"v":x,**({"n":fm} if fm!=a["fmt"][j] else {})})
                else:
                    y=c.isoformat() if isinstance(c,D.date) else c
                    o.append({"v":y,"n":fm} if fm!=a["fmt"][j] else y)
            ln.append(o)
        r.append({"n":n,"t":a["titulo"],"o":a["nota"],"cab":a["cab"],"fmt":a["fmt"],"larg":a["larg"],"ent":a["ent"],**({"al":a["alerta"]} if a["alerta"] else {}),**({"lista":a["lista"]} if a["lista"] else {}),"lin":ln})
    out[nome]=r
aqui=os.path.dirname(os.path.abspath(__file__))
open(aqui+"/../planilhas.js","w").write("// Gerado por kit/planilhas.py. Não edite à mão.\nwindow.PLANILHAS="+json.dumps(out,ensure_ascii=False,separators=(",",":"))+";\n")
subprocess.run(["node",aqui+"/conferir.js","--selar","planilhas"],check=True)  # registra em selos.json que as planilhas estão em dia
for k,a in out.items():
    print("==",k)
    for s in a:
        print("  --",s["n"])
        for l in s["lin"]: print("    ",[ (c.get("v") if isinstance(c,dict) else c) for c in l])
