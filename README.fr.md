<p align="center"><img src="docs/img/icono.png" width="140" alt="Sunloop"></p>
<p align="center"><a href="README.md">English</a> · <b>Français</b> · <a href="README.es.md">Español</a></p>

<h1 align="center">Sunloop</h1>
<p align="center"><b>Looper, séquenceur et arpégiateur MIDI multi-appareils</b><br>
Enregistrez avec votre clavier, jouez sur vos pads et pilotez vos boîtes à rythmes et synthés, le tout dans une boucle.</p>

<p align="center">
<a href="https://github.com/ofafian/sunloop/releases/download/v1.1.0/Sunloop.Setup.1.1.0.exe"><b>⬇ Télécharger: Windows (installateur)</b></a> ·
<a href="https://github.com/ofafian/sunloop/releases/download/v1.1.0/Sunloop.1.1.0.exe">Windows (portable)</a> ·
<a href="https://github.com/ofafian/sunloop/releases/download/v1.1.0/Sunloop-1.1.0-universal.dmg"><b>⬇ Mac (.dmg)</b></a> ·
<a href="https://github.com/ofafian/sunloop/releases/latest">Toutes les versions</a>
</p>

![Sunloop](docs/img/fr/01-estudio.png)

## Qu'est-ce que c'est

Sunloop est une application de bureau (Windows et Mac) pour faire de la musique en boucle avec du matériel MIDI :

- **8 pistes**, chacune avec sa propre **entrée et sortie** (appareil et canal MIDI). Vous pouvez enregistrer depuis plusieurs appareils à la fois, chacun sur sa piste.
- **Pistes de notes** (synthés, claviers) et **pistes de pas** (boîtes à rythmes et samplers comme la Behringer RD-8 ou la Novation Circuit Rhythm).
- **Enregistrement normal ou overdub** par piste, avec quantification à l'enregistrement ou après.
- **Arpégiateur** avec les motifs classiques des synthés des années 80.
- **Boucle libre** : enregistrez sans décider du nombre de mesures puis appuyez sur « Fin de boucle » pour fixer la longueur sans rien arrêter.
- **Notes polyphoniques** et **contrôleurs (CC)** enregistrés et sauvegardés.
- **Contrôleurs à pads** : plusieurs à la fois — midiplus SmartPAD, Novation Launchpad (Mini/X/Pro MK3), Akai APC mini (MK1/MK2), pads du MPK mini et tout pad générique 8×8, avec une couleur par piste.
- Tout est sauvegardé automatiquement sur votre ordinateur.

## Installer

Téléchargez la dernière version depuis la page **[Releases](https://github.com/ofafian/sunloop/releases/latest)** (aucun compte GitHub nécessaire) :

| Système | Fichier | Comment l'installer |
|---|---|---|
| **Windows** | `Sunloop Setup … .exe` (installateur) ou `Sunloop … .exe` (portable, sans installation) | Double-clic. Si l'avertissement bleu SmartScreen apparaît, cliquez sur **Informations complémentaires → Exécuter quand même**. |
| **Mac** | `Sunloop … .dmg` | Ouvrez-le et glissez Sunloop dans Applications. La première fois : clic droit sur l'app → **Ouvrir** (l'app n'est pas encore signée par Apple). |

Branchez vos appareils MIDI **avant** d'ouvrir Sunloop. Les autorisations MIDI sont déjà accordées.

L'application démarre en **anglais** ; passez en Français ou Español dans le menu **⋯ → Langue**.

## Premiers pas

### 1. Branchez vos appareils
Cliquez sur **MIDI** (en haut à droite) pour voir les entrées et sorties détectées. Pour qu'une boîte à rythmes ou un sampler suive le tempo, activez **Envoyer l'horloge + Start/Stop** sur sa sortie et réglez l'appareil en synchro MIDI externe.

![Appareils MIDI](docs/img/fr/08-midi.png)

### 2. Choisissez l'entrée et la sortie de chaque piste
Sélectionnez une piste et ouvrez **Entrée et sortie**. Avec **Apprendre**, jouez une note sur votre clavier et Sunloop attribue son appareil et son canal. Avec **Test**, vous envoyez une note à la sortie pour vérifier qu'elle sonne.

![Entrée et sortie](docs/img/fr/05-entrada-salida.png)

### 3. Enregistrez
Appuyez sur le cercle rouge d'une piste et jouez. L'enregistrement est continu et la boucle continue de tourner.

- **Remplacer / Superposer** (en bas à droite) : l'enregistrement efface ce qui existait ou s'ajoute par-dessus. L'étiquette **REC** ou **OVR** de chaque piste rappelle le mode.
- **Boucle libre** : commencez à enregistrer sans choisir de mesures. Quand vous avez fini un tour, appuyez sur **Fin de boucle** (ou la touche **E**) : la mesure en cours devient la dernière, sans arrêter l'enregistrement ni la lecture.
- **Mesures fixes** : choisissez 1, 2, 4 ou 8 mesures dans le menu de longueur, ou ajustez avec −, +, ×2.
- **Quantification** : dans **Enregistrement**, choisissez la grille (1/4, 1/8, 1/16, triolets, 1/32) ou laissez-la libre et quantifiez plus tard depuis l'éditeur.

### 4. Éditez les notes
Chaque piste de notes a un piano roll pour dessiner, déplacer et supprimer des notes, avec zoom et édition de vélocité et de CC.

![Notes](docs/img/fr/02-notas.png)

Avec **Plein écran** (ou double-clic sur la piste), l'éditeur s'ouvre en plein écran :

![Éditeur plein écran](docs/img/fr/06-editor-completo.png)

### 5. Boîtes à rythmes et samplers
Les pistes de **pas** fonctionnent comme une boîte à rythmes de 16 ou 32 pas avec plusieurs voies. Choisissez la carte de votre appareil (RD-8, TR-808/909, Circuit Rhythm…) et dessinez les pas, ou jouez sur vos pads et tout s'enregistre.

![Pas](docs/img/fr/03-pasos.png)

### 6. Arpégiateur
L'onglet **Arpégiateur** d'une piste de notes propose des styles inspirés des synthés des années 80 (Juno-60, Jupiter-8, SH-101…) et plusieurs motifs (montant, descendant, montant-descendant, aléatoire, ordre joué…), avec vitesse, octaves, durée et swing réglables. Avec l'arpégiateur actif (étiquette **ARP** sur la piste), ce que vous jouez est arpégé et c'est cela qui est enregistré. Pour enregistrer des accords tels quels, laissez-le désactivé.

![Arpégiateur](docs/img/fr/04-arpegiador.png)

## Deux vues et cinq styles

Passez de **Studio** (roue de la boucle et éditeur à droite) à **Lignes** (toutes les pistes en frise chronologique) avec les boutons du haut ou la touche **V**.

![Vue Lignes](docs/img/fr/07-lineas.png)

Il y a cinq styles visuels (Classique, Néon, Glace, Ambre et Carbone). Changez-les dans le menu **⋯** ou avec la touche **T**.

![Styles](docs/img/fr/09-temas.png)

## Utiliser des pads comme contrôleur

Sunloop reconnaît ces contrôleurs par leur nom — vous pouvez en brancher plusieurs à la fois — et allume chaque pad avec la **couleur de sa piste** :

| Pad | Remarques |
|---|---|
| **midiplus SmartPAD** | Boutons 1–8 à droite (canal 16) pour choisir la piste. |
| **Novation Launchpad** (Mini / X / Pro MK3) | Sunloop le met tout seul en mode Programmeur. Colonne de droite = choix de la piste. Les anciens MK1/MK2 ne sont pas pris en charge. |
| **Akai APC mini** (MK1 / MK2) | Boutons de scène = choix de la piste. Les LED du MK1 sont seulement vertes/rouges/jaunes : les couleurs sont approchées. |
| **Akai MPK mini** (8 pads) | Ses pads jouent la piste choisie ; le clavier et les molettes fonctionnent normalement. |
| **Novation Launchpad MK2** | Laissez-le en disposition Session. Colonne de droite = choix de la piste. |
| **Novation Launchpad / S / Mini** (MK1, MK2) | Boutons de droite = choix de la piste. LED rouges/vertes/ambre seulement : couleurs approchées. |
| **Ableton Push 1 / 2** | 64 pads en grille, sans LED ni boutons de piste (choisissez la piste à l'écran). Utilisez le port « Live ». |
| **Akai MPD218 / MPD226 · LPD8 · Arturia BeatStep · MiniLab · Korg nanoPAD2** | Pads seulement : ils jouent la piste choisie ; clavier, molettes et potentiomètres fonctionnent normalement. Si vos pads envoient d'autres notes, calibrez en appuyant sur le premier pad. |
| **Générique 8×8 / 16 pads** | À ajouter à la main dans **MIDI → Contrôleurs de pads**, puis à calibrer. |

La répartition ci-dessous est la même sur tous les contrôleurs à grille.

![Carte du SmartPAD](docs/img/fr/10-smartpad.png)

- **Boutons 1–8 à droite** (canal 16) : choisissent la piste.
- **Rangée 1 :** REC de chaque piste (clignote pendant l'enregistrement).
- **Rangée 2 :** Lecture/Stop, Fin de boucle, OVR, Annuler, Mute, Solo, Métronome et Effacer (maintenir).
- **Rangée 3 :** Mute par piste.
- **Rangée 4 :** position dans la mesure.
- **Rangées 5–8 :** 32 pads pour jouer la piste choisie. Sur une piste de pas, chaque pad est une voie de la boîte à rythmes ; si la piste est en REC, c'est enregistré.

Dans **MIDI → Contrôleurs de pads**, vous pouvez ajouter ou retirer des pads, les calibrer les pads, changer le canal des LED et les valeurs de couleur, et tester les LED.

## Raccourcis clavier

| Touche | Action |
|---|---|
| **Espace** | Lecture / Stop |
| **E** | Fin de boucle (mode libre) |
| **V** | Changer de vue |
| **T** | Changer de style |

## FAQ

**Mon appareil MIDI n'apparaît pas.** Branchez-le avant d'ouvrir Sunloop et vérifiez **MIDI**. Si vous utilisez un câble ou une interface, vérifiez que le système la voit.

**Quand je joue un accord, seule une séquence est enregistrée.** L'arpégiateur est activé sur cette piste (étiquette **ARP**). Désactivez-le dans l'onglet Arpégiateur.

**Le SmartPAD ne répond pas ou les couleurs ne correspondent pas.** Ouvrez **MIDI → Contrôleurs de pads**, appuyez sur **Calibrer les pads** et touchez les trois coins demandés. Ajustez les valeurs de couleur si besoin.

**Où mon travail est-il sauvegardé ?** Sur votre ordinateur, dans l'application elle-même, automatiquement. Vous pouvez exporter et importer des projets depuis le menu **⋯**.

**Y a-t-il de l'audio ?** Non, Sunloop travaille uniquement en MIDI.

## Compiler depuis le code

Il vous faut [Node.js](https://nodejs.org) 20 ou supérieur.

```bash
npm install
npm start            # lancer Sunloop
npm run dist:win     # installateur Windows (sous Windows)
npm run dist:mac     # .dmg Mac (sur un Mac)
```

Les versions Windows et Mac sont générées automatiquement par GitHub Actions lors de la publication d'une étiquette `v*`.
