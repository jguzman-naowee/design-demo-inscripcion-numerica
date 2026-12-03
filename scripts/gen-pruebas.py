# Genera shared/pruebas-catalogo.js desde la MATRIZ de JN 2027 (CSV).
# Uso: python3 scripts/gen-pruebas.py "<MATRIZ.csv>" shared/datos-consolidado.js shared/pruebas-catalogo.js
import csv, json, sys, unicodedata, re
F, CONS, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
def k(s): s=unicodedata.normalize('NFD',s).encode('ascii','ignore').decode().upper(); return re.sub(r'[^A-Z0-9]+',' ',s).strip()
rows=list(csv.reader(open(F,encoding='utf-8')))[3:]
M={}
for r in rows:
    if len(r)<8 or not r[0].strip() or not r[4].strip(): continue
    g=('H' if r[5].strip() else '')+('M' if r[6].strip() else '')+('X' if r[7].strip() else '')
    M.setdefault((k(r[0]),k(r[3])),[]).append([r[4].strip(), g])
# modalidad de la lista larga -> pares (deporte, modalidad) de la matriz
MAP = {
 'Actividades Subacuáticas|Cortas - Piscina':[('ACTIVIDADES SUBACUATICAS','DISTANCIAS CORTAS')],
 'Actividades Subacuáticas|Largas - Aguas Abiertas':[('ACTIVIDADES SUBACUATICAS','DISTANCIAS LARGAS')],
 'Ajedrez|Blitz':[('AJEDREZ','BLITZ')],'Ajedrez|Clásico':[('AJEDREZ','ESTANDAR')],'Ajedrez|Rápido':[('AJEDREZ','RAPIDO')],
 'Arquería|Compuesto':[('TIRO CON ARCO','COMPUESTO')],'Arquería|Recurvo':[('TIRO CON ARCO','RECURVO')],
 'Atletismo|Campo':[('ATLETISMO','SALTOS'),('ATLETISMO','LANZAMIENTOS')],'Atletismo|Combinadas':[('ATLETISMO','COMBINADAS')],
 'Atletismo|Pista':[('ATLETISMO','PISTA')],'Atletismo|Ruta':[('ATLETISMO','RUTA')],
 'Baloncesto|Conjunto 3x3':[('BALONCESTO 3X3','')],'Baloncesto|Conjunto 5x5':[('BALONCESTO 5X5','')],
 'Balonmano|Conjunto':[('BALONMANO','')],'Bowling|Única':[('BOWLING','')],'Boxeo|Única':[('BOXEO','')],
 'Bádminton|Única':[('BADMINTON','')],'Béisbol|Conjunto':[('BEISBOL','')],
 'Canotaje|Kayak Cross':[('CANOTAJE','KAYAK CROSS')],'Canotaje|Slalom':[('CANOTAJE','SLALOM')],'Canotaje Velocidad|Única':[('CANOTAJE','VELOCIDAD')],
 'Ciclismo|BMX':[('CICLISMO','BMX')],'Ciclismo BMX Freestyle|Única':[('CICLISMO','BMX FREESTYLE')],'Ciclismo|MTB':[('CICLISMO','MTB')],'Ciclismo|Pista':[('CICLISMO','PISTA')],'Ciclismo|Ruta':[('CICLISMO','RUTA')],
 'Ecuestre|Adiestramiento':[('ECUESTRE','ADIESTRAMIENTO')],'Ecuestre|Prueba Completa':[('ECUESTRE','PRUEBA COMPLETA')],'Ecuestre|Salto':[('ECUESTRE','SALTO')],
 'Esgrima|Espada':[('ESGRIMA','ESPADA')],'Esgrima|Florete':[('ESGRIMA','FLORETE')],'Esgrima|Sable':[('ESGRIMA','SABLE')],
 'Esquí Náutico|Clásicos':[('ESQUI NAUTICO','CLASICOS')],'Esquí Náutico|Wakeboard':[('ESQUI NAUTICO','WAKEBOARD')],
 'Fútbol|Campo':[('FUTBOL','CAMPO')],'Fútbol|Sala':[('FUTBOL','SALA')],'Fútbol Salón|Único':[('FUTBOL DE SALON','')],
 'Gimnasia|Artística':[('GIMNASIA','ARTISTICA')],'Gimnasia|Rítmica':[('GIMNASIA','RITMICA')],'Gimnasia|Trampolín':[('GIMNASIA','TRAMPOLIN')],
 'Golf|Única':[('GOLF','')],'Hapkido|Combate':[('HAPKIDO','COMBATE')],'Judo|Kata':[('JUDO','KATA')],'Judo|Shiai':[('JUDO','SHIAI')],
 'Karate|Kata':[('KARATE DO','KATA')],'Karate|Kumite':[('KARATE DO','KUMITE')],'Levantamiento de Pesas|Individual':[('LEVANTAMIENTO DE PESAS','')],
 'Lucha|Greco':[('LUCHA','GRECOROMANA')],'Lucha|Libre':[('LUCHA','LIBRE')],
 'Natación|Aguas Abiertas':[('NATACION','AGUAS ABIERTAS')],'Natación|Artística':[('NATACION','ARTISTICA')],'Natación|Carreras':[('NATACION','CARRERAS')],
 'Natación|Clavados':[('NATACION','CLAVADOS')],'Natación|Polo Acuático':[('NATACION','POLO ACUATICO')],
 'Patinaje|Artístico':[('PATINAJE','ARTISTICO')],
 'Patinaje|Velocidad':[('PATINAJE','VELOCIDAD PISTA'),('PATINAJE','VELOCIDAD RUTA')],
 'Porrismo (exhibición)|Cheer':[('PORRISMO','CHEER')],'Porrismo (exhibición)|Performance Cheer':[('PORRISMO','PERFORMANCE CHEER')],
 'Rugby 7|Único':[('RUGBY','')],'Softbol|Único':[('SOFTBOL','')],'Squash|Única':[('SQUASH','')],
 'Taekwondo|Kyorugi':[('TAEKWONDO','KYORUGI')],'Taekwondo|Poomsae':[('TAEKWONDO','POOMSAE')],'Tejo|Única':[('TEJO','')],
 'Tenis Mesa|Única':[('TENIS DE MESA','')],'Tenis de Campo|Única':[('TENIS','')],
 'Tiro Deportivo|Escopeta':[('TIRO DEPORTIVO','ESCOPETA')],'Tiro Deportivo|Pistola':[('TIRO DEPORTIVO','PISTOLA')],'Tiro Deportivo|Rifle':[('TIRO DEPORTIVO','RIFLE')],
 'Triatlón|Duathlon':[('TRIATLON','DUATLON')],'Triatlón|Triathlon':[('TRIATLON','TRIATLON')],
 'Vela|Bote':[('VELA','BOTE')],'Vela|Tabla':[('VELA','TABLA')],
 'Voleibol|Conjunto Coliseo':[('VOLEIBOL','COLISEO')],'Voleibol|Conjunto Playa':[('VOLEIBOL','PLAYA')],
}
SUB = {  # modalidades de la lista larga que en la matriz son solo algunas filas de una modalidad
 'Patinaje|Skateboarding Park':('PATINAJE','SKATEBOARDING','Park'),'Patinaje|Skateboarding Street':('PATINAJE','SKATEBOARDING','Street'),
 'Surf|Shortboard':('SURF','CLASICO','Shortboard'),'Surf|Longboard':('SURF','CLASICO','Longboard'),
 'Surf|Bodyboard':('SURF','BODYBOARD',None),'Surf|SUP Racing':('SURF','SUP','Sup Race'),'Surf|Sup surf':('SURF','SUP','Sup Surf'),
}
s=open(CONS,encoding='utf-8').read(); C=json.loads(s[s.index('{'):s.rindex('}')+1])
mods=sorted({f[1]+'|'+f[2] for f in C['filas']})
out={}; falt=[]; usados=set()
for m in mods:
    if m in MAP:
        L=[]
        for p in MAP[m]:
            if p not in M: print('NO EXISTE EN MATRIZ', m, p, file=sys.stderr)
            L+=M.get(p,[]); usados.add(p)
        out[m]=L
    elif m in SUB:
        d,mo,n=SUB[m]; usados.add((d,mo)); out[m]=[x for x in M[(d,mo)] if n is None or x[0]==n]
    else: falt.append(m)
print('sin pruebas:', falt, file=sys.stderr)
print('matriz sin usar:', [p for p in M if p not in usados], file=sys.stderr)
print('modalidades con pruebas:', len(out), 'de', len(mods), '· pruebas:', sum(len(v) for v in out.values()), file=sys.stderr)
with open(OUT,'w',encoding='utf-8') as f:
    f.write('/* Pruebas por modalidad de la lista larga, desde la MATRIZ de JN 2027 (generado con scripts/gen-pruebas.py; no editar a mano).\n   [nombre, géneros]: H masc, M fem, X mixto. Sin entrada: la matriz no trae pruebas para esa modalidad. */\n')
    f.write('window.INSCNUM_PRUEBAS=' + json.dumps(out, ensure_ascii=False, separators=(',',':')) + ';\n')
