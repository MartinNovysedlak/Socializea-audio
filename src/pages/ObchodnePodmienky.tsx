"use client";

import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import { COMPANY } from '@/lib/company';
import { BookOpen } from 'lucide-react';

const ObchodnePodmienky = () => {
  return (
    <>
      <SeoHead
        path="/obchodne-podmienky"
        breadcrumbs={[
          { name: 'Domov', path: '/' },
          { name: 'Obchodné podmienky', path: '/obchodne-podmienky' },
        ]}
      />

      <main className="min-h-screen bg-[#020721]">
        <Navbar />
        <div className="pt-36 pb-16 md:pb-24 container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#BD20D3]/10 border border-[#BD20D3]/30 rounded-full flex items-center justify-center text-[#BD20D3]">
                <BookOpen size={20} />
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Obchodné podmienky</h1>
            </div>

            <p className="text-gray-400 text-sm border-b border-white/5 pb-4">
              <strong className="text-white">Verzia z 8. decembra 2026</strong>
            </p>

            <div className="text-gray-300 space-y-6 text-sm md:text-base leading-relaxed">
              <h2 className="text-xl font-bold text-white">1. Kontakt a rozsah podmienok</h2>
              <p>
                Na dopyty cez web Socializea Audio odpovedá {COMPANY.owner}. Môžete nám napísať na{' '}
                <a className="text-purple-300 underline" href={COMPANY.emailHref}>{COMPANY.email}</a>,{' '}
                zavolať na <a className="text-purple-300 underline" href={COMPANY.phoneHref}>{COMPANY.phone}</a>{' '}
                alebo nás kontaktovať písomne na adrese {COMPANY.fullAddress}.
              </p>
              <p>
                Prenájom techniky, predaj a technické služby dohadujeme ku konkrétnej zákazke. Pri príležitostnom prenájme medzi súkromnými osobami, ktoré konajú mimo svojho podnikania alebo povolania, sa použije dohoda strán a Občiansky zákonník. Ak dodávateľ pri zákazke koná ako obchodník a zákazník ako spotrebiteľ, uplatnia sa aj pravidlá ochrany spotrebiteľa. Rozhodujú okolnosti konkrétnej zákazky.
              </p>

              <h2 className="text-xl font-bold text-white">2. Dopyt, ponuka a platba</h2>
              <p>
                Formuláre k prenájmu, balíkom a predaju posielajú nezáväzný e-mailový dopyt. Kalkulácia na webe je orientačná. Dostupnosť a cenu potvrdíme osobitne. Termín rezervujeme, keď si jeho rezerváciu a jej podmienky výslovne potvrdíme.
              </p>
              <p>
                V ponuke alebo zmluve si dohodneme techniku, služby, konečnú cenu vrátane dohodnutých nákladov, spôsob a splatnosť platby a podmienky odovzdania alebo dodania. Pri prenájme si dohodneme aj čas a miesto vrátenia a to, kto techniku zapojí a obsluhuje. Zmluva o predaji alebo službe vznikne prijatím konkrétnej ponuky alebo podpisom zmluvy. Ak sme si pri prenájme dohodli podpis zmluvy, prenájom sa uzavrie jej podpisom.
              </p>
              <p>
                Pri spotrebiteľskej zmluve obchodník pred vznikom záväzku poskytne údaje o sebe, podstatné náležitosti zákazky a príslušné zákonné poučenia. Pri predaji k nim patrí aj harmonizované oznámenie o zákonnej zodpovednosti za vady v podobe podľa{' '}
                <a className="text-purple-300 underline" href="https://eur-lex.europa.eu/legal-content/SK/ALL/?uri=CELEX%3A32025R1960">
                  vykonávacieho nariadenia (EÚ) 2025/1960
                </a>.
                Pri zmluve na diaľku alebo mimo prevádzkových priestorov poskytne obchodník aj potvrdenie v podobe, ktorú vyžaduje zákon, napríklad e-mailom pri zmluve na diaľku.
              </p>

              <h2 className="text-xl font-bold text-white">3. Prenájom a zmena zákazky</h2>
              <p>
                Pri prenájme majú prednosť podpísaná zmluva a prípadná podpísaná príloha, na ktorú zmluva odkazuje. Tieto obchodné podmienky sú súčasťou zákazky v znení, s ktorým sa strany mohli vopred oboznámiť a ktoré prijali. Zákonné práva spotrebiteľa majú prednosť pred zmluvnými podmienkami.
              </p>
              <p>
                Prevzatie a vrátenie techniky, jej používanie, náhradu škody, dohodnuté efekty a omeškanie rieši konkrétna zmluva. Informácie k tlačovej zmluve sú na stránke{' '}
                <Link className="text-purple-300 underline" to="/podmienky-zmluvy/2026-12-08">Informácie k prenájmu techniky a služieb</Link>.
              </p>
              <p>
                Ak potrebujete termín zmeniť alebo zrušiť, napíšte nám čo najskôr. Prípadné vyúčtovanie pri zmene, zrušení, omeškaní alebo prekážke sa riadi tým, čo si strany platne vopred dohodli, a zákonom. Pri zmene pred podpisom nájomnej zmluvy sa prípadné nároky posudzujú podľa predchádzajúcej preukázanej dohody a zákona.
              </p>

              <h2 className="text-xl font-bold text-white">4. Odstúpenie od spotrebiteľskej zmluvy</h2>
              <p>
                Ak ste s obchodníkom uzavreli zmluvu na diaľku alebo mimo jeho prevádzkových priestorov, spravidla môžete odstúpiť bez uvedenia dôvodu do 14 dní. Pri kúpe sa lehota počíta od prevzatia tovaru a pri službe od uzavretia zmluvy. Osobný odber nemení režim zmluvy, ktorá už vznikla na diaľku. Pri zmluve uzavretej pri nevyžiadanej návšteve alebo na predajnej akcii, alebo v súvislosti s nimi, platí 30-dňová lehota. Pri chýbajúcom alebo dodatočnom poučení sa lehota riadi § 20 zákona č. 108/2024 Z. z.
              </p>
              <p>
                Výnimky určuje zákon. Týkajú sa napríklad služby súvisiacej s voľným časom, ak je predmetom zmluvy jej poskytnutie v presne dohodnutom čase alebo lehote. Pri platenej službe začatej počas lehoty na odstúpenie po vašom výslovnom súhlase zaniká právo na odstúpenie po úplnom poskytnutí služby, ak ste predtým vyhlásili, že ste boli o tomto následku poučení.
              </p>
              <p>
                Stačí v lehote odoslať jednoznačné oznámenie predávajúcemu alebo poskytovateľovi podľa údajov v zmluve, napríklad e-mailom alebo listom. Uveďte svoje meno, kontakt a údaje, podľa ktorých sa dá určiť zmluva. Môžete použiť aj{' '}
                <a className="text-purple-300 underline" href="https://static.slov-lex.sk/static/SK/ZZ/2024/108/20260927.print.html#prilohy.priloha-priloha_c_2_k_zakonu_c_108_2024_z_z.oznacenie">
                  vzorový formulár v prílohe č. 2 zákona č. 108/2024 Z. z.
                </a>.
                Obchodník ho poskytne pri zákazke, ak to vyžaduje zákon.
              </p>
              <p>
                Pri kúpe po odstúpení pošlite alebo odovzdajte tovar do 14 dní, ak obchodník nenavrhne jeho vyzdvihnutie. Priame náklady na vrátenie znášate, ak vás o tom obchodník vopred riadne informoval a neprevzal ich sám. Pri predaji na diaľku vám obchodník vopred oznámi aj náklady na vrátenie tovaru, ktorý sa nedá poslať bežnou poštou. Ak vám obchodník pri uzavretí zmluvy mimo prevádzky dodal taký tovar domov, vyzdvihne ho na vlastné náklady. Za zníženie hodnoty zodpovedáte v rozsahu nad rámec bežného odskúšania, ak vás obchodník riadne poučil o práve na odstúpenie.
              </p>
              <p>
                Prijaté platby obchodník vráti v zákonnom rozsahu do 14 dní od doručenia odstúpenia rovnakým spôsobom, ak sa nedohodnete inak bez ďalších poplatkov. Pri kúpe môže s vrátením platby počkať na tovar alebo doklad o jeho odoslaní, pokiaľ sám nenavrhol jeho vyzdvihnutie. Pri nevyžiadanej návšteve alebo predajnej akcii platí zákonné právo spotrebiteľa ponechať si tovar do vrátenia ceny. Za časť služby poskytnutú do odstúpenia sa platí len v rozsahu a za podmienok podľa zákona.
              </p>

              <h2 className="text-xl font-bold text-white">5. Vady pri spotrebiteľskej kúpe a službe</h2>
              <p>
                Vadu oznámte predávajúcemu alebo poskytovateľovi podľa údajov pri zákazke. Uveďte, o ktorú techniku alebo službu ide, kedy sa vada prejavila a ako sa prejavuje. Pri spotrebiteľskej kúpe vadu vytknite do dvoch mesiacov od zistenia, najneskôr do uplynutia doby zodpovednosti za vady.
              </p>
              <p>
                Pri spotrebiteľskej kúpe predávajúci zodpovedá za vady, ktoré mala vec pri dodaní a prejavia sa do dvoch rokov od dodania. Pri použitej veci sa môžete v zmluve dohodnúť na kratšej dobe, najmenej však jeden rok od dodania. Po prvom odstránení vady opravou sa táto doba raz predĺži o 12 mesiacov. Práva na opravu, výmenu, primeranú zľavu alebo odstúpenie sa uplatňujú za podmienok podľa Občianskeho zákonníka. Prípadná dobrovoľná záruka tieto práva dopĺňa.
              </p>
              <p>
                Pri B-Stock rozhoduje stav konkrétneho kusa, napríklad či je iba rozbalený alebo bol používaný. Pri použitej veci sa zohľadňuje bežné opotrebenie, ktoré možno očakávať podľa jej predchádzajúceho používania. Odchýlka od všeobecných požiadaviek na vec sa pri spotrebiteľskej kúpe zohľadní, ak vás s ňou predávajúci pri uzavretí zmluvy výslovne oboznámi a vy s ňou osobitne a výslovne súhlasíte.
              </p>
              <p>
                Pri spotrebiteľskej kúpe predávajúci bezodkladne písomne potvrdí vytknutie vady a uvedie lehotu na jej odstránenie. Lehota je najviac 30 dní od vytknutia vady, ak dlhšiu lehotu neodôvodňuje objektívna príčina mimo jeho kontroly. Pri spotrebiteľskej službe obchodník bezodkladne písomne potvrdí vytknutie vady a uvedie lehotu na jej odstránenie do 30 dní. Prípadné odmietnutie zodpovednosti za vadu obchodník odôvodní písomne.
              </p>

              <h2 className="text-xl font-bold text-white">6. Alternatívne riešenie spotrebiteľského sporu</h2>
              <p>
                Ak sa spotrebiteľ s obchodníkom nedohodne, môže obchodníka požiadať o nápravu. Pri zamietnutí žiadosti alebo ak obchodník neodpovie do 30 dní od jej odoslania môže spotrebiteľ podať návrh príslušnému subjektu alternatívneho riešenia sporov podľa zákona č. 391/2015 Z. z. Pri zamietnutí žiadosti obchodník oznámi príslušné subjekty na trvanlivom médiu. Informácie o podaní poskytuje{' '}
                <a className="text-purple-300 underline" href="https://www.soi.sk/alternativne-riesenie-spotrebitelskych-sporov">
                  Slovenská obchodná inšpekcia
                </a>{' '}
                a ďalšie príslušné subjekty sú v{' '}
                <a className="text-purple-300 underline" href="https://www.mhsr.sk/obchod/ochrana-spotrebitela/alternativne-riesenie-spotrebitelskych-sporov-1/zoznam-subjektov-alternativneho-riesenia-spotrebitelskych-sporov-1">
                  zozname Ministerstva hospodárstva SR
                </a>.
              </p>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    </>
  );
};

export default ObchodnePodmienky;
