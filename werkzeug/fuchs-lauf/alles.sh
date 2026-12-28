#!/bin/bash
# Rendert alle Bilder nach $1 (dauert etwa eine halbe Stunde), danach: python packen.py $1 ../../bilder/fuchs-lauf
D=${1:?Ausgabe-Ordner fehlt}; mkdir -p "$D"
l(){ a=$SECONDS; "$@" >"$D/log" 2>&1 || { echo "FEHLER $*"; grep -A12 Traceback "$D/log"; }; echo "FERTIG ${*: -2} $((SECONDS-a))s"; }
HAARE=110000 SCH=1 l python fuchs.py "$D"
l python wald.py "$D" sommer traube,stern,herz,rabe0,rabe1,rabe2,rabe3
for w in sommer herbst abend winter nacht; do
  l python wald.py "$D" $w stumpf,pilze,fels,turm,holz,igel0,igel1,bau,steg3,steg4
  for t in boden nah mitte fern bach1.9 bach2.8; do l python wald.py "$D" $w $t; done
done
echo ALLES FERTIG
