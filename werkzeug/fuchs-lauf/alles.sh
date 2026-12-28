#!/bin/bash
# Rendert alle Bilder nach $1 (dauert etwa eine halbe Stunde), danach: python packen.py $1 ../../bilder/fuchs-lauf
D=${1:?Ausgabe-Ordner fehlt}; mkdir -p "$D"
l(){ a=$SECONDS; "$@" >"$D/log" 2>&1 || { echo "FEHLER $*"; grep -A12 Traceback "$D/log"; }; echo "FERTIG ${*: -2} $((SECONDS-a))s"; }
HAARE=110000 SCH=1 l python fuchs.py "$D"
l python wald.py "$D" sommer traube,stern,herz,rabe0,rabe1,rabe2,rabe3,feder
l python wald.py "$D" winter schnee0,schnee1,schnee2,schnee3,schnee4,schnee5,schnee6,schnee7
for w in sommer herbst abend winter nacht; do
  l python wald.py "$D" $w stumpf,pilze,fels,turm,holz,igel0,igel1,bau,steg3,steg4
  l python wald.py "$D" $w stufe3,stufe4,stufeh,hoch,dornen,tor,stamm
  for t in boden nah mitte fern bach1.9 bach2.8 see; do l python wald.py "$D" $w $t; done
done
echo ALLES FERTIG
